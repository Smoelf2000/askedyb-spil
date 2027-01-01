/* Engelsk ordliste: "dansk|engelsk", én pr. linje. Læses af sprog.js. */
const ENRNA=['Sorrow','Ash','Blood','Night','Bone','Shadow','Death','Winter','Grave','Iron','Soul','Thorn','Lie','Moon'],ENRNB=['bite','claw','song','shear','warden','whisper','oath','embrace','flame','crown','fang','call','swarm','wrath'];
const ENAFF=[['Cruel','of Wrath'],['Sharp','of Harm'],["Bear's",'of Life'],["Moon's",'of Souls'],['Hardened','of Stone'],["Falcon's",'of Precision'],["Hangman's",'of Murder'],["Vampire's",'of Blood'],["Wind's",'of Haste'],["Stag's",'of Flight'],["Giant's",'of Strength'],["Cat's",'of Cunning'],["Ox's",'of Endurance'],["Scholar's",'of Wisdom'],["Troll's",'of Healing'],['Lucky','of Fortune'],['Timeless','of Calm'],['Flaming','of Fire'],["Ghost's",'of Mist'],['Thorned','of Thorns'],["Master's",'of Mastery']];
const ENSET={vogter:["Ash Warden's",{h:'Helm',a:'Mail',g:'Gauntlets',b:'Boots'}],hvisken:['Deep Whisperer\'s',{h:'Mask',g:'Grip',m:'Token',r:'Seal'}],
  danser:["Night Dancer's",{h:'Veil',a:'Garb',g:'Fingers',b:'Shoes',r:'Ring'}],portvagt:["Last Gatekeeper's",{h:'Visor',a:'Plate',g:'Fists',b:'Tread',m:'Key'}],doetre:["Ash Daughters'",{h:'Diadem',a:'Robe',b:'Sandals',m:'Tear',r:'Vow'}],gravkor:["Grave Choir's",{h:'Skull',a:'Robe',g:'Fingers',b:'Feet',r:'Ring'}],vindjaeger:["Wind Hunter's",{h:'Hood',a:'Jerkin',g:'Grip',b:'Boots',m:'Feather'}],arv:["Smith's Heirloom",{a:'Apron',g:'Gloves',m:'Chain',r:'Signet'}]};
const ENTXT=`DREADKNELL|DREADKNELL
Askeporten|Ashgate
Den sidste lejr før dybet.|The last camp before the deep.
Askeklostret|Ashen Abbey
Brændte ruiner over vandfaldene.|Burnt ruins above the waterfalls.
De knuste haller|The Broken Halls
Vandfaldsbroen|The Waterfall Bridge
Klagegangen|The Wailing Gallery
Abbedens krypt|The Abbot's Crypt
Glødedybet|Emberdeep
Smedjen under verden.|The smithy beneath the world.
Slaggebroerne|The Slag Bridges
Essen|The Forge
Lænkeværket|The Chainworks
Smeltetronen|The Molten Throne
Klokkens bund|The Bell's End
Her begyndte det.|This is where it began.
Det endeløse dyb|The Endless Deep
Ingen historie, ingen bund. Hver etage er sværere og giver bedre bytte.|No story, no bottom. Every floor is harder and drops better loot.
Gravmarken|The Grave Fields
Grave, kapeller og vejen op til klostret.|Graves, chapels and the road up to the abbey.
Den døde skov|The Dead Forest
Træerne gror stadig. Bare ikke opad.|The trees still grow. Just not upwards.
Slaggemarken|The Slag Fields
Her løb smedjen over.|This is where the smithy boiled over.
Rugehulen|The Brood Cave
Noget har lagt æg under kapellet.|Something has laid eggs under the chapel.
Æggekammeret|The Egg Chamber
Kong Halds høj|King Hald's Barrow
En konge, der aldrig lagde sig ned.|A king who never lay down.
Højens gang|The Barrow Passage
Kongens kammer|The King's Chamber
Spejlsalen|The Mirror Hall
Du er her allerede.|You are already here.
Glasgangen|The Glass Passage
Skjult hule|Hidden Cave
Den druknede kælder|The Drowned Cellar
Smuglernes hul|Smugglers' Hole
Rævens grav|The Fox's Den
Rodkælderen|The Root Cellar
Svampegrotten|The Mushroom Grotto
Under den væltede eg|Under the Fallen Oak
Den kolde skorsten|The Cold Chimney
Slaggelommen|The Slag Pocket
Smedens gemme|The Smith's Cache
Prøvebanen|Training Ground
Her kan du øve dig. Intet tæller med.|Practise here. Nothing counts.
Intet tæller med her|Nothing counts here
Dagens prøve|Daily Trial
Etage {0}|Floor {0}
Prøve {0} af 3|Trial {0} of 3
Sjæleløs|Soulless
Glødeedderkop|Ember Spider
Kultist|Cultist
Gravskytte|Grave Archer
Klagegenfærd|Wailing Wraith
Gravvogter|Grave Warden
Smeltegolem|Slag Golem
Dødemaner|Deathcaller
Skjolddrager|Shieldbearer
Gravløber|Grave Runner
Slaggebarn|Slagling
Klagesanger|Dirge Singer
Skattetyven|Treasure Thief
Abbed Morvar|Abbot Morvar
Kharn Smeltefyrste|Kharn, Lord of the Smelt
Stemmen i dybet|The Voice in the Deep
Stemmen|The Voice
Æggemoderen|The Brood Mother
Kong Hald|King Hald
Skyggen af dig|The Shadow of You
Lynhurtig|Swift
Knusende|Crushing
Ubøjelig|Unyielding
Brændende|Burning
Frostbidt|Frostbitten
Blodsugende|Bloodsucking
Tordnende|Thundering
Skærmet|Shielded
Flygtig|Fleeting
Sprængfarlig|Explosive
Den sultne Asger|Asger the Hungry
Rane Knoglekæbe|Rane Bonejaw
Søster Sod|Sister Soot
Bue-Birthe|Bowstring Birthe
Den tredje bror|The Third Brother
Halvard Uden Hoved|Halvard Headless
Mor Mørke|Mother Murk
Ligtoget|The Funeral March
Det kaldte|The Summoned
Vogteren af {0}|The Keeper of {0}
Herolden|The Herald
Skyggevæver|Shadeweaver
Hurtig snigmorder med to krumme klinger. Rammer mange gange og forsvinder i skyggerne.|A quick assassin with two curved blades. Strikes many times and vanishes into the shadows.
Klinge|Blade
Skygge|Shadow
Instinkt|Instinct
Skyggehvirvel|Shadow Whirl
Drej rundt og skær alle omkring dig.|Spin and cut everyone around you.
Sugende hvirvel|Devouring Whirl
Trækker fjender ind til dig og heler dig, når du rammer.|Pulls enemies in and heals you when you hit.
Kastet hvirvel|Thrown Whirl
Hvirvlen flyver frem og bliver stående i to sekunder, mens du selv kæmper videre.|The whirl flies forward and stays for two seconds while you fight on.
Dolkeregn|Rain of Daggers
Kast en vifte af dolke, der går gennem fjender.|Throw a fan of daggers that pass through enemies.
Nålekrans|Ring of Needles
Dolkene flyver ud til alle sider på én gang.|The daggers fly out in every direction at once.
Hjemvendte dolke|Homing Daggers
Dolkene vender om og rammer igen på vejen tilbage. Hver dolk, du griber, giver mana.|The daggers turn and hit again on the way back. Each one you catch gives mana.
Klingestorm|Blade Storm
En lang hvirvel, hvor du frit kan gå.|A long whirl during which you can move freely.
Stormens øje|Eye of the Storm
Trækker fjender ind. Hvert drab gør stormen længere.|Pulls enemies in. Every kill makes the storm last longer.
Løssluppen storm|Unleashed Storm
Stormen jager selv fjenderne i fem sekunder, mens du gør noget andet.|The storm hunts on its own for five seconds while you do something else.
Hvæssede klinger|Honed Blades
+7 % skade pr. rang.|+7% damage per rank.
Hurtige hænder|Quick Hands
+6 % angrebsfart pr. rang.|+6% attack speed per rank.
Skyggespring|Shadow Leap
Spring til en fjende, og ram alle ved landingen.|Leap to an enemy and hit everyone where you land.
Blodspring|Blood Leap
Dræber du en fjende, når du lander, kan du springe igen med det samme.|If you kill an enemy on landing, you can leap again at once.
Efterladt skygge|Shadow Left Behind
En skygge bliver stående, hvor du var. Den lokker fjenderne til sig og eksploderer.|A shadow stays where you were. It lures enemies in and explodes.
Mørk nova|Dark Nova
En bølge af mørke, der gør fjender langsomme.|A wave of darkness that slows enemies.
Frossen nat|Frozen Night
Fjenderne fryser helt fast i halvandet sekund.|Enemies freeze solid for a second and a half.
Tre bølger|Three Waves
Tre bølger efter hinanden. Hver er større end den forrige.|Three waves in a row. Each is larger than the last.
Skyggetvilling|Shadow Twin
En skygge af dig selv kæmper med i 12 sekunder.|A shadow of yourself fights along for 12 seconds.
To skygger|Two Shadows
To tvillinger i stedet for én. De slår lidt svagere.|Two twins instead of one. They hit a little weaker.
Spejlbillede|Mirror Image
Tvillingen gør dine andre evner efter med halv styrke.|The twin copies your other skills at half strength.
Dødsmærke|Mark of Death
+14 % kritisk skade pr. rang.|+14% critical damage per rank.
Smidighed|Agility
+3 % undvigelse og +2 % fart pr. rang.|+3% dodge and +2% speed per rank.
Blodtørst|Bloodthirst
Du heles for 1 % af din skade pr. rang.|You heal for 1% of your damage per rank.
Rusens mester|Master of the Frenzy
Din combo giver 12 % mere skadebonus pr. rang.|Your combo gives 12% more bonus damage per rank.
Dræberblik|Killer's Eye
+4 % kritisk chance pr. rang.|+4% critical chance per rank.
Gravridder|Grave Knight
Tungt pansret kriger med skjold og hellig ild. Tåler meget og slår hårdt.|A heavily armoured warrior with shield and holy fire. Takes a lot and hits hard.
Våben|Weapon
Tro|Faith
Panser|Armour
Skjoldstød|Shield Bash
Stød skjoldet frem, og lam fjenderne foran dig.|Thrust your shield forward and stun the enemies in front of you.
Stormløb|Charge
Løb gennem fjenderne, og vælt dem omkuld.|Run through your enemies and knock them over.
Gravhammer|Grave Hammer
Et slag i jorden, der ryster hele rummet.|A blow to the ground that shakes the whole room.
Tunge slag|Heavy Blows
+8 % skade pr. rang.|+8% damage per rank.
Kampraseri|Battle Rage
+5 % angrebsfart og +2 % kritisk pr. rang.|+5% attack speed and +2% critical per rank.
Hellig ild|Holy Fire
Flammer brænder omkring dig og følger med.|Flames burn around you and follow you.
Krigsråb|War Cry
Mere skade, rustning og fart i 9 sekunder.|More damage, armour and speed for 9 seconds.
Himmelsøjle|Pillar of Heaven
Lyssøjler slår ned over fjenderne.|Pillars of light strike your enemies.
Helligt våben|Sacred Weapon
Dine slag brænder for 8 % af skaden pr. rang.|Your hits burn for 8% of the damage per rank.
Jernhud|Iron Skin
+7 rustning pr. rang.|+7 armour per rank.
Stålvilje|Will of Steel
+7 % liv pr. rang.|+7% life per rank.
Tornepanser|Thorn Armour
Fjender, der rammer dig, tager 25 % af din skade pr. rang.|Enemies that hit you take 25% of your damage per rank.
Genopretning|Recovery
+1,5 liv i sekundet pr. rang.|+1.5 life per second per rank.
Askeheks|Ash Witch
Kaster ild, is og lyn på afstand og kalder de døde til hjælp. Stærk, men skrøbelig.|Hurls fire, ice and lightning from afar and calls the dead to help. Powerful but fragile.
Ild|Fire
Is og lyn|Ice and Lightning
Død|Death
Ildkugle|Fireball
En kugle af ild, der eksploderer.|A ball of fire that explodes.
Meteor|Meteor
Kald en brændende sten ned fra mørket.|Call a burning stone down from the dark.
Askestorm|Ash Storm
Ild regner over et stort område.|Fire rains over a large area.
Glød|Ember
+6 % skade og 4 % brandskade pr. rang.|+6% damage and 4% burn damage per rank.
Hurtig tunge|Quick Tongue
+5 % kastefart og 4 % kortere ventetid pr. rang.|+5% casting speed and 4% shorter cooldowns per rank.
Isnova|Ice Nova
En ring af is, der gør fjender langsomme.|A ring of ice that slows enemies.
Kædelyn|Chain Lightning
Lyn, der springer fra fjende til fjende.|Lightning that leaps from enemy to enemy.
Isgrav|Ice Tomb
Et felt af is, der bremser og skader.|A field of ice that slows and hurts.
Isnende blik|Freezing Gaze
+3 % kritisk chance og +6 % kritisk skade pr. rang.|+3% critical chance and +6% critical damage per rank.
Rejs knogler|Raise Bones
Et skelet kæmper for dig i 22 sekunder.|A skeleton fights for you for 22 seconds.
Sjælebrønd|Soul Well
+14 mana og +1 mana i sekundet pr. rang.|+14 mana and +1 mana per second per rank.
Askeskjold|Ash Shield
+5 % liv og +5 rustning pr. rang.|+5% life and +5 armour per rank.
Dødshøst|Harvest of Death
Hvert drab giver 3 liv og 3 mana pr. rang.|Every kill gives 3 life and 3 mana per rank.
Skyggeparade|Shadow Parry
Løft klingerne lige før et slag. Slaget preller af, fjenden vakler, og du slår igen. Skud flyver tilbage.|Raise your blades just before a blow. It glances off, the enemy staggers and you strike back. Shots fly back.
Skjoldmur|Shield Wall
Stå bag skjoldet et øjeblik og tag næsten ingen skade. Løfter du det lige før et slag, vakler fjenden.|Stand behind your shield for a moment and take almost no damage. Raise it just before a blow and the enemy staggers.
Askeslør|Ash Veil
Et slør af aske tager næste slag og kaster fjenderne tilbage. Skud flyver tilbage.|A veil of ash takes the next blow and throws enemies back. Shots fly back.
Tusind skygger|A Thousand Shadows
Du bliver til skygge og skærer dig gennem alle fjender omkring dig. Intet kan ramme dig imens.|You turn to shadow and cut through every enemy around you. Nothing can touch you meanwhile.
Dommens klokke|Bell of Judgement
Tre klokkeslag ryster jorden, hvert større end det forrige. Du heles for 30 % af dit liv.|Three tolls shake the ground, each greater than the last. You heal for 30% of your life.
Askens time|Hour of Ash
Himlen falder ned. Ild rammer fjenderne omkring dig i tre sekunder.|The sky falls. Fire strikes the enemies around you for three seconds.
Almindelig|Common
Magisk|Magic
Sjælden|Rare
Sæt|Set
Unik|Unique
Hjelm|Helmet
Rustning|Armour
Handsker|Gloves
Støvler|Boots
Amulet|Amulet
Ring|Ring
Krumme dolke|Curved Daggers
Natklinger|Night Blades
Afgrundssabler|Abyssal Sabres
Langsværd|Longsword
Stridsøkse|Battle Axe
Bøddelsværd|Executioner's Sword
Askestav|Ash Staff
Runestav|Rune Staff
Dybets stav|Staff of the Deep
Læderhætte|Leather Hood
Jernhjelm|Iron Helm
Kronehjelm|Crowned Helm
Læderkofte|Leather Tunic
Ringbrynje|Ring Mail
Pladepanser|Plate Armour
Læderhandsker|Leather Gloves
Jernhandsker|Iron Gauntlets
Rejsestøvler|Travelling Boots
Jernstøvler|Iron Boots
Rustne klinger|Rusty Blades
skade|damage
% skade|% damage
liv|life
% liv|% life
mana|mana
rustning|armour
% kritisk chance|% critical chance
% kritisk skade|% critical damage
% livsdræn|% life steal
% angrebsfart|% attack speed
% fart|% speed
styrke|strength
behændighed|dexterity
udholdenhed|vitality
energi|energy
liv i sekundet|life per second
% flere fund|% better finds
% kortere ventetid|% shorter cooldowns
% brandskade|% burn damage
% undvigelse|% dodge
% torne|% thorns
til alle lærte evner|to all learned skills
% guld|% gold
mana i sekundet|mana per second
% combo-bonus|% combo bonus
liv og mana pr. drab|life and mana per kill
kritisk chance|critical chance
kritisk skade|critical damage
livsdræn|life steal
angrebsfart|attack speed
fart|speed
flere fund|more finds
kortere ventetid|shorter cooldowns
brandskade|burn damage
undvigelse|dodge
torne|thorns
guld|gold
combo-bonus|combo bonus
Kritiske slag udløser nogle gange en skyggenova.|Critical hits sometimes trigger a shadow nova.
Du efterlader ild, når du ruller.|You leave fire behind when you roll.
Dine slag kaster nogle gange lyn mod tre fjender.|Your hits sometimes cast lightning at three enemies.
Dine projektiler får følge af et ekstra.|Your projectiles are joined by an extra one.
Fjender eksploderer, når de dør.|Enemies explode when they die.
Eliksirer udløser en brændende nova.|Potions trigger a burning nova.
Dine slag gør fjender langsomme.|Your hits slow enemies.
Fjender under 15 % liv dør med det samme. Gælder ikke bosser.|Enemies below 15% life die at once. Does not affect bosses.
Én gang pr. etage rejser du dig igen med halvt liv.|Once per floor you rise again with half your life.
Guld heler dig.|Gold heals you.
Mens hvirvlen drejer, flyver der dolke ud til alle sider.|While the whirl spins, daggers fly out in every direction.
Dolkene eksploderer i alt, de rammer.|The daggers explode in everything they hit.
Når du lander, slår en Mørk nova ud fra dig.|When you land, a Dark Nova bursts from you.
Novaen trækker fjender ind og sætter ild til dem.|The nova pulls enemies in and sets them on fire.
Tvillingen forsvinder aldrig, og dens slag heler dig.|The twin never fades, and its hits heal you.
Når stormen slutter, slipper den al sin kraft i ét brag.|When the storm ends, it releases all its power in one blast.
Kritiske slag kalder nogle gange en brændende sten ned.|Critical hits sometimes call down a burning stone.
Under 35 % liv slår du 60 % hårdere.|Below 35% life you hit 60% harder.
Dine evner har 20 % chance for at gentage sig selv gratis.|Your skills have a 20% chance to repeat themselves for free.
Når du ruller, eksploderer det sted, du lander.|When you roll, the place you land explodes.
Tusind nåle|A Thousand Needles
Danserens fangarme|The Dancer's Tentacles
Den, der falder|The One Who Falls
Sugende mørke|Devouring Dark
Den andens ansigt|The Other's Face
Kappen fra stormens øje|Cloak from the Eye of the Storm
Morvars sidste bøn|Morvar's Last Prayer
Klokkeknuser|Bellbreaker
Den tavse abbeds stav|Staff of the Silent Abbot
Kharns hjørnetænder|Kharn's Fangs
Smeltefyrstens dom|Judgement of the Smelt Lord
Essens hjerte|Heart of the Forge
Den hule krone|The Hollow Crown
Druknet ansigt|Drowned Face
Nattens hud|Skin of the Night
Glødekappen|The Ember Cloak
Tyvens sidste greb|The Thief's Last Grip
Bødlens håndtryk|The Hangman's Handshake
Askefjed|Ashstep
Vandfaldets skridt|Steps of the Waterfall
Dybets øje|Eye of the Deep
Lænken fra smedjen|Chain from the Smithy
Sjælebryder|Soulbreaker
Skillingen fra det hinsides|Shilling from Beyond
Natten før verden|The Night Before the World
Den sidste klokke|The Last Bell
Stemmens strube|Throat of the Voice
Askekongens kåbe|Robe of the Ash King
Tordenens hæle|Heels of Thunder
Ekko af i går|Echo of Yesterday
Den niende ed|The Ninth Oath
Rubin|Ruby
Safir|Sapphire
Topas|Topaz
Smaragd|Emerald
Ametyst|Amethyst
Flækket|Cracked
Klar|Clear
Fejlfri|Flawless
Kongelig|Royal
Saml alle|Combine all
{0} sten bliver til {1}|{0} gems become {1}
{0} sten er samlet til {1}|{0} gems combined into {1}
Du har {0} af 3. Tre ens bliver til én bedre.|You have {0} of 3. Three of the same become one better.
Kampens alter|Altar of Battle
+40 % skade|+40% damage
Vindens alter|Altar of the Wind
+25 % fart og angrebsfart|+25% speed and attack speed
Stenens alter|Altar of Stone
+60 rustning|+60 armour
Sjælens alter|Altar of the Soul
Meget hurtig mana|Very fast mana
Rigdommens alter|Altar of Riches
Flere fund og mere guld|Better finds and more gold
Normal|Normal
Første rejse|First Journey
Rejse|Journey
Nem|Easy
Svær|Hard
Iron|Iron
Blood|Blood
Bone|Bone
Som dybet er flest.|The deep as most know it.
Mareridt|Nightmare
Fjender er op til 11 niveauer højere, hurtigere og oftere udvalgte. De bliver stærkere, når du gør. Ældgamle ting kan falde.|Enemies are up to 11 levels higher, faster and more often chosen. They grow stronger as you do. Ancient items can drop.
Askens dom|Ash Judgement
Fjender er op til 23 niveauer højere og langt stærkere, når du nærmer dig niveau 40. Her falder det bedste, der findes.|Enemies are up to 23 levels higher and far stronger as you near level 40. The best there is drops here.
Vrimmel|Swarm
Der er flere fjender i hvert rum|There are more enemies in every room
Glasknive|Glass Knives
Du slår dobbelt så hårdt og tåler det halve|You hit twice as hard and take twice the damage
Stormfart|Storm Speed
Alt går hurtigere, også dig|Everything is faster, you too
Efterglød|Afterglow
Døde fjender efterlader ild|Dead enemies leave fire behind
De udvalgte|The Chosen
Langt flere lysende fjender med bedre bytte|Far more glowing enemies with better loot
Frostnat|Frost Night
Fjendernes slag gør dig langsom|Enemy hits slow you down
Kæmper|Giants
Fjender er større, sejere og mere værd|Enemies are bigger, tougher and worth more
Guldfeber|Gold Fever
Tre gange så meget guld|Three times as much gold
Lænket lyn|Chained Lightning
Dine slag springer videre som lyn|Your hits leap on as lightning
Blodmåne|Blood Moon
Du heles, når du dræber, men eliksirer virker kun halvt|You heal when you kill, but potions only work half as well
Tænder faklerne|Lighting the torches
Kunne ikke starte 3D-grafikken|Could not start the 3D graphics
Spillebane|Playing field
Karakter|Character
Taske|Bag
Evner|Skills
Menu|Menu
Rul|Roll
Drik eliksir|Drink potion
Angrib|Attack
Tom plads|Empty slot
Luk|Close
Udstyr|Gear
Opgaver|Quests
Spil|Game
Tryk på en ting for at se den, eller træk den over på helten. Grøn pil betyder, at den er bedre end det, du har på.|Tap an item to look at it, or drag it onto your hero. A green arrow means it is better than what you wear.
Der er ikke et tomt hul i den|It has no empty socket
Slip den på en ting med et tomt hul|Drop it on an item with an empty socket
Terningen er fuld|The cube is full
Læg ting fra tasken i, og se, om den svarer.|Put in items from your bag, and see if it answers.
Tryk på en ting, eller træk den over i terningen.|Tap an item, or drag it into the cube.
Sæt i {0}|Set in {0}
Du har ingen tomme huller i dit udstyr.|You have no empty sockets in your gear.
Smadr|Scrap
Tag af|Take off
Tag på|Equip
Taske {0} af {1}|Bag {0} of {1}
{0} guld|{0} gold
Tag det bedste på|Equip the best
Smadr det ringere|Scrap the rest
Sættes i udstyr med et tomt hul.|Goes into gear with an empty socket.
I våben: {0}|In weapons: {0}
I andet udstyr: {0}|In other gear: {0}
{0}, {1}, niveau {2}|{0}, {1}, level {2}
Sæt, {0} af 4 på.|Set, {0} of 4 worn.
2 dele: {0}|2 pieces: {0}
4 dele: {0}|4 pieces: {0}
Skade|Damage
Overlevelse|Survival
{0} {1} % af din skade.|{0} {1}% of your damage.
{0} {1} % af din skade flere gange i sekundet.|{0} {1}% of your damage several times a second.
Forsvar|Defence
Ultimativ|Ultimate
Altid med|Always ready
Du kan vælge én af de to fra rang {0}. Tryk på dem for at se dem.|You can pick one of the two from rank {0}. Tap them to see them.
Vælg én af de to. Siden kan du skifte i lejren.|Pick one of the two. Later you can switch in camp.
Låst herude. Skift gratis i lejren.|Locked until you are in camp. Switching is free there.
Her i lejren kan du skifte gratis.|Here in camp you can switch for free.
Her kan du skifte frit.|You can switch freely here.
Du kan skifte, til du lukker menuen.|You can switch until you close the menu.
Udgaver skiftes i lejren|Versions are switched in camp
{0} valg venter. Tryk på det, der lyser|{0} choices await. Tap what glows
Vælg en udgave:|Pick a version:
Du har fået en ny skikkelse|You have a new form
En evne kan få begge former|One skill can have both forms
Koster ikke mana. Ventetid {0} sek., kortere når du parerer|Costs no mana. Cooldown {0} s, shorter when you parry
Fyldes, når du slår, dræber og parerer|Fills when you hit, kill and parry
Åbner på niveau {0}|Unlocks at level {0}
Har sin egen knap og skal ikke læres|Has its own button and needs no learning
{0} af {1}|{0} of {1}
{0} mana, ventetid {1} sek.|{0} mana, cooldown {1} s
Virker altid.|Always active.
Kræver niveau {0}|Requires level {0}
Fuldt lært|Fully learned
Forbedr|Improve
Lær|Learn
Forbedr, {0} point|Improve, {0} points
Lær, {0} point|Learn, {0} points
Knap {0}|Button {0}
Nulstil alle evner for {0} guld|Reset all skills for {0} gold
Evnerne bygger nu på hinanden|Skills now build on each other
Du har fået 1 evnepoint tilbage|You got 1 skill point back
Du har fået {0} evnepoint tilbage|You got {0} skill points back
Evnepoint til overs|Spare skill points
Et evnepoint blev til et mesterpoint. Brug det under Karakter|A skill point became a mastery point. Use it under Character
{0} evnepoint blev til mesterpoint. Brug dem under Karakter|{0} skill points became mastery points. Use them under Character
Træet er fyldt. {0} point er gemt til vejens evne|The tree is full. {0} saved for your path skill
Træet er fyldt. Nye evnepoint bliver til mesterpoint|The tree is full. New skill points become mastery points
Brug mesterpoint|Use mastery points
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Du har {0} at give.|Skill points the tree has no room for become mastery points. You have {0} to give.
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Fra niveau {0} giver erfaring dem også.|Skill points the tree has no room for become mastery points. From level {0}, experience gives them too.
Brug dem under Evner|Spend them under Skills
Nulstil alle evner gratis|Reset all skills for free
Lær først {0}|Learn {0} first
Kræver mindst ét point i evnen lige ovenover.|Requires at least one point in the skill just above.
Næste point|Next point
Nu|Now
{0} sek.|{0} s
Varighed|Duration
Skud|Shots
Spring|Jumps
På én gang|At once
Styrke|Strength
rustning og skade|armour and damage
Behændighed|Dexterity
kritisk chance og fart|critical chance and speed
kritisk chance og fart, skade|critical chance and speed, damage
Udholdenhed|Vitality
Energi|Energy
mana og skade|mana and damage
Skade i sekundet|Damage per second
Liv|Liv
Mana|Mana
{0} ({1} % mindre skade)|{0} ({1}% less damage)
Kritisk chance|Critical chance
Kritisk skade|Critical damage
Angrebsfart|Attack speed
Fart|Speed
Undvigelse|Dodge
Livsdræn|Life steal
Flere fund|Better finds
Fældede fjender|Enemies slain
Dybeste etage|Deepest floor
ingen endnu|none yet
{0}, niveau {1}|{0}, level {1}
Du har {0} egenskabspoint|You have {0} attribute points
Du får 3 egenskabspoint pr. niveau|You get 3 attribute points per level
Mere {0}|More {0}
Fordel for mig|Spend them for me
Lyd|Sound
Effekter|Effects
Musik|Music
Slå al lyd fra|Mute all sound
Skærm|Screen
Vis skadetal|Show damage numbers
Rystelser|Screen shake
Batterisparer|Battery saver
Roligere billede og færre effekter. Skærmen hviler, når du holder pause.|Calmer picture and fewer effects. The screen rests when you take a break.
Tændt, fordi din telefon sparer på strømmen.|On because your phone is saving power.
Tænder selv, når telefonen sparer på strømmen.|Turns on by itself when the phone is saving power.
Dit eget valg gælder igen, når batterispareren er slukket.|Your own choice applies again when the battery saver is off.
Hviler. Tryk for at fortsætte|Resting. Tap to continue
Kortets størrelse|Map size
Størst|Largest
Rute på kortet|Route on the map
Pil, der viser vej|Arrow that shows the way
Vis billeder i sekundet|Show frames per second
Mål en stor kamp|Measure a big fight
Mål igen|Measure again
Sidste måling: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Last result: {0} frames per second, {1} at the heaviest, {2} stutters, {3}
Store kampe: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Big fights: {0} frames per second, {1} at the heaviest, {2} stutters, {3}
Måler. {0} sekunder igen|Measuring. {0} seconds left
Spillet gemmer selv. Du kan stoppe når som helst.|The game saves by itself. You can stop at any time.
Nyt|New
Grafik|Graphics
Automatisk|Automatic
Mellem|Medium
Flydende|Performance
Balance|Balanced
Flot|Quality
Måler din telefon og vælger selv|Measures your phone and chooses for you
Kører lettest og sparer på batteriet|Runs lightest and saves battery
Næsten lige så flot, men lettere at køre|Looks almost as good, but runs lighter
Alt er slået til|Everything is switched on
Lige nu:|Right now:
Gnister og dis|Sparks and mist
Fjender og farefelter er lige tydelige på dem alle.|Enemies and danger zones are equally clear on all of them.
Kamera|Camera
Tæt|Close
Langt|Far
Sprog|Language
Styring|Controls
Du kan ikke gå uden våben|You cannot go without a weapon
1 ting er smadret|1 item scrapped
{0} ting er smadret|{0} items scrapped
giver intet|gives nothing
Du har taget {0} ting på|You have equipped {0} items
Du har allerede det bedste på|You already wear the best
Du mangler guld|You need more gold
Vejsten|Waystone
Dødsport|Death gate
Vejstenen|The Waystone
Om spillet|About the game
{0} af {1} lande fundet|{0} of {1} lands found
Prøver|Trials
Dungeons fundet|Dungeons found
Steder fundet|Places found
Samlet fremgang|Total progress
Steder|Places
Glemte lys|Forgotten lights
Bosser|Bosses
Lande|Lands
I gang: {0}|In progress: {0}
Tal med {0} her i landet|Talk to {0} here in this land
Historien fører dig hertil|The story will lead you here
Der kommer flere, når du er nået længere|More will come when you have travelled further
Se efter søjler af lys langt fra vejen|Look for pillars of light far from the road
Kolde fyrfade, langt fra vejen|Cold braziers, far from the road
Kommer kun om natten|Only comes at night
Nogle kommer kun om natten|Some only come at night
Kommer kun en gang imellem|Only shows itself now and then
Gå ned i {0}|Go down into {0}
Én venter bag dødsporten|One waits behind the death gate
Du har ikke fundet vejen endnu|You have not found the way yet
1 land er ikke fundet endnu|1 land is not found yet
{0} lande er ikke fundet endnu|{0} lands are not found yet
Belønningen ved 100 %|The reward at 100%
Den er din, og den bliver hos dig|It is yours, and it stays with you
Den venter på dig i lejren|It is waiting for you in camp
Der er kommet nyt i verden, siden du klarede det hele|New things have come to the world since you completed it all
Titlen|The title
Den, der så det hele|The one who saw it all
{0} for altid|{0} forever
En legendarisk ting til din klasse|A legendary item for your class
Farven, magien og fodsporene Morgenrøde|The Dawnlight colour, magic and footprints
En fest i lejren|A feast in camp
Morgenrøde|Dawnlight
Klar 100 % af verden med en helt|Complete 100% of the world with one hero
Du har klaret alt i hele verden|You have completed everything in the whole world
Der venter noget på dig i lejren|Something is waiting for you in camp
Farven, magien og fodsporene Morgenrøde ligger under Udseende|The Dawnlight colour, magic and footprints are under Appearance
100 % klaret|100% complete
Rejs hertil|Travel here
Luk siden|Close the panel
Ukendt land|Unknown land
Der går en vej hertil fra {0}.|A road leads here from {0}.
Gå selv derhen, så letter tågen.|Walk there yourself, and the fog will lift.
Genvejen til lejren er åben|The shortcut to camp is open
Sværhed: {0}|Difficulty: {0}
Porten står i {0}. Gå selv derhen første gang.|The gate is in {0}. Go there yourself the first time.
Porten står i {0}, men den er låst, til {1} er faldet. Gå selv derhen første gang.|The gate is in {0}, but it is locked until {1} has fallen. Go there yourself the first time.
{0} Niveau {1} til {2}.|{0} Level {1} to {2}.
{0} Niveau {1}.|{0} Level {1}.
Du er her|You are here
Lejren|The camp
Niveau {0} til {1}|Level {0} to {1}
Vejstenen er ikke fundet|Waystone not found yet
Ylvas varer|Ylva's Wares
Stadig i live. Kræfterne beholder jeg, men vejret må du gerne trække lidt endnu.|Still alive. I am keeping your power, but you may go on breathing a little longer.
Kan du mærke jorden? Han bærer klokken for mig nu.|Do you feel the ground? He carries the bell for me now.
Et lille stykke af dine kræfter slap ud. Det sker ikke igen.|A small piece of your power got loose. It will not happen again.
Syv nætter ledte du efter mig. Nu står du her, uden en skramme.|Seven nights you searched for me. Now you stand here without a scratch.
Sikke mange kræfter. Dem tager jeg.|So much power. I will take it.
Stormens hjerte|The heart of the storm
Fæld dem alle|Cut them all down
Dér står han. Kan du huske klangen fra sandet?|There he stands. Do you remember the sound from the sand?
Klokken har stået stille siden i går. Tak for det.|The bell has been still since yesterday. Thank you for that.
Morvar døbte min søn. Jeg er glad for, at det blev dig.|Morvar christened my son. I am glad it was you.
Så abbeden er borte. Hvem holder nu døren?|So the abbot is gone. Who holds the door now?
Kharn var min bror. Du gjorde det, jeg ikke kunne.|Kharn was my brother. You did what I could not.
Der er ingen røg over Glødkløften i dag.|There is no smoke over the Ember Rift today.
De siger, at du slog en dæmon. Du ser mindre ud, end jeg troede.|They say you slew a demon. You look smaller than I thought.
Jeg sov hele natten. Det har jeg ikke gjort i syv år.|I slept all night. I have not done that in seven years.
Hør. Der er ingen, der hvisker.|Listen. No one is whispering.
Du er kommet op igen. Det gør folk ellers ikke.|You came back up. People do not usually do that.
Jorden rystede, og så blev der stille. Var det ham med klokken?|The ground shook, and then it went quiet. Was it the one with the bell?
Så stor som en bakke, siger de. Og du slog den ned.|Big as a hill, they say. And you brought it down.
Jeg så den gå forbi som barn. Nu går den ikke mere.|I saw it walk by as a child. It walks no more.
Skoven lugter af regn igen.|The forest smells of rain again.
De gamle træer knirker anderledes i dag.|The old trees creak differently today.
Så den kunne altså dø. Godt at vide.|So it could die after all. Good to know.
Noget stort væltede ude ved karrene. Vi kunne høre det her.|Something big fell over out by the vats. We could hear it here.
Slaggekongen? Ham skræmte min mor os med.|The Slag King? My mother used to scare us with him.
Du har aske i håret. Det klæder dig.|You have ash in your hair. It suits you.
En konge mindre. Det er sjældent en dårlig dag.|One king less. That is rarely a bad day.
Hald lå i sin grav, til nogen kaldte. Nu ligger han der igen.|Hald lay in his grave until someone called. Now he lies there again.
Færgen ligger stille. Endelig.|The ferry lies still. At last.
Rorik skyldte mig for tre tønder sild. Det er glemt nu.|Rorik owed me for three barrels of herring. That is forgotten now.
Man siger, at havet gik ud i nat.|They say the sea went out last night.
En dronning. Du har slået en dronning ihjel.|A queen. You have killed a queen.
Ulvene hyler ikke mere om natten.|The wolves no longer howl at night.
Er det dens tand, du går med?|Is that its tooth you are wearing?
Man kan tænke højt igen.|One can think out loud again.
Den hørte alt. Jeg håber, den ikke nåede at sige det videre.|It heard everything. I hope it had no time to pass it on.
Du ser ud, som om du har været død.|You look as if you have been dead.
Rejs dig, børst støvet af, og gå derned igen.|Get up, brush off the dust and go back down.
Vi hørte dig falde helt herop.|We heard you fall all the way up here.
Dit bælte er tomt. Gå ikke ud sådan.|Your belt is empty. Do not go out like that.
Ingen eliksirer? Du er modig. Eller glemsom.|No potions? You are brave. Or forgetful.
Regn igen. Bålet hader det.|Rain again. The fire hates it.
Søg ly, før du ruster.|Find shelter before you rust.
Kom hen til bålet. Du fryser jo.|Come to the fire. You are freezing.
Du burde sove.|You should be asleep.
Om natten går de tættere på muren.|At night they come closer to the wall.
Hold dig i lyset.|Stay in the light.
Dér går den, der gik hele vejen ned.|There goes the one who went all the way down.
Flyt jer. Lad vores helt komme til ilden.|Move over. Let our hero get to the fire.
Min datter vil være som dig. Jeg har sagt nej.|My daughter wants to be like you. I said no.
Et nyt ansigt. De plejer ikke at komme gående.|A new face. They do not usually come walking.
Du har sand i støvlerne. Kom du den vej?|You have sand in your boots. Did you come that way?
Sæt dig ved ilden, hvis du vil.|Sit by the fire if you like.
Se dig om. Det koster kun noget, hvis du tager det med.|Look around. It only costs something if you take it with you.
Har du tasken fuld igen?|Is your bag full again?
Vis mig klingen. Nej, den anden side.|Show me the blade. No, the other side.
Jernet er varmt. Sig til, hvis du skal bruge noget.|The iron is hot. Say so if you need anything.
Jeg kendte dine skridt.|I knew your steps.
Klokken er stille. Det er værre, end når den ringer.|The bell is quiet. That is worse than when it rings.
Du går for højt. De kan høre dig.|You walk too loudly. They can hear you.
Der er spor ude ved porten. Friske.|There are tracks out by the gate. Fresh ones.
Må asken falde let på dig.|May the ash fall lightly on you.
Jeg bad for dig. Det hjalp vist.|I prayed for you. It seems to have helped.
Godt at se dig på benene.|Good to see you on your feet.
Hej igen.|Hello again.
Er der mange af dem derude?|Are there many of them out there?
Pas på dig selv derude.|Take care of yourself out there.
Du tager for meget for de pile.|You charge too much for those arrows.
Du tager for lidt for dine sværd.|You charge too little for your swords.
Mine sværd knækker ikke.|My swords do not break.
Nej. Derfor kommer ingen igen.|No. That is why no one comes back.
Hører du klokken?|Do you hear the bell?
Den ringer ikke.|It is not ringing.
Nej. Det er det, jeg mener.|No. That is what I mean.
Du larmer, Brok. De kan høre dig helt ude i skoven.|You are noisy, Brok. They can hear you all the way out in the forest.
Godt. Så ved de, at vi har våben.|Good. Then they know we have weapons.
En lille gave til klostret?|A small gift for the monastery?
Klostret er fuldt af døde.|The monastery is full of the dead.
Så en lille gave til mig.|Then a small gift for me.
Der var tre ved porten i nat.|There were three at the gate last night.
Fire. Den ene trak ikke vejret.|Four. One of them was not breathing.
Er suppen færdig?|Is the soup ready?
Den har været færdig siden i går.|It has been ready since yesterday.
Hvem har taget min kande?|Who took my jug?
Den står, hvor du stillede den.|It is where you put it.
Det var dér, den ikke var.|That is where it was not.
Tror du, vi kommer hjem igen?|Do you think we will ever get home?
Jeg tror, vi får spist i aften. Længere er jeg ikke nået.|I think we will eat tonight. I have not got further than that.
Den nye helt spiser for tre.|The new hero eats for three.
Og slår for ti. Lad være med at tælle.|And fights for ten. Stop counting.
Jeg drømte om havet.|I dreamed of the sea.
Så vågn op. Det kommer her aldrig.|Then wake up. It never comes here.
Du snorker.|You snore.
Jeg holder dem væk.|I am keeping them away.
Portvagt|Gatekeeper
Holder ilden|Keeps the fire
Stig|Stig
Gerda|Gerda
Porten er åben. Det er dem derude, der er lukkede.|The gate is open. It is those out there who are shut.
Jeg tæller dem, der går ud. Jeg tæller igen, når de kommer hjem.|I count those who go out. I count again when they come home.
Stille nat. Det kan jeg ikke lide.|A quiet night. I do not like it.
Et stykke brænde til, så holder den til i morgen.|One more log and it will last until morning.
Rør ikke gryden.|Do not touch the pot.
Sæt dig. Ilden er for alle.|Sit down. The fire is for everyone.
Eliksir for {0} guld ({1} af {2})|Potion for {0} gold ({1} of {2})
Tag en chance for {0} guld|Take a chance for {0} gold
Køb for {0} guld|Buy for {0} gold
Tryk på en vare for at se den. Hun har nye varer, hver gang du er steget i niveau.|Tap an item to look at it. She has new wares every time you gain a level.
Broks esse|Brok's Forge
Vælg det udstyr, Brok skal arbejde på.|Pick the gear Brok should work on.
Smelt 3 {0} {1} til 1 {2}|Fuse 3 × {0} {1} into 1 {2}
Kan ikke blive bedre|Cannot get any better
Forstærk for {0} guld|Reinforce for {0} gold
Bor et hul for {0} guld|Drill a socket for {0} gold
Byt {0} ud for {1} guld|Swap {0} for {1} gold
Hver forstærkning gør alle tal på tingen 10 % bedre.|Each reinforcement makes every number on the item 10% better.
Der er ikke noget her endnu.|There is nothing here yet.
Tasken er fuld|Your bag is full
Du faldt|You fell
Du er faldet|You have fallen
Sted|Place
Prøv igen|Try again
Til lejren|To the camp
Rejs til lejren|Travel to camp
Sværhedsgrad|Difficulty
Fæld Kharn Smeltefyrste for at åbne Mareridt.|Slay Kharn to unlock Nightmare.
Klaret på {0}. Prøv igen|Done in {0}. Try again
Gå ind|Enter
Dage i træk: {0}|Days in a row: {0}
Tid: {0}|Time: {0}
Tid: {0}, din bedste i dag|Time: {0}, your best today
Du fik {0} og {1} guld.|You got {0} and {1} gold.
Du fik {0}|You got {0}
Dage i træk: {0}. Hver tredje dag giver en unik ting mere.|Days in a row: {0}. Every third day gives one more unique item.
Belønningen er hentet i dag. I morgen er der en ny prøve.|You have claimed today's reward. There is a new trial tomorrow.
Dagens prøve er klaret|Daily Trial complete
Dagens prøve igen|Daily Trial again
Dagens prøve {0}|Daily Trial {0}
Tre etager med to regler, som kun gælder i dag.|Three floors with two rules that only apply today.
Klaret i dag. Bedste tid: {0}.|Done today. Best time: {0}.
Belønning: en sætdel eller en unik ting, en ædelsten og guld.|Reward: a set piece or a unique item, a gem and gold.
Ikke nu|Not now
Etage {0} af 3: find lysporten|Floor {0} of 3: find the gate of light
Ny rejse: {0}|New journey: {0}
Sværhedsgrad: {0}|Difficulty: {0}
Fjender slår mildere og falder hurtigere|Enemies hit softer and fall faster
Fjender slår mildere|Enemies hit softer
og falder hurtigere|and fall faster
Fjender er langt farligere,|Enemies are far deadlier,
men giver bedre bytte|but drop better loot
Sådan er spillet tænkt|The way the game is meant to be
Fjender er langt farligere, men giver bedre bytte|Enemies are far deadlier, but drop better loot
De tre porte|The three gates
Gå gennem Iron, Blood eller Bone|Walk through Iron, Blood or Bone
Tre porte. Vælg selv, hvor ondt det skal gøre.|Three gates. Choose for yourself how much it should hurt.
Du skifter ved vejstenen i lejren|You change it at the waystone in camp
Dybets mærke {0}|Mark of the Deep {0}
+3 % skade og +2 % liv for altid|+3% damage and +2% life forever
Ekko|Echo
Begynd|Begin
Fortsæt|Continue
Start forfra|Start over
Ny helt|New hero
Niveau {0}|Level {0}
Slet helten? Tryk igen|Delete the hero? Tap again
Hvil, handl, og gå ud ad porten|Rest, trade, and walk out of the gate
Gå, hvorhen du vil|Go wherever you like
Find skattekammeret|Find the treasure chamber
Fæld {0}|Slay {0}
{0}: find lysporten|{0}: find the gate of light
Træk her for at gå|Drag here to walk
Gå med W A S D, eller hold musen nede|Walk with W A S D, or hold the mouse button
Hold knappen nede for at slå|Hold the button to strike
Hold mellemrum nede for at slå|Hold space to strike
Din evne rammer alle omkring dig. Den koster mana, det lilla|Your skill hits everyone around you. It costs mana, the purple
Træk i en evneknap for selv at sigte. Evnen kommer, når du slipper|Drag a skill button to aim yourself. The skill comes when you let go
Rul væk, når gulvet bliver rødt, eller en fjende løfter armen|Roll away when the floor turns red or an enemy raises an arm
Slå med den blå knap nederst, lige før fjenden rammer. Så vakler den|Tap the blue button at the bottom just before the enemy hits. Then it staggers
Din ultimative evne er fyldt op. Brug den, når der er mange|Your ultimate is full. Use it when there are many
Krukker, kasser og tønder kan smadres. Nogle gange ligger der lidt i dem|Jars, crates and barrels can be smashed. Sometimes there is a little something inside
Du bløder. Drik en eliksir|You are bleeding. Drink a potion
Pilen på gulvet viser vejen, når der er roligt|The arrow on the floor shows the way when it is quiet
Du er steget et niveau. Tryk på dit billede, og vælg en evne|You have gained a level. Tap your portrait and pick a skill
En af dine evner kan nu virke på to måder. Tryk på dit billede, og vælg|One of your skills can now work in two ways. Tap your portrait and pick
Løb hen til kister og lysende altre for at bruge dem|Run up to chests and glowing altars to use them
Lyset fører ned til næste etage. Gå ind i det, når du er klar|The light leads down to the next floor. Step into it when you are ready
Her er du i sikkerhed. Tal med folk på den store knap, og tag vejstenen ned igen|You are safe here. Talk to people with the big button, and take the waystone back down
Råd undervejs|Tips along the way
Hjælp til styringen|Help with the controls
Venstre tommel|Left thumb
Højre tommel|Right thumb
Tilpas knapper og joystick|Adjust buttons and joystick
Træk i en knap for at flytte den. Tryk på en for at ændre dens størrelse.|Drag a button to move it. Tap one to change its size.
Der er ikke plads til mere. Flyt en knap lidt væk først.|There is no room for more. Move a button away first.
Alle knapper|All buttons
Joystickets størrelse|Joystick size
Følsomhed|Sensitivity
Venstrehåndet|Left-handed
Skjul joysticket|Hide the joystick
Nulstil|Reset
Fold sammen|Fold
Slagknappen|Attack button
Første evne|First skill
Anden evne|Second skill
Tredje evne|Third skill
Den ultimative evne|The ultimate skill
Træk for at løbe. Et lille træk får dig til at gå|Drag to run. A small drag makes you walk
Stor knap|Big button
Hold nede for at slå, eller tal med folk|Hold to strike, or talk to people
Tre små knapper|Three small buttons
Dine evner. Tryk for at ramme den nærmeste, eller træk i knappen for selv at sigte|Your skills. Tap to hit the nearest, or drag the button to aim yourself
Knap med en ring|Button with a ring
Ultimativ evne. Fyldes, når du slår og dræber|Ultimate. Fills when you hit and kill
Støvle|Boot
Rul væk. Du kan ikke rammes imens|Roll away. You cannot be hit meanwhile
Skjold|Shield
Gravkorets|Grave Choir's
Vindjægerens|Wind Hunter's
{0}. Tryk lige før et slag, så vakler fjenden|{0}. Tap just before a blow and the enemy staggers
Flaske|Bottle
Drik en eliksir|Drink a potion
Gå|Walk
Mellemrum|Space
Slå, eller tal med folk|Strike, or talk to people
1 til 3|1 to 3
Dine evner|Your skills
4 eller R|4 or R
I og T|I and T
Taske og evner|Bag and skills
Sådan spiller du|How to play
Rødt på gulvet|Red on the floor
Flyt dig, før cirklen er fuld|Move before the circle is full
Kors og krone|Cross and crown
Fjender med kors hjælper de andre. Krone er en leder|Enemies with a cross help the others. A crown is a leader
Lyssøjler|Pillars of light
Bytte. Gul er sjælden, grøn er sæt, orange er unik|Loot. Yellow is rare, green is set, orange is unique
Pil på gulvet|Arrow on the floor
Viser vejen til opgaven eller lysporten|Shows the way to the quest or the gate of light
Dybderus|Deep Frenzy
Slå uden pause, så slår du hårdere|Strike without pause and you hit harder
Tilbage|Back
Vis rådene igen|Show the tips again
Rådene kommer igen undervejs|The tips will come back along the way
Åben!|Open!
Urørlig|Untouchable
Perfekt!|Perfect!
Pareret|Parried
Ikke klar endnu|Not ready yet
Sjæleløse|Soulless
Edderkopper|Spiders
Skytter|Archers
Udvalgt|Chosen
Igen!|Again!
Skjold brudt|Shield broken
Blokeret|Blocked
Fang den, før den slipper væk|Catch it before it gets away
Skattetyven slap væk|The thief got away
Skattetyven er fanget|The thief is caught
Porten er låst|The gate is locked
Kharn Smeltefyrste bærer nøglen|Kharn, Lord of the Smelt, carries the key
Op til {0}|Up to {0}
Låst|Locked
Du fandt en skjult hule|You found a hidden cave
Vejstenen er vækket|The waystone has awakened
Du kan rejse hertil fra andre vejsten|You can travel here from other waystones
Et ritual er i gang|A ritual has begun
Stop dem, før det lykkes|Stop them before it succeeds
Ritualet er stoppet|The ritual is stopped
Ritualet lykkedes|The ritual succeeded
Noget svarede dem|Something answered them
En stjerne falder|A star is falling
Nå den, før gløden dør|Reach it before the glow dies
Faldet stjerne|Fallen star
Stjernens kraft|Power of the star
{0}, og din store evne er klar|{0}, and your ultimate is ready
Din gemte helt er fundet|Your saved hero was found
En {0} på niveau {1} ligger gemt fra sidst.|A {0} at level {1} was saved last time.
Hent den|Load it
Behold den nye|Keep the new one
Hvilken helt vil du beholde?|Which hero do you want to keep?
Helten er spillet på to enheder. Vælg den, du vil beholde.|This hero was played on two devices. Choose the one to keep.
På denne enhed|On this device
På den anden enhed|On the other device
Behold den her|Keep this one
Brug den anden|Use the other one
Købmand|Merchant
Smed|Smith
Henrettet|Executed
{0} er faldet|{0} have fallen
Et nyt evnepoint|A new skill point
Et nyt evnepoint og 3 egenskabspoint|A new skill point and 3 attribute points
Undveg|Dodged
Druknet ansigt giver dig livet tilbage|Drowned Face gives your life back
Mangler mana|Not enough mana
Ingen fjender nær|No enemies nearby
Vælg, hvor du vil hen|Choose where to go
Rejs til et andet sted|Travel somewhere else
Tal|Talk
Handl|Trade
Smedje|Smithy
Rejs|Travel
Ryd|Clear
Mindre|Less
Mere|More
Krukker|Jars
Udødelig|Immortal
Frie evner|Free skills
{0} skade i sekundet|{0} damage per second
Fæld den|Slay it
Ny etage|New floor
Drejer din skærm|Turn your screen
+1 evnepoint|+1 skill point
+{0} evnepoint|+{0} skill points
+1 eliksir|+1 potion
+2 eliksirer|+2 potions
-1 eliksir|-1 potion
+{0} guld|+{0} gold
Kritisk|Critical
Tre sorte lys|Three Black Candles
Sluk de tre sorte lys på Gravmarken|Snuff the three black candles in the Grave Fields
Sort lys|Black candle
Et af mine øjne. Tag det. Jeg har flere, end du har hænder.|One of my eyes. Take it. I have more of them than you have hands.
Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det.|Why do you not whisper back? All the others did.
Nu kan jeg ikke se dig. Det gør ikke noget. Jeg kan høre dig trække vejret.|Now I cannot see you. It does not matter. I can hear you breathe.
Kom op til klostret. Abbeden holder døren for dig. Det gjorde han også for mig.|Come up to the abbey. The abbot is holding the door for you. He did the same for me.
Klokken, der tav|The Bell That Fell Silent
Find munken, der overlevede|Find the monk who survived
Stop! Sig noget. Godt. Det er din egen stemme.|Stop! Say something. Good. That is your own voice.
Det er sådan, man kender dem. De taler alle sammen med den samme. Den kom op ad brønden for syv nætter siden, og den bad Abbed Morvar om knebelen fra klokken. Han gav den bort.|That is how you know them. They all speak with the same one. It came up the well seven nights ago and asked Abbot Morvar for the clapper of the bell. He gave it away.
Jeg løber til lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|I am running for the camp. Cross the Waterfall Bridge. The drowned brothers find no peace until someone lights their candles.
Jeg bliver her i lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|I will stay here in the camp. Cross the Waterfall Bridge. The drowned brothers find no peace until someone lights their candles.
Jeg finder abbeden|I will find the abbot
De druknedes lys|Lights of the Drowned
Tænd de tre sjælelys|Light the three soul candles
Sjælelys|Soul candle
Lad dem ligge i mørket. De synger smukkere der.|Leave them in the dark. They sing more beautifully there.
Én til, og de holder op med at synge for mig.|One more, and they will stop singing for me.
Tre stemmer hvisker tak gennem vandet. Så hvisker de i munden på hinanden: "Den har ingen mund. Den har aldrig haft en mund. Lad den ikke få en."|Three voices whisper their thanks through the water. Then they whisper over each other: "It has no mouth. It never had a mouth. Do not let it get one."
Den lille klokke|The Little Bell
Ring med den lille klokke, og hold stand|Ring the little bell and hold your ground
Klokken revner på det sidste slag. Et øjeblik er der helt stille.|The bell cracks on the last stroke. For a moment everything is still.
Så svarer noget nedefra. Det ringer ikke. Det efterligner lyden, og det rammer næsten rigtigt.|Then something answers from below. It does not ring. It mimics the sound, and it gets it almost right.
Abbedens bøn|The Abbot's Prayer
Fæld Abbed Morvar|Defeat Abbot Morvar
Nu er her stille. Det er første gang i syv nætter, at det er mig selv, der taler.|It is quiet now. For the first time in seven nights, it is I who speak.
Klokken holdt den ikke nede. Den ringede, så vi ikke kunne høre den bede. Knebelen er smedet af det samme, som Stemmen er lavet af. Den, der bærer den, kan den tale igennem.|The bell never held it down. It rang so that we could not hear it beg. The clapper is forged from the same thing the Voice is made of. It can speak through whoever carries it.
Tag den. Bær den ikke længe.|Take it. Do not carry it for long.
Morvars sidste ønske|Morvar's Last Wish
Morvar ånder stadig deroppe. Han beder om fred.|Morvar is still breathing up there. He asks for peace.
Men Stemmen har efterladt en kraft i ham, og den kunne blive din.|But the Voice has left a power in him, and it could be yours.
Giv ham fred|Give him peace
Morvar lukker øjnene. Hans sidste velsignelse bliver hos dig: +25 liv for altid.|Morvar closes his eyes. His last blessing stays with you: +25 life forever.
Tag hans kraft|Take his power
Kulden løber op ad din arm og bliver der: +8 % skade for altid. Et sted under dig ler nogen.|The cold runs up your arm and stays there: +8% damage forever. Somewhere beneath you, someone laughs.
Smedens mærke|The Smith's Mark
Vis Brok knebelen i lejren|Show Brok the clapper in camp
Lad mig se den knebel. Læg den på bordet. Ikke tæt på mig.|Let me see that clapper. Put it on the table. Not close to me.
Se mærket her under kanten. Det er min brors. Kharn gik ned i smedjen under verden for tyve år siden, og jeg har fortalt alle, at han var død.|See the mark here under the rim. It is my brother's. Kharn went down to the smithy beneath the world twenty years ago, and I told everyone he was dead.
Den gamle knebel knækkede. Min bror smedede en ny.|The old clapper broke. My brother forged a new one.
Hvis han kan smede en knebel, kan han også smede en mund. Gå gennem Den døde skov og videre til Slaggemarken. Men skoven hvisker, og folk går i ring derude.|If he can forge a clapper, he can forge a mouth. Go through the Dead Forest and on to the Slag Fields. But the forest whispers, and people walk in circles out there.
Jeg finder ham|I will find him
Hviskestenene|The Whispering Stones
Knus de tre hviskesten i Den døde skov|Break the three whispering stones in the Dead Forest
Hviskesten|Whispering stone
Du går i ring. Du har været her før. Du har altid været her.|You are walking in circles. You have been here before. You have always been here.
Din mor kalder på dig. Hører du det ikke? Det er mig, der gør det.|Your mother is calling you. Do you not hear it? That is me doing it.
Der blev helt stille i skoven. Jeg kunne høre min egen buestreng for første gang i en uge.|The forest went completely quiet. I could hear my own bowstring for the first time in a week.
Vejen mod Slaggemarken er åben. Pas på. Den, der taler højest derude, er ikke en smed.|The road to the Slag Fields is open. Be careful. The one who talks loudest out there is no smith.
Fæld Herolden på Slaggemarken|Slay the Herald in the Slag Fields
Det var min bedste mund. Han kunne så mange sange.|That was my best mouth. He knew so many songs.
Kharn er næsten færdig med den nye. Kom ned og se den. Den har din størrelse.|Kharn is almost done with the new one. Come down and see it. It is your size.
Brødrenes esse|The Brothers' Forge
Find Kharns tre ambolte|Find Kharn's three anvils
Kharns ambolt|Kharn's anvil
Han hamrede her, til hans hænder glemte, hvad de var.|He hammered here until his hands forgot what they were.
Han spurgte aldrig, hvem den var til. Ingen spørger nogensinde.|He never asked who it was for. Nobody ever asks.
På den sidste ambolt har Kharn ridset en linje:|On the last anvil Kharn has scratched a line:
"Den lovede mig, at jeg måtte holde op, når munden passer. Den passer aldrig."|"It promised I could stop when the mouth fits. It never fits."
Bryd de tre lænker om porten|Break the three chains around the gate
Lænke|Chain
Lænkerne er ikke for at holde dig ude.|The chains are not there to keep you out.
Han satte dem selv på. For at blive.|He put them on himself. So that he would stay.
Den tredje lænke falder. Langt under dig ler nogen, og midt i latteren er der en, der græder.|The third chain falls. Far below you someone laughs, and in the middle of the laughter someone is crying.
Vejen til Smeltetronen er åben.|The way to the Molten Throne is open.
Smeltefyrsten|The Smelt Lord
Fæld Kharn Smeltefyrste|Slay Kharn, Lord of the Smelt
Du lugter af Broks esse. Lever han?|You smell of Brok's forge. Is he alive?
Jeg smedede den en mund. Den kunne ikke bruge jern. Den vil have én, der er gået hele vejen derned af sig selv. Én, der bærer knebelen.|I forged it a mouth. It could not use iron. It wants one who has walked all the way down on their own. One who carries the clapper.
Det er dig, den har kaldt på. Siden den første nat. Gå ned, og sig nej til den. Det har ingen prøvet.|It is you it has been calling. Since the first night. Go down and tell it no. Nobody has tried that.
Broks bror|Brok's Brother
Du har set Kharn. Det kan jeg se på dig.|You have seen Kharn. I can tell by looking at you.
Er der noget, jeg skal vide?|Is there something I should know?
Sig, at han spurgte efter ham|Say that he asked for him
Brok hører det uden at sige noget. Så smiler han for første gang. Fra nu af tager han kun halv pris for sit arbejde.|Brok hears it without a word. Then he smiles for the first time. From now on he charges only half for his work.
Behold det for dig selv|Keep it to yourself
Kharns glød slukkes i din hånd. Du beholder varmen: +10 % kritisk skade og +5 % angrebsfart for altid.|Kharn's ember goes out in your hand. You keep the warmth: +10% critical damage and +5% attack speed forever.
Få Stemmen til at tie|Silence the Voice
Tag dem tilbage. Kræfterne fra sandet. De blev aldrig mine.|Take it back. The strength from the sand. It was never mine.
I tusind år har I ringet, så I slap for at høre mig bede. Jeg bad om at måtte sove.|For a thousand years you have rung, so that you would not have to hear me beg. I begged to be allowed to sleep.
Nu holder du knebelen. Ring, og jeg sover, så længe nogen husker at ringe. Knus den, og jeg er væk. Så er her ingen, der svarer jer mere.|Now you hold the clapper. Ring, and I sleep for as long as someone remembers to ring. Crush it, and I am gone. Then no one here will ever answer you again.
Klokken venter|The Bell Waits
Knebelen er din nu, og klokken hænger deroppe.|The clapper is yours now, and the bell hangs up there.
Ring, og Stemmen sover, så længe nogen husker det. Knus knebelen, og den er væk for altid. Så er vi alene hernede.|Ring, and the Voice sleeps for as long as someone remembers. Crush the clapper, and it is gone forever. Then we are alone down here.
Ring med klokken|Ring the bell
Klokken lyder over Askeporten for første gang i ugevis. Børnene græder ikke længere om natten. Nogen skal ringe igen i morgen, og alle ved, at det bliver dig.|The bell sounds over Ashgate for the first time in weeks. The children no longer cry at night. Someone must ring again tomorrow, and everyone knows it will be you.
Klokkens fred: +20 % erfaring og guld for altid.|Peace of the bell: +20% experience and gold forever.
Knus knebelen|Crush the clapper
Der kommer ingen lyd. Så ånder hele dybet ud på én gang, og stjernerne over Askeporten ser nærmere ud. Ingen ved, hvad der kommer nu. For første gang er det ikke bestemt på forhånd.|There is no sound. Then the whole deep breathes out at once, and the stars above Ashgate look closer. Nobody knows what comes next. For the first time it has not been decided beforehand.
Dybets kræfter: +30 % chance for sjældne fund for altid.|Powers of the deep: +30% chance of rare finds forever.
Det tavse sand|The Silent Sand
Kom gennem muren|Get through the wall
Find den gamle port|Find the old gate
Hvor du vågnede|Where you woke
De faldnes lejr|Camp of the fallen
Den gamle port|The old gate
Gå selv ud ad porten. Vejsten og steder, du finder, kommer frem her.|Walk out through the gate. Waystones and places you find appear here.
De døde holder på dig|The dead are holding on to you
Fyrre brødre. Jeg lærte dem at kende på deres fodtrin. Nu kender jeg dine.|Forty brothers. I learned to know them by their footsteps. Now I know yours.
Her går alle, der ledte efter hinanden. De er meget tæt på.|Everyone who went looking for each other walks here. They are very close.
Mærk varmen. Sådan føles det, når nogen er lavet til noget.|Feel the heat. That is what it is like to be made for something.
Bank, bank. Han hamrer stadig. Han tror, det er hans egen idé.|Knock, knock. He is still hammering. He thinks it is his own idea.
Der er du. Jeg har holdt en plads.|There you are. I have saved you a seat.
Herfra er der ingen bund. Jeg har selv ledt.|There is no bottom from here. I have looked for it myself.
Shh. Hun ruger.|Shh. She is brooding.
Han var konge. Jeg lod ham beholde kronen.|He was a king. I let him keep the crown.
Se dig godt for. En af jer går ud igen.|Look carefully. One of you will walk out again.
Du finder alt det, de gemte. Selv det, de gemte for mig.|You find everything they hid. Even what they hid from me.
Au. Nej, det gør ikke ondt. Jeg ville bare se, om du stoppede.|Ow. No, it does not hurt. I only wanted to see if you would stop.
Tresindstyve. Du tæller ikke. Det gør jeg.|Sixty. You are not counting. I am.
De bliver ikke færre, når du slår dem ihjel. Kun mere stille.|There are no fewer of them when you kill them. They are only quieter.
Du er blevet god til det her. Hvem tror du, du øver dig for?|You have become good at this. Who do you think you are practising for?
Læg dig ned. Jeg skal nok sige det til dem deroppe.|Lie down. I will tell the ones up there.
Sådan. Det var ikke så svært.|There. That was not so hard.
Du kommer igen. Det gør du altid. Derfor valgte jeg dig.|You will come back. You always do. That is why I chose you.
Hils Edda. Hun svarede mig engang.|Say hello to Edda. She answered me once.
Dit hjerte larmer. Jeg kunne få det til at tie.|Your heart is loud. I could make it be quiet.
Du slog en konge ihjel for at komme forbi. Det gjorde jeg også.|You killed a king to get past. So did I.
De døde på Gravmarken taler alle med den samme stemme. Ingen ved, hvis den er.|The dead in the Grave Fields all speak with the same voice. Nobody knows whose it is.
Den kom op ad klostrets brønd for syv nætter siden og bad abbeden om klokkens knebel.|It came up the abbey well seven nights ago and asked the abbot for the clapper of the bell.
Den har ingen mund. Den, der bærer knebelen, kan den tale igennem. Nu bærer du den.|It has no mouth. It can speak through whoever carries the clapper. Now you carry it.
Den har kaldt på dig fra den første nat. Den venter på Klokkens bund.|It has been calling you since the first night. It waits at the Bell's End.
Stemmen er tavs. Klokken venter på din beslutning.|The Voice is silent. The bell awaits your decision.
Klokken i Askeklostret har ringet hver nat i tusind år. For syv nætter siden holdt den op.|The bell of the Ashen Abbey has rung every night for a thousand years. Seven nights ago it stopped.
Nu går de døde, og de taler alle med den samme stemme.|Now the dead walk, and they all speak with the same voice.
Rejs jer, brødre. Den her vil lukke jeres øjne igen.|Rise, brothers. This one wants to close your eyes again.
Hør den. Den har aldrig tiet. Den har kun ventet på dig.|Hear it. It was never silent. It was only waiting for you.
Du hørte klokken og kom alligevel. Stemmen sagde, at du ville.|You heard the bell and came anyway. The Voice said you would.
Gulvet er mit. Stå, hvor du kan.|The floor is mine. Stand where you can.
Kæderne brast for hans skyld! For hans skyld!|The chains broke for its sake! For its sake!
Endnu et stykke jern til hans klokke.|One more piece of iron for its bell.
Hvem af os er dig?|Which one of us is you?
Bliv stille. Bliv her. Bliv min.|Be still. Be here. Be mine.
Endelig. Jeg har kaldt på dig, siden du fik dit navn.|At last. I have been calling you since you got your name.
Den hvæser, og gulvet svarer.|It hisses, and the floor answers.
Jeg var konge, da jeres sten var sand.|I was a king when your stones were sand.
Hvem løfter låget på min kiste?|Who lifts the lid of my coffin?
Jeg kender dit næste skridt.|I know your next step.
Jeg er den, du var, før du gik herned.|I am who you were before you came down here.
Edda|Edda
Tove|Tove
Ylva|Ylva
Brok|Brok
Broder Aske|Brother Ash
Kharn|Kharn
Morvar|Morvar
Kætteren Ulv|Ulv the Heretic
Den blinde klokker|The blind bell-ringer
Jæger|Hunter
Den sidste munk|The last monk
Tal med ham|Talk to him
Han giver op|He yields
Forbandet kiste|Cursed chest
Bind op|Untie
Giv ham en eliksir|Give him a potion
Fanget kone|Captive woman
Fangen|The captive
Såret soldat|Wounded soldier
Fange|Captive
Ylvas kasse|Ylva's crate
Jeg tabte en kasse i De knuste haller, da klokken tav. Den er tung, og den klirrer. Kig ikke i den.|I dropped a crate in the Broken Halls when the bell went silent. It is heavy, and it clinks. Do not look inside.
Du kiggede. Det er helt i orden. Jeg havde også kigget.|You looked. That is quite all right. I would have looked too.
Glødesilke|Ember Silk
Glødeedderkopper spinder silke, der ikke kan brænde. Skaf mig otte tråde, og lad være med at spørge, hvem der køber dem.|Ember spiders spin silk that cannot burn. Get me eight threads, and do not ask who buys them.
Skaf glødesilke fra glødeedderkopper|Take ember silk from ember spiders
Smukt. Kunden er mig. Jeg sover tæt på bålet.|Beautiful. The customer is me. I sleep close to the fire.
Det, de gemte|What They Hid
Munkene gemte alt i kister, også deres synder. Åbn fem af dem, og fortæl mig, hvad der var i.|The monks hid everything in chests, their sins included. Open five of them and tell me what was inside.
Åbn kister|Open chests
Guld og knogler. Det siger nok om et kloster.|Gold and bones. That says enough about an abbey.
Vand, der husker|Water That Remembers
Vandet under Vandfaldsbroen har smag af gamle ord. Fyld mine to krukker. Drik ikke af dem.|The water under the Waterfall Bridge tastes of old words. Fill my two jars. Do not drink from them.
Ylvas krukke|Ylva's jar
Fyld Ylvas krukker|Fill Ylva's jars
Tak. En slurk af det her, og man husker sin mors stemme.|Thank you. One sip of this and you remember your mother's voice.
Kun det bedste|Only the Best
Mine kunder vil have ting med navne. Find tre sjældne eller bedre, så lærer jeg dig at kende dem på lyden.|My customers want things with names. Find three that are rare or better, and I will teach you to know them by their sound.
Saml sjældne ting op|Pick up rare items
Hør, sådan ringer en god ring. Tag den her. Den ringer ikke for mig længere.|Listen, that is how a good ring rings. Take this one. It no longer rings for me.
Perlen i slaggen|The Pearl in the Slag
I Essen ligger en ædelsten, som smeden Kharn aldrig fik brugt. Golemerne passer på den. Hent den.|In the Forge lies a gem that Kharn the smith never got to use. The golems guard it. Fetch it.
Kharns perle|Kharn's pearl
Giv den til Ylva|Give it to Ylva
Hun holder den op mod ilden og siger ikke noget længe. Så betaler hun det dobbelte.|She holds it up to the fire and says nothing for a long time. Then she pays double.
Behold den|Keep it
Ylva ser på din taske og smiler. "Det havde jeg også gjort."|Ylva looks at your bag and smiles. "I would have done the same."
Godt jern|Good Iron
Sjæleløse går rundt med gode klinger og dårlige hænder. Bring mig seks sværdstumper, så gør jeg dit våben bedre.|The soulless walk around with good blades and bad hands. Bring me six broken swords and I will make your weapon better.
sværdstump|broken sword
Tag sværdstumper fra sjæleløse|Take broken swords from the soulless
Det her var engang min fars arbejde. Nu er det dit.|This was once my father's work. Now it is yours.
Min anden hammer|My Other Hammer
Jeg kastede min bedste hammer efter et genfærd i Klagegangen. Den gik lige igennem. Hent den.|I threw my best hammer at a wraith in the Wailing Gallery. It went straight through. Fetch it.
Broks hammer|Brok's hammer
Der er du, gamle ven. Nej, ikke dig. Hammeren.|There you are, old friend. No, not you. The hammer.
Prøvestenen|The Touchstone
Alle vil have ny rustning. Ingen vil passe på den gamle. Forstærk én ting hos mig, så taler vi samme sprog.|Everyone wants new armour. Nobody wants to look after the old. Reinforce one thing with me and we speak the same language.
Forstærk en ting hos Brok|Reinforce an item with Brok
Kan du høre forskellen? Det kan den, du slår, også.|Can you hear the difference? So can whoever you hit.
Hjerter af slagge|Hearts of Slag
Slaggegolemer har en kerne, der aldrig bliver kold. Fire af dem kan holde min esse i gang hele vinteren.|Slag golems have a core that never goes cold. Four of them can keep my forge going all winter.
Tag hjerter fra slaggegolemer|Take hearts from slag golems
Varm som den dag, de blev lavet. Stakkels dyr.|Warm as the day they were made. Poor beasts.
Ambolten synger|The Anvil Sings
I Essen står en ambolt, der selv kalder på jernet. Slå på den, og hold stand, til den er færdig med at synge.|In the Forge stands an anvil that calls to the iron by itself. Strike it, and hold your ground until it is done singing.
Syngende ambolt|Singing anvil
Den sang for dig. Den har ikke sunget for nogen siden Kharn.|It sang for you. It has not sung for anyone since Kharn.
Brevet|The Letter
Kharn skrev altid breve, han ikke sendte. Hvis der ligger et i Lænkeværket, vil jeg have det. Læs det ikke højt.|Kharn always wrote letters he never sent. If there is one in the Chainworks, I want it. Do not read it aloud.
Et brev|A letter
"Kære Brok. Du sagde, jeg ville brænde mig." Det er alt, der står.|"Dear Brok. You said I would burn myself." That is all it says.
Lys til de døde|Candles for the Dead
Jeg er blind, men jeg kan mærke, når et lys mangler. Der mangler fire i Klagegangen.|I am blind, but I can feel when a candle is missing. Four are missing in the Wailing Gallery.
Dødslys|Death candle
Tænd dødslysene|Light the death candles
Nu kan de se vejen. Det er mere, end jeg kan.|Now they can see the way. That is more than I can.
Søster Alvild|Sister Alvild
Min søster gik ind i Klagegangen for at trøste genfærdene. Nu er hun et af dem. Hjælp hende ud.|My sister went into the Wailing Gallery to comfort the wraiths. Now she is one of them. Help her out.
Hun sang, da du slog. Det var godt gjort. Tag hendes smykke.|She sang when you struck. That was well done. Take her jewel.
Hundrede slag|A Hundred Blows
Klokken slog hundrede slag ved midnat. Kan du? Uden at tabe rytmen?|The bell struck a hundred times at midnight. Can you? Without losing the rhythm?
Nå en Dybderus på x100|Reach a Deep Frenzy of x100
Jeg talte med. Hundrede. Måske et mere.|I counted along. A hundred. Perhaps one more.
Under alting|Beneath Everything
Dybet har ingen bund. Det siger de. Gå fem etager ned, og fortæl mig, om de lyver.|The deep has no bottom. So they say. Go five floors down and tell me if they are lying.
Nå etage 5 i Det endeløse dyb|Reach floor 5 of the Endless Deep
Ingen bund. Hm. Så faldt min tro i det mindste ikke på noget hårdt.|No bottom. Hm. Then at least my faith did not land on anything hard.
Den tørstige bøn|The Thirsty Prayer
Munkene fastede, før de gik i kamp. Gå gennem en hel etage uden at drikke en eliksir.|The monks fasted before they went into battle. Walk through a whole floor without drinking a potion.
Klar en etage uden eliksir|Finish a floor without a potion
Så er du stærkere end abbeden. Han havde altid en flaske i ærmet.|Then you are stronger than the abbot. He always had a bottle up his sleeve.
Rosenkranse|Rosaries
Kultisterne var mine brødre for en uge siden. Bring mig deres rosenkranse. Seks er nok. Jeg kan navnene.|The cultists were my brothers a week ago. Bring me their rosaries. Six is enough. I know the names.
Tag rosenkranse fra kultister|Take rosaries from cultists
Anders. Mathis. Den lille Povl. Tak.|Anders. Mathis. Little Povl. Thank you.
Den sidste salme|The Last Hymn
Salmebogen blev revet i tre på Vandfaldsbroen. Uden den husker jeg kun omkvædet.|The hymnal was torn in three on the Waterfall Bridge. Without it I only remember the chorus.
Side af salmen|Page of the hymn
Find siderne fra salmebogen|Find the pages of the hymnal
Åh. Det er ikke en salme. Det er en advarsel.|Oh. It is not a hymn. It is a warning.
Kætteren|The Heretic
Broder Ulv sagde, at klokken var ond. Vi smed ham ud. Nu går han rundt i Vandfaldsbroens skygger. Stands ham, hvis du må.|Brother Ulv said the bell was evil. We threw him out. Now he walks in the shadows of the Waterfall Bridge. Stop him if you must.
Bær dem hjem|Carry Them Home
Der ligger fem brødre i Klagegangen, som ingen har begravet. Læg en hånd på dem, så er de ikke glemt.|Five brothers lie in the Wailing Gallery whom nobody has buried. Lay a hand on them, and they are not forgotten.
En glemt broder|A forgotten brother
Læg en hånd på de glemte brødre|Lay a hand on the forgotten brothers
Fem mere. Snart er jeg den eneste, der mangler.|Five more. Soon I am the only one missing.
Første jagt|First Hunt
Du ligner en, der kan holde på en klinge. Fæld tredive af dem, så lærer jeg dit navn.|You look like someone who can hold a blade. Slay thirty of them and I will learn your name.
Fæld fjender|Slay enemies
Tredive. Jeg hedder Tove.|Thirty. My name is Tove.
Gravvogteren Grum|Grum the Grave Warden
Der går en gravvogter på Vandfaldsbroen med et navn. Dem med navne er værst. Han hedder Grum.|A grave warden walks the Waterfall Bridge with a name. The ones with names are the worst. His is Grum.
Så blev broen lidt bredere.|Now the bridge is a little wider.
Krumme buer|Bent Bows
Gravskytter bruger sener af gud ved hvad. De holder bedre end mine. Fem af dem.|Grave archers use strings of God knows what. They last longer than mine. Five of them.
Tag buesener fra gravskytter|Take bowstrings from grave archers
De lugter. De virker.|They smell. They work.
Nogle af dem lyser. Dybet har valgt dem. Fæld otte af de lysende.|Some of them glow. The deep has chosen them. Slay eight of the glowing ones.
Fæld lysende fjender|Slay glowing enemies
Otte. Dybet må finde nogle nye.|Eight. The deep must find new ones.
Moder Glød|Mother Ember
Hver edderkop har en mor. Hun bor på Slaggebroerne, og hun er større end mit telt.|Every spider has a mother. She lives on the Slag Bridges, and she is bigger than my tent.
Større end teltet, ikke? Ingen tror mig nogensinde.|Bigger than the tent, was she not? Nobody ever believes me.
Den, der ikke brænder|The One That Does Not Burn
I Lænkeværket går en golem, som selv lavaen er bange for. Kald ham Slukkeren.|In the Chainworks walks a golem that even the lava fears. Call him the Quencher.
Slukkeren|The Quencher
Den er kold nu. Altså helt kold.|It is cold now. Quite cold, I mean.
Dybets jæger|Hunter of the Deep
Gå ned i Det endeløse dyb, og fæld femten af de lysende dernede. Så har jeg ikke mere at lære dig.|Go down into the Endless Deep and slay fifteen of the glowing ones there. Then I have nothing more to teach you.
Fæld lysende fjender i Dybet|Slay glowing enemies in the Deep
Tag den her. Den var min, dengang jeg var den bedste.|Take this. It was mine back when I was the best.
Uden en skramme|Without a Scratch
En rigtig jæger bliver ikke ramt. Fæld tyve uden at tage skade.|A real hunter does not get hit. Slay twenty without taking damage.
Fæld fjender i træk uden at blive ramt|Slay enemies in a row without being hit
Tyve. Og ikke en plet på dig. Det er næsten uhøfligt.|Twenty. And not a mark on you. It is almost rude.
Fuld opsætning|Full Kit
En kæde er kun så god som det led, du glemte. Hav noget på alle otte pladser, og kom tilbage.|A chain is only as good as the link you forgot. Wear something in all eight slots and come back.
Hav udstyr på alle pladser|Wear gear in every slot
Nu ligner du en, der har tænkt sig at komme hjem igen.|Now you look like someone who plans on coming home again.
Alterets pris|The Price of the Altar
De gamle altre giver kraft, men ingen har skrevet ned, hvad de tager. Rør ved fire, og sig, hvordan du har det.|The old altars give power, but nobody has written down what they take. Touch four, and tell me how you feel.
Rør ved altre|Touch altars
Du ser ud, som du plejer. Det skriver jeg ned.|You look the same as always. I will write that down.
et evnepoint|a skill point
dit våben er forstærket|your weapon is reinforced
Historien er slut, men dybet er ikke.|The story is over, but the deep is not.
Nok! Jeg sagde det til dem. Klokken var forkert. De smed mig i vandet for det.|Enough! I told them. The bell was wrong. They threw me in the water for it.
Morvar ved det nu. Lad mig gå, så hjælper jeg dig, når du står foran ham.|Morvar knows it now. Let me go, and I will help you when you stand before him.
Morvar fik det at vide til sidst. Lad mig gå. Der er ikke flere at advare.|Morvar learned of it in the end. Let me go. There is no one left to warn.
Lad ham gå|Let him go
Ulv var altid den eneste, der stillede spørgsmål. Måske skulle vi have svaret.|Ulv was always the only one who asked questions. Perhaps we should have answered.
Afslut det|End it
Bliv ved lyden, til den er færdig|Stay by the sound until it is done
Ulv kommer dig til hjælp|Ulv comes to your aid
"Jeg skylder dig en."|"I owe you one."
Du gik for langt væk. Prøv igen, når du vil|You went too far away. Try again whenever you like
Forbandelsen er brudt|The curse is broken
Kisten var forbandet|The chest was cursed
Overlev, så er den din|Survive, and it is yours
Ikke endnu! De er her stadig!|Not yet! They are still here!
De ville give mig til dybet. Jeg har kun det her at give dig.|They were going to give me to the deep. This is all I have to give you.
Jeg hørte klokken svare nede fra. Sig til Edda, at hun har ret.|I heard the bell answer from below. Tell Edda that she is right.
Tak. Jeg finder selv vejen op.|Thank you. I will find my own way up.
Den tog min arm og min kammerat. Har du en eliksir? Jeg kan ikke betale. Ikke i dag.|It took my arm and my comrade. Do you have a potion? I cannot pay. Not today.
Det glemmer jeg ikke. Måske ses vi igen.|I will not forget that. Perhaps we will meet again.
Folk tror, jeg savner at se. Jeg savner at høre klokken.|People think I miss seeing. I miss hearing the bell.
Når du går ned, så tæl trinene. Når du går op, så lad være.|When you go down, count the steps. When you go up, do not.
Dybet er ikke ondt. Det er sultent. Det er noget andet.|The deep is not evil. It is hungry. That is something else.
Der er stille i nat. Det plejede at være et godt tegn.|It is quiet tonight. That used to be a good sign.
Jeg jager ikke for sjov. Jeg jager, fordi jeg er god til det.|I do not hunt for fun. I hunt because I am good at it.
Rul altid mod siden. Aldrig bagud. Bagud er der altid en til.|Always roll sideways. Never back. There is always one more behind you.
Rødt på gulvet betyder flyt dig. Det er hele undervisningen.|Red on the floor means move. That is the whole lesson.
Jeg ringer stadig med hånden i søvne.|My hand still rings the bell in my sleep.
Vi var fyrre brødre. Nu er jeg en god samling.|We were forty brothers. Now I am quite a gathering.
Morvar lærte mig at læse. Det gør det sværere.|Morvar taught me to read. That makes it harder.
Priserne er høje, fordi kunderne dør. Det er ikke personligt.|Prices are high because the customers die. It is nothing personal.
Slå hårdt, og passer du på klingen, passer den på dig.|Hit hard, and if you look after the blade, it will look after you.
Du fandt den. Må jeg få den?|You found it. May I have it?
dit eget valg|your own choice
Tag opgaven|Take the quest
Ny opgave|New quest
En soldat med én arm var her. Han sagde ikke dit navn, men han efterlod den her til dig.|A soldier with one arm was here. He did not say your name, but he left this for you.
Ja?|Yes?
Køb og sælg|Buy and sell
Brug essen|Use the forge
Farvel|Goodbye
ædelsten|gem
en ædelsten|a gem
et bedre våben|a better weapon
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp.|You have no quests right now. People with an exclamation mark in camp need help.
Lysporten til lejren|Gate of light to camp
Ned til næste etage|Down to the next floor
Du er på benene igen|You are back on your feet
Spillet kunne ikke starte 3D-grafikken på denne enhed.|The game could not start the 3D graphics on this device.
Dansk|Dansk
English|English
Etage|Floor
Niveau|Level
Lejren, {0}|The camp, {0}
{0} ({1} af {2})|{0} ({1} of {2})
Find {0} steder: {1}|Find {0} places: {1}
Find {0}|Find {0}
Skaf {0} fra {1}|Take {0} from {1}
Rør ved {0}, og hold stand|Touch {0} and hold your ground
Klaret: {0}|Done: {0}
Belønning: {0}|Reward: {0}
Belønning: {0}.|Reward: {0}.
Sted: {0}. Belønning: {1}.|Place: {0}. Reward: {1}.
{0} er varm og tungere, end den ser ud. {1} venter på den i lejren.|{0} is warm and heavier than it looks. {1} is waiting for it in camp.
{0} er fundet|{0} found
{0}: {1} af {2}|{0}: {1} of {2}
{0}: {1}|{0}: {1}
{0}: {1}.|{0}: {1}.
{0} eliksirer|{0} potions
Du har reddet {0} fange|You have rescued {0} captive
Du har reddet {0} fanger|You have rescued {0} captives
{0} af {1} kapitler|{0} of {1} chapters
Akt {0}, kapitel {1}, {2}|Act {0}, chapter {1}, {2}
Du klarede|You did
Dit valg|Your choice
Hjulpet|Helped
Dem, du har hjulpet|People you have helped
{0} mangler endnu|{0} more to go
Når du har klaret en sideopgave, står den, du hjalp, her.|When you finish a side quest, the person you helped appears here.
Historien|The Story
Sideopgaver|Side Quests
Tal med {0} i lejren|Talk to {0} in camp
Tal med {0}|Talk to {0}
{0} af {1} klaret|{0} of {1} done
{0} af {1} klaret. {2} venter i lejren|{0} of {1} done. {2} waiting in camp
Hold stand i {0}|Hold your ground for {0}
Gå ud ad porten, eller tag vejstenen. Målet er {0}|Walk out of the gate or take the waystone. The goal is {0}
Følg vejen mod {0}|Follow the road to {0}
Gå ind i {0}|Enter {0}
Find lysporten til {0}|Find the gate of light to {0}
Det skal ske på {0}|It must happen on {0}
Ældgammel {0}|Ancient {0}
Gå ned til {0}|Go down to {0}
Prøve {0}|Trial {0}
Hold stand i {0} sekunder|Hold your ground for {0} seconds
Tal med {0} her i lejren|Talk to {0} here in camp
{0} sekunder|{0} seconds
{0} % af din skade.|{0}% of your damage.
{0} % af din skade flere gange i sekundet.|{0}% of your damage several times a second.
eliksirer|potions
erfaring|experience
Det endeløse dyb {0}|The Endless Deep {0}
Dybet tog {0} guld. Dit udstyr og dit niveau beholder du.|The deep took {0} gold. You keep your gear and your level.
Længste rus|Longest frenzy
Tilbage til lejren|Back to camp
KRIT!|CRIT!
KRIT|CRIT
Brydende bølge|Breaking Wave
Stødet fortsætter som en bølge gennem jorden og lammer alt på en lang linje.|The bash carries on as a wave through the ground and stuns everything in a long line.
Kastet skjold|Thrown Shield
Skjoldet flyver ud, springer mellem op til fem fjender og kommer tilbage til dig.|The shield flies out, leaps between up to five enemies and returns to you.
Flammespor|Trail of Flame
Du efterlader et spor af ild, som fjenderne må gå igennem.|You leave a trail of fire that enemies must walk through.
Tre stormløb|Three Charges
Du kan storme tre gange lige efter hinanden. De to sidste er gratis.|You can charge three times in a row. The last two are free.
Efterskælv|Aftershocks
Jorden ryster tre gange mere på det samme sted.|The ground shakes three more times in the same place.
Revnen|The Rift
Slaget åbner en lang, brændende revne foran dig.|The blow opens a long, burning rift in front of you.
Viet jord|Consecrated Ground
Ilden bliver på stedet, fylder mere og heler dig, så længe du står i den. Den er længere om at blive klar igen.|The fire stays in place, covers more ground and heals you while you stand in it. It takes longer to be ready again.
Tre sole|Three Suns
Tre kugler af ild kredser om dig og brænder alt, de rører.|Three balls of fire circle you and burn everything they touch.
Skrækråb|Cry of Terror
Fjenderne omkring dig stivner i to sekunder, og du heles for hver af dem.|Enemies around you freeze in fear for two seconds, and you heal for each of them.
De gamle riddere|The Old Knights
To riddere af lys rejser sig og kæmper ved din side, så længe råbet varer.|Two knights of light rise and fight at your side for as long as the cry lasts.
Dommens søjle|Pillar of Judgement
Én kæmpe søjle, der bliver ved med at brænde i fire sekunder.|One giant pillar that keeps burning for four seconds.
Lyskors|Cross of Light
Søjlerne marcherer ud fra dig i fire retninger.|The pillars march out from you in four directions.
Splintret kugle|Splintered Ball
Kuglen springer i fem mindre kugler, når den rammer.|The ball bursts into five smaller balls when it hits.
Den lille sol|The Little Sun
En stor, langsom sol ruller fremad og brænder alt omkring sig.|A big, slow sun rolls forward and burns everything around it.
Tre sten|Three Stones
Tre mindre meteorer falder efter hinanden.|Three smaller meteors fall one after another.
Krater|Crater
Stenen efterlader et krater af lava, der brænder i fem sekunder.|The stone leaves a crater of lava that burns for five seconds.
Stormens herre|Lord of the Storm
Ilden falder omkring dig og følger med, hvor du går.|The fire falls around you and follows where you walk.
Askens øje|Eye of Ash
Al ilden falder på ét sted og trækker fjenderne ind.|All the fire falls in one place and pulls enemies in.
Dybfrost|Deep Frost
Istapper|Icicles
Tolv istapper skyder ud fra dig og går gennem fjender.|Twelve icicles shoot out from you and pass through enemies.
Kuglelyn|Ball Lightning
En kugle af lyn driver langsomt fremad og rammer alt, den kommer nær.|A ball of lightning drifts slowly forward and strikes everything it comes near.
Voksende lyn|Growing Lightning
Lynet springer dobbelt så langt og slår hårdere for hvert hop.|The lightning leaps twice as far and hits harder with every jump.
Isfængsel|Ice Prison
Fjenderne fryser fast fra start, og isen sprænges, når den slipper.|Enemies freeze solid from the start, and the ice shatters when it lets go.
Snestorm|Blizzard
Kulden følger med dig i otte sekunder.|The cold follows you for eight seconds.
Knoglekæmpe|Bone Giant
Ét kæmpe skelet i stedet for flere små. Det slår i jorden og tåler meget.|One giant skeleton instead of several small ones. It pounds the ground and can take a lot.
Skeletskytter|Skeleton Archers
Skeletterne skyder på afstand og bliver tæt på dig.|The skeletons shoot from afar and stay close to you.
Skjoldstødet slår tre gange, og hvert slag når længere.|Shield Bash strikes three times, and each strike reaches further.
Stormløbet ender i et brag, der vælter alle.|The charge ends in a blast that knocks everyone over.
Gravhammeren kalder fem lyssøjler ned over fjenderne.|Grave Hammer calls five pillars of light down on your enemies.
Fjender, der dør i din hellige ild, eksploderer.|Enemies that die in your holy fire explode.
Krigsråbet gør dine andre evner klar igen med det samme.|War Cry makes your other skills ready again at once.
Hver lyssøjle, der rammer, heler dig og giver mana.|Every pillar of light that hits heals you and gives mana.
Hver tredje ildkugle er kæmpestor.|Every third fireball is gigantic.
Meteoren får følge af fire små.|The meteor is followed by four small ones.
Mens askestormen raser, koster dine evner ingen mana.|While the ash storm rages, your skills cost no mana.
Fjender, der dør af din isnova, springer i en ny isnova.|Enemies that die from your ice nova burst into a new ice nova.
Kædelynet slår to gange og giver mana for hver, det rammer.|Chain Lightning strikes twice and gives mana for each enemy it hits.
Fjender i isgraven tager 40 % mere skade af alt.|Enemies in the ice tomb take 40% more damage from everything.
Dine skeletter eksploderer, når de falder, og rejser sig én gang mere.|Your skeletons explode when they fall, and rise one more time.
Den tredje hånd|The Third Hand
Stormens hove|Hooves of the Storm
Klokkerens hammer|The Bell-Ringer's Hammer
Ligbålets glød|Embers of the Pyre
Råbets maske|Mask of the Cry
Søjlebærerens kåbe|Robe of the Pillar Bearer
Tre brændte fingre|Three Burnt Fingers
Faldet stjernesten|Fallen Starstone
Kåben af aske|The Robe of Ash
Vinterskridt|Winterstep
Fanget torden|Captured Thunder
Isdronningens krone|Crown of the Ice Queen
Knoglekongens scepter|Sceptre of the Bone King
Hvert tiende slag sender en trykbølge ud omkring dig.|Every tenth strike sends a shockwave out around you.
Dine evner koster liv i stedet for mana, og du slår 20 % hårdere.|Your skills cost life instead of mana, and you hit 20% harder.
Står du stille et øjeblik, får du et skjold, der tager det næste slag.|Stand still for a moment to gain a shield that takes the next hit.
Du slår 30 % hårdere mod udvalgte fjender og bosser.|You hit 30% harder against champions and bosses.
Jo færre fjender omkring dig, jo hårdere slår du. Op til 40 % mod en enkelt.|The fewer enemies around you, the harder you hit. Up to 40% against a single one.
Krukker, kasser og tønder eksploderer, når de går i stykker.|Jars, crates and barrels explode when they break.
Fjender tæt på dig brænder.|Enemies close to you burn.
Når du parerer, går alle fjender i stå et øjeblik.|When you parry, all enemies freeze for a moment.
Din ultimative evne fyldes 60 % hurtigere.|Your ultimate charges 60% faster.
Under halvt liv heler hvert drab dig.|Below half life, every kill heals you.
Når du ruller, flyver der tre dolke mod de nærmeste fjender.|When you roll, three daggers fly at the nearest enemies.
Når du parerer, slår en lyssøjle ned på fjenden.|When you parry, a pillar of light strikes the enemy.
Hver femte evne er gratis og slår dobbelt så hårdt.|Every fifth skill is free and hits twice as hard.
Bosser og kister giver altid jernstøv, og alt guld tæller 25 % mere.|Bosses and chests always give iron dust, and all gold counts for 25% more.
Den ellevte klang|The Eleventh Chime
Blodpagten|The Blood Pact
Den stilles krone|Crown of the Still
Jægerens hjørnetand|The Hunter's Fang
Den sidste mands greb|Grip of the Last Man
Gravrøverens støvler|The Grave Robber's Boots
Fakkelbærerens dragt|The Torchbearer's Garb
Det stoppede ur|The Stopped Clock
Utålmodighed|Impatience
Vægterens blik|The Watchman's Gaze
Nattens dansers|Night Dancer's
Den sidste portvagts|Last Gatekeeper's
Askens døtres|Ash Daughters'
Smedeslægtens|Smith's Heirloom
Runen {0}|{0} Rune
Is|Ice
Jern|Iron
Vind|Wind
Torden|Thunder
Blod|Blood
Nat|Night
Sol|Sun
Sjæl|Soul
Smedens vrede|Wrath of the Smith
Stormkald|Stormcall
Natterov|Night Raid
Himlens dom|Judgement of Heaven
Det sidste ord|The Last Word
Vinterens mur|Wall of Winter
Kødets ed|Oath of Flesh
Skyggegang|Shadow Walk
Daggry|Daybreak
Dæmonens blik|The Demon's Gaze
Rasende kald|Raging Call
Klart hoved|Clear Mind
Forstærk|Reinforce
Runer|Runes
Kræfter|Powers
Smed nyt|Craft new
{0} for {1} guld og {2} jernstøv|{0} for {1} gold and {2} iron dust
{0} jernstøv|{0} iron dust
+{0} jernstøv|+{0} iron dust
+{0} guld, +{1} jernstøv|+{0} gold, +{1} iron dust
Indgraveret|Engraved
Indgår i runeordene {0}|Part of the rune words {0}
Kan blive bedre fra niveau {0}|Can be improved further from level {0}
Forstærk til +{0} for {1} guld|Reinforce to +{0} for {1} gold
Forstærk til +{0} for {1} guld og {2} jernstøv|Reinforce to +{0} for {1} gold and {2} iron dust
Tag stenene ud for {0} guld|Take the stones out for {0} gold
Hver forstærkning gør alle tal på tingen 10 % bedre. Fra +{0} koster det også jernstøv.|Each reinforcement improves every number on the item by 10%. From +{0} it also costs iron dust.
Runeordet sidder i dit udstyr.|The rune word is in your gear.
Du har ikke noget på som {0}.|You have nothing equipped as {0}.
Dit {0} skal have to huller. Brok kan bore dem.|Your {0} needs two sockets. Brok can drill them.
Du mangler en rune. De falder fra udvalgte fjender, bosser og kister.|You are missing a rune. They drop from champions, bosses and chests.
Hullerne er optaget. Lad Brok tage stenene ud først.|The sockets are taken. Let Brok take the stones out first.
Smelt 3 {0} til en sjældnere rune for {1} guld|Fuse 3 {0} into a rarer rune for {1} gold
Runeord til {0}|Rune word for {0}
Runeord|Rune word
Sættes i {0}|Goes into {0}
Sæt runerne i|Set the runes
Skriv kraften i bogen for {0} guld|Write the power in the book for {0} gold
Den kraft står allerede i din bog.|That power is already in your book.
Tingen går til grunde, men kraften er din for altid.|The item is destroyed, but the power is yours forever.
Vælg det udstyr, kraften skal ind i. Det skal være sjældent eller bedre.|Choose the gear for the power. It must be rare or better.
Erstatter: {0}|Replaces: {0}
Indgraver for {0} guld og {1} jernstøv|Engrave for {0} gold and {1} iron dust
Tag en legendarisk ting fra tasken og lad Brok skrive dens kraft i din bog. Bagefter kan kraften indgraveres i andet udstyr, så tit du vil.|Pick a legendary item from your bag and let Brok write its power in your book. After that the power can be engraved into other gear as often as you like.
Legendariske ting i tasken|Legendary items in your bag
Du har ingen lige nu.|You have none right now.
Din bog, {0} af {1} kræfter|Your book, {0} of {1} powers
Hvad skal Brok lave?|What should Brok make?
Eller en del til et sæt|Or a piece of a set
{0} af 4 på|{0} of 4 worn
Du får helst en del, du ikke har i forvejen.|You are most likely to get a piece you do not have yet.
Smed en del for {0} guld og {1} jernstøv|Craft a piece for {0} gold and {1} iron dust
Smed den for {0} guld og {1} jernstøv|Craft it for {0} gold and {1} iron dust
Du skal være niveau {0}.|You must be level {0}.
Tasken er fuld.|Your bag is full.
Altid sjælden eller bedre og et niveau over dig selv. En gang imellem bliver det en legendarisk ting.|Always rare or better and one level above you. Now and then it turns out legendary.
Jernstøv får du, når du sælger udstyr, du ikke skal bruge.|You get iron dust when you sell gear you do not need.
Strålende|Radiant
Giftig|Venomous
Dragende|Pulling
Mangfoldig|Manifold
Helende|Mending
Opildnende|Rallying
Genfødt|Reborn
Regnende|Raining
Lænket|Chained
Trukket ind|Pulled in
Anfører fældet|Leader slain
Knogletand|Bonetooth
Stenhjerte|Stoneheart
Ravneklo|Ravenclaw
Asketunge|Ashtongue
Blodskæg|Bloodbeard
Nattesang|Nightsong
Kædebryder|Chainbreaker
Gravøje|Graveye
Ormebid|Wormbite
Frostånd|Frostbreath
Lysslukker|Candlesnuffer
Klokkedøv|Belldeaf
Halvhoved|Halfhead
Sjælebid|Soulbite
Jernlunge|Ironlung
Tusindsår|Thousandwounds
Mosefod|Bogfoot
Tågegænger|Mistwalker
Benknuser|Bonebreaker
Sidstebørn|Lastborn
Revne|Rift
Vogterens kammer|The Keeper's Chamber
Den {0} {1}|The {0} {1}
glemte|Forgotten
druknede|Drowned
hule|Hollow
sovende|Sleeping
blinde|Blind
syvende|Seventh
kolde|Cold
brændte|Burnt
forseglede|Sealed
grådige|Greedy
tavse|Silent
sorte|Black
grotte|Grotto
mine|Mine
have|Garden
bro|Bridge
borg|Keep
brønd|Well
labyrint|Labyrinth
katakombe|Catacomb
sal|Hall
katedral|Cathedral
krypt|Crypt
passage|Passage
kælder|Cellar
Stenregn|Rockfall
Loftet falder ned, og stenene rammer alle|The ceiling comes down, and the stones hit everyone
Manakilde|Wellspring
Dine evner er hurtigere klar, og mana vender hurtigt tilbage|Your skills recharge faster, and mana returns quickly
Skattejagt|Treasure Hunt
Tyve med fyldte poser løber rundt et sted herinde|Thieves with full bags are running around in here
Revnesten, trin {0}|Rift Stone, tier {0}
Trin {0}|Tier {0}
Revnen lukker sig|The rift closes
Revnen lukker sig: {0}|The rift closes: {0}
Så hurtigt, at du springer {0} trin op|Fast enough to jump {0} tiers
Næste trin er åbent|The next tier is open
Lukket på {0}|Closed in {0}
{0} · Fæld vogteren|{0} · Slay the keeper
{0} · Find vejen ned|{0} · Find the way down
Fæld vogteren|Slay the keeper
Find vejen ned|Find the way down
Tilbage til {0}|Back to {0}
Tre revner|Three Rifts
Der er kommet revner i landet. Bag dem ligger der steder, som ikke var der i går. I hver af dem står der en vogter. Fæld tre, og se, om det stopper.|Rifts have opened in the land. Behind them lie places that were not there yesterday. In each of them stands a keeper. Slay three and see if it stops.
Fæld vogterne i tre revner|Slay the keepers of three rifts
Det stoppede ikke. Men du kom hjem med noget, der skinner. Det er også en slags svar.|It did not stop. But you came home with something that shines. That is an answer too, of a kind.
Revner|Rifts
Et nyt sted hver gang. Fæld vogteren hurtigt, så springer du flere trin.|A new place every time. Slay the keeper quickly to jump several tiers.
Trin {0}, niveau {1}|Tier {0}, level {1}
Højeste trin: {0}, på {1}|Highest tier: {0}, in {1}
Slå til tønder, der gløder. De ruller mod fjenden og springer i luften|Strike glowing barrels. They roll at the enemy and explode
Revnede søjler og mure vælter ned over fjenderne, når du slår til dem|Cracked pillars and walls topple onto enemies when you strike them
Den blå bro falder, når du er kommet over og fjenderne følger efter|The blue bridge falls once you are across and enemies follow
Fælder rammer alle. Lok fjenderne ind i dem|Traps hit everyone. Lure enemies into them
Tunge slag kan skubbe fjender ud over kanten|Heavy hits can knock enemies over the edge
Glødende ting|Glowing things
Tønder, revnede søjler og mure kan bruges mod fjenderne|Barrels, cracked pillars and walls can be used against enemies
Kanten|The edge
Tunge slag sender fjender i dybet|Heavy hits send enemies into the depths
Faldt i dybet|Fell into the depths
Ud over kanten|Over the edge
Greb fat|Held on
Du fandt et skjult rum|You found a hidden room
Munkenes gemme|The monks' cache
Det tilmurede kapel|The walled-up chapel
Smedens kammer|The smith's chamber
Den tavse celle|The silent cell
Relikviekammeret|The reliquary
Kong Halds skatkiste|King Hald's coffer
Mindebog|Book of memory
Gådestenen|The riddle stone
Gåden er løst|Riddle solved
Stenen åbner sig|The stone opens
Forkert rækkefølge|Wrong order
Stenen kalder på nogen|The stone calls someone
Skattekort|Treasure map
Et kryds på Gravmarken|A cross in the Grave Fields
Krydset er her|The cross is here
Bliv stående på det for at grave|Stand on it to dig
Skatten er din|The treasure is yours
Du har et kort mere til dette sted|You have another map for this place
Nogen ville også have den|Someone else wanted it too
Et sjældent væsen|A rare creature
Hemmeligheder|Secrets
Skjulte rum|Hidden rooms
Gåder|Riddles
Skatte|Treasures
Sjældne væsner|Rare creatures
Et kryds på Den døde skov|A cross in the Dead Forest
Et kryds på Slaggemarken|A cross in the Slag Fields
Rod|Root
Smeden tændte sin esse, til skoven var væk. Så kom røgen, sort som nat. Til sidst lå jernet koldt.|The smith burned his forge until the forest was gone. Then came the smoke, black as night. In the end the iron lay cold.
Natten kom først. Et bål holdt den ude, til frosten slukkede det. Kun det, der gror, sov videre.|Night came first. A bonfire held it off until the frost put it out. Only what grows slept on.
Det grønne brød stenen. Vinteren fyldte sprækken. Flammen åbnede den, og mørket slap ud.|The green broke the stone. Winter filled the crack. The flame opened it, and the dark got out.
Alt var frosset. Så faldt mørket. I mørket groede det, og solen brændte det af.|All was frozen. Then darkness fell. In the dark it grew, and the sun burned it away.
Mørket under et træ, træet under sneen, sneen over gløderne.|The dark beneath a tree, the tree beneath the snow, the snow above the embers.
Ilden døde i sneen. Rødderne drak vandet, og så faldt natten.|The fire died in the snow. The roots drank the water, and then night fell.
Først vinter, så forår, så sommerens hede, så lange nætter.|First winter, then spring, then the heat of summer, then long nights.
Et frø i jorden. Et lyn i træet. En skygge af aske. En tavs frost.|A seed in the soil. A bolt in the tree. A shadow of ash. A silent frost.
Ridset i væggen: "Abbeden gik ned med knebelen. Han kom op uden skygge."|Scratched in the wall: "The abbot went down with the clapper. He came up without a shadow."
Ridset i væggen: "Vi murede os inde. Den kan ikke låne en mund, der er lukket."|Scratched in the wall: "We walled ourselves in. It cannot borrow a mouth that is closed."
Ridset i væggen: "Tæl slagene. Når der er tretten, er det ikke klokken, der ringer."|Scratched in the wall: "Count the strokes. When there are thirteen, it is not the bell that rings."
Ridset i væggen: "Brok smedede døren. Han bad os om ikke at sige, hvad den skulle holde ude."|Scratched in the wall: "Brok forged the door. He asked us not to say what it was meant to keep out."
Ridset i væggen: "Den lærte min mors stemme på én nat. Jeg svarede. Undskyld."|Scratched in the wall: "It learned my mother's voice in one night. I answered. I am sorry."
Ridset i væggen: "Kong Hald betalte for tavshed. Han fik den."|Scratched in the wall: "King Hald paid for silence. He got it."
Ridset i væggen: "Syv dybder. Vi talte kun til fem, før rebet slap op."|Scratched in the wall: "Seven depths. We counted only five before the rope ran out."
Ridset i væggen: "Hvis du læser det her, så grav aldrig ved det sorte kryds om natten."|Scratched in the wall: "If you read this, never dig at the black cross at night."
Guldkongen|The Golden King
Den hvide jæger|The White Hunter
Slaggehjertet|The Slag Heart
Den trettende munk|The Thirteenth Monk
Klokkestøberen|The Bellfounder
Den ældste af de blege|The Eldest of the Pale
Sorte Signe|Black Signe
Tusindben|Thousandleg
Den, der gik forkert|The One Who Went Wrong
Krukkeånden|The Jar Spirit
Han blev begravet med alt sit guld. Han er vågnet for at tælle det.|He was buried with all his gold. He has woken to count it.
Tove siger, at han jagede her, før skoven døde.|Tove says he hunted here before the forest died.
Et stykke af smedjen, der blev ved med at slå.|A piece of the forge that kept on beating.
Klostret havde tolv munke. Ingen ved, hvem han er.|The monastery had twelve monks. No one knows who he is.
Han støbte klokken og bad om at blive glemt.|He cast the bell and asked to be forgotten.
Den faldt længe før dig.|It fell long before you.
Hun solgte kort til skatte, der ikke var der.|She sold maps to treasures that were not there.
Æggemoderens første barn.|The Broodmother's first child.
Den ligner en helt. Den har dit sværd.|It looks like a hero. It has your sword.
Nogen boede i de krukker.|Someone lived in those jars.
{0} er i din samling|{0} joined your collection
{0} fundet|{0} found
{0} løst|{0} solved
{0} gravet op|{0} dug up
{0} af {1} fældet|{0} of {1} slain
{0} kort. Krydset står på det lille kort, når du er der|{0} maps. The cross is on the minimap once you are there
Krydset står på det lille kort, når du er der|The cross is on the minimap once you are there
Set ved {0}|Seen near {0}
Bor i noget, der kan gå i stykker|Lives in something breakable
Sigrid|Sigrid
Gamle Ib|Old Ib
Vigga|Vigga
Kåre|Kåre
Odd|Odd
Reddet|Rescued
Urtekone|Herbalist
Kistevogter|Keeper of the chest
Kortmager|Mapmaker
Dusørjæger|Bounty hunter
Stenhugger|Stonecutter
Skjald|Bard
Sigrid, urtekone|Sigrid, herbalist
Vigga, kortmager|Vigga, mapmaker
Kåre, dusørjæger|Kåre, bounty hunter
Odd, stenhugger|Odd, stonecutter
Liv, skjald|Liv, bard
Herovre! De tager mine urter, og så tager de mig!|Over here! They take my herbs, and then they take me!
Jeg kan koge noget stærkt af næsten ingenting. Vis mig bare vejen til jeres lejr.|I can brew something strong from almost nothing. Just show me the way to your camp.
Her lugter af aske og våd uld. Jeg får gang i gryden.|It smells of ash and wet wool here. I will get the pot going.
Jeg har nøglerne! De får dem ikke! Hører du? De får dem ikke!|I have the keys! They will not get them! You hear? They will not get them!
Jeg har passet på andres ting i fyrre år. Jeg kan passe på dine.|I have looked after other people's things for forty years. I can look after yours.
Din kiste er for lille. Jeg har gjort plads til tolv ting mere.|Your chest is too small. I have made room for twelve more things.
Du der! Jeg ved, hvor der ligger noget. Få mig ud, så siger jeg det.|You there! I know where something lies. Get me out and I will tell you.
Jeg har tegnet hver sten herude. Også dem, der flytter sig.|I have drawn every stone out here. Even the ones that move.
Godt lys her. Kom forbi, hvis du vil vide, hvor du skal grave.|Good light here. Come by if you want to know where to dig.
Fire mod én. Det plejer at være mig, der er de fire.|Four against one. Usually I am the four.
Jeg skylder dig. Og jeg betaler altid. Det er hele mit fag.|I owe you. And I always pay. That is my whole trade.
Jeg har sat en tavle op. Der er penge i at gøre det, du gør i forvejen.|I have put up a board. There is money in doing what you already do.
De vil have mig til at hugge et ansigt. Jeg vil ikke se det ansigt.|They want me to carve a face. I do not want to see that face.
Jeg hugger hellere dit. Sten husker længere end folk.|I would rather carve yours. Stone remembers longer than people.
Tre blokke, tre støtter. Bring mig guld og jernstøv, så gør stenen dig stærkere.|Three blocks, three statues. Bring me gold and iron dust, and the stone makes you stronger.
Den bad mig synge. Jeg har bidt mig i tungen i tre dage.|It asked me to sing. I have bitten my tongue for three days.
Endelig. Jeg har en sang til dig. Du skal bare vælge hvilken.|At last. I have a song for you. You only have to choose which.
Her er stille nok til at synge. Vælg en sang, så følger den dig ned.|It is quiet enough to sing here. Choose a song and it will follow you down.
{0} er fri|{0} is free
Urtekone i lejren|Herbalist in the camp
Kistevogter i lejren|Keeper of the chest in the camp
Kortmager i lejren|Mapmaker in the camp
Dusørjæger i lejren|Bounty hunter in the camp
Stenhugger i lejren|Stonecutter in the camp
Skjald i lejren|Bard in the camp
Ét bryg ad gangen, ellers bliver du syg. Det holder i otte minutter.|One brew at a time, or you will be sick. It lasts eight minutes.
{0}: {1}, {2} guld|{0}: {1}, {2} gold
Klingebryg|Blade brew
Barkbryg|Bark brew
Guldbryg|Gold brew
Nattebryg|Night brew
mere skade|more damage
mere liv|more life
flere fund og mere guld|more finds and more gold
kritisk chance og angrebsfart|critical chance and attack speed
Udvid boden|Expand the stall
Udvid boden for {0}|Expand the stall for {0}
Ja, for {0}|Yes, for {0}
Boden er udvidet|The stall has been expanded
{0} er på trin {1}|{0} is at tier {1}
To eliksirer mere i bæltet og stærkere bryg.|Two more potions in your belt and stronger brews.
Kortene viser de bedste steder.|The maps show the best places.
Én dusør mere ad gangen og bedre løn.|One more bounty at a time and better pay.
Støtterne bliver billigere.|The statues become cheaper.
Sangene bliver stærkere.|The songs become stronger.
Jeg sælger kort, og jeg sælger rygter. Rygterne er billigere, men de bider.|I sell maps, and I sell rumours. The rumours are cheaper, but they bite.
Du har allerede et kort fra før. Krydset står på det lille kort, når du er der.|You already have a map. The cross is on the minimap once you are there.
Du har allerede {0} kort fra før. Krydset står på det lille kort, når du er der.|You already have {0} maps. The cross is on the minimap once you are there.
Køb et skattekort for {0} guld|Buy a treasure map for {0} gold
Køb et rygte om et sjældent væsen for {0} guld|Buy a rumour of a rare creature for {0} gold
Du leder efter {0}|You are looking for {0}
Set ved {0}. Gå derhen, så finder den dig.|Seen near {0}. Go there and it will find you.
{0} er set ved {1}.|{0} has been seen near {1}.
Tavlen er din. Gør det, du gør i forvejen, og kom og hent pengene.|The board is yours. Do what you already do, and come and get the money.
Hent {0} guld: {1}|Collect {0} gold: {1}
{0} ({1} af {2}), {3} guld|{0} ({1} of {2}), {3} gold
Dusør betalt|Bounty paid
Ny dusør på tavlen|New bounty on the board
Dusøren er klar|The bounty is ready
{0}. Hent lønnen hos Kåre|{0}. Collect the pay from Kåre
Klar. Hent lønnen hos Kåre|Ready. Collect the pay from Kåre
Dusører|Bounties
Fæld anførere med navn|Slay named leaders
Skub fjender ud over kanten|Knock enemies over the edge
Spræng tønder i kamp|Blow up barrels in combat
Luk revner|Close rifts
Find skjulte rum|Find hidden rooms
Vælt søjler og mure|Topple pillars and walls
Løs en gåde|Solve a riddle
Fæld en boss|Slay a boss
Ryd op|Clean up
Spræng eller knus tre på én gang|Blast or crush three at once
Lad en bro falde under dem|Let a bridge fall beneath them
Grav en skat op|Dig up a treasure
Hver støtte gør dig stærkere for altid.|Each statue makes you stronger forever.
Ulvestøtten|The Wolf Statue
Bjergstøtten|The Mountain Statue
Kragestøtten|The Crow Statue
fund og guld|finds and gold
{0} er færdig: +{1} % {2}|{0} is finished: +{1}% {2}
{0} trin {1}: +{2} % {3}, {4}|{0} tier {1}: +{2}% {3}, {4}
+{0} % {1}|+{0}% {1}
Én sang ad gangen. Den følger dig, til du vælger en anden.|One song at a time. It follows you until you choose another.
Synges nu: {0}: {1}|Now sung: {0}: {1}
Vejsangen|The Road Song
Sangen om sølvet|The Song of Silver
Vagtsangen|The Watch Song
Klingernes vise|The Ballad of Blades
liv, der kommer igen|life that returns
Din kiste|Your chest
Gem dine ting|Store your things
Gem dine bedste ting i kisten ved bålet i lejren|Keep your best things in the chest by the campfire
Kisten|The chest
Tasken|The bag
Tag op|Take out
Læg i kisten|Put in the chest
Vælg flere|Select several
Vælg alle|Select all
Annuller|Cancel
Ingen valgt|Nothing selected
Tag {0} op|Take out {0}
Læg {0} i kisten|Put {0} in the chest
Der er kun plads til {0} af de {1} valgte|Only room for {0} of the {1} selected
{0} valgt|{0} selected
Tryk på de ting, du vil flytte.|Tap the items you want to move.
Tryk på de ting, du vil sælge.|Tap the items you want to sell.
Vælg alle tager ikke det med, der er låst eller bedre end dit eget.|Select all leaves out what is locked or better than your own.
Sælg {0} for {1} guld|Sell {0} for {1} gold
Vælg kun ting fra én side ad gangen|Select items from one side at a time
{0} af {1} flyttet|{0} of {1} moved
6 pladser: {0} guld|6 slots: {0} gold
Betal {0} guld?|Pay {0} gold?
Du har {0} af {1} guld|You have {0} of {1} gold
Din kiste er så stor, som den kan blive.|Your chest is as big as it can get.
Din kiste er blevet større|Your chest is bigger now
{0} pladser|{0} slots
Kisten er fuld|The chest is full
Kun denne helt kan åbne kisten.|Only this hero can open the chest.
Træk en ting over i den anden side. Du kan også trykke på den to gange.|Drag an item to the other side. You can also tap it twice.
Tingene fra den gamle fælles kiste ligger her nu.|The things from the old shared chest are here now.
Tingene fra den gamle fælles kiste ligger hos den af dine helte, du har spillet mest.|The things from the old shared chest are with the hero you have played the most.
Den er i et af dine builds. Tag den op igen, før du skifter til det.|It belongs to one of your builds. Take it out again before you switch to it.
Lejren vokser|The camp grows
{0} er flyttet ind|{0} moved in
Reddet af dig|Rescued by you
Du mangler jernstøv|You need more iron dust
Jeg sover med åbne øjne her. Men jeg sover.|I sleep with my eyes open here. But I sleep.
Er det rigtigt, at den taler med min brors stemme dernede?|Is it true that it speaks with my brother's voice down there?
Jeg kan ikke slås. Men jeg kan passe ilden.|I cannot fight. But I can tend the fire.
De siger, at du går ned igen. Hvorfor går du ned igen?|They say you are going down again. Why are you going down again?
I går lo en af os. Det var en fremmed lyd.|Yesterday one of us laughed. It was a strange sound.
Hvis du finder en rød kasket, så er den min.|If you find a red cap, it is mine.
Klokkekolossen|The Bell Colossus
Den gamle rod|The Old Root
Slaggekongen|The Slag King
Klokkeskrænten|Bell Scarp
Rodens rand|Rim of the Root
Slaggekongens kar|The Slag King's Vat
Kæmpens afsats|The Giant's Ledge
Kæmpens del|Part of the giant
Venstre næve|Left fist
Højre næve|Right fist
Den stjålne klokke|The stolen bell
Den krumme gren|The crooked branch
Den lange gren|The long branch
Rodhjertet|The root heart
Den hule klo|The hollow claw
Hammerhånden|The hammer hand
Ovnen|The furnace
Klokken. Jeg bar den op. Lad mig få lov at sætte den.|The bell. I carried it up. Let me set it down.
Jeg er træt. Hvorfor er jeg så træt?|I am tired. Why am I so tired?
Nu er der stille. Tak.|Now it is quiet. Thank you.
Den vågner ikke for lyd. Den vågner for varme.|It does not wake to sound. It wakes to warmth.
Barken åbner sig. Der er nogen derinde.|The bark opens. There is someone inside.
Skoven trækker vejret igen.|The forest breathes again.
Kharn smed mig væk. Jeg blev bare ved med at størkne.|Kharn threw me away. I just kept hardening.
Hældt ud. Hældt ud. Altid hældt ud.|Poured out. Poured out. Always poured out.
Kold. Endelig kold.|Cold. Cold at last.
Kolossens greb|The Colossus's Grip
Rodens trin|Steps of the Root
Slaggekongens krone|The Slag King's Crown
Hvert tiende slag i træk får jorden til at skælve.|Every tenth hit in a row makes the ground quake.
Står du stille, griber rødder fat i fjenderne omkring dig.|When you stand still, roots grab the enemies around you.
Når du bliver ramt, sprøjter glohed slagge ud over fjenderne.|When you are hit, white-hot slag sprays over your enemies.
Den sover endnu|It is still asleep
Kom igen på niveau {0}|Come back at level {0}
Slå delene i stykker, så falder hovedet ned til dig|Break the parts and the head will fall within reach
Den er faldet. Gå gennem lyset|It has fallen. Walk through the light
{0} er knust|{0} is broken
{0} synker ned i dybet|{0} sinks into the abyss
Faldet én gang|Defeated once
Faldet {0} gange|Defeated {0} times
Venter i {0}|Waiting in {0}
Vågner på niveau {0}|Wakes at level {0}
Asger|Asger
Thyra|Thyra
Broder Mads|Brother Mads
Nøgle|Key
Skjoldbærer|Shield-bearer
Den, der huskede|The one who remembered
Lægemunk|Healing monk
Tam edderkop|Tame spider
Asger, skjoldbærer|Asger, shield-bearer
Thyra, den, der huskede|Thyra, the one who remembered
Broder Mads, lægemunk|Brother Mads, healing monk
Nøgle, tam edderkop|Key, tame spider
Skjoldbrag|Shield Crash
Slår skjoldet i jorden. Fjender tæt på bliver svimle, og du får mere rustning et øjeblik.|Slams the shield into the ground. Nearby enemies are stunned, and you gain armour for a moment.
Pilevifte|Arrow Fan
Skyder fem pile gennem rækken og mærker den stærkeste. Mærkede fjender tager 18 % mere skade.|Fires five arrows through the line and marks the strongest. Marked enemies take 18% more damage.
Håndspålæggelse|Laying on of Hands
Heler dig, når du er hårdt såret, og brænder de fjender, der står tæt på dig.|Heals you when you are badly hurt and burns the enemies close to you.
Spind|Web
Kaster et net, der holder fjender fast. Den henter også guld, sten og eliksirer til dig.|Throws a web that holds enemies. It also fetches gold, stones and potions for you.
Tag dem fra venstre! Nej, dit venstre!|Take them from the left! No, your left!
Jeg har båret skjold for fire herrer. De er døde. Du ser ud til at kunne holde dig på benene.|I have carried a shield for four lords. They are dead. You look like you can stay on your feet.
Skal vi?|Shall we?
Skjoldet er tungt. Det er meningen.|The shield is heavy. That is the point.
Jeg går forrest. Det plejer jeg.|I go first. I usually do.
Min far ligger her et sted. Vi lader ham ligge.|My father lies here somewhere. We let him lie.
Træer uden fugle. Hold øje med rødderne.|Trees without birds. Watch the roots.
Varmen kryber op gennem støvlerne.|The heat creeps up through my boots.
Jeg har stået vagt ved den dør. Dengang sang de derinde.|I stood guard at that door. Back then they sang in there.
Smeder. Jeg skylder altid smeder penge.|Smiths. I always owe smiths money.
Hvis den kalder på mig med min mors stemme, så slå mig.|If it calls me with my mother's voice, hit me.
Hvor langt ned har du tænkt dig?|How far down are you planning to go?
Det her sted findes ikke i morgen. Godt.|This place will not exist tomorrow. Good.
Den der er større end mit skjold.|That one is bigger than my shield.
Lavt til loftet. Pas på hjelmen.|Low ceiling. Mind your helmet.
Den bliver liggende.|That one stays down.
Godt. Næste.|Good. Next.
Jeg sætter mig lige lidt.|I will just sit down for a bit.
Bag mig! Nu!|Behind me! Now!
Skyd ikke. Jeg er en af dem, men jeg husker mit navn.|Do not shoot. I am one of them, but I remember my name.
Thyra. Jeg siger det hver morgen, så det bliver siddende. Thyra.|Thyra. I say it every morning so that it sticks. Thyra.
Jeg sover ikke. Jeg tæller.|I do not sleep. I count.
Thyra. Ja, det er mig.|Thyra. Yes, that is me.
Buen knirker. Det gør jeg også.|The bow creaks. So do I.
Jeg vågnede tre rækker derfra. Alene.|I woke three rows from there. Alone.
Her blev jeg skudt. Pilen sad i mange år.|This is where I was shot. The arrow stayed in for many years.
Det tørrer mine knogler ud. Det er næsten rart.|It dries out my bones. It is almost nice.
De sang mig ned i jorden herinde.|They sang me into the ground in here.
Kæder til de levende. Klokker til de døde.|Chains for the living. Bells for the dead.
Den siger mit navn. Den siger det forkert.|It says my name. It says it wrong.
Jo længere ned, jo færre husker noget.|The deeper down, the fewer remember anything.
Det flimrer. Som dengang jeg var ny.|It flickers. Like when I was new.
Sigt efter hænderne.|Aim for the hands.
Stille. Jeg kan høre vand.|Quiet. I can hear water.
Hvil. Rigtigt, denne gang.|Rest. Properly, this time.
Den glemte at dukke sig.|It forgot to duck.
Jeg har prøvet det før. Vent på mig.|I have done this before. Wait for me.
Du bløder. Jeg misunder dig lidt.|You are bleeding. I envy you a little.
Bror! Søster! Hvem du end er! Skynd dig!|Brother! Sister! Whoever you are! Hurry!
Jeg sprang fra, da de begyndte at messe baglæns. Jeg kan lægge forbindinger, og jeg kan bede højt.|I left when they began to chant backwards. I can dress wounds, and I can pray loudly.
Har du drukket vand i dag?|Have you had any water today?
Jeg beder for os begge. Mest for dig.|I pray for us both. Mostly for you.
Klokken er tavs. Det er den bedste lyd, jeg ved.|The bell is silent. It is the best sound I know.
Så mange kors, og ingen til at læse navnene.|So many crosses, and nobody to read the names.
Vi samlede urter her om foråret.|We gathered herbs here in spring.
Asken er fra klostret. Jeg kan lugte røgelsen.|The ash is from the monastery. I can smell the incense.
Min celle var den tredje til venstre. Lad os ikke kigge.|My cell was the third on the left. Let us not look.
Jeg troede, at helvede var et billede.|I thought hell was a picture.
Morvar hørte den i syv år. Hold dig for ørerne.|Morvar listened to it for seven years. Cover your ears.
Jeg har ikke flere bønner til de her etager.|I have no more prayers for these floors.
Skabt i går, væk i morgen. Herren har humor.|Made yesterday, gone tomorrow. The Lord has a sense of humour.
Det der er ikke med i bogen.|That one is not in the book.
Nogen har boet her. Se, et leje.|Someone has lived here. Look, a bed.
Gå i fred. Eller bare gå.|Go in peace. Or just go.
Amen. Hvem har mere vand?|Amen. Who has more water?
Åh. Så ondt gør det altså.|Oh. So that is how much it hurts.
Hold stille, så jeg kan komme til!|Hold still so I can reach you!
Klik. Klik klik.|Click. Click click.
Klik! (Den lægger en rusten nøgle foran dig og ser stolt ud.)|Click! (It places a rusty key in front of you and looks proud.)
Klik.|Click.
Klik klik klik.|Click click click.
(Den sover med alle otte øjne åbne.)|(It sleeps with all eight eyes open.)
Klik. (Den graver. Der er ingenting.)|Click. (It digs. There is nothing.)
(Den gemmer sig bag dit ben.)|(It hides behind your leg.)
Klik! Klik! (Den danser på de varme sten.)|Click! Click! (It dances on the hot stones.)
(Den spinder en tråd fra dør til dør.)|(It spins a thread from door to door.)
Klik. (Den er hjemme.)|Click. (It is home.)
(Den siger ingenting. Det har den aldrig gjort før.)|(It says nothing. It has never done that before.)
Klik? (Den kigger ned. Så på dig.)|Click? (It looks down. Then at you.)
(Den prøver at æde væggen.)|(It tries to eat the wall.)
(Den måler kæmpen med et forben.)|(It measures the giant with a front leg.)
Klik klik! (Den har fundet en ske.)|Click click! (It has found a spoon.)
Klik!|Click!
(Den sætter sig på toppen.)|(It sits on top.)
(Den ruller sig sammen til en kugle.)|(It curls up into a ball.)
KLIK!|CLICK!
Ræk hånden frem|Hold out your hand
Går med dig|Travels with you
Bliv her|Stay here
Gå med mig|Come with me
går med dig nu|is with you now
bliver i lejren|stays in the camp
Se udstyr|See gear
{0} går med dig|{0} is with you
Giv svenden udstyr under Svend|Give your companion gear under Companion
{0} venter i lejren|{0} is waiting in the camp
Du kan have én svend med ad gangen|You can bring one companion at a time
Svend|Companion
Ikke fundet|Not found
Skal være i {0}|Said to be in {0}
{0} % mindre skade|{0}% less damage
Legendarisk udstyr gør evnen stærkere.|Legendary gear makes the ability stronger.
Bliv i lejren|Stay in the camp
Tag med|Bring along
Giv det bedste|Give the best
Tag tilbage|Take back
Giv til {0}|Give to {0}
Du har intet i tasken, som passer til {0}.|You have nothing in your bag that fits {0}.
Tungt våben|Heavy weapon
Stav|Staff
Til en anden klasse|For another class
Mærket|Marked
Monsterbog|Monster Book
Bedrifter|Feats
Mesterskab|Mastery
Mesterskab {0}|Mastery {0}
{0} bedrifter klaret|{0} feats done
Se dem under Opgaver|See them under Quests
Første side i monsterbogen er åben|The first page in the Monster Book is open
Side {0} i monsterbogen er åben|Page {0} in the Monster Book is open
Side {0} i monsterbogen|Page {0} in the Monster Book
{0} af {1} sider er åbne. Hver side giver {2} % mere skade mod netop den slags.|{0} of {1} pages are open. Each page gives {2}% more damage against that very kind.
Ukendt|Unknown
Du har ikke mødt den endnu.|You have not met it yet.
Én er faldet|One has fallen
{0}. Du gør {1} % mere skade mod dem|{0}. You deal {1}% more damage to them
Alle sider er åbne.|All pages are open.
Første side fortæller, hvem den var.|The first page tells who it was.
Anden side fortæller, hvordan den fældes lettest.|The second page tells how to bring it down.
Svaghed.|Weakness.
Hæder|Honour
Næste titel er|Your next title is
, og med den følger {0}.|, and with it comes {0}.
{0} af {1}. Du har alle titler.|{0} of {1}. You have every title.
Din titel|Your title
Tæt på|Close to done
Ny titel og {0}|New title and {0}
Verden|World
Omgivelser|Surroundings
Bytte|Loot
Folk|People
Mesterskab {0}. Du har {1} mesterpoint.|Mastery {0}. You have {1} mastery points.
Mesterskab {0}. Næste point kommer af sig selv, når du fælder fjender.|Mastery {0}. The next point comes on its own as you defeat enemies.
Niveauerne stopper ved {0}. Derefter giver erfaring mesterpoint, som aldrig hører op.|Levels stop at {0}. After that, experience gives mastery points that never end.
{0} pr. point|{0} per point
Giv et point|Spend a point
Fordel pointene igen|Spend the points again
Værnet holdt dig oppe|Your ward kept you standing
En, der blev lagt i jorden og rejst igen. Den ved ikke, hvem den var.|One who was laid in the ground and raised again. It does not know who it was.
Langsom og modig. Slå flere på én gang, så når den aldrig at løfte armen.|Slow and brave. Hit several at once and it never gets to raise its arm.
Klækket i varm aske. Den spiser gløder og bider alt, der ikke er en glød.|Hatched in warm ash. It eats embers and bites everything that is not an ember.
Kommer altid i flok og tåler næsten intet.|Always comes in a pack and can take almost nothing.
Han meldte sig frivilligt. Det er det værste ved ham.|He volunteered. That is the worst thing about him.
Kaster på afstand og går baglæns. Rul hen til ham.|Casts from afar and walks backwards. Roll to him.
Buen er vokset fast i hånden. Pilene laver den af sine egne ribben.|The bow has grown into its hand. It makes the arrows from its own ribs.
Står stille, når den sigter. Et sidelæns skridt er nok.|Stands still when it aims. One step to the side is enough.
Det, der er tilbage af et skrig, når ingen hørte det.|What is left of a scream when nobody heard it.
Bliver usynlig og dukker op bag dig. Vent, og slå så.|Turns invisible and appears behind you. Wait, then strike.
Den vogtede de døde. Nu vogter den dem mod at blive døde igen.|It guarded the dead. Now it guards them from being dead again.
Slår i en ring om sig selv. Gå ud af ringen, og gå så ind igen.|Strikes in a ring around itself. Step out of the ring, then step back in.
Slagge i form af en mand. Smedene lavede den for at få fri om søndagen.|Slag in the shape of a man. The smiths made it to get Sundays off.
Efterlader brændende jord, når den falder. Bliv ikke stående.|Leaves burning ground when it falls. Do not stay there.
En dødemaner læser navne op, og navnene rejser sig.|A necromancer reads names aloud, and the names get up.
Fæld den først, ellers bliver du aldrig færdig.|Bring it down first, or you will never be done.
Skjoldet er en kirkedør. Man kan stadig se hængslerne.|The shield is a church door. You can still see the hinges.
Skjoldet dækker forfra. Kom om på siden, eller slå hårdt.|The shield covers the front. Get round the side, or hit hard.
Den løb hjem fra krigen. Den er ikke holdt op med at løbe.|It ran home from the war. It has not stopped running.
Springer i en lige linje. Rul til siden, når den dukker sig.|Leaps in a straight line. Roll aside when it ducks.
Et barn af smeltediglen. Den vil bare være tæt på nogen.|A child of the crucible. It only wants to be close to someone.
Eksploderer. Få den til at gøre det hos sine venner.|It explodes. Make it do that among its friends.
Hun synger den samme linje, og alle omkring hende bliver stærkere.|She sings the same line, and everyone around her grows stronger.
Afbryd sangen med et tungt slag eller en svimlende evne.|Break the song with a heavy hit or a skill that stuns.
Den stjæler ikke for at blive rig. Den stjæler, fordi det rasler.|It does not steal to get rich. It steals because it jingles.
Den løber fra dig og taber guld for hvert slag. Skær vejen af.|It runs from you and drops gold with every hit. Cut it off.
Abbed Morvar hørte Stemmen i syv år. Så begyndte han at svare.|Abbot Morvar heard the Voice for seven years. Then he began to answer.
Når klokken lyser, så stil dig der, hvor ringen ikke er.|When the bell glows, stand where the ring is not.
Kharn smedede kæden, der skulle holde Stemmen fast. Han smedede den for kort.|Kharn forged the chain meant to hold the Voice. He forged it too short.
Efter det store slag sidder hammeren fast. Det er dit øjeblik.|After the big swing the hammer is stuck. That is your moment.
Den har aldrig haft en krop før. Den lånte denne af alle, der lyttede.|It never had a body before. It borrowed this one from everyone who listened.
Den lyver om, hvor den er. Se på gulvet, ikke på den.|It lies about where it is. Watch the floor, not the Voice.
Hver rede har en moder. Denne her har aldrig forladt sin.|Every nest has a mother. This one never left hers.
Knus æggene, før de klækker.|Crush the eggs before they hatch.
Kong Hald tog sin hær med i graven. Ingen spurgte hæren.|King Hald took his army to the grave. Nobody asked the army.
Når han kalder på hæren, står han selv stille.|When he calls the army, he stands still himself.
Den gør alt det, du gør. Den mener det bare.|It does everything you do. It just means it.
Den bruger dine egne evner. Du ved, hvornår de er brugt op.|It uses your own skills. You know when they are spent.
Et klokketårn, der rejste sig, da klokken faldt.|A bell tower that stood up when the bell fell.
Slå hånden, når den ligger på broen. Falder begge, falder hovedet.|Strike the hand while it lies on the bridge. When both fall, the head falls.
Skoven døde. Roden fik ikke besked.|The forest died. The root was not told.
Knus æggene, og bliv ikke stående på det bløde.|Crush the eggs, and do not stand on the soft ground.
Alt det, smedjen smed væk i hundrede år, smeltet sammen og fornærmet.|Everything the forge threw away in a hundred years, melted together and insulted.
Han køler af, når han har spyttet. Slå brystet der.|He cools down after he has spat. Strike the chest then.
Mange af dem|Many of them
Fæld {0} fjender|Defeat {0} enemies
Navnløse nu|Nameless now
Fæld {0} anførere|Defeat {0} champions
Høje fald|Tall falls
Fæld {0} bosser|Defeat {0} bosses
Tårnfald|Towerfall
Fæld {0} forskellige kæmper|Defeat {0} different giants
Fæld en kæmpe|Defeat a giant
Uden at trække vejret|Without drawing breath
Nå en kæde på {0} slag|Reach a chain of {0} hits
Alle på én gang|All at once
Fæld {0} fjender på tre sekunder|Defeat {0} enemies in three seconds
Det så jeg komme|I saw that coming
Lav {0} perfekte parader|Make {0} perfect parries
Ikke en skramme|Not a scratch
Fæld {0} bosser uden at blive ramt|Defeat {0} bosses without being hit
Fæld en boss uden at blive ramt|Defeat a boss without being hit
På et hængende hår|By a hair
Fæld {0} bosser med under en tiendedel af dit liv tilbage|Defeat {0} bosses with less than a tenth of your life left
Fæld en boss med under en tiendedel af dit liv tilbage|Defeat a boss with less than a tenth of your life left
Nogen har muret en dør til|Someone has walled up a door
Find {0} skjulte rum|Find {0} hidden rooms
Svaret er nej|The answer is no
Løs {0} gåder|Solve {0} riddles
Kryds på kortet|X on the map
Grav {0} skatte op|Dig up {0} treasures
Sjældne bekendtskaber|Rare acquaintances
Fæld {0} forskellige sjældne væsner|Defeat {0} different rare creatures
Trin for trin|Step by step
Nå trin {0} i revnerne|Reach tier {0} in the rifts
Ingen bund|No bottom
Nå etage {0} i det endeløse dyb|Reach floor {0} in the endless deep
Pas på, den er tung|Careful, it is heavy
Spræng {0} tønder|Blow up {0} barrels
Storbrag|Big bang
Ram mindst tre fjender med samme brag {0} gange|Hit at least three enemies with one blast {0} times
Den korte vej ned|The short way down
Skub {0} fjender ud over kanten|Push {0} enemies over the edge
Det holder nok|It will probably hold
Lad en bro falde under dine fjender {0} gange|Let a bridge fall beneath your enemies {0} times
Lad en bro falde under dine fjender|Let a bridge fall beneath your enemies
Løst murværk|Loose masonry
Vælt {0} søjler og mure|Topple {0} pillars and walls
Husundersøgelse|House search
Smadr {0} krukker, kasser og tønder|Smash {0} jars, crates and barrels
Den orange stråle|The orange beam
Saml {0} legendariske ting op|Pick up {0} legendary items
Saml en legendarisk ting op|Pick up a legendary item
Det passer sammen|It goes together
Bær fire dele af samme sæt|Wear four pieces of the same set
Rigtigt stavet|Correctly spelled
Lav {0} runeord|Make {0} rune words
Lav et runeord|Make a rune word
Slidte ambolte|Worn anvils
Forstærk udstyr {0} gange|Strengthen gear {0} times
Det rasler|It jingles
Saml {0} guld op|Pick up {0} gold
Et stykke af en kæmpe|A piece of a giant
Knus {0} dele af kæmper|Break {0} parts of giants
Ingen efterlades|Nobody left behind
Red {0} folk til lejren|Rescue {0} people for the camp
Ikke alene længere|Not alone any more
Find {0} følgesvende|Find {0} companions
Find en følgesvend|Find a companion
Småting er også ting|Small things are things too
Klar {0} sideopgaver|Complete {0} side quests
Tavshed|Silence
Hør Stemmen holde op|Hear the Voice stop
Hver sin dag|A day at a time
Klar dagens prøve {0} gange|Clear the daily trial {0} times
Klar dagens prøve|Clear the daily trial
Flere liv|More lives
Hav {0} helte på niveau 10|Have {0} heroes at level 10
Den, der læser|The one who reads
Åbn {0} sider i monsterbogen|Open {0} pages in the Monster Book
Efter toppen|Beyond the top
Nå mesterskab {0}|Reach mastery {0}
Askefødt|Ashborn
Lygtebærer|Lantern-bearer
Broløber|Bridge-runner
Klokkehører|Bell-hearer
Navnekender|Name-knower
Kæmpefælder|Giant-feller
Dybets gæst|Guest of the Deep
Den, der bliver|The one who stays
to evnepoint|two skill points
{0} egenskabspoint|{0} attribute points
en legendarisk ting|a legendary item
en sjælden ting|a rare item
to legendariske ting|two legendary items
Værn|Ward
Færd|Journey
Held|Luck
+3 % skade|+3% damage
+2 % liv|+2% life
+0,5 % fart og hurtigere evner|+0.5% speed and faster skills
+4 % flere fund og 5 % mere guld|+4% more finds and 5% more gold
+6 % kritisk chance|+6% critical chance
35 % mere skade mod fjender, der ikke er såret endnu|35% more damage to enemies that are not hurt yet
Den ultimative evne lades 30 % hurtigere|The ultimate skill charges 30% faster
+3 rustning pr. niveau|+3 armour per level
Eliksirer heler 15 % mere og giver rustning i fire sekunder|Potions heal 15% more and give armour for four seconds
Et dræbende slag efterlader dig med 30 % liv. Højst hvert andet minut|A killing blow leaves you with 30% life. At most every other minute
+3 mana i sekundet|+3 mana per second
25 % mere skade i to sekunder efter et rul|25% more damage for two seconds after a roll
Rullet er klar 25 % hurtigere|The roll is ready 25% faster
Plads til to eliksirer mere|Room for two more potions
Anførere og bosser taber en ting mere|Champions and bosses drop one more item
Dobbelt så stor chance for legendariske ting|Double chance of legendary items
Kamp|Combat
Himlen hjalp til|The sky lent a hand
Lad himlen ramme {0} fjender|Let the sky strike {0} enemies
Natarbejde|Night work
Fæld {0} fjender ude i natten|Defeat {0} enemies out in the night
Morgen|Morning
Dag|Day
Skumring|Dusk
Det bliver lyst|It is getting light
Nattens væsner går hjem|The creatures of the night go home
Natten falder på|Night is falling
Fjenderne slår hårdere, men giver mere erfaring og bedre fund|Enemies hit harder but give more experience and better finds
Regn|Rain
Ild slukker dobbelt så hurtigt|Fire goes out twice as fast
Tordenvejr|Thunderstorm
Lynet slår ned, hvor ringen lyser. Lok fjenderne derhen|Lightning strikes where the ring glows. Lure the enemies there
Tåge|Fog
Fjenderne ser dig først, når du er tæt på|Enemies only see you when you are close
Sne|Snow
Fjenderne går langsommere|Enemies walk more slowly
Askeregn|Ashfall
Ild brænder længere|Fire burns longer
Glødestorm|Ember storm
Gløder falder, hvor ringen lyser. Lok fjenderne derhen|Embers fall where the ring glows. Lure the enemies there
Lysende sporer|Glowing spores
Du får mana hurtigere tilbage|You regain mana faster
Hvil til det bliver lyst|Rest until it gets light
Hvil til det bliver nat|Rest until nightfall
Bålet er gået ud|The fire has gone out
Bålet er tændt igen|The fire is lit again
Lysstyrke|Brightness
Udseende|Looks
{0} af {1} fundet. Alle dine helte deler dem.|{0} of {1} found. All your heroes share them.
Som udstyret|Same as the gear
Hoved|Head
Dragt|Outfit
Kappe|Cape
Farve|Colour
Magi|Magic
Fodspor|Footprints
hoved: {0}|head: {0}
dragt: {0}|outfit: {0}
kappe: {0}|cape: {0}
farve: {0}|colour: {0}
magi: {0}|magic: {0}
fodspor: {0}|footprints: {0}
Farver ligger i kister, i skjulte rum og hos anførere|Colours lie in chests, in hidden rooms and with champions
Farver ligger i kister, i skjulte rum og hos anførere.|Colours lie in chests, in hidden rooms and with champions.
Uden hjelm|No helmet
De dødes hjelm|Helmet of the dead
Skyttens hue|The archer's hood
Løberens horn|The runner's horns
Kultens maske|The cult's mask
Dødemanerens horn|The necromancer's horns
Kongehjelmen|The king's helmet
Glødehatten|The ember hat
Den hornede hætte|The horned hood
Stemmens krone|The Voice's crown
Åbn første side om de sjæleløse|Open the first page on the soulless
Åbn første side om gravskytterne|Open the first page on the grave archers
Åbn første side om gravløberne|Open the first page on the grave runners
Åbn første side om kultisterne|Open the first page on the cultists
Åbn første side om dødemanerne|Open the first page on the necromancers
Åbn anden side om gravvogterne|Open the second page on the grave wardens
Fæld Kong Hald|Defeat King Hald
Fæld Skyggen af dig|Defeat the Shadow of you
Fæld Stemmen i dybet|Defeat the Voice in the Deep
Fæld Klokkekolossen|Defeat the Bell Colossus
Fæld Den gamle rod|Defeat the Old Root
Fæld Slaggekongen|Defeat the Slag King
Fæld Æggemoderen|Defeat the Brood Mother
Rejsetøj|Travel clothes
Fuld dragt|Full regalia
Knogledragten|The bone suit
Gravridderens panser|The Grave Knight's plate
Skyggevæverens læder|The Shadow Weaver's leather
Askeheksens klæder|The Ash Witch's garments
Få titlen Lygtebærer|Earn the title Lantern-bearer
Uden kappe|No cape
Den lange kappe|The long cape
Lasekappen|The ragged cape
Riddernes skørt|The knights' tabard
Heksens sløjfer|The witch's ribbons
Morvars kappe|Morvar's cape
Find tre følgesvende|Find three companions
Red to folk til lejren|Rescue two people for the camp
Find fem skjulte rum|Find five hidden rooms
Løs fire gåder|Solve four riddles
Midnat|Midnight
Mos|Moss
Ben|Bone
Kongeguld|King's gold
Ravn|Raven
Rust|Rust
Dybt vand|Deep water
Munkeviolet|Monk's violet
Nyfalden sne|Fresh snow
Gløder|Embers
Fæld 25 fjender i snevejr|Defeat 25 enemies in snow
Fæld 25 fjender i en glødestorm|Defeat 25 enemies in an ember storm
Gift|Poison
Helligt lys|Holy light
Sjæle|Souls
Stjernelys|Starlight
Spræng 25 tønder|Blow up 25 barrels
Nå trin 3 i revnerne|Reach tier 3 in the rifts
Lav 20 perfekte parader|Make 20 perfect parries
Fæld fem bosser|Defeat five bosses
Fæld fem sjældne væsner|Defeat five rare creatures
Fæld 100 fjender ude i natten|Defeat 100 enemies out in the night
Nå mesterskab 5|Reach mastery 5
Aske|Ash
Frost|Frost
Sporer|Spores
Guldstøv|Gold dust
Skygger|Shadows
Fæld 100 fjender på Slaggemarken|Defeat 100 enemies in the Slag Fields
Fæld 60 fjender i snevejr|Defeat 60 enemies in snow
Fæld 100 fjender i Den døde skov|Defeat 100 enemies in the Dead Forest
Saml 10.000 guld op|Pick up 10,000 gold
Nå niveau 20|Reach level 20
Sjælebinder|Soulbinder
Høster med en lang le og rejser de fjender, der falder, til sin egen hær. Jo flere der dør, jo stærkere bliver du.|Reaps with a long scythe and raises fallen enemies as an army. The more that die, the stronger you grow.
Knogler|Bones
De døde|The Dead
Knoglespyd|Bone Spear
Et spyd af ben, der går gennem alle på en lang linje.|A spear of bone that passes through everyone in a long line.
Splintrende spyd|Splintering Spear
Hver fjende, spyddet rammer, sender tre splinter videre.|Every enemy the spear hits throws three splinters onward.
Tre spyd|Three Spears
Tre spyd på én gang i en smal vifte.|Three spears at once in a narrow fan.
Knoglefængsel|Bone Prison
Ribben skyder op af jorden, holder fjenderne fast og klemmer dem.|Ribs burst from the ground, hold the enemies and squeeze them.
Tornekrans|Crown of Thorns
Knoglerne kredser om dig i syv sekunder og flår alt, de rører.|The bones circle you for seven seconds and tear at all they touch.
Sammenbrud|Collapse
Fængslet falder sammen til sidst og knuser alle, der er inde i det.|The prison collapses at the end and crushes everyone inside.
Slebet ben|Honed Bone
Marvknuser|Marrow Breaker
+3 % kritisk chance og +8 % kritisk skade pr. rang.|+3% critical chance and +8% critical damage per rank.
Blodhøst|Blood Harvest
Et langt sving med leen, der heler dig for hver fjende, du rammer.|A long sweep of the scythe that heals you for every enemy hit.
Rund høst|Full Harvest
Leen svinger hele vejen rundt og når længere ud.|The scythe swings all the way around and reaches farther.
Kastet le|Thrown Scythe
Leen flyver ud, skærer alle på vejen og kommer tilbage til din hånd.|The scythe flies out, cuts everyone on its way and returns to your hand.
Forbandelse|Curse
Et mærke på alle i området. De tager 30 % mere skade af alt i otte sekunder.|A mark on everyone in the area. They take 30% more damage from everything for eight seconds.
Livets tyv|Thief of Life
Når du rammer en forbandet fjende, heler du dig.|Hitting a cursed enemy heals you.
Smitte|Contagion
Dør en forbandet fjende, springer forbandelsen videre til alle omkring den.|When a cursed enemy dies, the curse leaps to everyone around it.
Gravens hænder|Hands of the Grave
Hænder griber op af jorden, holder fjenderne og river i dem.|Hands reach out of the ground, hold the enemies and tear at them.
Massegrav|Mass Grave
Graven er meget større og trækker alle ind mod midten.|The grave is much larger and drags everyone toward its centre.
Vandrende grav|Wandering Grave
Hænderne følger dig i otte sekunder.|The hands follow you for eight seconds.
Tykt blod|Thick Blood
+6 % liv og 0,5 % livsdræn pr. rang.|+6% life and 0.5% life steal per rank.
Rejs de faldne|Raise the Fallen
Knoglegolem|Bone Golem
Ligene samles til én kæmpe, der slår i jorden og tager slagene for dig.|The corpses gather into one giant that pounds the ground and takes the blows for you.
Blodofre|Blood Offerings
Dine faldne eksploderer, når de falder igen eller tiden går ud.|Your fallen explode when they fall again or their time runs out.
Ligsprængning|Corpse Explosion
Et lig eksploderer. Er der ingen, springer det mindre brag i fjenden selv.|A corpse explodes. With none near, a smaller blast bursts in the enemy itself.
Kædesprængning|Chain Explosion
Dør nogen af braget, eksploderer de også.|Anyone killed by the blast explodes too.
Ligdunst|Corpse Gas
Hvert brag efterlader en grøn sky, der æder af fjenderne i fire sekunder.|Every blast leaves a green cloud that eats at the enemies for four seconds.
De dødes herre|Lord of the Dead
+14 % skade fra dem, der kæmper for dig, pr. rang.|+14% damage from those who fight for you, per rank.
Sjælehøst|Soul Harvest
Hvert drab giver 3 liv og 3 mana, og du får 0,6 mana i sekundet, pr. rang.|Every kill gives 3 life and 3 mana, and you gain 0.6 mana per second, per rank.
Falkejæger|Falconer
Skyder hurtigt på lang afstand, lægger fælder og har en falk, der selv finder sit bytte.|Shoots fast from afar, lays traps and has a falcon that finds its own prey.
Bue|Bow
Fælder|Traps
Falk|Falcon
Fem pile i en vifte.|Five arrows in a fan.
Søgende pile|Seeking Arrows
Pilene drejer selv efter fjenderne.|The arrows turn toward the enemies by themselves.
Splintpile|Shatter Arrows
Hver pil springer i stumper, der rammer alle tæt på.|Every arrow bursts into shards that hit everyone close by.
Gennemborer|Piercer
En tung pil, der går gennem alt på sin vej.|A heavy arrow that passes through everything in its way.
Lynpil|Lightning Arrow
Hver fjende, pilen rammer, sender et lyn videre til to andre.|Every enemy the arrow hits sends lightning on to two others.
Eksplosiv pil|Explosive Arrow
Pilen eksploderer i den første, den rammer.|The arrow explodes in the first one it hits.
Himmel af pile|Sky of Arrows
Pile falder tæt over et stort område.|Arrows fall thick over a large area.
Skyen følger med|Following Cloud
Pilene falder omkring dig i fire sekunder, hvor du end går.|The arrows fall around you for four seconds, wherever you go.
Brændende himmel|Burning Sky
Pilene brænder, og ilden bliver liggende.|The arrows burn, and the fire stays on the ground.
Stram streng|Tight String
Rolig hånd|Steady Hand
+3 % kritisk chance og +3 % angrebsfart pr. rang.|+3% critical chance and +3% attack speed per rank.
Klingefælde|Blade Trap
En fælde, der klapper sammen om den første, der træder i den. Du kan have tre.|A trap that snaps shut on the first to step in it. You can have three.
Frostfælde|Frost Trap
Fælden fryser alle omkring den i to sekunder.|The trap freezes everyone around it for two seconds.
Kasteminer|Thrown Mines
Tre små miner, der også springer af sig selv efter et øjeblik.|Three small mines that also go off by themselves after a moment.
Baglæns spring|Backward Leap
Spring væk fra fjenden, og send tre pile af sted i luften.|Leap away from the enemy and loose three arrows in the air.
Efterladt fælde|Parting Trap
Der ligger en klingefælde, hvor du stod.|A blade trap lies where you stood.
Dobbeltspring|Double Leap
Du kan springe to gange i træk, og du skyder hurtigere bagefter.|You can leap twice in a row, and you shoot faster afterwards.
Let til bens|Light on Your Feet
Jægerens snilde|Hunter's Cunning
4 % kortere ventetid og 0,5 mana i sekundet pr. rang.|4% shorter cooldowns and 0.5 mana per second per rank.
Overlever|Survivor
Falkens angreb|Falcon Strike
Falken styrtdykker. Den ramte bliver mærket og tager 20 % mere skade i seks sekunder.|The falcon dives. The one it hits is marked and takes 20% more damage for six seconds.
Falkens runde|Falcon's Round
Falken flyver tæt om dig i seks sekunder og rammer alt, der kommer nær.|The falcon flies close around you for six seconds and strikes all that come near.
To falke|Two Falcons
En falk mere jager med dig i 15 sekunder, og de styrter begge.|A second falcon hunts with you for 15 seconds, and both dive.
Jagtens time|Hour of the Hunt
Hurtigere, skarpere og lettere til bens i ti sekunder.|Faster, sharper and lighter on your feet for ten seconds.
Skyggejagt|Shadow Hunt
Røg skjuler dig. Fjenderne mister dig af syne i to sekunder, og du slår 25 % hårdere.|Smoke hides you. The enemies lose sight of you for two seconds, and you hit 25% harder.
Åndeflokken|Spirit Flock
Tre åndefalke jager med dig, så længe jagten varer.|Three spirit falcons hunt with you for as long as the hunt lasts.
Skarpe kløer|Sharp Talons
+16 % skade fra din falk pr. rang.|+16% damage from your falcon per rank.
Ørneblik|Eagle Eye
Høstle|Reaping Scythe
Sjælele|Soul Scythe
Dybets le|Scythe of the Deep
Jagtbue|Hunting Bow
Langbue|Longbow
Dybets bue|Bow of the Deep
Dræber dit knoglespyd, eksploderer den døde.|When your bone spear kills, the dead explode.
Ligsprængning tager tre lig på én gang.|Corpse Explosion takes three corpses at once.
Mens knoglerne er ude, tager du 35 % mindre skade.|While the bones are out, you take 35% less damage.
Hver fjende, Blodhøst rammer, giver dig 5 % mere skade i seks sekunder.|Every enemy hit by Blood Harvest gives you 5% more damage for six seconds.
Forbandede fjender, der dør, rejser sig og kæmper for dig i ti sekunder.|Cursed enemies that die rise and fight for you for ten seconds.
Du kan have to faldne mere, og de slår 25 % hårdere.|You can have two more fallen, and they hit 25% harder.
Hver pil i viften springer videre til én fjende mere.|Every arrow in the fan leaps on to one more enemy.
Gennemborer slår 25 % hårdere for hver fjende, den går igennem.|Piercer hits 25% harder for every enemy it passes through.
Mens pilene falder, angriber du 40 % hurtigere.|While the arrows fall, you attack 40% faster.
Du lægger tre klingefælder på én gang.|You lay three blade traps at once.
Når du springer baglæns, skyder du en pil mod alle nær dig.|When you leap backward, you shoot an arrow at everyone near you.
Falken slår ned på tre fjender i træk.|The falcon strikes three enemies in a row.
Hvert ottende drab rejser den faldne af sig selv.|Every eighth kill raises the fallen by itself.
Hvert tredje skud med buen sender falken af sted.|Every third shot with the bow sends the falcon off.
Ti nøgne fingre|Ten Bare Fingers
Kirkegårdens ring|Ring of the Churchyard
Ribbenskåben|The Rib Robe
Hjerteblod|Heart's Blood
Den forbandedes maske|Mask of the Cursed
Hærførerens le|The Warlord's Scythe
Fire fjedre|Four Springs
Pilens øje|Eye of the Arrow
Stjernekappen|The Star Cloak
Krybskyttens nøgle|The Poacher's Key
Den, der aldrig lander|One Who Never Lands
Falkonerens hætte|The Falconer's Hood
Klokkerens høst|The Bell Ringer's Harvest
Klokkestrengen|The Bell String
Smeltedigelens le|Scythe of the Crucible
Glødestreng|Ember String
Den sidste høst|The Last Harvest
Himlens ryg|Spine of the Sky
Knoglepanser|Bone Armour
Ben vokser op omkring dig og tager slaget. Så springer panseret, og splinterne flyver ud i fjenderne.|Bone grows up around you and takes the blow. Then the armour bursts, and the splinters fly into the enemies.
Sidespring|Sidestep
Vig uden om slaget i sidste øjeblik. Falken slår straks ned på den, der prøvede. Skud flyver tilbage.|Slip past the blow at the last moment. The falcon strikes whoever tried it. Shots fly back.
De dødes march|March of the Dead
Ni faldne rejser sig på én gang og kaster sig over fjenderne. Efter syv sekunder eksploderer de.|Nine fallen rise at once and throw themselves at the enemies. After seven seconds they explode.
Tusind pile|A Thousand Arrows
Pile flyver til alle sider i tre sekunder og finder selv fjenderne, mens du løber frit.|Arrows fly in every direction for three seconds and find the enemies by themselves, while you run freely.
Blodrus|Blood Frenzy
Stjernehimmel|Starry Sky
De sidste to, der faldt, rejser sig og kæmper for dig i 22 sekunder. Er der ingen lig, kommer der skeletter op af jorden.|The last two to fall rise and fight for you for 22 seconds. With no corpses, skeletons climb out of the ground.
% skade fra hjælpere|% damage from helpers
skade fra hjælpere|damage from helpers
Dine forvandlinger varer fire sekunder længere.|Your transformations last four seconds longer.
Når en forvandling slutter, er en tredjedel af den ultimative evne allerede fyldt.|When a transformation ends, a third of your ultimate is already charged.
Når du ruller som en skikkelse, slår du jorden i stykker dér, hvor du ruller fra.|When you roll in another form, you shatter the ground where you rolled from.
Hamskifterens tand|Shapeshifter's Tooth
Tom ham|Empty Skin
Såler uden skygge|Shadowless Soles
Klagegenfærdet|The Wailing Wraith
Svæver hurtigt og er svær at ramme. Hvert drab giver liv.|Glides fast and is hard to hit. Every kill restores life.
Gennem alt|Through All
Far lige igennem fjenderne og skær dem alle.|Rush straight through your foes and cut them all.
Klagesang|Lament
Et skrig, der lammer alle omkring dig.|A scream that stuns everyone around you.
Høst|Reap
Træk fjenderne ind, og mej dem ned med ét sving. Hver, du rammer, giver liv.|Pull foes in and mow them down with one swing. Each one you hit restores life.
Smeltekolossen|The Molten Colossus
Tåler næsten dobbelt så meget og slår, så jorden ryster.|Takes nearly twice the punishment and hits so hard the ground shakes.
Glødende klippe|Burning Boulder
Kast en klippe, der sprænger der, hvor den rammer.|Hurl a boulder that bursts where it lands.
Jordskælv|Earthquake
Tre bølger gennem jorden, hver større end den forrige.|Three waves through the ground, each larger than the last.
Hærdet skal|Hardened Shell
Næsten intet kan skade dig i et par sekunder. Så sprænger skallen.|Almost nothing can hurt you for a few seconds. Then the shell bursts.
Alt, du rammer, bliver forgiftet, og giften springer videre, når nogen dør.|Everything you hit is poisoned, and the poison spreads when something dies.
Giftspyt|Venom Spit
Fem klatter gift i en vifte.|Five globs of venom in a fan.
Et spind klæber fjenderne fast til gulvet.|A web glues your foes to the floor.
Udklækning|Hatching
Fem unger kravler frem og jager for dig. De sprænger til sidst.|Five hatchlings crawl out and hunt for you. They burst in the end.
Kharns egen krop. Alt, du rammer, brænder.|Kharn's own body. Everything you hit burns.
Buldr frem gennem alt, og efterlad brændende jord.|Thunder through everything and leave burning ground.
Økseorkan|Axe Storm
Sving øksen rundt, mens du går, hvorhen du vil.|Swing the axe around you while you walk wherever you like.
Ildregn|Rain of Fire
Smedjens gløder falder ned over fjenderne.|The embers of the forge fall on your foes.
Klokkeabbeden|The Bell Abbot
Kæmper på afstand. Hvert tredje slag er et klokkeslag.|Fights from afar. Every third strike tolls like a bell.
Klokkeslag|Bell Toll
Lyden kaster alle væk og lammer dem.|The sound throws everyone back and stuns them.
Rejs brødrene|Raise the Brothers
Fire brødre kæmper ved din side.|Four brothers fight by your side.
Dommens lys|Light of Judgement
Seks søjler af lys slår ned i de nærmeste.|Six pillars of light strike the nearest foes.
Den, der kaldte. Leen skærer på lang afstand, og alt adlyder.|The one who called. The scythe cuts from afar, and everything obeys.
Kuglespiral|Orb Spiral
En spiral af mørke kugler ud til alle sider.|A spiral of dark orbs in every direction.
Stilhed|Silence
Alt omkring dig går i stå.|Everything around you stops.
Spejle|Mirrors
Tre genskær med le høster sammen med dig.|Three reflections with scythes reap alongside you.
Du tager deres kroppe på. Jeg gjorde det samme, dengang jeg havde en.|You wear their bodies. I did the same, back when I had one.
Pas på. En dag passer den for godt.|Careful. One day it will fit too well.
Sådan begyndte jeg også.|That is how I began, too.
Skikkelsen tog slaget for dig|Your form took the blow for you
har nået trin|has reached rank
Ny skikkelse|New form
Du ligner dem mere, for hver af dem du fælder. Vælg en skikkelse under dine evner, hvis du tør.|You resemble them more with each one you slay. Choose a form among your skills, if you dare.
klagegenfærd|wailing wraiths
smeltegolemer|molten golems
for at få den|to earn it
Varer|Lasts
sekunder og længere, når du dræber. Tryk igen for at slutte med et brag.|seconds, and longer when you kill. Press again to end it with a blast.
Næste trin om|Next rank in
drab.|kills.
Skikkelser tager den ultimative knaps plads, når du vælger dem.|A form takes the place of your ultimate when you choose it.
Varer {0} sekunder og længere, når du dræber.|Lasts {0} seconds, and longer when you kill.
Tryk igen for at slutte med et brag.|Press again to end it with a blast.
Næste trin om {0} drab.|Next rank in {0} kills.
Fæld {0} klagegenfærd for at få den: {1} af {2}|Slay {0} wailing wraiths to earn it: {1} of {2}
Fæld {0} smeltegolemer for at få den: {1} af {2}|Slay {0} molten golems to earn it: {1} of {2}
Fæld {0} for at få den|Slay {0} to earn it
har nået trin {0}|has reached rank {0}
trin {0} af {1}|rank {0} of {1}
Vejen er skyllet væk|The road is washed away
Vandet trækker sig først, når Stemmen i dybet er tavs|The water will not draw back until the Voice in the Deep is silent
Vejen ligger under vand|The road is under water
Den dukker op, når Dronning Ysra er faldet|It will rise when Queen Ysra has fallen
Den druknede kyst|The Drowned Coast
Vandet står højere, end det må.|The water stands higher than it should.
Morgenrøden|The Dawn
Et skib, der sejler videre uden hav.|A ship that sails on without a sea.
Lastrummet|The Hold
Agterdækket|The Quarterdeck
Den sunkne by|The Sunken City
Tårnene stikker op af vandet igen.|The towers rise from the water again.
Havneporten|The Harbour Gate
De druknede gader|The Drowned Streets
Klokkegården|The Bell Yard
Dronningens sal|The Queen's Hall
Hvidvidden|The White Waste
Solen er ikke stået op i dag.|The sun did not rise today.
Ulvenes hi|The Wolves' Den
Sporene går kun ind.|The tracks only lead in.
Den blå gang|The Blue Passage
Hiet|The Den
Stjernetårnet|The Star Tower
Ingen har bygget det.|No one built it.
Foden af tårnet|The Foot of the Tower
Linsegangen|The Hall of Lenses
Uret i skyerne|The Clock in the Clouds
Det lyttende rum|The Listening Room
Smuglernes sidste gemme|The Smugglers' Last Cache
Den tørre lomme|The Dry Pocket
Under kølen|Beneath the Keel
Den sovende sprække|The Sleeping Crevasse
Jægerens sidste lejr|The Hunter's Last Camp
Under isen|Beneath the Ice
Nordlys|Northern lights
Druknet|Drowned
Klippekrabbe|Rock Crab
Sirene|Siren
Ankerbærer|Anchor Bearer
Rimulv|Rime Wolf
Isgolem|Ice Golem
Stjernepræst|Star Priest
Kaptajn Rorik|Captain Rorik
Fenrisungen|The Fenris Cub
Dronning Ysra|Queen Ysra
Lytteren|The Listener
Lokket|Lured
På ryggen!|On its back!
Alle mand på dæk. Også dem uden ben.|All hands on deck. Even those without legs.
Passagerer betaler forud. Har du ikke mønt, tager jeg vejret fra dig.|Passengers pay in advance. No coin? Then I will take your breath.
Han sang for mig, før jeres første sten blev lagt.|He sang to me before your first stone was laid.
Hør, hvor stille her er. Hør det!|Hear how quiet it is here. Hear it!
Du lugter af aske og klokkemetal. Hvad gjorde du ved ham?|You smell of ash and bell metal. What did you do to him?
"Hvem af os er dig?"|"Which of us is you?"
"Bliv stille. Bliv her. Bliv min."|"Be quiet. Be here. Be mine."
"Der er du. Jeg har holdt en plads."|"There you are. I saved you a seat."
Tavs:|Silenced:
Salt i brønden|Salt in the Well
Smag på vandet sammen med Edda|Taste the water with Edda
Hør på brønden. Den plejer at tie. I nat har den skvulpet.|Listen to the well. It is usually silent. Tonight it has been lapping.
Smag på vandet. Salt. Vi bor fem dage fra havet.|Taste the water. Salt. We live five days from the sea.
Stemmen talte ikke kun til os. Langt ude under vandet var der én, der sang tilbage. Nu hører hun ham ikke mere, og så kommer hun selv op for at finde ham. Vejen går gennem Slaggemarken og ned til kysten.|The Voice did not only speak to us. Far out beneath the water, someone sang back. Now she cannot hear him any more, so she is coming up to find him herself. The road runs through the Slag Fields and down to the coast.
Tre slukkede fyr|Three Dead Beacons
Tænd de tre fyr på kysten|Light the three beacons on the coast
Slukket fyr|Dead beacon
Hvem tænder lys på min kyst? Er det dig, der har gjort ham tavs?|Who lights fires on my coast? Are you the one who silenced him?
Han sang for mig hver nat i tusind år. Hvad sagde du til ham?|He sang to me every night for a thousand years. What did you say to him?
Jeg kan se fyrene helt herfra. Folk er begyndt at gå væk fra vandet i stedet for ned i det.|I can see the beacons all the way from here. People have started walking away from the water instead of into it.
Der ligger en by derude. Den har ligget på bunden, siden længe før min oldemor blev født. Nu stikker tårnene op.|There is a city out there. It has lain on the bottom since long before my great-grandmother was born. Now its towers are showing.
Havnefogeden|The Harbour Warden
Fæld Havnefogeden ved byens port|Slay the Harbour Warden at the city gate
Min havnefoged. Han holdt porten lukket i tre hundrede år, og det var for jeres skyld.|My harbour warden. He kept that gate shut for three hundred years, and he did it for your sake.
Kom så ned. Jeg vil se den, der har bragt tavsheden.|Come down, then. I want to see the one who brought the silence.
De tre sluser|The Three Sluices
Luk de tre sluser i de druknede gader|Close the three sluices in the drowned streets
Slusehåndtag|Sluice lever
Vandet gør ikke ondt på dem. Det holder dem sammen.|The water does not hurt them. It holds them together.
Vi ringede også med klokker engang. Så holdt vi op. Så kom havet. Tænk over det.|We rang bells too, once. Then we stopped. Then the sea came. Think about that.
Brønden er faldet en alen. Børnene danser omkring den.|The well has dropped two feet. The children are dancing round it.
Men hørte du, hvad hun sagde? De holdt op med at ringe, og så kom havet. Det var ikke hende, der sendte det.|But did you hear what she said? They stopped ringing, and then the sea came. She was not the one who sent it.
Den druknede klokke|The Drowned Bell
Ring med den druknede klokke, og hold stand|Ring the drowned bell and hold your ground
Den klang. Jeg havde glemt den klang.|That sound. I had forgotten that sound.
Kom op i min sal, og sig det til mig selv. Hvorfor måtte han ikke tale mere?|Come up to my hall and tell me yourself. Why could he not go on speaking?
Dronningen under havet|The Queen Beneath the Sea
Fæld Dronning Ysra|Slay Queen Ysra
Han bad ikke om at måtte sove. Han larmede. Det var for jeres skyld.|He was not asking to sleep. He was making noise. It was for your sake.
Han ville have en mund, så han kunne råbe højere. Noget var begyndt at lytte.|He wanted a mouth, so that he could shout louder. Something had begun to listen.
Der er noget i nord, som lytter. Det kan kun finde den, der er alene. Så længe han talte, og jeg sang, og I ringede, kunne det ikke skelne os fra hinanden.|There is something in the north that listens. It can only find those who are alone. As long as he spoke, and I sang, and you rang your bell, it could not tell us apart.
Nu er her helt stille. Hør selv. Det er ikke en god stilhed.|Now it is perfectly quiet. Listen. It is not a good quiet.
Havets krone|The Crown of the Sea
Vi ringer hver aften. Men én klokke er ikke nok mere.|We ring every evening. But one bell is no longer enough.
Du har hendes krone med. Den drypper stadig.|You brought her crown. It is still dripping.
Havet vil altid have en, der bærer den. Det behøver ikke være dig.|The sea will always want someone to wear it. It does not have to be you.
Giv havet kronen tilbage|Give the crown back to the sea
Kronen synker, og for første gang i tusind år går tidevandet ud til tiden. De druknede lægger sig ned, én efter én.|The crown sinks, and for the first time in a thousand years the tide goes out on time. The drowned lie down, one by one.
Havets fred: +3 liv i sekundet for altid.|Peace of the sea: +3 life per second, forever.
Behold kronen|Keep the crown
Den passer. Det er næsten det værste ved den.|It fits. That is almost the worst thing about it.
Havets magt: +8 % skade og +20 mana for altid.|Might of the sea: +8% damage and +20 mana, forever.
Solen, der blev væk|The Sun That Stayed Away
Tal med Broder Aske om mørket|Talk to Brother Ash about the dark
Solen stod ikke op i morges. Jeg har siddet hele natten med vores gamle salmebog.|The sun did not rise this morning. I have sat up all night with our old hymn book.
"Syng, til det bliver lyst. Syng, hvis du er alene. Den hører dem, der tier." Vi har sunget det forkert i tusind år. Det er ikke en salme. Det er en advarsel.|"Sing until the light comes. Sing if you are alone. It hears those who are silent." We have sung it wrong for a thousand years. It is not a hymn. It is a warning.
Den tog solen. I mørke går folk hver for sig, og så er de nemme at finde.|It took the sun. In the dark people walk alone, and then they are easy to find.
Gå mod nord, forbi kysten. Der står et tårn derude, som ingen har bygget.|Go north, past the coast. There is a tower out there that no one built.
De frosne klokker|The Frozen Bells
Ring med de tre frosne klokker på Hvidvidden|Ring the three frozen bells on the White Waste
Frossen klokke|Frozen bell
"Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det."|"Why don't you whisper back? All the others did."
"Så er vi alene hernede."|"Then we are alone down here."
Vi kan høre klokkerne helt hertil. Alle ringer med, hvad de har. Gryder, spande, Broks hammer.|We can hear the bells all the way here. Everyone is ringing whatever they have. Pots, buckets, Brok's hammer.
Det er den værste musik, jeg har hørt. Den bliver ved, til du er hjemme.|It is the worst music I have ever heard. It will go on until you are home.
Stjernetyderen|The Stargazer
Fæld Stjernetyder Ormhild på Hvidvidden|Slay Stargazer Ormhild on the White Waste
Stjernetyder Ormhild|Stargazer Ormhild
"Vi ville bare vide, om der var nogen derude." Det sagde hun, den første nat.|"We only wanted to know if anyone was out there." She said that, the first night.
Hun talte ikke til mig. Men jeg hørte det.|She was not speaking to me. But I heard it.
Linserne|The Lenses
Vend de tre linser væk fra jorden|Turn the three lenses away from the earth
Stjernelinse|Star lens
"Når du går ned, så tæl trinene. Når du går op, så lad være."|"When you go down, count the steps. When you come up, don't."
"Jeg savner at høre klokken."|"I miss hearing the bell."
Den sagde mine egne ord til dig. Dem sagde jeg ved bålet for en uge siden.|It said my own words to you. I said those by the fire a week ago.
Den har hørt alt, hvad vi har sagt til hinanden. Så lad den også høre det her: Vi er stadig mange.|It has heard everything we ever said to each other. Then let it hear this too: there are still many of us.
Træk stjerneuret op, og hold stand|Wind the star clock and hold your ground
Stjerneuret|The star clock
Solen! Det er kun en stribe, men den er der. Børnene står på taget og råber til den.|The sun! It is only a sliver, but it is there. The children are on the roof shouting at it.
Tårnet er kortere nu. Den sidste etage er den, hvor den selv bor.|The tower is shorter now. The last floor is the one where it lives.
Få Lytteren til at lukke ørerne|Make the Listener stop listening
"Er der nogen?"|"Is anyone there?"
Det var det første, jeg sagde, og det var mine egne ord. Ingen svarede. Så begyndte jeg at lytte.|That was the first thing I ever said, and the words were my own. No one answered. So I began to listen.
I var så mange på én gang. Jeg ville bare høre jer én ad gangen.|There were so many of you at once. I only wanted to hear you one at a time.
Den, der lyttede|The One Who Listened
Så det var alt. Noget, der råbte ud i mørket og aldrig fik svar.|So that was all it was. Something that called into the dark and never got an answer.
Det lytter stadig, meget svagt. Hvad vil du sige til det?|It is still listening, very faintly. What will you say to it?
Fortæl den en historie|Tell it a story
Du sætter dig ved bålet og begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret for at høre resten.|You sit down by the fire and begin at the beginning: the bell in the Ashen Abbey has rung every night for a thousand years. Far to the north, someone holds their breath to hear the rest.
En, der lytter: +15 % erfaring og +20 % chance for sjældne fund for altid.|Someone who listens: +15% experience and +20% chance of rare finds, forever.
Sig ingenting|Say nothing
Du siger ikke noget. Efter lang tid lukker det sig som et øje. Natten over Askeporten er igen kun en nat.|You say nothing. After a long while it closes like an eye. The night above Ashgate is only a night again.
Stilhedens styrke: +10 % skade og +4 % kritisk chance for altid.|Strength of silence: +10% damage and +4% critical chance, forever.
En dronning under havet sang med Stemmen hver nat i tusind år. Nu er den tavs, og hun leder efter grunden.|A queen beneath the sea sang with the Voice every night for a thousand years. Now it is silent, and she is looking for the reason.
Byen holdt op med at ringe med sine klokker. Så kom havet. Det var ikke hende, der sendte det.|The city stopped ringing its bells. Then the sea came. She was not the one who sent it.
Den kan kun finde den, der er alene. Stemmen, dronningen og klokkerne larmede for at gemme os alle sammen.|It can only find those who are alone. The Voice, the queen and the bells made their noise to hide us all.
Den har ingen egne ord. Den gentager kun det, den har hørt andre sige.|It has no words of its own. It only repeats what it has heard others say.
Den bor øverst i tårnet, og den har hørt alt, hvad I har sagt ved bålet.|It lives at the top of the tower, and it has heard everything you said by the fire.
Den råbte engang ud i mørket, og ingen svarede. Nu venter den på, hvad du vil sige.|It once called into the dark, and no one answered. Now it waits for what you will say.
Told|Customs Duty
Der ligger tre kister på kysten, som aldrig blev fortoldet. Jeg vil gerne rette op på den fejl.|There are three chests on the coast that never cleared customs. I would like to correct that mistake.
Ufortoldet kiste|Undeclared chest
Find de ufortoldede kister|Find the undeclared chests
Fuldt lovligt nu. Næsten.|Fully legal now. Almost.
Skibsnagler|Ship's Rivets
De druknede har nagler i støvlerne. Det er godt jern, som har været under vand i hundrede år. Skaf mig otte.|The drowned have rivets in their boots. Good iron that has been under water for a hundred years. Get me eight.
Tag skibsnagler fra de druknede|Take ship's rivets from the drowned
Det ruster ikke mere. Det har rustet færdig.|It won't rust any more. It is done rusting.
Forsangersken|The Lead Singer
Der er én, der synger for de andre under vandet. Hun synger rent. Det er derfor, de følger hende ned.|There is one who leads the others in song beneath the water. She sings in tune. That is why they follow her down.
Nu synger de hver sin melodi. Det er meget bedre.|Now they each sing their own tune. That is much better.
Den, der gik forrest|The One in Front
Hver flok har en, der går forrest. Jeg har jaget den ulv i elleve vintre. Jeg er for gammel til sneen nu.|Every pack has one that walks in front. I have hunted that wolf for eleven winters. I am too old for the snow now.
Elleve Vintre|Eleven Winters
Hun var smuk, ikke? Sig, at hun var smuk.|She was beautiful, wasn't she? Tell me she was beautiful.
Is i essen|Ice in the Forge
Jeg har hørt, at isgolemer har en kerne, der ikke kan smelte. Jeg vil se, hvem der giver op først. Den eller min esse.|I hear ice golems have a core that cannot melt. I want to see which gives up first. That or my forge.
Tag iskerner fra isgolemer|Take ice cores from ice golems
Uafgjort. Det er første gang.|A draw. That is a first.
De, der gik først|Those Who Went First
En lille flok munke gik mod nord for at finde solen. Det er længe siden. Læg en hånd på dem, hvis du ser dem.|A small band of monks went north to find the sun. That was long ago. Lay a hand on them if you see them.
En frossen munk|A frozen monk
Find munkene i sneen|Find the monks in the snow
De var kun en dagsrejse fra tårnet. Tak, fordi du gik resten af vejen.|They were only a day's walk from the tower. Thank you for going the rest of the way.
Det var her, han plejede at svare mig. Nu er der kun måger.|This is where he used to answer me. Now there are only gulls.
Rorik sejlede ud for at finde ham. Han leder stadig.|Rorik sailed out to find him. He is still looking.
Tør dine fødder. Her boede fire tusind.|Wipe your feet. Four thousand people lived here.
"Kom ind. Det er kun regnen."|"Come in. It's only the rain."
"Stille. Den hører os."|"Hush. It can hear us."
"Hallo? Hallo?"|"Hello? Hello?"
Læg dig ned. Vandet bærer dig.|Lie down. The water will carry you.
Du kan blive her. Her er plads til alle.|You can stay here. There is room for everyone.
Endnu en, der tier.|One more who is silent.
"Mor? Er det dig?"|"Mother? Is that you?"
"Det var ikke meningen, at det skulle være sådan."|"It wasn't supposed to be like this."
"Læg dig ned. Jeg skal nok sige det til dem deroppe."|"Lie down. I'll tell them up there."
Hvert femte slag sender en bølge ud foran dig, som skubber alle væk.|Every fifth strike sends out a wave in front of you that pushes everyone back.
Et halvt sekund efter hver evne slår et ekko ned, dér hvor du stod.|Half a second after each skill, an echo strikes where you stood.
Når du parerer, trækker kæder alle fjender i nærheden ind til dig.|When you parry, chains drag every nearby enemy to you.
Ysras tidevand|Ysra's Tide
Havnefogedens anker|The Harbour Warden's Anchor
Trefork af koral|Coral Trident
Den, der høster havet|Reaper of the Sea
Harpens sidste streng|The Harp's Last String
To skår af natten|Two Shards of Night
Det sidste klokkeslag|The Last Toll
Stjernetyderens stav|The Stargazer's Staff
Den tavse måne|The Silent Moon
Buen, der lytter|The Bow That Listens
Dykkerens hjelm|The Diver's Helm
Rebslagerens greb|The Ropemaker's Grip
Rimulvens poter|The Rime Wolf's Paws
Ringen, der svarer|The Ring That Answers
Stjernetyderens øje|The Stargazer's Eye
Den gik i land for at finde nogen at holde i hånden.|It came ashore to find someone's hand to hold.
Får den fat i dig, bliver du langsom. Slå først, eller rul fri.|If it grabs you, you slow down. Strike first, or roll free.
Den har boet i en rustning. Nu er den en rustning.|It used to live in a suit of armour. Now it is one.
Skallen holder til det meste. Et tungt slag eller en parade vender den om på ryggen.|The shell stops almost anything. A heavy blow or a parry flips it onto its back.
Hun synger om et sted, der er varmt. Det passer ikke.|She sings of a place that is warm. It isn't true.
Ringen viser, hvor langt sangen når. Rul, når den lukker sig, så slipper den dig.|The ring shows how far the song reaches. Roll as it closes, and it lets you go.
Han kastede anker, da skibet sank. Han har ikke sluppet det siden.|He dropped anchor when the ship went down. He has not let go of it since.
Kæden flyver i en lige linje. Gå til siden, eller rul igennem den.|The chain flies in a straight line. Step aside, or roll through it.
Flokken jager i en ring. Den, du ser, er ikke den, der springer.|The pack hunts in a ring. The one you see is not the one that leaps.
Kommer mange på én gang, men tåler ikke meget.|They come in numbers but cannot take much.
En gletsjer, der huskede, at den engang var en mand.|A glacier that remembered it was once a man.
Når den falder, springer den i stykker. Gå væk fra ringen.|When it falls, it shatters. Get out of the ring.
Han peger på en stjerne, og stjernen ser ned.|He points at a star, and the star looks down.
Lyset følger efter dig, men det er langsommere, end du er.|The light follows you, but it is slower than you are.
Kaptajn Rorik har aldrig indrømmet, at Morgenrøden sank.|Captain Rorik has never admitted that the Dawn sank.
Rul gennem kæden. Lader du den ramme, står du lige foran ham.|Roll through the chain. If it hits, you end up right in front of him.
Den er kun en unge. Ingen har fundet moderen.|It is only a cub. No one has found the mother.
Løber den ind i en mur, har du god tid.|If it runs into a wall, you have plenty of time.
Dronning Ysra regerede en by. Så regerede hun en havbund.|Queen Ysra ruled a city. Then she ruled a seabed.
Der er altid ét hul i bølgen. Find det, før du slår.|There is always one gap in the wave. Find it before you strike.
Den har hørt alt, hvad der nogensinde er sagt. Ingen har sagt noget til den.|It has heard everything ever said. No one has ever said anything to it.
Den slår dér, hvor du lige har stået. Bliv aldrig stående.|It strikes where you have just been. Never stand still.
Perlekongen|The Pearl King
Han har samlet på dem hele livet. Den sidste er han selv.|He collected them all his life. The last one is himself.
Fimbul|Fimbul
Vinteren, før den blev til en årstid.|Winter, before it became a season.
Rustning og saltvand. Det bliver en dyr tur.|Armour and salt water. This will be an expensive trip.
De har stadig fane på tårnet. Den hænger opad i vandet.|They still fly a flag on the tower. It hangs upward in the water.
Jeg har sovet i sne før. Det gør man kun én gang.|I have slept in snow before. You only do that once.
Hvem bygger et tårn uden dør? Åh. Der er døren.|Who builds a tower without a door? Oh. There's the door.
Havet tog dem og gav dem igen. Det kender jeg godt.|The sea took them and gave them back. I know how that is.
Ingen af dem husker deres navn. Jeg har prøvet at spørge.|None of them remember their names. I tried asking.
Kulden kan jeg ikke mærke. Det er næsten det værste.|I cannot feel the cold. That is almost the worst part.
Tal lavt. Nej. Tal højt. Hele tiden.|Speak softly. No. Speak up. All the time.
Her plejede vi at velsigne bådene.|This is where we used to bless the boats.
Se, de havde et kapel. Bænkene er fulde.|Look, they had a chapel. The pews are full.
Lad os synge. Jeg mener det. Nu.|Let us sing. I mean it. Now.
Der står noget på væggen. Det er alt, hvad jeg har sagt i dag.|There is writing on the wall. It is everything I have said today.
(Den prøver at skræmme en krabbe. Krabben vinder.)|(It tries to scare a crab. The crab wins.)
(Den går på loftet, hvor der er tørt.)|(It walks on the ceiling, where it is dry.)
Klik. (Den er kravlet ind under din kappe.)|Click. (It has crawled under your cloak.)
(Den siger ingenting. Det gør den ellers altid.)|(It says nothing. It usually always does.)
Et kryds på Den druknede kyst|A cross on the Drowned Coast
Et kryds på Hvidvidden|A cross on the White Waste
Tavs: {0}|Silenced: {0}
Valg|Choices
Du har ingen eliksir|You have no potion
Guld|Gold
Halvdan|Halvdan
Signe|Signe
Agnes|Agnes
Torben|Torben
Karl|Karl
Rigmor|Rigmor
Folkene ved ovnen|The furnace folk
Passageren|The Passenger
Lyt|Listen
Fra ovnen|From the furnace
Røveren ved vejen|The Robber by the Road
Vent. Jeg ved godt, hvad jeg er. Men det gør ondt.|Wait. I know what I am. But it hurts.
Forbind ham|Bandage him
Koster en eliksir|Costs a potion
Halvdan. Sådan hedder jeg. Jeg glemmer det ikke. Det her, mener jeg.|Halvdan. That's my name. I won't forget it. This, I mean.
Du brugte din eliksir på en røver.|You spent your potion on a robber.
Halvdan stod ved vejen i Slaggemarken, da du kom. Nu bor han i lejren og passer på alles punge.|Halvdan stood by the road in the Slag Fields when you came. Now he lives in the camp and looks after everyone's purses.
Tag hans pung|Take his purse
Min søster finder dig. Hun finder altid folk.|My sister will find you. She always finds people.
Du tog hans pung og gik.|You took his purse and left.
Signe ventede på dig i Den døde skov. Hun ville have sin brors pung tilbage.|Signe was waiting for you in the Dead Forest. She wanted her brother's purse back.
To bure, én nøgle|Two Cages, One Key
To bure. Én nøgle, og den er rustet næsten igennem. Den holder til én lås.|Two cages. One key, and it is almost rusted through. It will last for one lock.
Hun kan brygge|She can brew
Tak. Jeg brygger det stærkeste, jeg kan. Det skal jo bruges til noget, at det blev mig.|Thank you. I'll brew the strongest I can. It has to count for something that it was me.
Du låste Agnes ud. Nøglen knækkede.|You let Agnes out. The key broke.
Agnes brygger i lejren: +1 eliksir. Torben gik igen i Glødedybet, til du fandt ham.|Agnes brews in the camp: +1 potion. Torben walked Emberdeep until you found him.
Han kan smede|He can forge
Jeg er stærk. Jeg kan bære. Sig, hvad jeg skal bære.|I am strong. I can carry. Tell me what to carry.
Du låste Torben ud. Nøglen knækkede.|You let Torben out. The key broke.
Torben hjælper Brok: smedjen er 15 % billigere. Agnes gik igen i Glødedybet, til du fandt hende.|Torben helps Brok: the forge is 15% cheaper. Agnes walked Emberdeep until you found her.
Den gamle eg|The Old Oak
Egen lever stadig. Den er den eneste herinde, der gør.|The oak is still alive. It is the only thing in here that is.
Vand den|Water it
Et enkelt blad folder sig ud. Resten af skoven holder vejret.|A single leaf unfolds. The rest of the forest holds its breath.
Du gav den gamle eg din eliksir.|You gave the old oak your potion.
Under egen står der nu altid et alter, og lysende sporer driver gennem skoven.|There is always an altar beneath the oak now, and glowing spores drift through the forest.
Brænd den|Burn it
Ilden tager skoven med|The fire takes the forest too
Ilden springer fra træ til træ. Det hvisker ikke længere. Det skriger.|The fire leaps from tree to tree. It no longer whispers. It screams.
Du brændte den gamle eg.|You burned the old oak.
Den døde skov brænder stadig. Alt derinde har mistet en femtedel af sit liv.|The Dead Forest is still burning. Everything in it has lost a fifth of its life.
Vi må ikke gå. Går ilden ud, kommer han op efter os.|We are not allowed to leave. If the fire goes out, he comes up for us.
Sluk ovnen|Put out the furnace
Så kan de gå|Then they can leave
Er det sandt? Bare gå? Hvilken vej er der, hvor det ikke er varmt?|Really? Just leave? Which way is it not hot?
Du slukkede ovnen, og de gik.|You put out the furnace, and they left.
Folkene fra ovnen bor i lejren. Tre af dem fulgte med dig ned til Klokkens bund.|The furnace folk live in the camp. Three of them went with you down to the Bottom of the Bell.
Tag jernet|Take the iron
Støv og en rune|Dust and a rune
Nå. Så fortsætter vi. Der er jo ild endnu.|I see. Then we go on. There is still fire, after all.
Du tog jernet og lod ovnen brænde.|You took the iron and let the furnace burn.
Kharn gav dem rustning på. De stod i Glødedybet og kendte dig igen.|Kharn put them in armour. They stood in Emberdeep and recognised you.
Den sidste passager|The Last Passenger
Undskyld. Er det her, man venter på færgen?|Excuse me. Is this where you wait for the ferry?
Giv hende en lygte|Give her a lantern
Så kan hun finde hjem|So she can find her way home
Så lys! Nu kan jeg se gaden. Jeg bor lige derhenne, under vandet.|So bright! Now I can see the street. I live just over there, under the water.
Du gav hende en lygte.|You gave her a lantern.
Hun gik foran dig i Den sunkne by. Hvor hun har været, kan du se hele kortet.|She walked ahead of you in the Sunken City. Where she has been, you can see the whole map.
Vis hende vandet|Show her the water
Der kommer ingen færge|There is no ferry coming
Nå. Det var det, jeg var bange for.|Oh. That is what I was afraid of.
Du sagde, at der ikke kom nogen færge.|You told her no ferry was coming.
Hun lærte at synge. Hun ventede på dig i Klokkegården.|She learned to sing. She waited for you in the Bell Yard.
Spilledåsen|The Music Box
En spilledåse på bunden af en by. Den spiller stadig, meget langsomt.|A music box at the bottom of a city. It is still playing, very slowly.
Lad den spille|Let it play
Byen lytter til den|The city is listening to it
Oppe over dig bliver der stille i gaderne. De lytter.|Above you the streets fall quiet. They are listening.
Du trak spilledåsen op og lod den stå.|You wound the music box and left it there.
De druknede i byen ser dig først, når du er tæt på. De hører efter noget andet.|The drowned in the city only notice you when you are close. They are listening to something else.
Knus den|Smash it
Der er perler i låget|There are pearls in the lid
Den sagde aldrig den sidste tone. Et sted oppe i byen rejser nogen sig.|It never played the last note. Somewhere up in the city, someone rises.
Du knuste spilledåsen og tog perlerne.|You smashed the music box and took the pearls.
Det var Ysras. Hun havde mere liv, da du nåede op til hende, og hun gav mere fra sig.|It was Ysra's. She had more life when you reached her, and she left more behind.
Ulven i saksen|The Wolf in the Trap
En ung rimulv sidder fast i en saks. Den knurrer, men den kigger på dine hænder.|A young rime wolf is caught in a trap. It growls, but it is watching your hands.
Åbn saksen|Open the trap
Den kan bide|It may bite
Den slikker poten. Så kigger den på dig, længere end en ulv plejer.|It licks its paw. Then it looks at you, longer than a wolf usually does.
Du åbnede saksen.|You opened the trap.
Den fulgte dig ind i Ulvenes hi og hele vejen op i tårnet.|It followed you into the Wolves' Den and all the way up the tower.
Tag skindet|Take the pelt
Det er varme støvler. Langt væk bliver der hylet, længe.|They are warm boots. Far away something howls, for a long time.
Du tog skindet og fik et par gode støvler.|You took the pelt and got a good pair of boots.
Fenrisungen kunne lugte støvlerne. Den havde mere liv og ventede ikke på dig.|The Fenris Cub could smell the boots. It had more life and did not wait for you.
Din egen stemme|Your Own Voice
"Er du der stadig? Svar mig. Jeg er jo bare dig."|"Are you still there? Answer me. I am only you."
Svar den|Answer it
Så kender den dig|Then it knows you
"Tak. Nu ved jeg, hvordan du lyder."|"Thank you. Now I know what you sound like."
Du svarede din egen stemme.|You answered your own voice.
Dit eget billede ventede i Uret i skyerne. Men Lytteren kunne ikke længere tage dine evner fra dig.|Your own image was waiting in the Clock in the Clouds. But the Listener could no longer take your skills from you.
Et evnepoint|A skill point
Linsen drejer lidt på hovedet. Så ser den væk.|The lens tilts its head a little. Then it looks away.
Du lod den spørge.|You let it ask.
Du lærte noget af stilheden. Det gjorde Lytteren også: Den tog dine evner i længere tid.|You learned something from the silence. So did the Listener: it took your skills for longer.
Abbedens sal er stille. Der brænder lys, og der står altid et alter.|The Abbot's hall is quiet. Candles burn there, and there is always an altar.
Morvars skygge går igen i Abbedens sal. Den vil have sin kraft tilbage.|Morvar's shade haunts the Abbot's hall. It wants its power back.
Brok tager halv pris og nynner, når han tror, at ingen hører det.|Brok charges half and hums when he thinks no one can hear.
Brok ved det godt. Han venter på, at du selv siger det.|Brok knows. He is waiting for you to say it yourself.
Klokken ringer over Askeporten hver aften, når solen går ned.|The bell rings over Ashgate every evening when the sun goes down.
Stjernerne står tættere over Askeporten nu, og der falder flere af dem.|The stars stand closer over Ashgate now, and more of them fall.
Havet er roligt. På kysten er en tredjedel af de druknede gået hjem.|The sea is calm. A third of the drowned on the coast have gone home.
De druknede på kysten bøjer hovedet for dig. De slår kun, hvis du slår først.|The drowned on the coast bow their heads to you. They only strike if you strike first.
Hver nat er der nogen langt mod nord, der holder vejret, når I fortæller historier.|Every night someone far to the north holds their breath while you all tell stories.
Natten er kun en nat. Du hører selv, hvor stille den er.|The night is only a night. You can hear for yourself how quiet it is.
Jeg passer på pungene. Ja, jeg kan selv høre det.|I look after the purses. Yes, I can hear it myself.
Signe skriver, at jeg er blevet kedelig. Det er det pæneste, hun har skrevet.|Signe writes that I have become boring. It is the nicest thing she has ever written.
Hvis nogen mangler en ske, så er det ikke mig.|If anyone is missing a spoon, it wasn't me.
Torben havde en bror. Jeg tænker på det hver dag.|Torben had a brother. I think about it every day.
Drik det hurtigt. Det er bedst, hvis man ikke når at smage det.|Drink it fast. It is best if you don't have time to taste it.
Brok siger, at jeg slår skævt. Han siger det hver dag. Han siger det pænt.|Brok says my strokes are crooked. He says it every day. He says it kindly.
Agnes sang for mig dernede. Gennem tremmerne.|Agnes sang to me down there. Through the bars.
Her er koldt om morgenen. Det er vidunderligt.|It is cold here in the mornings. It is wonderful.
Vi vågner stadig for at passe ilden. Så husker vi det.|We still wake up to tend the fire. Then we remember.
Ingen har råbt ad os i dag.|No one has shouted at us today.
Halvdan går med dig|Halvdan walks with you
Du ser træt ud. Jeg går med her igennem. Så er vi lige.|You look tired. I'll walk with you through here. Then we're even.
Du tog min brors pung. Nu tager jeg din.|You took my brother's purse. Now I'll take yours.
Han var ikke engang en god røver. Han var bare min bror.|He wasn't even a good robber. He was just my brother.
Agnes, der blev tilbage|Agnes, Who Was Left Behind
Torben, der blev tilbage|Torben, Who Was Left Behind
Der var kun én nøgle. Jeg har talt det efter mange gange.|There was only one key. I have counted many times.
Hils Agnes. Sig, at det var i orden.|Give Agnes my regards. Tell her it was all right.
Hils Torben. Sig, at det var i orden.|Give Torben my regards. Tell him it was all right.
Vi holder trappen. Gå du ned og sluk den sidste ild.|We'll hold the stairs. You go down and put out the last fire.
Formanden fra ovnen|The Furnace Foreman
En af folkene ved ovnen|One of the furnace folk
Det er dig med jernet. Vi husker dine støvler.|You are the one with the iron. We remember your boots.
Så fik vi fri alligevel.|So we got the day off after all.
Kom, jeg går foran. Pas på trinnet. Der er et trin.|Come, I'll go first. Mind the step. There is a step.
Der kom ingen færge. Så lærte jeg at synge efter den.|No ferry came. So I learned to sing for it.
Er det dig? Så kan jeg vist godt gå nu.|Is that you? Then I think I can go now.
Min fader gav mig den dåse. Den kunne tre melodier.|My father gave me that box. It knew three tunes.
Et sted bag dig knaser det i sneen. Ulven fra saksen er fulgt med.|Somewhere behind you the snow crunches. The wolf from the trap has followed you.
Den har allerede lugtet dine støvler.|It has already smelled your boots.
Dit eget billede|Your Own Image
"Jeg har øvet mig på dig hele natten."|"I have been practising you all night."
"Så er der kun én tilbage. Hvem af os var det?"|"Then only one is left. Which of us was it?"
Morvars skygge|Morvar's Shade
Du har noget, der er mit.|You have something that is mine.
Nogen har fyldt dine flasker|Someone has filled your flasks
Nogen har lagt noget til dig ved ilden|Someone has left something for you by the fire
Du var dernede. Du så ham. Du behøver ikke sige noget.|You were down there. You saw him. You don't have to say anything.
Sådan ser de på dig|How They See You
Den milde|The Gentle
Folk lægger små gaver til dig ved ilden.|People leave small gifts for you by the fire.
Den hårde|The Hard
Fjender med under 35 % liv tager 12 % mere skade. De er bange for dig.|Enemies below 35% life take 12% more damage. They are afraid of you.
Midt imellem|In Between
Ingen ved helt, hvor de har dig.|No one quite knows where they stand with you.
Hård|Hard
Mild|Gentle
Valg ude i verden træffer du ved at stille dig i en af de to cirkler. {0} af {1} er truffet.|You make choices out in the world by standing in one of the two circles. {0} of {1} have been made.
Det, du har valgt|What You Have Chosen
Det er ikke glemt.|It has not been forgotten.
Du har ikke truffet nogen store valg endnu.|You have not made any big choices yet.
+{0} støv|+{0} dust
Spring over|Skip
Næste|Next
Spring slutningen over|Skip the ending
Korte filmscener|Short film scenes
Se slutningen igen|Watch the ending again
Slutningen kan ses igen hjemme i lejren.|You can watch the ending again back at camp.
Han lånte dybet en klokke. Det beholdt hans mund.|He lent the deep a bell. It kept his mouth.
Broks bror. Han lovede sig selv, at det kun var for en tid.|Brok's brother. He promised himself it was only for a while.
Den har kaldt på dig fra den første nat|It has called to you since the first night
Færgen sejler stadig. Den tager bare ingen med hjem.|The ferry still sails. It just takes no one home.
Hun sang, så noget værre ikke skulle høre jer|She sang so something worse would not hear you
Vinteren har fået tænder|Winter has grown teeth
Den løfter hovedet. Sneen holder op med at falde.|It lifts its head. The snow stops falling.
Den har hørt alt, hvad du har sagt ved bålet|It has heard everything you said by the fire
Den bar klokken op ad skrænten og fik aldrig lov at hvile|It carried the bell up the slope and was never allowed to rest
Den er ældre end skoven, den holder fast i|It is older than the forest it holds on to
Alt det, Kharn smed væk|Everything Kharn threw away
De døde på Gravmarken ligger stille nu. Nogen har plantet noget mellem stenene.|The dead on the Grave Fields lie still now. Someone has planted something between the stones.
På Gravmarken er der stadig fodspor om morgenen. De går samme vej som dig.|On the Grave Fields there are still footprints in the morning. They go the same way as you.
Halvdan går vejen igennem hver aften med en lygte, hvis nogen er faret vild.|Halvdan walks the road every evening with a lantern, in case someone is lost.
Huset ved vejen er tomt. Folk siger, at der boede to søskende.|The house by the road is empty. People say a brother and a sister lived there.
Den gamle eg har fået blade. Børnene har talt dem. Der er syv.|The old oak has leaves. The children have counted them. There are seven.
Den døde skov brænder stadig. Man kan se den fra muren om natten.|The Dead Forest is still burning. You can see it from the wall at night.
I Den døde skov er det første græs kommet op. Ingen tør træde på det.|The first grass has come up in the Dead Forest. No one dares step on it.
Ovnene på Slaggemarken er kolde, og der bor svaler i den største.|The furnaces on the Slag Fields are cold, and swallows live in the biggest one.
Ovnene på Slaggemarken brænder endnu. Ingen siger højt, hvem der passer dem.|The furnaces on the Slag Fields still burn. No one says out loud who tends them.
Slaggen er størknet. Man kan gå over den nu, hvis man går hurtigt.|The slag has set. You can walk across it now, if you walk fast.
Havet går ud og kommer igen, som det skal. De druknede er gået hjem.|The sea goes out and comes back, as it should. The drowned have gone home.
Havet gør, hvad du siger. Det spørger hver morgen.|The sea does as you say. It asks every morning.
Nede i gaderne under vandet brænder der én lygte.|Down in the streets under the water, one lantern burns.
Når vinden er rigtig, kan man høre en kvinde synge ude fra molen.|When the wind is right, you can hear a woman singing out by the pier.
På Hvidvidden løber en ung ulv foran sit eget spor. Den ser sig tilbage efter dig.|On the White Waste a young wolf runs ahead of its own tracks. It looks back for you.
På Hvidvidden hyler de, når du går forbi. De kender støvlerne.|On the White Waste they howl when you pass. They know the boots.
Navnet passer på Hvidvidden igen. Sneen var grå, så længe nogen kan huske.|The White Waste fits its name again. The snow was grey for as long as anyone remembers.
De rejser en statue på pladsen. Den ligner dig, og navnet på soklen er dit.|They raise a statue in the square. It looks like you, and the name on the plinth is yours.
Somme tider, når du taler, er der lidt for længe stille bagefter. Som om nogen nikker.|Sometimes, when you speak, it is quiet a little too long afterwards. As if someone nods.
Du taler ikke højt med dig selv mere. Det gør ingen, der har været deroppe.|You no longer talk to yourself out loud. No one does who has been up there.
Agnes dækker op til to hver aften. Torbens plads står tom, og hun taler ikke om nøglen.|Agnes lays the table for two every evening. Torben's place stays empty, and she does not speak of the key.
Torben dækker op til to hver aften. Pladsen over for ham står tom, og han taler ikke om nøglen.|Torben lays the table for two every evening. The place across from him stays empty, and he does not speak of the key.
Brok nynner igen. Det er altid den samme sang, og den er til to.|Brok is humming again. It is always the same song, and it is for two.
Brok spørger ikke. Han hamrer bare lidt hårdere, når du går forbi.|Brok does not ask. He just hammers a little harder when you walk past.
Klokken ringer hver aften. Nu betyder det bare, at der er mad.|The bell rings every evening. Now it only means that supper is ready.
Klokken over porten har ingen knebel mere. Børnene tæller stjerneskud i stedet.|The bell above the gate has no clapper anymore. The children count shooting stars instead.
Du begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret.|You start from the beginning: The bell in the Ashen Abbey has rung every night for a thousand years. Far to the north, someone holds their breath.
Nogen spørger, hvad der skete deroppe. Du lægger en gren på bålet og siger ingenting.|Someone asks what happened up there. You put a branch on the fire and say nothing.
Der er altid en plads til dig ved ilden, og den er altid den varmeste.|There is always a place for you by the fire, and it is always the warmest one.
De rykker lidt til side, når du sætter dig. Så rykker de tilbage igen.|They shift aside a little when you sit down. Then they shift back again.
Der er en plads til dig ved ilden. Den har været der hele tiden.|There is a place for you by the fire. It was there all along.
Niveau {0}, {1} fældet, {2} minutter i dybet|Level {0}, {1} slain, {2} minutes in the deep
Læs historien højt|Read the story aloud
Indtalte stemmer|Recorded voices
Stemmer|Voices
Din helt, fortælleren, folkene i lejren og de store fjender taler engelsk. Teksten på skærmen følger spillets sprog.|Your hero, the narrator, the people in camp and the great enemies speak English. The text on screen follows the game's language.
Telefonens egen stemme læser, mens du spiller.|Your phone's own voice reads while you play.
Sæt dig. Jeg fortæller, mens du slås.|Sit down. I will tell the story while you fight.
Udmattet!|Worn out!
Fortryd|Undo
Gør til app|Make it an app
1. Tryk på Del i Safari. Den kan ligge under de tre prikker.|1. Tap Share in Safari. It may be under the three dots.
2. Vælg Føj til hjemmeskærm, og tryk Tilføj.|2. Choose Add to Home Screen, then tap Add.
3. Åbn DREADKNELL fra det nye ikon.|3. Open DREADKNELL from the new icon.
Åbn browserens menu, og vælg Føj til startskærm eller Installer app. Åbn så DREADKNELL fra det nye ikon.|Open the browser menu and choose Add to Home screen or Install app. Then open DREADKNELL from the new icon.
Ny|New
Ny figur|New figure
Heltene, deres våben, falken, bosserne og de fleste monstre, folk og ting i verden er lavet til spillet med Meshy, og stemmerne er lavet med ElevenLabs.|The heroes, their weapons, the falcon, the bosses and most of the monsters, people and things in the world were made for the game with Meshy, and the voices were made with ElevenLabs.
Fallen Paladin in Corrupted Black Plate Armor|Fallen Paladin in Corrupted Black Plate Armor
Monstre|Monsters
Lyde, musik, overflader, bevægelser, skrifter og kode fra andre står med navn i licenserne.|Sounds, music, surfaces, movements, fonts and code by others are named in the licences.
Læs alle licenser|Read all licences
Licenser|Licences
Licenserne kunne ikke hentes. Prøv igen med net.|The licences could not be loaded. Try again when you are online.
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
Legendarisk|Legendary
Blodsmag|Taste of blood
Rasende|Raging
Ustoppelig|Unstoppable
Dødens høst|Death's harvest
{0} drab|{0} kills
Så det er dig, de hvisker om dernede. Jeg tager dit hoved med hjem.|So you are the one they whisper about down there. I am taking your head home.
Stå stille. Så går det hurtigt.|Stand still. It will be quick.
De andre er bange for dig. Jeg ville se hvorfor.|The others fear you. I wanted to see why.
Du slog {0} ihjel. Vi lå i samme grav.|You killed {0}. We lay in the same grave.
Kan du huske mig? Jeg kan huske dig.|Do you remember me? I remember you.
Det, du skar i mig, er groet skævt sammen. Se selv.|What you cut has grown back crooked. See for yourself.
Jeg har øvet mig, siden vi sås.|I have practised since we met.
Du lå så stille sidst. Læg dig igen.|You lay so still last time. Lie down again.
Jeg har slået dig ihjel én gang. Det er nemmere anden gang.|I have killed you once. It is easier the second time.
Du gik midt i det hele. Det gør man ikke.|You left in the middle of it. That is not done.
Løb du fra mig? Jeg fandt dig igen.|Did you run from me? I found you again.
Jeg er færdig med at løbe. En af os bliver her.|I am done running. One of us stays here.
Ikke i dag. Men nu ved jeg, hvordan du slår.|Not today. But now I know how you strike.
Vi er ikke færdige.|We are not finished.
Godt. Jeg kommer igen, når det er mørkt.|Good. I will be back when it is dark.
Læg dig ned. Sådan.|Lie down. There.
Jeg troede, du var større.|I thought you would be bigger.
Husk mit navn. Det er alt.|Remember my name. That is all.
Så blev det dig. Godt.|So it was you. Good.
{0} er tilbage|{0} is back
Stærkere end sidst|Stronger than last time
Stærkere end nogensinde|Stronger than ever
{0} slap væk|{0} got away
Den har lært dig at kende|It has got to know you
{0} er besejret|{0} is defeated
Den kommer ikke igen|It will not return
Hjemvendt|Returned
Kommet hjem|Home again
Bygger op igen|Rebuilding
Omrejsende købmand|Travelling merchant
Se varerne|See the goods
Varer fra vejen|Goods from the road
Der er du!|There you are!
Godt at se dig.|Good to see you.
Kom og få varmen.|Come and get warm.
Pas på dig selv.|Take care of yourself.
Det er den, der ryddede her!|That is the one who cleared this place!
Vi gik herfra med det, vi kunne bære. Nu bærer vi det hjem igen.|We left with what we could carry. Now we are carrying it home.
I går var her kun knogler. I dag er her suppe.|Yesterday there were only bones here. Today there is soup.
Børnene tør sove igen. Det gør jeg også næsten.|The children dare to sleep again. So do I, almost.
Vi har tændt ild. Kan den ses langt væk? Godt. Så ved de, at vi er her.|We have lit a fire. Can it be seen from afar? Good. Then they know we are here.
Min far er begravet lige derovre. Han blev liggende denne gang.|My father is buried right over there. He stayed down this time.
Man glemmer, hvordan stilhed lyder. Den er god.|You forget what silence sounds like. It is good.
Der kommer stadig nogle af dem om natten. Men de er færre.|Some of them still come at night. But there are fewer.
Jeg så dig slås. Jeg stod bag en sten. Jeg kommer til at fortælle det bedre, end det var.|I saw you fight. I stood behind a rock. I will tell it better than it was.
Vi samler brædder og sten. Det kan blive til et tag inden vinteren.|We are gathering boards and stones. It may be a roof before winter.
Her stinker stadig af ham. Men døren er åben.|It still stinks of him here. But the door is open.
Vi troede, stedet var tabt. Det var det også.|We thought this place was lost. It was, too.
{0} gik forbi i nat. Den spurgte efter dig.|{0} walked past last night. It asked for you.
Her. Det er ikke meget. Det er dit alligevel.|Here. It is not much. It is yours all the same.
{0} af {1} steder er fri|{0} of {1} places are free
Folk er på vej hjem|People are on their way home
Bag dig bliver der tændt en ild. Nogen har holdt øje med dig.|Behind you a fire is lit. Someone has been watching you.
Varer! Ærlige varer!|Goods! Honest goods!
Sandstorm|Sandstorm
Ingen kan se langt. Heller ikke dem|No one can see far. Neither can they
Noget kommer ud af stormen|Something comes out of the storm
Stormen lægger sig|The storm settles
Den har gravet noget frem|It has dug something up
Baghold|Ambush
De lå og ventede på dig|They lay waiting for you
Du brød bagholdet|You broke the ambush
Ikke nu. Du har selskab.|Not now. You have company.
Kom nærmere. Jeg har kun én vare. Det er dig.|Come closer. I have only one item for sale. It is you.
Alt er til salg. Også dig.|Everything is for sale. You too.
Du spurgte ikke, hvad det koster.|You did not ask what it costs.
Den falske købmand|The false merchant
Den falske købmand er faldet|The false merchant has fallen
Varerne var ægte nok|The goods were real enough
Vibration ved store slag|Vibration on heavy hits
Holder pause, mens batterispareren er tændt.|Paused while the battery saver is on.
Vejen til Askeporten|The Road to Ashgate
Følg vejen op til lejren|Follow the road up to the camp
Vejen op|The way up
Bag den gamle port|Behind the old gate
Udsigten|The view
Under lejren|Below the camp
Gå bare. Jeg ved, hvor vejen ender.|Go on. I know where the road ends.
Stemmen ser dig gennem dem.|The Voice sees you through them.
Han så, hvordan Stemmen kom op.|He saw how the Voice came up.
De druknede spærrer vejen, til de får fred.|The drowned block the way until they find peace.
Klangen kan måske holde Stemmen nede.|Its ring may keep the Voice down.
Han gav Stemmen klokkens knebel.|He gave the Voice the clapper of the bell.
Brok kan se, hvem der har smedet den.|Brok can tell who forged it.
De leder folk i ring, så ingen når smedjen.|They lead people in circles, so no one reaches the forge.
Han taler for Stemmen og vogter vejen.|He speaks for the Voice and guards the road.
De viser, hvad Kharn smeder dernede.|They show what Kharn is forging down there.
De spærrer vejen ned til Kharn.|They block the way down to Kharn.
Han smeder en mund til Stemmen.|He is forging a mouth for the Voice.
Du bærer knebelen. Nu vil den tale gennem dig.|You carry the clapper. Now it wants to speak through you.
Få Stemmen til at tie. Du bærer knebelen. Nu vil den tale gennem dig.|Silence the Voice. You carry the clapper. Now it wants to speak through you.
Noget ude i havet svarer Stemmen.|Something out at sea answers the Voice.
Uden lys går folk ud i vandet.|Without light, people walk into the water.
Han holder den druknede by lukket.|He keeps the drowned city shut.
Vandet holder de druknede fast.|The water holds the drowned in place.
Klangen kan få dronningen til at huske.|Its ring may make the queen remember.
Havet stiger, så længe hun kalder.|The sea rises as long as she calls.
Solen stod ikke op i morges.|The sun did not rise this morning.
Lytteren tager kun den, der er alene.|The Listener only takes those who are alone.
Hun åbnede døren for det, der lytter.|She opened the door to that which listens.
Gennem dem hører den alt, hvad I siger.|Through them it hears everything you say.
Uret kan få solen op igen.|The clock can raise the sun again.
Mørket varer, så længe den lytter.|The dark lasts as long as it listens.
Døren giver sig ikke|The door will not budge
Den ser dig gennem de sorte lys. Sluk dem først|It sees you through the black candles. Put them out first
Vejen er spærret|The way is blocked
Den åbner sig, når de sorte lys er slukket|It opens when the black candles are out
Du kom op af sandet. Du er den første i syv nætter.|You came up out of the sand. You are the first in seven nights.
Jeg ringede med klokken, før jeg blev blind. Nu tier den, og noget taler gennem de døde. Vi kalder det Stemmen.|I rang the bell before I went blind. Now it is silent, and something speaks through the dead. We call it the Voice.
Den ser os gennem tre sorte lys ude på Gravmarken. Sluk dem, før den finder herind.|It sees us through three black candles out on the Grave Fields. Put them out before it finds its way in here.
Hvad er der sket?|What has happened?
Du rører ikke mine lys. Du slår bare. Så lærer jeg dig at kende på larmen.|You leave my candles alone. You only strike. Then I will know you by the noise.
Vejene er åbne|The roads are open
Der er huler, fremmede og folk, der har brug for dig|There are caves, strangers and people who need you
Tak. Det var ikke mig, der talte. Den låner os, når vi er døde.|Thank you. That was not me speaking. It borrows us when we are dead.
Den ligger under klostret. Så længe klokken ringede, kunne vi ikke høre den.|It lies beneath the monastery. As long as the bell rang, we could not hear it.
Den leder efter én, der stadig trækker vejret. Den har spurgt os alle om dig.|It is looking for someone who still draws breath. It has asked all of us about you.
En befriet død|A freed soul
Tre lys, sagde hun. Hun har aldrig set dem. Det er mig, der har set hende.|Three candles, she said. She has never seen them. It is I who have seen her.
Den låner de dødes stemmer. Den ligger under klostret, og den leder efter dig.|It borrows the voices of the dead. It lies beneath the monastery, and it is looking for you.
Den tavse klokke|The Silent Bell
Edda ved porten|Edda at the gate
Folk i lejren har brug for hjælp, når de tre lys er slukket.|People in the camp need help once the three candles are out.
Gå ud ad porten til Gravmarken|Go out through the gate to the Grave Fields
i hvert slag|with every hit
så meget kan du tåle|is how much you can take
stopper {0} % af skaden|stops {0}% of the damage
{0} % af vejen til niveau {1}|{0}% of the way to level {1}
{0} % af vejen til næste mesterpoint|{0}% of the way to the next mastery point
Fordel selv|Spend them myself
Helten bliver stærkere af sig selv, hver gang du stiger i niveau.|The hero grows stronger automatically every time you level up.
Alle egenskabspoint er brugt|All attribute points are spent
egenskabspoint|attribute points
egenskabspoint tilbage|attribute point left
Tag alle point tilbage|Take all points back
+3 egenskabspoint|+3 attribute points
evnepoint. Vælg en evne, der lyser|skill point. Pick a glowing skill
evnepoint. Vælg evner, der lyser|skill points. Pick glowing skills
Ingen evnepoint lige nu|No skill points right now
Ingen evnepoint lige nu. Du får ét på niveau {0}|No skill points right now. You get one at level {0}
Forbedr for 1 point|Improve for 1 point
Lær for 1 point|Learn for 1 point
Køb|Buy
Sælg|Sell
Eliksirer|Potions
Eliksir|Potion
Dagens fund|Today's find
Ukendt ting|Unknown item
Solgt. Der kommer et nyt i morgen|Sold. A new one comes tomorrow
Du mangler {0} guld|You need {0} more gold
Tasken er fuld. Sælg noget først|Your bag is full. Sell something first
Køb og tag på for {0} guld|Buy and equip for {0} gold
Kun køb|Just buy
Du ser først, hvad det er, når du har betalt. Det kan være alt fra almindeligt til legendarisk.|You only see what it is after you have paid. It can be anything from common to legendary.
Den er din. Der kommer et nyt fund i morgen.|It is yours. A new find comes tomorrow.
Tryk på en vare for at se den. Grøn pil betyder, at den er bedre end det, du har på.|Tap an item to see it. A green arrow means it is better than what you are wearing.
Dagens fund er en legendarisk ting, som skifter hver dag.|Today's find is a legendary item that changes every day.
Der er nye varer, hver gang du er steget i niveau.|There are new wares every time you have levelled up.
Sælg alt skrammel for {0} guld|Sell all junk for {0} gold
Du har intet skrammel|You have no junk
Én ting.|One item.
{0} ting.|{0} items.
Det, der er bedre end dit eget, bliver aldrig solgt.|Anything better than your own is never sold.
Tasken er tom.|Your bag is empty.
Sælg for {0} guld|Sell for {0} gold
Tryk på en ting for at se den og sælge den alene. Tallet under tingen er prisen.|Tap an item to see it and sell it on its own. The number below it is the price.
Når du sælger udstyr, får du også lidt jernstøv, som Brok bruger i smedjen.|Selling gear also gives you a little iron dust, which Brok uses in the smithy.
Giver {0} % af dit liv og {1} % af din mana med det samme.|Restores {0}% of your life and {1}% of your mana at once.
Dit bælte|Your belt
Bæltet er fyldt.|Your belt is full.
Fyld bæltet for {0} guld|Fill your belt for {0} gold
Køb {0} for {1} guld|Buy {0} for {1} gold
Her gør dit guld dig stærkere. Vælg dit yndlingsudstyr.|Here your gold makes you stronger. Pick your favourite gear.
Akt {0}|Act {0}
Akt {0}: {1}|Act {0}: {1}
Mere at finde|More to find
Der er nu fremmede og hemmeligheder i {0}|There are now strangers and secrets in {0}
De druknede|The Drowned
Den lange nat|The Long Night
Stemmen er tavs. Nu stiger havet, og noget derude leder efter den.|The Voice is silent. Now the sea is rising, and something out there is looking for it.
Havet har lagt sig. Men i morges stod solen ikke op.|The sea has settled. But this morning the sun did not rise.
De døde herude taler alle med den samme stemme.|The dead out here all speak with the same voice.
Munkene ringede med klokken her. Nu er den tavs, og abbeden lukker ingen ind.|The monks rang the bell here. Now it is silent, and the abbot lets no one in.
Noget har lagt æg under det gamle kapel.|Something has laid eggs beneath the old chapel.
Stemmen får folk til at gå i ring herude. Smedjen ligger på den anden side.|The Voice makes people walk in circles out here. The forge lies on the other side.
En konge ligger begravet her. Han ligger bare ikke stille.|A king is buried here. He just does not lie still.
Ingen historie og ingen bund. Gå, så langt du tør.|No story and no bottom. Go as far as you dare.
Her løb smedjen over. Porten ned til Kharn er for enden af vejen.|This is where the forge ran over. The gate down to Kharn is at the end of the road.
Glasset husker alle, der går forbi. Også dig.|The glass remembers everyone who passes. You too.
Brok og Kharns gamle smedje. I bunden smeder Kharn en mund til Stemmen.|Brok and Kharn's old forge. At the bottom, Kharn is forging a mouth for the Voice.
Her ligger Stemmen. Den vil tale gennem den knebel, du bærer.|Here lies the Voice. It wants to speak through the clapper you carry.
Havet stiger hver nat, og de druknede går i land.|The sea rises every night, and the drowned come ashore.
Skibet sank for længe siden. Kaptajnen har ikke opdaget det.|The ship sank long ago. The captain has not noticed.
Byen lå på havets bund. Dronning Ysra har løftet den op for at lede efter Stemmen.|The city lay on the sea floor. Queen Ysra has raised it to search for the Voice.
Her er nat hele døgnet. Det, der lytter, tager dem, der går alene.|Here it is night all day long. The thing that listens takes those who walk alone.
Flokken kommer herfra. Den største er stadig kun en unge.|The pack comes from here. The biggest is still only a cub.
Øverst bor Lytteren. Den hører alt, hvad du siger.|At the top lives the Listener. It hears everything you say.
Her synger fuglene stadig. Ingen har fortalt dem om Stemmen.|The birds still sing here. No one has told them about the Voice.
Under den ældste eg gror der noget, som ikke er et træ.|Under the oldest oak grows something that is not a tree.
Mosen giver aldrig noget tilbage. Men den husker det hele.|The bog never gives anything back. But it remembers it all.
Kroen sank en vinternat. Gæsterne sidder her endnu og venter på maden.|The inn sank one winter night. The guests still sit here, waiting for their supper.
Sandet dækkede en by, et folk og en sol. Solen brænder stadig dernede.|The sand buried a city, a people and a sun. The sun still burns down there.
Trappen går ned, og varmen kommer nedefra.|The stairs go down, and the heat comes from below.
Alle døre er låst indefra. Ingen svarer, når du banker.|Every door is locked from the inside. No one answers when you knock.
Borgmesteren holder stadig møde. Første punkt er dig.|The mayor is still holding his meeting. The first item is you.
Stien er smal, og bjerget lytter. Træd varsomt.|The path is narrow, and the mountain listens. Tread softly.
Hver krystal holder på en tone. Nogen er begyndt at slå dem i stykker.|Every crystal holds a note. Someone has begun to break them.
Det store sand|The Great Sand
Et hav uden vand.|A sea without water.
Det begravede soltempel|The Buried Sun Temple
De svøbtes sal|Hall of the Wrapped
Solens grav|Tomb of the Sun
Sandsvøbt|Sandwrapped
Skarabæ|Scarab
Solpræst|Sun Priest
Sandgolem|Sand Golem
Solkongen Amrek|Amrek the Sun King
Skorpionens hul|The Scorpion's Hole
Den tørre brønd|The Dry Well
Karavanens sidste nat|The Caravan's Last Night
I har glemt mit navn. Solen har ikke.|You have forgotten my name. The sun has not.
Hvem lukker nat ind i min grav?|Who lets night into my tomb?
Amrek lod sig begrave med solen, så ingen andre kunne få den.|Amrek had himself buried with the sun, so no one else could have it.
Strålerne går i lige linjer. Stil dig mellem dem.|The beams run in straight lines. Stand between them.
Karavanen|The Caravan
Min bror førte en karavane ind i sandet med tre vandsække og alt for godt humør. Find det, der er tilbage. Jeg vil helst vide det.|My brother led a caravan into the sand with three waterskins and far too much good cheer. Find what is left. I would rather know.
En vandsæk|A waterskin
Find karavanens vandsække|Find the caravan's waterskins
De var tomme. Så nåede de da at drikke. Tak.|They were empty. So at least they got to drink. Thank you.
Solens guld|Gold of the Sun
En konge dernede gik i graven med solen på hovedet. Det er ikke guld. Det er noget, der er varmere. Jeg vil se, om han kan undvære den.|A king down there went to his grave with the sun on his head. It is not gold. It is something warmer. I want to see if he can spare it.
Gravens vogter|Keeper of the Tomb
Se, den gløder stadig. Den må du have med i essen.|Look, it still glows. You can have that in the forge.
Et kryds på Det store sand|A cross on the Great Sand
Sangskoven|The Singing Wood
Et sted, ingen har nået at slå ihjel.|A place no one has got around to killing.
Løvkryb|Leaf Crawler
Rodskytte|Root Archer
Skovånd|Wood Spirit
Barktrold|Bark Troll
Under den syngende eg|Under the Singing Oak
Grævlingens stue|The Badger's Parlour
Den hule stamme|The Hollow Trunk
Blomsterregn|Blossom Rain
Den ældste rod|The Oldest Root
Rodgangene|The Root Tunnels
Hjertet under egen|The Heart Beneath the Oak
Rodkongen|The Root King
I hugger, og jeg gror. Sådan har det altid været.|You cut, and I grow. It has always been so.
Hvem træder på mine rødder?|Who treads on my roots?
Han var en eg, til nogen begravede en krone under ham.|He was an oak until someone buried a crown beneath him.
Rødderne kommer op dér, hvor du står. Bliv ved med at flytte dig.|The roots come up where you stand. Keep moving.
Tre urter|Three Herbs
Jeg troede, urterne var væk for altid. Men når de gror et sted endnu, vil jeg have dem i min gryde. Tre slags. Du kan kende dem på, at de er grønne.|I thought the herbs were gone for good. But if they still grow somewhere, I want them in my pot. Three kinds. You can tell them by being green.
En sjælden urt|A rare herb
Pluk tre sjældne urter|Pick three rare herbs
De dufter af før. Sæt dig lidt, så får du den første skål.|They smell of before. Sit a while, and you get the first bowl.
Den, der tier|The Silent One
Hele skoven synger, undtagen ét sted. Dér går en trold, og hvor den går, holder fuglene op. Jeg kan ikke lide stilhed længere. Ikke den slags.|The whole wood sings, except in one place. A troll walks there, and where it walks, the birds stop. I no longer like silence. Not that kind.
Den tavse trold|The Silent Troll
Hør. Nu synger de igen. Tak.|Listen. They are singing again. Thank you.
Et kryds på Sangskoven|A cross in the Singing Wood
Tågemosen|The Mistmire
Den giver aldrig noget tilbage.|It never gives anything back.
Mosefolk|Bog Folk
Mudderklo|Mudclaw
Lygtemand|Will-o'-the-wisp
Muddergolem|Mud Golem
Tørvegraverens hul|The Peat Cutter's Hole
Den kolde kælder|The Cold Cellar
Under pilen|Under the Willow
Mosetåge|Bog Mist
Den sunkne kro|The Sunken Inn
Kroen sank en vinternat. Gæsterne sidder her endnu.|The inn sank one winter's night. The guests are still seated.
Skænkestuen|The Taproom
Vinkælderen|The Wine Cellar
Krofatter Muld|Innkeeper Mould
Sidste omgang! Døren er låst!|Last orders! The door is locked!
En gæst! Sæt dig. Vi lukker aldrig.|A guest! Sit down. We never close.
Han skænkede videre, da vandet nåede knæene. Og da det nåede loftet.|He kept pouring when the water reached his knees. And when it reached the ceiling.
Når han råber sidste omgang, kaster han med alt. Hold dig i bevægelse.|When he calls last orders, he throws everything. Keep moving.
Tønderne fra kroen|The Barrels from the Inn
Der lå en kro ude i mosen med det bedste øl i syv sogne. Kroen er sunket. Øl flyder. Find tre tønder, så spørger jeg ikke, hvor de har ligget.|There was an inn out in the mire with the best ale in seven parishes. The inn sank. Ale floats. Find three barrels, and I will not ask where they have been.
En tønde med segl|A sealed barrel
Find tre tønder fra kroen|Find three barrels from the inn
Den smager af mose. Nej. Den smager af før. Skål.|It tastes of bog. No. It tastes of before. Cheers.
Lyset, der lokker|The Light That Lures
Alle, der er gået vild i mosen, fulgte et lys. Det er det samme lys hver gang. Sluk det, så folk kan nøjes med at gå vild af sig selv.|Everyone lost in the mire followed a light. It is the same light every time. Put it out, so people can get lost all by themselves.
Det gamle lygteskær|The Old Lantern Glow
Så er det mørkt derude. Det er bedre end den slags lys.|So it is dark out there. Better that than that kind of light.
Et kryds på Tågemosen|A cross in the Mistmire
Krystaltinderne|The Crystal Peaks
Så højt oppe hører man sig selv.|This high up, you hear yourself.
Klippeulv|Crag Wolf
Krystalkryb|Crystal Crawler
Tonepræst|Tone Priest
Krystalgolem|Crystal Golem
Ørnens sprække|The Eagle's Cleft
Den blå åre|The Blue Vein
Minearbejdernes hvil|The Miners' Rest
Krystalstøv|Crystal Dust
Den syngende grotte|The Singing Cave
Hver krystal holder på en tone.|Every crystal holds a note.
Drypstenshallen|The Dripstone Hall
Den dybe tone|The Deep Note
Stenklangen|The Stone Chime
Hør, hvor smukt I går i stykker.|Hear how beautifully you break.
Én tone til. Den sidste.|One more note. The last.
Stille. Den er næsten ren.|Quiet. It is almost pure.
Han slog krystallerne i stykker for at finde den ene tone, der kunne overdøve Stemmen.|He broke the crystals to find the one note that could drown out the Voice.
Han slår skiftevis tæt på sig og langt fra sig. Lyt efter takten.|He strikes close, then far, in turn. Listen for the beat.
Tre rene toner|Three Pure Notes
Klokkerne i lejren lyder forkert efter alt det her. Der gror krystaller på tinderne, og hver af dem holder på en tone. Hent mig tre, der er rene. Du kan høre det. Alle kan høre det.|The bells in camp sound wrong after all this. Crystals grow on the peaks, and each one holds a note. Bring me three that are pure. You can hear it. Anyone can.
En ren krystal|A pure crystal
Find tre rene krystaller|Find three pure crystals
Hør. Sådan lød morgenen, da jeg var barn.|Listen. That is how morning sounded when I was a child.
Den hårdeste sten|The Hardest Stone
Jeg har slået på alt, der kan slås på. Nu siger de, at der går en golem rundt deroppe af noget, ingen hammer bider på. Jeg vil have et stykke. Et stort.|I have hit everything that can be hit. Now they say a golem walks up there, made of something no hammer bites. I want a piece. A big one.
Den ubrudte|The Unbroken
Hammeren sprang. Endelig noget, der gider kæmpe imod.|The hammer cracked. At last, something that fights back.
Et kryds på Krystaltinderne|A cross in the Crystal Peaks
Ildpladsen|The Hearth
Torvet|The Market
Smedjen|The Smithy
Våben og rustning|Weapons and armour
Teltene|The Tents
Venner og hvile|Friends and rest
Mindelunden|The Memorial Grove
Støtter og sejre|Statues and victories
Øvepladsen|The Training Yard
Prøv dine evner|Try your skills
Et skår af klokken, han døde ved.|A shard of the bell he died beside.
Hammeren er stadig varm.|The hammer is still warm.
Stenen er tavs. Man lytter alligevel.|The stone is silent. You listen anyway.
Den mindste af klokkerne fra dens kæde.|The smallest of the bells from its chain.
Den er skåret over. Den spirer.|It has been cut through. It is sprouting.
Et stykke af kronen. Det drypper ikke mere.|A piece of the crown. It no longer drips.
Lad ham ligge denne gang.|Let him lie this time.
Skibet, som han huskede det.|The ship, as he remembered it.
Havet lukkede sig om den.|The sea closed around it.
En mælketand.|A milk tooth.
Tal frit.|Speak freely.
Solen står op uden ham nu.|The sun rises without him now.
Fuglene synger over ham.|The birds sing above him.
Der er lukket.|We are closed.
Mødet er hævet.|The meeting is adjourned.
Bank på den. Den synger.|Knock on it. It sings.
Bager|Baker
Brødet er fra i går. Jeg er fra i forgårs.|The bread is from yesterday. I'm from the day before.
Tag et. Du ser tynd ud under alt det jern.|Take one. You look thin under all that iron.
Mel, salt og aske. Mest mel.|Flour, salt and ash. Mostly flour.
Øver sig|Practising
Hundrede slag om dagen. Jeg er nået til elleve.|A hundred strikes a day. I've got to eleven.
Dukken fører. Men kun lidt.|The dummy is winning. But only just.
Vil du prøve banen? Jeg skal nok kigge væk.|Want to try the yard? I'll look away.
Leger|Playing
Du kan ikke fange mig!|You can't catch me!
Jeg er Klokkekolossen! Bom! Bom!|I'm the Bell Colossus! Boom! Boom!
Er det et rigtigt sværd?|Is that a real sword?
Tove siger, at jeg må få en bue, når jeg er ti.|Tove says I can have a bow when I'm ten.
Har du set en drage?|Have you seen a dragon?
Hunden sover i min seng.|The dog sleeps in my bed.
Falsk alarm!|False alarm!
Hvem ringer?|Who's ringing?
Er de her? Er de her nu?|Are they here? Are they here now?
Ti stille med den klokke!|Quiet with that bell!
En tom bod|An empty stall
Et tomt lager|An empty store
Et tomt bord|An empty table
Ingen er flyttet ind endnu|No one has moved in yet
Tørrede urter hænger der endnu. Hende, der kendte dem, kom aldrig frem til lejren.|Dried herbs still hang here. The woman who knew them never reached the camp.
Tre kroge til nøgler, og ingen nøgler. En gammel mand skulle have passet på det her.|Three hooks for keys, and no keys. An old man was meant to look after this.
Et halvt kort er ridset i bordet. Resten har kortmageren taget med sig ud i landet.|Half a map is scratched into the table. The mapmaker took the rest out into the land.
En tom sokkel|An empty plinth
Den venter på nogen|It is waiting for someone
Slået af dig|Slain by you
Navnet er ikke hugget endnu.|The name has not been carved yet.
Opslagstavlen|The Notice Board
Se dine opgaver|See your quests
Portklokken|The Gate Bell
Ring med den|Ring it
Ønskebrønden|The Wishing Well
Kast guld i den|Throw gold in
Se ud over Askedalen|Look out over the Ash Valley
En løs sten|A loose stone
Der er hult bag den|It sounds hollow behind it
En glemt kiste|A forgotten chest
Låget står på klem|The lid is ajar
Klø ham bag øret|Scratch him behind the ear
kan lide dig nu|likes you now
logrer|wags his tail
Vaks|Rusty
Lad være|Leave it
Brønden hørte dig|The well heard you
Hvad ønskede du dig? Jeg hørte det ikke helt.|What did you wish for? I didn't quite hear it.
Bag stenen lå en seddel: "Til den, der bliver længere end jeg."|Behind the stone lay a note: "For the one who stays longer than I did."
Den kiste har jeg ledt efter i to år. Behold det, der var i.|I've been looking for that chest for two years. Keep what was in it.
Askeklostret. Der er lys i et enkelt vindue. Nogen er flyttet ind igen.|The Ashen Abbey. There is light in a single window. Someone has moved back in.
Askeklostret. Tårnet er tomt, og alligevel lytter man efter klokken.|The Ashen Abbey. The tower is empty, and still you listen for the bell.
+{0} % held med fund i fem minutter|+{0} % luck with finds for five minutes
Vindeby|Windham
Alle døre er låst indefra.|Every door is locked from the inside.
Bortløben byboer|Stray Townsman
Nattevægter|Night Watchman
Sodkryb|Soot Crawler
Husånd|House Ghost
Klokkesvend|Bell Hand
Bagerens kælder|The Baker's Cellar
Den tomme smedje|The Empty Smithy
Under apoteket|Beneath the Apothecary
Vindeby rådhus|Windham Town Hall
Borgmesteren holder stadig møde.|The mayor is still in session.
Arkivet|The Archive
Mødesalen|The Council Chamber
Borgmester Tavs|Mayor Hush
Punkt to: Den fremmede er vedtaget væk.|Item two: the stranger is hereby voted away.
Eventuelt! Er der nogen, der har noget til eventuelt?|Any other business! Does anyone have any other business?
Mødet er sat. Første punkt er dig.|The meeting is in session. The first item is you.
Han lod byen stemme om, hvorvidt den skulle høre Stemmen. Der var ingen stemmer imod.|He let the town vote on whether to hear the Voice. No one voted against.
Han følger dagsordenen. Når han banker i bordet, skal du ud til siden.|He follows the agenda. When he raps the table, step aside.
Post til Vindeby|Post for Windham
Jeg har båret breve til Vindeby i tyve år. De tre sidste nåede jeg ikke at hente. Kasserne står der sikkert endnu. Nogen skal læse dem, selv om det er for sent.|I carried letters to Windham for twenty years. The last three I never got to collect. The boxes are surely still there. Someone should read them, even if it is too late.
En postkasse|A post box
Tøm tre postkasser|Empty three post boxes
"Kom hjem, når du kan." Alle tre. Så læser jeg dem højt i aften.|"Come home when you can." All three. Then I will read them aloud tonight.
Den sidste vagt|The Last Watch
Vindeby havde en vægter, der råbte timerne. Han råber dem stadig. Men han går i ring, og hver gang han råber, forsvinder der et lys i et vindue. Lad ham få fri.|Windham had a watchman who called the hours. He still calls them. But he walks in circles, and each time he calls, a light goes out in a window. Let him rest.
Vægteren, der aldrig fik fri|The Watchman Who Never Got Off
Klokken er mange, og alt er vel. Sådan sagde han det, da jeg var dreng.|The hour is late, and all is well. That is how he said it when I was a boy.
Et kryds på Vindeby|A cross in Windham
Du er solskoldet. Midt om natten.|You are sunburnt. In the middle of the night.
Så solen er fri igen? Den må gerne vente til i morgen.|So the sun is free again? It may wait until tomorrow.
Der er sand i din rygsæk. Og i min suppe.|There is sand in your pack. And in my soup.
Fuglene kom forbi i morges. De sang noget nyt.|The birds came by this morning. They sang something new.
Du har blade i håret. Lad dem sidde.|You have leaves in your hair. Leave them.
En eg med krone på. Jeg har set dummere konger.|An oak with a crown. I have seen dumber kings.
Du lugter af mose og gammelt øl.|You smell of bog and old ale.
Så er regningen endelig betalt.|So the bill is finally paid.
Lukketid. Det var også på tide.|Closing time. And about time too.
Det var det møde. Endelig.|So much for that meeting. Finally.
Der er lys i et vindue i Vindeby. Et rigtigt et.|There is a light in a window in Windham. A real one.
Ingen stemte imod dig, vel?|No one voted against you, did they?
Det ringer for mine ører. Men det er en god tone.|My ears are ringing. But it is a good note.
Bjerget er holdt op med at lytte. Det synger bare.|The mountain has stopped listening. It just sings.
Han ledte efter én tone. Du gav ham den.|He was looking for one note. You gave it to him.
Test: hop til en verden|Test: jump to a world
Test: alle testknapper|Test: all test buttons
Kan ikke dø|Cannot die
Tilbage til min helt|Back to my hero
Andre steder|Other places
Du spiller med en testhelt på stedets niveau, og den bliver ikke gemt. Din egen helt venter uændret på forsiden.|You play a test hero at the level of the place, and it is not saved. Your own hero waits unchanged on the title screen.
Testhelt|Test hero
Du spiller med en testhelt|You are playing a test hero
Den bliver ikke gemt|It is not saved
Kom væk, når gulvet bliver rødt|Get away when the ground turns red
Nye evner|New skills
Hvert niveau giver et point til en evne|Every level gives you a point for a skill
Ultimativ evne|Ultimate skill
Den fyldes, når du slår. Nu er den klar|It fills up as you strike. It is ready now
Smeden i lejren gør dit udstyr stærkere for guld|The smith in camp makes your gear stronger for gold
Parade|Parry
Tryk lige før et slag, så vakler fjenden|Press just before a blow, and the enemy staggers
Sæt dem i huller i dit udstyr. Her er den første|Set them in the sockets of your gear. Here is the first one
Monsterbogen|The monster book
Den husker alt, du fælder. Se under Opgaver|It remembers everything you slay. Look under Quests
Ylva har fået noget sjældent hjem i lejren|Ylva has something rare in stock in camp
To runer i det rigtige udstyr bliver til et ord. Spørg Brok|Two runes in the right gear become a word. Ask Brok
Skikkelser|Forms
Fæld nok af en slags, så kan du blive til den. Se under Evner|Slay enough of a kind and you can become it. Look under Skills
Broks bog|Brok's book
Han kan flytte kraften fra en legendarisk ting til en anden|He can move the power of a legendary item to another
Brok kan nu lave udstyr til dig fra bunden|Brok can now forge gear for you from scratch
Tove har tre etager til dig, og de er nye hver dag|Tove has three floors for you, and they are new every day
Essen er kold. Sluk et af de sorte lys derude, så tænder jeg den for dig.|The forge is cold. Put out one of the black candles out there, and I will light it for you.
Åbn alt nu|Unlock everything now
Alt er åbent|Everything is unlocked
Ramt af {0}|Hit by {0}
et skud|a shot
noget på gulvet|something on the ground
noget rødt på gulvet|something red on the ground
Du havde stadig 1 eliksir|You still had 1 potion
Du havde stadig {0} eliksirer|You still had {0} potions
Rul væk fra ringen|Roll out of the ring
Brug din evne, når der er mange|Use your skill when there are many
Hør, hvad Edda vil dig|Hear what Edda wants
Din evne slår hårdere end et slag. Den koster mana, det lilla|Your skill hits harder than a strike. It costs mana, the purple
Gå ud af den røde ring. Bagefter er den åben|Leave the red ring. After that it is open
Gå først ud af ringen og så ind til den igen|First leave the ring, then go back in close
Gå helt ind til den, og løb så ud|Go in close, then run out
Ringen vokser. Følg efter den indad|The ring grows. Follow it inwards
Stil dig mellem de røde streger|Stand between the red lines
Gå om bag den, når den løfter armen|Go behind it when it raises its arm
Gå om bag den, når den krummer sig|Go behind it when it coils up
Gå helt ind til den. Inderst rammer den ikke|Go in close. It cannot hit you there
Løb væk fra den, til begge ringe er brugt|Run away from it until both rings are spent
Gå til siden. Løber den ind i en mur, er den åben|Step aside. If it runs into a wall, it is open
Gå til siden to gange. Den kommer igen|Step aside twice. It comes back
Gå til siden, når stregen kommer|Step aside when the line appears
Gå ud af ringen. Dér lander den|Leave the ring. That is where it lands
Kuglerne følger dig. Rul forbi dem|The orbs follow you. Roll past them
Bliv ved med at gå, så rammer det ikke|Keep walking, and it will miss
Bliv ved med at gå, til det holder op|Keep walking until it stops
Stil dig mellem strålerne, og flyt dig så ét skridt|Stand between the beams, then move one step
Stil dig mellem strålerne, og følg dem rundt|Stand between the beams and follow them round
To af dem er billeder. De falder for ét slag|Two of them are images. They fall to a single blow
Løb ind i lyset. Kun dér er du i sikkerhed|Run into the light. Only there are you safe
Løb væk, til den holder op med at snurre|Run away until it stops spinning
Han dukker op bag dig. Gå ud af ringen, og slå så|He appears behind you. Leave the ring, then strike
Død munk|Dead Monk
Hun lander, hvor du står. Gå ud af ringen, og bliv ved med at gå|She lands where you stand. Leave the ring and keep walking
Gå ud af ringen, og bliv væk, til frosten har bredt sig|Leave the ring and stay away until the frost has spread
Gå ud af ringen, og bliv ved med at gå. Rødderne følger efter|Leave the ring and keep walking. The roots follow you
Krusene falder, hvor du står. Bliv ved med at gå|The mugs land where you stand. Keep walking
Nyklækket unge|Hatchling
Halds vagt|Hald's Guard
Stamgæst|Regular
Fæld dem, den kalder på, først|Slay those it calls first
Ild og fælder gør ondt, så længe du står i dem|Fire and traps hurt as long as you stand in them
Gå til siden, når nogen sigter på dig|Step aside when someone aims at you
Rødt på gulvet betyder flyt dig, før ringen er fuld|Red on the ground means move before the ring is full
Lok dem til dig få ad gangen, så de ikke står om dig|Lure them a few at a time so they do not surround you
Et segl i {0} kan brydes nu|A seal in {0} can be broken now
Kisten i {0} kan åbnes nu|The chest in {0} can be opened now
Et segl er brudt|A seal is broken
Forseglet kiste|Sealed chest
Seglet brydes, når du er niveau {0}|The seal breaks when you reach level {0}
Seglet brydes, når {0} er faldet|The seal breaks when {0} has fallen
Du har råd til et bedre våben hos Brok|You can afford a better weapon from Brok
{0} guld til et bedre våben|{0} gold to a better weapon
{0} på næste niveau|{0} at the next level
Ny evne|New skill
{0} % til niveau {1}|{0} % to level {1}
1 drab til en ny skikkelse|1 kill to a new form
{0} drab til en ny skikkelse|{0} kills to a new form
Dit udstyr og dit niveau beholder du.|You keep your gear and your level.
Prøver du igen, starter du lige uden for bossens rum.|If you try again, you start just outside the boss room.
Knoglelejren|The Bone Camp
De døde har slået lejr og venter på nogen|The dead have made camp and are waiting for someone
Hængetræet|The Hanging Tree
Én af dem hænger der ikke mere|One of them no longer hangs there
Klokkerens tårn|The Bell-ringer's Tower
Klokken er væk. Vogteren blev|The bell is gone. Its keeper stayed
Offerstenen|The Offering Stone
Nogen ligger bundet og er stadig i live|Someone lies bound and is still alive
Der er en vej ned under stenene|There is a way down beneath the stones
Du har fundet alle stederne|You have found every place
Lykkehjulet|The Wheel of Fortune
Skæve Sune|Crooked Sune
Skæve Sune i lejren lader dig satse guld. Det er svært at vinde|Crooked Sune in camp lets you bet gold. It is hard to win
Hjulet er ikke smurt endnu. Kom igen, når du har noget at tabe.|The wheel is not greased yet. Come back when you have something to lose.
Én tur til. Det siger de alle sammen.|One more go. That is what they all say.
Hjulet er ærligt. Det er mere, end man kan sige om mig.|The wheel is honest. That is more than can be said for me.
Tomt. Hjulet er ærligt. Det er bare ikke venligt.|Empty. The wheel is honest. It just is not kind.
Næsten. Det hedder også ingenting.|Almost. Another word for nothing.
Tak for guldet. Det er i gode hænder.|Thanks for the gold. It is in good hands.
Ingenting. Jeg har set det ske for bedre folk.|Nothing. I have seen it happen to better people.
Se dér. Det kunne jeg have brugt selv.|Look at that. I could have used that myself.
Et held. Gå nu, mens du er foran.|Lucky. Walk away while you are ahead.
Hjulet kan lide dig. Jeg er mere i tvivl.|The wheel likes you. I am less sure.
Den store. Jeg har ikke set den falde i årevis. Tag den, før jeg fortryder.|The big one. I have not seen it fall in years. Take it before I change my mind.
Hjulet drejer|The wheel is turning
Hvert felt har samme chance. De mørke felter er tomme.|Every field has the same chance. The dark fields are empty.
Stop hjulet|Stop the wheel
Drej for {0} guld|Spin for {0} gold
Den store præmie|The big prize
Du vandt|You won
Du fik indsatsen igen|You got your bet back
Indsats|Bet
Lille|Small
Stor|Large
Ting fra et sæt|Set item
Legendarisk ting|Legendary item
Sjælden ting|Rare item
Magisk ting|Magic item
Ingenting|Nothing
Rune|Rune
Den tabte last|The Lost Cargo
Kuskene løb. Kasserne blev|The drivers ran. The crates stayed
Den stille grav|The Silent Grave
Her er der ingen, der følger efter dig|No one follows you here
Tag til {0}|Travel to {0}
1 opgave er lagt til side, til der er plads|1 quest has been set aside until there is room
{0} opgaver er lagt til side, til der er plads|{0} quests have been set aside until there is room
Tilbage på listen|Back on the list
Opgaven er klaret|Quest complete
vejen til {0}|the way to {0}
{0} flytter ind i lejren|{0} moves into the camp
Et sendebud|A messenger
Hør budskabet|Hear the message
Et lig med en seddel|A corpse with a note
Seddel fra {0}|Note from {0}
Bud fra {0}|Message from {0}
Hjælp mig først! De er her stadig!|Help me first! They are still here!
Jeg finder selv hjem herfra.|I can find my own way home from here.
{0} er varm og tungere, end den ser ud. Hvad gør du med den?|{0} is warm and heavier than it looks. What will you do with it?
Du følger den nu|You are following this now
Følg|Follow
Læg til side|Set aside
Tag frem|Bring back
Byt ind|Swap in
{0} af {1} aktive|{0} of {1} active
Der er fuldt. Historien tæller med som én af de tre. Når en af dem er klaret, dukker den næste op ude i verden.|Your list is full. The story counts as one of the three. When one of them is done, the next one turns up out in the world.
Der er fuldt. Når en af dem er klaret, dukker den næste op ude i verden.|Your list is full. When one of them is done, the next one turns up out in the world.
De husker, hvor langt du er nået. Bytter du en ind, bliver {0} lagt til side.|They remember how far you got. If you swap one in, {0} is set aside.
Lagt til side|Set aside
De husker, hvor langt du er nået.|They remember how far you got.
Du har ingen opgaver lige nu. Folk i lejren har brug for hjælp, når de tre lys er slukket.|You have no quests right now. People in camp will need help once the three candles are out.
Vips|Vips
Sværhed|Difficulty
Lærke|Lærke
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp, og ude i verden dukker der nye op.|You have no quests right now. People in camp with an exclamation mark need help, and new ones turn up out in the world.
Befri {0}|Free {0}
Urtekonen|The Herbalist
Sigrid gik ud efter urter og kom ikke hjem. De døde på Gravmarken har taget hende. Vi kunne bruge hende her i lejren.|Sigrid went out for herbs and never came home. The dead on the Grave Fields have taken her. We could use her here in camp.
Så er der endelig nogen, der kan koge andet end vand.|At last, someone who can boil more than water.
Manden med nøglerne|The Man with the Keys
Gamle Ib har passet på alles kister i fyrre år. Nu sidder han fast i Den døde skov. Hent ham, før han giver nøglerne fra sig.|Old Ib has guarded everyone's chests for forty years. Now he is trapped in the Dead Forest. Fetch him before he gives up the keys.
Han talte nøglerne to gange. De var der alle.|He counted the keys twice. They were all there.
Kortmageren|The Mapmaker
Vigga tegner kort over Slaggemarken. Jeg har ikke fået et i tre uger. Det ligner hende ikke. Find hende.|Vigga draws maps of the Slag Fields. I have not had one in three weeks. That is not like her. Find her.
Hun er allerede i gang med et nyt.|She has already started a new one.
Fire mod én|Four Against One
Kåre skylder mig en jagt. Han gik ind på Vandfaldsbroen og kom ikke ud. Få ham med hjem.|Kåre owes me a hunt. He went in at The Waterfall Bridge and did not come out. Bring him home.
Han siger, at han havde styr på det. Det havde han ikke.|He says he had it under control. He did not.
Stenhuggeren|The Stonecutter
Odd huggede vores helgener. Nu holder de ham i Klagegangen og vil have et andet ansigt. Få ham ud.|Odd carved our saints. Now they hold him in the Wailing Gallery and want a different face. Get him out.
Han ser på stenene igen. Det er et godt tegn.|He is looking at the stones again. That is a good sign.
Liv synger, så man glemmer mørket. Hun sidder på Slaggebroerne og tier, fordi Stemmen beder hende synge. Hent hende hjem.|Liv sings until you forget the dark. She sits on the Slag Bridges and keeps silent, because the Voice asks her to sing. Bring her home.
Hør. Hun synger. Det er længe siden, her lød sådan.|Listen. She is singing. It has been long since it sounded like this here.
Kulsviernes lejr|The Charcoal Burners' Camp
Milerne ryger endnu. Folkene gør ikke|The kilns still smoke. The people do not
Kongeegen|The King Oak
Den døde sidst. Noget bor i den|It died last. Something lives in it
Skovridertårnet|The Forester's Tower
Han så det komme. Det hjalp ikke|He saw it coming. It did not help
Ulvegraven|The Wolf Pit
Nogen faldt i. Nogen råber|Someone fell in. Someone is shouting
Rodgabet|The Root Maw
Rødderne har åbnet en vej ned|The roots have opened a way down
Den væltede brændevogn|The Overturned Wood Cart
Brænde til en vinter, der ikke hørte op|Firewood for a winter that never ended
Svamperingen|The Mushroom Ring
Træd ind. Her er der stille|Step inside. It is quiet here
Minefolkenes lejr|The Miners' Camp
De graver stadig. De har bare glemt hvorfor|They still dig. They have only forgotten why
Den kolde ovn|The Cold Furnace
Ilden gik ud. Fyrbøderen blev stående|The fire went out. The stoker stayed
Skorstenen|The Chimney
Den ses fra hele marken. Det ved de godt|It can be seen from the whole field. They know
Lænkepladsen|The Chain Yard
Én af lænkerne rasler endnu|One of the chains still rattles
Den glemte skakt|The Forgotten Shaft
Stigen er væk. Vejen er der endnu|The ladder is gone. The way is still there
Malmvognen|The Ore Cart
Ingen kom efter den sidste last|No one came for the last load
Smedens hvil|The Smith's Rest
En ambolt og lidt skygge|An anvil and a little shade
Strandrøvernes lejr|The Wreckers' Camp
De tændte falske blus. Nu venter de på dig|They lit false beacons. Now they wait for you
Skibsribbene|The Ship's Ribs
Et skib døde her. Noget andet flyttede ind|A ship died here. Something else moved in
Skibsvraget|The Shipwreck
Lasten nåede aldrig i land. Mandskabet gjorde|The cargo never made it ashore. The crew did
Fyrpasserens tårn|The Lighthouse Keeper's Tower
Lyset gik ud. Vagten gjorde ikke|The light went out. The guard did not
Tidevandspælen|The Tide Stake
Bundet til lavvande. Vandet stiger|Bound at low tide. The water is rising
Smuglerkløften|The Smugglers' Cleft
Tovet hænger der endnu|The rope still hangs there
Den strandede båd|The Stranded Boat
Lasten er tør. Næsten|The cargo is dry. Almost
Muslingehaven|The Mussel Garden
Havet kommer herop for at hvile|The sea comes up here to rest
Pelsjægernes lejr|The Trappers' Camp
Bålet brænder. Ingen fryser mere|The fire burns. No one is cold any more
Frostkongens sæde|The Frost King's Seat
Han satte sig for at hvile. Så kom sneen|He sat down to rest. Then came the snow
Stjernekiggerens tårn|The Stargazer's Tower
Kikkerten peger stadig opad|The spyglass still points upward
Isgrebet|The Grip of Ice
Frosset fast, men ikke færdig|Frozen fast, but not finished
Den blå sprække|The Blue Crevice
Vinden kommer nedefra|The wind comes from below
Den tabte slæde|The Lost Sledge
Hundene løb hjem. Slæden blev|The dogs ran home. The sledge stayed
De varme sten|The Warm Stones
Her smelter sneen. Ingen ved hvorfor|The snow melts here. No one knows why
Til forsiden|To the title screen
Mine helte|My heroes
Indstillinger|Settings
Giv navn|Give a name
Skift navn|Change name
Slet|Delete
Slet helt? Tryk igen|Delete for good? Tap again
Fortryd sletningen|Undo the deletion
Helten er slettet|The hero is deleted
Helten kunne ikke slettes|The hero could not be deleted
Der er plads til otte helte. Slet en for at lave en ny.|There is room for eight heroes. Delete one to make a new one.
Historien er klaret|The story is done
Navn|Name
Skriv navn|Write a name
Heltens navn|The hero's name
Hvad hedder din helt?|What is your hero called?
Foreslå et navn|Suggest a name
Gem navn|Save name
Forrige klasse|Previous class
Næste klasse|Next class
Der er du jo, {0}.|There you are, {0}.
Godt at se dig, {0}.|Good to see you, {0}.
{0}! Kom og varm dig.|{0}! Come and warm yourself.
Pas på dig selv, {0}.|Take care of yourself, {0}.
Se, det er {0}.|Look, it is {0}.
Vi talte lige om dig, {0}.|We were just talking about you, {0}.
{0}. Vis mig klingen.|{0}. Show me the blade.
{0}! Min bedste kunde. Sig det ikke til de andre.|{0}! My best customer. Do not tell the others.
Jeg kendte dine skridt, {0}.|I knew your footsteps, {0}.
Jeg bad for dig, {0}.|I prayed for you, {0}.
Du går for højt, {0}.|You walk too loudly, {0}.
Dér går {0}, der gik hele vejen ned.|There goes {0}, who went all the way down.
Min datter leger, at hun er {0}.|My daughter pretends to be {0}.
Et bål i ruinerne|A fire in the ruins
Lejren rejser sig|The camp rises
Muren står igen, og Øvepladsen er åben|The wall stands again, and the Training Yard is open
Lejren bliver en landsby|The camp becomes a village
Broen til Den gamle by er repareret|The bridge to the Old Town is repaired
Landsbyen får en port|The village gets a gate
Vejen til Den øvre by er åben|The way to the Upper Town is open
Landsbyen bliver til en by|The village becomes a town
Nye huse bag muren, og lys i alle vinduer|New houses behind the wall, and light in every window
Askeporten står igen|Ashgate stands again
Byen er hel. Statuen på pladsen ligner nogen|The town is whole. The statue in the square looks like someone
Broen er faldet i dybet. Når Abbed Morvar er væk, tør vi hente tømmer til en ny.|The bridge fell into the deep. Once Abbot Morvar is gone, we dare fetch timber for a new one.
Derovre ligger Mindelunden. Vi bygger broen, når der er en sejr at mindes.|Over there lies the Memorial Grove. We will build the bridge when there is a victory to remember.
Den gamle by. Halvdelen af broen ligger i dybet. Så længe Kharn lever, går ingen derover.|The Old Town. Half the bridge lies in the deep. As long as Kharn lives, nobody crosses.
Låst indefra. Edda siger, at den åbner sig, når Stemmen tier.|Locked from the inside. Edda says it opens when the Voice falls silent.
Den gamle by|The Old Town
Folk fra landene|People from the lands
Den øvre by|The Upper Town
Hvor man kan se langt|Where you can see far
Broen er væk|The bridge is gone
Lukket endnu|Still closed
Kroen|The Inn
Tårnet|The Tower
Færdig|Finished
Trin {0} af 3|Step {0} of 3
{0}, trin {1} af 3|{0}, step {1} of 3
{0} trin {1}: {2} guld og {3} jernstøv|{0} step {1}: {2} gold and {3} iron dust
{0} trin {1}: {2} guld|{0} step {1}: {2} gold
{0}: færdig|{0}: finished
{0}: når Stemmen er faldet|{0}: once the Voice has fallen
{0}: når Abbed Morvar er faldet|{0}: once Abbot Morvar has fallen
Byg for {0} guld og {1} jernstøv|Build for {0} gold and {1} iron dust
Byg for {0} guld|Build for {0} gold
Alt hos Brok koster 10 % mindre.|Everything at Brok's costs 10% less.
Alt hos Brok koster 20 % mindre, og nyt udstyr fra ham er +1 fra starten.|Everything at Brok's costs 20% less, and new gear from him starts at +1.
Alt hos Brok koster 30 % mindre, nyt udstyr er +2, og han kan forstærke én gang mere.|Everything at Brok's costs 30% less, new gear starts at +2, and he can strengthen one more time.
Ylva har to varer mere.|Ylva has two more wares.
Ylva har fire varer mere, og én af dem hører altid til et sæt.|Ylva has four more wares, and one of them always belongs to a set.
Alt hos Ylva koster 15 % mindre.|Everything at Ylva's costs 15% less.
Du går mæt ud ad porten: 6 % mere liv i 10 minutter.|You leave the gate well fed: 6% more life for 10 minutes.
Du går mæt ud ad porten: 9 % mere liv i 15 minutter.|You leave the gate well fed: 9% more life for 15 minutes.
Du går mæt ud ad porten: 12 % mere liv i 20 minutter.|You leave the gate well fed: 12% more life for 20 minutes.
Når du går ud, står den nærmeste kiste på dit kort.|When you go out, the nearest chest is on your map.
Når du går ud, står de to nærmeste kister på dit kort.|When you go out, the two nearest chests are on your map.
Når du går ud, står de tre nærmeste kister på dit kort.|When you go out, the three nearest chests are on your map.
Bygmester|Builder
Bygmesteren|The builder
Grethe, bygmester|Grethe, builder
Grethe i lejren kan bygge smedjen, torvet og kroen større for guld|Grethe in camp can build the smithy, the market and the inn bigger for gold
Kom igen, når du har prøvet lidt mere. Så taler vi om tømmer.|Come back when you have seen a bit more. Then we will talk timber.
Jeg har ikke mere at bygge. Det har jeg aldrig sagt før.|I have nothing left to build. I have never said that before.
Du bestemmer, hvad der kommer først. Jeg bestemmer, om det er i vater.|You decide what comes first. I decide if it is level.
Den er færdig. Klap den på muren, når du går forbi.|It is finished. Pat the wall when you walk by.
Mere kan jeg ikke bygge, så længe Stemmen hvisker i stenene.|I cannot build more while the Voice whispers in the stones.
Ikke før Abbed Morvar er væk. Jeg bygger ikke noget, han kan brænde af.|Not until Abbot Morvar is gone. I will not build something he can burn down.
Den mur holder. Den næste holder længere.|That wall holds. The next one will hold longer.
Giv mig tømmer, så giver jeg dig et tag.|Give me timber, and I will give you a roof.
Rør ikke ved snoren. Den er lige.|Do not touch the string. It is straight.
Graver fra Gravmarken|Digger from the Grave Fields
Klokkekolossen gik hen over min have i elleve år. Her. Den lå i dens fodspor.|The Bell Colossus walked across my garden for eleven years. Here. This lay in its footprint.
Jeg har gravet for alle andre. Nu graver jeg en kælder.|I have dug for everyone else. Now I am digging a cellar.
Der er stille i Gravmarken. Rigtig stille.|It is quiet in the Grave Fields. Truly quiet.
God jord, det her. Lidt aske, men god.|Good soil, this. A little ash, but good.
Skovkone fra Den døde skov|Woodswoman from the Dead Forest
Skoven slap os, da roden døde. Den lagde den her i min hånd.|The forest let us go when the root died. It laid this in my hand.
Jeg har plantet noget bag støtterne. Sig det ikke til Odd.|I have planted something behind the statues. Do not tell Odd.
Træerne derude har fået blade. Tre, sidst jeg talte.|The trees out there have leaves. Three, last I counted.
Lyt. Fugle.|Listen. Birds.
Kulsvier fra Slaggemarken|Charcoal burner from the Slag Fields
Slaggekongen er kold nu. Vi skrabede ham af. Det er godt jern.|The Slag King is cold now. We scraped him off. It is good iron.
Broks kul er for vådt. Jeg har sagt det til ham.|Brok's coal is too wet. I told him so.
Mine hænder bliver aldrig rene. Det er fint nok.|My hands never get clean. That is fine.
Røgen herfra er hvid. Det er god røg.|The smoke from here is white. That is good smoke.
Krydderihandler fra Det store sand|Spice trader from the Great Sand
Amrek tog told af hvert et frø. Her er din del af det, han ikke fik.|Amrek taxed every single seed. Here is your share of what he never got.
Smag. Nej, kun lidt. Nu skal du have vand.|Taste. No, just a little. Now you need water.
I skal have noget i den gryde. Alt andet end det, Gerda kommer i.|You need something in that pot. Anything but what Gerda puts in.
Her er koldt. Men her er ingen konger.|It is cold here. But there are no kings.
Fuglefanger fra Sangskoven|Bird catcher from the Singing Wood
Rodkongen havde stjålet sangen. De bar det her med hjem i næbbet.|The Root King had stolen the song. They carried this home in their beaks.
Jeg fanger dem ikke mere. Jeg fodrer dem.|I do not catch them anymore. I feed them.
Den lille grå dér. Den synger falsk, men den synger.|That little grey one. It sings off key, but it sings.
Vips har lovet at lade rederne være.|Vips has promised to leave the nests alone.
Ølbrygger fra Tågemosen|Brewer from the Mistmire
Muld blandede mosevand i øllet. I tyve år. Drik det her i stedet.|Muld mixed bog water in the ale. For twenty years. Drink this instead.
Det skal stå en uge. Kom igen om en uge.|It has to stand for a week. Come back in a week.
Ingen frøer i den her. Det lover jeg.|No frogs in this one. I promise.
En kro uden mand bag disken er bare et rum.|An inn with nobody behind the counter is just a room.
Fisker fra Den druknede kyst|Fisher from the Drowned Coast
Rorik sejlede hen over mit net hver nat. Han smed det her over bord.|Rorik sailed across my net every night. He threw this overboard.
Der er ikke meget at fiske her. Men man vænner sig til det.|There is not much to fish here. But you get used to it.
Jeg binder net. Børnene bruger dem som gynge.|I tie nets. The children use them as swings.
Vinden er i vest. Det er den altid.|The wind is in the west. It always is.
Skriver fra Vindeby|Scribe from Windham
Borgmesterens regnskab gik ikke op. Det her er dit. Skriv under her. Nej, vent, det behøver du ikke.|The mayor's books did not balance. This is yours. Sign here. No, wait, you do not have to.
Jeg skriver alles navne ned. Så glemmer vi ingen igen.|I write down everyone's names. Then we forget nobody again.
Vindeby har holdt sit første møde uden Tavs. Det varede ti minutter.|Windham has held its first meeting without Tavs. It lasted ten minutes.
Du står på side ét, to og fire.|You are on pages one, two and four.
Dykker fra Den sunkne by|Diver from the Sunken City
Da Ysra faldt, kunne vi se bunden. Den her lå foran tronen.|When Ysra fell, we could see the bottom. This lay before the throne.
Jeg holder stadig vejret, når jeg sover.|I still hold my breath when I sleep.
Der er gader dernede. Jeg kunne vise dig vej.|There are streets down there. I could show you the way.
Tørre sko. Jeg havde glemt, hvordan det føles.|Dry shoes. I had forgotten how that feels.
Stensliber fra Krystaltinderne|Gem cutter from the Crystal Peaks
Stenklangen sprang i tusind stykker. Jeg har slebet det største.|The Stone Chime burst into a thousand pieces. I have cut the largest.
Slå let på den. Hører du? Et a.|Tap it lightly. Do you hear? An A.
En god sten vil gerne ses. En dårlig vil gerne sælges.|A good stone wants to be seen. A bad one wants to be sold.
Luften er tyk hernede. Som suppe.|The air is thick down here. Like soup.
Slædefører fra Hvidvidden|Sled driver from the White Waste
Fenrisungen tog mine hunde. Du tog den. Så er du også min flok.|The Fenris cub took my dogs. You took it. So you are my pack too.
Vaks er en god hund. For varm, men god.|Rusty is a good dog. Too warm, but good.
Kalder I det her kulde?|You call this cold?
Jeg har hængt slæden op. Det er første gang.|I have hung up the sled. That is a first.
Stjernekigger fra Stjernetårnet|Stargazer from the Star Tower
Lytteren samlede på alt, der var værd at høre om. Det her er værd at eje.|The Listener collected everything worth hearing about. This is worth owning.
Der er en ny stjerne over porten. Jeg har ikke givet den navn endnu.|There is a new star above the gate. I have not named it yet.
Man kan tænke højt heroppe nu.|You can think out loud up here now.
Kikkerten er din, når du vil. Tør linsen af bagefter.|The telescope is yours whenever you like. Wipe the lens afterwards.
Hvor har du fundet den? Nej, sig det ikke.|Where did you find that? No, do not tell me.
Den dér ting lyser. Er det meningen, at den lyser?|That thing is glowing. Is it supposed to glow?
Min mor fortalte om sådan en. Jeg troede, hun løj.|My mother told me about one of those. I thought she lied.
Hører du? Hammerslag. Det er en god lyd.|Do you hear? Hammering. That is a good sound.
Det ligner næsten en by. Næsten.|It almost looks like a town. Almost.
Grethe har smilet. Én gang. Jeg så det.|Grethe smiled. Once. I saw it.
Du kom ud af en revne. Folk plejer kun at gå ind i dem.|You came out of a rift. People usually only go into them.
Der er noget lilla på din støvle. Rør det ikke.|There is something purple on your boot. Do not touch it.
I går var her et bål. Se nu.|Yesterday there was a fire here. Look now.
Jeg har fået en dør. Jeg har lukket den tolv gange i dag.|I have a door now. I have closed it twelve times today.
Flere kommer hver dag. De spørger alle efter dig.|More come every day. They all ask for you.
Solen stod op i sandet i dag. Helt af sig selv.|The sun rose over the sand today. All by itself.
Amrek? Ham med solen? Du er altså ikke bange for noget.|Amrek? The one with the sun? You really are not afraid of anything.
Der synges i skoven igen. Falsk, men højt.|There is singing in the forest again. Off key, but loud.
En konge af rødder. Hvad er det næste, en dronning af sten?|A king of roots. What is next, a queen of stone?
Så er der lukket på Den sunkne kro. Det var på tide.|So the Sunken Inn is closed. About time.
Du drak vel ikke noget dernede?|You did not drink anything down there, did you?
Vindeby har åbnet skodderne. Alle på én gang.|Windham has opened its shutters. All at once.
En borgmester? Ja, ja. Nogen skulle jo gøre det.|A mayor? Well, well. Somebody had to do it.
Vi kunne høre tinderne synge helt herned i nat.|We could hear the peaks sing all the way down here last night.
Du har krystal i skægget. Eller i håret. Overalt.|You have crystal in your beard. Or your hair. Everywhere.
Det gamle alter|The old altar
En velsignelse venter|A blessing awaits
Stenen er kold|The stone is cold
Stenen er kold. Den varmes op igen, mens du er ude.|The stone is cold. It warms up again while you are out.
Navnene er slidt væk, men stenen er varm. Du kan bede om én ting.|The names are worn away, but the stone is warm. You may ask for one thing.
Rigdom|Riches
Styrke: 8 % mere skade i 15 minutter|Strength: 8% more damage for 15 minutes
Liv: 8 % mere liv i 15 minutter|Life: 8% more life for 15 minutes
Rigdom: 15 % mere guld og fund i 15 minutter|Riches: 15% more gold and finds for 15 minutes
8 % mere skade i 15 minutter|8% more damage for 15 minutes
8 % mere liv i 15 minutter|8% more life for 15 minutes
15 % mere guld og fund i 15 minutter|15% more gold and finds for 15 minutes
Stjernekikkerten|The telescope
Se efter noget sjældent|Look for something rare
Skyerne er i vejen|Clouds are in the way
Skyerne er i vejen. Prøv igen, når du har været ude.|Clouds are in the way. Try again after you have been out.
Et kryds, ridset i en klippe langt ude. Du tegner det af.|A cross, carved in a rock far out. You copy it down.
Du har allerede nok at lede efter.|You already have enough to look for.
Vogterens kiste|The keeper's chest
Den har ventet på dig|It has been waiting for you
I låget er der ridset et tal for hver vinter. Der er plads til én til.|A number for every winter is carved in the lid. There is room for one more.
Statuen|The statue
Læg hånden på den|Lay your hand on it
5 % mere skade|5% more damage
5 % hurtigere løb|5% faster running
5 % mindre skade taget|5% less damage taken
I 2 minutter, fra du går ud af lejren|For 2 minutes, from when you leave camp
Styrke fra statuen|Strength from the statue
5 % mere skade i 2 minutter|5% more damage for 2 minutes
5 % hurtigere løb i 2 minutter|5% faster running for 2 minutes
5 % mindre skade taget i 2 minutter|5% less damage taken for 2 minutes
Læs på soklen|Read the plinth
Ansigtet er slidt væk. Nogen har gjort soklen ren, som om de venter på et nyt navn.|The face is worn away. Someone has cleaned the plinth, as if waiting for a new name.
I soklen er der hugget nye ord: Gik ned. Kom op igen.|New words are carved in the plinth: Went down. Came back up.
Den rejsende|The traveller
Dér er du. Jeg har ventet på dig.|There you are. I have been waiting for you.
Et øjeblik. Det er dig, jeg skal tale med.|One moment. You are the one I need to talk to.
Omrejsende|Travelling trader
Rasmus, omrejsende|Rasmus, travelling trader
En omrejsende har noget sjældent med til dig|A travelling trader has brought you something rare
Jeg har kun én ting, og den er god. I morgen er jeg et andet sted.|I have only one thing, and it is good. Tomorrow I am somewhere else.
Se den i tasken|See it in your bag
Nej tak, gå bare|No thanks, off you go
Lad mig tænke|Let me think
Bud|Messenger
Et bud har noget til dig|A messenger has something for you
Jeg fandt det her på en, der ikke skulle bruge det mere. Der er et kryds på.|I found this on someone who no longer needed it. There is a cross on it.
Har brug for hjælp|Needs help
En fremmed har brug for hjælp|A stranger needs help
De tog alt på vejen herhen. Min datter er syg, og jeg har intet at betale med.|They took everything on the way here. My daughter is ill, and I have nothing to pay with.
Giv ham {0} guld|Give him {0} gold
Giv ham to eliksirer|Give him two potions
Jeg kan ikke hjælpe|I cannot help
Du har ikke to eliksirer|You do not have two potions
Tak. Jeg glemmer det ikke. Næste gang du kommer hjem, ligger der noget til dig.|Thank you. I will not forget it. Next time you come home, something will be waiting for you.
En pakke til dig|A parcel for you
Der ligger en pakke ved bålet|There is a parcel by the fire
På sedlen står der: "Fra os alle sammen."|The note says: "From all of us."
Et hul i jorden|A hole in the ground
Vaks har gravet noget op|Rusty has dug something up
Der er tandmærker på. Vaks ser meget stolt ud.|There are tooth marks on it. Rusty looks very proud.
Brændet er tørt|The firewood is dry
Broks esse er rødglødende|Brok's forge is red hot
Essen har aldrig været varmere. Næste forstærkning får du for ingenting. Skynd dig.|The forge has never been hotter. Your next strengthening is free. Hurry.
En gave fra Ejnar|A gift from Ejnar
Ejnar har betalt sin gæld|Ejnar has paid his debt
På låget står der: "Hun er rask. Tak."|The lid says: "She is well. Thank you."
Nyt i lejren|New in camp
{0} nye folk i lejren|{0} new people in camp
De har alle noget med til dig|They all have something for you
Bæltet er fyldt|Your belt is full
Vagten i tårnet|The tower guard
Har set {0} kister. De står på dit kort|Has spotted {0} chests. They are on your map
Har set en kiste. Den står på dit kort|Has spotted a chest. It is on your map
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
Du fandt {0}|You found {0}
Krybskytternes lejr|The Poachers' Camp
De skød efter sangen|They aimed at the song
Den tavse eg|The Silent Oak
Ingen fugle her. Lyt selv|No birds here. Listen for yourself
Fuglefængerens tårn|The Fowler's Tower
Burene står åbne. Næsten alle|The cages stand open. Almost all
Tornekredsen|The Ring of Thorns
Den voksede, mens nogen sov i den|It grew while someone slept in it
Grævlingegraven|The Badger Sett
Nogen har gravet videre|Someone kept digging
Honningkærren|The Honey Cart
Bierne har spist det meste|The bees have eaten most of it
Blomsterengen|The Flower Meadow
Sæt dig. Skoven synger for dig|Sit down. The forest sings for you
Tørvegravernes lejr|The Peat Cutters' Camp
De gravede for dybt og blev venlige med det, der kom op|They dug too deep and made friends with what came up
Den gamle pil|The Old Willow
Den græd ikke, før de hængte ham|It did not weep until they hanged him
Det skæve vagttårn|The Crooked Watchtower
Det synker en tomme om året|It sinks an inch a year
Offerstenene|The Offering Stones
Mosen skal have noget. Den fik nogen|The bog must have something. It got someone
Mosekonens dør|The Bog Witch's Door
Den stod på klem|It stood ajar
Den tabte pram|The Lost Barge
Færgemanden stod af. For tidligt|The ferryman got off. Too early
Den tørre ø|The Dry Isle
Her kan man stå. Det er sjældent|You can stand here. That is rare
Ørkenrøvernes lejr|The Desert Raiders' Camp
De har vand. De deler ikke|They have water. They do not share
Brødrenes grave|The Brothers' Tombs
De ligger side om side og taler ikke sammen|They lie side by side and do not speak
Karavanernes fyr|The Caravan Beacon
Det viste vej. Så kom sandet|It showed the way. Then came the sand
Solens ring|The Ring of the Sun
Bundet i middagssolen. Den går aldrig ned her|Bound in the midday sun. It never sets here
Den plyndrede grav|The Plundered Tomb
Tyvene gik ned. Ingen kom op med noget|The thieves went down. No one came up with anything
Den begravede vogn|The Buried Wagon
Kamelerne nåede hjem|The camels made it home
Den hemmelige oase|The Secret Oasis
Drik. Sig det ikke til nogen|Drink. Tell no one
Plyndrernes lejr|The Looters' Camp
De tog det hele. Så kunne de ikke komme ud|They took it all. Then they could not get out
Skafottet|The Scaffold
Bødlen var den eneste, der mødte op|The hangman was the only one who showed up
Brandtårnet|The Fire Tower
Klokken ringede. Ingen løb|The bell rang. No one ran
Gabestokken|The Pillory
Dømt for at lukke op|Condemned for opening the door
Brønden uden bund|The Bottomless Well
De smed ikke kun spande derned|They threw down more than buckets
Flyttelæsset|The Loaded Wagon
Pakket i hast. Aldrig kørt|Packed in haste. Never driven
Rosenhaven|The Rose Garden
Nogen vander den stadig|Someone still waters it
Krystalminernes lejr|The Crystal Mine Camp
De synger, mens de hugger. Falsk|They sing while they dig. Off key
Ørnens rede|The Eagle's Nest
Den, der bor her, kom aldrig ned igen|The one who lives here never came down again
Ekkotårnet|The Echo Tower
Råb, og det svarer før dig|Shout, and it answers before you
Klangringen|The Ring of Tones
Hver krystal holder på en stemme. Én lever|Each crystal holds a voice. One is alive
Revnen, der nynner|The Humming Crack
Tonen kommer nedefra|The tone comes from below
Bjergbærernes last|The Mountain Porters' Load
De satte den fra sig for at se på udsigten|They set it down to look at the view
Herfra kan man se alt det, man har gået|From here you can see all the way you have walked
Genvej til lejren|Shortcut to camp
En genvej er åben|A shortcut has opened
Den går hjem til lejren, og du kan gå tilbage igen|It leads home to camp, and you can come back again
Vejen deler sig|The road divides
Den døde skov er vejen i historien. Sangskoven er en stille omvej|The Dead Forest is the way of the story. The Singing Wood is a quiet detour
Prøvesten: {0}|Trial Stone: {0}
En prøvesten er vågnet: {0}|A trial stone has awoken: {0}
Prøven er bestået: {0}|Trial passed: {0}
Prøvestenen sover igen|The trial stone sleeps again
Den venter på dig|It is waiting for you
Sværmen|The Swarm
Rækken|The Line
Kredsen|The Circle
Horden|The Horde
Udfordreren|The Challenger
Parret|The Pair
Mange, svage og tæt sammen|Many, weak and close together
De står på linje|They stand in a line
Skytter hele vejen rundt|Archers all around
Din store evne er ladet|Your ultimate is charged
Én, der er værd at prøve kræfter med|One worth testing yourself against
To stærke på én gang|Two strong ones at once
Prøvet og bestået|Tried and Proven
Bestå {0} styrkeprøver|Pass {0} trials of strength
Tilbage fra de døde|Back from the Dead
Saml {0} dødsmærker|Collect {0} death marks
Saml et dødsmærke|Collect a death mark
Dødsporten|The Death Gate
Dødsport: {0}|Death Gate: {0}
Dødsporte|Death Gates
Dødsport, trin {0}: kræver niveau {1}|Death Gate, tier {0}: requires level {1}
Dødsmærker: {0} af {1}|Death marks: {0} of {1}
{0}: trin {1}, kræver niveau {2}|{0}: tier {1}, requires level {2}
Porten kræver niveau {0}|The gate requires level {0}
Gå ind igen, hvis du tør alligevel|Enter again if you dare anyway
Du har fundet en dødsport|You have found a Death Gate
Den kræver niveau {0}. Den er kun for den, der har lyst|It requires level {0}. It is only for those who want it
Du har fået et dødsmærke|You have earned a death mark
+{0} % skade og +{1} % liv for altid. {2} af {3}|+{0}% damage and +{1}% life forever. {2} of {3}
Porten er åben til trin {0}|The gate is open to tier {0}
Fæld herren, eller gå op igen|Slay the master, or go back up
Du er stærk nok til dødsporten i {0}|You are strong enough for the Death Gate in {0}
Den første krypt|The First Crypt
Rodens underside|The Underside of the Root
Køkkenet under kroen|The Kitchen Beneath the Inn
Galgehulen|The Gallows Cave
Den sorte sols kammer|Chamber of the Black Sun
Den nederste esse|The Lowest Forge
Under tidevandet|Beneath the Tide
Den tolvte time|The Twelfth Hour
Isens hjerte|Heart of the Ice
Den knuste tone|The Shattered Note
Abbed Ulrik den Glemte|Abbot Ulrik the Forgotten
Rodfader|Root Father
Kokken Slam|Slam the Cook
Den Hængte|The Hanged One
Den Sorte Sol|The Black Sun
Hammerfader Dorn|Hammerfather Dorn
Den Druknede Søster|The Drowned Sister
Natvægter Tolv|Night Watchman Twelve
Isjomfruen|The Ice Maiden
Den Knuste Tone|The Shattered Note
Morvar fik klokken efter mig. Jeg fik aldrig lov at dø.|Morvar got the bell after me. I was never allowed to die.
Ring igen. Ring, til de kommer op.|Ring again. Ring until they rise.
Klostrets første abbed. Hans navn blev hugget ud af alle bøger.|The first abbot of the monastery. His name was cut out of every book.
Når klokken slår, er midten farlig først og kanten bagefter.|When the bell tolls, the middle is dangerous first and the edge after.
Ulrik? Det navn har jeg kun set som et hul i en bog.|Ulrik? I have only seen that name as a hole in a book.
Alt, hvad du går på, er mig.|Everything you walk on is me.
Jeg har drukket kongers blod. Dit er tyndt.|I have drunk the blood of kings. Yours is thin.
Rodkongen var kun et skud på ham.|The Root King was only a shoot of him.
Bliv ikke stående, hvor jorden slår revner.|Do not stay where the ground cracks.
Skoven sover tungt i dag. Var det dig?|The forest sleeps deeply today. Was that you?
Gryden mangler noget. Den mangler altid noget.|The pot is missing something. It is always missing something.
Rør rundt! Rør rundt!|Stir it! Stir it!
Han lavede mad til kroen. Så slap maden op, men ikke gæsterne.|He cooked for the inn. Then the food ran out, but not the guests.
Han kan ikke dreje, når han løber. Træd til siden.|He cannot turn while he runs. Step aside.
Jeg har spist på den kro. Sig ikke mere.|I have eaten at that inn. Say no more.
De tog ned rebet. De tog ikke mig ned.|They took down the rope. They did not take me down.
Du er ikke den første, der kom for sent.|You are not the first to come too late.
Dømt for noget, en anden gjorde. Den anden er død nu.|Condemned for what another did. The other is dead now.
Han lander, hvor du står. Rul, når ringen kommer.|He lands where you stand. Roll when the ring appears.
Rebet hænger stille nu. Tak.|The rope hangs still now. Thank you.
Amrek tog lyset med sig. Jeg er resten.|Amrek took the light with him. I am what was left.
Se ikke op. Der er ikke noget deroppe mere.|Do not look up. There is nothing up there anymore.
Solens bagside har også en konge.|The far side of the sun has a king too.
Strålerne drejer. Gå med dem rundt.|The rays turn. Walk around with them.
Der var en skygge på solen i går. Den er væk.|There was a shadow on the sun yesterday. It is gone.
Kharn var min lærling. Han var den blide.|Kharn was my apprentice. He was the gentle one.
Koldt jern knækker. Lad os se, hvad du er.|Cold iron breaks. Let us see what you are.
Den første smed under klostret. Hans ild gik ud, og han smedede videre.|The first smith beneath the monastery. His fire went out, and he kept forging.
Lok ham ind i en mur, når han løber. Så er han åben.|Lure him into a wall when he runs. Then he is open.
Dorn lærte min farfars farfar at slå. Og du slog ham.|Dorn taught my great-great-grandfather to strike. And you struck him down.
Min søster fik kronen. Jeg fik havet på hovedet.|My sister got the crown. I got the sea on my head.
Træk vejret. Bare én gang. Så er det overstået.|Take a breath. Just one. Then it is over.
Ysra havde en søster. Det står der ingen steder.|Ysra had a sister. It is written nowhere.
Kuglerne følger dig, men de er langsomme. Løb i en bue.|The orbs follow you, but they are slow. Run in an arc.
Så Ysra havde en søster. Stakkels begge to.|So Ysra had a sister. Poor things, both of them.
Klokken er tolv. Den har været tolv længe.|It is twelve o'clock. It has been twelve for a long time.
Alle skal være inde nu. Alle.|Everyone must be indoors now. Everyone.
Han gik runden hver nat. Så blev det ikke morgen.|He walked his round every night. Then morning never came.
Tæl slagene. Der er altid en pause efter det sidste.|Count the strokes. There is always a pause after the last.
Klokken slog ét i nat. For første gang i mange år.|The clock struck one last night. For the first time in many years.
Stå stille. Så gør det ikke ondt.|Stand still. Then it will not hurt.
Du er varm endnu. Det går over.|You are still warm. It will pass.
Hun frøs ihjel, mens hun ventede på nogen. Hun venter endnu.|She froze to death waiting for someone. She is still waiting.
Når alt bliver mørkt, så find en af de lyse pletter.|When everything goes dark, find one of the bright spots.
Det er mildere i dag. Mærker I det?|It is milder today. Do you feel it?
Bjerget sang engang. Jeg er der, hvor det holdt op.|The mountain sang once. I am where it stopped.
En tone til. Den, der flækker alt.|One more note. The one that splits everything.
Et stykke af bjerget, som slog sig løs, da sangen stoppede.|A piece of the mountain that broke loose when the song stopped.
Bølgerne kommer indefra og ud. Gå ind, når den første er slået.|The waves come from the inside out. Step in once the first has struck.
Bjerget nynnede i morges. Jeg svarede.|The mountain hummed this morning. I answered.
Dit hjem|Your home
Seng, skab og våben|Bed, wardrobe and weapons
En hytte med plads til fire våben på væggen. En nat i sengen giver 10 % mere erfaring i 15 minutter.|A cabin with room for four weapons on the wall. A night in the bed gives 10% more experience for 15 minutes.
Et rigtigt hus med plads til seks våben. En nat i sengen giver 15 % mere erfaring i 15 minutter.|A proper house with room for six weapons. A night in the bed gives 15% more experience for 15 minutes.
Din egen gård med plads til otte våben. En nat i sengen giver 20 % mere erfaring i 20 minutter.|Your own farmstead with room for eight weapons. A night in the bed gives 20% more experience for 20 minutes.
Våbenvæggen|The weapon wall
Våbenvæggen, {0} af {1}|The weapon wall, {0} of {1}
{0} af {1} våben|{0} of {1} weapons
Hvert våben på væggen giver 1 % mere skade.|Every weapon on the wall gives 1% more damage.
Hæng op: {0}|Hang up: {0}
Tag et våben ned|Take a weapon down
Lad det hænge|Leave it hanging
Det kommer op i tasken.|It goes into your bag.
{0} % mere skade fra væggen|{0}% more damage from the wall
Væggen er tom. Et sjældent våben, du ikke bruger mere, kan hænge her og gøre dig stærkere.|The wall is empty. A rare weapon you no longer use can hang here and make you stronger.
Din seng|Your bed
Dit telt|Your tent
Læg dig lidt|Lie down for a bit
Du er udhvilet|You are well rested
Udhvilet|Well rested
{0} % mere erfaring i {1} minutter|{0}% more experience for {1} minutes
Du er ikke træt endnu. Sengen står her, når du kommer hjem igen.|You are not tired yet. The bed will be here when you come home again.
Klædeskabet|The wardrobe
Skift udseende|Change your look
Den sidste, der faldt for dig|The last one to fall to you
Den sidste, der faldt for dig.|The last one to fall to you.
Så dybt har du været.|This is how deep you have been.
Der er stadig plads øverst.|There is still room at the top.
Revne {0}|Rift {0}
Så dybt har du været|This is how deep you have been
Der er stadig plads øverst|There is still room at the top
Der er fest i lejren|There is a feast in camp
Sæt dig til bords. Den er for dig|Take a seat. It is for you
Det er markedsdag|It is market day
Fremmede boder ved bålet, og Ylva sælger billigere|Strange stalls by the fire, and Ylva sells for less
Vagten har set fakler ude på vejen|The guard has seen torches on the road
Ring med portklokken, når du er klar til at tage imod dem|Ring the gate bell when you are ready to meet them
Solveig|Solveig
Trine|Trine
Holger|Holger
Synger ved bålet|Sings by the fire
Bytter tre for én|Trades three for one
Smag, det er gratis|Have a taste, it is free
Sæt dig. Den næste er god.|Sit down. The next one is good.
Strengene er kolde. Giv mig et øjeblik.|The strings are cold. Give me a moment.
Tre for én. Bedre bliver det ikke.|Three for one. It does not get better.
Vis mig, hvad du ikke vil have.|Show me what you do not want.
Smag først. Spørg bagefter.|Taste first. Ask later.
Det er pølse. Jeg siger ikke af hvad.|It is sausage. I will not say of what.
Den gik ned, da alle gik hjem. {0} så op og slog blikket ned.|One went down when all went home. {0} looked up and looked away.
{0} var stor, og natten var lang. Nu er der kun denne sang.|{0} was great and the night was long. All that is left is this one song.
Syv mand sagde: det kan ikke ske. {0} sagde det samme, og faldt ned.|Seven men said it can not be done. {0} said the same, and now is gone.
Hæld op for den, der gik derud. {0} blev derude. Her er lys og brød.|Pour one for the one who went. {0} stayed out there. Here is light and bread.
Der gik en helt ud ad porten i dag. Vi synger resten, når turen er slut.|A hero walked out of the gate today. We will sing the rest when the journey is done.
Visen bliver i hovedet|The song stays in your head
10 % mere guld og mere liv, der kommer igen, i 10 minutter|10% more gold and faster healing for 10 minutes
Kom med tre ting af samme slags sjældenhed. Så får du én, der er bedre.|Bring me three things of the same rarity. Then you get one that is better.
Trine bytter|Trine trades
Tre af dine for én af mine. Jeg tager dem, du har mindst brug for.|Three of yours for one of mine. I take the ones you need the least.
Byt: {0}|Trade: {0}
Ikke i dag|Not today
Du har fået. Lad være med at se på mig på den måde.|You have had yours. Stop looking at me like that.
Det smager af røg og peber|It tastes of smoke and pepper
15 % mere guld og fund i 15 minutter, og bæltet er fyldt|15% more gold and finds for 15 minutes, and your belt is full
Der er mere, hvis du kan. Det kan ingen.|There is more, if you can. Nobody can.
Mæt og glad|Full and happy
10 % mere skade og liv i 20 minutter, og {0} guld fra dem alle sammen|10% more damage and life for 20 minutes, and {0} gold from all of them
Festbordet|The feast table
Sæt dig til bords|Take a seat
Slå alarm|Raise the alarm
De er ved porten!|They are at the gate!
Ind i teltene! Nu!|Into the tents! Now!
Hold dem ude ved porten!|Hold them at the gate!
Jeg vidste det. Jeg sagde det.|I knew it. I told you.
Lejren bliver angrebet|The camp is under attack
Hold porten|Hold the gate
Den sidste flok|The last pack
Der kommer flere|More are coming
Deres fører er med|Their leader is with them
Porten holdt|The gate held
Lejren har lagt en tak til dig ved porten|The camp has left you a thank you by the gate
De andre løb til|The others came running
Resten blev jaget væk. Du er på benene igen|The rest were driven off. You are back on your feet
Du stod der bare. Midt i porten.|You just stood there. Right in the gate.
Jeg gemte mig bag gryden. Fortæl det ikke til nogen.|I hid behind the pot. Do not tell anyone.
Hvis de kommer igen, så ring. Så gemmer jeg mig igen.|If they come again, ring the bell. Then I will hide again.
De, der bliver siddende|Those That Stay In
Vejen tilbage|The Way Back
Kåben, ingen så|The Cloak No One Saw
Vædderens pande|The Ram's Brow
Muren, der husker|The Wall That Remembers
Ilden, der ikke sover|The Fire That Never Sleeps
Gnisten i isen|The Spark in the Ice
Det brudte lys|The Broken Light
Stjernerytterens støvler|Boots of the Star Rider
Lænkede skridt|Shackled Steps
Krogen fra graven|The Hook from the Grave
Hornet, de døde hører|The Horn the Dead Hear
Den summende streng|The Humming String
Den, der venter|The One Who Waits
Byttets navn|The Name of the Prey
Dolkene bliver siddende i fjenderne. Rammer du med noget andet, bliver de alle revet ud på én gang.|The daggers stay in your enemies. Hit with anything else, and they are all torn out at once.
Du kan springe tilbage til det sted, du kom fra, hvis du bruger evnen igen inden for tre sekunder.|You can leap back to where you came from if you use the skill again within three seconds.
Novaen skjuler dig i to et halvt sekund. Dit første slag bryder skyggen og rammer tre gange så hårdt. Bosser ser dig stadig.|The nova hides you for two and a half seconds. Your first hit breaks the shadow and strikes three times as hard. Bosses still see you.
Muren gemmer hvert slag, den tager. Når du sænker skjoldet, slår den dem alle tilbage i ét brag.|The wall stores every hit it takes. When you lower your shield, it strikes them all back in one blast.
Du skubber fjenderne foran dig og kaster dem til sidst. Står der en mur, bliver de knust mod den.|You push enemies ahead of you and throw them at the end. If there is a wall, they are crushed against it.
Ilden går ikke ud, så længe du bliver ved med at slå, og den vokser for hvert slag.|The fire does not go out as long as you keep hitting, and it grows with every hit.
Rammer ildkuglen en kold eller frossen fjende, springer isen og river alle omkring den.|If the fireball hits a chilled or frozen enemy, the ice shatters and tears everyone around it.
Du rider selv på meteoren. Intet kan ramme dig, før du lander sammen med den.|You ride the meteor yourself. Nothing can hit you until you land with it.
Hvert skud, der flyver gennem isen, deler sig i tre.|Every shot that flies through the ice splits into three.
Rammer du en fjende, springer alle dine faldne hen til den og slår med det samme.|When you hit an enemy, all your fallen leap to it and strike at once.
Spyddet har modhager og river alle, det rammer, ind til dig.|The spear is barbed and drags everyone it hits towards you.
Forbandede fjender er lænket sammen. Rammer du én, mærker de andre det halve.|Cursed enemies are chained together. Hit one, and the others feel half of it.
Der løber et lyn mellem dine fælder, også lige efter at de er klappet. Det brænder alle, der går igennem.|Lightning runs between your traps, even for a moment after they snap. It burns everyone who walks through it.
Står du stille, får viften en pil mere for hvert halve sekund, op til fem.|When you stand still, the fan gains one arrow every half second, up to five.
Jagten udpeger ét bytte, som falken bliver ved med at slå ned på. Fælder du det, begynder jagten forfra.|The hunt marks one prey that the falcon keeps diving at. Bring it down, and the hunt starts over with a new one.
{0} dolke|{0} daggers
Fra skyggen|From the shadow
{0} slag tilbage|{0} hits returned
Slaget tilbage|Hit returned
Byttet|The prey
Den faldende klokke|The Falling Bell
Gå væk fra klokken, og løb så helt ind til den. Dér når klangen dig ikke|Step away from the bell, then run right up to it. The toll cannot reach you there
Den glødende kæde|The Glowing Chain
Kæden lukker sig om dig. Løb ud gennem hullet|The chain is closing around you. Run out through the gap
Koret|The Choir
Gulvet rammes ét stykke ad gangen. Gå hen, hvor det lige har slået ned|The floor is struck one part at a time. Go where it has just struck
Under loftet|Under the Ceiling
Løb fra skyggen på gulvet. Når den står stille, falder hun|Run from the shadow on the floor. When it stops, she drops
Den flyvende krone|The Flying Crown
Kronen kommer tilbage. Bliv væk fra hele buen|The crown comes back. Stay clear of the whole curve
Tre snit i mørket|Three Cuts in the Dark
Gå til siden for hver streg. Der kommer tre|Step aside for each line. There are three
Bredsiden|The Broadside
Kuglerne kommer fra den ene side til den anden. Gå hen, hvor de lige har ramt|The cannonballs sweep from one side to the other. Go where they have just hit
Havets hvirvel|The Whirl of the Sea
Stil dig mellem de to arme af vand|Stand between the two arms of water
Jagten|The Hunt
Den løber rundt om dig. Gå til siden, når stregen kommer|It circles you. Step aside when the line appears
Den lytter|It Listens
Stå helt stille, til den er færdig med at lytte|Stand completely still until it is done listening
Solhjulet|The Sun Wheel
Gå med strålerne rundt. Det er lettest tæt på ham|Walk around with the beams. It is easiest close to him
De jagende rødder|The Hunting Roots
Løb fra rødderne. Lok dem ind i ham selv, så er han åben|Run from the roots. Lure them into him, and he is open
Sidste omgang|Last Orders
Stil dig mellem tønderne|Stand between the barrels
Den klingende sten|The Ringing Stone
Halvdelen af gulvet slår først. Gå så derhen, hvor det lige har slået|Half of the floor strikes first. Then go where it has just struck
Afstemningen|The Vote
Den ene halvdel slår først. Gå så over på den|One half strikes first. Then cross over to it
De tretten slag|The Thirteen Tolls
Slagene går rundt som et ur. Gå ud af midten før det sidste|The tolls go around like a clock. Leave the middle before the last one
Flettede rødder|Woven Roots
Stil dig i et hul mellem rødderne, og flyt dig så ét skridt|Stand in a gap between the roots, then move one step
Slaggefloden|The Slag River
Find den tørre stribe. Den flytter sig én gang|Find the dry strip. It moves once
De to klokker|The Two Bells
Løb ind til klokken, hver gang en er faldet|Run up to the bell each time one has fallen
Den drejende kæde|The Turning Chain
Hullet i kæden drejer. Følg det, og løb ud|The gap in the chain is turning. Follow it and run out
Fem reb|Five Ropes
Gå til siden for hver streg. Der kommer fem|Step aside for each line. There are five
De fire strømme|The Four Currents
Stil dig mellem to af armene|Stand between two of the arms
Vinterstille|Winter Silence
Stå helt stille, begge gange hun lytter|Stand completely still, both times she listens
Den sorte krans|The Black Wreath
Gå med strålerne rundt. Halvvejs vender de|Walk around with the beams. Halfway they turn back
Hele skovens rødder|The Roots of the Whole Forest
Hele kælderen|The Whole Cellar
Stil dig mellem tønderne. Der kommer to rækker|Stand between the barrels. There are two rows
Den knuste skala|The Broken Scale
Skift plads tre gange. Gå altid derhen, hvor det lige har slået|Change places three times. Always go where it has just struck
Midnatsrunden|The Midnight Round
Skift side, hver gang der er slået. Der kommer fire slag|Switch sides after every strike. There are four
Stå stille!|Stand still!
Den hørte dig ikke|It did not hear you
For|For
Imod|Against
Den hvide dame|The White Lady
Hun går den samme vej hver nat. Hun har glemt hvorhen.|She walks the same road every night. She has forgotten where it leads.
Kulkongen|The Charcoal King
Han brændte skoven én gang. Den har ikke glemt det.|He burned the forest once. It has not forgotten.
Gnistmoderen|Mother of Sparks
Hver gnist herude er et af hendes børn.|Every spark out here is one of her children.
Månesangeren|The Moonsinger
Hun synger kun, når månen hører efter.|She only sings when the moon is listening.
Den blinde stjerneseer|The Blind Stargazer
Han så for længe på den forkerte stjerne.|He looked too long at the wrong star.
Sangmoderen|Mother of Songs
Alle viser i skoven begyndte med hende.|Every song in the forest began with her.
Mosebruden|The Bog Bride
Brylluppet blev udsat. Hun venter stadig.|The wedding was postponed. She is still waiting.
Den gyldne skarabæ|The Golden Scarab
Den rullede solen op hver morgen. Så tabte den den.|It rolled the sun up every morning. Then it dropped it.
Lygtetænderen|The Lamplighter
Han tændte hver lygte i byen. Ingen slukkede ham.|He lit every lamp in the town. No one put him out.
Tusindklang|Thousandchime
Slå på den, og hele bjerget svarer.|Strike it, and the whole mountain answers.
Set ved {0}, kun om natten|Seen near {0}, only at night
Et glemt lys brænder igen|A forgotten light burns again
{0} af 3 i {1}|{0} of 3 in {1}
De tre lys i {0} brænder|The three lights of {0} are burning
Alle glemte lys brænder|Every forgotten light is burning
Ingen har set det i hundrede år|No one has seen that in a hundred years
Et lille lys|A small light
Det vil have dig med|It wants you to follow
Kisten flyttede sig|The chest moved
Nu er kisten træt|The chest is tired now
Den bliver stående|It is staying put
Blodstenen|The Bloodstone
Den tager af dit liv og giver igen. Gå, når du har fået nok|It takes your life and gives back. Leave when you have had enough
Du har ikke liv nok at give af|You do not have enough life to give
Blodstenen er stille igen|The Bloodstone is quiet again
Du gav den alt, den ville have|You gave it all it wanted
Den sovende|The Sleeper
Den sovendes skat|The Sleeper's hoard
Den vågnede aldrig|It never woke
Flere fund og mere guld et stykke tid|More finds and more gold for a while
For hver bunke sover den lettere|With every pile it sleeps more lightly
Den vågnede|It woke up
Zzz|Zzz
Du bærer ilden|You are carrying the fire
Nå hen til det kolde fyrfad, før den går ud|Reach the cold brazier before it goes out
Ilden nåede frem|The fire made it
{0} et stykke tid|{0} for a while
Ilden gik ud|The fire went out
Du kan hente den igen|You can fetch it again
Friske spor|Fresh tracks
Noget sjældent er gået den vej|Something rare went that way
De glemte lys|The Forgotten Lights
Tre i hvert land. Når de alle brænder, får du landets gave|Three in every land. When all are burning, you receive the land's gift
{0}: {1} af 3|{0}: {1} of 3
Et koldt fyrfad står frit, langt fra vejen|A cold brazier stands in the open, far from the road
Noget lyser svagt under en bunke krukker|Something glows faintly beneath a pile of jars
Et lille lys i luften vil vise vej|A small light in the air will show the way
+3 % liv for altid|+3% life forever
+1,5 liv i sekundet for altid|+1.5 life per second forever
+3 % skade for altid|+3% damage forever
+3 % fart for altid|+3% speed forever
+3 % kortere ventetid for altid|+3% shorter cooldowns forever
+1 mana i sekundet for altid|+1 mana per second forever
+2 % undvigelse for altid|+2% dodge forever
+15 % guld for altid|+15% gold forever
+10 % flere fund for altid|+10% more finds forever
+2 % kritisk chance for altid|+2% critical chance forever
{0} nye opgaver i lejren|{0} new quests in camp
1 ny opgave i lejren|1 new quest in camp
{0} venter på dig|{0} is waiting for you
I gang|In progress
Kan afsluttes|Ready to finish
Portalen åbner sig ikke|The portal will not open
Portalen slipper dig ikke ind|The portal will not let you in
Portal til lejren|Portal to camp
Ikke midt i en kamp mod en boss|Not in the middle of a boss fight
Ikke midt i en kamp mod en leder|Not in the middle of a fight with a leader
Ikke så tæt på en boss|Not this close to a boss
Klar igen om {0}|Ready again in {0}
Portalen falder sammen|The portal collapses
Portalen står allerede åben|The portal is already open
Se den|See it
Se dem|See them
Se, hvad han kan gøre|See what he can do
Tag den|Take it
Slå på den her|Strike this one
Gratis|Free
Du kan tage én af dem.|You can take one of them.
Tryk på en ting for at se den.|Tap an item to see it.
Sådan ser du ud med den|How you look with it
Du har valgt et andet udseende under Karakter. Det skjuler den her, til du vælger det fra.|You have chosen another look under Character. It hides this one until you turn it off.
Ikke midt i en prøve|Not in the middle of a trial
Ikke, mens ritualet er i gang|Not while the ritual is going on
Ikke, mens der er fjender på dig|Not while enemies are on you
Portal hjem|Portal home
Gå hjem og sælg, og kom tilbage til samme sted|Go home to sell, and come back to the same spot
Lås|Lock
Lås op|Unlock
Låst op|Unlocked
Låst. Den kan ikke sælges eller smadres|Locked. It cannot be sold or scrapped
Du har låst den ting. Lås den op i tasken, hvis Brok skal bruge den.|You have locked this item. Unlock it in your bag if Brok is to use it.
Det, der er bedre end dit eget, bliver aldrig solgt. Det gør det, du har låst, heller ikke.|Anything better than your own is never sold. Neither is anything you have locked.
Største slag {0}|Biggest hit {0}
+{0} % mod dit forrige udstyr|+{0}% against your previous gear
−{0} % mod dit forrige udstyr|−{0}% against your previous gear
Det samme som dit forrige udstyr|The same as your previous gear
Øv dig, og se din skade|Practise and see your damage
Én sjælden handel|One rare deal
Sylfest har én sjælden ting med|Sylfest has brought one rare item
Pas på den. Jeg gjorde det ikke.|Take care of it. I did not.
Sylfest|Sylfest
{0}. Halv pris, fordi den er tung at bære.|{0}. Half price, because it is heavy to carry.
Ikke lige nu|Not right now
Jeg har kun én ting med. Til gengæld er den god.|I only brought one thing. But it is a good one.
Jeg rejser i morgen. Det gør jeg altid.|I leave tomorrow. I always do.
Træk et kort|Draw a card
Runa lægger kort ved bålet|Runa is laying cards by the fire
Det var det kort, jeg også ville have taget.|That is the card I would have taken too.
Tre kort med bagsiden op. Nej, vent. Du må gerne se dem.|Three cards, face down. No, wait. You may look at them.
{0}: {1} i 20 minutter|{0}: {1} for 20 minutes
{0} i 20 minutter|{0} for 20 minutes
8 % mere skade|8% more damage
10 % mere liv|10% more life
15 % mere guld og fund|15% more gold and finds
Sværdet|The Sword
Træet|The Tree
Månen|The Moon
Kortene ligger klar. De har ventet på dig.|The cards are ready. They have been waiting for you.
Træk et kort. Det bider ikke. Ikke det første.|Draw a card. It does not bite. Not the first one.
Et gratis slag med hammeren|One free blow of the hammer
Eskil forstærker én ting gratis|Eskil will strengthen one item for free
Den holdt. Den holdt! Sig det til Brok.|It held. It held! Tell Brok.
Eskil|Eskil
Vælg én ting, du har på. Jeg slår ét slag, og det er gratis.|Pick one thing you are wearing. I strike one blow, and it is free.
{0} til +{1}|{0} to +{1}
Den er blevet stærkere|It has grown stronger
Jeg er i lære. Sig det ikke til Brok, hvis det går galt.|I am an apprentice. Do not tell Brok if it goes wrong.
Første gang er gratis. Det siger mester, man skal sige.|The first time is free. The master says one should say that.
Den stod her i morges|It was here this morning
Der står en fremmed kiste i lejren|There is a strange chest in the camp
En drivvåd kiste|A dripping wet chest
Ingen ved, hvem der har stillet den. I låget står der dit navn, stavet forkert.|Nobody knows who put it there. Your name is inside the lid, spelled wrong.
Vælg en ædelsten|Choose a gem
Hjørdis har ædelsten med fra bjerget|Hjørdis has brought gems from the mountain
Godt. Så kan jeg gå oprejst igen.|Good. Now I can walk upright again.
Hjørdis|Hjørdis
Tag én. Så er der to tilbage, og det er lige, hvad jeg kan bære.|Take one. That leaves two, which is just what I can carry.
Tre sten i lommen, og jeg kan kun bære to.|Three stones in my pocket, and I can only carry two.
Bjerget gav mig dem. Jeg gav det min hammer.|The mountain gave them to me. I gave it my hammer.
Et kort med et kryds|A map with a cross
Ask har fundet et skattekort|Ask has found a treasure map
Grav dybt. Dybere end det.|Dig deep. Deeper than that.
Ask|Ask
Kortet er ægte. Krydset er i hvert fald.|The map is real. The cross is, at any rate.
Tag kortet|Take the map
Jeg fandt et kryds. Jeg har for ondt i knæet til resten.|I found a cross. My knee hurts too much for the rest.
Kort er lette. Det er spaden, der er tung.|Maps are light. It is the spade that is heavy.
Du har jo lommerne fulde af kort. Så tag min pung i stedet, den er lettere.|Your pockets are full of maps already. Take my purse instead, it is lighter.
Tag guldet|Take the gold
Vælg en rune|Choose a rune
Vidar har tre runer med|Vidar has brought three runes
Den valgte dig. Jeg holdt bare posen.|It chose you. I only held the bag.
Vidar|Vidar
Tag én, og sæt den, hvor den passer. Brok ved, hvilke der hører sammen.|Take one and set it where it fits. Brok knows which ones belong together.
Tre tegn. Kun ét af dem er dit.|Three signs. Only one of them is yours.
Rør ikke, før du har valgt.|Do not touch until you have chosen.
Alt dit er bedre, end jeg kan lave det. Tag jernstøvet i stedet.|All of yours is better than I can make it. Take the iron dust instead.
Tag jernstøvet|Take the iron dust
I lejren i dag|In camp today
Dagens gæst|Today's guest
Pungen er fuld|Your purse is full
Kort|Map
Verdenskort|World map
Find mig|Find me
Udgang|Exit
Dit mærke|Your marker
Tryk på kortet for at sætte dit mærke|Tap the map to set your marker
Tryk på mærket for at fjerne det|Tap the marker to remove it
Der har du ikke været endnu|You have not been there yet
Dertil er der ingen vej|There is no way there
Brug en vejsten for at rejse|Use a waystone to travel
{0} af {1} steder fundet|{0} of {1} places found
Dit bytte fra sidst er samlet op|Your loot from last time is picked up
{0} ting|{0} items
Telefonen er fuld|The phone is full
Din helt kan ikke gemmes. Slet noget på telefonen, og åbn spillet igen|Your hero cannot be saved. Delete something on the phone, and open the game again
Se den i brug|See it in action
Uden valg|No choice
Afspil klippet|Play the clip
Luk klippet|Close the clip
Uden|Without
Med|With
Rang 5|Rank 5
Uden evnen|Without it
Med evnen|With it
Skade i klippet|Damage in the clip
Skade taget|Damage taken
Liv tilbage|Life left
Gange brugt|Times used
Mana at bruge|Mana to spend
Liv og mana fra drab|Life and mana from kills
Brandskade|Burn damage
Største combobonus|Highest combo bonus
Løbefart|Running speed
Skade, du tager|Damage you take
Ventetid|Cooldown
Mest liv|Most life
Skade tilbage|Damage returned
Liv i sekundet|Life per second
Mana i sekundet|Mana per second
Mest mana|Most mana
Liv og mana pr. drab|Life and mana per kill
Skade fra dem, der hjælper dig|Damage from your helpers
Skade mod det, der brænder|Damage to burning foes
Skade mod kolde fjender|Damage to cold foes
Sporet i skoven|The Trail in the Forest
Vaks lå ikke ved bålet i morges. Der er kun spor efter ham, ud ad porten og mod Den døde skov. Han har aldrig før forladt mig om natten. Find ham.|Rusty was not by the fire this morning. There are only his tracks, out through the gate and toward the Dead Forest. He has never left me at night before. Find him.
Han valgte dig. Det gør han kun én gang.|He chose you. He only does that once.
Følg sporene efter Vaks|Follow Rusty's tracks
Gå hen til Vaks|Go to Rusty
Hold dem væk fra Vaks|Keep them away from Rusty
Tag halsbåndet|Take the collar
Halsbåndet|The collar
Potespor. Han har løbet, og han er ikke stoppet.|Paw prints. He was running, and he did not stop.
Der ligger en kriger mellem rødderne. Vaks ligger hos ham og rejser sig ikke.|A warrior lies among the roots. Rusty lies beside him and does not get up.
Han vil ikke gå. Og der kommer nogen mellem træerne.|He will not leave. And something is coming through the trees.
Så blev der stille. I krigerens hånd ligger et slidt halsbånd med et navn: Vaks.|Then it was quiet. In the warrior's hand lies a worn collar with a name on it: Rusty.
Noget kalder fra mørket med en død stemme. Vaks løfter hovedet.|Something calls from the dark with a dead voice. Rusty lifts his head.
Kom, lille hund. Din herre er her hos mig. Her er varmt.|Come, little dog. Your master is here with me. It is warm here.
Vaks vender ryggen til mørket og sætter sig ved din side. Fra nu af går han med dig.|Rusty turns his back on the dark and sits down at your side. From now on, he walks with you.
Der er du, gamle dreng. Kom, så får du dit bånd på igen. Han er din nu. Pas på ham, så passer han på dig.|There you are, old boy. Come, let me put your collar back on. He is yours now. Look after him, and he will look after you.
Vaks har gøet ad kæmper. Men ikke ad høns.|Rusty has barked at giants. But never at chickens.
Vaks går med dig|Rusty walks with you
Han henter det guld, du løber fra|He fetches the gold you leave behind
Vaks løber til lejren|Rusty runs to camp
Han sælger dit skrammel og er tilbage om et minut|He sells your junk and is back in a minute
1 ting|1 item
Vaks er tilbage|Rusty is back
Vaks er på vej|Rusty is on his way
Vaks er tilbage om et minut|Rusty is back in a minute
Vaks er tilbage om {0} sekunder|Rusty is back in {0} seconds
Send Vaks med skrammel|Send junk with Rusty
Selv: ja|On his own: yes
Selv: nej|On his own: no
Vaks sælger selv, når tasken er ved at være fuld|Rusty sells on his own when the bag is nearly full
Sælg 1 overflødig ting for {0} guld|Sell 1 spare item for {0} gold
Sælg {0} overflødige ting for {1} guld|Sell {0} spare items for {1} gold
Sæt og legendariske ting, du ikke har brug for. Nye kræfter og sæt, du samler på, bliver i tasken.|Sets and legendary items you do not need. New powers and sets you are collecting stay in your bag.
Fortryd salget|Undo the sale
Fortryd købet|Undo the purchase
Købet er fortrudt|The purchase is undone
Træk en vare herover for at købe den.|Drag an item over here to buy it.
Træk en ting herover for at sælge den.|Drag an item over here to sell it.
Læg den på ambolten|Put it on the anvil
Salget er fortrudt|The sale is undone
Flyt plusser|Move pluses
Flyt, og tag den på for {0} guld|Move, and wear it for {0} gold
Flyt til det, du har på, for {0} guld|Move to what you are wearing for {0} gold
De to ting bytter plusser. Bagefter kan du sælge den gamle.|The two items swap pluses. Then you can sell the old one.
Plusserne er flyttet|The pluses are moved
Brok kan flytte +{0} over på den. Så er den bedre end det, du har på.|Brok can move +{0} onto it. Then it is better than what you are wearing.
Ja, jeg hjælper|Yes, I will help
Jeg er ikke sikker endnu|I am not sure yet
Oluf|Oluf
Sidsel|Sidsel
Kirsten|Kirsten
Jeppe|Jeppe
Mogens|Mogens
Hov. Du trækker vejret. Det er der ikke mange her, der gør.|Oh. You are breathing. Not many here do.
Jeg har gravet her i fyrre år. De plejer at blive liggende.|I have dug here for forty years. They usually stay put.
Der er stille i jorden igen. Det er sådan, jeg kan lide den.|The ground is quiet again. That is how I like it.
Tre sten denne gang. Og så satte jeg mig på dem.|Three stones this time. And then I sat on them.
Kom forbi en anden gang. Bare ikke for tidligt, hvis du forstår.|Come by again some day. Just not too soon, if you follow me.
Den tomme grav|The Empty Grave
Jeg har gravet grave her i fyrre år, og i morges var en af dem tom.|I have dug graves here for forty years, and this morning one of them was empty.
Ingen har gravet den op. Den er skubbet op nedefra. Det var Sorte Anders, der lå i den, og ham var der ingen, der savnede.|Nobody dug it up. It was pushed open from below. Black Anders lay in it, and nobody ever missed him.
Hans støvler har sat spor hele vejen. Vil du lægge ham ned igen?|His boots left tracks all the way. Will you put him back down?
Godt. Følg støvlerne. Han trak altid på det venstre ben.|Good. Follow the boots. He always dragged his left leg.
Det forstår jeg godt. Jeg bliver her og holder øje med de andre.|I understand. I will stay here and keep an eye on the others.
Sporene går den vej. Han kan ikke være nået langt med det ben.|The tracks go that way. He cannot have got far on that leg.
Er det gjort? Så ruller jeg tre sten oven på ham. To var åbenbart ikke nok.|Is it done? Then I will roll three stones on top of him. Two were clearly not enough.
Følg støvlesporene fra den tomme grav|Follow the boot tracks from the empty grave
Dybe spor af støvler. Det ene ben slæber efter det andet.|Deep boot tracks. One leg drags behind the other.
Sporene holder op. Han står stille og venter på nogen.|The tracks stop. He is standing still, waiting for someone.
Sorte Anders|Black Anders
Læg Sorte Anders i jorden igen|Put Black Anders back in the ground
Vent! Du har et sværd. Må jeg spørge dig om noget?|Wait! You can fight. May I ask you something?
Jeg går ikke længere alene. Ikke i mørke.|I do not walk alone any more. Not in the dark.
Bålet brænder hele natten nu. Så kan min bror se, hvor vi bor.|The fire burns all night now. That way my brother can see where we live.
Jeg har lagt et sted til dig ved ilden. Det er dit, når du vil.|I have kept a place for you by the fire. It is yours whenever you want it.
Min bror gik ind i skoven for tre dage siden. Han hedder Anton. Hvis du møder ham, så sig, at jeg er hjemme.|My brother went into the forest three days ago. His name is Anton. If you meet him, tell him I am home.
Vejen hjem|The Way Home
Jeg har gået i ring siden i går. Vores plads ligger derovre, men der står nogen på stien, og de vender sig hver gang, jeg træder på en gren.|I have been walking in circles since yesterday. Our camp is over there, but someone is standing on the path, and they turn every time I step on a twig.
Jeg kan godt finde vej. Jeg tør bare ikke gå den alene. Vil du gå med mig hjem?|I know the way. I just do not dare walk it alone. Will you walk me home?
Tak. Jeg går forrest. Bliv tæt på, ja?|Thank you. I will go first. Stay close, yes?
Nej. Nej, det er klart. Så venter jeg, til der kommer en anden.|No. No, of course. Then I will wait until someone else comes along.
Er du klar? Jeg går, når du går.|Are you ready? I walk when you walk.
Der er vores telt. Det står her endnu. Nu tænder jeg op, og så slukker jeg ikke igen. Tag dem her, de var min fars.|There is our tent. It is still standing. I am going to light the fire, and I will never put it out again. Take these, they were my father's.
Følg Sidsel hjem|Walk Sidsel home
Bag dig! Jeg bliver her!|Behind you! I will stay here!
Min far sagde altid, at man ikke skulle tælle gravene. Jeg er nået til nitten.|My father always said you should not count the graves. I am at nineteen.
Hørte du det? Nej. Det var bare vinden. Sig, at det var vinden.|Did you hear that? No. It was only the wind. Say it was the wind.
Der er røg! Nej, det er tåge. Men vi er tæt på nu.|There is smoke! No, it is fog. But we are close now.
Du der. Du har et ærligt ansigt. Det er sjældent her.|You there. You have an honest face. That is rare out here.
Min mand ringede deroppe i tredive år. Nu er det mig, der hører efter.|My husband rang the bell up there for thirty years. Now I am the one who listens.
Jeg ringer med den hver aften. Ét slag for ham og ét for dig.|I ring it every evening. Once for him and once for you.
Den, der lyver, ser altid på ens hænder. Husk det.|A liar always looks at your hands. Remember that.
Jeppe kommer med fisk om søndagen nu. Jeg siger tak. Jeg tæller også mine skeer.|Jeppe brings fish on Sundays now. I say thank you. I also count my spoons.
Den lille sølvklokke|The Little Silver Bell
Min mand var klokker. Det eneste, jeg har efter ham, er en lille klokke af sølv, og i nat blev den stjålet.|My husband was the bell ringer. All I have left of him is a little silver bell, and last night it was stolen.
Kun to har været her: Jeppe, der fisker, og Mogens, der har får. De siger begge to, at det var den anden.|Only two people have been here: Jeppe, who fishes, and Mogens, who keeps sheep. Each of them says it was the other.
En af dem lyver. Vil du finde ud af hvem?|One of them is lying. Will you find out which?
Jeppe bor nede ved dammen. Mogens går ved Hængetræet. Lyt efter det, de ikke siger.|Jeppe lives down by the pond. Mogens walks by the Hanging Tree. Listen for what they do not say.
Så sidder jeg her lidt endnu. Den, der har taget den, sover nok heller ikke.|Then I will sit here a while longer. Whoever took it is probably not sleeping either.
Har du talt med dem begge to? Skynd dig ikke. En løgn bliver ringere af at vente.|Have you spoken to them both? Take your time. A lie gets worse with waiting.
Hør, hvad Jeppe og Mogens siger|Hear what Jeppe and Mogens say
Mig? Jeg har siddet ved dammen og fisket hele natten! Jeg fangede ni. Mogens gik forbi med noget under kappen. Noget, der klirrede.|Me? I sat fishing by the pond all night! I caught nine. Mogens walked past with something under his cloak. Something that jingled.
Et af mine lam var væk, så jeg gik rundt med lygten hele natten. Jeg kom forbi dammen ved midnat. Der sad ingen. Mere ved jeg ikke.|One of my lambs was missing, so I walked around with the lantern all night. I passed the pond at midnight. Nobody was there. That is all I know.
Jeppes fiskegrej|Jeppe's fishing gear
Se på Jeppes fiskegrej ved dammen|Look at Jeppe's fishing gear by the pond
En fiskestang og et tomt net. Der er spindelvæv på snøren, og nettet er knastørt.|A fishing rod and an empty net. There are cobwebs on the line, and the net is bone dry.
Fortæl Kirsten, hvem der lyver|Tell Kirsten who is lying
Du har set dem begge i øjnene nu. Hvem af dem lyver?|You have looked them both in the eye now. Which of them is lying?
Jeppe lyver|Jeppe is lying
Mogens lyver|Mogens is lying
Spindelvæv på snøren. Ni fisk, sagde han! Jeg gik derned, og han gav mig klokken, før jeg havde åbnet munden. Hør, hvor fint den synger.|Cobwebs on the line. Nine fish, he said! I went down there, and he gave me the bell before I had opened my mouth. Listen how sweetly it sings.
Det sagde jeg til Mogens, og han gik uden et ord. Næste morgen lå klokken på mit trin, og den lugtede af fisk. Det var Jeppe. Men uden dig havde han aldrig fået dårlig samvittighed.|I told Mogens so, and he left without a word. The next morning the bell lay on my doorstep, and it smelled of fish. It was Jeppe. But without you he would never have had a bad conscience.
Fiskene bider ikke. De er begyndt at kigge på mig i stedet.|The fish are not biting. They have started looking at me instead.
Der er langt til bunden af den dam. Længere, end der burde være.|It is a long way to the bottom of that pond. Longer than it should be.
Jeg har sagt undskyld. To gange. Hun lod mig gøre det tre.|I have said I am sorry. Twice. She made me do it three times.
Nu fisker jeg faktisk. Det er meget sværere, end jeg troede.|Now I really do fish. It is much harder than I thought.
Jeg havde tolv får. Nu har jeg elleve og en, der ikke vil kigge på mig.|I had twelve sheep. Now I have eleven, and one that will not look at me.
Hold dig fra træet derovre. Fårene gør, og de er klogere end os.|Stay away from that tree over there. The sheep do, and they are wiser than us.
Lammet kom selv hjem. Det havde en klokke om halsen, som jeg ikke har givet det.|The lamb came home by itself. It had a bell around its neck that I never gave it.
Jeg er ikke vred på Jeppe. Fårene er.|I am not angry with Jeppe. The sheep are.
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
Stå stille! Nej. Du er et menneske. Undskyld.|Stand still! No. You are a person. Forgive me.
Vi var seks på vagt her. De andre hørte nogen kalde.|There were six of us on watch. The others heard someone calling.
Jeg sov i ni timer. Ni! Jeg drømte ikke engang.|I slept for nine hours. Nine! I did not even dream.
Der er stadig nogen, der kalder derude. Jeg har lært at synge højere.|Someone still calls out there. I have learned to sing louder.
Ingen er kommet for at afløse mig. Men du kom. Det tæller.|Nobody has come to relieve me. But you came. That counts.
Jeg har ikke sovet i tre nætter. Vi var seks, der passede ilden her, og nu er der kun mig.|I have not slept for three nights. Six of us kept the fire here, and now there is only me.
Går den ud, kommer de helt ind på vejen. Holder jeg øjnene åbne, begynder jeg at kende dem.|If it goes out, they come all the way in to the road. If I keep my eyes open, I start to recognise them.
Vil du tage den ene nat? Bare den ene. Så jeg kan lukke øjnene.|Will you take one night? Just the one. So I can close my eyes.
Bålet er klar deroppe. Tænd det, og bliv ved det, til solen står op. Hvis nogen kalder på dig, så er det ikke mig.|The fire is ready up there. Light it, and stay by it until the sun is up. If anyone calls your name, it is not me.
Nej, det er i orden. Jeg står her jo alligevel.|No, that is all right. I am standing here anyway.
Bålet ligger lidt nord for os. Jeg lover at sove, hvis du lover at blive.|The fire is a little north of us. I promise to sleep if you promise to stay.
Er det morgen? Er det virkelig morgen? Du stod der hele natten. Giv mig dit våben et øjeblik, så sliber jeg det. Det er det eneste, jeg kan gøre godt.|Is it morning? Is it really morning? You stood there all night. Hand me your weapon a moment, and I will sharpen it. It is the one thing I do well.
Vagtbålet|The watch fire
Tænd vagtbålet, og hold det i gang, til det bliver morgen|Light the watch fire and keep it burning until morning
Ilden tager fat. Skoven bliver mørkere rundt om den, og noget begynder at gå.|The fire takes hold. The forest grows darker around it, and something starts to walk.
Der er lys mellem stammerne. De går hjem, én efter én.|There is light between the trunks. They go home, one by one.
Hallo? Er du virkelig? Sig noget, som skoven ikke ville sige.|Hello? Are you real? Say something the forest would not say.
Jeg kan se vejen herfra. Det er bare benene, der ikke vil.|I can see the road from here. It is only my legs that refuse.
Er hun hjemme? Så ved jeg, hvilken vej jeg skal gå.|She is home? Then I know which way to walk.
Jeg bliver her, til benet kan bære. Så går jeg efter røgen.|I will stay until the leg can carry me. Then I will follow the smoke.
Skoven kalder stadig med Sidsels stemme. Men nu ved jeg, at den lyver.|The forest still calls with Sidsel's voice. But now I know it is lying.
Et ord til Sidsel|A Word for Sidsel
Jeg gik ind efter brænde, og så hørte jeg min søster kalde. Dybere og dybere inde. Men det var ikke hende.|I went in for firewood, and then I heard my sister calling. Deeper and deeper in. But it was not her.
Nu er mit ben brækket, og Sidsel tror nok, jeg er død. Hun er et sted på Gravmarken.|Now my leg is broken, and Sidsel must think I am dead. She is somewhere on the Grave Fields.
Vil du finde hende og sige, at jeg lever? Giv hende mit tørklæde, ellers tror hun ikke på det.|Will you find her and tell her I am alive? Give her my scarf, or she will not believe it.
Tak. Hun tæller grave, når hun er bange. Så ved du, hvem hun er.|Thank you. She counts graves when she is scared. That is how you will know her.
Nej. Du har dit eget at gå efter. Det forstår jeg.|No. You have your own road to walk. I understand.
Fandt du hende? Sidsel. Hun er på Gravmarken, uden for skoven.|Did you find her? Sidsel. She is on the Grave Fields, outside the forest.
Hun græd? Så er hun sur på mig. Det er godt. Det er rigtig godt.|She cried? Then she is angry with me. That is good. That is really good.
Giv Antons tørklæde til Sidsel på Gravmarken|Give Anton's scarf to Sidsel on the Grave Fields
Det tørklæde har jeg selv strikket. Hvor har du det fra?|I knitted that scarf myself. Where did you get it?
Lever han? Lever han!? Det fjols. Det kæmpestore, dumme fjols. Sig, at jeg venter med maden.|He is alive? He is alive!? That fool. That great big stupid fool. Tell him I am keeping supper for him.
Han kommer, når benet kan bære|He will come when his leg can carry him
Hører du det? Der. Nu er det der igen.|Do you hear it? There. There it is again.
Vi brændte kul, min mand og jeg. Skoven gav, og vi tog ikke for meget.|We burned charcoal, my husband and I. The forest gave, and we did not take too much.
Her er så stille om natten nu. Jeg troede, jeg ville savne det. Det gør jeg ikke.|It is so quiet at night now. I thought I would miss it. I do not.
Jeg tænder milen igen i morgen. Han ville have skældt mig ud for at vente så længe.|I will light the kiln again tomorrow. He would have scolded me for waiting this long.
Stemmen i træerne|The Voice in the Trees
Min mand døde i efteråret. Jeg vaskede ham selv, og jeg lagde ham selv i jorden.|My husband died in the autumn. I washed him myself, and I laid him in the ground myself.
Men hver nat går han rundt derude og kalder på mig. Han siger, at han fryser. Han siger, at jeg skal komme.|But every night he walks out there and calls for me. He says he is cold. He says I must come.
Det er ikke ham. Jeg ved det godt. Få det til at holde op, før jeg går derud alligevel.|It is not him. I know that. Make it stop, before I go out there anyway.
Det går fra min dør og ind mellem træerne. Sporene er for store til at være hans.|It goes from my door and in between the trees. The tracks are too big to be his.
Så stopper jeg voks i ørerne en nat til.|Then I will put wax in my ears for one more night.
Det kaldte lige igen. Med hans stemme. Det er ikke hans ord, men det er hans stemme.|It just called again. With his voice. They are not his words, but it is his voice.
Det holdt op midt i mit navn. Så er han død nu. Rigtig død. Tak. Tag hans ring, den skal ikke ligge i en skuffe.|It stopped in the middle of my name. Then he is dead now. Truly dead. Thank you. Take his ring, it should not lie in a drawer.
Følg sporene fra Rikkes dør|Follow the tracks from Rikke's door
Kolde spor i mosset. De går frem og tilbage foran døren, før de går ind i skoven.|Cold tracks in the moss. They pace back and forth by the door before they enter the forest.
Rikke, siger nogen mellem træerne. Rikke, her er så koldt.|Rikke, says someone between the trees. Rikke, it is so cold here.
Efterligneren|The Mimic
Få Efterligneren til at tie|Silence the Mimic
Tys. Hør. Der var den. Den synger lidt falsk om eftermiddagen.|Hush. Listen. There it was. It sings a little flat in the afternoon.
Fuglene her kan hele sange. De har dem fra os. Eller også er det omvendt.|The birds here know whole songs. They got them from us. Or perhaps it is the other way round.
Jeg behøver ikke gå længere. Det er rart at være kommet frem.|I do not need to walk any further. It is nice to have arrived.
Vi sad lige her. Han holdt min hånd og sang så falsk, at fuglene fløj op.|We sat right here. He held my hand and sang so badly that the birds took off.
Sæt dig. Man kan sagtens redde verden om fem minutter.|Sit down. You can perfectly well save the world in five minutes.
En gang til|One More Time
Jeg er 81 år, og jeg vil gerne se det sted, hvor jeg blev friet til. Bare en gang til.|I am 81 years old, and I would like to see the place where I was proposed to. Just one more time.
Der er ikke ret langt. Men rødderne er begyndt at gribe ud efter folk, og jeg er ikke så hurtig, som jeg var.|It is not very far. But the roots have started to grab at people, and I am not as quick as I was.
Du behøver ikke bære mig. Du skal bare gå ved siden af.|You do not have to carry me. You only have to walk beside me.
Så går vi. Du må gerne nynne. Jeg siger ikke noget, hvis det er falsk.|Then off we go. You may hum if you like. I will not say a word if it is out of tune.
Selvfølgelig. Du er ung. Du har travlt.|Of course. You are young. You are busy.
Nå, er du klar til en lille tur med en gammel dame?|Well, are you ready for a little walk with an old lady?
Her var det. Lige her. Tak, fordi du gik langsomt. Nu skal jeg lære dig noget, han lærte mig: Man rammer bedst, når man ikke skynder sig.|This was the place. Right here. Thank you for walking slowly. Now I will teach you something he taught me: you strike best when you do not hurry.
Følg Dagny til det sted, hun husker|Walk Dagny to the place she remembers
Åh, nu kommer de. Tag du dem. Jeg holder øje.|Oh, here they come. You take them. I will keep watch.
Han hed Aksel. Han var en elendig danser. Det var derfor, jeg lagde mærke til ham.|His name was Aksel. He was a dreadful dancer. That is why I noticed him.
Vi havde 52 år. Folk siger, det er længe. Det er det ikke.|We had 52 years. People say that is a long time. It is not.
Jeg kan lugte det. Skovmærker. Så er vi der næsten.|I can smell it. Woodruff. Then we are nearly there.
Gå ikke så hårdt! De kan mærke det gennem jorden.|Do not stamp so hard! They can feel it through the ground.
En bi ved altid, hvor den bor. Det er mere, end man kan sige om folk.|A bee always knows where it lives. That is more than you can say about people.
De summer igen. Hør! Det er den bedste sang i hele skoven.|They are humming again. Listen! It is the best song in the whole forest.
Jeg har fortalt bierne om dig. Det skal man. Ellers bliver de fornærmede.|I have told the bees about you. One must. Otherwise they take offence.
De tavse bier|The Silent Bees
Mine bier er holdt op med at summe. De lever, men de sidder helt stille i stadet og venter på noget.|My bees have stopped humming. They are alive, but they sit quite still in the hive, waiting for something.
Jeg har tre stader ude i skoven, og jeg er for tyk til at løbe, hvis noget kommer efter mig.|I have three hives out in the forest, and I am too fat to run if something comes after me.
Vil du kigge i dem og finde ud af, hvad de er bange for?|Will you look inside them and find out what they are afraid of?
Bank på først. Man skal altid banke på.|Knock first. You must always knock.
Nej, nej. De er vant til at vente. Det er jeg også.|No, no. They are used to waiting. So am I.
Tre stader. Bank på, kig ned, og vær høflig.|Three hives. Knock, look inside, and be polite.
Den åd altså honningen og lyttede til dem imens? Hvor er det uhyggeligt. Her, tag det her. Det sad i den ene bistade, og bierne har ikke brug for det.|So it ate the honey and listened to them meanwhile? How dreadful. Here, take this. It was stuck in one of the hives, and the bees have no use for it.
Bistade|Beehive
Kig i Malthes bistader|Look inside Malthe's beehives
Stadet er fuldt af bier. Ingen af dem rører sig. De sidder alle sammen med hovedet den samme vej.|The hive is full of bees. None of them move. They all sit with their heads pointing the same way.
Honningen er væk. Der er mærker efter klør i vokset.|The honey is gone. There are claw marks in the wax.
Her er bunden revet ud. Noget stort har gravet sig ind nedefra, og det er her endnu.|Here the bottom is torn out. Something big dug its way in from below, and it is still here.
Vokstanden|Waxtooth
Fæld Vokstanden|Slay Waxtooth
Har du et øjeblik? Jeg har tre mænd og fire historier.|Do you have a moment? I have three men and four stories.
Man tæller sine folk, når de går ned, og når de kommer op. Det er hele arbejdet.|You count your people when they go down and when they come up. That is the whole job.
Nøglen hænger om min hals nu. Den vejer mere, end man skulle tro.|The key hangs around my neck now. It weighs more than you would think.
Alle fire spiser ved det samme bord igen. De taler ikke. Men de spiser.|All four eat at the same table again. They do not talk. But they eat.
Den låste skakt|The Locked Shaft
Nogen låste skakten i går aftes, mens en af mine folk stadig var dernede. Han bankede på hele natten.|Someone locked the shaft last night while one of my people was still down there. He knocked all night long.
Bo, Gorm og Tage havde nøglen imellem sig. To af dem fortæller mig sandheden, og én gør ikke.|Bo, Gorm and Tage had the key between them. Two of them are telling me the truth, and one is not.
Jeg kan ikke se det på dem. De er alle tre sorte i hovedet. Kan du?|I cannot see it on them. All three are black in the face. Can you?
Spørg dem, hvem der gik først. Det er altid der, det går galt for dem.|Ask them who left first. That is always where it goes wrong for them.
Fint. Så bliver skakten lukket, til jeg ved det.|Fine. Then the shaft stays shut until I know.
Bo, Gorm og Tage. To taler sandt. Tal med dem alle tre, før du siger noget.|Bo, Gorm and Tage. Two speak the truth. Talk to all three before you say anything.
Hør, hvad Bo, Gorm og Tage siger|Hear what Bo, Gorm and Tage say
Jeg gik først. Jeg hængte nøglen på krogen, og så gik jeg. Spørg Gorm, han var der hele aftenen.|I left first. I hung the key on the hook, and then I went. Ask Gorm, he was there all evening.
Mig? Jeg gik tidligt. Min ryg er ikke, hvad den har været. Da jeg gik, sad Tage og Bo der begge to.|Me? I left early. My back is not what it was. When I went, Tage and Bo were both still sitting there.
Gorm gik først, med hånden på ryggen. Så gik jeg. Jeg så ikke nogen nøgle på nogen krog.|Gorm left first, holding his back. Then I left. I did not see any key on any hook.
Fortæl Kasper, hvem der lyver|Tell Kasper who is lying
Nå? Hvem af dem låste døren?|Well? Which of them locked the door?
Bo lyver|Bo is lying
To mod én om, hvem der gik først. Ja. Han græd, da jeg spurgte. Han troede, skakten var tom, og bagefter turde han ikke sige det. Nu skal han bære lampen for os alle i en måned.|Two against one on who left first. Yes. He cried when I asked. He thought the shaft was empty, and afterwards he did not dare say so. Now he will carry the lamp for all of us for a month.
Gorm lyver|Gorm is lying
Det sagde jeg højt ved bordet. Så rejste Bo sig og lagde nøglen foran mig. Han ville ikke lade en anden tage den. Så du fik sandheden frem alligevel.|I said so out loud at the table. Then Bo got up and put the key in front of me. He would not let another man take the blame. So you brought out the truth all the same.
Tage lyver|Tage is lying
Vil du op mod skoven igen? Så er der noget, jeg gerne vil spørge om.|Are you going back towards the forest? Then there is something I would like to ask.
Asken lægger sig på alt. Jeg er holdt op med at tørre den af.|The ash settles on everything. I have stopped wiping it off.
Rikke skriver ikke breve. Hun sender kul. Det er sådan, hun siger det.|Rikke does not write letters. She sends charcoal. That is how she says it.
Jeg rejser hjem til hende, når vejen er fri. Det har jeg sagt højt nu, så er det sandt.|I am going home to her when the road is clear. I have said it out loud now, so it is true.
Ni års tavshed|Nine Years of Silence
Min søster Rikke bor i Den døde skov. Vi har ikke talt sammen i ni år, og jeg kan ikke længere huske hvorfor.|My sister Rikke lives in the Dead Forest. We have not spoken for nine years, and I can no longer remember why.
Jeg skrev et brev til hende. Så brændte vognen, og kisten med brevet ligger et sted derude i slaggen.|I wrote her a letter. Then the wagon burned, and the chest with the letter lies somewhere out there in the slag.
Vil du finde det og give det til hende? Hun må gerne brænde det. Bare hun læser det først.|Will you find it and give it to her? She may burn it. As long as she reads it first.
Der er en lille due på låget. Den har Rikke skåret, dengang vi var børn.|There is a little dove on the lid. Rikke carved it when we were children.
Nej. Man kan jo ikke bede fremmede om alt.|No. One cannot ask strangers for everything.
Kisten først, og så Rikke. Hun bor ved kulmilerne i Den døde skov.|The chest first, and then Rikke. She lives by the charcoal kilns in the Dead Forest.
Læste hun det? Hele vejen til bunden? Så sov jeg ikke for ingenting i nat.|She read it? All the way to the end? Then I did not lie awake for nothing.
Kisten med duen|The chest with the dove
Find kisten med Regitses brev|Find the chest with Regitse's letter
Låget er svedet, men duen er der endnu. Brevet er tørt.|The lid is scorched, but the dove is still there. The letter is dry.
Giv brevet til Rikke i Den døde skov|Give the letter to Rikke in the Dead Forest
Den due har jeg skåret. Giv mig det.|I carved that dove. Give it to me.
Hun skriver, at det var hendes skyld. Det var det ikke. Det var min. Det har jeg vidst i ni år.|She writes that it was her fault. It was not. It was mine. I have known that for nine years.
Hun venter på dig i asken|She is waiting for you in the ash
Jeg har ikke gjort noget. Hvorfor kigger du sådan på mig?|I have not done anything. Why are you looking at me like that?
Jeg bærer lampen. Alle kan se mig nu. Det er meningen.|I carry the lamp. Everyone can see me now. That is the point.
Han dernede har tilgivet mig. Jeg er ikke færdig med at gøre det selv.|The man down there has forgiven me. I am not done doing it myself.
Fyrre år med hakke. Ryggen husker hvert eneste af dem.|Forty years with a pickaxe. My back remembers every single one.
Jeg sagde det jo. Jeg gik tidligt. Det gør jeg altid.|I told you. I left early. I always do.
Hvis du finder en god ryg derude, så tag den med til mig.|If you find a good back out there, bring it to me.
Jeg siger ikke mere, end jeg bliver spurgt om.|I say no more than I am asked.
Du spurgte ordentligt. Det gør ikke mange.|You asked properly. Not many do.
Skakten er åben igen. Jeg går ned som den første nu og op som den sidste.|The shaft is open again. I go down first now and come up last.
Vil du over? Nej? Godt. Jeg sejler ikke mere.|Do you want to cross? No? Good. I do not sail any more.
Vandet her har ingen bund. Jeg har målt efter. Snoren kom op med en knude på.|The water here has no bottom. I have measured. The line came back up with a knot in it.
Jeg sejler igen. Men kun om dagen. Og jeg tæller støvlerne.|I sail again. But only by day. And I count the boots.
Oluf har sendt mig en sten. Der står "Tak" på den. Han er ikke meget for ord.|Oluf has sent me a stone. It says "Thanks" on it. He is not one for words.
Den tredje passager|The Third Passenger
I tirsdags satte jeg to mand over. Da jeg lagde til, steg der tre af.|Last Tuesday I ferried two men across. When I landed, three stepped off.
Den tredje betalte. To mønter, helt kolde. Det var først bagefter, jeg så, hvad det er for nogle. Det er dem, man lægger på de dødes øjne.|The third one paid. Two coins, ice cold. Only afterwards did I see what they were. They are the ones you lay on the eyes of the dead.
Find ham, før han skal tilbage igen. Og tag mønterne med dig. Jeg vil ikke have dem.|Find him before he wants to go back. And take the coins with you. I will not keep them.
Han drypper stadig. Følg det våde.|He is still dripping. Follow the wet.
Så håber jeg, han tager en anden færge.|Then I hope he takes another ferry.
To mønter, og de bliver aldrig varme. Find ham, der betalte.|Two coins, and they never get warm. Find the one who paid.
Tog graveren dem? Så skylder jeg både dig og ham en tur over. Den dag I tør.|The gravedigger took them? Then I owe both you and him a ride across. The day you dare.
Følg de våde spor fra færgen|Follow the wet tracks from the ferry
Våde fodspor. De bliver ikke tørre, og de bliver ikke mindre.|Wet footprints. They do not dry, and they do not fade.
Han står med ryggen til og kigger ud over vandet.|He stands with his back to you, looking out over the water.
Send den tredje passager tilbage|Send the third passenger back
Han synker uden en lyd. Mønterne i din lomme er blevet varme.|He sinks without a sound. The coins in your pocket have grown warm.
Giv mønterne til graveren Oluf på Gravmarken|Give the coins to Oluf the gravedigger on the Grave Fields
De mønter kender jeg. Dem lagde jeg selv, for syv år siden. På en mand, der druknede.|I know those coins. I laid them myself, seven years ago. On a man who drowned.
Så er det altså ham. Han hed Klemens, og han skyldte alle penge. Tænk, at han betalte til sidst.|So it is him, then. His name was Klemens, and he owed everyone money. Imagine that he paid in the end.
Læg dem tilbage, hvor de hører til|Put them back where they belong
Bliv på det faste! Godt. Du lytter. Det er der ikke mange, der gør.|Stay on the firm ground! Good. You listen. Not many do.
Mosen tager en støvle om året. Den plejer at nøjes med det.|The bog takes one boot a year. It usually settles for that.
Tre lys i nat. Tre lys i går. Ingen er gået forkert.|Three lights tonight. Three lights last night. Nobody has gone astray.
Lygtemændene er fornærmede. Det kan de sagtens være.|The wisps are offended. Let them be.
De rigtige lys|The True Lights
Min mor tændte lygterne herude, og hendes mor før hende. Så folk kan se, hvor jorden holder.|My mother lit the lanterns out here, and her mother before her. So people can see where the ground holds.
Nu er tre af dem gået ud, og andre lys er begyndt at danse derude. De viser også vej. Bare ikke hjem.|Now three of them have gone out, and other lights have started to dance out there. They show the way too. Just not home.
Vil du tænde mine tre? Jeg kan ikke gå fra den sidste.|Will you light my three? I cannot leave the last one.
Gå efter det, der står stille. Alt, der danser, vil have dig i vandet.|Go for what stands still. Anything that dances wants you in the water.
Så bliver jeg stående ved den her. Én er bedre end ingen.|Then I will stay by this one. One is better than none.
Tre lygter. Dem, der står stille. Husk det.|Three lanterns. The ones that stand still. Remember that.
Jeg kan se dem alle tre herfra. Det har jeg ikke kunnet siden min mor. Tag hendes kappe. Den har holdt mosen ude i tres år.|I can see all three from here. I have not been able to since my mother. Take her cloak. It has kept the bog out for sixty years.
Slukket lygte|Dark lantern
Tænd Bentes tre lygter|Light Bente's three lanterns
Lygten tænder. Ude i mørket slukker et andet lys.|The lantern lights. Out in the dark another light goes out.
Nu er der to, der står stille. De andre danser hurtigere.|Now two stand still. The others dance faster.
Den sidste brænder. Mosen bliver mørk rundt om dem, og for første gang kan du se stien.|The last one burns. The bog grows dark around them, and for the first time you can see the path.
Velkommen til min butik! Den er tom. Men velkommen!|Welcome to my shop! It is empty. But welcome!
Alt kan sælges. Jeg solgte engang en skygge. Han kom aldrig igen for at klage.|Anything can be sold. I once sold a shadow. He never came back to complain.
Forretningen går strålende! Jeg har solgt en krukke. Til mig selv.|Business is splendid! I have sold a jar. To myself.
Bente sendte mig et par støvler. Den ene er stadig våd. Fin kone.|Bente sent me a pair of boots. One is still wet. Fine woman.
En ærlig handel|An Honest Trade
Røverne tog alt, hvad jeg havde. Det gør ikke noget. Jeg havde også snydt mig til det meste.|The robbers took everything I had. That is no matter. I had swindled my way to most of it.
Men tre krukker olie var bestilt. Af en kvinde ved navn Bente, ude i Tågemosen. Hun betalte på forhånd, og hun stolede på mig!|But three jars of oil were on order. By a woman named Bente, out in the Mistmire. She paid in advance, and she trusted me!
Det har ingen gjort før. Vil du skaffe krukkerne og give hende dem? Jeg vil så nødig vænne hende af med det.|Nobody has done that before. Will you get the jars and bring them to her? I would so hate to cure her of it.
Fremragende! De kan ikke bære langt i den varme. Krukkerne står nok, hvor røverne blev trætte.|Excellent! They cannot carry far in this heat. The jars must be standing where the robbers got tired.
Forstår jeg! Jeg ville også sige nej. Jeg er her, hvis du bliver klogere.|I understand! I would say no as well. I am here if you grow wiser.
Tre krukker til Bente i Tågemosen. Og sig, at jeg ikke har drukket af dem.|Three jars for Bente in the Mistmire. And tell her I have not drunk from them.
Gav hun dig hånden? Og sagde tak? Til mig? Jeg må sætte mig ned.|She shook your hand? And said thank you? To me? I must sit down.
Krukke med olie|Jar of oil
Find Selims krukker med olie|Find Selim's jars of oil
Proppen sidder i endnu. Der står "Bente" på den med pæn skrift.|The stopper is still in. It says "Bente" on it in a neat hand.
Endnu en. Nogen har prøvet at drikke af den og fortrudt.|Another one. Someone tried to drink from it and regretted it.
Det var den sidste. De er tunge, og de dufter af rosmarin.|That was the last one. They are heavy, and they smell of rosemary.
Giv olien til Bente i Tågemosen|Bring the oil to Bente in the Mistmire
Tre krukker? Han skyldte mig tre, og her er tre. Så skylder jeg min nabo en undskyldning. Hun sagde, han ville stikke af.|Three jars? He owed me three, and here are three. Then I owe my neighbour an apology. She said he would run off.
Med det her kan jeg holde lygterne tændt til foråret. Sig ham tak. Rigtig tak.|With this I can keep the lanterns lit until spring. Tell him thank you. A proper thank you.
Det skal jeg nok|I will
Har du vand? Nej, behold det. Jeg spurgte bare for at se dit ansigt.|Do you have water? No, keep it. I only asked to see your face.
Vand siger aldrig, hvor det er. Man skal lytte efter fluerne.|Water never tells you where it is. You have to listen for the flies.
Drik, før du går. Det er ikke til salg. Det er bare til at drikke.|Drink before you go. It is not for sale. It is only for drinking.
I nat kom der en ræv og drak. Så er stedet godkendt.|Last night a fox came and drank. Then the place is approved.
Jeg fylder en krukke til hver, der ikke kom med. Det tager tid.|I fill a jar for each one who did not make it. It takes time.
Vand for enden|Water at the End
Vi var ni, der gik efter vandet. Min mor tegnede vejen i sandet for mig, da jeg var lille, og jeg har den stadig i hovedet.|We were nine who went looking for the water. My mother drew the way in the sand for me when I was small, and I still have it in my head.
Jeg er den eneste, der kan finde derhen. Og jeg er den eneste, der er tilbage.|I am the only one who can find it. And I am the only one left.
Gå med mig. Hvis vandet er der, var det ikke for ingenting.|Walk with me. If the water is there, it was not for nothing.
Kom. Gå i mine spor. Sandet er ikke lige venligt alle steder.|Come. Walk in my tracks. The sand is not equally kind everywhere.
Så går jeg, når månen er oppe. Eller også går jeg ikke.|Then I will go when the moon is up. Or I will not go.
Jeg har vejen i hovedet. Bliv ved mig, så har du den også.|I have the way in my head. Stay with me, and you have it too.
Vand. Det er her. Mor, det er her! Drik. Drik først, du. Og tag de her. Ni par støvler, og kun ét par ben til dem.|Water. It is here. Mother, it is here! Drink. You drink first. And take these. Nine pairs of boots, and only one pair of legs for them.
Følg Nadia til vandet|Walk with Nadia to the water
De har ventet på os. Jeg bliver stående!|They were waiting for us. I am staying put!
Tre klitter, så en sort sten. Så til højre. Så tæller man til hundrede.|Three dunes, then a black stone. Then right. Then you count to a hundred.
Min bror gik her sidste år. Han kom til den sorte sten.|My brother walked here last year. He got as far as the black stone.
Vent. Kan du høre det? Fluer!|Wait. Can you hear it? Flies!
Kan du læse? Det er ikke for at være uhøflig. Det er vigtigt.|Can you read? I do not mean to be rude. It is important.
Sandet dækker alt. Det er ikke ondt. Det er bare grundigt.|The sand covers everything. It is not evil. It is just thorough.
Hører du? Ingenting. Det er sådan, det skal lyde.|Do you hear? Nothing. That is how it should sound.
Jeg siger de tre navne hver aften. Det tager et øjeblik. Et øjeblik er nok.|I say the three names every evening. It takes a moment. A moment is enough.
Tre navne|Three Names
Der ligger tre herude, som ingen har sagt navnet på i tusind år. Når ingen siger ens navn, sover man uroligt.|Three lie out here whose names nobody has spoken for a thousand years. When nobody says your name, you sleep badly.
Mine øjne er væk. Jeg kan ikke længere læse, hvad der står på stenene.|My eyes are gone. I can no longer read what is written on the stones.
Gå ud til dem. Tør sandet af, og sig navnene højt. Det er alt. Det er ikke en kamp. Det er bare venligt.|Go out to them. Wipe off the sand, and say the names out loud. That is all. It is not a fight. It is only kind.
Sig dem langsomt. De er ikke vant til at blive kaldt på.|Say them slowly. They are not used to being called.
De har ventet i tusind år. De kan godt vente på dig.|They have waited a thousand years. They can wait for you.
Tre sten i sandet. Tør dem af, og læs højt.|Three stones in the sand. Wipe them off, and read aloud.
Jeg hørte dem svare. Du gjorde ikke? Det kommer. Lad mig lægge hånden på din pande. Sådan. Nu er der plads til lidt mere derinde.|I heard them answer. You did not? It will come. Let me put my hand on your forehead. There. Now there is room for a little more in there.
Sten med et navn|A stone with a name
Læs de tre navne højt|Read the three names aloud
"Menat, som bagte brød." Vinden lægger sig et øjeblik.|"Menat, who baked bread." The wind settles for a moment.
"Senu, som var bange for mørket." Sandet på stenen er varmt.|"Senu, who was afraid of the dark." The sand on the stone is warm.
"Ipi, tre år." Der står ikke mere. Det behøver der heller ikke.|"Ipi, three years old." It says no more. It does not need to.
Pas på fødderne! Der er noget i vandkanten, og det er sultent.|Mind your feet! There is something at the water's edge, and it is hungry.
Havet giver, og havet tager. For tiden tager det mest.|The sea gives, and the sea takes. These days it mostly takes.
Fik du set det? Tre torsk! Tre rigtige torsk!|Did you see that? Three cod! Three real cod!
Jeg har hængt kloen over døren. Børnene tror, jeg selv gjorde det. Lad dem tro det.|I have hung the claw over my door. The children think I did it myself. Let them think so.
Gamle Klo|Old Claw
Tre net har den klippet i stykker. Tre! Og i går tog den min båds ror, bare for at drille.|Three nets it has cut to pieces. Three! And yesterday it took the rudder off my boat, just to tease me.
Vi kalder den Gamle Klo. Min far kaldte den det samme, og hans far kendte den, da den var lille.|We call it Old Claw. My father called it the same, and his father knew it when it was small.
Saml mine net ind, så den bliver nysgerrig. Og når den kommer, så slår du. Hårdt.|Gather up my nets, so it gets curious. And when it comes, you strike. Hard.
Ha! Endelig en med ben i næsen! Slå efter leddene, ikke skallen!|Ha! At last someone with a backbone! Go for the joints, not the shell!
Klogt. Meget klogt. Jeg gjorde det samme i tredive år.|Wise. Very wise. I did the same for thirty years.
Nettene først! Så kommer den af sig selv. Den kan ikke lade være.|The nets first! Then it will come by itself. It cannot help it.
Er den død? Gamle Klo? Helt død? Jeg ved snart ikke, hvad jeg skal give fisken skylden for nu! Her, tag den. Den hang i nettet, da jeg fik det af min far.|Is it dead? Old Claw? Properly dead? I hardly know what to blame now! Here, take this. It hung in the net when I got it from my father.
Ødelagt net|Ruined net
Saml Villads' net ind|Gather up Villads' nets
Klippet over i ét snit. Som med en saks på størrelse med en dør.|Cut through in one snip. As if with scissors the size of a door.
Nettet rykker i din hånd. Der er noget i den anden ende.|The net tugs in your hand. There is something at the other end.
Fæld Gamle Klo|Slay Old Claw
Tæl med mig. Et skib, to skibe. Nej. Det var bare bølger.|Count with me. One ship, two ships. No. It was only waves.
Min far passede fyret. Jeg passede ham. Nu passer jeg på ingenting.|My father kept the light. I kept him. Now I keep nothing.
Alle fem nåede ind. En af dem har bedt mig danse på lørdag.|All five made it in. One of them has asked me to dance on Saturday.
Jeg tænder det hver aften nu. Jeg er fyrpasser. Prøv at høre, hvor godt det lyder.|I light it every evening now. I am the lighthouse keeper. Listen how good that sounds.
Lys til fem både|A Light for Five Boats
Der er fem både derude i nat. Jeg har set dem gå. Uden et lys sejler de lige ind i skærene.|There are five boats out there tonight. I saw them leave. Without a light they will sail straight onto the rocks.
Fyret er væk, men der står en kurv på stranden, og den kan ses langt væk, hvis nogen holder den i live.|The lighthouse is gone, but there is a beacon on the beach, and it can be seen from far off if someone keeps it alive.
Det, der bor i vandet, hader lys. Jeg kan ikke holde det ude alene.|What lives in the water hates light. I cannot hold it off alone.
Tænd den, og bliv der. Jeg tæller sejl.|Light it, and stay there. I will count sails.
Så håber jeg, de har månen med sig.|Then I hope they have the moon on their side.
Kurven står nede ved vandet. Fem både. Glem dem ikke.|The beacon is down by the water. Five boats. Do not forget them.
Et. To. Tre. Fire. Og der! Fem! De er her alle fem! Tag det her. Min far gav det til den bedste vagt, og det har ligget i skuffen længe.|One. Two. Three. Four. And there! Five! All five of them are here! Take this. My father gave it to the best watch, and it has been in the drawer a long time.
Fyrkurven|The beacon
Tænd fyrkurven, og hold den i gang, til bådene er inde|Light the beacon and keep it burning until the boats are in
Flammen slår op. Langt ude svarer et lille lys. Og noget andet kommer op af vandet.|The flame leaps up. Far out a small light answers. And something else comes up out of the water.
Det bliver lyst. Der er sejl i bugten.|Day breaks. There are sails in the bay.
Jeg er ikke smugler. Det siger jeg bare, før du spørger.|I am not a smuggler. I just say so before you ask.
Alt i de kasser er mit. Det bliver det i hvert fald om lidt.|Everything in those crates is mine. Or it will be shortly.
Klaus fik pungen. Jeg beholdt den halve. Nej! En fjerdedel. Næsten ingenting.|Klaus got the purse. I kept half. No! A quarter. Almost nothing.
Den anden er væk. Han tog en båd. Han sprang i som den første.|The other one is gone. He took a boat. He was the first to jump in.
To kaptajner|Two Captains
Et skib gik ned på revet, og jeg fandt kaptajnens pung på stranden. Tung. Og jeg vil aflevere den! Ja, grin du bare.|A ship went down on the reef, and I found the captain's purse on the beach. Heavy. And I want to hand it over! Yes, go on and laugh.
Men nu er der to mænd, der begge siger, at de var kaptajnen. Krag og Klaus. Den ene er passager med lange fingre.|But now there are two men who both say they were the captain. Krag and Klaus. One of them is a passenger with long fingers.
Tal med dem. Du kan sikkert kende en kaptajn, når du hører en.|Talk to them. You can surely tell a captain when you hear one.
Spørg dem, hvad de gjorde, da skibet gik ned. Ikke hvad de hedder.|Ask them what they did when the ship went down. Not what they are called.
Så beholder jeg pungen lidt endnu. Bare for at passe på den.|Then I will hold on to the purse a little longer. Just to look after it.
Krag og Klaus. En kaptajn og en løgner. Hvem er hvem?|Krag and Klaus. A captain and a liar. Which is which?
Hør, hvad Krag og Klaus gjorde, da skibet sank|Hear what Krag and Klaus did when the ship sank
Jeg er kaptajnen, ja. Det var en forfærdelig nat. Jeg sprang straks i båden, for en kaptajn skal jo gå forrest, ikke? Pungen er min. Den er af læder.|I am the captain, yes. It was a terrible night. I jumped into the boat at once, for a captain must lead the way, must he not? The purse is mine. It is made of leather.
Vi var fjorten. Elleve kom i land. Jeg stod ved roret, til vandet tog det, og så svømmede jeg. Pungen? Giv den til enkerne. Der er tre.|We were fourteen. Eleven came ashore. I stood at the helm until the water took it, and then I swam. The purse? Give it to the widows. There are three.
Fortæl Asmus, hvem der er kaptajnen|Tell Asmus who the captain is
Nå? Hvem skal have pungen?|Well? Who gets the purse?
Krag lyver|Krag is lying
Først i båden! Ha! Det skulle han aldrig have sagt. Klaus tog pungen og gav den til de tre enker, hver eneste mønt. Jeg har aldrig set noget så dumt. Jeg græd som et barn.|First in the boat! Ha! He should never have said that. Klaus took the purse and gave it to the three widows, every last coin. I have never seen anything so stupid. I cried like a child.
Klaus lyver|Klaus is lying
Så gav jeg Krag pungen, og han løb! Lige ind i de elleve, der overlevede. De kendte ham godt. Klaus fik pungen, og enkerne fik pengene. Det endte godt, men det var ikke din skyld.|So I gave Krag the purse, and he ran! Straight into the eleven who survived. They knew him well. Klaus got the purse, and the widows got the money. It ended well, but that was no thanks to you.
En kaptajn uden skib. Kan du forestille dig noget mere sørgeligt? Har du en mønt?|A captain without a ship. Can you imagine anything sadder? Do you have a coin?
Godt, godt! Jeg var passager. På første klasse!|All right, all right! I was a passenger. In first class!
Jeg har aldrig løjet i mit liv. Bortset fra den dag. Og i dag.|I have never lied in my life. Except that day. And today.
Jeg venter på tidevandet. Det skylder mig tre mand.|I am waiting for the tide. It owes me three men.
Jeg har skrevet de tre navne på et bræt. Det næste skib skal hedde det hele.|I have written the three names on a plank. The next ship shall be named all of it.
Man går ikke fra roret. Det er ikke modigt. Det er bare arbejdet.|You do not leave the helm. It is not brave. It is just the job.
Kom herover! Du er den første i dag, der ikke har banket på.|Come over here! You are the first today who has not knocked.
Jeg bager stadig. Ellers glemmer byen, hvordan den plejede at dufte.|I still bake. Otherwise the city forgets how it used to smell.
Ingen bankede i nat. Jeg vågnede alligevel. Så bagte jeg boller.|Nobody knocked last night. I woke up anyway. So I baked buns.
Tag en bolle. Tag to. Du er alt for tynd til at redde nogen.|Take a bun. Take two. You are far too thin to save anyone.
Den, der banker|The One Who Knocks
Der er nogen, der banker på min dør hver nat klokken tre. Tre slag. Og når jeg åbner, er gaden tom.|Someone knocks on my door every night at three. Three knocks. And when I open, the street is empty.
I går strøede jeg mel på trappen. I morges var der spor i det. Fødder, der går væk fra døren. Ingen, der går hen til den.|Yesterday I scattered flour on the step. This morning there were prints in it. Feet walking away from the door. None walking up to it.
Jeg er bager, skat, ikke tåbelig. Følg melet, før det blæser væk.|I am a baker, dear, not a fool. Follow the flour before it blows away.
Godt barn. Og bank ikke på noget derude. Man ved aldrig, hvem der åbner.|Good child. And do not knock on anything out there. You never know who will open.
Så lægger jeg en stol for døren igen. Den er tung nok.|Then I will put a chair against the door again. It is heavy enough.
Melet, skat. Følg melet. Det går ud ad gaden.|The flour, dear. Follow the flour. It leads down the street.
Var den inde i huset hele tiden? Den bankede for at komme ud? Åh, nej. Nej, det vil jeg ikke tænke på. Tag dem her på, og lad os tale om noget andet.|It was inside the house all along? It was knocking to get out? Oh, no. No, I will not think about that. Put these on, and let us talk about something else.
Følg sporene af mel|Follow the prints of flour
Hvide fodspor på brostenene. De begynder inde bag døren.|White footprints on the cobbles. They begin on the inside of the door.
Tre slag. Lige bag dig.|Three knocks. Right behind you.
Fæld den, der banker|Slay the one who knocks
Klokken er, hvad den er, og alt er ikke vel.|It is whatever hour it is, and all is not well.
Jeg er byens sidste vægter. Eller den første. Det kommer an på, hvad der sker nu.|I am the city's last night watchman. Or the first. It depends on what happens now.
Klokken er ti, og alt er vel. Åh, hvor har jeg savnet at sige det.|It is ten o'clock, and all is well. Oh, how I have missed saying that.
Der gik et gardin til side i går. En rigtig hånd. Jeg vinkede.|A curtain was drawn aside yesterday. A real hand. I waved.
Alt er vel|All Is Well
I tredive år gik jeg gennem gaderne og råbte, at alt var vel. Så en nat var det løgn, og jeg råbte det alligevel.|For thirty years I walked the streets and called out that all was well. Then one night it was a lie, and I called it anyway.
De låste dørene, fordi jeg sagde, de kunne sove. Dem skylder jeg en nat, hvor det er sandt.|They locked their doors because I told them they could sleep. I owe them one night when it is true.
Tænd lygterne på min rute. Så går vi vagten sammen, dig og mig. Én nat, og så råber jeg det igen.|Light the lamps on my round. Then we will keep the watch together, you and I. One night, and then I will call it out again.
Lygterne først. Så klokken på torvet. Gå midt på gaden, så de kan høre dig.|The lamps first. Then the bell in the square. Walk in the middle of the street, so they can hear you.
Nej. Det forstår jeg. Jeg sagde også selv nej, den nat det gjaldt.|No. I understand. I said no myself, the night it mattered.
Lygterne på ruten, og så vagten. Jeg øver mig på at råbe.|The lamps on the round, and then the watch. I am practising my call.
Klokken er seks! Alt er vel! Hører du det? Alt er vel, og det er sandt! Kom her med dit våben. En vægter ved, hvordan man holder en klinge skarp i fugtig luft.|It is six o'clock! All is well! Do you hear? All is well, and it is true! Bring me your weapon. A watchman knows how to keep a blade sharp in damp air.
Slukket gadelygte|Dark street lamp
Tænd lygterne på Valdemars rute|Light the lamps on Valdemar's round
Lygten tænder. Et sted over dig bliver en skodde åbnet en lille smule.|The lamp lights. Somewhere above you a shutter opens just a little.
To lygter. Der er nogen, der hvisker bag en dør, og de lyder som mennesker.|Two lamps. Someone is whispering behind a door, and they sound like people.
Den sidste. Nu kan man se fra den ene ende af gaden til den anden.|The last one. Now you can see from one end of the street to the other.
Vægterens klokke|The watchman's bell
Ring med vægterens klokke, og hold vagt, til det bliver morgen|Ring the watchman's bell and stand guard until morning
Klokken lyder gennem de tomme gader. Alt det, der ikke bor her, vender hovedet.|The bell sounds through the empty streets. Everything that does not live here turns its head.
Morgenen kommer mellem tagene, og ingen er kommet forbi dig.|Morning comes between the rooftops, and nobody got past you.
Sæt fødderne let. Den hører sne, der bliver trådt på.|Tread lightly. It hears snow being stepped on.
Kulden er ærlig. Den siger, hvad den vil, og så gør den det.|The cold is honest. It says what it wants, and then it does it.
Jeg begravede hende ordentligt. Hun var en bedre jæger end mig.|I buried her properly. She was a better hunter than me.
Mit ansigt? Ja, det var hende. Men jeg skød først. Vi var lige gode om det.|My face? Yes, that was her. But I shot first. We were equally to blame.
Hvidtand|Whitefang
For tolv år siden skød jeg en hvalp. Moren så på mig. Hun løb ikke. Hun så bare på mig.|Twelve years ago I shot a cub. The mother looked at me. She did not run. She only looked at me.
Siden har hun fulgt mig hver vinter. Hun har taget mine hunde, én om året. Nu er der ikke flere hunde.|Since then she has followed me every winter. She has taken my dogs, one a year. Now there are no more dogs.
Jeg er for gammel til at gøre det, og for stolt til at løbe. Gør det hurtigt. Det skylder jeg hende.|I am too old to do it, and too proud to run. Do it quickly. I owe her that.
Hun var her i nat. Sporene er friske. Vis hende respekt.|She was here last night. The tracks are fresh. Show her respect.
Så venter vi, hun og jeg. Vi er gode til det.|Then we will wait, she and I. We are good at it.
Følg sporene. Er de dybe, står hun stille og ser på dig.|Follow the tracks. If they are deep, she is standing still, watching you.
Så er det forbi. Tolv år. Jeg troede, jeg ville blive glad. Giv mig din klinge. Jeg har en sten, der kun har slebet én kniv, og den kniv skal ikke bruges mere.|Then it is over. Twelve years. I thought I would be glad. Give me your blade. I have a stone that has only ever sharpened one knife, and that knife is done.
Følg Hvidtands spor|Follow Whitefang's tracks
Poter, større end din hånd. Hun går i en bue rundt om lejren, igen og igen.|Paws larger than your hand. She walks in a circle around the camp, again and again.
Hun har hørt dig for længst. Hun har bare ventet på, at du kom tæt nok på.|She heard you long ago. She was only waiting for you to come close enough.
Fæld Hvidtand|Slay Whitefang
Bliv ved med at gå rundt! Står du stille, bliver du en af dem.|Keep moving! If you stand still, you become one of them.
Folk tror, man fryser ihjel. Man sætter sig bare ned og bliver enig med kulden.|People think you freeze to death. You just sit down and come to an agreement with the cold.
Jeg kan mærke mine tæer! Alle otte!|I can feel my toes! All eight of them!
Her er varmt nok til at være uvenner. Det er luksus.|It is warm enough here to quarrel. That is luxury.
Der kom to til i nat. De så røgen. Nu er vi tre.|Two more came last night. They saw the smoke. Now we are three.
Der er sten et sted herude, hvor sneen aldrig bliver liggende. Jeg har set det én gang, fra en bakke, som en mørk plet i alt det hvide.|There are stones somewhere out here where the snow never settles. I saw it once, from a hill, like a dark spot in all the white.
Kan man bo dér, kan man bo herude. Så behøver ingen at gå sydpå og dø af det i stedet.|If you can live there, you can live out here. Then nobody has to go south and die of that instead.
Min slæde er i stykker, og mine fingre er ikke meget bedre. Gå med mig, og hold ulvene fra mig.|My sled is broken, and my fingers are not much better. Walk with me, and keep the wolves off me.
Så går vi nu. Ikke om lidt. Nu.|Then we leave now. Not soon. Now.
Fint. Så går jeg i cirkler lidt endnu.|Fine. Then I will walk in circles a while longer.
Vi står stille. Hvorfor står vi stille?|We are standing still. Why are we standing still?
Den er varm. Læg hånden på! Den er varm! Her bliver jeg, og herfra flytter ingen mig. Tag min pels, jeg får ikke brug for den mere. Det har jeg aldrig sagt før.|It is warm. Put your hand on it! It is warm! Here I stay, and nobody will move me. Take my fur, I will not need it any more. I have never said that before.
Følg Gunhild til de varme sten|Walk with Gunhild to the warm stones
Slå du! Jeg hopper på stedet imens!|You fight! I will jump on the spot meanwhile!
Mit råd: Tænk aldrig på suppe. Nu gjorde jeg det. Pokkers.|My advice: never think about soup. Now I did it. Blast.
Jeg havde en mand. Han satte sig ned lige derovre. Vi går videre.|I had a husband. He sat down right over there. We keep walking.
Sneen er våd her. Våd! Ved du, hvad det betyder?|The snow is wet here. Wet! Do you know what that means?
Kom du nedefra? Fra havet? Lugter det stadig af tang?|Did you come from below? From the sea? Does it still smell of seaweed?
Jeg var fisker engang. Nu hugger jeg hul i isen og bliver skuffet.|I was a fisherman once. Now I cut holes in the ice and get disappointed.
Villads! Han skylder mig stadig en båd. Jeg skylder ham to.|Villads! He still owes me a boat. I owe him two.
Når isen går, går jeg også. Hjem. Tænk, at det ord stadig virker.|When the ice goes, I will go too. Home. Imagine that the word still works.
Flaskepost|Message in a Bottle
Jeg har en ven ved kysten. Villads. Vi delte båd i tyve år, og så sagde jeg noget dumt om hans net.|I have a friend by the coast. Villads. We shared a boat for twenty years, and then I said something stupid about his nets.
Jeg har skrevet tre breve til ham. Jeg puttede dem i flasker og lagde dem på isen. Dybt inde tænkte jeg nok, at de aldrig ville nå frem.|I have written him three letters. I put them in bottles and laid them on the ice. Deep down I think I knew they would never arrive.
Nu vil jeg gerne have, at det ene når frem. Find en flaske, der ikke er knust, og giv ham den.|Now I would like one of them to arrive. Find a bottle that is not broken, and give it to him.
Isen har flyttet dem. Den flytter alt. Se efter noget, der blinker.|The ice has moved them. It moves everything. Look for something that glints.
Nej. Det var nok også det, jeg håbede på.|No. I suppose that is what I was hoping for.
Bare én hel flaske. Og så Villads, ved vandet. Han råber meget. Det er sådan, han er glad.|Just one whole bottle. And then Villads, by the water. He shouts a lot. That is how he is happy.
Han grinede? Højt? Så er vi venner igen. Tyve år og én flaske. Tag den her, den er fra dengang, jeg var ung og troede, jeg skulle slås.|He laughed? Out loud? Then we are friends again. Twenty years and one bottle. Take this, it is from when I was young and thought I would be fighting.
En flaske i isen|A bottle in the ice
Find Halvors flasker i sneen|Find Halvor's bottles in the snow
Den er knust. Blækket er løbet ud i isen som en lille blå sø.|It is broken. The ink has run out into the ice like a small blue lake.
Den her er hel. Der står "Undskyld" uden på, med store bogstaver.|This one is whole. It says "Sorry" on the outside, in large letters.
Giv Halvors brev til Villads ved kysten|Give Halvor's letter to Villads by the coast
Fra Halvor? Den gamle torsk! Lever han? Hvad skriver han? "Dine net var fine nok." Fine nok!|From Halvor? The old cod! Is he alive? What does he write? "Your nets were good enough." Good enough!
Tyve år har han brugt på at skrive det! Ha! Sig, at hans gamle plads i båden er tom. Den har den været hele tiden.|Twenty years it took him to write that! Ha! Tell him his old seat in the boat is empty. It has been all along.
Han vil blive glad|He will be glad
Sig ikke noget! Nej, sig noget. Bare ikke i den tone.|Say nothing! No, say something. Just not in that key.
Bjerget synger hele tiden. De fleste hører det bare som vind.|The mountain sings all the time. Most people just hear it as wind.
Nu er sangen hel. Jeg sov for første gang i et år.|Now the song is whole. I slept for the first time in a year.
Kirstens mand hørte bjerget helt nede fra Gravmarken. Han må have haft gode ører.|Kirsten's husband heard the mountain all the way down on the Grave Fields. He must have had good ears.
Hvis alle klokker ringede på én gang, ville verden så stemme? Jeg spørger bare.|If all the bells rang at once, would the world be in tune? I am only asking.
Den manglende tone|The Missing Note
Bjerget synger en sang med syv toner. Jeg har skrevet dem alle sammen ned, undtagen én. Der, hvor den skulle være, er der bare et hul.|The mountain sings a song of seven notes. I have written them all down, except one. Where it should be, there is only a hole.
De hele krystaller husker resten. Rør ved tre af dem, og lyt med hånden. Så ved du, hvordan hullet lyder.|The whole crystals remember the rest. Touch three of them, and listen with your hand. Then you will know what the hole sounds like.
Og så skal du finde en, der kender den sidste tone. Jeg tror, det er en klokker. Det lyder som en klokker.|And then you must find someone who knows the last note. I think it is a bell ringer. It sounds like a bell ringer.
Du har varme hænder. Det er godt. Krystaller er generte.|You have warm hands. That is good. Crystals are shy.
Så lytter jeg til hullet lidt endnu. Det er næsten også musik.|Then I will listen to the hole a while longer. It is almost music too.
Tre krystaller og en klokker. Nynner du? Bliv ved med at nynne!|Three crystals and a bell ringer. Are you humming? Keep humming!
Vis mig den. Nej, syng den! Der! Der var den! Hører du bjerget? Det trækker vejret! Luk øjnene. Nu er der en tone i dig, som ingen kan tage.|Show it to me. No, sing it! There! There it was! Do you hear the mountain? It is breathing! Close your eyes. Now there is a note in you that nobody can take.
Syngende krystal|Singing crystal
Lyt til tre syngende krystaller|Listen to three singing crystals
To toner. De går opad, som et spørgsmål.|Two notes. They rise, like a question.
To mere. De svarer, men de svarer ikke helt.|Two more. They answer, but not quite.
De to sidste, og så stilhed. Du ved præcis, hvor lang den er.|The last two, and then silence. You know exactly how long it is.
Spørg klokkerens enke Kirsten på Gravmarken om den sidste tone|Ask Kirsten, the bell ringer's widow on the Grave Fields, for the last note
Nyn det igen. Ja. Ja, den kender jeg. Den nynnede min mand hver aften, når han gik op ad trappen til klokken.|Hum it again. Yes. Yes, I know that one. My husband hummed it every evening, on his way up the stairs to the bell.
Han sagde, at bjergene havde glemt slutningen, og at en eller anden måtte huske den for dem. Jeg troede, det var noget, han fandt på.|He said the mountains had forgotten the ending, and that someone had to remember it for them. I thought he was making it up.
Hør efter. Sådan her ender den.|Listen. This is how it ends.
Jeg tager den med hjem til bjerget|I will take it home to the mountain
Hallo! Hallo, hallo! Hørte du det? Det var kun mig, der sagde det første.|Hello! Hello, hello! Did you hear that? I only said the first one.
Jeg bærer ting op, og jeg bærer ting ned. Bjerget er ligeglad. Det er det, jeg kan lide ved det.|I carry things up, and I carry things down. The mountain does not care. That is what I like about it.
Hallo! Hør? Stille. Pragtfuldt.|Hello! Hear that? Quiet. Wonderful.
Jeg siger stadig godnat til det. Det svarer ikke. Det er sådan, det skal være.|I still say goodnight to it. It does not answer. That is how it should be.
Ekkoet, der svarede|The Echo That Answered
Alle råber hallo heroppe. Det gør man bare. Og ekkoet siger hallo igen.|Everyone shouts hello up here. You just do. And the echo says hello back.
I går råbte jeg hallo, og ekkoet sagde: "Hvem er der?"|Yesterday I shouted hello, and the echo said: "Who is there?"
Jeg løb. Men i nat hørte jeg det uden for teltet. Det øvede sig på mit navn. Find det, før det kan det ordentligt!|I ran. But last night I heard it outside the tent. It was practising my name. Find it before it learns it properly!
Der er støv af krystal, hvor det har gået. Og du, sig ikke dit navn højt.|There is crystal dust where it has walked. And listen, do not say your name out loud.
Nej? Nej? Hørte du? Det sagde det to gange!|No? No? Did you hear? It said it twice!
Følg støvet! Og hvis jeg kalder på dig, så er det måske ikke mig!|Follow the dust! And if I call for you, it may not be me!
Hallo? Hallo! Ingenting! Ingenting overhovedet! Åh, det er den bedste lyd, jeg har hørt! Den her fandt jeg, dér hvor det boede. Tag den, før den siger noget.|Hello? Hello! Nothing! Nothing at all! Oh, that is the best sound I have ever heard! I found this where it lived. Take it before it says something.
Følg sporet af krystalstøv|Follow the trail of crystal dust
Glitrende støv i trin, der er for lange til et menneske.|Glittering dust in strides too long for a person.
Hallo, siger nogen med din egen stemme.|Hello, says someone in your own voice.
Ekkoet|The Echo
Få Ekkoet til at tie|Silence the Echo
Den sjette vagt|The Sixth Watch
Sten uden sne|Stones Without Snow
Ildmoder|Mother of Fire
Ild, tæt på|Fire, up close
Gå helt ind i flokken, og lad ilden springe fra fjende til fjende.|Walk right into the pack and let the fire leap from foe to foe.
Løbeild|Wildfire
Dine slag brænder mere, og du gør 10 % mere skade mod det, der brænder. Dør en brændende fjende, springer ilden videre til tre andre.|Your hits burn more, and you deal 10% more damage to anything that burns. When a burning foe dies, the fire leaps to three others.
Ildfugl|Firebird
En fugl af ild flyver gennem fjenderne og hjem til dig igen. Den rammer på begge ture og sætter ild til jorden.|A bird of fire flies through your foes and home to you again. It hits both ways and sets the ground on fire.
Bålet går|The Walking Pyre
Du bliver selv til ild i otte sekunder. Alt i nærheden brænder, du løber hurtigere og tager halvt så meget skade. Til sidst springer bålet.|You become fire for eight seconds. Everything near you burns, you run faster and take half as much damage. At the end, the pyre explodes.
Stormvinter|Winterstorm
Is og lyn, på afstand|Ice and lightning, from afar
Bliv på afstand. Frys dem først, og lad så lynet knuse dem.|Keep your distance. Freeze them first, then let the lightning shatter them.
Statisk kulde|Static Cold
Dine almindelige skud køler, og du gør 10 % mere skade mod kolde fjender. Rammer et lyn en kold fjende, springer isen og river alle omkring den.|Your basic shots chill, and you deal 10% more damage to cold foes. When lightning hits a cold foe, the ice bursts and tears at everyone around it.
Lynkrystal|Storm Crystal
En krystal af is vokser op og fryser alle omkring den. Så slår lynet ned i den, og den springer.|A crystal of ice grows up and freezes everyone around it. Then lightning strikes it, and it shatters.
Den hvide storm|The White Storm
En snestorm følger dig i otte sekunder. Den gør alle langsomme, og lynene slår ned i dem. Til sidst fryser alt til.|A blizzard follows you for eight seconds. It slows everyone, and lightning strikes them. At the end, everything freezes.
Hvirvlen flyver frem, bliver stående og trækker fjenderne ind. Du heles, når den rammer.|The whirl flies out, stays there and pulls your foes in. You heal when it hits.
Dolkene flyver ud til alle sider og kommer hjem igen. Hver dolk, du griber, giver mana.|The daggers fly out in every direction and come home again. Each dagger you catch gives mana.
Stormen jager selv, trækker fjenderne ind og varer længere for hvert drab.|The storm hunts on its own, pulls foes in and lasts longer with every kill.
En skygge bliver stående og eksploderer, og dræber du en fjende, kan du springe igen.|A shadow stays behind and explodes, and if you kill a foe you can leap again.
Tre bølger efter hinanden, og hver af dem fryser fjenderne fast.|Three waves in a row, and each of them freezes your foes in place.
To tvillinger, som begge gør dine andre evner efter.|Two twins that both copy your other skills.
Stødet løber som en bølge gennem jorden, og skjoldet flyver ud og springer mellem fjenderne.|The bash runs through the ground as a wave, and the shield flies out and bounces between foes.
Tre stormløb lige efter hinanden, og hvert af dem efterlader et spor af ild.|Three charges in a row, and each leaves a trail of fire.
En lang, brændende revne åbner sig, og jorden ryster tre gange mere, hvor du slog.|A long, burning rift opens, and the ground shakes three more times where you struck.
Viet jord brænder og heler dig, mens tre sole kredser om dig.|Consecrated ground burns and heals you while three suns circle around you.
To riddere af lys rejser sig, og fjenderne stivner, mens du heles for hver af dem.|Two knights of light rise, and your foes stiffen while you heal for each of them.
Søjlerne marcherer ud i et kors, og jorden bliver ved med at brænde bag dem.|The pillars march out in a cross, and the ground keeps burning behind them.
En stor, langsom sol ruller fremad, kaster ildkugler efter fjenderne og springer til sidst i otte mere.|A large, slow sun rolls forward, throws fireballs at your foes and bursts into eight more at the end.
Tre meteorer falder, og hver af dem efterlader et krater af lava.|Three meteors fall, and each leaves a crater of lava.
Ilden følger med dig, og fjenderne bliver trukket sammen, hvor den falder.|The fire follows you, and foes are pulled together where it falls.
Fjenderne fryser helt fast, og tolv istapper skyder ud fra dig.|Your foes freeze solid, and twelve icicles shoot out from you.
En kugle af lyn driver fremad, og hvert lyn fra den springer to gange videre.|A ball of lightning drifts forward, and every bolt from it leaps on twice.
Kulden følger dig, fryser dem fast, der er tæt på, og sprænges til sidst.|The cold follows you, freezes those who are close and bursts at the end.
Et kæmpe skelet slår i jorden, og to skeletskytter skyder bag det.|A giant skeleton pounds the ground, and two skeleton archers shoot from behind it.
Tre spyd på én gang, og hver fjende, de rammer, sender splinter videre.|Three spears at once, and every foe they hit sends splinters onward.
Knogler kredser om dig, og et fængsel holder fjenderne og falder sammen om dem.|Bones circle around you, and a prison holds your foes and collapses on them.
Leen svinger hele vejen rundt og flyver så ud og hjem igen.|The scythe swings all the way around, then flies out and home again.
Du heles af de forbandede, og dør en af dem, springer forbandelsen videre.|You heal from the cursed, and when one of them dies the curse leaps on.
En stor grav følger dig og trækker alle ind i sig.|A large grave follows you and pulls everyone into it.
En golem og to faldne rejser sig. Golemen eksploderer, når den falder.|A golem and two of the fallen rise. The golem explodes when it falls.
Dør nogen af braget, eksploderer de også, og hvert brag efterlader en grøn sky.|If the blast kills, those explode too, and every blast leaves a green cloud.
Pilene drejer selv efter fjenderne og springer i stumper, når de rammer.|The arrows turn after foes by themselves and burst into shards when they hit.
Pilen eksploderer i den første, den rammer, og sender lyn videre fra alle i braget.|The arrow explodes in the first foe it hits and sends lightning onward from everyone in the blast.
Brændende pile falder omkring dig, hvor du end går.|Burning arrows fall around you wherever you go.
Tre små miner, der fryser alle omkring dem, når de springer.|Three small mines that freeze everyone around them when they go off.
Du kan springe to gange i træk, og der ligger en fælde begge steder.|You can jump twice in a row, and a trap lies in both places.
Falken flyver rundt om dig, mens en falk mere jager.|The falcon flies around you while a second falcon hunts.
Røg skjuler dig, og tre åndefalke jager med.|Smoke hides you, and three spirit falcons hunt with you.
Vælg din vej|Choose your path
Vejens evne|Your path's skill
Begge former|Both forms
Vejens ultimative evne|Your path's ultimate
Mesterpoint|Mastery points
Læg den på en knap under Evner|Put it on a button under Skills
Begge former på én gang|Both forms at once
Du er nået til toppen|You have reached the top
Fra nu af giver erfaring mesterpoint|From now on, experience gives mastery points
Ny evne: {0}|New skill: {0}
Vælg {0}|Choose {0}
En af dine evner kan få begge sine former på én gang. Tryk på dit billede, og vælg den|One of your skills can have both its forms at once. Tap your picture and choose it
Du er klar til at vælge din vej. Tryk på dit billede, og se de to veje|You are ready to choose your path. Tap your picture and see the two paths
Din vej|Your path
Ingen af dine evner har rang {0} endnu.|None of your skills has rank {0} yet.
niveau {0}|level {0}
Skiftes i lejren|Changed in camp
Skift for {0} guld|Change for {0} gold
Begge på én gang|Both at once
{0} af {1} brugt|{0} of {1} used
Flyttes hertil fra {0}.|Moves here from {0}.
Begge|Both
Pointene gælder stadig, og der kommer flere efter niveau {0}|The points still count, and more come after level {0}
Mesterskab {0}. Pointene gælder stadig, og der kommer flere efter niveau {1}.|Mastery {0}. The points still count, and more come after level {1}.
Test: se de nye monstre|Test: see the new monsters
Test: se nedgangene|Test: see the entrances
Nedgange|Descents
Veje til andre lande|Roads to other lands
Gå selv ind, hvis du vil se, hvor den fører hen|Walk in if you want to see where it leads
Test: se slutningen|Test: watch the ending
Mild slutning|Gentle ending
Du hjalp alle, du mødte|You helped everyone you met
Hård slutning|Harsh ending
Du tog alt for dig selv|You took everything for yourself
Blandet slutning|Mixed ending
Lidt af hvert, og noget gik du forbi|A bit of each, and some you passed by
Gik forbi|Passed by
Eller vælg selv svarene herunder.|Or pick the answers yourself below.
Se slutningen med mine valg|Watch the ending with my choices
Tryk på en udgave for at se den. Du ser den med en testhelt, og intet bliver gemt. Din egen helt venter uændret.|Tap a version to watch it. You watch it with a test hero, and nothing is saved. Your own hero waits unchanged.
Test: den store kyst|Test: the big coast
Test: den nye Gravmark|Test: the new Grave Fields
Test: den nye skov|Test: the new forest
Test: den nye Slaggemark|Test: the new Slag Fields
Test: det nye Hvidvidden|Test: the new White Waste
Test: den nye Sangskov|Test: the new Singing Wood
Test: den nye Tågemose|Test: the new Mistmire
Test: det nye store sand|Test: the new Great Sand
Test: det nye Vindeby|Test: the new Windham
Test: de nye Krystaltinder|Test: the new Crystal Peaks
Tryk på det lille kort for at se hele landet|Tap the small map to see the whole land
{0} står lige ved siden af dig|{0} is right beside you
Vaks, Samira, Vips og Lærke|Rusty, Samira, Vips and Lærke
Nu ser du mig!|Now you see me!
Blink, og du er død!|Blink, and you're dead!
For langsomme. Alle sammen.|Too slow. All of you.
Hvem er den næste?|Who's next?
Jeg bløder. Lad os få det overstået.|I'm bleeding. Let's get this over with.
Ikke her. Ikke sådan her.|Not here. Not like this.
Åh, du skal med mig.|Oh, you are coming with me.
Nogen døde for den her. Heldigt for mig.|Somebody died for this one. Lucky me.
De store falder på samme måde.|The big ones fall the same way.
Alle har et blødt punkt. Jeg finder dit.|Everyone has a soft spot. I'll find yours.
Du hørte mig ikke komme. Det gør de aldrig.|You didn't hear me coming. They never do.
Hvad sagde jeg? Et blødt punkt.|What did I say? A soft spot.
Ned med dig.|Down you go.
Hurtigere. Jeg kan mærke det.|Faster. I can feel it.
Hør klokken!|Hear the bell!
Fald på knæ!|Fall to your knees!
Muren står endnu!|The wall still stands!
Kom bare! Alle sammen!|Come on, then! All of you!
Jeg står stadig op!|I'm still standing!
Så hårdt slår du altså.|So that's how hard you hit.
Godt stål. Det skal bæres med ære.|Good steel. It should be carried with honour.
Nogen passede godt på den her.|Someone took good care of this.
Du kommer ikke forbi mig.|You will not get past me.
Jeg har begravet større end dig.|I have buried bigger than you.
Løft dit våben. Jeg slår ingen bagfra.|Raise your weapon. I strike no one from behind.
Hvil nu. Det er forbi.|Rest now. It's over.
Endnu en grav at passe.|One more grave to tend.
Skjoldet føles lettere.|The shield feels lighter.
Lad himlen brænde!|Let the sky burn!
Aske til aske!|Ashes to ashes!
Nogen skal feje op efter mig.|Someone will have to sweep up after me.
Var det varmt nok?|Was that warm enough?
Ilden er ved at gå ud!|The fire is going out!
Hold dem væk fra mig!|Keep them away from me!
Den gløder jo. Den er min.|Look, it glows. It's mine.
Sikke en smuk lille ting.|What a beautiful little thing.
Du ser ud til at kunne brænde.|You look like you would burn.
Jeg er blevet brændt før. Nu er det din tur.|I have been burned before. Now it's your turn.
Store ord. Er du også brændbar?|Big words. Do you burn as well?
Og så var der kun aske.|And then there was only ash.
Du brændte længere end de fleste.|You burned longer than most.
Den brænder klarere nu.|It burns brighter now.
Op med jer! Alle sammen!|Up with you! All of you!
De døde går med mig!|The dead walk with me!
Tak. Jeg manglede folk.|Thank you. I was short of men.
Læg jer ned. Eller rejs jer igen.|Lie down. Or get up again.
Ikke endnu. Jeg har ikke gravet min egen.|Not yet. I haven't dug my own.
Så tæt på plejer jeg ikke at stå.|I don't usually stand this close.
Den døde får ikke brug for den.|The dead man won't be needing it.
Man finder altid noget, når man graver.|You always find something when you dig.
Jeg skal bruge en større kiste.|I'm going to need a bigger coffin.
Jeg har allerede taget mål af dig.|I have already measured you.
Du har mange sjæle. Dem tager jeg med.|You have so many souls. I'll be taking those.
Seks fod ned. Måske syv.|Six feet down. Maybe seven.
Velkommen i flokken.|Welcome to the flock.
De hører mig tydeligere nu.|They hear me more clearly now.
Slip dem alle løs!|Let them all fly!
Se op!|Look up!
Ingen slipper væk!|No one gets away!
Jeg ramte dem alle. Talte du?|I hit every one. Were you counting?
Jeg må have afstand!|I need some distance!
Den ramte. Det sker ikke igen.|That one hit. It won't happen again.
Falken så den først.|The falcon saw it first.
Godt fund. Den tager vi.|Good find. We're taking it.
Stort mål. Svært at ramme ved siden af.|Big target. Hard to miss.
Jagten er slut. Der står du.|The hunt is over. There you are.
Falken er sulten, og du er langsom.|The falcon is hungry, and you are slow.
Rent skud.|Clean shot.
Godt bytte. Kom, lad os gå videre.|Good prey. Come, let's move on.
Jeg ser længere nu.|I can see farther now.
Hænderne og brystet kan slås i stykker|The hands and the chest can be broken
Mød: {0}|Meet: {0}
{0} står lige foran dig|{0} is right in front of you
Du kan ikke dø, og intet bliver gemt|You cannot die, and nothing is saved
De står stille, til du slår|They stand still until you strike
Du spiller med en testhelt, der ikke kan dø, og intet bliver gemt. Din egen helt venter uændret.|You play a test hero that cannot die, and nothing is saved. Your own hero waits unchanged.
Test: spring til et niveau|Test: jump to a level
Testhelt på niveau {0}|Test hero at level {0}
Test: ting til terningen|Test: items for the cube
Test: ravnens bonus|Test: the raven's bonus
Test: ravnens daglige bonus|Test: the raven's daily bonus
Du spiller med en testhelt, og intet bliver gemt. Tryk på en dag, så flyver ravnen ind med det, den har med den dag. Din egen bonus er urørt.|You are playing a test hero, and nothing is saved. Tap a day, and the raven flies in with what it brings that day. Your own bonus is untouched.
Alle syv dage i streg|All seven days in a row
Med en glemt dag undervejs|With a skipped day along the way
Du glemte en dag|You skipped a day
Fra dag 5 tilbage til dag 4|From day 5 back to day 4
Næste dag|Next day
Efter den, du lige har taget|After the one you just took
Heltens niveau|The hero's level
Mit eget|My own
Dag {0}|Day {0}
Test: din egen kiste|Test: your own chest
Du har guld til al pladsen|You have gold for all the space
Ting til terningen|Items for the cube
Din egen helt venter uændret|Your own hero waits unchanged
Som før|As before
Intet nyt endnu|Nothing new yet
Ny ultimativ|New ultimate
Niveau {0}: ny ultimativ evne|Level {0}: new ultimate
Niveau {0}: ny evne|Level {0}: new skill
Den er ladet op. Tryk på knappen, der lyser|It is charged. Tap the glowing button
Tryk på knappen, der lyser|Tap the glowing button
Tryk på knappen, der lyser. Før lå {0} der|Tap the glowing button. It used to hold {0}
Tryk på dit billede, og se de to veje|Tap your picture to see the two paths
Tryk på dit billede, og vælg evnen|Tap your picture and choose the skill
Begge former til en evne mere|Both forms for one more skill
Ny ultimativ: {0}|New ultimate: {0}
Du spiller med en testhelt, og intet bliver gemt. Din egen helt venter uændret. Du lander ved en flok, der står stille, til du slår, og testhelten husker sin vej.|You play a test hero, and nothing is saved. Your own hero waits unchanged. You land by a pack that stands still until you strike, and the test hero remembers its path.
Vælg en evne, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Choose a skill that gets both its forms at once. Until now you could only have one. You can move it in camp.
Vælg to evner, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Choose two skills that get both their forms at once. Until now you could only have one. You can move it in camp.
Begge former igen|Both forms again
Helt|Hero
Udgave {0}|Version {0}
Spillet er opdateret|The game has been updated
På nu, niveau {0}|Worn now, level {0}
Ny, niveau {0}|New, level {0}
I tasken, niveau {0}|In the bag, level {0}
I kisten, niveau {0}|In the chest, level {0}
På dig|On you
Virker altid|Always active
Ventetid {0} sek.|Cooldown {0} s
Koster ikke mana. Ventetiden er kortere, når du parerer|Costs no mana. The cooldown is shorter when you parry
Askevogterens|Ash Warden's
Dybets hviskende|Deep Whisperer's
Dagmar|Dagmar
Joar|Joar
Halfred|Halfred
Merete|Merete
Terkel|Terkel
Du bandt hende op|You untied her
Giver op|Surrenders
Holder øje med vejen|Watches the road
På vej hjem|On the way home
Der er lys i vinduerne på Gravmarken. Nogen er begyndt at kalde det hjem.|There is light in the windows of the Grave Fields. Someone has started calling it home.
Abbeden er kommet i jorden. Jeg gravede selv, og jeg gravede dybt.|The abbot is in the ground. I dug it myself, and I dug it deep.
De siger, at du gik ind i klostret alene. Jeg turde ikke engang gå hjem alene.|They say you walked into the monastery alone. I didn't even dare walk home alone.
I nat sov jeg hele natten. Nu, hvor Morvar er væk, er klokken bare en klokke igen.|I slept all night. Now that Morvar is gone, the bell is just a bell again.
Vandet er klart, efter at abbeden faldt. Jeg kan se fiskene. De kan også se mig.|The water has been clear since the abbot fell. I can see the fish. They can see me too.
Fårene sover liggende nu. Det har de ikke gjort, så længe Morvar levede.|The sheep sleep lying down now. They never did that while Morvar lived.
Da kæmpen væltede, sprang to af mine grave op. Jeg klager ikke. Jeg siger det bare.|When the giant went down, two of my graves popped open. I'm not complaining. I'm just saying.
Kæmpen gik hen over min mark hvert efterår. I år kan jeg så noget.|The giant walked across my field every autumn. This year I can plant something.
Var det dig, der var nede i Rugehulen? Der er ikke flere ben i mit net.|Was that you down in the Brood Cave? There are no more legs in my net.
Der er ingen, der hvisker mere. Nu må jeg selv holde gang i samtalen.|Nobody whispers any more. Now I have to keep the conversation going myself.
Jeg er begyndt på din grav tre gange nu. Hver gang rejser du dig. Bliv endelig ved med det.|I've started on your grave three times now. Every time, you get up again. Please keep doing that.
Du er faldet det samme sted igen og igen. Det sted er ikke klogere end dig. Det er bare mere tålmodigt.|You have fallen in the same place again and again. That place is no wiser than you. It is only more patient.
Du bliver ved med at falde det samme sted. Gå udenom, eller kom stærkere igen. Begge dele er i orden.|You keep falling in the same place. Go around it, or come back stronger. Either is fine.
Jeg kan lugte røgen, før du når porten. Du er glad for ild.|I can smell the smoke before you reach the gate. You are fond of fire.
Al den ild. Du skulle have været smed.|All that fire. You should have been a smith.
Der var rim på sporet bag dig. Så ved jeg, hvem der har gået der.|There was frost on the trail behind you. That tells me who walked there.
Mine tænger synger, når du går forbi. Hold de lyn uden for smedjen.|My tongs sing when you walk past. Keep that lightning out of the smithy.
Din skygge kom ind ad porten før dig. Den har lettere trin, end du har.|Your shadow came through the gate before you did. It has a lighter step than you.
Folk siger, at de døde følger efter dig. Bare de også betaler.|People say the dead follow you around. As long as they pay, too.
Den klinge er slidt på begge sider. Du skærer hurtigere, end du tænker.|That blade is worn on both sides. You cut faster than you think.
Jeg kan høre dig helt ude fra skoven. Det lyder, som om nogen vælter huse.|I can hear you all the way from the forest. It sounds like someone knocking down houses.
Jeg fandt elleve af dine pile i dag. De ti sad, hvor de skulle.|I found eleven of your arrows today. Ten of them were where they should be.
Der bliver varmt i mit ansigt, når du løfter hånden. Det er længe siden, jeg har mærket lys.|My face grows warm when you raise your hand. It has been a long time since I felt light.
Du gav Morvar fred. Jeg har bedt for jer begge to.|You gave Morvar peace. I have prayed for you both.
Du tog Morvars kraft. Jeg kan høre ham i dine skridt.|You took Morvar's power. I can hear him in your footsteps.
En af Morvars vagter hilste på mig i dag. Han sagde, at du lod ham gå.|One of Morvar's guards greeted me today. He said you let him go.
Der stod en mand ved porten i nat. Han spurgte, hvem der slog hans bror ihjel.|There was a man at the gate last night. He asked who killed his brother.
Dagmar. Sådan hedder jeg. Husk det, for jeg husker dit ansigt.|Dagmar. That's my name. Remember it, because I will remember your face.
Du bandt mig op. Nu er det min tur. Når ringen er rød, så gå ud af den. Når den er væk, så slå til. Og tag de her med.|You untied me. Now it's my turn. When the ring is red, step out of it. When it's gone, strike. And take these with you.
Jeg nåede aldrig at sige ordentligt tak. Den her lå under stenen sammen med mig. Den er din.|I never got to thank you properly. This lay under the stone with me. It's yours.
Jeg lå på den sten i to dage. Nu sover jeg på siden.|I lay on that stone for two days. Now I sleep on my side.
Hvis du finder flere bundet derude, så send dem herhen. Jeg har suppe.|If you find more people tied up out there, send them here. I have soup.
Jeg tæller dem, der kommer hjem. Du er altid nummer ét.|I count the ones who come home. You are always number one.
Vi er på vej hjem. Jeg havde glemt, hvor kort der egentlig er.|We're on our way home. I had forgotten how short the walk really is.
Se, der er lys i vinduet. Det er mit vindue.|Look, there's light in the window. That's my window.
Jeg går på vejen om aftenen nu. Bare fordi jeg kan.|I walk the road in the evening now. Just because I can.
Før løb vi her. Nu går vi. Det er dig, vi kan takke for det.|We used to run here. Now we walk. We have you to thank for that.
Jeg holder øje med vejen. Det er ærligt arbejde.|I keep an eye on the road. It's honest work.
Vi er lige nu. Men jeg bliver her alligevel.|We're even now. But I'm staying anyway.
Vagten, der gav op|The guard who gave up
Nok! Jeg smider sværdet. Jeg tog abbedens mønt, fordi min bror skulle have mad. Gør, hvad du vil.|Enough! I'm dropping the sword. I took the abbot's coin because my brother had to eat. Do what you want.
Han husker det|He will remember
Fæld ham|Strike him down
Guld og hans udstyr|Gold and his gear
Så går jeg. Hvis det en dag ser sort ud for dig, så se dig over skulderen.|Then I'll go. If things ever look dark for you, look over your shoulder.
Du lod Joar gå.|You let Joar go.
Joar kom, da du var omringet, og kæmpede ved din side. Nu holder han øje med vejen på Gravmarken.|Joar came when you were surrounded and fought by your side. Now he watches the road on the Grave Fields.
Halfred. Sig det ikke til Halfred.|Halfred. Don't tell Halfred.
Du fældede Joar, efter at han havde smidt sværdet.|You struck Joar down after he had dropped his sword.
Hans bror Halfred ledte efter dig på Gravmarken og fandt dig.|His brother Halfred searched for you on the Grave Fields and found you.
Joar havde en bror. Det skulle du have spurgt ham om.|Joar had a brother. You should have asked him about that.
Nu er der ingen tilbage, der leder efter nogen.|Now there is no one left looking for anyone.
Du lod mig gå. Så nu går jeg ikke!|You let me go. So now I'm not leaving!
Joar, abbedens vagt|Joar, the Abbot's Guard
Halfred, Joars bror|Halfred, Joar's Brother
Joar kæmper ved din side|Joar fights by your side
Builds|Builds
Build {0}|Build {0}
Gem alt det udstyr og alle de evner, du bruger nu. Så kan du altid skifte tilbage med ét tryk. Tingene kan ikke sælges eller smadres imens.|Save all the gear and every skill you are using now. Then one tap always brings it back. The items cannot be sold or scrapped meanwhile.
Gem her|Save here
Gem igen|Save again
I brug|In use
I brug, men ændret|In use, but changed
Gemt|Saved
Skift|Switch
Skift tilbage|Switch back
Ikke, før din ultimative evne er slut|Not until your ultimate skill ends
Ikke midt i en kamp|Not in the middle of a fight
Din vej skiftes i lejren|Your path is changed in camp
er væk|is gone
ligger i kisten|is in the chest
ligger på våbenvæggen|is on the weapon wall
ligger hos din svend|is with your companion
{0} ting er ikke i tasken|{0} items are not in your bag
I et build|In a build
Den hører til et af dine builds|It belongs to one of your builds
Den ting hører til et af dine builds, så Brok rører den ikke.|That item belongs to one of your builds, so Brok will not touch it.
Den sorte terning|The Black Cube
Læg gamle ting i den ved bålet i lejren, og prøv dig frem|Put old items in it by the fire in camp, and see what happens
Læg noget i den|Put something in it
Den er kold|It is cold
Terningen er kold|The cube is cold
Tre søskende|Three Siblings
Tre søskende deler én plads på kroppen. Kun én går derfra, og hun er den stærkeste.|Three siblings share one place on the body. Only one walks away, and she is the strongest.
Tre ting til samme plads bliver til én på dit niveau, som regel et trin bedre. Tre gule kan blive til noget legendarisk.|Three items for the same slot become one at your level, usually a step better. Three yellow ones can become something legendary.
Fem blå|Five Blue
Fem blå, som ingen vil have, ved tilsammen, hvor nogen har gravet.|Five blue ones nobody wants know, between them, where someone has been digging.
Fem magiske ting bliver til et skattekort.|Five magic items become a treasure map.
Du har allerede fem skattekort. Grav dem op først.|You already have five treasure maps. Dig them up first.
Fem farver|Five Colours
Rød, blå, gul, grøn og violet. Når de ligger sammen i mørket, begynder de at tale.|Red, blue, yellow, green and violet. When they lie together in the dark, they begin to speak.
Én af hver af de fem ædelsten bliver til en rune.|One of each of the five gems becomes a rune.
En hel kriger|A Whole Warrior
Våben, hoved, krop, hænder og fødder, alle gule. Så rejser der sig én med et navn.|Weapon, head, body, hands and feet, all yellow. Then one rises that has a name.
Et våben, en hjelm, en brynje, handsker og støvler, alle sjældne, bliver til en del af et sæt. Helst et, du er i gang med.|A weapon, a helmet, armour, gloves and boots, all rare, become a piece of a set. Preferably one you have started.
Tvillinger|Twins
To ens dele af det samme sæt. Den ene går ud for at finde den, der mangler.|Two of the same piece from the same set. One goes out to find the one that is missing.
To ens dele fra et sæt bliver til en af de dele, du mangler.|Two of the same set piece become one of the pieces you are missing.
Et hul mere|One More Socket
To ens runer bider sig ind i det, Brok siger er for småt at bore i.|Two runes of a kind bite into what Brok says is too small to drill.
En ring, et smykke, handsker eller støvler og to ens runer: tingen får et hul til en ædelsten eller en rune. Kun ét hul i hver.|A ring, an amulet, gloves or boots and two of the same rune: the item gets a socket for a gem or a rune. Only one socket each.
En gammel ven|An Old Friend
Du er vokset fra den. Giv den en rune og en sten uden revner, så følger den med dig igen.|You have outgrown it. Give it a rune and a stone without cracks, and it will walk with you again.
En grøn eller orange ting, der er mindst tre niveauer bagud, en rune og en klar eller fejlfri ædelsten: tingen kommer op på dit niveau og beholder alt, der er arbejdet på den.|A green or orange item at least three levels behind, a rune and a clear or flawless gem: the item rises to your level and keeps all the work done on it.
Regnbuen|The Rainbow
Blå, gul, grøn og orange. Én af hver, og himlen åbner sig.|Blue, yellow, green and orange. One of each, and the sky opens.
En magisk, en sjælden, en fra et sæt og en legendarisk ting bliver til en legendarisk ting, du ikke har.|A magic, a rare, a set and a legendary item become a legendary item you do not have.
Samme navn|Same Name
To med det samme navn. Den ene husker, hvem den var i gamle dage.|Two with the same name. One of them remembers who it was in the old days.
To legendariske ting med samme navn bliver til én, der er ældgammel og en tredjedel stærkere. Den bedste af de to bliver.|Two legendary items with the same name become one that is ancient and a third stronger. The better of the two remains.
De tre ældste|The Three Eldest
Tre orange med hvert sit navn går ind. Én kommer ud, og den er ældre end dem alle.|Three orange ones, each with its own name, go in. One comes out, and it is older than them all.
Tre forskellige legendariske ting bliver til en ældgammel, du ikke har.|Three different legendary items become an ancient one you do not have.
Den venter på mere.|It is waiting for more.
Kold. De her hører ikke sammen.|Cold. These do not belong together.
Den bliver lun. Der mangler noget.|It is getting warm. Something is missing.
Den brænder. Luk den.|It is burning. Close it.
Den drejer|It is turning
Tingene kommer ikke ud igen.|The items will not come out again.
Luk terningen|Close the cube
Tag ud|Take out
Vis det nu|Show it now
Læg noget nyt i|Put in something new
Tag den på|Put it on
Stenene, der sad i det gamle, ligger i din pung.|The stones from the old items are in your pouch.
Tasken er tom. Ting, du har på, kan ikke lægges i.|Your bag is empty. Items you are wearing cannot be put in.
I et build. Den kan ikke lægges i|In a build. It cannot be put in
Låst. Den kan ikke lægges i|Locked. It cannot be put in
Tryk på en ting for at lægge den i.|Tap an item to put it in.
Du mangler noget|Something is missing
Læg i|Put in
Kom igen, når du er på niveau {0}|Come back when you are level {0}
Den rører på sig, men den venter, til du er på niveau {0}.|It stirs, but it is waiting until you are level {0}.
Siden er stadig glat. Kom igen på niveau {0}.|This side is still smooth. Come back at level {0}.
{0} er bedre end det, du har på.|{0} is better than what you are wearing.
{0} er bedre end det, din svend har på.|{0} is better than what your companion is wearing.
Ny opskrift, {0} af {1}|New recipe, {0} of {1}
Gåder {0} af {1}|Riddles {0} of {1}
Der er et kryds på {0}. Stil dig på krydset for at grave.|There is a cross on {0}. Stand on the cross to dig.
Fiskested|Fishing Spot
Fisk her|Fish here
Træk op!|Reel in!
Skalle|Roach
Aborre|Perch
Gedde|Pike
Suder|Tench
Ål|Eel
Malle|Catfish
Sild|Herring
Torsk|Cod
Havkat|Wolffish
Sandkarpe|Sand Carp
Solaborre|Sun Perch
Oasemalle|Oasis Catfish
Løje|Bleak
Ørred|Trout
Laks|Salmon
Karusse|Crucian Carp
Mudderål|Mud Eel
Kæmpemalle|Giant Catfish
Sælg {0} fisk for {1} guld|Sell {0} fish for {1} gold
{0} fisk til Ylva for {1} guld|{0} fish for Ylva worth {1} gold
Alt|All
Vis i tasken|Show in bag
Rør skærmen|Touch the screen
Der er ikke kommet noget nyt, siden du sidst så i tasken.|Nothing new has come in since you last looked in your bag.
Du har ikke noget af den slags i tasken.|You have nothing of that kind in your bag.
Dine fisk|Your fish
Andre fisk|Other fish
Ylva i lejren køber dem alle for {0} guld. De fylder ikke i tasken.|Ylva in camp buys them all for {0} gold. They take no room in your bag.
Vagn|Vagn
Aslaug|Aslaug
Mette|Mette
Frida|Frida
Rolf|Rolf
Sølva|Solva
Villum|Villum
Kresten|Kresten
Abelone|Abelone
Husker dig|Remembers you
Test: verden, der husker dig|Test: the world that remembers you
Du spiller med en testhelt, og intet bliver gemt. Din egen helt venter uændret. Tag hvert land fra venstre: mød personen, se de to følger, og se landet bagefter.|You are playing a test hero, and nothing is saved. Your own hero waits unchanged. Take each land from the left: meet the person, see both consequences, and see the land afterwards.
Landet bagefter|The land afterwards
Efter at landets herre er faldet|After the land's lord has fallen
Fylder dit bælte|Fills your belt
Manden i snaren|The Man in the Snare
Grin bare. Jeg satte selv den snare, og jeg glemte hvor. Den holder. Det gør mine altid.|Go on, laugh. I set that snare myself, and I forgot where. It's holding. Mine always do.
Skær ham fri|Cut him loose
Han kender alle fugle|He knows every bird
Tak. Fuglene her fortæller mig alt. Nu fortæller de også dig det.|Thank you. The birds here tell me everything. Now they'll tell you too.
Du skar snaresætteren fri.|You cut the snare setter loose.
Vagns fugle leder for dig i Sangskoven: Alle kister står på kortet fra starten.|Vagn's birds search the Singing Wood for you: every chest is on the map from the start.
Tag hans fangst|Take his catch
Guld og et godt skind|Gold and a good hide
Så gå. Men se dig godt for. Jeg har sat flere, end jeg kan huske.|Go, then. But watch your step. I've set more of them than I can remember.
Du tog fangsten og lod ham hænge.|You took the catch and left him hanging.
Vagn kom selv ned. Han ventede ved vejen i Sangskoven med sine venner.|Vagn got himself down. He waited by the road in the Singing Wood with his friends.
Vagns fugle har set efter|Vagn's birds have been looking
Alle kister står på kortet|Every chest is on the map
Vagn, der kom ned igen|Vagn, Who Came Back Down
Hører du dem? De siger, hvor kisterne er. De siger også, at du går for tungt.|Do you hear them? They're saying where the chests are. They also say you walk too heavily.
Der var du! Det tog mig to dage at komme ned. Jeg brugte dem på at tænke på dig.|There you are! It took me two days to get down. I spent them thinking about you.
Du gik lige i den. Nej, vent. Det var mig igen.|You walked right into it. No, wait. That was me again.
Stenen uden navn|The Stone Without a Name
Kan du se mig? Der står intet navn på min sten. Jeg hed Aslaug. Jeg tror nok, at jeg hed Aslaug.|Can you see me? There is no name on my stone. I was called Aslaug. I think I was called Aslaug.
Rids hendes navn|Carve her name
Så er hun husket|Then she is remembered
Aslaug. Der står det. Så glemmer jeg heller ikke dig.|Aslaug. There it is. Then I won't forget you either.
Du ridsede Aslaugs navn i stenen.|You carved Aslaug's name into the stone.
Aslaug går med dig i Den døde skov. Når du er ved at falde, løfter hun dig op, én gang for hvert besøg.|Aslaug walks with you in the Dead Forest. When you are about to fall, she lifts you up, once per visit.
Tag ringen|Take the ring
Den ligger på stenen|It lies on the stone
Den ring var det eneste, jeg kunne huske.|That ring was the only thing I could remember.
Du tog ringen fra stenen uden navn.|You took the ring from the stone without a name.
Aslaug ledte efter sin ring. Hun fandt dig.|Aslaug searched for her ring. She found you.
Aslaug løfter dig op|Aslaug lifts you up
Aslaug, som ingen husker|Aslaug, Whom No One Remembers
Jeg går ved siden af dig herinde. Du kan ikke høre mig, men det gør skoven.|I walk beside you in here. You can't hear me, but the forest can.
Ikke endnu. Der er ikke plads til dit navn her.|Not yet. There is no room for your name here.
Du har noget på fingeren. Det er mit. Det er alt det, der er mig.|You have something on your finger. It's mine. It's all that is left of me.
Nu kan jeg ikke engang huske, hvorfor jeg var vred.|Now I can't even remember why I was angry.
Mette og kisten|Mette and the Chest
Stå ikke bare der! Mosen har mit ene ben, og min kiste har det andet. Du når kun at trække én af os op!|Don't just stand there! The bog has one of my legs, and my chest has the other. You only have time to pull one of us out!
Træk Mette op|Pull Mette out
Kisten synker|The chest sinks
Der røg ti års varer. Men jeg har benet endnu. Kom forbi, så giver jeg en flaske.|There go ten years of goods. But I still have the leg. Stop by, and the bottle's on me.
Du trak Mette op og lod kisten synke.|You pulled Mette out and let the chest sink.
Mette har en bod ved vejen i Tågemosen. Hun fylder dit bælte, når du har kæmpet for det.|Mette has a stall by the road in the Mistmire. She fills your belt when you have fought for it.
Træk kisten op|Pull the chest out
Den er tung af guld|It is heavy with gold
Kisten? Du tager kisten?|The chest? You're taking the chest?
Du trak kisten op og lod mosen beholde Mette.|You pulled the chest out and let the bog keep Mette.
Mosen gav Mette tilbage. Hun ventede på dig ved vejen i Tågemosen.|The bog gave Mette back. She waited for you by the road in the Mistmire.
Mette fra mosen|Mette of the Bog
Her. Drik den ikke på én gang. Jo, gør bare det. Det er derfor, de er små.|Here. Don't drink it all at once. Actually, do. That's why they're small.
Dit bælte er jo fuldt. Kom igen, når du har slået på noget.|Your belt is full. Come back when you've hit something.
Jeg har fået en ny kiste. Den er af træ, der flyder. Man lærer jo.|I've got a new chest. It's made of wood that floats. One learns.
Kisten flød. Det gjorde jeg ikke.|The chest floated. I didn't.
Behold den. Bunden var alligevel fuld af vand.|Keep it. The bottom was full of water anyway.
Sangskoven synger igen. Den er lidt ude af øvelse.|The Singing Wood is singing again. It is a little out of practice.
Der står røg op mellem de døde træer. Det er ikke ild. Det er nogen, der laver mad.|Smoke rises between the dead trees. It isn't fire. It's someone cooking.
Der hænger lygter i mosen i aften. Denne gang er det nogen, der vil have dig til at finde hjem.|Lanterns hang in the bog tonight. This time, it is someone who wants you to find your way home.
Hør! Nattergalen har fundet sin tone igen. Jeg vidste ikke, at jeg savnede den.|Listen! The nightingale has found its note again. I didn't know I missed it.
Jeg går bare en tur. Tænk, at man kan sige det her.|I'm just out for a walk. Imagine being able to say that here.
Jeg har sat dør i huset. Ikke for at lukke nogen ude. Bare for at kunne åbne den.|I've put a door on the house. Not to keep anyone out. Just so I can open it.
Rødderne rykker sig ikke mere, når jeg træder på dem.|The roots don't move any more when I step on them.
Kongen i højen er holdt op med at tælle os. Så begyndte vi at blive flere.|The king in the barrow has stopped counting us. So we started becoming more.
Jeg har plantet et træ. Et levende. Sig det ikke til de andre træer.|I've planted a tree. A living one. Don't tell the other trees.
Jeg sov med vinduet åbent i nat. I Den døde skov! Min kone tror ikke på det.|I slept with the window open last night. In the Dead Forest! My wife doesn't believe it.
Der er en sti her igen. Den kommer af, at nogen går på den.|There's a path here again. That comes from people walking on it.
Kroen er lukket for altid. Så nu drikker vi hjemme, og det er meget bedre.|The inn is closed for good. So now we drink at home, and it's much better.
Hvis en lygte vinker til dig, så er det bare mig.|If a lantern waves at you, it's only me.
Tågen letter om morgenen nu. Jeg har opdaget, at jeg har en nabo.|The mist lifts in the mornings now. I've discovered I have a neighbour.
Pas på det tredje bræt. Alt andet kan du stole på.|Mind the third plank. You can trust everything else.
Rodkongen er væk, og fuglene er kommet hjem. De spurgte efter dig. På deres måde.|The Root King is gone, and the birds have come home. They asked about you. In their own way.
Bierne summer dit navn nu. Det lyder som alt det andet, de summer. Men jeg kan høre det.|The bees hum your name now. It sounds like everything else they hum. But I can hear it.
Vagn siger, at du skar ham ned. Han siger det til alle. Også til træerne.|Vagn says you cut him down. He tells everyone. Even the trees.
Nogen lod Vagn hænge i sin egen snare. Jeg spørger ikke, hvem det var.|Someone left Vagn hanging in his own snare. I'm not asking who it was.
Kong Hald er faldet? Så har jeg stået vagt mod ingenting siden i tirsdags.|King Hald has fallen? Then I've been standing guard against nothing since Tuesday.
Træerne hvisker mindre, efter at kongen faldt. Nu kan jeg høre, hvad de siger. Det er mest om vejret.|The trees whisper less since the king fell. Now I can hear what they say. It's mostly about the weather.
Der står et navn på stenen ved vejen nu. Aslaug. Hun passede børn i min gade. Jeg havde glemt det.|There's a name on the stone by the road now. Aslaug. She minded the children on my street. I had forgotten.
Der græder nogen ved stenen om natten. Hun siger, at hun mangler en ring.|Someone weeps by the stone at night. She says she's missing a ring.
Krofatter er død, og jeg skyldte ham for tolv krus. Jeg giver dig ét af dem.|The innkeeper is dead, and I owed him for twelve mugs. I'll buy you one of them.
Siden kroen lukkede, bliver mine lygter hængende. Der er ingen, der flytter dem længere.|Since the inn closed, my lanterns stay where I hang them. No one moves them any more.
Mette solgte mig en flaske i dag. Hun sagde, at du trak hende op. Og at du er stærk, men langsom.|Mette sold me a bottle today. She said you pulled her out. And that you're strong, but slow.
Mettes hat flød forbi i går. Kun hatten. Har du set hende?|Mette's hat floated past yesterday. Only the hat. Have you seen her?
Let for dig nu. Her er der kun lidt guld og få sjældne ting.|Easy for you now. There is only a little gold and few rare items here.
To veje venter|Two paths await
Ny evne på niveau {0}|New skill at level {0}
Ny ultimativ på niveau {0}|New ultimate at level {0}
Evne på niveau {0}|Skill at level {0}
Ultimativ på niveau {0}|Ultimate at level {0}
Se {0}|See {0}
Det nye kommer af sig selv.|The new things come by themselves.
Vælg én. Du beholder alle dine evner, og det nye kommer af sig selv.|Choose one. You keep all your skills, and the new things come by themselves.
Dine tre knapper|Your three buttons
Træk en evne over på en af de tre knapper|Drag a skill onto one of the three buttons
Træk den over på en af de tre knapper.|Drag it onto one of the three buttons.
Den har sin egen knap|It has its own button
Lær evnen først|Learn the skill first
Den virker altid og skal ikke ligge på en knap|It is always active and needs no button
Den slap væk|It got away
Rudskalle|Rudd
Karpe|Carp
Stør|Sturgeon
En kæmpe falk af ånd flyver over dig i otte sekunder. Den slår ned dér, hvor der er flest fjender.|A giant spirit falcon flies above you for eight seconds. It strikes where there are most enemies.
Solridder|Sun Knight
Hellig ild, der heler|Holy fire that heals
Kald solen ned over fjenderne. Lyset brænder dem og heler dig.|Call the sun down on your enemies. The light burns them and heals you.
Hvert tredje slag sender en stråle af lys gennem fjenderne foran dig. Rammer den, heler den dig lidt.|Every third strike sends a beam of light through the enemies in front of you. If it hits, it heals you a little.
Solfald|Sunfall
En sol tænder sig over fjenderne og brænder dem. Så falder den, og du heles for hver, den rammer.|A sun ignites above your enemies and burns them. Then it falls, and you are healed for each one it hits.
Lysets vinger|Wings of Light
Du får vinger af lys i otte sekunder. De heler dig hele tiden, og lyset slår ned i fjenderne omkring dig.|You gain wings of light for eight seconds. They heal you constantly, and light strikes the enemies around you.
Jernfæstning|Iron Fortress
Skjold og pigge, stå fast|Shield and spikes, stand firm
Stil dig midt i flokken. Den, der slår på dig, får slaget igen.|Stand in the middle of the pack. Whoever hits you gets the blow back.
Du tager 12 % mindre skade. Når du bliver ramt, springer der splinter af jern ud i alle omkring dig.|You take 12% less damage. When you are hit, iron splinters burst into everyone around you.
Piggeskjold|Spiked Shield
I fire sekunder tager du halvt så meget skade, og piggene slår ud i alle omkring dig. Til sidst springer de af.|For four seconds you take half as much damage, and the spikes strike everyone around you. At the end, they burst off.
Den levende borg|The Living Fortress
Du bliver til en borg af stål i otte sekunder. Næsten intet gør skade på dig, og jorden ryster for hvert skridt.|You become a fortress of steel for eight seconds. Almost nothing hurts you, and the ground shakes with every step.
Bladdanser|Blade Dancer
Klinger, helt tæt på|Blades, very close
Bliv i bevægelse midt i flokken. Jo længere du danser, jo hurtigere slår du.|Keep moving in the pack. The longer you dance, the faster you strike.
Dansetrin|Dance Step
Stålhud|Steel Skin
Blodtrang|Blood Craving
Hvert tungt slag og hvert drab er et trin. Et trin giver 5 % hurtigere slag og 2 % mere fart, op til seks trin.|Every heavy strike and every kill is a step. A step gives 5% faster attacks and 2% more speed, up to six steps.
Angrebsfart, seks trin|Attack speed, six steps
Klingekrans|Ring of Blades
Seks krumme klinger kredser om dig i fem sekunder. Så flyver de ud til alle sider.|Six curved blades circle you for five seconds. Then they fly out in every direction.
Den røde dans|The Crimson Dance
Du snurrer med klingerne ude i otte sekunder. Du løber hurtigere og tager halvt så meget skade.|You spin with your blades out for eight seconds. You run faster and take half as much damage.
Genganger|Revenant
Skygger, der kæmper for dig|Shadows that fight for you
Kald skyggerne op af jorden, og lad dem slå, mens du holder dig væk.|Call the shadows up from the ground, and let them strike while you stay away.
Skyggefølge|Shadow Company
Fælder du en fjende, rejser der sig en skygge, som kæmper for dig i syv sekunder. Du kan have tre. Alle, der hjælper dig, slår 20 % hårdere.|When you kill an enemy, a shadow rises and fights for you for seven seconds. You can have three. Everyone who helps you hits 20% harder.
Skyggehånd|Shadow Hand
En hånd griber op af jorden og holder fjenderne fast. Den trækker en mørk tvilling med op, som bliver og kæmper.|A hand reaches out of the ground and holds your enemies. It pulls up a dark twin that stays and fights.
Skyggehæren|The Shadow Army
Syv skygger rejser sig og kæmper for dig i otte sekunder, mens du selv tager mindre skade. Til sidst springer de.|Seven shadows rise and fight for you for eight seconds, while you take less damage. At the end, they explode.
Knoglekonge|Bone King
En hær af døde|An army of the dead
Lad de døde kæmpe for dig. Jo flere fjender der falder, jo flere bliver I.|Let the dead fight for you. The more enemies fall, the more you become.
Kongens bud|The King's Command
Hver tredje fjende, der falder, rejser sig igen og kæmper for dig. Du kan have tre af dem. Alle dine døde slår 25 % hårdere.|Every third enemy that falls rises again and fights for you. You can have three of them. All your dead hit 25% harder.
Knoglenæve|Fist of Bone
En kæmpe næve af knogler bryder op af jorden og slår alle omkuld. To skeletter kravler op af hullet efter den.|A giant fist of bone breaks out of the ground and knocks everyone down. Two skeletons climb out of the hole after it.
Den døde konge|The Dead King
Kongen rejser sig og kæmper for dig i ni sekunder. Han tager en del af slagene for dig, og jorden ryster, når han slår.|The king rises and fights for you for nine seconds. He takes some of the blows for you, and the ground shakes when he strikes.
Blodfyrste|Blood Prince
Blod for liv, tæt på|Blood for life, up close
Brug dit eget blod som våben, og drik det igen fra fjenderne.|Use your own blood as a weapon, and drink it back from your enemies.
Jo mindre liv du har, jo hårdere slår du, fra 6 til 30 %. Hvert drab giver dig 3 % af dit liv.|The less life you have, the harder you hit, from 6 to 30%. Every kill gives you 3% of your life.
Skade med lidt liv|Damage at low life
Blodpigge|Blood Spikes
Tre pigge af dit eget blod skyder op af jorden foran dig. Det koster lidt liv, men du heles for hver, de rammer.|Three spikes of your own blood shoot up in front of you. It costs a little life, but you are healed for each enemy they hit.
Blodbølgen|The Blood Tide
Bølger af blod ruller ud fra dig i otte sekunder. Du drikker af alle, de rammer.|Waves of blood roll out from you for eight seconds. You drink from everyone they hit.
Skarpskytte|Sharpshooter
Ét hårdt skud, langt fra|One hard shot, from afar
Hold afstand. Stil fjenderne på række, og skyd gennem dem alle.|Keep your distance. Line your enemies up, and shoot through them all.
Langt sigte|Long Aim
Jo længere væk fjenden er, jo hårdere rammer du. Helt op til 25 % mere skade.|The farther away the enemy is, the harder you hit. Up to 25% more damage.
Skade på lang afstand|Damage at long range
Mesterskud|Master Shot
Du trækker vejret og skyder én pil, der går gennem alt på sin vej. Fælder den nogen, er den klar igen på den halve tid.|You take a breath and fire one arrow that goes through everything in its path. If it kills, it is ready again in half the time.
Himmelpilen|The Sky Arrow
En kæmpe pil af lys flyver gennem alle fjender. Den vender selv om og kommer igen seks gange.|A giant arrow of light flies through all enemies. It turns by itself and comes back six times.
Flokfører|Flock Leader
Flere falke, der jager for dig|More falcons that hunt for you
Peg fjenderne ud, og bliv i bevægelse, mens falkene slår ned.|Point out the enemies, and keep moving while the falcons strike.
Flokken|The Flock
En åndefalk følger dig altid og jager selv. Alle dine falke slår 15 % hårdere.|A spirit falcon always follows you and hunts on its own. All your falcons hit 15% harder.
Tre dyk|Three Dives
Tre falke dykker ned på det samme sted, den ene efter den anden. De, der bliver ramt, tager mere skade bagefter.|Three falcons dive on the same spot, one after the other. Those they hit take more damage afterwards.
Den store falk|The Great Falcon
Der er lys i hvert eneste vindue, og nogen har sat en ekstra stol frem.|There is light in every single window, and someone has put out an extra chair.
De har hængt mørke faner op. Ingen siger, at det er for din skyld.|They have hung dark banners. No one says it is because of you.
Der er lys i nogle af vinduerne. I de andre er gardinet trukket for.|There is light in some of the windows. In the others, the curtain is drawn.
Lige kommet til|New in town
Vagt|Guard
Vi hørte, at man kan sove her. Så vi gik hele natten.|We heard you can sleep here. So we walked all night.
Jeg har fået et vindue. Et helt vindue.|They gave me a window. A whole window.
Kan du danse? Nej, heller ikke jeg. Kom.|Can you dance? No, me neither. Come on.
Jeg synger med på det hele. Jeg kan bare ikke ordene.|I sing along to all of it. I just don't know the words.
Min søn vil vise dig sit træsværd. Sig, at det er godt.|My son wants to show you his wooden sword. Tell him it's a good one.
Jeg solgte alt og gik herhen. Jeg fortryder ikke.|I sold everything and walked here. I don't regret it.
Ingen ballade på min vagt. Heller ikke din. Undskyld.|No trouble on my watch. Not from you either. Sorry.
Alt er roligt. Det bliver det, når du går forbi.|All is quiet. It gets that way when you walk by.
Jeg står her, så de andre kan sove. De bad om det, da du kom hjem.|I stand here so the others can sleep. They asked for it when you came home.
Vi hilser på dig. Det er en ordre.|We salute you. That's an order.
Fanerne er mørke nu. Det var folks eget valg.|The banners are dark now. The people chose that themselves.
Jeg ved, hvad du gjorde. Derfor står jeg ret.|I know what you did. That is why I stand straight.
Morvar fik lov at sove. Det er mere, end han gav os. Det var pænt af dig.|Morvar was allowed to sleep. That's more than he gave us. It was kind of you.
Du bærer noget af Morvar nu. Vi mærkede det, før du nåede porten.|You carry something of Morvar now. We felt it before you reached the gate.
Brok fortalte mig om sin bror. Det var dig, der sagde det til ham. Det skulle siges.|Brok told me about his brother. You were the one who told him. It had to be said.
Brok synger i smedjen. Han synger ikke godt. Men det er din skyld, og jeg takker.|Brok sings in the smithy. He doesn't sing well. But it's your doing, and I thank you.
Brok spurgte, og du svarede ikke. Jeg så det på ham. Jeg så det også på dig.|Brok asked, and you didn't answer. I saw it on him. I saw it on you too.
Der er noget, du ikke har sagt til Brok. Kul ryger, når det bliver gemt for længe.|There is something you haven't told Brok. Coal smokes when you hide it too long.
Du ringede, og Stemmen sover. Jeg holder øje med rebet, når du er ude.|You rang the bell, and the Voice sleeps. I mind the rope while you are away.
Da du ringede med klokken, holdt børnene op med at græde om natten. Jeg lytter stadig efter dem.|When you rang the bell, the children stopped crying at night. I still listen for them.
Du knuste knebelen. Der er ingen, der svarer mig mere. Jeg vænner mig til det.|You broke the clapper. No one answers me anymore. I'm getting used to it.
Klokken kommer aldrig til at ringe igen. Så må vi selv holde styr på tiden.|The bell will never ring again. So we have to keep the time ourselves.
Du gav havet en hel krone tilbage. Af guld. Jeg sov dårligt den nat.|You gave the sea a whole crown back. A gold one. I slept badly that night.
Kronen ligger på bunden, hvor den hører til. Mine folk sover. Tak.|The crown lies on the seabed, where it belongs. My people are sleeping. Thank you.
Den krone, du beholdt. Nej, jeg vil ikke købe den. Ikke for noget.|That crown you kept. No, I won't buy it. Not for anything.
Havet gør, som du siger. Sig noget pænt til det en gang imellem.|The sea does as you say. Say something nice to it now and then.
Er det rigtigt, at du fortalte den en historie? Var jeg med?|Is it true that you told it a story? Was I in it?
Du satte dig og fortalte mørket en historie. Det havde ingen af os turdet.|You sat down and told the dark a story. None of us would have dared.
De siger, at du bare tav, til den gik. Jeg kunne ikke have holdt min mund.|They say you just kept quiet until it left. I could never have kept my mouth shut.
Du sagde ingenting, og den lukkede øjet. Sådan gør man også med ulve.|You said nothing, and it closed its eye. That's how you do it with wolves too.
Jeg kan høre folk le igen. Det begyndte med dig.|I can hear people laughing again. It began with you.
Kom ind i varmen. Smedjen er altid åben for dig.|Come in where it's warm. The smithy is always open to you.
Jeg har hængt buen op. Kun for i aften.|I've hung up my bow. Just for tonight.
Folk er glade. Glade folk køber mere. Bliv endelig ved.|People are happy. Happy people buy more. Please keep going.
Der er altid en skål til dig. Den største.|There is always a bowl for you. The biggest one.
Børnene leger, at de er dig. De slås om det.|The children pretend to be you. They fight over who gets to.
De bliver stille, når du kommer. Jeg kan høre det bedre end dem.|They go quiet when you come. I hear it better than they do.
Du gjorde det, der skulle gøres. Jeg spørger ikke om mere.|You did what had to be done. I won't ask more than that.
Folk sover trygt, fordi du er her. De låser også døren. Af samme grund.|People sleep safely because you are here. They lock their doors too. For the same reason.
Prisen er den samme for dig. Selvfølgelig er den det.|The price is the same for you. Of course it is.
Sæt dig endelig. De andre var alligevel ved at gå.|Do sit down. The others were just leaving anyway.
Børnene leger ikke ved porten, når du er hjemme. Det går over.|The children don't play by the gate when you are home. It will pass.
Nogle af dem takker dig. Andre tier. Begge dele er ærligt.|Some of them thank you. Others stay silent. Both are honest.
Du har gjort godt, og du har gjort ondt. Det har jeg også.|You have done good, and you have done harm. So have I.
De taler om dig ved bålet. De bliver ikke enige.|They talk about you by the fire. They never agree.
Halvdelen vil give dig hånden. Den anden halvdel holder på pungen.|Half of them want to shake your hand. The other half hold on to their purses.
Der er en plads til dig. Sid, hvor du vil. De vænner sig til det.|There's a seat for you. Sit where you like. They'll get used to it.
Nogle af børnene vinker til dig. De andre kigger først på deres mor.|Some of the children wave to you. The others look to their mother first.
Tilbage til evnerne|Back to skills
Hvad er det?|What is it?
Hvad er runer?|What are runes?
Hvad er ædelsten?|What are gems?
Her får du det|Where you get it
Det bruger du det til|What you use it for
Det gør dig stærkere, mest hos smeden Brok.|It makes you stronger, mostly at Brok the smith.
Fjender, kister og krukker|Enemies, chests and jars
Udstyr, du sælger hos Ylva|Gear you sell to Ylva
Vaks, når han sælger for dig|Rusty, when he sells for you
Kåres dusører|Kåre's bounties
Forstærk dit udstyr hos Brok|Reinforce your gear at Brok
Køb udstyr og eliksirer hos Ylva|Buy gear and potions from Ylva
Byg lejren større hos Grethe|Expand the camp with Grethe
Hug støtter hos Odd|Have Odd carve statues
Støv af gammelt udstyr. Det betaler for det arbejde, guld ikke kan klare alene.|Dust from old gear. It pays for the work gold cannot buy alone.
Udstyr, du sælger hos Ylva. Sjældne ting giver mest|Gear you sell to Ylva. Rare items give the most
Nye sider i monsterbogen|New pages in the Monster Book
Prøvesten og revner|Trial stones and rifts
Brok smeder nyt udstyr til dig|Brok crafts new gear for you
Brok sætter en legendarisk kraft i andet udstyr|Brok puts a legendary power into other gear
Brok forstærker udstyr længere end +9|Brok reinforces gear past +9
Grethes bygninger fra trin 2|Grethe's buildings from step 2
Odds støtter, der virker for altid|Odd's statues, which last forever
Større boder til dem, du har reddet|Bigger stalls for the people you saved
Sæt den i et tomt hul i dit udstyr, så bliver det bedre.|Put it in an empty socket in your gear to make it better.
Bosser, anførere og kister|Bosses, champions and chests
Gåder og skjulte rum|Riddles and hidden rooms
Skade, når den sidder i dit våben|Damage, when it sits in your weapon
Forsvar og liv, når den sidder i andet udstyr|Defense and life, when it sits in other gear
Tre ens bliver til én bedre, i tasken eller hos Brok|Three of the same become one better, in the bag or at Brok
Sættes i huller som ædelsten. To bestemte runer i samme ting bliver til et runeord med sin egen kraft.|They go in sockets like gems. Two certain runes in the same item become a rune word with its own power.
Bosser, anførere og revner|Bosses, champions and rifts
Kåres dusører, en gang imellem|Kåre's bounties, now and then
Se runeordene hos Brok under Runer|See the rune words at Brok under Runes
Tre ens bliver til én sjældnere hos Brok|Three of the same become one rarer at Brok
Det finder du ud af lidt længere fremme. Gem det bare|You will find out a little further on. Just save it
Jernstøv|Iron dust
Flere pladser i din egen kiste|More space in your own chest
Test: lejren efter slutningen|Test: the camp after the ending
Du ser lejren med en testhelt, der har klaret historien, og intet bliver gemt. Din egen helt venter uændret.|You see the camp with a test hero who has finished the story, and nothing is saved. Your own hero waits unchanged.
Statuen står lige ved siden af dig|The statue is right beside you
Tryk på den, og gå så ud ad porten|Touch it, then walk out through the gate
Klods|Lump
Zahra|Zahra
Arne|Arne
Tora|Tora
Jens|Jens
Idris|Idris
Leila|Leila
Turid|Turid
Viggo|Viggo
Ørkenrøver|Desert robber
Den, der gik i stå|The one that stopped
En smeltegolem står midt i et skridt. Den gik i stå på vej et sted hen. Inde i brystet er der en enkelt glød tilbage.|A smelt golem stands in the middle of a step. It stopped on its way somewhere. In its chest a single ember is left.
Pust til gløden|Blow on the ember
Koster halvdelen af dit liv lige nu|Costs half of your current life
Gløden vokser. Den tager det skridt, den begyndte på for hundrede år siden. Så går den efter dig.|The ember grows. It takes the step it began a hundred years ago. Then it follows you.
Du pustede til gløden i den golem, der var gået i stå.|You blew on the ember in the golem that had stopped.
Klods går med dig i Slaggemarken, hver gang du kommer. Han er ikke hurtig. Han er bare med.|Lump walks with you in the Slag Fields every time you come. He isn't fast. He's just there.
Tag kernen|Take the core
Kernen er lun i hånden. Længere henne ad vejen er der noget tungt, der vender sig om.|The core is warm in your hand. Further down the road, something heavy turns around.
Du tog kernen ud af den golem, der var gået i stå.|You took the core out of the golem that had stopped.
Den havde en bror. Han gik ikke i stå.|It had a brother. He didn't stop.
Klods går med dig|Lump walks with you
Klods' bror, der vågnede|Lump's brother, who woke
Klods' bror|Lump's brother
Klods har stået og ventet på dig. Der er en lille kreds af varme rundt om fødderne.|Lump has been standing here waiting for you. There's a small ring of warmth around his feet.
Den ser på din taske. Den kan høre, hvad der ligger i den.|It looks at your bag. It can hear what's inside.
Den falder på knæ først. Så bliver den til sten igen, med hånden rakt frem.|It falls to its knees first. Then it turns to stone again, with its hand held out.
Røvernes dronning|Queen of the robbers
Stop. Du vinder. Mine folk får intet at spise, hvis jeg dør her. Så sig, hvad det skal koste.|Stop. You win. My people won't eat if I die here. So tell me what it will cost.
Tag hendes løfte|Take her promise
Røverne lader dig gå fri|The robbers let you pass
Så hør mit løfte. Min lejr er din. Mit vand er dit. Det lover jeg kun én gang.|Then hear my promise. My camp is yours. My water is yours. I promise that only once.
Du lod Zahra gå og tog hendes løfte.|You let Zahra go and took her promise.
Røverne på Det store sand er dine venner. I deres lejr er der ingen, der slår, og kisten er din.|The robbers of the Great Sand are your friends. No one strikes you in their camp, and the chest is yours.
Tag hendes skat|Take her treasure
Guld og en sjælden ting|Gold and a rare item
Tag den. Men du har lige taget brødet fra fyrre mennesker.|Take it. But you've just taken the bread from forty people.
Du tog røvernes skat.|You took the robbers' treasure.
Zahra kom efter skatten. Hun havde alle dem med, der var sultne.|Zahra came for the treasure. She brought everyone who was hungry.
Zahra, røvernes dronning|Zahra, Queen of the robbers
Røvernes lejr er din|The robbers' camp is yours
Der er ingen, der slår derinde|No one will strike you in there
Der er du. Tag af kisten. Vi har allerede talt den, så lad som om du ikke ved det.|There you are. Take from the chest. We've already counted it, so pretend you don't know.
Sov her, hvis du vil. Mine folk stjæler kun fra dem, de ikke kender.|Sleep here if you like. My people only steal from those they don't know.
Han nikker til dig. Det er mere, end karavanerne nogensinde har fået.|He nods to you. That's more than the caravans ever got.
Skatten var ikke min. Den var deres. Se dem i øjnene denne gang.|The treasure wasn't mine. It was theirs. Look them in the eye this time.
Så giv dem i det mindste vand. Jeg beder dig.|Then at least give them water. I beg you.
Hils|Greet
Det sidste bål|The last fire
Sæt dig, hvis du vil. Der er til en halv time endnu. Jeg har lyst til at se det gå ud sammen med nogen.|Sit down if you like. There's half an hour left in it. I'd like to watch it go out with someone.
Hæld en eliksir på ilden|Pour a potion on the fire
Se nu der! Så højt har det ikke brændt, siden min kone levede. Kom igen. Der er altid plads.|Look at that! It hasn't burned that high since my wife was alive. Come again. There's always room.
Du gav din eliksir til den gamle mands bål.|You gave your potion to the old man's fire.
Arnes bål brænder ved vejen i Hvidvidden. Det heler dig og giver varme med på vejen.|Arne's fire burns by the road in the White Waste. It heals you and sends warmth with you.
Tag hans pels|Take his fur
Den er tyk og varm|It is thick and warm
Ja. Du skal jo også videre. Hundene forstår det nok ikke.|Yes. You have to get on, too. The dogs won't understand, I think.
Du tog pelsen fra den gamle mand ved bålet.|You took the fur from the old man by the fire.
Arnes hunde kunne lugte pelsen. De fandt dig ved vejen.|Arne's dogs could smell the fur. They found you by the road.
Varm dig ved bålet|Warm yourself by the fire
Varme med på vejen|Warmth for the road
{0} % mere liv i 5 minutter|{0}% more life for 5 minutes
Bamse, Arnes gamle hund|Bear, Arne's old dog
Bamse|Bear
Arnes hund|Arne's dog
Jeg har holdt pladsen varm. Bogstaveligt talt.|I've kept your seat warm. Quite literally.
Stræk hænderne frem. Man taler bedre, når man kan mærke dem.|Hold out your hands. You talk better when you can feel them.
I nat så jeg tre rejsende ved lyset fra mit bål. De troede, at jeg var et sted.|Last night I saw three travellers by the light of my fire. They thought I was a place.
Hundene er sultne, og du lugter af ham. De er ikke vrede. De leder bare efter ham.|The dogs are hungry, and you smell of him. They aren't angry. They're only looking for him.
Den lægger hovedet på pelsen. Så er den hjemme.|It lays its head on the fur. Then it is home.
Slaggen er holdt op med at løbe. Nogen har sat en stol ud foran den og ser på den, som var det havet.|The slag has stopped running. Someone has put a chair out in front of it and watches it like the sea.
Solen går ned på Det store sand. Det har den ikke gjort i tre hundrede år. Folk er kommet ud for at se på det.|The sun is setting on the Great Sand. It hasn't done that for three hundred years. People have come out to watch.
Det sner i Hvidvidden, og sneen larmer. Den har fået lov til det igen.|It's snowing in the White Waste, and the snow is loud. It's allowed to be, again.
Min far smedede lænker. Jeg smeder hængsler. Det er næsten det samme, bare omvendt.|My father forged chains. I forge hinges. It's almost the same, only the other way round.
Jorden er stadig varm her. Man kan bage brød i den. Prøv det en dag.|The ground is still warm here. You can bake bread in it. Try it some day.
Jeg tæller ikke længere slagene fra smedjen. Jeg fløjter i stedet for. Falsk, siger Tora.|I don't count the blows from the forge any more. I whistle instead. Out of tune, Tora says.
Kharn skrev vores navne på væggen. Vi har malet den hvid.|Kharn wrote our names on the wall. We've painted it white.
Skyggen var ulovlig, da Solkongen levede. Nu går jeg på denne side af vejen hele dagen.|Shade was against the law while the Sun King lived. Now I walk on this side of the road all day.
Der står vand i brønden igen. Det smager af sand. Det er det bedste, jeg har smagt.|There's water in the well again. It tastes of sand. It's the best thing I've ever tasted.
Jeg har set stjernerne for første gang. Hvorfor er der ingen, der har sagt, at de er så mange?|I've seen the stars for the first time. Why did no one tell me there were so many?
Gå bare. Vejen er sikker. Næsten sikker. Den er en vej.|Go ahead. The road is safe. Almost safe. It is a road.
Vi må tale højt nu. Jeg har råbt hele formiddagen. Bare for at gøre det.|We're allowed to speak up now. I've been shouting all morning. Just to do it.
Han lyttede til os alle sammen. Nu må han nøjes med det, stjernerne siger.|He listened to all of us. Now he'll have to make do with what the stars say.
Jeg har sat fakler ved vejen. Hvis du ser en, der er gået ud, så er det vinden. Ikke noget andet.|I've put torches by the road. If you see one that's gone out, it's the wind. Nothing else.
Jeg sang for min datter i aftes. Der kom ingen og tog sangen.|I sang to my daughter last night. No one came and took the song.
Kharn er død, og jeg vågner stadig, før klokken ringer. Der er ikke nogen klokke. Jeg bliver liggende alligevel.|Kharn is dead, and I still wake before the bell rings. There is no bell. I stay in bed anyway.
De siger, at du slukkede Kharn. Så skylder jeg dig en god nats søvn. Jeg har allerede brugt den.|They say you put Kharn out. Then I owe you a good night's sleep. I've already used it.
Går der en golem bag dig? Nå. Så længe den går bag dig og ikke bag mig.|Is there a golem walking behind you? Well. As long as it's behind you and not behind me.
Den golem ved vejen har stået der altid. Nu er der hul i brystet på den. Hvem gør sådan noget?|That golem by the road has always stood there. Now there's a hole in its chest. Who does a thing like that?
Solen gik ned i aftes. Jeg troede, at den var død. Så kom den op igen. Du må gerne sige det på forhånd næste gang.|The sun went down last night. I thought it had died. Then it came back up. Warn me next time, would you?
Kongen er væk, og sandet er bare sand. Jeg har gået på det med bare fødder.|The king is gone, and the sand is only sand. I've walked on it barefoot.
Zahras folk hilste på mig ved brønden. De tog ikke engang min spand. Hvad har du gjort ved dem?|Zahra's people greeted me at the well. They didn't even take my bucket. What have you done to them?
Røverne tigger nu. Det var nemmere at være bange for dem.|The robbers beg now. It was easier to be afraid of them.
Lytteren er væk. Jeg sagde min kones navn højt i morges. Ingen svarede. Det var dejligt.|The Listener is gone. I said my wife's name out loud this morning. No one answered. It was lovely.
Jeg sad ved Arnes bål i aftes. Han fortalte om dig. Du bliver højere, hver gang han fortæller det.|I sat by Arne's fire last night. He told me about you. You get taller every time he tells it.
Gamle Arne sad ved vejen uden pels. Hans hunde lå oven på ham. Jeg håber, at det var for at varme ham.|Old Arne sat by the road without his fur. His dogs lay on top of him. I hope it was to keep him warm.
Mikkel|Mikkel
Iselin|Iselin
Ebbe|Ebbe
Agathe|Agathe
Ludvig|Ludvig
Folke|Folke
Asbjørg|Asbjorg
Marie|Marie
Søren|Soren
Tyven med de hurtige ben|The thief with the quick legs
Okay, okay! Her er din pung. Jeg har ikke åbnet den. Jo, jeg har åbnet den. Skal vi ikke bare sige, at du fandt den?|Okay, okay! Here's your purse. I haven't opened it. Yes, I've opened it. Shall we just say you found it?
Lad ham løbe|Let him run
Han ved, hvor byen gemmer sit guld|He knows where the town hides its gold
Virkelig? Så skal du få noget at vide. De har guld i støvlerne. Alle sammen. Ryst dem.|Really? Then I'll tell you something. They keep gold in their boots. All of them. Shake them.
Du lod tyven i Vindeby løbe.|You let the thief in Windham run.
Mikkel har fortalt dig, hvor de gemmer det. Fjenderne i Vindeby taber mere guld til dig.|Mikkel told you where they hide it. Foes in Windham drop more gold for you.
Giv ham til vægteren|Hand him to the watchman
Der er en dusør|There is a bounty
Nej, ikke ham! Han låser alle inde! Han har aldrig låst nogen ud igen!|No, not him! He locks everyone in! He's never let anyone out again!
Du gav tyven i Vindeby til vægteren og fik dusøren.|You handed the thief in Windham to the watchman and took the bounty.
Mikkel brød ud. Han ventede på dig med dem, der sad inde i de andre celler.|Mikkel broke out. He waited for you with those from the other cells.
Fanget|Caught
Kigger på din pung|Eyeing your purse
Holder øje for dig|Keeps a lookout for you
Din pung er væk|Your purse is gone
Løb efter ham|Run after him
De har guld i støvlerne|They keep gold in their boots
Fjenderne i Vindeby taber mere guld|Foes in Windham drop more gold
Mikkel, der brød ud|Mikkel, who broke out
En hånd i din lomme, og så er pungen væk. Ejeren af hånden løber allerede ned ad gaden.|A hand in your pocket, and your purse is gone. The owner of the hand is already running down the street.
Rystede du dem? Det klirrer, ikke? Jeg sagde det jo.|Did you shake them? They jingle, don't they? I told you so.
Jeg stjæler ikke fra dig mere. Du løber for hurtigt.|I don't steal from you any more. You run too fast.
Jeg talte mursten i tre uger! Nu kender jeg dem alle sammen. Der er en til dig!|I counted bricks for three weeks! I know them all now. There's one for you!
Okay, okay. Du fangede mig. Igen.|Okay, okay. You caught me. Again.
Navnene i bjerget|The names in the mountain
Stå stille. Jeg hugger alle dem ind, du har mødt på vejen. Skal jeg skrive det, som det var? Eller kun det gode?|Hold still. I'm carving everyone you met on the road. Shall I write it as it was? Or only the good?
Skriv det hele|Write it all
Også det, du fortryder|Even what you regret
Godt. Bjerget glemmer ikke, og det lyver ikke. Dem, du hjalp, kan finde dig nu.|Good. The mountain doesn't forget, and it doesn't lie. Those you helped can find you now.
Du lod Iselin skrive det hele i bjerget.|You let Iselin write it all in the mountain.
Dem, du hjalp på vejen, læste dit navn i bjerget. De kom til Den syngende grotte og kæmpede ved din side.|Those you helped on the road read your name in the mountain. They came to the Singing Cave and fought at your side.
Skriv kun det gode|Write only the good
3 egenskabspoint|3 attribute points
Som du vil. Det bliver smukt. Men grotten synger efter det, der står, og nu synger den falsk.|As you wish. It will be beautiful. But the cave sings what is written, and now it sings out of tune.
Du fik Iselin til kun at skrive det gode.|You had Iselin write only the good.
Stenklangen hørte den falske tone. Han havde mere liv, da du nåede ned til ham, og han gav mere fra sig.|The Stone Chime heard the false note. He had more life when you reached him, and he gave more in return.
Hugger navne|Carving names
Jeg er nået til dit navn. Det er langt. Ikke navnet. Alt det, der står under det.|I've come to your name. It's long. Not the name. Everything written beneath it.
Bjerget rystede i nat. Jeg tror, at det læste.|The mountain shook last night. I think it was reading.
Det er smukt, ikke? Ingen har grædt foran det endnu. Det plejer de.|It's beautiful, isn't it? No one has wept in front of it yet. They usually do.
Vi læste dit navn i bjerget. Så gik vi herned alle sammen.|We read your name in the mountain. So we all came down here.
Kan du høre det? Den tone passer ikke. Det er den, du bad mig skrive.|Can you hear it? That note is wrong. It's the one you asked me to write.
Det falske blus|The false light
Rolig nu. Det er bare en lygte. Skibene ser den, de sejler herind, og så ligger der varer på stranden. Der er et på vej lige nu.|Easy now. It's only a lantern. Ships see it, they sail in, and then there are goods on the beach. There's one on its way right now.
Flyt lygten|Move the lantern
Så går skibet fri|Then the ship gets clear
Der sejlede hun. Fuldt lastet. Nå. Så må jeg lære at vinke rigtigt.|There she goes. Fully loaded. Well. Then I'll have to learn to wave properly.
Du flyttede det falske blus, og skibet gik fri.|You moved the false light, and the ship got clear.
Skibene på Den druknede kyst kaster en kiste i land til dig. Ebbe passer på den, til du kommer.|Ships on the Drowned Coast throw a chest ashore for you. Ebbe looks after it until you come.
Del lasten med ham|Share the cargo with him
Hør, nu rammer hun. Vi venter bare, til de holder op med at råbe.|Listen, she's striking now. We'll just wait until they stop shouting.
Du lod skibet gå på grund og delte lasten.|You let the ship run aground and shared the cargo.
Skibet havde en kaptajn. Han gik i land.|The ship had a captain. He came ashore.
Passer på din kiste|Looks after your chest
Ebbes kiste|Ebbe's chest
Kaptajnen på det sidste skib|Captain of the last ship
En af besætningen|One of the crew
De smed en kiste i land til dig. Jeg har ikke åbnet den. Se på mig. Jeg er en ny mand.|They threw a chest ashore for you. I haven't opened it. Look at me. I'm a new man.
Der er ingen skibe i dag. De kommer, når du har gjort vandet lidt mere sikkert.|No ships today. They'll come once you've made the water a little safer.
Nu vinker de til mig, når de sejler forbi. Jeg vidste ikke, at man kunne savne det.|They wave to me now when they sail past. I didn't know you could miss that.
Han har vand i støvlerne og en lygte i hånden. Den er magen til den, der stod på stranden.|He has water in his boots and a lantern in his hand. It's just like the one that stood on the beach.
Han sætter lygten fra sig. Ude på vandet er der et skib, der vender om.|He sets the lantern down. Out on the water, a ship turns around.
Der går en dør op i Vindeby. Så en til. Nogen spørger, om det er slut, og ingen skal stemme om svaret.|A door opens in Windham. Then another. Someone asks if it's over, and no one has to vote on the answer.
Tinderne synger rent igen. Nogen er begyndt at nynne med.|The peaks sing in tune again. Someone has started to hum along.
Tidevandet trækker sig tilbage og lægger et par sko på stranden. Nogen er kommet for at hente dem.|The tide draws back and leaves a pair of shoes on the beach. Someone has come to fetch them.
Jeg har hilst på hele gaden i dag. Vi har boet her i tyve år, og jeg kendte ikke farven på deres døre.|I greeted the whole street today. We've lived here twenty years, and I didn't know the colour of their doors.
Mødet er hævet. For altid. Jeg har aldrig været så glad for en dagsorden.|The meeting is adjourned. For good. I've never been so happy with an agenda.
Jeg låste op i morges. Så låste jeg op igen, bare for at høre det.|I unlocked the door this morning. Then I unlocked it again, just to hear it.
Hvis du ser Borgmester Tavs, så sig ingenting. Det ville han hade.|If you see Mayor Hush, say nothing. He'd hate that.
Jeg stemmer bjerget. Det tager nok hundrede år. Jeg har kun fri om søndagen.|I'm tuning the mountain. It'll take a hundred years or so. I only have Sundays off.
Hør dér. Den tone var væk, da jeg var barn.|Listen. That note was gone when I was a child.
Broerne holder. Jeg har hoppet på dem alle sammen. Sig det ikke til min mor.|The bridges hold. I've jumped on every one of them. Don't tell my mother.
Man kan råbe herfra og høre sig selv i morgen. Jeg har råbt godmorgen.|You can shout from here and hear yourself tomorrow. I've shouted good morning.
Min mand gik i vandet, da hun sang. I går kom hans hue i land. Jeg har vasket den.|My husband walked into the water when she sang. Yesterday his cap came ashore. I've washed it.
Havet siger bare hav nu. Jeg kan sove med vinduet åbent.|The sea only sounds like sea now. I can sleep with the window open.
Jeg har bygget en båd. Den er lille. Jeg skal ikke så langt.|I've built a boat. It's small. I'm not going far.
Der var krabber til middag. Så er vi lige, krabberne og jeg.|There was crab for dinner. So we're even, the crabs and I.
Borgmesteren er væk, og folk kommer ned og køber brød igen. De siger endda, hvad de hedder.|The mayor is gone, and people come down to buy bread again. They even tell me their names.
Jeg råbte, at klokken var ni, og at alt var vel. Og det var sandt.|I called that it was nine o'clock and all was well. And it was true.
Mikkel betalte for sit brød i dag. Med penge! Jeg bed i mønten for en sikkerheds skyld.|Mikkel paid for his bread today. With money! I bit the coin, just to be sure.
Tak for tyven. Jeg låste ham inde. Jeg var lidt i tvivl om, hvad jeg så skulle.|Thank you for the thief. I locked him up. I was a little unsure what to do next.
Hører du den tone? Det er stilheden efter Stenklangen. Den er ren.|Do you hear that note? It's the silence after the Stone Chime. It's pure.
Bjerget skubber ikke længere til mig, når jeg går over broen. Så det må være faldet, det derinde.|The mountain doesn't push me any more when I cross the bridge. So it must have fallen, that thing in there.
Jeg læste dit navn i bjerget. Jeg læste også det nedenunder. Tak, fordi du lod det stå.|I read your name in the mountain. I read what's beneath it, too. Thank you for letting it stand.
Der står kun pæne ting om dig i bjerget. Så ved jeg godt, at der mangler noget.|There are only nice things about you in the mountain. So I know something is missing.
Der er stille på havet efter dronningen. Jeg fangede en fisk i dag. Bare en fisk.|The sea is quiet after the queen. I caught a fish today. Just a fish.
Fyret lyser for skibe igen og ikke for hende. Far ville have kunnet lide dig.|The lighthouse shines for ships again and not for her. Father would have liked you.
Ebbe er blevet ærlig. Det er forfærdeligt for forretningen. Altså for hans. Jeg har jo ingen.|Ebbe has gone honest. It's terrible for business. For his, I mean. I don't have one.
Der gik et skib på grund i nat. Fyret var tændt. De må have set et andet lys.|A ship ran aground last night. The lighthouse was lit. They must have seen another light.
Ravnens snor|The raven's string
Ravnen kommer igen i morgen|The raven returns tomorrow
Dag {0} af 7|Day {0} of 7
Syv små poser hænger på snoren. Ravnen kommer med én om dagen.|Seven small pouches hang on the string. The raven brings one a day.
Alle syv er hentet. I morgen begynder ravnen forfra med en ny pose.|All seven are collected. Tomorrow the raven starts over with a new pouch.
I morgen er det dag 7. Du sprang en dag over, så ravnen har kun en jævn ting med.|Tomorrow is day 7. You skipped a day, so the raven only brings a plain item.
I morgen er det dag 7, og så har ravnen noget godt med til dig.|Tomorrow is day 7, and the raven brings you something good.
Dag {0} af 7 er hentet. I morgen er posen større.|Day {0} of 7 is collected. Tomorrow's pouch is bigger.
Ravnen venter, til du har plads|The raven waits until you have room
Den ligger i tasken|It is in your bag
En ravn ved bålet|A raven by the fire
Den har en pose med til dig|It has a pouch for you
Du sprang en dag over|You skipped a day
Du sprang {0} dage over|You skipped {0} days
Ravnen er rykket tilbage til dag {0}|The raven has moved back to day {0}
Ravnen er tilbage|The raven is back
Den begynder forfra på dag 1|It starts over at day 1
Hold for at gå hurtigere|Hold to speed up
Hurtigt »|Fast »
Stemmerne er på engelsk.|The voices are in English.
Sproget kunne ikke hentes|The language could not be fetched
Prøv igen med net|Try again when you are online
Privatlivspolitik|Privacy policy
Meld en fejl i teksten|Report a mistake in the text
Der står|It says
Der burde stå|It should say
Beskeden er kopieret|The message is copied
Sæt den ind, hvor du vil skrive|Paste it where you want to write
Beskeden kunne ikke deles|The message could not be shared
Skriv fejlen ned, og prøv igen|Write the mistake down and try again
Telefonen har ingen stemme på det sprog. Den kan hentes i telefonens indstillinger.|The phone has no voice in this language. It can be downloaded in the phone's settings.
en almindelig ting|a common item
en magisk ting|a magic item
en unik ting|a unique item
Lejren følger døgnet hos dig|The camp follows your time of day
Fodspor i sne og sand|Footprints in snow and sand
Hvil til det bliver lyst ude i landene|Rest until it gets light out in the lands
Hvil til det bliver nat ude i landene|Rest until nightfall out in the lands
Morgen ude i landene|Morning out in the lands
Nat ude i landene|Night out in the lands
Test: døgnet i lejren|Test: the time of day in camp
Vælg, hvad klokken er i lejren. Det gælder, til du lukker spillet eller vælger din egen tid. Din helt bliver ikke rørt.|Choose what time it is in camp. It lasts until you close the game or choose your own time. Your hero is not touched.
Klokken 7|7 o'clock
Klokken 13|1 pm
Klokken halv syv|Half past six
Klokken 22|10 pm
Min egen tid|My own time
Som på din telefon|As on your phone
Av!|Ouch!
Nu er vi lige.|Now we're even.
Hønsene vinder altid.|The hens always win.
En gammel støvle|An old boot
Den anden støvle|The other boot
Det umage par|The Mismatched Pair
Den er til venstre fod.|It is for the left foot.
De er begge til venstre fod.|They are both for the left foot.
Test: easter eggs|Test: easter eggs
Du spiller med en testhelt, og intet bliver gemt. De er hemmelige, så denne side er kun med i testudgaven.|You play a test hero, and nothing is saved. They are secret, so this page is only in the test edition.
De vrede høns|The angry hens
De samler sig efter et øjeblik|They gather after a moment
Træfiguren|The wooden figure
Slå fem gange på den|Hit it five times
Støvlerne|The boots
De to næste, der bider, er støvler|The next two bites are boots
Midnatsklokken|The midnight bell
13 slag begynder med det samme|13 strikes begin at once
Den ramte bunden. Kast en til.|It hit the bottom. Throw another.
Du bliver ved. Det gør jeg også.|You keep going. So do I.
Det var ikke nok.|It was not enough.
Brændende fodspor|Burning footprints
Test: fodspor i sne|Test: footprints in snow
Test: fodspor i sand|Test: footprints in sand
Løb og rul, og se dig tilbage|Run and roll, then look behind you
Du spiller med en testhelt, og intet bliver gemt|You are playing with a test hero, and nothing is saved
Fodsporene er slået fra|Footprints are turned off
Slå dem til under Spil, Grafik|Turn them on under Game, Graphics
Sidder du fast?|Stuck?
Om 60 sekunder kommer helten hjem til lejren. Du mister intet, men du kommer ikke tilbage til samme sted.|In 60 seconds the hero returns to camp. You lose nothing, but you will not come back to the same spot.
Du må gerne bevæge dig imens. Bliver der kæmpet, stopper nedtællingen.|You can move around meanwhile. If there is fighting, the countdown stops.
Ja, hjælp mig fri|Yes, get me out
Stop nedtællingen|Stop the countdown
Her har du siddet fast|Places where you got stuck
Vis os listen, så kan vi rette fejlen.|Show us the list so we can fix the problem.
Du er fri igen|You are free again
Stedet er gemt|The spot has been saved
Nedtællingen er stoppet|The countdown has stopped
Den kan ikke bruges i kamp|It cannot be used in combat
Hjem om {0}|Home in {0}
Stop|Stop
Rimstøv|Rime Dust
Se op. Himlen brænder, og den er kold.|Look up. The sky is burning, and it is cold.
Min mor sagde, at det er de døde, der danser.|My mother said it is the dead, dancing.
Grønt lys. Og for én gangs skyld vil det os ikke noget ondt.|Green light. And for once it means us no harm.
Jeg har set det én gang før. Da var jeg barn.|I have seen it once before. I was a child then.
Stille. Bare et øjeblik.|Hush. Just for a moment.
Så er himlen der altså endnu.|So the sky is still there after all.
Test: nordlys i Hvidvidden|Test: northern lights in the White Waste
Test: nordlys på Krystaltinderne|Test: northern lights on the Crystal Peaks
Test: nordlys i lejren|Test: northern lights in camp
Nordlyset begynder om et øjeblik|The northern lights begin in a moment
Agnete|Agnete
Dækket på Agnete|The Deck of the Agnete
Kaptajn Villemand|Captain Villemand
Gå om bord på Agnete|Board the Agnete
En klokke ringer ude i tågen|A bell rings out in the fog
Noget kommer ind mod kysten|Something is coming in towards the shore
Spøgelsesskibet har lagt til|The ghost ship has moored
Nå om bord, før klokken ringer igen|Get aboard before the bell rings again
Skibet sejler snart|The ship sails soon
Agnete er sejlet|The Agnete has sailed
Hun kommer igen en anden nat|She will come again another night
Er det dig, Agnete?|Is that you, Agnete?
Klokken kalder mandskabet op|The bell calls up the crew
Agnete er fri i nat|The Agnete is free tonight
Du har fået fodsporet Morild. Tag det på under Karakter|You have earned the Sea Sparkle footprints. Put them on under Character
Gå i land|Go ashore
Gå i land gennem lyset|Go ashore through the light
Han er faldet. Gå i land gennem lyset|He has fallen. Go ashore through the light
Find ham agter på skibet|Find him at the stern
Morild|Sea Sparkle
Gå om bord på skibet, der kommer i tågen|Board the ship that comes in the fog
Test: spøgelsesskibet|Test: the ghost ship
Vent et øjeblik ved vandet|Wait a moment by the water
Nordlyset er slået fra|The northern lights are switched off
Slå det til under Spil, Grafik|Switch them on under Game, Graphics
Test: optag trailer|Test: record trailer
Optag trailer|Record trailer
1. Slå lydløs fra i Kontrolcenter, start skærmoptagelsen samme sted, og kom tilbage hertil.|1. Turn silent mode off in Control Centre, start the screen recording there too, then come back here.
2. Tryk på Begynd, og rør ikke skærmen, før der står Færdig. Det tager cirka fire minutter.|2. Tap Begin, and do not touch the screen until it says Finished. It takes about four minutes.
Din egen helt røres ikke. Lad telefonen ligge vandret, og sæt gerne lysstyrken op.|Your own hero is not touched. Keep the phone level, and turn the brightness up if you like.
Stop skærmoptagelsen nu. Gem filmen i appen Arkiver, og send den derfra, så den beholder sin fulde størrelse.|Stop the screen recording now. Save the film in the Files app and send it from there, so it keeps its full size.
Tast koden|Enter the code
Forkert kode. Prøv igen.|Wrong code. Try again.
Slet tal|Delete digit
Testknapperne er fremme|The test buttons are showing
Gå ind i spillet, og tryk på Menu og Spil. Knappen hedder "Test: alle testknapper".|Enter the game, then tap Menu and Game. The button is called "Test: all test buttons".
Skjul testknapperne|Hide the test buttons
Testknapperne er skjult|The test buttons are hidden
Hold på udgavens nummer på forsiden for at få dem frem igen|Hold the version number on the front page to bring them back
Tryk to gange hurtigt her for at drikke uden at slippe slaget|Tap twice quickly here to drink without letting go of the attack
Dobbelttryk|Double tap
Tryk to gange hurtigt, hvor du styrer, for at drikke en eliksir|Tap twice quickly where you steer to drink a potion
Dobbelttryk drikker en eliksir|Double tap drinks a potion
Tryk to gange hurtigt i den side, hvor du styrer. Det virker, når du mangler liv eller mana.|Tap twice quickly on the side where you steer. It works when you are low on health or mana.
Vejen er låst|The way is locked
Tryk på hånden for at se, hvad der ligger bag|Tap the hand to see what lies beyond
Se, hvad der ligger bag|See what lies beyond
Du er klar til mere|You are ready for more
Den næste erfaring venter i Den døde skov|More experience awaits in the Dead Forest
Vejen til Den døde skov er åben|The way to the Dead Forest is open
Hele spillet er låst op|The whole game is unlocked
Lås hele spillet op|Unlock the full game
Fuldt spil|Full game
Ni lande mere, resten af historien og niveau 40|Nine more lands, the rest of the story and level 40
Dit køb er på plads.|Your purchase is in place.
Tak, spillet er dit|Thank you, the game is yours
Alle lande er åbne, og dine helte har alt, hvad de havde.|All lands are open, and your heroes have everything they had.
Spil videre|Keep playing
Ni lande mere med nye fjender og bosser|Nine more lands with new enemies and bosses
Resten af historien|The rest of the story
Niveau 40 og to veje for hver helt|Level 40 and two paths for each hero
Gælder alle dine helte, nu og senere|Applies to all your heroes, now and later
Du betaler én gang. Der er ingen reklamer og intet andet at købe.|You pay once. There are no ads and nothing else to buy.
Købet venter på en godkendelse. Spillet åbner af sig selv, når den er givet.|The purchase is waiting for approval. The game unlocks by itself once it is given.
Der er intet køb på denne Apple-konto.|There is no purchase on this Apple Account.
App Store svarede ikke. Prøv igen lidt senere.|The App Store did not answer. Try again a little later.
Venter på App Store|Waiting for the App Store
Gendan køb|Restore purchase
Stærkest i {0}: {1} % mere skade dér.|Strongest in {0}: {1}% more damage there.
I Den døde skov går sporene op ad træerne. Aldrig ned igen.|In the Dead Forest the tracks go up the trees. Never down again.
Bag Slaggemarken lugter vinden af salt. Så langt har jeg aldrig jaget.|Beyond the Slag Fields the wind smells of salt. I have never hunted that far.
I Slaggemarken ligger malmen oven på jorden. Den er bedre end min.|In the Slag Fields the ore lies on top of the ground. It is better than mine.
Der kom engang en klinge fra Det store sand. Den blev aldrig sløv.|A blade once came from the Great Sand. It never went dull.
I Vindeby betalte de med blåt glas. Jeg savner den by.|In Windham they paid with blue glass. I miss that town.
Jeg solgte engang en sten fra Krystaltinderne. Den sang hele vejen.|I once sold a stone from the Crystal Peaks. It sang the whole way.
Når vinden står rigtigt, kan jeg høre Sangskoven hertil.|When the wind is right, I can hear the Singing Wood from here.
Der er så stille i Hvidvidden, at man kan høre sneen falde.|It is so quiet in the White Waste that you can hear the snow fall.
Klostret sendte brød til kroen i Tågemosen. Nu svarer ingen.|The monastery sent bread to the inn in the Mistmire. Now no one answers.
Mine brødre gik mod Den døde skov. De bad mig ikke vente.|My brothers walked toward the Dead Forest. They told me not to wait.
Test: den gratis del og købet|Test: the free part and the purchase
Spil, som om spillet ikke er købt|Play as if the game were not bought
Ved porten til Den døde skov|At the gate to the Dead Forest
Lige før niveau 10|Just before level 10
Lejren og folkene|The camp and its people
Et våben til et låst land|A weapon for a locked land
Verdenskortet|The world map
Knappen på forsiden|The button on the front page
Ny telefon: købet kan gendannes|New phone: the purchase can be restored
Spillet ser ud, som når man ikke har købt det. Betalingen er kun til test. Du spiller med en testhelt, og din egen helt bliver ikke rørt.|The game looks as it does before you buy it. The payment is only a test. You play a test hero, and your own hero is not touched.
Test: her kommer Apples betaling|Test: Apple's payment appears here
Der bliver ikke trukket penge.|No money is taken.
Spørg en forælder|Ask a parent
Ingen forbindelse|No connection
Fæld én fjende|Defeat one enemy
Så når testhelten niveau 10|Then the test hero reaches level 10
Saml op|Pick up
Gule og bedre|Yellow and better
Helten samler alting op.|Your hero picks up everything.
Almindeligt og blåt udstyr bliver liggende.|Plain and blue gear is left on the ground.
Tryk på navnet, hvis du vil have det alligevel. Guld, eliksirer, ædelsten og alt, der er bedre end dit eget, samles altid op.|Tap the name if you want it anyway. Gold, potions, gems and anything better than your own gear are always picked up.
Grønne og bedre|Green and better
Kun sæt og legendariske ting samles op.|Only set and legendary items are picked up.
Harpunjæger|Harpooner
Kaster harpunen, trækker fjenderne hen til sig og svinger sig selv hen til dem, der ikke kan flyttes.|Throws the harpoon, drags enemies in and swings over to those that will not budge.
Harpunen|The Harpoon
Kæden|The Chain
Havet|The Sea
Harpunkast|Harpoon Throw
Kast harpunen. Den første, den rammer, bliver trukket hen til dig. Bosser står fast og tager mere skade i stedet.|Throw the harpoon. The first enemy it hits is dragged to you. Bosses stand firm and take more damage instead.
Fire på linen|Four on the Line
Harpunen går videre og trækker op til fire fjender med hjem.|The harpoon goes on and drags up to four enemies home.
Tungt træk|Heavy Haul
Den, der bliver trukket ind, slår alle omkring dig omkuld.|The one dragged in knocks down everyone around you.
Entring|Boarding
Sæt harpunen fast, og sving dig hen til fjenden. Alle, hvor du lander, bliver ramt.|Hook the harpoon and swing over to the enemy. Everyone where you land is hit.
Fra dæk til dæk|Deck to Deck
Du kan svinge dig tre gange i træk.|You can swing three times in a row.
Ryd dækket|Clear the Deck
Når du lander, bliver alle slynget væk, og du tager mindre skade i tre sekunder.|When you land, everyone is flung away, and you take less damage for three seconds.
Kædesving|Chain Swing
Sving harpunen i kæden hele vejen rundt om dig.|Swing the harpoon on its chain all the way around you.
Malstrøm|Maelstrom
Alle, kæden rammer, bliver trukket helt ind til dig.|Everyone the chain hits is dragged right in to you.
Lang kæde|Long Chain
Kæden når længere ud og går rundt to gange.|The chain reaches further and goes around twice.
Gennemstik|Run Through
Et langt stød, der går gennem alle på række.|A long thrust that goes through everyone in a line.
Naglet fast|Nailed Down
De, der bliver ramt, sidder fast et øjeblik.|Those hit are stuck for a moment.
Gennembrud|Breakthrough
Du følger selv med stødet og kommer ud på den anden side.|You follow the thrust and come out on the other side.
Modhager|Barbs
Hvalfangeren|The Whaler
Et enkelt, tungt kast. Jo mere liv fjenden har tilbage, jo hårdere rammer det. Linen bliver siddende og river i såret.|A single heavy throw. The more life the enemy has left, the harder it hits. The line stays in and tears at the wound.
Slæbelinen|Tow Line
Fjenden kan ikke komme væk fra dig, så længe linen sidder, og den river dobbelt så hårdt.|The enemy cannot get away from you while the line holds, and it tears twice as hard.
Fangstens ret|Right of Catch
Fælder du fjenden, mens linen sidder, er kastet klar igen, og du heles.|If you kill the enemy while the line holds, the throw is ready again and you are healed.
Stærke arme|Strong Arms
+4 % skade og +8 % kritisk skade pr. rang.|+4% damage and +8% critical damage per rank.
Ankerslag|Anchor Drop
Et anker falder ned. Det trækker fjenderne ind under sig, før det rammer.|An anchor drops from above. It drags enemies in beneath it before it lands.
For anker|At Anchor
Ankeret bliver stående i fire sekunder og holder fjenderne fast i kæder.|The anchor stays for four seconds and holds enemies in chains.
Hiv op|Heave Ho
Du river ankeret hjem til dig, og alle på vejen kommer med.|You wrench the anchor back to you, and everyone in its way comes along.
Bølgebrud|Breaker
En bølge ruller frem, skubber fjenderne foran sig og gør dem langsomme.|A wave rolls forward, pushes enemies ahead of it and slows them.
Tre dønninger|Three Swells
Tre bølger efter hinanden.|Three waves, one after another.
Tilbageløb|Undertow
Bølgen løber tilbage og tager fjenderne med hen til dig.|The wave runs back and brings the enemies to you.
Søben|Sea Legs
+2 % fart og +3 % angrebsfart pr. rang.|+2% speed and +3% attack speed per rank.
Saltet hud|Salted Skin
Blod i vandet|Blood in the Water
Vandet farves rødt, og hajerne kommer. I seks sekunder bider de i fjenderne i blodet.|The water turns red, and the sharks come. For six seconds they bite the enemies in the blood.
Flere finner|More Fins
To hajer bider på samme tid.|Two sharks bite at the same time.
Rødt hav|Red Sea
Blodet følger med dig, og hvert bid heler dig lidt.|The blood follows you, and every bite heals you a little.
Rusten harpun|Rusty Harpoon
Hvalharpun|Whaling Harpoon
Dybets harpun|Harpoon of the Deep
Stram line|Taut Line
Hold linen stram foran dig. Den, der slår, bliver rykket omkuld og trukket helt hen til dig, også skytter.|Hold the line taut in front of you. Whoever strikes is yanked off their feet and dragged right to you, archers too.
Dybets kæber|Jaws of the Deep
Et hvirvlende dyb åbner sig under fjenderne og trækker dem ind mod midten. Så smækker kæberne sammen, to gange.|A swirling deep opens beneath the enemies and drags them to the middle. Then the jaws snap shut, twice.
Hvaldræber|Whale Slayer
Få, tunge stød mod de største|Few, heavy thrusts at the biggest
Gå efter den største først. Dine stød er bedst mod bosser og fjender med meget liv.|Go for the biggest first. Your thrusts are best against bosses and enemies with a lot of life.
Storvildt|Big Game
Du gør 12 % mere skade mod bosser og tunge fjender, og op til 15 % mere mod dem, der har meget liv tilbage.|You deal 12% more damage to bosses and heavy enemies, and up to 15% more to those with a lot of life left.
Skade mod store fjender|Damage to big enemies
Hjertestik|Heartpiercer
Du samler alle kræfter i ét stød. Det rammer kun den første, men endnu hårdere, hvis det er en boss eller en tung fjende.|You put all your strength into one thrust. It only hits the first enemy, but even harder if it is a boss or a heavy enemy.
Den hvide hval|The White Whale
Den hvide hval følger dig i otte sekunder. Den bryder op af jorden dér, hvor der er flest fjender.|The white whale follows you for eight seconds. It breaks out of the ground where the enemies are thickest.
Sørøver|Pirate
Fart og kæder midt i flokken|Speed and chains amid the pack
Træk hele flokken ind, og bliv i bevægelse. Jo flere du får fat i, jo hurtigere bliver du.|Drag the whole pack in and keep moving. The more you catch, the faster you get.
Medvind|Tailwind
Hver fjende, du trækker til dig, giver 4 % hurtigere slag og 2 % mere fart i fire sekunder, op til otte gange.|Every enemy you drag in gives 4% faster attacks and 2% more speed for four seconds, up to eight times.
Angrebsfart, otte gange|Attack speed, eight times
Entrehager|Grappling Hooks
Otte hager flyver ud på én gang og trækker fjenderne ind til dig. Så slår du dem alle.|Eight hooks fly out at once and drag the enemies in to you. Then you strike them all.
Storm om bord|Storm Aboard
Kæden går rundt om dig i otte sekunder, mens du løber hurtigere. Hagerne bliver ved med at trække nye fjender ind.|The chain whirls around you for eight seconds while you run faster. The hooks keep dragging in new enemies.
Harpunen trækker op til fire fjender med hjem, og hver af dem slår alle omkring dig omkuld.|The harpoon drags up to four enemies home, and each of them knocks down everyone around you.
Du kan svinge dig tre gange i træk, og hver gang bliver alle slynget væk.|You can swing three times in a row, and each time everyone is flung away.
Den lange kæde går rundt to gange og trækker alle ind til dig.|The long chain goes around twice and drags everyone in to you.
Du følger med stødet, og de, der bliver ramt, sidder fast.|You follow the thrust, and those hit are stuck.
Fjenden kan ikke komme væk, og fælder du den, er kastet klar igen.|The enemy cannot get away, and if you kill it, the throw is ready again.
Ankeret holder fjenderne fast, og til sidst river du det hjem med dem alle.|The anchor holds the enemies, and at the end you wrench it home with all of them.
Tre bølger, og hver af dem løber tilbage med fjenderne.|Three waves, and each of them runs back with the enemies.
Blodet følger med dig, og to hajer bider på samme tid.|The blood follows you, and two sharks bite at the same time.
Har du trukket en fjende ind, flyver harpunen selv ud efter den næste.|Once you have dragged an enemy in, the harpoon flies out after the next one by itself.
Når du lander, trækker linen alle i nærheden med hen til dig.|When you land, the line drags everyone nearby to you.
Dør en fjende i blodet, bider hajen straks igen.|If an enemy dies in the blood, the shark bites again at once.
Der falder et anker mere lige bagefter.|Another anchor falls right after.
Den, der aldrig slipper|The One That Never Lets Go
Støvler fra det døde skib|Boots from the Dead Ship
Hajtand på en snor|Shark Tooth on a String
Kaptajnens frakke|The Captain's Coat
Fanget!|Caught!
Alle evner er åbne|All skills are unlocked
Evner på højere rang|Skills at higher rank
Vælg mellem de to veje|Choose between the two paths
Vejens evne og ultimative|The path's skill and ultimate
Test: Harpunjægeren|Test: the Harpooner
Den første helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Du spiller med en testhelt, og intet bliver gemt. Du lander ved en flok, der står stille, til du slår.|The first hero for part 2. The figure is borrowed until the real one is made. You play with a test hero, and nothing is saved. You land by a pack that stands still until you strike.
Test: del 2|Test: part 2
Fortsættelsen af historien, akt for akt. Figurerne er lånt, og stemmerne mangler endnu. Du spiller med en testhelt, og intet bliver gemt.|The next part of the story, act by act. The figures are borrowed, and the voices are still missing. You play with a test hero, and nothing is saved.
Svaret|The Answer
Klokkeskræmsel|Bell Scarecrow
Støvsværmer|Dust Swarm
Vandbærer|Water Bearer
Kornkryb|Corn Crawler
Drømmerest|Remnant of a Dream
Det ligner de andre, til nogen larmer. Så lyser øjnene, og klokken slår tre slag og ét.|It looks like the others until someone makes noise. Then its eyes light up, and the bell tolls three strokes and one.
Gå stille forbi, eller fæld det før det fjerde slag. Så når det ikke at kalde.|Walk past quietly, or defeat it before the fourth stroke. Then it never gets to call.
Små møl, der bærer søvnen rundt på vingerne.|Small moths that carry sleep around on their wings.
Støvet gør alle tunge i kroppen, også dens egne. Lok de andre ind i skyen.|The dust makes every body heavy, its own kind included. Lure the others into the cloud.
Den vander kornet med det sidste af havet. Den har glemt, at den må sætte krukken fra sig.|It waters the corn with the last of the sea. It has forgotten that it is allowed to put the jar down.
Slå krukken i stykker, og gå så væk. Alt omkring den begynder at gro.|Break the jar, then step away. Everything around it starts to grow.
Den bor nede mellem stråene og bider dem, der træder på dem.|It lives down among the stalks and bites anyone who steps on them.
En drøm, som ingen vågnede fra.|A dream that nobody woke from.
De sorte marker|The Black Fields
Gå stille. De er lige faldet i søvn.|Walk softly. They have only just fallen asleep.
Nogen har redt op til flere, end der er kommet.|Someone has made more beds than there are guests.
Her gemmer den alt det lys, den har slugt.|This is where it hides all the light it has swallowed.
Det, der gror i stilhed|What Grows in Silence
Klokken er væk, men den nåede at så noget. Gå ned, hvor havet løb hen.|The bell is gone, but it had time to sow something. Go down where the sea ran off to.
Søvngængernes lejr|The Sleepwalkers' Camp
De slog telt. Så lagde de sig et andet sted|They pitched tents. Then they lay down somewhere else
Møllen|The Mill
Vingerne drejer. Der har ikke været korn i den i mange år|The sails are turning. There has been no grain in it for many years
Markvogterens tårn|The Field Warden's Tower
Han holdt øje med kornet. Det holdt også øje med ham|He kept an eye on the corn. It kept an eye on him, too
I går stod de et andet sted|Yesterday they stood somewhere else
Den tomme gård|The Empty Farm
Der er dækket op til fem. Kun den ene stol er slidt|The table is set for five. Only one of the chairs is worn
Høstvognen|The Harvest Cart
Halm, spader og en liste med navne|Straw, spades and a list of names
Læet ved egen|The Shelter by the Oak
Her er ingen klokker. Du må gerne sukke|There are no bells here. You may sigh if you like
Rodens lomme|The Root's Pocket
Den glemte kartoffelkælder|The Forgotten Potato Cellar
Under møllen|Under the Mill
Stille regn|Quiet Rain
Regnen trommer på kornet og dækker dine skridt|The rain drums on the corn and covers your footsteps
Bedet|The Bed
Række efter række af små senge.|Row upon row of small beds.
Stien med lygter|The Lantern Path
Sovesalen|The Dormitory
Drivhuset|The Greenhouse
Det store bed|The Great Bed
Lygtekælderen|The Lantern Cellar
Alt lys, der er blevet væk, er her.|All the light that ever went missing is here.
Rodtrappen|The Root Stair
Den slugte lygte|The Swallowed Lantern
Vejen er et hul fuldt af hav|The way is a hole full of sea
Vandet løber væk, når Lodsen er faldet|The water runs off once the Pilot has fallen
Høstdronningen|The Harvest Queen
Alle kornkryb på markerne er hendes børn. Hun kender dem ikke fra hinanden.|Every corn crawler in the fields is her child. She can't tell them apart.
Markerne er stadig stille. Men nu er det kun kornet, der sover.|The fields are still quiet. But now only the corn is asleep.
Marken, som ingen høster|The Field No One Harvests
Tavs!|Silence!
De vågner!|They're waking!
Krukken!|The jar!
Natsværmeren|The Night Moth
Gør det ondt? Er det snart forbi?|Does it hurt? Will it be over soon?
Hvor mange senge? Hvor mange senge? Hvor mange senge?|How many beds? How many beds? How many beds?
Hvem er du? Hvem er du? Hvem er du?|Who are you? Who are you? Who are you?
Den henter spørgsmålene ud af munden på dem, der sover. Den har aldrig selv haft et.|It takes the questions out of the mouths of those who sleep. It has never had one of its own.
Når den slår tre slag og ét, så løb ind i lyset, før det fjerde.|When it tolls three strokes and one, run into the light before the fourth.
Den Ældste Kande|The Eldest Pitcher
Den bøjer sig og suger. Alt, der lyser, læner sig ind mod den.|It bends down and sucks. Everything that shines leans in towards it.
Den slugte sin første lygte, før der var nogen, der tændte dem. Den er stadig sulten.|It swallowed its first lantern before there was anyone to light them. It is still hungry.
Sluk dens lygter én ad gangen. I mørke tør den ikke lukke låget.|Put out its lanterns one by one. In the dark it dares not close its lid.
Børnene sover igen. De snorker bare.|The children are sleeping again. Just snoring.
Du har støv på skuldrene. Det glimter.|There is dust on your shoulders. It glitters.
Jeg drømte om ingenting i nat. Det var dejligt.|I dreamed about nothing at all last night. It was lovely.
Alle lygterne i lejren brænder klarere i aften. Er det dig?|All the lanterns in the camp burn brighter tonight. Is that your doing?
En plante, der spiser lys. Jeg troede ellers, jeg havde set det hele.|A plant that eats light. And here I thought I had seen everything.
Hvem er du?|Who are you?
Tre slag og ét|Three Strokes and One
Tæt på, langt fra, tæt på. Løb så ind i lyset, før det fjerde slag|Close, far, close. Then run into the light before the fourth stroke
Alt lys på én gang|All the Light at Once
Stil dig mellem strålerne, og gå ét skridt til siden|Stand between the beams, then take one step to the side
Hvert sjette slag drysser støv af vingerne ud foran dig, og fjenderne i skyen bliver langsomme.|Every sixth hit scatters wing dust in front of you, and enemies in the cloud are slowed.
Vingeskæret|The Wing's Edge
Det fjerde slag|The Fourth Stroke
Følehornet|The Antenna
Den, der høster søvnen|The One That Reaps Sleep
Støv på strengen|Dust on the String
Lygten, der blev slugt|The Lantern That Was Swallowed
Ét|One
To|Two
Tre|Three
En slugt lygte|A swallowed lantern
Slukket|Out
Mørkt|Dark
Lyset beskytter den|The light protects it
Ja.|Yes.
Et barn, der sover|A sleeping child
Er der noget under min seng?|Is there something under my bed?
Ikke endnu.|Not yet.
Broder Aske, der sover|Brother Ash, asleep
Kunne jeg have reddet dem?|Could I have saved them?
Én af dem.|One of them.
Det tredje fugleskræmsel er tomt. Der ligger kun lidt blåt støv i halmen.|The third scarecrow is empty. There is only a little blue dust in the straw.
Brok, der sover|Brok, asleep
Sagde min bror noget?|Did my brother say anything?
Han spurgte, om du levede.|He asked if you were alive.
Sylve|Sylve
Støv på læberne|Dust on Their Lips
Tal med Edda i lejren|Talk to Edda in the camp
Klokken nåede at så noget, før den forsvandt.|The bell had time to sow something before it vanished.
Børnene talte i søvne i nat. Alle sammen, på samme tid. De stillede spørgsmål.|The children talked in their sleep last night. All of them, at the same time. They were asking questions.
I morges havde de blåt støv på læberne. Det har jeg også. Jeg kan ikke huske, hvad jeg spurgte om. Det er det værste ved det.|This morning they had blue dust on their lips. So do I. I can't remember what I asked about. That is the worst of it.
Spørgsmål, der ikke var til dig|Questions Not Meant for You
Luk øjnene på de tre store fugleskræmsler på De sorte marker|Close the eyes of the three great scarecrows in the Black Fields
Stort fugleskræmsel|Great scarecrow
De gemmer på det, lejren spurgte om i søvne.|They hold what the camp asked in its sleep.
Den kom også til mig i nat. Jeg havde ikke noget at spørge om. Det fik jeg svar på af dig.|It came to me last night too. I had nothing to ask. You had already given me the answer.
Jeg skulle have hørt det af dig.|I should have heard it from you.
Gartneren|The Gardener
Find den, der passer markerne|Find the one who tends the fields
Nogen har redt op til alle dem, der sover.|Someone has made beds for all those who sleep.
Væk de tre sovende|Wake the three sleepers
En sovende|A sleeper
De vågner ikke af sig selv.|They don't wake by themselves.
De fryser ikke.|They are not cold.
Jo, de drømmer. Om det, de spurgte om.|Yes, they dream. About what they asked.
Jeg har tegnet markerne, sådan som du fortalte om dem. Lygter på række, og en lys plet i midten.|I have drawn the fields the way you described them. Lanterns in rows, and a bright spot in the middle.
Nede fra jorden ligner det marker. Ser man det oppefra, er det et fyr.|From the ground it looks like fields. Seen from above, it is a lighthouse.
Og stjernen over porten, den jeg ikke har givet et navn. Den er blevet større.|And the star above the gate, the one I haven't named. It has grown larger.
Tænd ilden i Drivhuset, og hold den i gang, til Natsværmeren kommer|Light the fire in the Greenhouse, and keep it burning until the Night Moth comes
Ildstedet i Drivhuset|The hearth in the Greenhouse
Et møl kan ikke lade en ild være i fred.|A moth can't leave a fire alone.
Jeg har talt på klokken hele natten. Tre slag, og så ét. Det er ikke en melodi. Det er en samtale.|I counted the bell all night. Three strokes, then one. It isn't a melody. It is a conversation.
“Er der nogen?” Tre ord. Det var det første, Lytteren sagde.|“Is anyone there?” Three words. That was the first thing the Listener ever said.
Og så ét ord til. “Ja.” Den svarer ikke os. Den svarer på et gammelt spørgsmål. Svaret har bare haft lang vej.|And then one more word. “Yes.” It isn't answering us. It is answering an old question. The answer just had a long way to come.
Fæld Natsværmeren i Det store bed|Defeat the Night Moth in the Great Bed
Den henter spørgsmålene hos dem, der sover.|It gathers the questions from those who sleep.
Nogen hos jer spurgte, om der var nogen. Det har ingen andre spurgt mig om.|One of you asked if anyone was there. No one else has ever asked me that.
Jeg gik med det samme. Der er langt.|I set out at once. It is a long way.
Det sidste fugleskræmsel|The Last Scarecrow
Ét fugleskræmsel har stadig øjnene åbne. Det venter på ét spørgsmål, og det vil svare sandt.|One scarecrow still has its eyes open. It is waiting for one question, and it will answer truthfully.
Man kan også lukke dem.|You can also close them.
Spørg, hvor langt der er igen|Ask how far there is left to go
Der går lang tid. Så siger det: “Ikke så langt, som der var.”|A long time passes. Then it says: “Not as far as it was.”
Øjnene går ud, men svaret bliver i dig: +15 % chance for sjældne fund, og dine evner er 6 % hurtigere klar, for altid.|The eyes go out, but the answer stays with you: +15% chance of rare finds, and your skills recharge 6% faster, forever.
Luk dets øjne|Close its eyes
Du lukker øjnene på det, ét ad gangen. Det når at sige det halve af et ord. Så er der mørkt over marken, og for første gang er det bare almindeligt mørke.|You close its eyes, one at a time. It manages to say half a word. Then it is dark over the field, and for the first time it is just ordinary darkness.
Almindeligt mørke: +8 % skade og +2 liv i sekundet for altid.|Ordinary darkness: +8% damage and +2 life per second forever.
Klokken var et frø. Den drak havet for at vande noget, der gror under bunden.|The bell was a seed. It drank the sea to water something that grows beneath the bottom.
Den hører, hvad vi spørger om, når vi sover. Den svarer altid sandt.|It hears what we ask when we sleep. It always answers truthfully.
Markerne bliver passet af en, der spurgte, hvor mange senge hun skulle rede.|The fields are tended by someone who asked how many beds she should make.
Set oppefra er markerne ikke marker. De er et fyr.|Seen from above, the fields are not fields. They are a lighthouse.
“Er der nogen?” spurgte Lytteren engang. Det her er svaret. Det har haft lang vej.|“Is anyone there?” the Listener once asked. This is the answer. It had a long way to come.
Det er på vej. Der er langt endnu, men ikke så langt, som der var.|It is on its way. It is still a long way off, but not as far as it was.
Lys på glas|Light in a Jar
Der gror svampe dernede, der lyser, også når de er plukket. Skaf mig fire. Så slipper jeg for at købe olie til min lygte, og du slipper for at høre på mig.|There are mushrooms down there that glow, even after they are picked. Get me four. Then I won't have to buy oil for my lantern, and you won't have to listen to me.
En lyssvamp|A glowing mushroom
Pluk lyssvampe|Pick glowing mushrooms
De lyser stadig. Den ene lyser ad mig, tror jeg.|They are still glowing. One of them is glowing at me, I think.
Den tungeste krukke|The Heaviest Jar
En af vandbærerne er dobbelt så stor som de andre. Den har båret i så lang tid, at krukken er groet fast. Nogen skal tage den af ryggen på den.|One of the water bearers is twice as big as the others. It has carried for so long that the jar has grown fast. Someone has to take it off its back.
Den, der aldrig satte fra sig|The One That Never Put It Down
Ler. Bare brændt ler. Jeg troede, at det var noget særligt. Det var det måske også.|Clay. Just fired clay. I thought it was something special. Maybe it was that, too.
Ikke en lyd|Not a Sound
En jæger, der larmer, er bare en, der går tur. Fæld fem klokkeskræmsler, før de når det fjerde slag. Så ved jeg, at du kan gå stille.|A noisy hunter is just someone out for a walk. Defeat five bell scarecrows before they reach the fourth stroke. Then I'll know you can walk quietly.
Fæld klokkeskræmsler, før de slår det fjerde slag|Defeat bell scarecrows before they toll the fourth stroke
Fem. Jeg hørte ingenting. Det er det pæneste, jeg kan sige om nogen.|Five. I didn't hear a thing. That is the nicest thing I can say about anyone.
Silje|Silje
Hvisk. Nej, det gør ikke noget, hun hører det alligevel ikke.|Whisper. No, never mind, she can't hear it anyway.
Jeg samler urter. Dernede hvor de andre sover, tør jeg ikke plukke.|I gather herbs. Down there where the others sleep, I don't dare pick any.
Hun skælder ud over, at jeg har ladet hende sove. Hele dagen. Det er det bedste, jeg har hørt.|She is scolding me for letting her sleep. All day long. It is the best thing I have ever heard.
Hun spørger stadig om alt. Nu spørger hun bare mig.|She still asks about everything. Now she just asks me.
Det rigtige svar|The Right Answer
Min søster ligger i et af bedene, og hun vil ikke vågne. Jeg har rusket i hende og råbt og sunget. Hun mumler det samme igen og igen.|My sister is lying in one of the beds, and she won't wake up. I have shaken her and shouted and sung. She mumbles the same thing over and over.
Jeg kan ikke høre, hvad det er. Jeg er for tæt på til at høre det.|I can't hear what it is. I am too close to hear it.
Find ud af, hvad hun spurgte om. Og giv hende så et bedre svar end det, hun fik.|Find out what she asked. And then give her a better answer than the one she got.
Hun ligger i nærheden af møllen. Læg øret helt ned til munden.|She is lying near the mill. Put your ear right down to her mouth.
Så bliver jeg siddende. Hun skal ikke ligge her alene.|Then I'll stay sitting here. She shouldn't lie here alone.
Hører du hende? Hun mumler stadig.|Can you hear her? She is still mumbling.
Læg øret til Siljes søster|Put your ear to Silje's sister
Siljes søster|Silje's sister
Hun mumler uden at åbne øjnene: “Kommer jeg til at savne hende hele livet?” Og så, med en anden stemme: “Ja.”|She mumbles without opening her eyes: “Will I miss her my whole life?” And then, in another voice: “Yes.”
Fortæl Silje, hvad hendes søster fik at vide|Tell Silje what her sister was told
Vores mor døde i vinter. Så det var dét, hun spurgte om.|Our mother died this winter. So that was what she asked.
Det er jo sandt. Hvad skal jeg sige, der er bedre end sandt?|It is true, after all. What can I say that is better than true?
Ja, men ikke alene|Yes, but not alone
“Ja. Og det gør jeg også. Så er vi to om det.” Det hviskede jeg. Hun åbnede øjnene og spurgte, om der var mere suppe. Tag det her. Jeg fandt det i hendes seng, og ingen af os vil have det.|“Yes. And so will I. Then there are two of us.” That is what I whispered. She opened her eyes and asked if there was any more soup. Take this. I found it in her bed, and neither of us wants it.
Nej, det går over|No, it will pass
Jeg sagde, at det går over. Hun åbnede øjnene med det samme og sagde, at jeg lyver. Så skændtes vi, til hun græd, og så grinede hun. Det virkede. Tag det her, og gør aldrig sådan igen.|I told her it will pass. She opened her eyes at once and said I was lying. Then we argued until she cried, and then she laughed. It worked. Take this, and never do that again.
Lauge|Lauge
Sssh! Nej, tal bare. Du er alligevel en halv tone for lav.|Shh! No, go ahead and talk. You are half a tone flat anyway.
Jeg har stemt klokker i fyrre år. En ren tone er en ærlig tone. Det troede jeg.|I have tuned bells for forty years. A pure note is an honest note. That is what I believed.
Jeg har smidt gaffelen i dammen. Den sagde plask. Det var rent.|I threw the fork in the pond. It said splash. That was pure.
Så de lyver ikke. Det gør det kun værre, det, de siger.|So they don't lie. That only makes it worse, the things they say.
Den falske tone|The False Note
Jeg stemmer klokker. Fugleskræmslerne herude har klokker på, og de påstår, at de aldrig lyver.|I tune bells. The scarecrows out here wear bells, and they claim that they never lie.
En løgner kan høres. Der er altid én tone, der er falsk. Jeg har ledt i elleve år, og de er rene, hver eneste. Det kan ikke passe!|You can hear a liar. There is always one note that is false. I have searched for eleven years, and they are pure, every single one. It can't be right!
Slå på tre af dem for mig. Dine ører er friske.|Strike three of them for me. Your ears are fresh.
Her er min stemmegaffel. Hold den op til øret, og slå så på klokken.|Here is my tuning fork. Hold it to your ear, then strike the bell.
Elleve år. Så kan det vel vente til i morgen.|Eleven years. I suppose it can wait until tomorrow.
Slå blidt. Og hold gaffelen tæt på.|Strike gently. And hold the fork close.
Slå på de syngende klokker|Strike the singing bells
Syngende klokker|Singing bells
Klokken synger klart. Gaffelen ved dit øre synger næsten det samme.|The bell sings clearly. The fork at your ear sings almost the same.
Igen er der lidt imellem de to. Altid lige meget, og altid til samme side.|Again there is a small gap between the two. Always the same, and always to the same side.
Tre klokker har samme rene tone. Kun gaffelen er for sig selv.|Three bells share the same pure note. Only the fork stands alone.
Fortæl Lauge, hvad du hørte|Tell Lauge what you heard
Nå? Sig det. Var der én? Bare én, der var falsk?|Well? Out with it. Was there one? Just one that was false?
Det er din stemmegaffel|It's your tuning fork
Giv mig den. Nej. Nej! Den har jeg stemt hver klokke i tre sogne efter. Elleve år. Så var det mig. Hør, hvor pænt de synger, når man lader være med at rette på dem. Tag min amulet. Den larmer heldigvis ikke.|Give it to me. No. No! I have tuned every bell in three parishes by this. Eleven years. So it was me. Hear how nicely they sing when you stop correcting them. Take my amulet. It makes no noise, thankfully.
De er alle sammen rene|They are all pure
Alle sammen. Så er der ikke en løgn på hele marken. Jeg slog selv gaffelen mod knæet bagefter, bare for at høre noget, der var forkert. Og ved du hvad? Det var den. Det var min egen! Tag min amulet. Jeg må sidde lidt.|All of them. Then there isn't a lie in the whole field. Afterwards I struck the fork on my own knee, just to hear something that was wrong. And you know what? It was. It was my own! Take my amulet. I need to sit down for a bit.
Tal med hende|Talk to her
Den ene lille står stadig tom.|The little one still stands empty.
Læg dig ikke. Du ser træt ud, men læg dig ikke.|Don't lie down. You look tired, but don't lie down.
Træd ikke på dem. De er lige faldet i søvn.|Don't step on them. They have only just fallen asleep.
Min mand sejlede ud med vores tre børn. Jeg spurgte, hvor mange senge jeg skulle rede. Den sagde fire. Den ene lille. Så jeg redte op.|My husband sailed out with our three children. I asked how many beds I should make. It said four. One of them small. So I made them.
Så skulle den bruge flere. Nu har jeg redt så mange, at jeg ikke kan tælle dem.|Then it needed more. Now I have made so many that I can't count them.
Sover jeres børn tungt for tiden?|Do your children sleep heavily these days?
Ja. Jeg vækker dem|Yes. I will wake them
Jeg kommer tilbage|I'll be back
Det er dit hjerte. Det kan man godt høre.|That is your heart. I can hear it, you know.
Der er plads. Der er altid plads.|There is room. There is always room.
Den er ikke ond. Den er sulten.|It is not evil. It is hungry.
Nej. Ikke endnu.|No. Not yet.
Du rejser dig igen.|You will get up again.
Det gjorde ondt. Ja.|That hurt. Yes.
De sovende er vågnet og gået hjem. Kun de fire første senge var aldrig blevet brugt.|The sleepers have woken and gone home. Only the first four beds had never been used.
Svaret havde sagt, hvor mange Sylve skulle rede. Det havde aldrig sagt, at nogen kom.|The Answer had told Sylve how many to make. It had never said that anyone was coming.
Nu sidder hun ved bålet, og Gerda rækker hende en skål suppe uden at spørge om noget.|Now she sits by the fire, and Gerda hands her a bowl of soup without asking anything.
Hør.|Listen.
Tre slag. Og så ét.|Three strokes. And then one.
Den kommer ikke fra havet denne gang.|It isn't coming from the sea this time.
Runa går fra kikkerten uden at tørre linsen af. Hun siger ikke noget. Hun peger på jorden.|Runa walks away from the telescope without wiping the lens. She says nothing. She points at the ground.
Alle ved bålet har to skygger. Kun den ene kommer fra ilden.|Everyone by the fire has two shadows. Only one of them comes from the fire.
Der er langt endnu. Men der er ikke så langt, som der var.|It is still a long way off. But not as far as it was.
Langt mod nord står tårnet. Øjet er lukket. Noget løber ned fra det, og sneen smelter, hvor det falder.|Far to the north stands the tower. The eye is closed. Something runs down from it, and the snow melts where it falls.
Langt mod nord løfter nogen hovedet i mørket. Og for første gang siger det noget med sine egne ord: “Er det til mig?”|Far to the north, someone lifts their head in the dark. And for the first time it says something in its own words: “Is that for me?”
Kom fra De sorte marker|Came from the Black Fields
Jeg har sået noget bag muren. Gulerødder. Helt almindelige gulerødder.|I have sown something behind the wall. Carrots. Perfectly ordinary carrots.
De siger ingenting. Jeg har lyttet hele morgenen.|They don't say anything. I have been listening all morning.
Jeg har redt fire senge i mit telt. Det er bare en vane.|I have made four beds in my tent. It is just a habit.
Akt 5 fra begyndelsen|Act 5 from the beginning
Edda har støv på læberne|Edda has dust on her lips
Luk øjnene på de tre store fugleskræmsler|Close the eyes of the three great scarecrows
Hold ilden i gang|Keep the fire burning
Bossen i Det store bed|The boss in the Great Bed
Slutningen|The ending
Det sidste fugleskræmsel, og det, der kommer|The last scarecrow, and what comes after
Vragmand|Wreckman
Lanternefisk|Lantern Fish
Ankerkravler|Anchor Crawler
Vragkysten|The Wreck Coast
Havet er gået. Skibene er blevet.|The sea has left. The ships have stayed.
Kaptajnens sidste kahyt|The Captain's Last Cabin
Vragrøvernes lejr|The Wreckers' Camp
De venter på det næste skib. Det gør de aldrig længe|They are waiting for the next ship. They never wait long
Galionshaven|The Figurehead Garden
De blev savet af og stillet op. De ser stadig samme vej|They were sawn off and set up here. They still look the same way
Det tørre fyr|The Dry Lighthouse
Det lyser over et hav, der ikke er der|It shines over a sea that is not there
Ankerkæden|The Anchor Chain
Bundet på bunden. Vandet kommer igen|Bound on the bottom. The water will be back
Den åbne lastluge|The Open Hatch
Skibet er væk. Lugen er her endnu|The ship is gone. The hatch is still here
Fiskerens kutter|The Fisherman's Cutter
Nettet er fuldt. Af sand|The net is full. Of sand
Den sidste pyt|The Last Puddle
Her samler havet sig, når det er træt|This is where the sea gathers when it is tired
Hvalens bug|The Belly of the Whale
Den strandede ikke. Den tørstede.|It did not run aground. It died of thirst.
Mellem ribbenene|Between the Ribs
Skibet i maven|The Ship in the Stomach
Flåden|The Fleet
Ni skibe, der er kædet sammen til ét.|Nine ships chained together into one.
Kølgangen|The Keel Passage
Kahytterne|The Cabins
Det nederste dæk|The Lowest Deck
Klokkens ror|The Bell's Helm
Man går på havets bund. Alle skibene vender samme vej.|You are walking on the bottom of the sea. All the ships face the same way.
Ni skibe, der er kædet sammen til ét. Kæden går ned.|Nine ships chained together into one. The chain leads down.
Den kom op for at trække vejret, og så var der ikke mere hav.|It came up for air, and then there was no more sea.
Den lange ebbe|The Long Ebb
Der kom tre slag ude fra havet i nat. Og så ét.|Three chimes came in from the sea tonight. And then one.
Tidevandet|The Tide
Vandet kommer|The water is coming
Hold dig væk fra de røde render. Skibene løfter sig, mens det er her|Stay out of the red channels. The ships lift while it is here
Sidder fast|Holding on
Skallen flyder væk!|The shell floats off!
Vandet er gået|The water has gone
Det glimter på bunden. Skynd dig, før det synker ned|Something glints on the seabed. Hurry, before it sinks
I søvne!|In its sleep!
Kornet viser vej|The corn shows the way
Stå helt stille, så glimter kernerne på jorden mod noget, du ikke har fundet|Stand perfectly still, and the grains on the ground glint toward something you haven't found
Skallen er af!|The shell is off!
Lodsen|The Pilot
Du er kommet uden skib. Det er der ikke mange, der gør.|You came without a ship. Not many do.
Hold kursen! Hold kursen, og hold op med at spørge!|Hold your course! Hold your course, and stop asking!
Jeg har fået dem alle sammen i havn. Alle sammen!|I brought them all to harbour. All of them!
Hun spurgte om vej hundrede gange, og hundrede gange fik hun et svar, der passede.|She asked the way a hundred times, and a hundred times she got an answer that was true.
Når havet står over gulvet, så følg lyset. Det går langsommere end dig.|When the sea covers the floor, follow the light. It moves slower than you.
Skibsormen|The Shipworm
Træet knager. Det er ikke skibet, der bevæger sig.|The wood creaks. It is not the ship that is moving.
Den har spist et helt skib indefra. Sømmene spyttede den ud.|It has eaten a whole ship from the inside. It spat out the nails.
Når den er gået gennem gulvet, så gå væk fra de røde ringe. Den kommer op i den sidste.|When it goes through the floor, move away from the red rings. It comes up in the last one.
Lodsens kurs|The Pilot's Course
Gå med lyset. Prikkerne viser, hvor det er på vej hen|Walk with the light. The dots show where it is going
Gennem kølen|Through the Keel
Gå væk fra hver rød ring. Den kommer op i den sidste|Move away from each red ring. It comes up in the last one
Bliv ved med at gå. Ankrene falder, hvor du lige stod|Keep walking. The anchors fall where you just stood
Skibene kommer ét ad gangen. Gå hen, hvor det første lige er sejlet|The ships come one at a time. Go where the first one has just sailed
Bådsmand Torleif|Boatswain Torleif
Klokken, der svarede|The Bell That Answered
Der er ingen knebel i vores klokke. I aftes ringede det alligevel.|There is no clapper in our bell. Last night it rang all the same.
Vi ringede i aftes, som vi plejer. Da rebet hang stille, blev det ved med at ringe.|We rang last night, as we always do. When the rope hung still, the ringing went on.
Hør. Tre slag, og så ét. Det kommer ude fra havet, og der hænger ingen klokke derude. Ysras klokke ligger på bunden, og den klinger dybere.|Listen. Three strokes, and then one. It comes from out at sea, and no bell hangs out there. Ysra's bell lies on the bottom, and it rings deeper.
Maren var nede ved vandet i morges. Der var ikke noget vand.|Maren was down by the water this morning. There was no water.
Det plejer at spørge dig hver morgen. Spurgte det i dag?|It usually asks you every morning. Did it ask today?
Du gav det kronen tilbage, og det holdt sin del af aftalen. Indtil i nat.|You gave it back the crown, and it kept its side of the bargain. Until last night.
Noget ude på havet svarer klokken.|Something out at sea is answering the bell.
Hundrede stævne|A Hundred Bows
Læs de tre skibsbøger på Vragkysten|Read the three ship's logs on the Wreck Coast
En skibsbog|A ship's log
Tæt tåge. Kaptajnen råbte og spurgte om vej. Noget svarede: Ligeud. Det passede. Der var vand nok hele vejen.|Thick fog. The captain called out and asked the way. Something answered: Straight ahead. It was true. There was water enough all the way.
Styrmanden spurgte, om vi nogensinde ser land igen. Den sagde ja. Vi ser det hver dag. Vi kan bare ikke komme fra borde.|The mate asked if we would ever see land again. It said yes. We see it every day. We just cannot get off the ship.
Ingen storm. Ingen skær. Hvorfor vender alle skibene samme vej?|No storm. No rocks. Why do all the ships face the same way?
Fire. Den ene er lille.|Four. One of them is small.
De er ikke forlist. De er sejlet hertil. Hundrede skibe, og hvert eneste peger på klokken.|They were not wrecked. They sailed here. A hundred ships, and every single one points at the bell.
Spørg den ikke om noget. Heller ikke for sjov.|Do not ask it anything. Not even as a joke.
Skibene ved, hvem der kaldte på dem.|The ships know who called them.
Fæld Bådsmand Torleif ved landgangen til Flåden|Slay Boatswain Torleif at the gangway to the Fleet
Er min vagt forbi?|Is my watch over?
Tak. Jeg har spurgt i tres år.|Thank you. I have been asking for sixty years.
Han vogter landgangen til Flåden.|He guards the gangway to the Fleet.
De falske fyr|The False Beacons
Sluk de tre fyr i Flåden|Put out the three beacons in the Fleet
Et falsk fyr|A false beacon
Lad dem brænde! Der er flere på vej ind.|Let them burn! There are more on their way in.
Jeg har fået hvert eneste skib sikkert i havn. Spørg dem selv.|I brought every single ship safely to harbour. Ask them yourself.
Det her er ikke støbt. Se. Der er årer i det.|This was never cast. Look. There are veins in it.
Ingen har hængt den klokke op. Den er groet.|Nobody hung that bell up. It grew.
Fyrene viser flere skibe vej hertil.|The beacons guide more ships here.
Mellem to slag|Between Two Strokes
Hold ankerspillet, og hold stand, mens havet vælter ind|Hold the windlass, and stand your ground while the sea pours in
Ankerspillet|The windlass
Jeg så det herfra. Havet kom ind som en mur, og så løb det ned.|I saw it from here. The sea came in like a wall, and then it ran down.
Lige under klokken er der et hul, og alt vandet forsvinder i det. Et helt hav. Hvad i alverden er så tørstigt?|Right under the bell there is a hole, and all the water vanishes into it. A whole sea. What in the world is that thirsty?
Kun ankeret holder Flåden, når vandet kommer.|Only the anchor holds the Fleet when water comes.
Fæld Lodsen ved klokken|Slay the Pilot by the bell
Jeg spurgte kun om én ting. Hvordan får jeg dem alle sammen sikkert i havn?|I only asked one thing. How do I bring them all safely to harbour?
Den løj ikke. Her ligger de. Ikke ét af dem er sunket. Var det min skyld?|It did not lie. Here they are. Not one of them sank. Was it my fault?
Nej.|No.
Klokken falder, og havet kommer hjem. Nu går det ud og ind igen, som et hav skal. Men nede i hullet, hvor vandet løb hen, er der lys.|The bell falls, and the sea comes home. Now it goes out and in again, as a sea should. But down in the hole, where the water went, there is light.
Så kunne jeg jo have ladet være.|Then I could have just not done it.
Hun leder skibene derhen, hvor klokken kalder.|She guides the ships to where the bell calls.
Lodsens bog|The Pilot's Book
Hun skrev det hele ned. Hvert spørgsmål og hvert svar, hundrede skibe.|She wrote it all down. Every question and every answer, a hundred ships.
Der sidder folk i hele landet og venter på at vide det. Nogle af svarene er slemme.|All over the land people are waiting to know. Some of the answers are bad.
Læs bogen højt ved bålet|Read the book aloud by the fire
Det tager tre aftener. Nogle går, før du er færdig. Den fjerde aften er der færre lys i vinduerne, for der er ingen, de skal vise hjem mere. Senere hilser fremmede på dig ude i landene og siger tak.|It takes three evenings. Some leave before you finish. On the fourth evening there are fewer lights in the windows, for there is no one left to guide home. Later, strangers out in the lands greet you and say thank you.
Tak fra hundrede huse: +10 % liv og +15 % guld for altid.|Thanks from a hundred homes: +10% life and +15% gold forever.
Lad havet få bogen|Let the sea have the book
Den synker langsomt. Hjemme siger du, at der ikke stod noget. Edda kan høre, når folk lyver. Hun nikker alligevel. Lysene i vinduerne bliver ved med at brænde.|It sinks slowly. Back home you say there was nothing in it. Edda can hear when people lie. She nods all the same. The lights in the windows keep burning.
Det, du bærer alene: +10 % skade og +3 % kritisk chance for altid.|What you carry alone: +10% damage and +3% critical chance, forever.
En klokke ude på havet svarer lejrens. Den slår tre slag og så ét.|A bell out at sea is answering the one in camp. It strikes three times, and then once.
Den, der svarer, taler sandt. Skibene fik præcis det, de spurgte om.|The one that answers speaks the truth. The ships got exactly what they asked for.
Skibsbøgerne|The Ship's Logs
Klokken på havet er ikke støbt. Der er årer i den. Den er groet.|The bell at sea was never cast. There are veins in it. It grew.
Havet løb ned i et hul under klokken. Nede i hullet er der lys.|The sea ran down into a hole beneath the bell. Down in the hole there is light.
Kokken fra Haabet|The Cook from the Hope
Der går en kok rundt derude med halvdelen af en kabys på ryggen. Han hed Vilhelm, og han lavede den bedste suppe på kysten.|There is a cook walking about out there with half a galley on his back. His name was Vilhelm, and he made the best soup on the coast.
Han ville ikke have brudt sig om at se sig selv sådan. Gør det hurtigt.|He would not have liked to see himself that way. Make it quick.
Kok Vilhelm|Cook Vilhelm
Han havde en grydeske i støvlen. Den hænger over min dør nu.|He had a ladle in his boot. It hangs above my door now.
Grå guld|Grey Gold
Der ligger en hval på Vragkysten, og inde i den ligger der noget, der dufter så godt, at konger har solgt slotte for det.|There is a whale on the Wreck Coast, and inside it lies something that smells so good that kings have sold castles for it.
Det ser forfærdeligt ud. Tag alt det, du kan finde. Hold vejret imens.|It looks dreadful. Take all you can find. Hold your breath while you do.
En klump ambra|A lump of ambergris
Find ambra i Hvalens bug|Find ambergris in the Belly of the Whale
Puha. Ja. Det er den ægte vare. Du skal bade, før du går hen til de andre.|Phew. Yes. That is the real thing. Have a bath before you go near the others.
Vandet er kommet tilbage! Min bror står i det til livet og griner.|The water is back! My brother is standing in it up to his waist, laughing.
Hundrede skibe. Og hun kendte dem alle ved navn.|A hundred ships. And she knew them all by name.
Spiste den et helt skib? Hvad gjorde den af sømmene?|It ate a whole ship? What did it do with the nails?
Eskild|Eskild
Du har tørre støvler på! Kommer du oppe fra land?|Your boots are dry! Do you come from up on land?
Kaptajnen sagde, at jeg skulle blive ved skibet. Så det gør jeg.|The captain told me to stay with the ship. So I do.
Sand. Rigtigt sand, der er varmt. Det havde jeg glemt.|Sand. Real sand, and it is warm. I had forgotten that.
Jeg er stadig tolv. Men i morges havde jeg fået en bumse!|I am still twelve. But this morning I had a pimple!
Er der andre børn der, hvor du bor? Hvad leger de?|Are there other children where you live? What do they play?
Tolv år|Twelve Years Old
Jeg spurgte engang, hvor længe man er tolv. Det var bare for sjov. Der var en, der svarede: "Så længe du bliver her."|I once asked how long you stay twelve. It was only a joke. Someone answered: "As long as you stay here."
Det er tres år siden. De andre blev gamle, og jeg vaskede dækket.|That was sixty years ago. The others grew old, and I scrubbed the deck.
Jeg tror godt, jeg må gå nu. Men jeg har ikke gået på land i så lang tid. Går du med?|I think I am allowed to go now. But I have not walked on land for so long. Will you come with me?
Jeg skal bare have min pibe! Den ligger i kisten. Så går vi.|I just need my whistle! It is in the chest. Then we go.
Det gør ikke noget. Jeg er her jo i morgen også.|That is all right. I will be here tomorrow too.
Er du klar? Jeg har aldrig været mere klar.|Shall we? I have never been more ready.
Mine fødder er tunge! Mærk selv. Er det sådan, det er at blive ældre? Tag min kniv. Kaptajnen sagde, at jeg fik den, når jeg blev stor.|My feet are heavy! Feel them. Is this what growing older is like? Take my knife. The captain said I would get it when I was big.
En skibskiste|A sea chest
Hent Eskilds pibe i skibskisten|Fetch Eskild's whistle from the sea chest
En fløjte af ben, og et stykke papir med tolv streger på. Under dem står der: igen, igen, igen.|A whistle made of bone, and a piece of paper with twelve marks on it. Beneath them it says: again, again, again.
Følg Eskild op på land|Walk Eskild up to dry land
Der kommer nogen! Jeg løber ikke. Jeg står bare meget stille!|Someone is coming! I am not running. I am just standing very still!
Det dér er Haabet. Og det dér er Marie. Jeg kan dem alle sammen.|That one is the Hope. And that one is the Marie. I know them all.
Man må ikke spørge om noget heroppe, vel? Er det dét? Hov.|You are not allowed to ask anything up here, right? Is that it? Oops.
Det lugter af græs! Kan du lugte det?|It smells of grass! Can you smell it?
Dorthea|Dorthea
Undskyld. Du har vel ikke set et brev? Et lille et. Med blåt lak.|Excuse me. You have not seen a letter, have you? A small one. With blue wax.
Han skrev et brev fra hvert skib, han sejlede med. Elleve skibe. Jeg har ti breve.|He wrote a letter from every ship he sailed on. Eleven ships. I have ten letters.
Nu har jeg elleve. De ligger i rækkefølge.|Now I have eleven. They are in order.
Jeg bliver her lidt endnu. Det er rart at sidde ved siden af hans skib.|I will stay here a little longer. It is nice to sit beside his ship.
Man kan godt være vred på en, man savner. Det går fint sammen.|You can be angry with someone you miss. The two go well together.
Det ellevte brev|The Eleventh Letter
Min mand sejlede i enogtyve år. Han skrev et brev til mig fra hvert skib, og han havde elleve skibe.|My husband sailed for twenty-one years. He wrote me a letter from every ship, and he had eleven ships.
Jeg har ti breve. Det sidste skib ligger derovre, og jeg kan ikke få mig selv til at gå ind i hans kahyt.|I have ten letters. The last ship lies over there, and I cannot bring myself to go into his cabin.
Vil du hente det? Og læse det for mig? Mine øjne er ikke til den slags mere.|Will you fetch it? And read it to me? My eyes are no good for that sort of thing any more.
Skibet hedder Dorthea. Det var hans idé. Jeg syntes, det var for meget.|The ship is called the Dorthea. That was his idea. I thought it was too much.
Nej. Det er også mange år at vente på et brev. Et par dage mere gør ikke noget.|No. It is many years to wait for a letter. A few more days will not matter.
Var der et brev? Du må gerne sige det, hvis der ikke var.|Was there a letter? You may tell me if there was not.
Et brev med blåt lak|A letter with blue wax
Find brevet i kahytten på Dorthea|Find the letter in the cabin of the Dorthea
"Kære Dorthea. I nat spurgte jeg, om du sidder hjemme og venter på mig. Den sagde nej. Så ved jeg det. Pas godt på dig selv."|"Dear Dorthea. Last night I asked if you are sitting at home, waiting for me. It said no. Now I know. Take good care of yourself."
Læs brevet for Dorthea|Read the letter to Dorthea
Du har det. Jeg kan se det på dig. Læs det for mig. Hele brevet, også hvis det er slemt.|You have it. I can see it on your face. Read it to me. The whole letter, even if it is bad.
Læs hele brevet|Read the whole letter
Nej, siger den? Nej. Jeg sad ikke hjemme. Jeg var ude at lede efter ham! Hver eneste dag, i alle havne. Åh, din dumme mand. Det skulle du have spurgt om.|It said no? No. I was not sitting at home. I was out looking for him! Every single day, in every harbour. Oh, you foolish man. That is what you should have asked.
Læs kun det første og det sidste|Read only the beginning and the end
"Kære Dorthea. Pas godt på dig selv." Er det alt? Det ligner ham. Han var aldrig god til lange breve. Men du holdt en pause, dér i midten. Det gør ikke noget. Du mente det godt.|"Dear Dorthea. Take good care of yourself." Is that all? That is just like him. He was never good at long letters. But you paused, there in the middle. It does not matter. You meant well.
Børge|Børge
Rør ikke ved damerne! De er talt.|Do not touch the ladies! They are counted.
Galionsfigurer. Fireogtredive af dem. Folk giver gode penge for et ansigt.|Figureheads. Thirty-four of them. People pay good money for a face.
Hun står, hvor hun skal. Jeg har bundet hende. For en sikkerheds skyld.|She stands where she should. I have tied her down. Just to be safe.
De vender sig stadig om natten. Alle sammen samme vej. Jeg er holdt op med at rette på dem.|They still turn at night. All of them the same way. I have stopped putting them straight.
Jeg har tænkt på noget. Måske er de ikke til salg.|I have been thinking. Maybe they are not for sale.
Damen, der gik|The Lady Who Walked
Jeg samler galionsfigurer. Saver dem af, sætter dem på række, sover godt om natten. Fireogtredive damer.|I collect figureheads. Saw them off, line them up, sleep well at night. Thirty-four ladies.
I morges var der treogtredive, og der går spor herfra. Store spor. Jeg er skrothandler, jeg er ikke dum. Træ går ikke.|This morning there were thirty-three, and there are tracks leading off. Big tracks. I deal in scrap, I am not stupid. Wood does not walk.
Find hende. Og find ud af, hvem der har taget hende.|Find her. And find out who took her.
Hun har et blåt tørklæde og en revne i kinden. Man kan ikke tage fejl.|She has a blue scarf and a crack in her cheek. You cannot mistake her.
Nej, nej. Det er jo også bare et stykke træ. Det siger jeg også til mig selv.|No, no. It is only a piece of wood. That is what I tell myself too.
Er hun fundet? Jeg har talt de andre tre gange, mens du var væk.|Has she been found? I have counted the others three times while you were gone.
Der er hun jo! En krabbe? Med min dame på ryggen? Så er det, fordi de alle sammen vil derhen. Mod den klokke. Tag det her. Det sad i hendes hånd, og jeg vil ikke have det liggende.|There she is! A crab? With my lady on its back? Then it is because they all want to go there. Towards that bell. Take this. It was in her hand, and I do not want it lying around.
Følg sporene fra Børges galionsfigurer|Follow the tracks from Børge's figureheads
Brede furer i sandet, og mellem dem et langt, lige slæb. Nogen har trukket noget tungt.|Broad furrows in the sand, and between them one long, straight drag mark. Someone has been hauling something heavy.
En kvinde af træ står med ryggen til. Så rejser hun sig, og der er ben under hende.|A woman of wood stands with her back to you. Then she rises, and there are legs beneath her.
Den nye galionsfigur|The New Figurehead
Få galionsfiguren tilbage|Get the figurehead back
Skibsdreng fra Vragkysten|Ship's boy from the Wreck Coast
Jeg er tretten nu! Det blev jeg i går. Den her er til dig, for den er blevet for lille til mig.|I am thirteen now! I turned thirteen yesterday. This is for you, because it is too small for me now.
Maren lærer mig at dykke. Jeg må ikke spørge hende om mere end ti ting om dagen.|Maren is teaching me to dive. I am not allowed to ask her more than ten things a day.
Jeg har fået en seng, der ikke gynger. Det er meget svært at sove i den.|I got a bed that does not rock. It is very hard to sleep in.
Der er en hund her! En rigtig hund!|There is a dog here! A real dog!
Ni. Men det er ikke det, du skulle have talt.|Nine. But that is not what you should have counted.
Nej. De har ikke spist siden.|No. They have not eaten since.
Vandet kommer tilbage. Det siger ikke, hvor længe det bliver.|The water will come back. It does not say how long it will stay.
Hun er lige foran dig.|She is right in front of you.
Den døde af tørst.|It died of thirst.
Det dér er min kaptajns skib. Det er mindre, end jeg husker.|That is my captain's ship. It is smaller than I remember.
Jeg spurgte også engang. Jeg har fortrudt svaret, ikke spørgsmålet.|I asked too, once. I regret the answer, not the question.
Eskild er flyttet ind|Eskild moved in
Begyndelsen|The beginning
Klokken svarer. Tal med Edda|The bell answers. Talk to Edda
Landet, tidevandet og skibsbøgerne|The land, the tide and the ship's logs
Ved landgangen til Flåden|At the gangway to the Fleet
De falske fyr i Kahytterne|The false beacons in the Cabins
Hold ankerspillet|Hold the windlass
Bossen ved Klokkens ror|The boss at the Bell's Helm
Controlleren er klar|Controller ready
Controlleren er koblet fra|Controller disconnected
Du kan styre på skærmen imens|You can use the screen meanwhile
Controller|Controller
Slå, tal og brug|Attack, talk and use
Skift opgave|Switch quest
Vælg|Select
Skift side|Switch page
Forbundet:|Connected:
Ikke forbundet. Tænd den, og tryk på en af dens knapper.|Not connected. Turn it on and press one of its buttons.
Tryk på en knap|Press a button
Venstre pind går, og højre pind sigter.|The left stick walks and the right stick aims.
Vælg en handling, og tryk på den knap, du vil bruge.|Choose an action, then press the button you want to use.
Byt A med B og X med Y|Swap A with B and X with Y
Brug den, hvis knapperne gør det omvendte af det, der står.|Use this if the buttons do the opposite of what they say.
Byt om på pindene|Swap the sticks
Vibration i controlleren|Controller vibration
Knapsymboler|Button symbols
Venstre pind|Left stick
Højre pind|Right stick
Gå og løb|Walk and run
Peg, hvor du vil slå. Hold en evne nede imens for at sigte|Point where you want to strike. Hold a skill meanwhile to aim it
Gå med venstre pind|Walk with the left stick
Hold en evneknap nede, og peg med højre pind. Evnen kommer, når du slipper|Hold a skill button and point with the right stick. The skill fires when you let go
Slå med den her, lige før fjenden rammer. Så vakler den|Use this just before the enemy hits. Then it staggers
Du er steget et niveau. Åbn dine evner, og vælg en|You have levelled up. Open your skills and choose one
En af dine evner kan nu virke på to måder. Åbn dine evner, og vælg|One of your skills can now work in two ways. Open your skills and choose
Åbn dine evner. Der er et valg, der venter på dig|Open your skills. A choice is waiting for you
Her er du i sikkerhed. Tal med folk, og tag vejstenen ned igen|You are safe here. Talk to people, and take the waystone back down
Hvert syvende slag kaster et anker ned over den, du rammer.|Every seventh hit drops an anchor on the enemy you strike.
Kommer du under halvt liv, lukker en skal sig om dig i tre sekunder. Den er klar igen efter tyve.|When you drop below half life, a shell closes around you for three seconds. It is ready again after twenty.
Har du stået eller gået stille et øjeblik, rammer dit næste slag en ekstra gang, og fjenden svimler.|When you have stood still or walked quietly for a moment, your next hit lands twice and stuns the enemy.
Hver fjerde fjende, du fælder, slår en klokke. Klangen rammer alle i nærheden og gør dem svimle.|Every fourth enemy you kill rings a bell. The sound hits everyone nearby and stuns them.
Hver tredje fjende, du fælder, efterlader et frø. Det springer ud, når den næste kommer for tæt på.|Every third enemy you kill leaves a seed. It bursts open when the next one comes too close.
Når du ruller, bliver der et falsk lys tilbage. Det trækker fjenderne til sig, og så brister det.|When you roll, you leave a false light behind. It draws enemies in, and then it bursts.
Hver fjerde evne sender en bølge ud til alle sider og giver dig noget af din mana igen.|Every fourth skill sends a wave out in all directions and gives back some of your mana.
Lodsens kniv|The Pilot's Knife
Ankeret, der aldrig kom op|The Anchor That Never Came Up
Pejlestaven|The Sounding Staff
Kølens krumning|The Curve of the Keel
Den sidste kurs|The Last Course
Den, der fandt havn|The One That Found Harbour
Sugesnablen|The Drinking Tongue
Den udhulede skal|The Hollowed Shell
Det falske fyr|The False Beacon
Hætten fra havets bund|The Hood from the Seabed
Klokkens tunge|The Bell's Tongue
Listesko|Hush Shoes
Gartnerens fingre|The Gardener's Fingers
Kappen, der holder vejret|The Cloak That Holds Its Breath
Den sidste udkig|The Last Lookout
Han råbte, at der var land. Så blev der for meget af det.|He shouted that there was land. Then there was too much of it.
Fyrpigen|The Beacon Girl
Hun holdt lyset tændt hver nat. Hun sagde aldrig til nogen, at det stod det forkerte sted.|She kept the light burning every night. She never told anyone it stood in the wrong place.
Ankerkongen|The Anchor King
Hvert skib, der sank, gav den et anker mere at bære.|Every ship that sank gave it one more anchor to carry.
Den våde brudgom|The Drenched Groom
Han sejlede hjem til sit bryllup. Nogen venter på ham i mosen.|He was sailing home to his wedding. Someone is waiting for him in the bog.
Den, der vandede for meget|The One Who Watered Too Much
Den får besked på at stoppe, når marken siger til. Marken siger aldrig til.|It was told to stop when the field says so. The field never says so.
Drømmen uden ejer|The Dream Without an Owner
Den leder efter den, der drømte den. De skiltes på et godt sted.|It is looking for the one who dreamed it. They parted at a good place.
Den hvide sværm|The White Swarm
De fandt et lys, der ikke brændte dem. Nu passer de på det.|They found a light that did not burn them. Now they guard it.
Den øverste rå|The Highest Yard
Der er lys langs vejen på Vragkysten. Nogen har bygget huse af skibene.|There are lights along the road on the Wreck Coast. Someone has built houses from the ships.
Vi spurgte, om der var land forude. Det var der. Jeg har gravet min løn ned ved ankeret.|We asked if there was land ahead. There was. I have buried my pay by the anchor.
Til den, der finder den her: Havet venter ikke på mig. Tag det, der ligger ved ankeret.|To whoever finds this: The sea will not wait for me. Take what lies by the anchor.
Kaptajnen siger, at klokken kalder os hjem. Jeg graver min ring ned ved ankeret, til jeg er sikker.|The captain says the bell is calling us home. I am burying my ring by the anchor until I am sure.
Kære mor. Jeg kan gå hele vejen hjem nu. Jeg skal bare hente det, jeg gemte ved ankeret.|Dear mother. I can walk all the way home now. I just need to fetch what I hid by the anchor.
Lydløst|Silent
Skallen lukker sig|The shell closes
Ankeret står på dit lille kort|The anchor is on your small map
Kisten er groet til|The chest is overgrown
Den åbner sig, når vandet kommer|It opens when the water comes
Havet har åbnet kisten|The sea has opened the chest
Den bliver ved med at være åben|It will stay open
Det lå her endnu|It was still here
Ingen har hentet det|Nobody came back for it
Klokkerne sover|The bells are asleep
Gå helt stille hen til kisten. Så giver den mere|Walk up to the chest very quietly, and it gives more
Lysfrø|Light seeds
De flyver fra larm. Saml alle fem|They flee from noise. Gather all five
Alle fem lysfrø|All five light seeds
De slår rod i din hånd, og så er de væk|They take root in your hand, and then they are gone
Klokkerne sover endnu|The bells are still asleep
Lodsens lampeglas|The Pilot's Lamp Glass
Nektarkolben|The Nectar Flask
Alkymist|Alchemist
Kaster flasker, der reagerer med hinanden på jorden: ild tænder olie, og gift springer i luften. Hver tredje flaske er ild.|Throws flasks that react with each other on the ground: fire lights oil, and poison blows up. Every third flask is fire.
Ildkolbe|Fire Flask
En kolbe med ild. Den tænder olie og sprænger giftskyer.|A flask of fire. It lights oil and blows up poison clouds.
Tre kolber|Three Flasks
Du kaster tre kolber i en vifte.|You throw three flasks in a fan.
Vedvarende ild|Lasting Fire
Ilden bliver liggende og brænder i fire sekunder.|The fire stays on the ground and burns for four seconds.
Tre kolber i en vifte, og ilden bliver liggende efter dem alle.|Three flasks in a fan, and the fire stays behind after all of them.
Giftsky|Poison Cloud
En sky af gift, der bliver hængende. Rammer du den med ild, springer den. Rammer du den med frost, bliver den til krystaller.|A cloud of poison that lingers. Hit it with fire and it blows up. Hit it with frost and it turns to crystals.
Krybende tåge|Creeping Fog
Skyen er større og kryber selv efter fjenderne.|The cloud is bigger and creeps after the enemies by itself.
Hosteanfald|Coughing Fit
Fjender i skyen hoster og må stå stille igen og igen.|Enemies in the cloud cough and have to stop again and again.
Den store sky kryber efter fjenderne, og de hoster i den.|The big cloud creeps after the enemies, and they cough inside it.
Frostkolbe|Frost Flask
En kolbe med frost. Den gør fjenderne stive af kulde et øjeblik og derefter langsomme.|A flask of frost. It freezes enemies stiff for a moment and then leaves them slow.
Glasskår|Glass Shards
Kolben splintres, og ti skår flyver ud til alle sider.|The flask shatters, and ten shards fly out in all directions.
Rimtæppe|Carpet of Rime
Jorden bliver liggende frossen i fem sekunder.|The ground stays frozen for five seconds.
Skårene flyver ud til alle sider, og jorden bliver liggende frossen.|The shards fly out in all directions, and the ground stays frozen.
Oliekolbe|Oil Flask
En pøl af olie, som fjenderne går langsomt i. Tænd den med ild.|A pool of oil that slows enemies down. Light it with fire.
Den store dunk|The Big Jug
Pølen er meget større og ligger længere.|The pool is much bigger and lasts longer.
Klæbrig olie|Sticky Oil
Fjenderne hænger fast i olien, og den brænder hårdere.|Enemies get stuck in the oil, and it burns harder.
En stor pøl, som fjenderne hænger fast i.|A big pool that enemies get stuck in.
Stærkere bryg|Stronger Brew
+7 % skade og +2 % brændende skade pr. rang.|+7% damage and +2% burning damage per rank.
Fyrværkeri|Fireworks
En kasse med raketter. De finder selv fjenderne og tænder alt, de rammer.|A crate of rockets. They find the enemies by themselves and light everything they hit.
Kanonslag|Big Bangers
Til sidst springer hele kassen.|At the end the whole crate blows up.
Lang lunte|Long Fuse
Der er seks raketter mere i kassen.|There are six more rockets in the crate.
Seks raketter mere, og til sidst springer hele kassen.|Six more rockets, and at the end the whole crate blows up.
Syrebad|Acid Bath
Syre, der æder rustningen. De, der bliver ramt, tager 18 % mere skade i fem sekunder.|Acid that eats through armour. Those it hits take 18% more damage for five seconds.
Kongevand|Royal Water
De tager 30 % mere skade i stedet.|They take 30% more damage instead.
Syreregn|Acid Rain
Det regner med syre på stedet tre gange.|It rains acid on the spot three times.
Kongevand regner ned tre gange.|Royal water rains down three times.
Koncentrat|Concentrate
+4 % skade og +1,5 % kritisk chance pr. rang.|+4% damage and +1.5% critical chance per rank.
De, der bliver ramt, er forgiftet i seks sekunder. Dør en af dem, springer smitten til tre andre.|Those it hits are poisoned for six seconds. If one of them dies, the contagion jumps to three others.
Epidemi|Epidemic
Smitten springer også, mens de lever.|The contagion also jumps while they live.
Bristefærdig|Ready to Burst
De smittede brister, når de dør, og rammer alle omkring sig.|The infected burst when they die and hit everyone around them.
Smitten springer, mens de lever, og de brister, når de dør.|The contagion jumps while they live, and they burst when they die.
Øvede fingre|Practised Fingers
+3 % angrebsfart og 1,5 % kortere ventetid pr. rang.|+3% attack speed and 1.5% shorter cooldowns per rank.
Hærdet mave|Hardened Stomach
+5 % liv og +4 rustning pr. rang.|+5% life and +4 armour per rank.
Styrkebryg|Strength Brew
Du tømmer flasken i én slurk og kaster den efter den nærmeste. I otte sekunder gør du 22 % mere skade og løber hurtigere.|You empty the flask in one gulp and throw it at the nearest enemy. For eight seconds you deal 22% more damage and run faster.
Bjørneblod|Bear's Blood
Du tager også 25 % mindre skade, så længe brygget virker.|You also take 25% less damage while the brew works.
Kviksølv|Quicksilver
Du kaster også hurtigere, og dine evner er hurtigere klar.|You also throw faster, and your skills are ready sooner.
Du tager mindre skade, kaster hurtigere, og dine evner er hurtigere klar.|You take less damage, throw faster, and your skills are ready sooner.
Krudttønde|Powder Keg
En tønde krudt med tændt lunte. Rammer du den med ild, før den selv springer, slår den endnu hårdere.|A keg of gunpowder with a lit fuse. Hit it with fire before it goes off by itself, and it strikes even harder.
Pestkolbe|Plague Flask
En tung, grøn tåge, der jager fjenderne og smitter alle, den rører.|A heavy green fog that hunts the enemies and infects everyone it touches.
Pyroman|Pyromaniac
Læg olie og gift ud, og sæt ild til det hele. Dine reaktioner når længere ud.|Lay out oil and poison, then set fire to all of it. Your reactions reach further.
Tønder, flammer og store brag|Kegs, flames and big bangs
Kort lunte|Short Fuse
Du gør 12 % mere skade mod det, der brænder, og dine tre reaktioner er 25 % større.|You deal 12% more damage to anything that burns, and your three reactions are 25% bigger.
Hele hylden|The Whole Shelf
I otte sekunder kaster du alt på hylden. Kolber med ild regner ned over fjenderne, og til sidst kommer det store brag.|For eight seconds you throw everything on the shelf. Flasks of fire rain down on the enemies, and at the end comes the big bang.
Skade mod brændende fjender|Damage to burning enemies
Giftmester|Poison Master
Smit den første, og lad resten klare sig selv. Forgiftede fjender er svage.|Infect the first one and let the rest take care of itself. Poisoned enemies are weak.
Gift, der breder sig af sig selv|Poison that spreads by itself
Langsom gift|Slow Poison
Forgiftede fjender tager 10 % mere skade og slår 12 % svagere.|Poisoned enemies take 10% more damage and hit 12% weaker.
Den grønne time|The Green Hour
Tågen følger dig i otte sekunder. Alle, der kommer nær, bliver forgiftet, og til sidst bliver tågen til krystal og springer.|The fog follows you for eight seconds. Everyone who comes close is poisoned, and at the end the fog turns to crystal and shatters.
Skade mod forgiftede fjender|Damage to poisoned enemies
Røgbombe|Smoke Bomb
Knus en røgbombe for dine fødder lige før et slag. Fjenderne kan ikke se dig i røgen, og du løber hurtigere. Skud flyver tilbage.|Smash a smoke bomb at your feet right before a hit. Enemies can't see you in the smoke, and you run faster. Shots fly back.
Den store blanding|The Great Mixture
Alt, hvad du har i tasken, på én gang. Først frost, så gift, og til sidst ild.|Everything in your bag at once. First frost, then poison, and finally fire.
Skrabet kolbe|Scratched Flask
Blyglas|Lead Glass
Den sorte retort|The Black Retort
Flasken uden bund|The Bottomless Flask
Et øjeblik efter falder der en ildkolbe mere det samme sted.|A moment later one more fire flask falls on the same spot.
Det plettede forklæde|The Stained Apron
Når en giftsky reagerer, bliver der en mindre sky tilbage.|When a poison cloud reacts, it leaves a smaller cloud behind.
Støvler med svedne såler|Boots with Singed Soles
Når du ruller, taber du en pøl olie bag dig.|When you roll, you spill a pool of oil behind you.
Den sidste patients navneskilt|The Last Patient's Name Tag
Smitten springer til dobbelt så mange.|The contagion jumps to twice as many.
Flammehav!|Sea of Flames!
Brag!|Bang!
Krystal!|Crystal!
Træd et skridt tilbage. Nej, to.|Take one step back. No, two.
Hver eneste plante her står i mine bøger. Som gift.|Every single plant here is in my books. As poison.
Den svarede også mig. Den er meget præcis. Det er det værste ved den.|It answered me too. It is very precise. That is the worst thing about it.
Test: Alkymisten|Test: the Alchemist
Den anden helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Prøv at kaste ild på olie og på gift, og frost på gift. Du spiller med en testhelt, og intet bliver gemt.|The second hero for part 2. The figure is borrowed until the real one is made. Try throwing fire at oil and at poison, and frost at poison. You are playing a test hero, and nothing is saved.
Skibet letter snart|The ship is about to lift
Gå ind under det, når vandet er kommet|Go in under it once the water has come
Sandet er tørt|The sand is dry
Muslingerne har lukket sig. Vandet kommer igen|The mussels have closed. The water will come again
Vandet er på vej|The water is on its way
Bliv på bredden, til det er gået igen|Stay on the bank until it has gone again
Muslingerne er åbne|The mussels are open
Skynd dig, før sandet er tørt|Hurry, before the sand is dry
Fra Haabet|From the Hope
Hun sover|She is asleep
Hun hører dig|She can hear you
Stå stille, til hun går videre|Stand still until she walks on
En spire|A sprout
Stå helt stille ved den, til den tør komme op|Stand perfectly still beside it until it dares to come up
Mand fra Haabet|Man from the Hope
Ragna|Ragna
Ingeborg|Ingeborg
Kan du høre dem knage? De ligger ikke godt.|Can you hear them creak? They are not lying well.
Et skib skal have vand under sig. Ellers glemmer det, hvad det er.|A ship needs water under it. Otherwise it forgets what it is.
Jeg har mønterne i lommen. De er stadig våde. Det bliver de nok ved med.|I have the coins in my pocket. They are still wet. I expect they always will be.
Så du, hvor let det løftede sig? Femogtyve ton eg. Jeg byggede det godt.|Did you see how lightly it lifted? Twenty-five tons of oak. I built it well.
Jeg tegner et nyt skib. Det skal have et bord, man kan spise ved, og ingen mønt.|I am drawing a new ship. It will have a table you can eat at, and no coin.
Mønten under kølen|The Coin Under the Keel
Jeg byggede de to skibe, der spærrer genvejene. Under kølen på hvert af dem slog jeg en sølvmønt fast, så de altid ville komme hjem.|I built the two ships that block the short cuts. Under the keel of each I fixed a silver coin, so they would always come home.
De kom hertil i stedet, og jeg tror, det er mønterne, der holder på dem.|They came here instead, and I think it is the coins that are holding them.
Hver gang havet kommer, letter de et øjeblik. Så kan man nå ind under. Jeg er for gammel til at løbe. Er du?|Each time the sea comes in, they lift for a moment. Then you can reach underneath. I am too old to run. Are you?
Vent på de tre slag og det ene. Når skibet letter, løber du. Når det synker igen, skal du være ude.|Wait for the three strokes and the one. When the ship lifts, you run. When it settles again, you had better be out.
Klogt. Jeg ville heller ikke kravle ind under noget, jeg selv har bygget.|Wise. I would not crawl under anything I had built myself either.
Lyt efter klokken. Skibet letter, når vandet kommer, og ikke et øjeblik før.|Listen for the bell. The ship lifts when the water comes, and not a moment sooner.
To mønter. Den ene har min fars tandmærker, for han stolede aldrig på sølv. Tag den her. Den sad på roret af det første skib, jeg byggede. Det kom altid hjem.|Two coins. One has my father's tooth marks in it, because he never trusted silver. Take this. It sat on the rudder of the first ship I built. That one always came home.
En sølvmønt|A silver coin
Hent sølvmønterne under de to skibe, mens havet løfter dem|Fetch the silver coins from under the two ships while the sea lifts them
Mønten sidder løst. Den falder ned i din hånd, som om den har ventet.|The coin is loose. It drops into your hand as if it had been waiting.
Den anden mønt er varm. Over dig knager hele skibet, og så lyder det næsten som en sang.|The second coin is warm. Above you the whole ship creaks, and then it almost sounds like a song.
Nikolaj|Nikolaj
Stå stille et øjeblik. Nej, gå bare. Den var alligevel tom.|Stand still a moment. No, walk on. It was empty anyway.
Muslingerne åbner sig, når havet lige er gået. Så lukker de igen og siger ikke mere den dag.|The mussels open when the sea has just gone out. Then they close again and say no more that day.
Hun græd. Så spurgte hun, hvorfor jeg lugtede af krabbe.|She cried. Then she asked why I smelled of crab.
Hun har den på, når hun fodrer hønsene. Jeg har aldrig set noget så fint.|She wears it when she feeds the hens. I have never seen anything so fine.
Fjorten år for sent|Fourteen Years Late
Da jeg friede, lovede jeg min kone en perlekæde. Det er fjorten år siden. Hun siger, at hun har glemt det. Det siger hun, hver gang vi ser en perlekæde.|When I proposed, I promised my wife a string of pearls. That was fourteen years ago. She says she has forgotten it. She says so every time we see a string of pearls.
Der ligger perler i renderne, lige når havet har trukket sig tilbage. Muslingerne står åbne, til sandet er tørt.|There are pearls in the channels, just after the sea has drawn back. The mussels stay open until the sand is dry.
Mit knæ kan ikke løbe om kap med et hav. Kan dine?|My knees cannot race a sea. Can yours?
Stil dig på bredden, og vent på vandet. Når det er gået, har du et kvart minut.|Stand on the bank and wait for the water. Once it has gone, you have a quarter of a minute.
Fjorten år er heller ikke så meget. Det siger hun også selv.|Fourteen years is not so very long either. She says so herself.
Var du i renden, før sandet tørrede? Det er hele hemmeligheden.|Were you in the channel before the sand dried? That is the whole secret.
Fem! Så er der også til låsen. Hun kommer til at sige, at det ikke var nødvendigt. Og så kommer hun til at tage den på. Den her er fra mig. Den lå i en musling, der var alt for stor.|Five! That leaves one for the clasp. She is going to say there was no need. And then she is going to put it on. This one is from me. It was inside a mussel that was far too big.
En åben musling|An open mussel
Saml perler i renderne, lige når havet er gået|Gather pearls in the channels just after the sea has gone out
En musling så stor som en hånd. Perlen er lun, som om nogen lige har sluppet den.|A mussel as big as a hand. The pearl is warm, as if someone had only just let go of it.
Karen|Karen
Spørg mig ikke om noget. Jeg har fået nok af svar.|Don't ask me anything. I have had enough of answers.
Man kan få lov at spørge om alt herude. Det er derfor, man skal lade være.|Out here you can ask about anything. That is exactly why you shouldn't.
Tre køer og en båd. Han har også skrevet, hvem der skylder ham penge. Det er kun mig.|Three cows and a boat. He also wrote down who owes him money. It is only me.
Jeg spurgte aldrig, hvad der lå i kisten. Det var det eneste spørgsmål, jeg manglede.|I never asked what was in the chest. It was the one question I left out.
Tre svar og tre kister|Three Answers and Three Chests
Jeg spurgte stemmen ude ved klokken, om min far havde efterladt mig noget. "Ja," sagde den.|I asked the voice out by the bell whether my father had left me anything. "Yes," it said.
Det ligger i en kiste, og der er tre. Jeg spurgte, om der er et anker ved den rigtige. "Ja." Om der brænder en lygte ved den. "Nej." Om der er noget farligt i de andre. "Ikke for mig."|It is in a chest, and there are three. I asked if there is an anchor by the right one. "Yes." If a lantern is burning beside it. "No." If there is anything dangerous in the others. "Not to me."
Så gik jeg. Vil du se efter?|Then I left. Will you go and look?
Et anker og ingen lygte. Den lyver aldrig. Det er det, der er så trættende ved den.|An anchor and no lantern. It never lies. That is what is so tiring about it.
Så lader vi den stå. Far har også ventet længe på mig.|Then we leave it where it is. Father waited a long time for me, too.
Et anker ved kisten, og ingen lygte. Husk, at den mente begge dele.|An anchor by the chest, and no lantern. Remember that it meant both.
En gældsbog! Han skyldte for tre køer og en båd. Den sagde, at han havde efterladt mig noget. Det passer jo! Men se, der var pakket noget ind i hans tørklæde. Tag det. Jeg beholder tørklædet.|A book of debts! He owed for three cows and a boat. It said he had left me something. Well, that is true! But look, there was something wrapped in his scarf. Take it. I will keep the scarf.
En gammel kiste|An old chest
Find den rigtige af de tre kister ud fra svarene|Find the right one of the three chests by using the answers
Et anker, og ingen lygte. Kisten er ikke låst. Indeni ligger en tyk bog og et tørklæde.|An anchor, and no lantern. The chest is not locked. Inside lie a thick book and a scarf.
Både et anker og en lygte. Kisten er tom, men noget har ligget og ventet ved den.|Both an anchor and a lantern. The chest is empty, but something has been lying in wait beside it.
Her er kun lygten. Den er tændt af nogen, der gerne vil have besøg.|There is only the lantern here. It was lit by someone who would like a visitor.
Magda|Magda
Kom ind i lyset. Så kan jeg se, om du trækker vejret.|Come into the light, so I can see whether you are breathing.
Min far passede fyret. Nu er han gået ned til markerne for at sove, siger mor. Han kan sove fra alt.|My father kept the lighthouse. Now he has gone down to the fields to sleep, Mother says. He can sleep through anything.
Jeg tænder lygten hver aften. I går kom der én til. Han takkede og gik videre.|I light the lantern every evening. Yesterday one more came. He said thank you and walked on.
Der er ingen, der går i ring dernede mere. Jeg har set på sporene.|No one walks in circles down there any more. I have looked at the tracks.
De tre fra Haabet|The Three from the Hope
Tre mænd fra Haabet går rundt i ring derude. De leder efter land, og hver gang de ser et lys, følger de det. Det har altid været det forkerte.|Three men from the Hope are walking in circles out there. They are looking for land, and every time they see a light, they follow it. It has always been the wrong one.
Tag min lygte. De går efter den, hvis du går, så de kan følge med. Før dem op til græsset.|Take my lantern. They will follow it if you walk slowly enough for them to keep up. Lead them up to the grass.
Husk vandet. De er druknet én gang.|Mind the water. They have drowned once already.
Hold den højt. Og vend dig om en gang imellem. Det gør man, når man har nogen med.|Hold it high. And turn round now and then. You do that when you have someone with you.
Så går jeg selv, når benene vil. Det har jeg sagt i en uge.|Then I will go myself when my legs are willing. I have been saying that for a week.
Står de stille, kan de ikke se lygten. Gå tilbage, så kommer de.|If they stand still, they cannot see the lantern. Go back, and they will come.
Jeg så lyset hele vejen herfra. Tre mand bag det, og så ingen. Nu ved de, hvordan det er at komme hjem. Giv mig dit våben, så sliber jeg det. Det har jeg lært af at pudse glas.|I saw the light all the way from here. Three men behind it, and then none. Now they know what it is like to come home. Give me your weapon, and I will sharpen it. I learned that from polishing glass.
Før de tre druknede op til græsset med lygten|Lead the three drowned men up to the grass with the lantern
Et lys. Et rigtigt lys.|A light. A real light.
Først er der sand, og så er der græs. Det sagde min mor altid.|First there is sand, and then there is grass. My mother always said so.
Hvor er lyset?|Where is the light?
Den første tager støvlerne af. Så de to andre. De går ud i græsset, og ingen af dem vender sig om.|The first one takes off his boots. Then the other two. They walk out into the grass, and none of them looks back.
Knud|Knud
Tal sagte. Hun sover. Hun går også, men hun sover.|Speak softly. She is asleep. She is walking too, but she is asleep.
Min kone går i søvne. Jeg satte klokker på døren. Hun tog dem af og lagde dem pænt på bordet.|My wife walks in her sleep. I put bells on the door. She took them off and laid them neatly on the table.
Der står en margerit i en kop på bordet. Vi taler ikke om den. Vi vander den bare.|There is a daisy in a cup on the table. We don't talk about it. We just water it.
Hun sover hele natten nu. Det er mig, der ligger vågen og hører på det.|She sleeps all night now. I am the one who lies awake listening to it.
Hvor Ragna går hen|Where Ragna Goes
Hver aften står min kone op med lukkede øjne og går ud i kornet. Hun kommer hjem med jord under neglene og husker ingenting.|Every evening my wife gets up with her eyes closed and walks out into the corn. She comes home with soil under her nails and remembers nothing.
Jeg har prøvet at følge efter. Så træder jeg på en gren, og hun vågner og bliver så ked af det.|I have tried to follow her. Then I step on a twig, and she wakes and is so upset.
Du går mere stille end mig. Se, hvor hun går hen. Men væk hende ikke.|You walk more quietly than I do. See where she goes. But don't wake her.
Hun går lige om lidt. Hold afstand, og løb ikke. Hun hører alt.|She will be off in a moment. Keep your distance, and don't run. She hears everything.
Det er i orden. Hun plejer jo at komme hjem.|That is all right. She does usually come home.
Er hun standset? Så stå helt stille, til hun går videre.|Has she stopped? Then stand quite still until she walks on.
Følg efter Ragna uden at vække hende|Follow Ragna without waking her
Hvem der?|Who's there?
Ragna sætter sig på knæ. Midt i alt det visne korn står der en lille hvid margerit. Hun vander den af sine hænder og smiler med lukkede øjne.|Ragna kneels down. In the middle of all the withered corn stands a small white daisy. She waters it from her hands and smiles with her eyes closed.
Fortæl Knud, hvad du så|Tell Knud what you saw
Du så det. Hvad laver hun derinde om natten?|You saw it. What does she do in there at night?
Hun passer en margerit|She is tending a daisy
En margerit? Dem havde hun i håret, da vi blev gift. Hun sagde engang, at hun savnede noget hernede, der bare var en blomst. Så fandt hun den altså selv. Tag det her. Det var hendes fars, og han ville have kunnet lide dig.|A daisy? She wore them in her hair when we married. She once said she missed having something down here that was just a flower. So she found it herself. Take this. It was her father's, and he would have liked you.
Det skal hun selv fortælle dig|She must tell you that herself
Så er det ikke noget slemt. Det kan jeg se på dig. Jeg spurgte hende ved morgenmaden, hvad hun drømte. Hun blev helt rød, og så tog hun mig i hånden og viste mig det. En margerit! Tag det her. Du kan holde på noget.|Then it is nothing bad. I can see that by looking at you. At breakfast I asked her what she had been dreaming. She turned bright red, and then she took my hand and showed me. A daisy! Take this. You can keep a secret.
Valborg|Valborg
Kan du nynne? Nej, lad være. Ikke her.|Can you hum? No, don't. Not here.
Jeg har sunget syv børn i søvn. Den ottende var min mand.|I have sung seven children to sleep. The eighth was my husband.
De sover nu. Også den lille, der altid skulle have et vers til.|They are asleep now. Even the little one who always had to have one more verse.
Jeg nynner den stadig. Så falder jeg i søvn midt i andet vers. Den virker altså.|I still hum it. Then I fall asleep halfway through the second verse. So it works.
Vuggevisen|The Lullaby
De fire fugleskræmsler derovre kan min vuggevise. Jeg sang den en aften, og de tog den. Nu ligger den i dem, og jeg kan ikke huske den mere.|Those four scarecrows over there know my lullaby. I sang it one evening, and they took it. Now it lives in them, and I can't remember it any more.
Hvis nogen spiller den for dem, falder hele den ende af marken til ro. De viser selv, hvordan den går.|If someone plays it to them, that whole end of the field will settle down. They will show you how it goes.
Tre vers, og hvert vers er lidt længere end det før. Sådan er det med vuggeviser. Ellers når børnene ikke at sove.|Three verses, and each verse is a little longer than the last. That is how it is with lullabies. Otherwise the children don't have time to fall asleep.
Se, hvem af dem der lyser, og husk rækken. Gå så hen til dem i samme orden.|Watch which of them lights up, and remember the order. Then go to them in the same order.
Så bliver de vågne. Det er jeg også. Det skal nok gå.|Then they will stay awake. So will I. We will manage.
Kommer du i tvivl, så vent lidt. De spiller den gerne forfra.|If you are in doubt, wait a little. They are happy to play it again.
Der var den! Jeg kunne høre den helt herfra, og jeg nåede at lukke øjnene i tredje vers. Tag de her. Jeg syede dem til min mand, og han brugte dem aldrig. Han sagde, at de var for fine.|There it was! I could hear it all the way over here, and I managed to close my eyes in the third verse. Take these. I sewed them for my husband, and he never used them. He said they were too fine.
Spil vuggevisen for de fire fugleskræmsler|Play the lullaby to the four scarecrows
Se efter|Watch
Din tur|Your turn
Ikke den|Not that one
Første vers|First verse
Andet vers|Second verse
De lukker øjnene, én efter én. Den sidste når at spille en enkelt tone til.|They close their eyes, one by one. The last one manages a single extra note.
Esther|Esther
Kan du larme? Virkelig larme?|Can you make noise? Real noise?
Alle hvisker hernede. Jeg er gift med en fyrpasser. Vi råber.|Everyone whispers down here. I am married to a lighthouse keeper. We shout.
Nu klager han over suppen. Det har jeg savnet sådan!|Now he is complaining about the soup. Oh, how I have missed that!
Han siger, at Magdas lygte trænger til en ny væge. Den trænger til ham.|He says Magda's lantern needs a new wick. What it needs is him.
Min mand Gunder har passet fyr i tredive år. Han kan sove gennem storm, torden og mig. Så lagde han sig i et bed hernede, og nu har jeg prøvet alt.|My husband Gunder has kept lighthouses for thirty years. He can sleep through storms, thunder and me. Then he lay down in a bed down here, and now I have tried everything.
Alle siger, at man skal fælde klokkeskræmslerne, før de slår det fjerde slag, for det vækker alting. Alting!|Everyone says you must cut the bell scarecrows down before they strike the fourth stroke, because it wakes everything. Everything!
Der står et klokkeskræmsel lige ved siden af ham. Larm for det. Og lad det så være i fred.|There is a bell scarecrow right beside him. Make noise for it. And then leave it alone.
Slå ikke på det. Løb rundt om det! Og vær klar, for han er ikke den eneste, der vågner.|Don't hit it. Run around it! And be ready, because he isn't the only one who will wake.
Så råber jeg lidt videre. Jeg har hele natten.|Then I will shout a little longer. I have all night.
Har du fældet det? Så kommer der et nyt. De skyder op som ukrudt.|Did you cut it down? Then a new one will come. They pop up like weeds.
Hvad sagde hun? Nej, sig det ikke, så græder jeg. Tag den her. Gunder har sovet på den i to år, så den er varm.|What did she say? No, don't tell me, or I will cry. Take this. Gunder has been sleeping on it for two years, so it is warm.
Lad klokkeskræmslet ved Gunder slå det fjerde slag|Let the bell scarecrow beside Gunder strike the fourth stroke
Klokkeskræmslet er faldet, og Gunder snorker videre. Der rejser sig allerede et nyt ved siden af ham.|The bell scarecrow has fallen, and Gunder snores on. A new one is already rising beside him.
Gunder sætter sig op. "Er det min vagt?" siger han. Så lytter han til klokken. "Den går for langsomt."|Gunder sits up. "Is it my watch?" he says. Then he listens to the bell. "It is running slow."
Fortæl Magda, at hendes far er vågen|Tell Magda that her father is awake
Er far vågen? Er du sikker? Du må ikke sige det, hvis du bare tror det.|Is Father awake? Are you sure? You mustn't say it if you only think so.
Så står han for enden af trappen i morgen og siger, at jeg har pudset glasset forkert. Det har jeg glædet mig til i to år.|Then tomorrow he will stand at the foot of the stairs and say I have polished the glass wrong. I have been looking forward to that for two years.
Han spurgte, om det var hans vagt|He asked if it was his watch
Solvej|Solvej
Vil du se mine planter? Man kan ikke se dem endnu.|Do you want to see my plants? You can't see them yet.
Jeg kan godt være stille. Jeg har været det én gang.|I can be quiet. I have been quiet once.
Der kom en gulerod! Den smagte af jord og gulerod.|A carrot came up! It tasted of soil and carrot.
Den ene var ikke en gulerod. Den vinkede. Den har jeg sat i en potte for sig selv.|One of them wasn't a carrot. It waved. I have put it in a pot of its own.
Jeg har plantet tre til. Kommer du og står stille i morgen?|I have planted three more. Will you come and stand still tomorrow?
Tre almindelige frø|Three Ordinary Seeds
Jeg har plantet tre frø oppefra! Helt almindelige, uden lys i. Men de vil ikke op, når nogen larmer, og jeg larmer hele tiden. Mor siger, at jeg også larmer, når jeg sover.|I have planted three seeds from up above! Completely ordinary ones, with no light in them. But they won't come up when someone makes noise, and I make noise all the time. Mother says I make noise when I'm asleep, too.
Kan du stå stille? Helt, helt stille? Du skal stå ved dem, til de tør.|Can you stand still? Really, really still? You have to stand by them until they dare.
Der står et klokkeskræmsel tæt på hver af dem. De må ikke vågne!|There is a bell scarecrow standing close to each of them. They mustn't wake up!
Du må heller ikke klø dig på næsen. Det har jeg prøvet.|You mustn't scratch your nose either. I have tried.
Så spørger jeg en sten. De er gode til det.|Then I will ask a stone. They are good at it.
Har du stået stille? Også med fødderne?|Did you stand still? With your feet, too?
De kom op! Alle tre! Jeg så det, og jeg skreg kun lidt. Du må få den her. Jeg fandt den, da jeg gravede efter orme.|They came up! All three! I saw it, and I only screamed a little. You can have this. I found it when I was digging for worms.
Stå stille ved spirerne, til de kommer op|Stand still by the sprouts until they come up
Den gemmer sig|It is hiding
En grøn spids. Den ser sig om og bliver oppe.|A green tip. It looks around and stays up.
Den næste skubber en sten til side, helt forsigtigt.|The next one pushes a stone aside, ever so gently.
Den sidste kommer op og læner sig mod dit ben.|The last one comes up and leans against your leg.
Birk|Birk
Den dømte|The Condemned
Rakker|Hangman's Hand
Den, der vogtede vejen|The One Who Guarded the Road
Tågeenke|Fog Widow
Ravneflok|Flock of Ravens
Den stod i køen, da de holdt op. Den venter stadig på sin tur.|It was standing in line when they stopped. It is still waiting for its turn.
Kommer op af jorden, hvor ravnene sidder. Se efter dem, før du går videre.|Comes up out of the ground where the ravens sit. Look for them before you go on.
Rakkeren bar dem op ad bakken. Ingen har sagt, at han kan gå hjem.|He carried them up the hill. No one has told him he can go home.
Han er langsom. Gå om bag ham, når han løfter armene.|He is slow. Get behind him when he raises his arms.
Den skød dem, der løb. Nu løber der ikke flere.|It shot the ones who ran. Now no one runs any more.
Står langt væk i tågen. Tænd et fyrfad, så kan du se den.|Stands far off in the fog. Light a brazier and you can see it.
Hun kom hver dag for at se, om han hang der endnu.|She came every day to see if he was still hanging there.
De har spist godt på bakken i mange år.|They have eaten well on the hill for many years.
Dykker og flyver væk igen. Slå, når de er lige over dig.|They dive and fly off again. Strike when they are right above you.
Galgebakken|Gallows Hill
Ravnene ved altid, hvor der ligger nogen.|The ravens always know where someone is lying.
Han hænger øksen på plads hver aften.|He hangs the axe back in its place every evening.
Gravernes lejr|The Gravediggers' Camp
De gravede om dagen. Om natten blev hullerne fyldt igen|They dug by day. By night the holes were filled again
Den store galge|The Great Gallows
Der er plads til ni. De stod i kø|There is room for nine. They stood in line
Dommerens tårn|The Judge's Tower
Herfra sagde de navnene højt. Vinden tog dem|From here they called out the names. The wind took them
De syv bure|The Seven Cages
Vinden drejer dem. Den er blevet god til det|The wind turns them. It has become good at it
Den åbne grav|The Open Grave
Den er gravet for stor. Nogen regnede med flere|It was dug too big. Someone was expecting more
Ligvognen|The Corpse Cart
Hesten gik hjem. Vognen er stadig læsset|The horse went home. The cart is still loaded
Ravnenes træ|The Ravens' Tree
Sæt dig under det. De siger til, hvis der kommer nogen|Sit down under it. They will let you know if anyone comes
Under rødderne|Beneath the Roots
Graverens skjul|The Gravedigger's Hideout
Den niende grav|The Ninth Grave
Bødlens kælder|The Executioner's Cellar
Rebenes rum|The Room of Ropes
Ventesalen|The Waiting Room
Bødlens stue|The Executioner's Parlour
Den ottende|The Eighth
De hængte syv den dag. Der var plads til en mere i graven.|They hanged seven that day. There was room for one more in the grave.
Den gamle ravn|The Old Raven
Den kan sige ét ord. Den siger det kun til dem, der skal dø.|It can say one word. It only says it to those who are about to die.
Enken i hvidt|The Widow in White
Hun tog ham ned med sine egne hænder. Så satte hun sig og ventede på, at han blev varm.|She took him down with her own hands. Then she sat down and waited for him to get warm.
Nogen har skåret rebene ned på Galgebakken. De hænger ikke længere og svajer.|Someone has cut down the ropes on Gallows Hill. They no longer hang there swaying.
Hver femte fjende, du fælder, kalder tre ravne ned over den næste.|Every fifth enemy you kill calls three ravens down on the next one.
Den, der aldrig ramte to gange|The One That Never Struck Twice
Rebskæreren|The Rope Cutter
Dommerens stav|The Judge's Staff
Fjeren og strengen|The Feather and the String
Krogen fra galgen|The Hook from the Gallows
Det sidste glas|The Last Glass
Bødlens hætte|The Executioner's Hood
Den sidste bøddel|The Last Executioner
Næste.|Next.
Jeg har talt forkert. Der er én tilbage.|I miscounted. There is one left.
Hvem hænger mig, når du er færdig?|Who will hang me when you are done?
Alle, der gav ham ordrer, er døde. Han hængte dem selv, da de bad om at måtte gå.|Everyone who gave him orders is dead. He hanged them himself when they asked to be let go.
Når han løfter øksen op over hovedet, så stil dig ved et af bålene.|When he raises the axe above his head, stand by one of the fires.
Jeg hørte reb falde i nat. Det lød som regn.|I heard ropes falling last night. It sounded like rain.
Du har gjort noget ved den bakke. Ravnene er fløjet.|You did something to that hill. The ravens have flown.
Du er dømt.|You are condemned.
Dommen|The Verdict
Løb hen til et af bålene, før øksen falder|Run to one of the fires before the axe falls
Den, der bar dem op|The One Who Carried Them Up
Der er en rakker på Galgebakken, som er større end de andre. Han bærer stadig nogen på ryggen, og de er holdt op med at sprælle for længe siden. Læg ham ned. Og læg dem ned bagefter, hvis du orker.|There is a hangman's hand on Gallows Hill who is bigger than the others. He still carries someone on his back, and they stopped kicking long ago. Lay him down. And lay them down afterwards, if you can bear it.
Bæreren|The Bearer
Var der nogen på ryggen? Nej. Sig det ikke. Her.|Was there someone on his back? No. Don't tell me. Here.
Pas på kanten. Den er ikke til dig.|Mind the edge. It isn't for you.
Jeg graver. Nogen skal, og de andre er gået hjem.|I dig. Someone has to, and the others have gone home.
Der er stille om natten nu. Jeg hører kun min egen spade.|It is quiet at night now. I only hear my own spade.
Jeg har plantet lyng på dem alle sammen. Den gror af sig selv.|I have planted heather on all of them. It grows by itself.
Syv grave, seks navne|Seven Graves, Six Names
De hængte syv på én dag. De syv sagde, at nogen havde svaret dem, og det måtte man ikke sige.|They hanged seven in one day. Those seven said that someone had answered them, and you weren't allowed to say that.
Seks af dem har jeg navne til. Den syvende gravede de ned uden et ord, og nu ligger der en sten uden noget på.|I have names for six of them. The seventh was buried without a word, and now there is a stone with nothing on it.
Nogen skar tegn i stolperne, mens de ventede. Find dem for mig. Jeg vil bare have det rigtigt.|Someone carved marks into the posts while they waited. Find them for me. I just want to get it right.
Tre stolper har fået kniven. Kig efter dem lige ved vejen.|Three posts have felt the knife. Look for them close to the road.
Så skriver jeg ingenting i dag heller.|Then I won't write anything today either.
Fandt du noget i træet?|Did you find anything in the wood?
Find tegnene på stolperne|Find the marks on the posts
Tegn i træet|Marks in the wood
Nogen har skåret et hus i træet. Der er røg fra skorstenen, og ved døren står der en meget lille person.|Someone has carved a house in the wood. There is smoke from the chimney, and a very small person stands by the door.
Her er huset igen. Nu er døren åben, og den lille er væk.|Here is the house again. Now the door is open, and the small one is gone.
Et navn, skåret af en, der lige har lært bogstaverne: Liv.|A name, carved by someone who has only just learned the letters: Liv.
Fortæl Asta, hvad du fandt|Tell Asta what you found
Et barn. De skrev ikke, at det var et barn.|A child. They didn't write that it was a child.
Hvad skal der stå på stenen?|What should the stone say?
Liv. Så står der det. Jeg skar det dybt, så regnen ikke kan tage det. Her. Den lå i jorden ved siden af hende, og den er for stor til hende. Den passer nok bedre til en voksen.|Liv. Then that is what it says. I cut it deep so the rain can't take it. Here. It lay in the ground beside her, and it is too big for her. It probably suits a grown-up better.
Tegn huset i stedet|Draw the house instead
Med døren åben. Ja. Dem, der kan læse, må spørge, og dem, der ikke kan, forstår det godt. Her. Den lå i jorden ved siden af hende. Jeg tror, at nogen ville have givet hende den.|With the door open. Yes. Those who can read will have to ask, and those who can't will understand. Here. It lay in the ground beside her. I think someone meant to give it to her.
Stå stille. Du skræmmer dem.|Stand still. You're scaring them.
Jeg fodrer ravnene. De har spist det, der var værre.|I feed the ravens. They have eaten worse.
Den siger det stadig. Men nu siger den det til mig om morgenen, og så er det næsten rart.|It still says it. But now it says it to me in the morning, and then it is almost nice.
Bødlen fodrede dem også. Det var det eneste pæne, nogen sagde om ham.|The executioner fed them too. It was the only nice thing anyone said about him.
Ravnen, der kan et ord|The Raven That Knows a Word
Jeg havde en ravn, der kunne sige “ja”. Ikke andet. Man kunne spørge den om hvad som helst.|I had a raven that could say “yes”. Nothing else. You could ask it anything.
Folk gik helt herop for at spørge. Så begyndte de at hænge folk for det, den svarede.|People walked all the way up here to ask. Then they started hanging people for what it answered.
Nu er den fløjet. Den slår sig ned, hvor nogen har spurgt den om noget. Find ud af, hvor den er.|Now it has flown. It settles where someone has asked it something. Find out where it is.
Den mister fjer, når den er ked af det. Følg dem.|It loses feathers when it is sad. Follow them.
Nej. Det er også bare en fugl.|No. It is only a bird, after all.
Den kommer ikke, når jeg kalder. Det har den aldrig gjort.|It doesn't come when I call. It never has.
Følg fjerene fra ravnen|Follow the raven's feathers
Sorte fjer, én ad gangen. De ligger, som om nogen har lagt dem.|Black feathers, one at a time. They lie as if someone had placed them.
Fjerene holder op ved et reb, der er skåret over.|The feathers stop at a rope that has been cut.
Hende, der spurgte|The One Who Asked
Fæld hende, der har fanget ravnen|Defeat the one who has caught the raven
Fortæl Birk, at ravnen er fri|Tell Birk that the raven is free
Den kom hjem før dig. Den sidder deroppe og siger det igen.|It came home before you did. It is sitting up there saying it again.
Hvad spurgte hun den om, hende i tågen?|What did she ask it, the one in the fog?
Om han var uskyldig|Whether he was innocent
Og den sagde ja. Selvfølgelig gjorde den det. Den siger altid ja. Men jeg kendte ham, og den havde ret. Tag det her. Det var hans, og nu ved vi, at det er ærligt.|And it said yes. Of course it did. It always says yes. But I knew him, and it was right. Take this. It was his, and now we know it is honest.
Det vil du ikke vide|You don't want to know
Nej. Det vil jeg nok ikke. Tak for det. Tag det her. Jeg har haft det i lommen så længe, at jeg har glemt, hvem det var fra.|No. I probably don't. Thank you for that. Take this. I have had it in my pocket for so long that I have forgotten who it came from.
På Galgebakken hængte de dem, der sagde, at nogen havde svaret. Den yngste hed Liv.|On Gallows Hill they hanged those who said that someone had answered. The youngest was called Liv.
Et koldt fyrfad|A cold brazier
Et bur|A cage
Tågen viger for ilden|The fog gives way to the fire
De døde kan ikke gemme sig, hvor det brænder. Der er et fyrfad ved hvert sted|The dead can't hide where it burns. There is a brazier at every place
Hele bakken brænder|The Whole Hill Is Burning
Tågen letter. Nu kan alle se, hvad der er sket her|The fog lifts. Now everyone can see what happened here
Kom frem!|Come out!
Er det min tur?|Is it my turn?
En stemme i buret|A voice in the cage
Tak. Jeg havde talt til fire hundrede. Der står en kiste, som bødlen glemte. Jeg har kigget på den hele tiden.|Thank you. I had counted to four hundred. There is a chest the executioner forgot. I have been looking at it the whole time.
Ravnene letter|The ravens take off
Der ligger nogen under dem. Gå udenom, eller gør dig klar|Someone is lying beneath them. Go around, or get ready
Ravne, bure og kolde fyrfade i tågen|Ravens, cages and cold braziers in the fog
Rebets krumning|The Curve of the Rope
Silas|Silas
Kræmmer|Pedlar
Den sidste mønt|The Last Coin
Timeglasset uden bund|The Bottomless Hourglass
Støvler, der har gået for langt|Boots That Walked Too Far
Kappen med de mange lommer|The Coat of Many Pockets
Handsker med en hånd for meget|Gloves With One Hand Too Many
Hatten, der hilser|The Hat That Greets
Lygten, der ikke var til salg|The Lantern That Was Not for Sale
Blodets kvittering|The Blood Receipt
Når du samler guld op, springer mønterne videre og rammer op til tre fjender.|When you pick up gold, the coins leap on and hit up to three enemies.
Hver tolvte fjende, du fælder, gør alle dine evner klar igen.|Every twelfth enemy you kill makes all your skills ready again.
Jo længere du løber uden at stoppe, jo hårdere rammer dit næste slag. Op til tre gange så hårdt.|The longer you run without stopping, the harder your next hit lands. Up to three times as hard.
Hver anden eliksir, du drikker, er der stadig noget i flasken. Den bliver ikke brugt op.|Every second potion you drink still has something left in the bottle. It is not used up.
En hånd, ingen kan se, slår hvert andet sekund den svageste fjende tæt på dig.|A hand no one can see strikes the weakest enemy near you every two seconds.
Fjender, der får øje på dig, hilser først. De står stille et øjeblik. Bosser hilser ikke.|Enemies that spot you greet you first. They stand still for a moment. Bosses do not greet.
En lille lygte svæver efter dig. Fjender i dens lys tager 20 % mere skade.|A small lantern floats after you. Enemies in its light take 20% more damage.
Har du ikke mana nok til en evne, betaler du resten med lidt af dit liv.|If you lack the mana for a skill, you pay the rest with a little of your life.
Godt, du kom. Jeg var ved at pakke.|Good, you came. I was about to pack up.
Jeg kommer ikke tit, og jeg har aldrig mere end én ting med. Til gengæld finder du den ikke andre steder.|I do not come often, and I never bring more than one thing. But you will not find it anywhere else.
Så mødes vi igen. Vognen er tom, på nær én ting.|So we meet again. The cart is empty, except for one thing.
Jeg gemte den til dig. Der var andre, der spurgte.|I kept it for you. Others were asking.
Vent, til de er væk. Jeg handler ikke i larm.|Wait until they are gone. I do not trade in noise.
Pas godt på den. Der kommer ikke en til.|Take good care of it. There will not be another.
Som du vil. Så finder jeg noget andet til næste gang.|As you wish. I will find something else for next time.
Jeg har ikke mere. Sådan er det at have én ting.|I have nothing more. That is how it is to have one thing.
Vi ses på en anden vej. Jeg ved ikke hvilken.|We will meet on another road. I do not know which.
Der går en rundt og ligner mig. Han har for mange tænder.|There is one going around who looks like me. He has too many teeth.
Jeg bliver her lidt endnu. Hent dit guld, hvis du mangler noget.|I will stay here a while yet. Fetch your gold if you are short.
Den løber ingen steder. Det gør jeg, men ikke i dag.|It is not running anywhere. I am, but not today.
Se, hvad han har med|See what he has brought
Find noget andet til næste gang|Find something else for next time
Du hører en lille klokke|You hear a small bell
En kræmmer holder ved vejen et sted i landet|A pedlar has stopped by the road somewhere in this land
På kredit|On credit
Forfra|Over again
Der er mere i den|There is more in it
Test: kræmmeren Silas|Test: Silas the pedlar
Silas holder her|Silas has stopped here
Ridset i væggen: "Vandet taler højere end os. Her kan ingen høre, at vi er her."|Scratched in the wall: "The water speaks louder than we do. No one can hear that we are here."
Ridset i væggen: "Vi var ni, da jeg huggede den første dør. Vi lukkede den efter os og sov hele natten."|Scratched in the wall: "There were nine of us when I carved the first door. We shut it behind us and slept all night."
Ridset i væggen: "Den finder dem, der er alene. Derfor hugger jeg aldrig et rum til kun én."|Scratched in the wall: "It finds those who are alone. So I never carve a room for just one."
Ridset i væggen: "Min datter spørger, hvorfor vi altid bor bag vand. Jeg siger, at vi er fisk."|Scratched in the wall: "My daughter asks why we always live behind water. I tell her we are fish."
Ridset i væggen: "Drik af kilden. Den var her før dørene, og den er her, når vi er væk."|Scratched in the wall: "Drink from the spring. It was here before the doors, and it will be here when we are gone."
Ridset i væggen: "Vi er syv nu. Anders gik ud for at høre, om det var holdt op."|Scratched in the wall: "There are seven of us now. Anders went out to hear if it had stopped."
Ridset i væggen: "Hun hugger selv døre nu. Hendes er pænere end mine."|Scratched in the wall: "She carves doors herself now. Hers are finer than mine."
Ridset i væggen: "I nat sagde vandet mit navn. Jeg svarede ikke."|Scratched in the wall: "Last night the water said my name. I did not answer."
Ridset i væggen: "Jeg bliver her. Hun tog hammeren med. To døre endnu, sagde hun."|Scratched in the wall: "I am staying here. She took the hammer with her. Two more doors, she said."
Ridset i væggen: "Far. Det her er den sidste. Der er ingen tilbage at gemme, så den er til dig, der fandt den."|Scratched in the wall: "Father. This is the last one. There is no one left to hide, so it is for you who found it."
Du fandt en hemmelig dør|You found a secret door
Den stod bag vandet hele tiden|It was behind the water all along
Rummet bag vandet|The Room Behind the Water
Se dig omkring|Take a look around
Gå op igen, når du er klar|Go back up when you are ready
Du drak af kilden|You drank from the spring
+1 % liv for altid|+1% life forever
Liv og mana er fyldt|Life and mana are full
Du har fundet alle ti døre|You have found all ten doors
Nu er der ingen, der gemmer sig mere|Now no one is hiding anymore
Rum bag vandfald|Rooms behind waterfalls
Test: døre bag vandfald|Test: doors behind waterfalls
Gå helt ind i vandet|Walk right into the water
Dør bag vandet|Door behind the water
Klokken kaldte dig tilbage. Den kalder altid to gange.|The bell called you back. It always calls twice.
Du faldt på mit gulv. Stenene husker din vægt.|You fell on my floor. The stones remember your weight.
Igen? Brødrene har allerede redt et leje til dig.|Again? The brothers have already made up a bed for you.
Du lukkede mine øjne. Klokken åbnede dem igen.|You closed my eyes. The bell opened them again.
Jeg har været død. Der var stille. Giv mig det igen.|I have been dead. It was quiet there. Give it back to me.
Tilbage på ambolten. Godt. Jeg var ikke færdig med at hamre.|Back on the anvil. Good. I was not done hammering.
Jeg har lige fejet din aske op. Nu skal jeg til det igen.|I had only just swept up your ashes. Now I must do it again.
Blødt jern kommer altid igen. Det lærer bare aldrig noget.|Soft iron always comes back. It just never learns.
Du slukkede mig. Men gløder kan man altid puste liv i.|You put me out. But embers can always be blown back to life.
Du slog mig i stykker. Hvem tror du er bedst til at smede ting sammen?|You broke me to pieces. Who do you think is best at forging things whole?
Du kom tilbage. Du tror, det var din egen idé.|You came back. You think it was your own idea.
Dit hjerte tav næsten sidst. Jeg lyttede.|Your heart almost went silent last time. I was listening.
Hvor mange gange vil du dø for at høre mig?|How many times will you die to hear me?
Troede du, der blev stille? Det var bare mig, der trak vejret.|Did you think it was silence? It was only me, drawing breath.
Du gjorde mig tavs. Så talte du selv, og jeg lånte din stemme.|You made me silent. Then you spoke, and I borrowed your voice.
Havet gav dig tilbage. Det plejer at beholde, hvad det får.|The sea gave you back. It usually keeps what it is given.
Du har stadig vand i lungerne. Jeg kan høre det.|You still have water in your lungs. I can hear it.
Sig dit navn denne gang. Sidst nåede jeg kun at høre bobler.|Say your name this time. Last time I only caught the bubbles.
Du tog min krone. Tidevandet lagde den på mit hoved igen.|You took my crown. The tide set it back upon my head.
Jeg lå så stille på bunden. Så hørte jeg dine skridt.|I lay so still on the seabed. Then I heard your footsteps.
"Der er du igen. Pladsen er stadig varm."|"There you are again. The place is still warm."
"Du holdt op med at trække vejret. Jeg talte sekunderne."|"You stopped breathing. I counted the seconds."
"Jeg hørte dig falde. Jeg hører det stadig."|"I heard you fall. I hear it still."
"Den stilhed, du gav mig, var ikke tom."|"The silence you gave me was not empty."
"Jeg har lært dine skridt udenad."|"I have learned your footsteps by heart."
Den kan lugte, at du er kommet igen. Æggene begynder at rokke.|It can smell that you have returned. The eggs begin to rock.
Den slikker på gulvet dér, hvor du faldt.|It licks the floor where you fell.
Et nyt kuld er klækket. Ungerne ved godt, hvem du er.|A new brood has hatched. The young know who you are.
Den går i en bue om dig. Den har lært noget.|It circles you at a distance. It has learned something.
Jeg gav dig en grav ved siden af min. Du gik bare fra den.|I gave you a grave beside mine. You simply walked away from it.
Knæl denne gang. Det er kortere vej ned.|Kneel this time. It is a shorter way down.
Du lagde mig ned. Jeg har aldrig kunnet ligge stille.|You laid me down. I never could lie still.
Låget igen! Får en konge da aldrig ro?|The lid again! Does a king never get any peace?
Du døde. Jeg blev stående. Hvem af os er så skyggen?|You died. I remained standing. So which of us is the shadow?
Jeg har øvet mig på dit fald. Vis mig det igen.|I have been practising your fall. Show me again.
Så længe du står i lyset, står jeg her.|As long as you stand in the light, I stand here.
Du slog dig selv ihjel. Mærkede du det slet ikke?|You killed yourself. Did you not feel it at all?
Du faldt. Jeg bærer også dig, hvis jeg skal.|You fell. I will carry you too, if I must.
Jeg ville ikke ramme dig. Klokken er så tung.|I did not mean to hit you. The bell is so heavy.
Jeg fik den sat. Så begyndte den at ringe igen.|I got to set it down. Then it began to ring again.
Mine skuldre husker vægten. De rejste mig op.|My shoulders remember the weight. They raised me up.
Dit blod løb ned til den. Den har sovet lettere siden.|Your blood ran down to it. It has slept lighter since.
Den kender din varme nu. Den var vågen, før du kom.|It knows your warmth now. It was awake before you came.
Du fældede den. Stubben skød igen.|You felled it. The stump grew new shoots.
Rødder glemmer ikke. De vokser bare udenom.|Roots do not forget. They only grow around.
Der sidder stadig lidt af dig på min hånd. Det er størknet.|There is still a little of you on my hand. It has hardened.
Er du ikke kølet af endnu? Det er jeg heller ikke.|Have you not cooled yet? Neither have I.
Jeg var kold. Det var rart. Hvem tændte op under mig?|I was cold. It was nice. Who lit the fire beneath me?
Du knuste mig. Stykkerne flød bare sammen igen.|You shattered me. The pieces just flowed back together.
Du gik over bord sidst. Billetten gælder ikke til hjemturen.|You went overboard last time. The ticket does not cover the trip home.
Jeg har skrevet dig i bogen. Endnu en tur, og stadig ingen mønt.|I have you in the ledger. One more voyage, and still no coin.
Du sænkede mig. Det har havet også prøvet.|You sank me. The sea has tried that too.
Et skib uden hav kan ikke gå ned. Det kan kaptajnen heller ikke.|A ship without a sea cannot go down. Nor can its captain.
Den slikker sig om munden. Den husker, hvordan du smager.|It licks its lips. It remembers how you taste.
Den har ikke travlt. Den ved, hvordan det gik sidst.|It is in no hurry. It knows how it went last time.
Den bærer et ar, hvor du ramte. Den viser det frem.|It bears a scar where you struck. It lets you see it.
Den knurrede, før du var inde. Den kender dine skridt.|It growled before you were inside. It knows your footsteps.
Solen gik ned over dig. Hvem gav dig lov til at stå op igen?|The sun set on you. Who gave you leave to rise again?
Sandet havde allerede skjult dit navn.|The sand had already covered your name.
Solen går ned hver aften. Og hver morgen står jeg op.|The sun sets every evening. And every morning I rise.
Du skylder mig en død. Jeg tager told af alt.|You owe me a death. I take my toll of everything.
Der gror noget nu, hvor du faldt.|Something grows now where you fell.
Kommer du efter dit blod? Det har skoven drukket.|Have you come for your blood? The forest drank it.
Du huggede mig om. Jeg talte ringene, mens jeg ventede.|You cut me down. I counted my rings while I waited.
Træer falder. Skoven bliver stående.|Trees fall. The forest stands.
En stamgæst! Jeg har ikke engang nået at tørre din plads af.|A regular! I have not even had time to wipe your seat.
Du gik uden at betale sidst. Nå nej. Du blev båret ud.|You left without paying last time. Ah, no. You were carried out.
Du smed værten ud af hans egen kro! Det koster en omgang.|You threw the landlord out of his own inn! That will cost you a round.
Jeg sagde jo, at vi aldrig lukker.|I did tell you we never close.
Du gik i stykker i den forkerte toneart. Vi tager den forfra.|You broke in the wrong key. We take it from the top.
Jeg har gemt lyden af dig. Den mangler en slutning.|I kept the sound of you. It lacks an ending.
Du knuste mig. Nu synger hvert skår for sig selv.|You shattered me. Now every shard sings on its own.
Et ekko kommer altid tilbage.|An echo always comes back.
Referatet fra sidst: Den fremmede døde. Er der indvendinger?|Minutes of the last meeting: the stranger died. Any objections?
Du er på dagsordenen igen. Sagen er hurtig at behandle.|You are on the agenda again. The matter is quickly settled.
Jeg er genvalgt. Der var ingen andre, der stillede op.|I have been re-elected. Nobody else was standing.
Én stemte for min død. Vi tæller om.|One voted for my death. We shall recount.
Du fik lov at dø. Hvorfor kom du tilbage?|You were allowed to die. Why did you come back?
Klokken slog for dig sidst. Hørte du det?|The bell tolled for you last time. Did you hear it?
Du gav mig ro. Så ringede de igen.|You gave me rest. Then they rang again.
Det var næsten forbi. Næsten er det værste ord, jeg kender.|It was almost over. Almost is the worst word I know.
Jeg drak, hvad du spildte. Har du mere med?|I drank what you spilled. Did you bring more?
Du blev til jord et øjeblik. Det klædte dig.|For a moment you were soil. It suited you.
Du skar stammen over. Roden mærkede ingenting.|You cut the trunk. The root felt nothing.
Du lagde mig i jorden. Hvor troede du, jeg kom fra?|You put me in the ground. Where did you think I came from?
Dér er det, der manglede! Det løb bare fra gryden.|There is what was missing! It just ran from the pot.
Du var for sej sidst. Du skal koge længere.|You were too tough last time. You need to boil longer.
Du væltede min gryde! Nu må jeg begynde forfra!|You knocked over my pot! Now I must start all over!
Jeg faldt selv i suppen. Der manglede salt.|I fell into the soup myself. It needed salt.
Er du her igen? Rebet er langt nok til to.|You again? The rope is long enough for two.
Du faldt helt til jorden. Du er heldig.|You fell all the way to the ground. Lucky you.
Du skar mig ned. Nogen bandt knuden igen.|You cut me down. Someone tied the knot again.
Jeg rørte jorden et øjeblik. Den var blød.|I touched the ground for a moment. It was soft.
Dit lys gik ud sidst. Det blev ikke engang mørkere.|Your light went out last time. It did not even get darker.
Du brænder igen. Det går over.|You burn again. It will pass.
Man kan ikke slukke en sol, der allerede er gået ud.|You cannot put out a sun that has already gone dark.
Du bar lys herned sidst. Jeg spiste det.|You brought light down here last time. I ate it.
Du knækkede sidst. Så må vi hamre dig en gang til.|You broke last time. Then we must hammer you once more.
Samme jern, samme revne. Jeg ved, hvor jeg skal slå.|Same iron, same crack. I know where to strike.
Godt slag, det sidste. Jeg har rettet bulen ud.|Good blow, that last one. I have beaten out the dent.
En god hammer overlever sin smed. Jeg er begge dele.|A good hammer outlives its smith. I am both.
Du holdt op med at kæmpe imod vandet. Det var smukt.|You stopped fighting the water. It was beautiful.
Der er plads til dig hernede. Det sagde jeg også sidst.|There is room for you down here. I said so last time too.
Du lod mig drive op til lyset. Havet hentede mig hjem.|You let me drift up to the light. The sea fetched me home.
Jeg er druknet før. Man vænner sig til det.|I have drowned before. One gets used to it.
Du var her for lidt siden. Klokken var også tolv dengang.|You were here a while ago. It was twelve then too.
Jeg har skrevet dig i vagtbogen. Fundet død klokken tolv.|I put you in the watch book. Found dead at twelve.
Min vagt var slut. Så blev klokken tolv igen.|My watch was over. Then it struck twelve again.
Jeg faldt på min post. Ingen kom for at afløse mig.|I fell at my post. No one came to relieve me.
Jeg gemte dig så fint i isen. Hvem lukkede dig ud?|I kept you so nicely in the ice. Who let you out?
Du rystede så smukt sidst.|You shivered so beautifully last time.
Du smeltede mig. Det blev vinter igen.|You melted me. Winter came again.
Din varme sidder i mig endnu. Tag den tilbage.|Your warmth is still in me. Take it back.
Du skreg en ren tone sidst. Jeg har ledt efter den siden.|You screamed a pure note last time. I have searched for it since.
Et vers til? Det ender ligesom det forrige.|Another verse? It ends like the one before.
Du knuste noget, der var knust i forvejen.|You broke something that was already broken.
Du glemte et skår. Det var nok.|You missed a shard. That was enough.
Du gik på grund sidst. Jeg har tændt et lys mere.|You ran aground last time. I have lit one more light.
Jeg mistede dig af syne. Nu har jeg dig på kursen igen.|I lost sight of you. Now I have you back on course.
Du slukkede mit lys. Så lå skibene i mørke og kaldte.|You put out my light. Then the ships lay in the dark and called.
Jeg kom selv i havn. Der var ingen på kajen.|I came into port myself. There was no one on the quay.
Den kommer op samme sted som sidst. Dér smagte det godt.|It surfaces in the same place as before. It tasted good there.
Dybt nede bliver der gnavet i noget, du tabte.|Deep below, something gnaws on a thing you dropped.
Du flækkede den. Den har brugt tiden på at gro sammen.|You split it open. It has spent the time growing back together.
Planken under dig giver sig. Den har ikke glemt dine skridt.|The plank beneath you gives. It has not forgotten your footsteps.
Var du ikke død? Var du ikke død?|Were you not dead? Were you not dead?
Drømte du om mig? Hvordan endte det?|Did you dream of me? How did it end?
Slukkede du mig? Hvem tændte mig så?|Did you put me out? Then who lit me?
Hvor var jeg henne? Hvor var jeg henne?|Where did I go? Where did I go?
Der er kommet en lygte mere i den. Den lyser i din farve.|There is one more lantern inside it. It glows in your colour.
Låget står på klem. Den har gemt plads til dig.|The lid stands ajar. It has saved room for you.
En ny kande har åbnet sit låg. Den læner sig mod dig.|A new pitcher has opened its lid. It leans toward you.
Den er sulten igen. Det var den også, da den faldt.|It is hungry again. It was hungry when it fell, too.
Test: bosser, der husker dig|Test: bosses that remember you
Du spiller med en testhelt, og intet bliver gemt. Din egen helt venter uændret. Du starter lige uden for bossens rum.|You play as a test hero, and nothing is saved. Your own hero waits unchanged. You start just outside the boss room.
Den slog dig sidst|It beat you last time
Du slog den sidst|You beat it last time
Gå ind til bossen|Walk in to the boss
{0} linjer. Tryk igen i testvinduet for at få den næste|{0} lines. Press again in the test window for the next one
Himmeldanser|Sky Dancer
Lysulven|The Lightwolf
Himmelvæveren|The Skyweaver
Lysulven er i din samling|The Lightwolf is in your collection
Himmelvæveren er i din samling|The Skyweaver is in your collection
Den løber hen over himlen hele året. I nat løber den her.|It runs across the sky all year. Tonight it runs here.
Hun væver lyset på himlen. I nat tabte hun en tråd.|She weaves the light in the sky. Tonight she dropped a thread.
Fæld et væsen, der kun kommer i nordlys|Slay a creature that only comes in the northern lights
Noget danser i nordlyset|Something is dancing in the northern lights
De gør intet, før du kommer for tæt på|They do nothing until you come too close
Noget er trådt ud af nordlyset|Something has stepped out of the northern lights
Det står på kortet og går, når lyset går|It is on the map, and it leaves when the light does
Dansen er forbi|The dance is over
De efterlod noget i sneen|They left something in the snow
Set ved {0}, kun i nordlys|Seen near {0}, only in the northern lights
Dig har jeg allerede streget ud. Læg dig ned igen.|I have already crossed you out. Lie back down.
Rebet passede dig godt. Jeg har gemt det.|The rope suited you. I have kept it.
Du fældede mig. Dommen står stadig ved magt.|You cut me down. The sentence still stands.
Øksen har fået et hak efter dig. Den glemmer ikke.|The axe has a notch from you. It does not forget.
Jake|Jake
Gogge|Gogge
Træner|Working out
En tung sten|A heavy stone
Ingen har løftet den|Nobody has lifted it
Seks.|Six.
Syv.|Seven.
Otte.|Eight.
En.|One.
To.|Two.
To en halv.|Two and a half.
Brok, har du et øjeblik?|Brok, got a minute?
Sæt mig ned.|Put me down.
Jernet bliver koldt, mens I leger.|The iron is going cold while you two play.
Ikke nu igen.|Not again.
Han har taget på.|He's put on weight.
Det er forklædet.|It's the apron.
Den har vi prøvet at løfte i to år.|We've been trying to lift that for two years.
Den sad løs. Det var os, der løsnede den.|It was loose. We're the ones who loosened it.
Med én hånd.|With one hand.
Jeg så det ikke. Så tæller det ikke.|I didn't see it. So it doesn't count.
Gør det igen.|Do it again.
Nej. Lad være.|No. Please don't.
Var det ikke otte før?|Wasn't it eight before?
Jeg tæller kun de pæne.|I only count the pretty ones.
Hvor mange var det?|How many was that?
Otte. Det er altid otte.|Eight. It's always eight.
Nu er det din tur.|Your turn.
Jeg har lige talt. Det er også hårdt.|I've just been counting. That's hard work too.
Er den ikke lidt let?|Isn't that a bit light?
Sig det igen, når du har fået luft.|Say that again once you've got your breath back.
Jeg løfter den højest.|I lift it highest.
Du starter også højest oppe.|You also start highest.
Grenen er tungere i dag.|The branch is heavier today.
Det er, fordi den er våd.|That's because it's wet.
Er tønden tom?|Is the barrel empty?
Den var fuld, da vi begyndte.|It was full when we started.
Ved Brok, at vi har lånt hans ambolt?|Does Brok know we borrowed his anvil?
Han ved, at den er væk.|He knows it's gone.
Nu mangler vi kun noget tungere.|Now we just need something heavier.
Kig ikke på Brok. Han kan mærke det.|Don't look at Brok. He can feel it.
Kort vej op. Det kalder jeg teknik.|Short way up. I call that technique.
Gogge tæller, og jeg løfter. Det passer os begge bedst.|Gogge counts and I lift. It suits us both.
En mere. Der er altid en mere.|One more. There's always one more.
Jeg kan se helt til klostret herfra. Jake tager mit ord for det.|I can see all the way to the monastery from here. Jake takes my word for it.
Formen er i orden. Det er tallene, der driller.|The form is fine. It's the numbers that are tricky.
Vil du tælle? Du skal bare stoppe ved otte.|Want to count? Just stop at eight.
Test: Jake og Gogge|Test: Jake and Gogge
De løfter det næste nu|They lift the next thing now
Jake og Gogge|Jake and Gogge`;
