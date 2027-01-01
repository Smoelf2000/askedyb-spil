/* DREADKNELL på spansk (neutralt latinamerikansk: tú og ustedes). Hentes først, når sproget er valgt (sprog.js). Øverst står reglerne for navne, der sættes sammen, og nederst alle linjer som "dansk|spansk". Navne og faste ord: kilder/sprog/ordliste.md */
ORD.es={
  og:n=>/^h?i(?!e)/i.test(n)?' e ':' y ',pct:'\u00a0',lille:1,
  af:{ed:['cruel||crueles','de la Ira'],dmg:['afilado','de las Heridas'],hp:['vigoroso','de la Vida'],mp:['lunar||lunares','de las Almas'],arm:['endurecido','de la Piedra'],crit:['certero','de la Precisión'],cdm:['letal||letales','del Verdugo'],leech:['vampírico','de la Sangre'],as:['veloz||veloces','de la Prisa'],ms:['ágil||ágiles','de la Huida'],str:['colosal||colosales','de la Fuerza'],dex:['felino','de la Astucia'],vit:['tenaz||tenaces','de la Resistencia'],ene:['sabio','de la Sabiduría'],reg:['regenerador|regeneradora|regeneradores|regeneradoras','de la Curación'],mf:['afortunado','de la Fortuna'],cdr:['atemporal||atemporales','de la Calma'],burn:['ardiente','del Fuego'],dodge:['espectral||espectrales','de la Niebla'],thorn:['espinoso','de las Espinas'],sk:['magistral||magistrales','de la Maestría']},
  mod:{Lynhurtig:'fulgurante',Knusende:'aplastante',Ubøjelig:'inflexible',Brændende:'ardiente',Frostbidt:'helado',Blodsugende:'sanguinario',Tordnende:'atronador|atronadora|atronadores|atronadoras',Skærmet:'blindado',Flygtig:'escurridizo',Sprængfarlig:'explosivo',Strålende:'radiante',Giftig:'venenoso',Dragende:'arrastrador|arrastradora|arrastradores|arrastradoras',Mangfoldig:'múltiple',Helende:'sanador|sanadora|sanadores|sanadoras',Opildnende:'enardecedor|enardecedora|enardecedores|enardecedoras',Genfødt:'renacido',Regnende:'lluvioso',Lænket:'encadenado'},
  koen:s=>/^(Sables|Guantes|Guanteletes)\b/i.test(s)?2:/^(Dagas|Hojas|Botas)\b/i.test(s)?3:/^(Espada|Hacha|Guadaña|Capucha|Cota|Armadura|Araña|Sirena|Garra|Gente|Esmeralda|Amatista|Parte)(?![\wñ])/i.test(s)?1:0,
  boej(a,g){const L=a.split('|');if(L.length>1)return g>1?L[g]||L[2]:g&&L[1]||L[0];return(g%2?a.replace(/o$/,'a'):a)+(g>1?'s':'')},
  ting(b,p,q){return b+' '+this.boej(this.af[p][0],this.koen(b))+(q?' '+this.af[q][1]:'')},
  udv(b,L){const g=this.koen(b);return storF(b)+' '+L.map(m=>this.boej(this.mod[m],g)).join(', ')},
  aeld(s){return s+' '+this.boej('ancestral||ancestrales',this.koen(s))},
  ra:['del Pesar','de Ceniza','de Sangre','de la Noche','de Hueso','de Sombra','de Muerte','de Invierno','de la Tumba','de Hierro','de Almas','de Espinas','de la Mentira','de Luna'],rb:['Mordisco','Garra','Canto','Filo','Guardián','Susurro','Juramento','Abrazo','Llama','Corona','Colmillo','Llamada','Enjambre','Furia'],
  raad:(a,b)=>b+' '+a,
  sten:{Flækket:'agrietado',Klar:'claro',Fejlfri:'impecable',Strålende:'radiante',Kongelig:'real'},stenN(q,s){return s+' '+this.boej(this.sten[q],this.koen(s))},
  saet:{vogter:['Guardián de la Ceniza','del Guardián de la Ceniza',{h:'Yelmo',a:'Coraza',g:'Guantes',b:'Botas'}],hvisken:['Susurrador del Abismo','del Susurrador del Abismo',{h:'Máscara',g:'Agarre',m:'Señal',r:'Sello'}],danser:['Danzante de la Noche','del Danzante de la Noche',{h:'Velo',a:'Atuendo',g:'Dedos',b:'Zapatos',r:'Anillo'}],portvagt:['Último Guardián de la Puerta','del Último Guardián de la Puerta',{h:'Visera',a:'Peto',g:'Puños',b:'Pasos',m:'Llave'}],doetre:['Hijas de la Ceniza','de las Hijas de la Ceniza',{h:'Diadema',a:'Túnica',b:'Sandalias',m:'Lágrima',r:'Voto'}],gravkor:['Coro de las Tumbas','del Coro de las Tumbas',{h:'Cráneo',a:'Túnica',g:'Dedos',b:'Pies',r:'Anillo'}],vindjaeger:['Cazador del Viento','del Cazador del Viento',{h:'Capucha',a:'Jubón',g:'Agarre',b:'Botas',m:'Pluma'}],arv:['Herencia de los Herreros','de la Herencia de los Herreros',{a:'Delantal',g:'Guantes',m:'Cadena',r:'Sello'}]},
  revT:{glemte:'olvidado',druknede:'ahogado',hule:'hueco',sovende:'dormido',blinde:'ciego',syvende:'séptimo',kolde:'frío',brændte:'quemado',forseglede:'sellado',grådige:'codicioso',tavse:'silencioso',sorte:'negro'},
  revN:{grotte:'f Gruta',mine:'f Mina',hule:'f Cueva',have:'m Jardín',bro:'m Puente',borg:'f Fortaleza',brønd:'m Pozo',labyrint:'m Laberinto',katakombe:'f Catacumba',sal:'m Salón',katedral:'f Catedral',krypt:'f Cripta',passage:'m Pasadizo',kælder:'m Sótano'},
  rev(t,n){const[g,o]=this.revN[n].split(' '),a=this.boej(this.revT[t],g==='f'?1:0);return(g==='f'?'La ':'El ')+(t==='syvende'?storF(a)+' '+o:o+' '+a)},
  // et navn midt i en sætning: kendeordet med lille, og de + el bliver del
  ind(f,v){if(midt(f)&&/^(El|La|Los|Las|Tu) /.test(v))v=lilleF(v);const m=/(^|[\s(«])([Dd]e|[Aa]) $/.exec(f);if(m&&v.startsWith('el '))return[f.slice(0,-1)+'l ',v.slice(3)];if(/\sy $/.test(f)&&/^h?i(?!e)/i.test(v))return[f.slice(0,-2)+'e ',v];return[f,v]},
  txt:`DREADKNELL|DREADKNELL
Askeporten|Puerta Ceniza
Den sidste lejr før dybet.|El último campamento antes del Abismo.
Askeklostret|La Abadía de Ceniza
Brændte ruiner over vandfaldene.|Ruinas quemadas sobre las cascadas.
De knuste haller|Las Salas Derruidas
Vandfaldsbroen|El Puente de las Cascadas
Klagegangen|La Galería de los Lamentos
Abbedens krypt|La Cripta del Abad
Glødedybet|Las Brasas Profundas
Smedjen under verden.|La forja bajo el mundo.
Slaggebroerne|Los Puentes de Escoria
Essen|La Fragua
Lænkeværket|El Taller de Cadenas
Smeltetronen|El Trono Fundido
Klokkens bund|El Fondo de la Campana
Her begyndte det.|Aquí empezó todo.
Det endeløse dyb|El Abismo sin Fin
Ingen historie, ingen bund. Hver etage er sværere og giver bedre bytte.|Sin historia y sin fondo. Cada piso es más difícil y da mejor botín.
Gravmarken|Los Campos de Tumbas
Grave, kapeller og vejen op til klostret.|Tumbas, capillas y el camino que sube a la abadía.
Den døde skov|El Bosque Muerto
Træerne gror stadig. Bare ikke opad.|Los árboles siguen creciendo. Pero no hacia arriba.
Slaggemarken|Los Campos de Escoria
Her løb smedjen over.|Aquí se desbordó la forja.
Rugehulen|La Cueva de Cría
Noget har lagt æg under kapellet.|Algo ha puesto huevos bajo la capilla.
Æggekammeret|La Cámara de los Huevos
Kong Halds høj|El Túmulo del rey Hald
En konge, der aldrig lagde sig ned.|Un rey que nunca llegó a acostarse.
Højens gang|El Pasadizo del Túmulo
Kongens kammer|La Cámara del Rey
Spejlsalen|El Salón de los Espejos
Du er her allerede.|Ya estás aquí.
Glasgangen|El Pasadizo de Cristal
Skjult hule|Cueva oculta
Den druknede kælder|El Sótano Inundado
Smuglernes hul|El Agujero de los Contrabandistas
Rævens grav|La Madriguera del Zorro
Rodkælderen|El Sótano de las Raíces
Svampegrotten|La Gruta de los Hongos
Under den væltede eg|Bajo el Roble Caído
Den kolde skorsten|La Chimenea Fría
Slaggelommen|La Bolsa de Escoria
Smedens gemme|El Escondite del Herrero
Prøvebanen|El Campo de Práctica
Her kan du øve dig. Intet tæller med.|Aquí puedes practicar. Nada cuenta.
Intet tæller med her|Aquí no cuenta nada
Dagens prøve|Prueba del día
Etage {0}|Piso {0}
Prøve {0} af 3|Prueba {0} de 3
Sjæleløs|Desalmado
Glødeedderkop|Araña de brasa
Kultist|Cultista
Gravskytte|Arquero de tumbas
Klagegenfærd|Espectro llorón
Gravvogter|Guardián de tumbas
Smeltegolem|Gólem fundido
Dødemaner|Invocador de muertos
Skjolddrager|Portaescudo
Gravløber|Corredor de tumbas
Slaggebarn|Engendro de escoria
Klagesanger|Cantor fúnebre
Skattetyven|Ladrón de tesoros
Abbed Morvar|El abad Morvar
Kharn Smeltefyrste|Kharn, señor de la Fundición
Stemmen i dybet|La Voz del Abismo
Stemmen|La Voz
Æggemoderen|La Madre de los Huevos
Kong Hald|El rey Hald
Skyggen af dig|Tu Sombra
Den sultne Asger|Asger el Hambriento
Rane Knoglekæbe|Rane Quijada de Hueso
Søster Sod|Hermana Hollín
Bue-Birthe|Birthe la del Arco
Den tredje bror|El Tercer Hermano
Halvard Uden Hoved|Halvard Sin Cabeza
Mor Mørke|Madre Tinieblas
Ligtoget|El Cortejo Fúnebre
Det kaldte|Lo Invocado
Vogteren af {0}|El Guardián: {0}
Herolden|El Heraldo
Skyggevæver|Tejedor de Sombras
Hurtig snigmorder med to krumme klinger. Rammer mange gange og forsvinder i skyggerne.|Un asesino veloz con dos hojas curvas. Golpea muchas veces y desaparece entre las sombras.
Klinge|Hoja
Skygge|Sombra
Instinkt|Instinto
Skyggehvirvel|Torbellino de sombras
Drej rundt og skær alle omkring dig.|Gira y corta a todos los que te rodean.
Sugende hvirvel|Torbellino voraz
Trækker fjender ind til dig og heler dig, når du rammer.|Atrae a los enemigos y te cura cuando aciertas.
Kastet hvirvel|Torbellino lanzado
Hvirvlen flyver frem og bliver stående i to sekunder, mens du selv kæmper videre.|El torbellino vuela hacia delante y se queda dos segundos mientras sigues luchando.
Dolkeregn|Lluvia de dagas
Kast en vifte af dolke, der går gennem fjender.|Lanza un abanico de dagas que atraviesan a los enemigos.
Nålekrans|Corona de agujas
Dolkene flyver ud til alle sider på én gang.|Las dagas salen en todas direcciones a la vez.
Hjemvendte dolke|Dagas de regreso
Dolkene vender om og rammer igen på vejen tilbage. Hver dolk, du griber, giver mana.|Las dagas dan la vuelta y golpean otra vez al volver. Cada daga que atrapas da maná.
Klingestorm|Tormenta de hojas
En lang hvirvel, hvor du frit kan gå.|Un torbellino largo durante el que puedes moverte libremente.
Stormens øje|Ojo de la tormenta
Trækker fjender ind. Hvert drab gør stormen længere.|Atrae a los enemigos. Cada muerte alarga la tormenta.
Løssluppen storm|Tormenta desatada
Stormen jager selv fjenderne i fem sekunder, mens du gør noget andet.|La tormenta persigue sola a los enemigos durante cinco segundos mientras haces otra cosa.
Hvæssede klinger|Hojas afiladas
+7 % skade pr. rang.|+7 % de daño por rango.
Hurtige hænder|Manos rápidas
+6 % angrebsfart pr. rang.|+6 % de velocidad de ataque por rango.
Skyggespring|Salto sombrío
Spring til en fjende, og ram alle ved landingen.|Salta hacia un enemigo y golpea a todos al caer.
Blodspring|Salto de sangre
Dræber du en fjende, når du lander, kan du springe igen med det samme.|Si matas a un enemigo al caer, puedes volver a saltar al instante.
Efterladt skygge|Sombra abandonada
En skygge bliver stående, hvor du var. Den lokker fjenderne til sig og eksploderer.|Una sombra se queda donde estabas. Atrae a los enemigos y explota.
Mørk nova|Nova oscura
En bølge af mørke, der gør fjender langsomme.|Una ola de oscuridad que ralentiza a los enemigos.
Frossen nat|Noche helada
Fjenderne fryser helt fast i halvandet sekund.|Los enemigos quedan congelados durante un segundo y medio.
Tre bølger|Tres olas
Tre bølger efter hinanden. Hver er større end den forrige.|Tres olas seguidas. Cada una es mayor que la anterior.
Skyggetvilling|Gemelo sombrío
En skygge af dig selv kæmper med i 12 sekunder.|Una sombra igual a ti lucha a tu lado durante 12 segundos.
To skygger|Dos sombras
To tvillinger i stedet for én. De slår lidt svagere.|Dos gemelos en lugar de uno. Golpean un poco más flojo.
Spejlbillede|Reflejo
Tvillingen gør dine andre evner efter med halv styrke.|El gemelo imita tus otras habilidades a media potencia.
Dødsmærke|Marca de muerte
+14 % kritisk skade pr. rang.|+14 % de daño crítico por rango.
Smidighed|Agilidad
+3 % undvigelse og +2 % fart pr. rang.|+3 % de esquiva y +2 % de velocidad por rango.
Blodtørst|Sed de sangre
Du heles for 1 % af din skade pr. rang.|Te curas un 1 % de tu daño por rango.
Rusens mester|Maestro del frenesí
Din combo giver 12 % mere skadebonus pr. rang.|Tu combo da un 12 % más de daño adicional por rango.
Dræberblik|Mirada asesina
+4 % kritisk chance pr. rang.|+4 % de probabilidad de crítico por rango.
Gravridder|Caballero de la Tumba
Tungt pansret kriger med skjold og hellig ild. Tåler meget og slår hårdt.|Guerrero de armadura pesada, con escudo y fuego sagrado. Aguanta mucho y pega fuerte.
Våben|Arma
Tro|Fe
Panser|Armadura
Skjoldstød|Golpe de escudo
Stød skjoldet frem, og lam fjenderne foran dig.|Lanza el escudo hacia delante y aturde a los enemigos que tienes enfrente.
Stormløb|Embestida
Løb gennem fjenderne, og vælt dem omkuld.|Corre entre los enemigos y derríbalos.
Gravhammer|Martillo sepulcral
Et slag i jorden, der ryster hele rummet.|Un golpe en el suelo que sacude toda la sala.
Tunge slag|Golpes pesados
+8 % skade pr. rang.|+8 % de daño por rango.
Kampraseri|Furia de batalla
+5 % angrebsfart og +2 % kritisk pr. rang.|+5 % de velocidad de ataque y +2 % de crítico por rango.
Hellig ild|Fuego sagrado
Flammer brænder omkring dig og følger med.|Las llamas arden a tu alrededor y te siguen.
Krigsråb|Grito de guerra
Mere skade, rustning og fart i 9 sekunder.|Más daño, armadura y velocidad durante 9 segundos.
Himmelsøjle|Pilar celestial
Lyssøjler slår ned over fjenderne.|Pilares de luz caen sobre los enemigos.
Helligt våben|Arma sagrada
Dine slag brænder for 8 % af skaden pr. rang.|Tus golpes queman un 8 % del daño por rango.
Jernhud|Piel de hierro
+7 rustning pr. rang.|+7 de armadura por rango.
Stålvilje|Voluntad de acero
+7 % liv pr. rang.|+7 % de vida por rango.
Tornepanser|Armadura de espinas
Fjender, der rammer dig, tager 25 % af din skade pr. rang.|Los enemigos que te golpean reciben un 25 % de tu daño por rango.
Genopretning|Recuperación
+1,5 liv i sekundet pr. rang.|+1,5 de vida por segundo por rango.
Askeheks|Bruja de Ceniza
Kaster ild, is og lyn på afstand og kalder de døde til hjælp. Stærk, men skrøbelig.|Lanza fuego, hielo y rayos a distancia y llama a los muertos en su ayuda. Poderosa, pero frágil.
Ild|Fuego
Is og lyn|Hielo y rayo
Død|Muerte
Ildkugle|Bola de fuego
En kugle af ild, der eksploderer.|Una bola de fuego que explota.
Meteor|Meteorito
Kald en brændende sten ned fra mørket.|Haz caer una piedra ardiente desde la oscuridad.
Askestorm|Tormenta de ceniza
Ild regner over et stort område.|Llueve fuego sobre una gran zona.
Glød|Brasa
+6 % skade og 4 % brandskade pr. rang.|+6 % de daño y 4 % de daño por quemadura por rango.
Hurtig tunge|Lengua veloz
+5 % kastefart og 4 % kortere ventetid pr. rang.|+5 % de velocidad de lanzamiento y 4 % menos de recarga por rango.
Isnova|Nova de hielo
En ring af is, der gør fjender langsomme.|Un anillo de hielo que ralentiza a los enemigos.
Kædelyn|Cadena de rayos
Lyn, der springer fra fjende til fjende.|Rayos que saltan de enemigo en enemigo.
Isgrav|Tumba de hielo
Et felt af is, der bremser og skader.|Un campo de hielo que frena y hiere.
Isnende blik|Mirada gélida
+3 % kritisk chance og +6 % kritisk skade pr. rang.|+3 % de probabilidad de crítico y +6 % de daño crítico por rango.
Rejs knogler|Alzar huesos
Et skelet kæmper for dig i 22 sekunder.|Un esqueleto lucha por ti durante 22 segundos.
Sjælebrønd|Pozo de almas
+14 mana og +1 mana i sekundet pr. rang.|+14 de maná y +1 de maná por segundo por rango.
Askeskjold|Escudo de ceniza
+5 % liv og +5 rustning pr. rang.|+5 % de vida y +5 de armadura por rango.
Dødshøst|Cosecha de muerte
Hvert drab giver 3 liv og 3 mana pr. rang.|Cada muerte da 3 de vida y 3 de maná por rango.
Skyggeparade|Parada sombría
Løft klingerne lige før et slag. Slaget preller af, fjenden vakler, og du slår igen. Skud flyver tilbage.|Levanta las hojas justo antes de un golpe. Rebota, el enemigo se tambalea y contraatacas. Los proyectiles vuelven atrás.
Skjoldmur|Muro de escudo
Stå bag skjoldet et øjeblik og tag næsten ingen skade. Løfter du det lige før et slag, vakler fjenden.|Cúbrete un momento tras el escudo y no recibas casi daño. Si lo levantas justo antes de un golpe, el enemigo se tambalea.
Askeslør|Velo de ceniza
Et slør af aske tager næste slag og kaster fjenderne tilbage. Skud flyver tilbage.|Un velo de ceniza absorbe el próximo golpe y empuja a los enemigos. Los proyectiles vuelven atrás.
Tusind skygger|Mil sombras
Du bliver til skygge og skærer dig gennem alle fjender omkring dig. Intet kan ramme dig imens.|Te conviertes en sombra y cortas a todos los enemigos que te rodean. Nada puede tocarte mientras tanto.
Dommens klokke|Campana del Juicio
Tre klokkeslag ryster jorden, hvert større end det forrige. Du heles for 30 % af dit liv.|Tres campanadas sacuden el suelo, cada una mayor que la anterior. Te curas un 30 % de tu vida.
Askens time|La Hora de la Ceniza
Himlen falder ned. Ild rammer fjenderne omkring dig i tre sekunder.|El cielo se desploma. El fuego golpea a los enemigos que te rodean durante tres segundos.
Almindelig|Común
Magisk|Mágico
Sjælden|Raro
Sæt|Conjunto
Unik|Único
Hjelm|Casco
Rustning|Armadura
Handsker|Guantes
Støvler|Botas
Amulet|Amuleto
Ring|Anillo
Krumme dolke|Dagas curvas
Natklinger|Hojas nocturnas
Afgrundssabler|Sables abisales
Langsværd|Espada larga
Stridsøkse|Hacha de guerra
Bøddelsværd|Espada de verdugo
Askestav|Bastón de ceniza
Runestav|Bastón rúnico
Dybets stav|Bastón del Abismo
Læderhætte|Capucha de cuero
Jernhjelm|Yelmo de hierro
Kronehjelm|Yelmo coronado
Læderkofte|Jubón de cuero
Ringbrynje|Cota de malla
Pladepanser|Armadura de placas
Læderhandsker|Guantes de cuero
Jernhandsker|Guanteletes de hierro
Rejsestøvler|Botas de viaje
Jernstøvler|Botas de hierro
Rustne klinger|Hojas oxidadas
skade|de daño
% skade|% de daño
liv|de vida
% liv|% de vida
mana|de maná
rustning|de armadura
% kritisk chance|% de probabilidad de crítico
% kritisk skade|% de daño crítico
% livsdræn|% de robo de vida
% angrebsfart|% de velocidad de ataque
% fart|% de velocidad
styrke|de fuerza
behændighed|de destreza
udholdenhed|de vitalidad
energi|de energía
liv i sekundet|de vida por segundo
% flere fund|% de hallazgos
% kortere ventetid|% menos de recarga
% brandskade|% de daño por quemadura
% undvigelse|% de esquiva
% torne|% de espinas
til alle lærte evner|a todas las habilidades aprendidas
% guld|% de oro
mana i sekundet|de maná por segundo
% combo-bonus|% de bonificación de combo
liv og mana pr. drab|de vida y maná por muerte
kritisk chance|probabilidad de crítico
kritisk skade|daño crítico
livsdræn|robo de vida
angrebsfart|velocidad de ataque
fart|velocidad
flere fund|hallazgos
kortere ventetid|menos recarga
brandskade|daño por quemadura
undvigelse|esquiva
torne|espinas
guld|de oro
combo-bonus|bonificación de combo
Kritiske slag udløser nogle gange en skyggenova.|Los golpes críticos a veces desatan una nova de sombras.
Du efterlader ild, når du ruller.|Dejas fuego a tu paso cuando ruedas.
Dine slag kaster nogle gange lyn mod tre fjender.|Tus golpes a veces lanzan rayos a tres enemigos.
Dine projektiler får følge af et ekstra.|Un proyectil adicional acompaña a los tuyos.
Fjender eksploderer, når de dør.|Los enemigos explotan al morir.
Eliksirer udløser en brændende nova.|Las pociones desatan una nova ardiente.
Dine slag gør fjender langsomme.|Tus golpes ralentizan a los enemigos.
Fjender under 15 % liv dør med det samme. Gælder ikke bosser.|Los enemigos por debajo del 15 % de vida mueren al instante. No afecta a los jefes.
Én gang pr. etage rejser du dig igen med halvt liv.|Una vez por piso te levantas de nuevo con la mitad de la vida.
Guld heler dig.|El oro te cura.
Mens hvirvlen drejer, flyver der dolke ud til alle sider.|Mientras gira el torbellino, salen dagas en todas direcciones.
Dolkene eksploderer i alt, de rammer.|Las dagas explotan en todo lo que alcanzan.
Når du lander, slår en Mørk nova ud fra dig.|Al caer, una Nova oscura brota de ti.
Novaen trækker fjender ind og sætter ild til dem.|La nova atrae a los enemigos y les prende fuego.
Tvillingen forsvinder aldrig, og dens slag heler dig.|El gemelo nunca desaparece y sus golpes te curan.
Når stormen slutter, slipper den al sin kraft i ét brag.|Cuando la tormenta termina, suelta toda su fuerza en un solo estallido.
Kritiske slag kalder nogle gange en brændende sten ned.|Los golpes críticos a veces hacen caer una piedra ardiente.
Under 35 % liv slår du 60 % hårdere.|Por debajo del 35 % de vida pegas un 60 % más fuerte.
Dine evner har 20 % chance for at gentage sig selv gratis.|Tus habilidades tienen un 20 % de probabilidad de repetirse gratis.
Når du ruller, eksploderer det sted, du lander.|Cuando ruedas, explota el lugar donde caes.
Tusind nåle|Mil Agujas
Danserens fangarme|Tentáculos del Danzante
Den, der falder|El que Cae
Sugende mørke|Oscuridad Voraz
Den andens ansigt|El Rostro del Otro
Kappen fra stormens øje|Capa del Ojo de la Tormenta
Morvars sidste bøn|Última Plegaria de Morvar
Klokkeknuser|Rompecampanas
Den tavse abbeds stav|Bastón del Abad Callado
Kharns hjørnetænder|Colmillos de Kharn
Smeltefyrstens dom|Sentencia del Señor de la Fundición
Essens hjerte|Corazón de la Fragua
Den hule krone|Corona Hueca
Druknet ansigt|Rostro Ahogado
Nattens hud|Piel de la Noche
Glødekappen|Capa de Brasas
Tyvens sidste greb|Última Garra del Ladrón
Bødlens håndtryk|Apretón del Verdugo
Askefjed|Paso de Ceniza
Vandfaldets skridt|Pasos de la Cascada
Dybets øje|Ojo del Abismo
Lænken fra smedjen|Cadena de la Forja
Sjælebryder|Quiebraalmas
Skillingen fra det hinsides|Moneda del Más Allá
Natten før verden|La Noche antes del Mundo
Den sidste klokke|La Última Campana
Stemmens strube|Garganta de la Voz
Askekongens kåbe|Túnica del Rey de Ceniza
Tordenens hæle|Talones del Trueno
Ekko af i går|Eco de Ayer
Den niende ed|El Noveno Juramento
Rubin|Rubí
Safir|Zafiro
Topas|Topacio
Smaragd|Esmeralda
Ametyst|Amatista
Flækket|Agrietado
Klar|Claro
Fejlfri|Impecable
Strålende|Radiante
Kongelig|Real
Saml alle|Fundir todas
{0} sten bliver til {1}|{0} gemas se convierten en {1}
{0} sten er samlet til {1}|{0} gemas fundidas en {1}
Du har {0} af 3. Tre ens bliver til én bedre.|Tienes {0} de 3. Tres iguales se convierten en una mejor.
Kampens alter|Altar del Combate
+40 % skade|+40 % de daño
Vindens alter|Altar del Viento
+25 % fart og angrebsfart|+25 % de velocidad y velocidad de ataque
Stenens alter|Altar de la Piedra
+60 rustning|+60 de armadura
Sjælens alter|Altar del Alma
Meget hurtig mana|Maná muy rápido
Rigdommens alter|Altar de la Riqueza
Flere fund og mere guld|Mejores hallazgos y más oro
Normal|Normal
Første rejse|Primer viaje
Rejse|Viaje
Nem|Fácil
Svær|Difícil
Iron|Iron
Blood|Blood
Bone|Bone
Som dybet er flest.|El Abismo tal como lo conoce la mayoría.
Mareridt|Pesadilla
Fjender er op til 11 niveauer højere, hurtigere og oftere udvalgte. De bliver stærkere, når du gør. Ældgamle ting kan falde.|Los enemigos tienen hasta 11 niveles más, son más rápidos y hay más elegidos. Se hacen más fuertes cuando tú lo haces. Pueden caer objetos ancestrales.
Askens dom|Juicio de Ceniza
Fjender er op til 23 niveauer højere og langt stærkere, når du nærmer dig niveau 40. Her falder det bedste, der findes.|Los enemigos tienen hasta 23 niveles más y son mucho más fuertes cuando te acercas al nivel 40. Aquí cae lo mejor que existe.
Vrimmel|Enjambre
Der er flere fjender i hvert rum|Hay más enemigos en cada sala
Glasknive|Cuchillos de cristal
Du slår dobbelt så hårdt og tåler det halve|Pegas el doble de fuerte y aguantas la mitad
Stormfart|Velocidad de tormenta
Alt går hurtigere, også dig|Todo va más rápido, tú también
Efterglød|Rescoldo
Døde fjender efterlader ild|Los enemigos muertos dejan fuego
De udvalgte|Los Elegidos
Langt flere lysende fjender med bedre bytte|Muchos más enemigos brillantes con mejor botín
Frostnat|Noche de escarcha
Fjendernes slag gør dig langsom|Los golpes de los enemigos te ralentizan
Kæmper|Gigantes
Fjender er større, sejere og mere værd|Los enemigos son más grandes, más duros y valen más
Guldfeber|Fiebre del oro
Tre gange så meget guld|El triple de oro
Lænket lyn|Rayo encadenado
Dine slag springer videre som lyn|Tus golpes saltan como rayos
Blodmåne|Luna de sangre
Du heles, når du dræber, men eliksirer virker kun halvt|Matar te cura, pero las pociones solo hacen la mitad
Tænder faklerne|Encendiendo las antorchas
Kunne ikke starte 3D-grafikken|No se pudieron iniciar los gráficos 3D
Spillebane|Campo de juego
Karakter|Personaje
Taske|Bolsa
Evner|Habilidades
Menu|Menú
Rul|Rodar
Drik eliksir|Beber poción
Angrib|Atacar
Tom plads|Espacio vacío
Luk|Cerrar
Udstyr|Equipo
Opgaver|Misiones
Spil|Juego
Tryk på en ting for at se den, eller træk den over på helten. Grøn pil betyder, at den er bedre end det, du har på.|Toca un objeto para verlo o arrástralo hasta tu héroe. Una flecha verde significa que es mejor que lo que llevas.
Der er ikke et tomt hul i den|No tiene ningún hueco libre
Slip den på en ting med et tomt hul|Suéltala sobre un objeto con un hueco libre
Terningen er fuld|El cubo está lleno
Læg ting fra tasken i, og se, om den svarer.|Mete objetos de la bolsa y mira si responde.
Tryk på en ting, eller træk den over i terningen.|Toca un objeto o arrástralo al cubo.
Sæt i {0}|Engarzar: {0}
Du har ingen tomme huller i dit udstyr.|Tu equipo no tiene huecos libres.
Smadr|Destruir
Tag af|Quitar
Tag på|Equipar
Taske {0} af {1}|Bolsa {0} de {1}
{0} guld|{0} de oro
Tag det bedste på|Equipar lo mejor
Smadr det ringere|Destruir lo peor
Sættes i udstyr med et tomt hul.|Se engarza en equipo con un hueco libre.
I våben: {0}|En armas: {0}
I andet udstyr: {0}|En otro equipo: {0}
{0}, {1}, niveau {2}|{0}, {1}, nivel {2}
Sæt, {0} af 4 på.|Conjunto, {0} de 4 puestos.
2 dele: {0}|2 piezas: {0}
4 dele: {0}|4 piezas: {0}
Skade|Daño
Overlevelse|Supervivencia
{0} {1} % af din skade.|{0} {1} % de tu daño.
{0} {1} % af din skade flere gange i sekundet.|{0} {1} % de tu daño varias veces por segundo.
Forsvar|Defensa
Ultimativ|Definitiva
Altid med|Siempre lista
Du kan vælge én af de to fra rang {0}. Tryk på dem for at se dem.|Puedes elegir una de las dos a partir del rango {0}. Tócalas para verlas.
Vælg én af de to. Siden kan du skifte i lejren.|Elige una. Después puedes cambiarla en el campamento.
Låst herude. Skift gratis i lejren.|Bloqueado aquí fuera. Cambia gratis en el campamento.
Her i lejren kan du skifte gratis.|Aquí en el campamento puedes cambiar gratis.
Her kan du skifte frit.|Aquí puedes cambiar libremente.
Du kan skifte, til du lukker menuen.|Puedes cambiar hasta que cierres el menú.
Udgaver skiftes i lejren|Las versiones se cambian en el campamento
{0} valg venter. Tryk på det, der lyser|{0} elecciones pendientes. Toca lo que brilla
Vælg en udgave:|Elige una versión:
Du har fået en ny skikkelse|Tienes una nueva forma
En evne kan få begge former|Una habilidad puede tener ambas formas
Koster ikke mana. Ventetid {0} sek., kortere når du parerer|No cuesta maná. Recarga {0} s, menos si paras un golpe
Fyldes, når du slår, dræber og parerer|Se llena cuando golpeas, matas y paras golpes
Åbner på niveau {0}|Se desbloquea en el nivel {0}
Har sin egen knap og skal ikke læres|Tiene su propio botón y no hay que aprenderla
{0} af {1}|{0} de {1}
{0} mana, ventetid {1} sek.|{0} de maná, recarga {1} s
Virker altid.|Siempre activa.
Kræver niveau {0}|Requiere nivel {0}
Fuldt lært|Aprendida del todo
Forbedr|Mejorar
Lær|Aprender
Forbedr, {0} point|Mejorar, {0} puntos
Lær, {0} point|Aprender, {0} puntos
Knap {0}|Botón {0}
Nulstil alle evner for {0} guld|Restablecer las habilidades por {0} de oro
Evnerne bygger nu på hinanden|Las habilidades ahora se encadenan
Du har fået 1 evnepoint tilbage|Has recuperado 1 punto de habilidad
Du har fået {0} evnepoint tilbage|Has recuperado {0} puntos de habilidad
Evnepoint til overs|Puntos de habilidad de sobra
Et evnepoint blev til et mesterpoint. Brug det under Karakter|Un punto de habilidad se convirtió en un punto de maestría. Úsalo en Personaje
{0} evnepoint blev til mesterpoint. Brug dem under Karakter|{0} puntos de habilidad se convirtieron en puntos de maestría. Úsalos en Personaje
Træet er fyldt. {0} point er gemt til vejens evne|El árbol está completo. {0} en reserva para la habilidad de tu camino
Træet er fyldt. Nye evnepoint bliver til mesterpoint|El árbol está completo. Los nuevos puntos se vuelven de maestría
Brug mesterpoint|Usar maestría
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Du har {0} at give.|Los puntos de habilidad que ya no caben en el árbol se convierten en puntos de maestría. Tienes {0} para repartir.
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Fra niveau {0} giver erfaring dem også.|Los puntos de habilidad que ya no caben en el árbol se convierten en puntos de maestría. Desde el nivel {0}, la experiencia también los da.
Brug dem under Evner|Úsalos en Habilidades
Nulstil alle evner gratis|Restablecer las habilidades gratis
Lær først {0}|Aprende antes {0}
Kræver mindst ét point i evnen lige ovenover.|Requiere al menos un punto en la habilidad de justo encima.
Næste point|Siguiente punto
Nu|Ahora
{0} sek.|{0} s
Varighed|Duración
Skud|Disparos
Spring|Saltos
På én gang|A la vez
Styrke|Fuerza
rustning og skade|armadura y daño
Behændighed|Destreza
kritisk chance og fart|probabilidad de crítico y velocidad
kritisk chance og fart, skade|probabilidad de crítico y velocidad, daño
Udholdenhed|Vitalidad
Energi|Energía
mana og skade|maná y daño
Skade i sekundet|Daño por segundo
Liv|Liv
Mana|Maná
{0} ({1} % mindre skade)|{0} ({1} % menos de daño)
Kritisk chance|Probabilidad de crítico
Kritisk skade|Daño crítico
Angrebsfart|Velocidad de ataque
Fart|Velocidad
Undvigelse|Esquiva
Livsdræn|Robo de vida
Flere fund|Hallazgos
Fældede fjender|Enemigos abatidos
Dybeste etage|Piso más profundo
ingen endnu|ninguno aún
{0}, niveau {1}|{0}, nivel {1}
Du har {0} egenskabspoint|Tienes {0} puntos de atributo
Du får 3 egenskabspoint pr. niveau|Recibes 3 puntos de atributo por nivel
Mere {0}|Más {0}
Fordel for mig|Repartir por mí
Lyd|Sonido
Effekter|Efectos
Musik|Música
Slå al lyd fra|Silenciar todo
Skærm|Pantalla
Vis skadetal|Mostrar números de daño
Rystelser|Temblor de pantalla
Batterisparer|Ahorro de batería
Roligere billede og færre effekter. Skærmen hviler, når du holder pause.|Imagen más tranquila y menos efectos. La pantalla descansa cuando haces una pausa.
Tændt, fordi din telefon sparer på strømmen.|Activado porque tu teléfono está ahorrando energía.
Tænder selv, når telefonen sparer på strømmen.|Se activa solo cuando el teléfono ahorra energía.
Dit eget valg gælder igen, når batterispareren er slukket.|Tu propia elección vuelve a valer cuando el ahorro de batería está desactivado.
Hviler. Tryk for at fortsætte|En reposo. Toca para continuar
Kortets størrelse|Tamaño del mapa
Størst|Máximo
Rute på kortet|Ruta en el mapa
Pil, der viser vej|Flecha que indica el camino
Vis billeder i sekundet|Mostrar imágenes por segundo
Mål en stor kamp|Medir una gran batalla
Mål igen|Medir otra vez
Sidste måling: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Última medición: {0} imágenes por segundo, {1} en el peor momento, {2} tirones, {3}
Store kampe: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Grandes batallas: {0} imágenes por segundo, {1} en el peor momento, {2} tirones, {3}
Måler. {0} sekunder igen|Midiendo. Quedan {0} segundos
Spillet gemmer selv. Du kan stoppe når som helst.|El juego se guarda solo. Puedes parar cuando quieras.
Nyt|Nuevo
Grafik|Gráficos
Automatisk|Automático
Mellem|Media
Flydende|Fluido
Balance|Equilibrado
Flot|Bonito
Måler din telefon og vælger selv|Mide tu teléfono y elige por ti
Kører lettest og sparer på batteriet|El más ligero, ahorra batería
Næsten lige så flot, men lettere at køre|Casi igual de bonito, pero más ligero
Alt er slået til|Todo está activado
Lige nu:|Ahora mismo:
Gnister og dis|Chispas y niebla
Fjender og farefelter er lige tydelige på dem alle.|Los enemigos y las zonas de peligro se ven igual de bien en todos.
Kamera|Cámara
Tæt|Cerca
Langt|Lejos
Sprog|Idioma
Styring|Controles
Du kan ikke gå uden våben|No puedes ir sin arma
1 ting er smadret|1 objeto destruido
{0} ting er smadret|{0} objetos destruidos
giver intet|no da nada
Du har taget {0} ting på|Te has equipado {0} objetos
Du har allerede det bedste på|Ya llevas lo mejor
Du mangler guld|Te falta oro
Vejsten|Piedra de viaje
Dødsport|Puerta de la muerte
Vejstenen|La Piedra de Viaje
Om spillet|Acerca del juego
{0} af {1} lande fundet|{0} de {1} tierras encontradas
Prøver|Pruebas
Dungeons fundet|Mazmorras encontradas
Steder fundet|Lugares encontrados
Samlet fremgang|Progreso total
Steder|Lugares
Glemte lys|Luces olvidadas
Bosser|Jefes
Lande|Tierras
I gang: {0}|En curso: {0}
Tal med {0} her i landet|Habla con {0} aquí, en esta tierra
Historien fører dig hertil|La historia te traerá aquí
Der kommer flere, når du er nået længere|Vendrán más cuando hayas avanzado
Se efter søjler af lys langt fra vejen|Busca pilares de luz lejos del camino
Kolde fyrfade, langt fra vejen|Braseros fríos, lejos del camino
Kommer kun om natten|Solo sale de noche
Nogle kommer kun om natten|Algunos solo salen de noche
Kommer kun en gang imellem|Solo aparece de vez en cuando
Gå ned i {0}|Baja a {0}
Én venter bag dødsporten|Uno espera tras la puerta de la muerte
Du har ikke fundet vejen endnu|Aún no has encontrado el camino
1 land er ikke fundet endnu|1 tierra sin encontrar aún
{0} lande er ikke fundet endnu|{0} tierras sin encontrar aún
Belønningen ved 100 %|La recompensa al 100 %
Den er din, og den bliver hos dig|Es tuya y se queda contigo
Den venter på dig i lejren|Te espera en el campamento
Der er kommet nyt i verden, siden du klarede det hele|Hay cosas nuevas en el mundo desde que lo completaste todo
Titlen|El título
Den, der så det hele|Quien lo vio todo
{0} for altid|{0} para siempre
En legendarisk ting til din klasse|Un objeto legendario para tu clase
Farven, magien og fodsporene Morgenrøde|El color, la magia y las huellas Aurora
En fest i lejren|Una fiesta en el campamento
Morgenrøde|Aurora
Klar 100 % af verden med en helt|Completa el 100 % del mundo con un héroe
Du har klaret alt i hele verden|Has completado todo en el mundo entero
Der venter noget på dig i lejren|Algo te espera en el campamento
Farven, magien og fodsporene Morgenrøde ligger under Udseende|El color, la magia y las huellas Aurora están en Apariencia
100 % klaret|100 % completado
Rejs hertil|Viajar aquí
Luk siden|Cerrar el panel
Ukendt land|Tierra desconocida
Der går en vej hertil fra {0}.|Un camino llega hasta aquí desde {0}.
Gå selv derhen, så letter tågen.|Ve hasta allí y la niebla se levantará.
Genvejen til lejren er åben|El atajo al campamento está abierto
Sværhed: {0}|Dificultad: {0}
Porten står i {0}. Gå selv derhen første gang.|La puerta está en {0}. La primera vez, ve a pie.
Porten står i {0}, men den er låst, til {1} er faldet. Gå selv derhen første gang.|La puerta está en {0}, pero sigue cerrada hasta que caiga {1}. La primera vez, ve a pie.
{0} Niveau {1} til {2}.|{0} Nivel {1} a {2}.
{0} Niveau {1}.|{0} Nivel {1}.
Du er her|Estás aquí
Lejren|El campamento
Niveau {0} til {1}|Nivel {0} a {1}
Vejstenen er ikke fundet|Piedra de viaje sin encontrar
Ylvas varer|Tienda de Ylva
Stadig i live. Kræfterne beholder jeg, men vejret må du gerne trække lidt endnu.|Sigues con vida. Me quedo con tus fuerzas, pero puedes respirar un poco más.
Kan du mærke jorden? Han bærer klokken for mig nu.|¿Notas el suelo? Ahora él lleva la campana por mí.
Et lille stykke af dine kræfter slap ud. Det sker ikke igen.|Un pedacito de tus fuerzas se me escapó. No volverá a pasar.
Syv nætter ledte du efter mig. Nu står du her, uden en skramme.|Siete noches me buscaste. Y aquí estás, sin un rasguño.
Sikke mange kræfter. Dem tager jeg.|Cuánta fuerza. Me la llevo.
Stormens hjerte|El corazón de la tormenta
Fæld dem alle|Acaba con todos
Dér står han. Kan du huske klangen fra sandet?|Ahí está. ¿Recuerdas el sonido de la arena?
Klokken har stået stille siden i går. Tak for det.|La campana está quieta desde ayer. Gracias por eso.
Morvar døbte min søn. Jeg er glad for, at det blev dig.|Morvar bautizó a mi hijo. Me alegro de que fueras tú.
Så abbeden er borte. Hvem holder nu døren?|Así que el abad ya no está. ¿Quién sujeta ahora la puerta?
Kharn var min bror. Du gjorde det, jeg ikke kunne.|Kharn era mi hermano. Hiciste lo que yo no pude.
Der er ingen røg over Glødkløften i dag.|Hoy no hay humo sobre la garganta ardiente.
De siger, at du slog en dæmon. Du ser mindre ud, end jeg troede.|Dicen que mataste a un demonio. Te imaginaba de más altura.
Jeg sov hele natten. Det har jeg ikke gjort i syv år.|He dormido toda la noche. No me pasaba desde hace siete años.
Hør. Der er ingen, der hvisker.|Escucha. Nadie susurra.
Du er kommet op igen. Det gør folk ellers ikke.|Has vuelto a subir. La gente no suele hacerlo.
Jorden rystede, og så blev der stille. Var det ham med klokken?|La tierra tembló y luego todo quedó en silencio. ¿Era el de la campana?
Så stor som en bakke, siger de. Og du slog den ned.|Grande como una colina, dicen. Y tú lo derribaste.
Jeg så den gå forbi som barn. Nu går den ikke mere.|Lo vi pasar de niño. Ya no camina más.
Skoven lugter af regn igen.|El bosque huele a lluvia otra vez.
De gamle træer knirker anderledes i dag.|Los viejos árboles crujen distinto hoy.
Så den kunne altså dø. Godt at vide.|Así que podía morir. Bueno es saberlo.
Noget stort væltede ude ved karrene. Vi kunne høre det her.|Algo grande se cayó allá por las tinas. Lo oímos desde aquí.
Slaggekongen? Ham skræmte min mor os med.|¿El Rey de Escoria? Mi madre nos asustaba con él.
Du har aske i håret. Det klæder dig.|Tienes ceniza en el pelo. Te queda bien.
En konge mindre. Det er sjældent en dårlig dag.|Un rey menos. Rara vez es un mal día.
Hald lå i sin grav, til nogen kaldte. Nu ligger han der igen.|Hald yacía en su tumba hasta que alguien lo llamó. Ahora vuelve a yacer allí.
Færgen ligger stille. Endelig.|El transbordador está quieto. Por fin.
Rorik skyldte mig for tre tønder sild. Det er glemt nu.|Rorik me debía tres barriles de arenques. Ya está olvidado.
Man siger, at havet gik ud i nat.|Dicen que el mar se retiró anoche.
En dronning. Du har slået en dronning ihjel.|Una reina. Has matado a una reina.
Ulvene hyler ikke mere om natten.|Los lobos ya no aúllan de noche.
Er det dens tand, du går med?|¿Es su colmillo lo que llevas?
Man kan tænke højt igen.|Se puede volver a pensar en voz alta.
Den hørte alt. Jeg håber, den ikke nåede at sige det videre.|Lo oía todo. Espero que no le diera tiempo a contarlo.
Du ser ud, som om du har været død.|Parece que hayas estado bajo tierra.
Rejs dig, børst støvet af, og gå derned igen.|Levántate, sacúdete el polvo y vuelve a bajar.
Vi hørte dig falde helt herop.|Oímos tu caída desde aquí arriba.
Dit bælte er tomt. Gå ikke ud sådan.|Tu cinturón está vacío. No salgas así.
Ingen eliksirer? Du er modig. Eller glemsom.|¿Sin pociones? Qué valor. O qué mala memoria.
Regn igen. Bålet hader det.|Otra vez lluvia. La hoguera la odia.
Søg ly, før du ruster.|Ponte a cubierto antes de oxidarte.
Kom hen til bålet. Du fryser jo.|Ven junto al fuego. Estás temblando de frío.
Du burde sove.|Deberías dormir.
Om natten går de tættere på muren.|De noche se acercan más a la muralla.
Hold dig i lyset.|Quédate en la luz.
Dér går den, der gik hele vejen ned.|Ahí va quien bajó hasta el fondo.
Flyt jer. Lad vores helt komme til ilden.|Hagan sitio. Dejen que nuestro héroe se acerque al fuego.
Min datter vil være som dig. Jeg har sagt nej.|Mi hija quiere ser como tú. Le dije que no.
Et nyt ansigt. De plejer ikke at komme gående.|Una cara nueva. No suelen llegar andando.
Du har sand i støvlerne. Kom du den vej?|Tienes arena en las botas. ¿Viniste por ahí?
Sæt dig ved ilden, hvis du vil.|Siéntate junto al fuego, si quieres.
Se dig om. Det koster kun noget, hvis du tager det med.|Echa un vistazo. Solo cuesta si te lo llevas.
Har du tasken fuld igen?|¿Otra vez la bolsa llena?
Vis mig klingen. Nej, den anden side.|Enséñame la hoja. No, por el otro lado.
Jernet er varmt. Sig til, hvis du skal bruge noget.|El hierro está caliente. Avisa si necesitas algo.
Jeg kendte dine skridt.|Reconocí tus pasos.
Klokken er stille. Det er værre, end når den ringer.|La campana calla. Es peor que cuando suena.
Du går for højt. De kan høre dig.|Haces mucho ruido al andar. Pueden oírte.
Der er spor ude ved porten. Friske.|Hay huellas junto a la puerta. Frescas.
Må asken falde let på dig.|Que la ceniza caiga suave sobre ti.
Jeg bad for dig. Det hjalp vist.|Recé por ti. Parece que sirvió.
Godt at se dig på benene.|Me alegra verte en pie.
Hej igen.|Hola de nuevo.
Er der mange af dem derude?|¿Hay muchos ahí fuera?
Pas på dig selv derude.|Cuídate ahí fuera.
Du tager for meget for de pile.|Cobras demasiado por esas flechas.
Du tager for lidt for dine sværd.|Cobras demasiado poco por tus espadas.
Mine sværd knækker ikke.|Mis espadas no se rompen.
Nej. Derfor kommer ingen igen.|No. Por eso no vuelve nadie.
Hører du klokken?|¿Oyes la campana?
Den ringer ikke.|No está sonando.
Nej. Det er det, jeg mener.|No. A eso me refiero.
Du larmer, Brok. De kan høre dig helt ude i skoven.|Haces mucho ruido, Brok. Te oyen hasta en el bosque.
Godt. Så ved de, at vi har våben.|Bien. Así saben que tenemos armas.
En lille gave til klostret?|¿Un pequeño donativo para la abadía?
Klostret er fuldt af døde.|La abadía está llena de muertos.
Så en lille gave til mig.|Entonces, un pequeño donativo para mí.
Der var tre ved porten i nat.|Anoche había tres en la puerta.
Fire. Den ene trak ikke vejret.|Cuatro. Uno no respiraba.
Er suppen færdig?|¿Está lista la sopa?
Den har været færdig siden i går.|Está lista desde ayer.
Hvem har taget min kande?|¿Quién se llevó mi jarra?
Den står, hvor du stillede den.|Está donde la dejaste.
Det var dér, den ikke var.|Ahí es justo donde no estaba.
Tror du, vi kommer hjem igen?|¿Crees que volveremos a casa?
Jeg tror, vi får spist i aften. Længere er jeg ikke nået.|Creo que esta noche cenaremos. Hasta ahí he llegado.
Den nye helt spiser for tre.|El nuevo héroe come por tres.
Og slår for ti. Lad være med at tælle.|Y pelea por diez. Deja de contar.
Jeg drømte om havet.|Soñé con el mar.
Så vågn op. Det kommer her aldrig.|Pues despierta. Nunca llega hasta aquí.
Du snorker.|Roncas.
Jeg holder dem væk.|Así los mantengo lejos.
Portvagt|Portero
Holder ilden|Cuida el fuego
Stig|Stig
Gerda|Gerda
Porten er åben. Det er dem derude, der er lukkede.|La puerta está abierta. Los cerrados son los de ahí fuera.
Jeg tæller dem, der går ud. Jeg tæller igen, når de kommer hjem.|Cuento a los que salen. Vuelvo a contar cuando regresan.
Stille nat. Det kan jeg ikke lide.|Noche tranquila. No me gusta.
Et stykke brænde til, så holder den til i morgen.|Un leño más y aguanta hasta mañana.
Rør ikke gryden.|No toques la olla.
Sæt dig. Ilden er for alle.|Siéntate. El fuego es de todos.
Eliksir for {0} guld ({1} af {2})|Poción por {0} de oro ({1} de {2})
Tag en chance for {0} guld|Probar suerte por {0} de oro
Køb for {0} guld|Comprar por {0} de oro
Tryk på en vare for at se den. Hun har nye varer, hver gang du er steget i niveau.|Toca un artículo para verlo. Tiene mercancía nueva cada vez que subes de nivel.
Broks esse|Fragua de Brok
Vælg det udstyr, Brok skal arbejde på.|Elige el equipo que debe trabajar Brok.
Smelt 3 {0} {1} til 1 {2}|Fundir 3 × {0} {1} en 1 {2}
Kan ikke blive bedre|No puede mejorar más
Forstærk for {0} guld|Reforzar por {0} de oro
Bor et hul for {0} guld|Abrir un hueco por {0} de oro
Byt {0} ud for {1} guld|Cambiar {0} por {1} de oro
Hver forstærkning gør alle tal på tingen 10 % bedre.|Cada refuerzo mejora todos los valores del objeto un 10 %.
Der er ikke noget her endnu.|Aquí no hay nada todavía.
Tasken er fuld|La bolsa está llena
Du faldt|Has caído
Du er faldet|Has caído
Sted|Lugar
Prøv igen|Reintentar
Til lejren|Al campamento
Rejs til lejren|Viajar al campamento
Sværhedsgrad|Dificultad
Fæld Kharn Smeltefyrste for at åbne Mareridt.|Derrota a Kharn, señor de la Fundición, para desbloquear Pesadilla.
Klaret på {0}. Prøv igen|Completado en {0}. Reintentar
Gå ind|Entrar
Dage i træk: {0}|Días seguidos: {0}
Tid: {0}|Tiempo: {0}
Tid: {0}, din bedste i dag|Tiempo: {0}, tu mejor de hoy
Du fik {0} og {1} guld.|Has recibido {0} y {1} de oro.
Du fik {0}|Has recibido {0}
Dage i træk: {0}. Hver tredje dag giver en unik ting mere.|Días seguidos: {0}. Cada tercer día da un objeto único más.
Belønningen er hentet i dag. I morgen er der en ny prøve.|Ya has recogido la recompensa de hoy. Mañana habrá una nueva prueba.
Dagens prøve er klaret|Prueba del día superada
Dagens prøve igen|Repetir la prueba del día
Dagens prøve {0}|Prueba del día {0}
Tre etager med to regler, som kun gælder i dag.|Tres pisos con dos reglas que solo valen hoy.
Klaret i dag. Bedste tid: {0}.|Superada hoy. Mejor tiempo: {0}.
Belønning: en sætdel eller en unik ting, en ædelsten og guld.|Recompensa: una pieza de conjunto o un objeto único, una gema y oro.
Ikke nu|Ahora no
Etage {0} af 3: find lysporten|Piso {0} de 3: encuentra la puerta de luz
Ny rejse: {0}|Nuevo viaje: {0}
Sværhedsgrad: {0}|Dificultad: {0}
Fjender slår mildere og falder hurtigere|Los enemigos pegan más flojo y caen antes
Fjender slår mildere|Los enemigos pegan más flojo
og falder hurtigere|y caen antes
Fjender er langt farligere,|Los enemigos son mucho más peligrosos,
men giver bedre bytte|pero dan mejor botín
Sådan er spillet tænkt|Así está pensado el juego
Fjender er langt farligere, men giver bedre bytte|Los enemigos son mucho más peligrosos, pero dan mejor botín
De tre porte|Las tres puertas
Gå gennem Iron, Blood eller Bone|Cruza Iron, Blood o Bone
Tre porte. Vælg selv, hvor ondt det skal gøre.|Tres puertas. Elige cuánto debe doler.
Du skifter ved vejstenen i lejren|Se cambia en la piedra de viaje del campamento
Dybets mærke {0}|Marca del Abismo {0}
+3 % skade og +2 % liv for altid|+3 % de daño y +2 % de vida para siempre
Ekko|Eco
Begynd|Empezar
Fortsæt|Continuar
Start forfra|Empezar de cero
Ny helt|Nuevo héroe
Niveau {0}|Nivel {0}
Slet helten? Tryk igen|¿Borrar al héroe? Toca otra vez
Hvil, handl, og gå ud ad porten|Descansa, comercia y sal por la puerta
Gå, hvorhen du vil|Ve adonde quieras
Find skattekammeret|Encuentra la cámara del tesoro
Fæld {0}|Derrota: {0}
{0}: find lysporten|{0}: encuentra la puerta de luz
Træk her for at gå|Arrastra aquí para andar
Gå med W A S D, eller hold musen nede|Anda con W A S D o mantén pulsado el ratón
Hold knappen nede for at slå|Mantén pulsado el botón para golpear
Hold mellemrum nede for at slå|Mantén pulsado el espacio para golpear
Din evne rammer alle omkring dig. Den koster mana, det lilla|Tu habilidad golpea a todos a tu alrededor. Cuesta maná, la barra violeta
Træk i en evneknap for selv at sigte. Evnen kommer, når du slipper|Arrastra un botón de habilidad para apuntar tú. Se lanza al soltar
Rul væk, når gulvet bliver rødt, eller en fjende løfter armen|Rueda cuando el suelo se ponga rojo o un enemigo levante el brazo
Slå med den blå knap nederst, lige før fjenden rammer. Så vakler den|Toca el botón azul de abajo justo antes de que golpee el enemigo. Se tambaleará
Din ultimative evne er fyldt op. Brug den, når der er mange|Tu habilidad definitiva está lista. Úsala cuando haya muchos
Krukker, kasser og tønder kan smadres. Nogle gange ligger der lidt i dem|Las vasijas, cajas y barriles se pueden romper. A veces hay algo dentro
Du bløder. Drik en eliksir|Estás sangrando. Bebe una poción
Pilen på gulvet viser vejen, når der er roligt|La flecha del suelo indica el camino cuando hay calma
Du er steget et niveau. Tryk på dit billede, og vælg en evne|Has subido de nivel. Toca tu retrato y elige una habilidad
En af dine evner kan nu virke på to måder. Tryk på dit billede, og vælg|Una de tus habilidades puede actuar ahora de dos formas. Toca tu retrato y elige
Løb hen til kister og lysende altre for at bruge dem|Corre hasta los cofres y altares brillantes para usarlos
Lyset fører ned til næste etage. Gå ind i det, når du er klar|La luz baja al siguiente piso. Entra cuando quieras
Her er du i sikkerhed. Tal med folk på den store knap, og tag vejstenen ned igen|Aquí no corres peligro. Habla con la gente con el botón grande y usa la piedra de viaje para volver a bajar
Råd undervejs|Consejos por el camino
Hjælp til styringen|Ayuda con los controles
Venstre tommel|Pulgar izquierdo
Højre tommel|Pulgar derecho
Tilpas knapper og joystick|Ajustar botones y joystick
Træk i en knap for at flytte den. Tryk på en for at ændre dens størrelse.|Arrastra un botón para moverlo. Tócalo para cambiar su tamaño.
Der er ikke plads til mere. Flyt en knap lidt væk først.|No cabe más. Aparta antes un botón.
Alle knapper|Todos los botones
Joystickets størrelse|Tamaño del joystick
Følsomhed|Sensibilidad
Venstrehåndet|Zurdos
Nulstil|Restablecer
Fold sammen|Plegar
Slagknappen|Botón de ataque
Første evne|Primera habilidad
Anden evne|Segunda habilidad
Tredje evne|Tercera habilidad
Den ultimative evne|Habilidad definitiva
Træk for at løbe. Et lille træk får dig til at gå|Arrastra para correr. Con un gesto corto, andas
Stor knap|Botón grande
Hold nede for at slå, eller tal med folk|Mantén pulsado para golpear, o habla con la gente
Tre små knapper|Tres botones pequeños
Dine evner. Tryk for at ramme den nærmeste, eller træk i knappen for selv at sigte|Tus habilidades. Toca para golpear al más cercano o arrastra el botón para apuntar
Knap med en ring|Botón con un anillo
Ultimativ evne. Fyldes, når du slår og dræber|Habilidad definitiva. Se llena al golpear y matar
Støvle|Bota
Rul væk. Du kan ikke rammes imens|Rueda. Mientras tanto no pueden golpearte
Skjold|Escudo
{0}. Tryk lige før et slag, så vakler fjenden|{0}. Toca justo antes de un golpe y el enemigo se tambalea
Flaske|Frasco
Drik en eliksir|Bebe una poción
Gå|Andar
Mellemrum|Espacio
Slå, eller tal med folk|Golpear o hablar con la gente
1 til 3|1 a 3
Dine evner|Tus habilidades
4 eller R|4 o R
I og T|I y T
Taske og evner|Bolsa y habilidades
Sådan spiller du|Cómo se juega
Rødt på gulvet|Rojo en el suelo
Flyt dig, før cirklen er fuld|Muévete antes de que se llene el círculo
Kors og krone|Cruz y corona
Fjender med kors hjælper de andre. Krone er en leder|Los enemigos con cruz ayudan a los demás. La corona marca a un líder
Lyssøjler|Pilares de luz
Bytte. Gul er sjælden, grøn er sæt, orange er unik|Botín. Amarillo es raro, verde es de conjunto, naranja es único
Pil på gulvet|Flecha en el suelo
Viser vejen til opgaven eller lysporten|Indica el camino a la misión o a la puerta de luz
Dybderus|Frenesí del Abismo
Slå uden pause, så slår du hårdere|Golpea sin parar y pegarás más fuerte
Tilbage|Atrás
Vis rådene igen|Volver a mostrar los consejos
Rådene kommer igen undervejs|Los consejos volverán por el camino
Åben!|¡Abierto!
Urørlig|Intocable
Perfekt!|¡Perfecto!
Pareret|Parado
Ikke klar endnu|Aún no está listo
Sjæleløse|Desalmados
Edderkopper|Arañas
Skytter|Arqueros
Udvalgt|Elegido
Igen!|¡Otra vez!
Skjold brudt|Escudo roto
Blokeret|Bloqueado
Fang den, før den slipper væk|Atrápalo antes de que escape
Skattetyven slap væk|El ladrón ha escapado
Skattetyven er fanget|El ladrón ha caído
Porten er låst|La puerta está cerrada
Kharn Smeltefyrste bærer nøglen|Kharn, señor de la Fundición, lleva la llave
Op til {0}|Subir a {0}
Låst|Cerrado
Du fandt en skjult hule|Has encontrado una cueva oculta
Vejstenen er vækket|La piedra de viaje ha despertado
Du kan rejse hertil fra andre vejsten|Puedes viajar aquí desde otras piedras
Et ritual er i gang|Hay un ritual en marcha
Stop dem, før det lykkes|Detenlos antes de que lo consigan
Ritualet er stoppet|El ritual se ha detenido
Ritualet lykkedes|El ritual se ha cumplido
Noget svarede dem|Algo les respondió
En stjerne falder|Cae una estrella
Nå den, før gløden dør|Alcánzala antes de que se apague su brillo
Faldet stjerne|Estrella caída
Stjernens kraft|Poder de la estrella
{0}, og din store evne er klar|{0}, y tu habilidad definitiva está lista
Din gemte helt er fundet|Se ha encontrado tu héroe guardado
En {0} på niveau {1} ligger gemt fra sidst.|Hay un héroe guardado de la última vez: {0}, nivel {1}.
Hent den|Cargarlo
Behold den nye|Quedarme con el nuevo
Hvilken helt vil du beholde?|¿Qué héroe quieres conservar?
Helten er spillet på to enheder. Vælg den, du vil beholde.|Este héroe se ha jugado en dos dispositivos. Elige cuál quieres conservar.
På denne enhed|En este dispositivo
På den anden enhed|En el otro dispositivo
Behold den her|Conservar este
Brug den anden|Usar el otro
Købmand|Mercader
Smed|Herrero
Henrettet|Ejecutado
{0} er faldet|Derrota de {0}
Et nyt evnepoint|Un nuevo punto de habilidad
Et nyt evnepoint og 3 egenskabspoint|Un nuevo punto de habilidad y 3 puntos de atributo
Undveg|Esquivado
Druknet ansigt giver dig livet tilbage|Rostro Ahogado te devuelve la vida
Mangler mana|Falta maná
Ingen fjender nær|No hay enemigos cerca
Vælg, hvor du vil hen|Elige adónde ir
Rejs til et andet sted|Viajar a otro lugar
Tal|Hablar
Handl|Comerciar
Smedje|Herrería
Rejs|Viajar
Ryd|Limpiar
Mindre|Menos
Mere|Más
Krukker|Vasijas
Udødelig|Inmortal
Frie evner|Habilidades gratis
{0} skade i sekundet|{0} de daño por segundo
Fæld den|Derrótalo
Ny etage|Nuevo piso
Drejer din skærm|Gira la pantalla
+1 evnepoint|+1 punto de habilidad
+{0} evnepoint|+{0} puntos de habilidad
+1 eliksir|+1 poción
+2 eliksirer|+2 pociones
-1 eliksir|-1 poción
+{0} guld|+{0} de oro
Kritisk|Crítico
Tre sorte lys|Tres velas negras
Sluk de tre sorte lys på Gravmarken|Apaga las tres velas negras en los Campos de Tumbas
Sort lys|Vela negra
Et af mine øjne. Tag det. Jeg har flere, end du har hænder.|Uno de mis ojos. Tómalo. Tengo más ojos que tú manos.
Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det.|¿Por qué no me susurras tú también? Todos los demás lo hicieron.
Nu kan jeg ikke se dig. Det gør ikke noget. Jeg kan høre dig trække vejret.|Ya no puedo verte. No importa. Te oigo respirar.
Kom op til klostret. Abbeden holder døren for dig. Det gjorde han også for mig.|Sube a la abadía. El abad te sujeta la puerta. También lo hizo por mí.
Klokken, der tav|La campana que calló
Find munken, der overlevede|Encuentra al monje que sobrevivió
Stop! Sig noget. Godt. Det er din egen stemme.|¡Alto! Di algo. Bien. Es tu propia voz.
Det er sådan, man kender dem. De taler alle sammen med den samme. Den kom op ad brønden for syv nætter siden, og den bad Abbed Morvar om knebelen fra klokken. Han gav den bort.|Así se los reconoce. Todos hablan con la misma. Subió por el pozo hace siete noches y le pidió al abad Morvar el badajo de la campana. Él se lo dio.
Jeg løber til lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|Corro al campamento. Cruza el Puente de las Cascadas. Los hermanos ahogados no descansarán hasta que alguien encienda sus velas.
Jeg bliver her i lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|Me quedo aquí en el campamento. Cruza el Puente de las Cascadas. Los hermanos ahogados no descansarán hasta que alguien encienda sus velas.
Jeg finder abbeden|Encontraré al abad
De druknedes lys|Las velas de los ahogados
Tænd de tre sjælelys|Enciende las tres velas de las almas
Sjælelys|Vela de las almas
Lad dem ligge i mørket. De synger smukkere der.|Déjalos en la oscuridad. Allí cantan mejor.
Én til, og de holder op med at synge for mig.|Una más y dejarán de cantar para mí.
Tre stemmer hvisker tak gennem vandet. Så hvisker de i munden på hinanden: "Den har ingen mund. Den har aldrig haft en mund. Lad den ikke få en."|Tres voces susurran su agradecimiento a través del agua. Luego susurran todas a la vez: «No tiene boca. Nunca tuvo boca. No dejes que consiga una».
Den lille klokke|La campanilla
Ring med den lille klokke, og hold stand|Toca la campanilla y resiste
Klokken revner på det sidste slag. Et øjeblik er der helt stille.|La campana se raja con el último toque. Por un momento todo queda en silencio.
Så svarer noget nedefra. Det ringer ikke. Det efterligner lyden, og det rammer næsten rigtigt.|Entonces algo responde desde abajo. No suena. Imita el sonido, y casi lo consigue.
Abbedens bøn|La plegaria del abad
Fæld Abbed Morvar|Derrota al abad Morvar
Nu er her stille. Det er første gang i syv nætter, at det er mig selv, der taler.|Ahora hay silencio. Por primera vez en siete noches soy yo quien habla.
Klokken holdt den ikke nede. Den ringede, så vi ikke kunne høre den bede. Knebelen er smedet af det samme, som Stemmen er lavet af. Den, der bærer den, kan den tale igennem.|La campana no la retenía abajo. Sonaba para que no la oyéramos suplicar. El badajo está forjado de lo mismo que la Voz. Puede hablar a través de quien lo lleve.
Tag den. Bær den ikke længe.|Tómalo. No lo lleves mucho tiempo.
Morvars sidste ønske|El último deseo de Morvar
Morvar ånder stadig deroppe. Han beder om fred.|Morvar aún respira allá arriba. Pide paz.
Men Stemmen har efterladt en kraft i ham, og den kunne blive din.|Pero la Voz dejó en él un poder, y podría ser tuyo.
Giv ham fred|Darle paz
Morvar lukker øjnene. Hans sidste velsignelse bliver hos dig: +25 liv for altid.|Morvar cierra los ojos. Su última bendición se queda contigo: +25 de vida para siempre.
Tag hans kraft|Tomar su poder
Kulden løber op ad din arm og bliver der: +8 % skade for altid. Et sted under dig ler nogen.|El frío sube por tu brazo y se queda ahí: +8 % de daño para siempre. En algún lugar bajo tus pies, alguien ríe.
Smedens mærke|La marca del herrero
Vis Brok knebelen i lejren|Enséñale el badajo a Brok en el campamento
Lad mig se den knebel. Læg den på bordet. Ikke tæt på mig.|Déjame ver ese badajo. Ponlo en la mesa. No tan cerca de mí.
Se mærket her under kanten. Det er min brors. Kharn gik ned i smedjen under verden for tyve år siden, og jeg har fortalt alle, at han var død.|¿Ves la marca aquí, bajo el borde? Es de mi hermano. Kharn bajó a la forja bajo el mundo hace veinte años, y yo le dije a todos que había muerto.
Den gamle knebel knækkede. Min bror smedede en ny.|El viejo badajo se rompió. Mi hermano forjó uno nuevo.
Hvis han kan smede en knebel, kan han også smede en mund. Gå gennem Den døde skov og videre til Slaggemarken. Men skoven hvisker, og folk går i ring derude.|Si puede forjar un badajo, también puede forjar una boca. Cruza el Bosque Muerto y sigue hasta los Campos de Escoria. Pero el bosque susurra, y la gente anda en círculos por allí.
Jeg finder ham|Lo encontraré
Hviskestenene|Las piedras susurrantes
Knus de tre hviskesten i Den døde skov|Rompe las tres piedras susurrantes del Bosque Muerto
Hviskesten|Piedra susurrante
Du går i ring. Du har været her før. Du har altid været her.|Andas en círculos. Ya has estado aquí. Siempre has estado aquí.
Din mor kalder på dig. Hører du det ikke? Det er mig, der gør det.|Tu madre te llama. ¿No la oyes? Soy yo quien lo hace.
Der blev helt stille i skoven. Jeg kunne høre min egen buestreng for første gang i en uge.|El bosque quedó en silencio. Por primera vez en una semana pude oír la cuerda de mi arco.
Vejen mod Slaggemarken er åben. Pas på. Den, der taler højest derude, er ikke en smed.|El camino a los Campos de Escoria está abierto. Ten cuidado. El que más alto habla por allí no es un herrero.
Fæld Herolden på Slaggemarken|Derrota al Heraldo en los Campos de Escoria
Det var min bedste mund. Han kunne så mange sange.|Era mi mejor boca. Sabía tantas canciones.
Kharn er næsten færdig med den nye. Kom ned og se den. Den har din størrelse.|Kharn casi ha terminado la nueva. Baja a verla. Es de tu talla.
Brødrenes esse|La fragua de los hermanos
Find Kharns tre ambolte|Encuentra los tres yunques de Kharn
Kharns ambolt|Yunque de Kharn
Han hamrede her, til hans hænder glemte, hvad de var.|Aquí martilló hasta que sus manos olvidaron lo que eran.
Han spurgte aldrig, hvem den var til. Ingen spørger nogensinde.|Nunca preguntó para quién era. Nadie lo pregunta nunca.
På den sidste ambolt har Kharn ridset en linje:|En el último yunque, Kharn grabó una línea:
"Den lovede mig, at jeg måtte holde op, når munden passer. Den passer aldrig."|«Me prometió que podría parar cuando la boca encajara. Nunca encaja».
Bryd de tre lænker om porten|Rompe las tres cadenas de la puerta
Lænke|Cadena
Lænkerne er ikke for at holde dig ude.|Las cadenas no están para impedirte entrar.
Han satte dem selv på. For at blive.|Se las puso él mismo. Para quedarse.
Den tredje lænke falder. Langt under dig ler nogen, og midt i latteren er der en, der græder.|Cae la tercera cadena. Muy por debajo de ti alguien ríe, y en medio de la risa alguien llora.
Vejen til Smeltetronen er åben.|El camino al Trono Fundido está abierto.
Smeltefyrsten|El Señor de la Fundición
Fæld Kharn Smeltefyrste|Derrota a Kharn, señor de la Fundición
Du lugter af Broks esse. Lever han?|Hueles a la fragua de Brok. ¿Está vivo?
Jeg smedede den en mund. Den kunne ikke bruge jern. Den vil have én, der er gået hele vejen derned af sig selv. Én, der bærer knebelen.|Le forjé una boca. El hierro no le servía. Quiere a alguien que haya bajado hasta aquí por voluntad propia. Alguien que lleve el badajo.
Det er dig, den har kaldt på. Siden den første nat. Gå ned, og sig nej til den. Det har ingen prøvet.|Es a ti a quien llama. Desde la primera noche. Baja y dile que no. Nadie lo ha intentado.
Broks bror|El hermano de Brok
Du har set Kharn. Det kan jeg se på dig.|Has visto a Kharn. Se te nota.
Er der noget, jeg skal vide?|¿Hay algo que deba saber?
Sig, at han spurgte efter ham|Decirle que preguntó por él
Brok hører det uden at sige noget. Så smiler han for første gang. Fra nu af tager han kun halv pris for sit arbejde.|Brok escucha sin decir nada. Luego sonríe por primera vez. A partir de ahora solo cobra la mitad por su trabajo.
Behold det for dig selv|Guardártelo
Kharns glød slukkes i din hånd. Du beholder varmen: +10 % kritisk skade og +5 % angrebsfart for altid.|La brasa de Kharn se apaga en tu mano. Conservas el calor: +10 % de daño crítico y +5 % de velocidad de ataque para siempre.
Få Stemmen til at tie|Haz callar a la Voz
Tag dem tilbage. Kræfterne fra sandet. De blev aldrig mine.|Recupérala. La fuerza de la arena. Nunca fue mía.
I tusind år har I ringet, så I slap for at høre mig bede. Jeg bad om at måtte sove.|Durante mil años tocaron la campana para no oírme suplicar. Suplicaba que me dejaran dormir.
Nu holder du knebelen. Ring, og jeg sover, så længe nogen husker at ringe. Knus den, og jeg er væk. Så er her ingen, der svarer jer mere.|Ahora tú tienes el badajo. Toca, y dormiré mientras alguien se acuerde de tocar. Rómpelo, y desapareceré. Entonces ya nadie les responderá aquí.
Klokken venter|La campana espera
Knebelen er din nu, og klokken hænger deroppe.|El badajo es tuyo ahora, y la campana cuelga allá arriba.
Ring, og Stemmen sover, så længe nogen husker det. Knus knebelen, og den er væk for altid. Så er vi alene hernede.|Toca, y la Voz dormirá mientras alguien se acuerde. Rompe el badajo, y desaparecerá para siempre. Entonces estaremos solos aquí abajo.
Ring med klokken|Tocar la campana
Klokken lyder over Askeporten for første gang i ugevis. Børnene græder ikke længere om natten. Nogen skal ringe igen i morgen, og alle ved, at det bliver dig.|La campana suena sobre Puerta Ceniza por primera vez en semanas. Los niños ya no lloran de noche. Alguien tendrá que tocar mañana otra vez, y todos saben que serás tú.
Klokkens fred: +20 % erfaring og guld for altid.|Paz de la campana: +20 % de experiencia y oro para siempre.
Knus knebelen|Romper el badajo
Der kommer ingen lyd. Så ånder hele dybet ud på én gang, og stjernerne over Askeporten ser nærmere ud. Ingen ved, hvad der kommer nu. For første gang er det ikke bestemt på forhånd.|No se oye nada. Luego todo el Abismo exhala a la vez, y las estrellas sobre Puerta Ceniza parecen más cercanas. Nadie sabe qué vendrá ahora. Por primera vez no está decidido de antemano.
Dybets kræfter: +30 % chance for sjældne fund for altid.|Poderes del Abismo: +30 % de probabilidad de hallazgos raros para siempre.
Det tavse sand|La arena muda
Kom gennem muren|Atraviesa la muralla
Find den gamle port|Encuentra la vieja puerta
Hvor du vågnede|Donde despertaste
De faldnes lejr|Campamento de los caídos
Den gamle port|La vieja puerta
Gå selv ud ad porten. Vejsten og steder, du finder, kommer frem her.|Sal por la puerta a pie. Las piedras de viaje y los lugares que encuentres aparecerán aquí.
De døde holder på dig|Los muertos te retienen
Fyrre brødre. Jeg lærte dem at kende på deres fodtrin. Nu kender jeg dine.|Cuarenta hermanos. Aprendí a conocerlos por sus pasos. Ahora conozco los tuyos.
Her går alle, der ledte efter hinanden. De er meget tæt på.|Por aquí andan todos los que se buscaban. Están muy cerca.
Mærk varmen. Sådan føles det, når nogen er lavet til noget.|Siente el calor. Así es estar hecho para algo.
Bank, bank. Han hamrer stadig. Han tror, det er hans egen idé.|Toc, toc. Sigue martillando. Cree que es idea suya.
Der er du. Jeg har holdt en plads.|Aquí estás. Te he guardado un sitio.
Herfra er der ingen bund. Jeg har selv ledt.|De aquí en adelante no hay fondo. Yo misma lo he buscado.
Shh. Hun ruger.|Chis. Está incubando.
Han var konge. Jeg lod ham beholde kronen.|Era rey. Le dejé quedarse con la corona.
Se dig godt for. En af jer går ud igen.|Mira bien. Uno de los dos volverá a salir.
Du finder alt det, de gemte. Selv det, de gemte for mig.|Encuentras todo lo que escondieron. Incluso lo que me escondieron a mí.
Au. Nej, det gør ikke ondt. Jeg ville bare se, om du stoppede.|Ay. No, no duele. Solo quería ver si parabas.
Tresindstyve. Du tæller ikke. Det gør jeg.|Sesenta. Tú no los cuentas. Yo sí.
De bliver ikke færre, når du slår dem ihjel. Kun mere stille.|No son menos cuando los matas. Solo más callados.
Du er blevet god til det her. Hvem tror du, du øver dig for?|Se te da cada vez mejor. ¿Para quién crees que practicas?
Læg dig ned. Jeg skal nok sige det til dem deroppe.|Acuéstate. Ya se lo diré a los de arriba.
Sådan. Det var ikke så svært.|Ya está. No fue tan difícil.
Du kommer igen. Det gør du altid. Derfor valgte jeg dig.|Volverás. Siempre vuelves. Por eso te elegí.
Hils Edda. Hun svarede mig engang.|Saluda a Edda. Una vez me respondió.
Dit hjerte larmer. Jeg kunne få det til at tie.|Tu corazón hace ruido. Podría hacerlo callar.
Du slog en konge ihjel for at komme forbi. Det gjorde jeg også.|Mataste a un rey para pasar. Yo también.
De døde på Gravmarken taler alle med den samme stemme. Ingen ved, hvis den er.|Los muertos de los Campos de Tumbas hablan todos con la misma voz. Nadie sabe de quién es.
Den kom op ad klostrets brønd for syv nætter siden og bad abbeden om klokkens knebel.|Hace siete noches subió por el pozo de la abadía y le pidió al abad el badajo de la campana.
Den har ingen mund. Den, der bærer knebelen, kan den tale igennem. Nu bærer du den.|No tiene boca. Puede hablar a través de quien lleve el badajo. Ahora lo llevas tú.
Den har kaldt på dig fra den første nat. Den venter på Klokkens bund.|Te llama desde la primera noche. Espera en el Fondo de la Campana.
Stemmen er tavs. Klokken venter på din beslutning.|La Voz calla. La campana espera tu decisión.
Klokken i Askeklostret har ringet hver nat i tusind år. For syv nætter siden holdt den op.|La campana de la Abadía de Ceniza sonó cada noche durante mil años. Hace siete noches se detuvo.
Nu går de døde, og de taler alle med den samme stemme.|Ahora los muertos caminan, y todos hablan con la misma voz.
Rejs jer, brødre. Den her vil lukke jeres øjne igen.|Levántense, hermanos. Quieren volver a cerrarles los ojos.
Hør den. Den har aldrig tiet. Den har kun ventet på dig.|Escúchala. Nunca calló. Solo te esperaba.
Du hørte klokken og kom alligevel. Stemmen sagde, at du ville.|Oíste la campana y viniste igualmente. La Voz dijo que lo harías.
Gulvet er mit. Stå, hvor du kan.|El suelo es mío. Quédate donde puedas.
Kæderne brast for hans skyld! For hans skyld!|¡Las cadenas se rompieron por ella! ¡Por ella!
Endnu et stykke jern til hans klokke.|Otro pedazo de hierro para su campana.
Hvem af os er dig?|¿Cuál de nosotros eres tú?
Bliv stille. Bliv her. Bliv min.|Calla. Quédate. Sé parte de mí.
Endelig. Jeg har kaldt på dig, siden du fik dit navn.|Por fin. Te llamo desde que recibiste tu nombre.
Den hvæser, og gulvet svarer.|Sisea, y el suelo responde.
Jeg var konge, da jeres sten var sand.|Yo era rey cuando sus piedras eran arena.
Hvem løfter låget på min kiste?|¿Quién levanta la tapa de mi ataúd?
Jeg kender dit næste skridt.|Conozco tu próximo paso.
Jeg er den, du var, før du gik herned.|Soy quien eras antes de bajar aquí.
Edda|Edda
Tove|Tove
Ylva|Ylva
Brok|Brok
Broder Aske|Hermano Aske
Kharn|Kharn
Morvar|Morvar
Kætteren Ulv|Ulv el Hereje
Den blinde klokker|La campanera ciega
Jæger|Cazadora
Den sidste munk|El último monje
Tal med ham|Habla con él
Han giver op|Se rinde
Forbandet kiste|Cofre maldito
Bind op|Desatar
Giv ham en eliksir|Darle una poción
Fanget kone|Mujer cautiva
Fangen|La cautiva
Såret soldat|Soldado herido
Fange|Cautivo
Ylvas kasse|La caja de Ylva
Jeg tabte en kasse i De knuste haller, da klokken tav. Den er tung, og den klirrer. Kig ikke i den.|Perdí una caja en las Salas Derruidas cuando la campana calló. Pesa y tintinea. No mires dentro.
Du kiggede. Det er helt i orden. Jeg havde også kigget.|Has mirado. No pasa nada. Yo también habría mirado.
Glødesilke|Seda de brasa
Glødeedderkopper spinder silke, der ikke kan brænde. Skaf mig otte tråde, og lad være med at spørge, hvem der køber dem.|Las arañas de brasa tejen una seda que no arde. Tráeme ocho hilos y no preguntes quién los compra.
Skaf glødesilke fra glødeedderkopper|Consigue seda de brasa de las arañas de brasa
Smukt. Kunden er mig. Jeg sover tæt på bålet.|Preciosa. La clienta soy yo. Duermo cerca de la hoguera.
Det, de gemte|Lo que escondieron
Munkene gemte alt i kister, også deres synder. Åbn fem af dem, og fortæl mig, hvad der var i.|Los monjes lo escondían todo en cofres, también sus pecados. Abre cinco y cuéntame qué había dentro.
Åbn kister|Abre cofres
Guld og knogler. Det siger nok om et kloster.|Oro y huesos. Eso dice bastante de una abadía.
Vand, der husker|Agua que recuerda
Vandet under Vandfaldsbroen har smag af gamle ord. Fyld mine to krukker. Drik ikke af dem.|El agua bajo el Puente de las Cascadas sabe a palabras antiguas. Llena mis dos vasijas. No bebas de ellas.
Ylvas krukke|Vasija de Ylva
Fyld Ylvas krukker|Llena las vasijas de Ylva
Tak. En slurk af det her, og man husker sin mors stemme.|Gracias. Un sorbo de esto y uno recuerda la voz de su madre.
Kun det bedste|Solo lo mejor
Mine kunder vil have ting med navne. Find tre sjældne eller bedre, så lærer jeg dig at kende dem på lyden.|Mis clientes quieren cosas con nombre. Encuentra tres raras o mejores y te enseñaré a reconocerlas por el sonido.
Saml sjældne ting op|Recoge objetos raros
Hør, sådan ringer en god ring. Tag den her. Den ringer ikke for mig længere.|Escucha, así suena un buen anillo. Toma este. Para mí ya no suena.
Perlen i slaggen|La perla en la escoria
I Essen ligger en ædelsten, som smeden Kharn aldrig fik brugt. Golemerne passer på den. Hent den.|En la Fragua hay una gema que el herrero Kharn nunca llegó a usar. Los gólems la guardan. Tráela.
Kharns perle|Perla de Kharn
Giv den til Ylva|Dársela a Ylva
Hun holder den op mod ilden og siger ikke noget længe. Så betaler hun det dobbelte.|La sostiene contra el fuego y calla un buen rato. Luego paga el doble.
Behold den|Quedártela
Ylva ser på din taske og smiler. "Det havde jeg også gjort."|Ylva mira tu bolsa y sonríe. «Yo habría hecho lo mismo».
Godt jern|Buen hierro
Sjæleløse går rundt med gode klinger og dårlige hænder. Bring mig seks sværdstumper, så gør jeg dit våben bedre.|Los desalmados andan con buenas hojas y malas manos. Tráeme seis espadas rotas y mejoraré tu arma.
sværdstump|espada rota
Tag sværdstumper fra sjæleløse|Quítales espadas rotas a los desalmados
Det her var engang min fars arbejde. Nu er det dit.|Esto fue una vez obra de mi padre. Ahora es tuyo.
Min anden hammer|Mi otro martillo
Jeg kastede min bedste hammer efter et genfærd i Klagegangen. Den gik lige igennem. Hent den.|Le tiré mi mejor martillo a un espectro en la Galería de los Lamentos. Lo atravesó. Tráemelo.
Broks hammer|Martillo de Brok
Der er du, gamle ven. Nej, ikke dig. Hammeren.|Ahí estás, viejo amigo. No, tú no. El martillo.
Prøvestenen|La piedra de toque
Alle vil have ny rustning. Ingen vil passe på den gamle. Forstærk én ting hos mig, så taler vi samme sprog.|Todos quieren armadura nueva. Nadie quiere cuidar la vieja. Refuerza un objeto conmigo y hablaremos el mismo idioma.
Forstærk en ting hos Brok|Refuerza un objeto con Brok
Kan du høre forskellen? Det kan den, du slår, også.|¿Oyes la diferencia? Aquel a quien golpees también.
Hjerter af slagge|Corazones de escoria
Slaggegolemer har en kerne, der aldrig bliver kold. Fire af dem kan holde min esse i gang hele vinteren.|Los gólems fundidos tienen un núcleo que nunca se enfría. Con cuatro mantengo la fragua todo el invierno.
Tag hjerter fra slaggegolemer|Consigue corazones de gólems fundidos
Varm som den dag, de blev lavet. Stakkels dyr.|Calientes como el día que los hicieron. Pobres bestias.
Ambolten synger|El yunque canta
I Essen står en ambolt, der selv kalder på jernet. Slå på den, og hold stand, til den er færdig med at synge.|En la Fragua hay un yunque que llama él solo al hierro. Golpéalo y resiste hasta que termine de cantar.
Syngende ambolt|Yunque cantor
Den sang for dig. Den har ikke sunget for nogen siden Kharn.|Cantó para ti. No cantaba para nadie desde Kharn.
Brevet|La carta
Kharn skrev altid breve, han ikke sendte. Hvis der ligger et i Lænkeværket, vil jeg have det. Læs det ikke højt.|Kharn siempre escribía cartas que no enviaba. Si hay una en el Taller de Cadenas, la quiero. No la leas en voz alta.
Et brev|Una carta
"Kære Brok. Du sagde, jeg ville brænde mig." Det er alt, der står.|«Querido Brok. Dijiste que me quemaría». No dice nada más.
Lys til de døde|Velas para los muertos
Jeg er blind, men jeg kan mærke, når et lys mangler. Der mangler fire i Klagegangen.|Soy ciega, pero noto cuando falta una vela. Faltan cuatro en la Galería de los Lamentos.
Dødslys|Vela de los muertos
Tænd dødslysene|Enciende las velas de los muertos
Nu kan de se vejen. Det er mere, end jeg kan.|Ahora pueden ver el camino. Es más de lo que puedo yo.
Søster Alvild|Hermana Alvild
Min søster gik ind i Klagegangen for at trøste genfærdene. Nu er hun et af dem. Hjælp hende ud.|Mi hermana entró en la Galería de los Lamentos a consolar a los espectros. Ahora es uno de ellos. Ayúdala a salir.
Hun sang, da du slog. Det var godt gjort. Tag hendes smykke.|Cantaba cuando golpeaste. Bien hecho. Toma su joya.
Hundrede slag|Cien golpes
Klokken slog hundrede slag ved midnat. Kan du? Uden at tabe rytmen?|La campana daba cien toques a medianoche. ¿Puedes tú? ¿Sin perder el ritmo?
Nå en Dybderus på x100|Alcanza un Frenesí del Abismo de x100
Jeg talte med. Hundrede. Måske et mere.|Los conté. Cien. Quizá uno más.
Under alting|Debajo de todo
Dybet har ingen bund. Det siger de. Gå fem etager ned, og fortæl mig, om de lyver.|El Abismo no tiene fondo. Eso dicen. Baja cinco pisos y dime si mienten.
Nå etage 5 i Det endeløse dyb|Llega al piso 5 del Abismo sin Fin
Ingen bund. Hm. Så faldt min tro i det mindste ikke på noget hårdt.|Sin fondo. Mm. Al menos mi fe no cayó sobre nada duro.
Den tørstige bøn|La plegaria sedienta
Munkene fastede, før de gik i kamp. Gå gennem en hel etage uden at drikke en eliksir.|Los monjes ayunaban antes de luchar. Recorre un piso entero sin beber ninguna poción.
Klar en etage uden eliksir|Completa un piso sin pociones
Så er du stærkere end abbeden. Han havde altid en flaske i ærmet.|Entonces tienes más fuerza que el abad. Él siempre llevaba una botella en la manga.
Rosenkranse|Rosarios
Kultisterne var mine brødre for en uge siden. Bring mig deres rosenkranse. Seks er nok. Jeg kan navnene.|Los cultistas eran mis hermanos hace una semana. Tráeme sus rosarios. Con seis basta. Me sé los nombres.
Tag rosenkranse fra kultister|Quítales rosarios a los cultistas
Anders. Mathis. Den lille Povl. Tak.|Anders. Mathis. El pequeño Povl. Gracias.
Den sidste salme|El último himno
Salmebogen blev revet i tre på Vandfaldsbroen. Uden den husker jeg kun omkvædet.|El himnario se rompió en tres en el Puente de las Cascadas. Sin él solo recuerdo el estribillo.
Side af salmen|Página del himno
Find siderne fra salmebogen|Encuentra las páginas del himnario
Åh. Det er ikke en salme. Det er en advarsel.|Oh. No es un himno. Es una advertencia.
Kætteren|El hereje
Broder Ulv sagde, at klokken var ond. Vi smed ham ud. Nu går han rundt i Vandfaldsbroens skygger. Stands ham, hvis du må.|El hermano Ulv decía que la campana era malvada. Lo echamos. Ahora vaga por las sombras del Puente de las Cascadas. Detenlo si es preciso.
Bær dem hjem|Llévalos a casa
Der ligger fem brødre i Klagegangen, som ingen har begravet. Læg en hånd på dem, så er de ikke glemt.|En la Galería de los Lamentos yacen cinco hermanos que nadie ha enterrado. Pon una mano sobre ellos y no caerán en el olvido.
En glemt broder|Un hermano olvidado
Læg en hånd på de glemte brødre|Pon una mano sobre los hermanos olvidados
Fem mere. Snart er jeg den eneste, der mangler.|Cinco más. Pronto solo faltaré yo.
Første jagt|Primera cacería
Du ligner en, der kan holde på en klinge. Fæld tredive af dem, så lærer jeg dit navn.|Tienes pinta de saber sujetar una hoja. Abate a treinta y me aprenderé tu nombre.
Fæld fjender|Abate enemigos
Tredive. Jeg hedder Tove.|Treinta. Me llamo Tove.
Gravvogteren Grum|Grum, el guardián
Der går en gravvogter på Vandfaldsbroen med et navn. Dem med navne er værst. Han hedder Grum.|Por el Puente de las Cascadas anda un guardián de tumbas con nombre. Los que tienen nombre son los peores. Se llama Grum.
Så blev broen lidt bredere.|Ahora el puente es un poco más ancho.
Krumme buer|Arcos torcidos
Gravskytter bruger sener af gud ved hvad. De holder bedre end mine. Fem af dem.|Los arqueros de tumbas usan cuerdas de sabe Dios qué. Aguantan más que las mías. Tráeme cinco.
Tag buesener fra gravskytter|Quítales cuerdas a los arqueros de tumbas
De lugter. De virker.|Apestan. Funcionan.
Nogle af dem lyser. Dybet har valgt dem. Fæld otte af de lysende.|Algunos brillan. El Abismo los ha elegido. Abate a ocho de los que brillan.
Fæld lysende fjender|Abate enemigos brillantes
Otte. Dybet må finde nogle nye.|Ocho. El Abismo tendrá que buscarse otros.
Moder Glød|Madre Brasa
Hver edderkop har en mor. Hun bor på Slaggebroerne, og hun er større end mit telt.|Toda araña tiene una madre. Vive en los Puentes de Escoria y es más grande que mi tienda.
Større end teltet, ikke? Ingen tror mig nogensinde.|Más grande que la tienda, ¿verdad? Nunca me cree nadie.
Den, der ikke brænder|El que no arde
I Lænkeværket går en golem, som selv lavaen er bange for. Kald ham Slukkeren.|Por el Taller de Cadenas anda un gólem al que teme hasta la lava. Llámalo el Apagador.
Slukkeren|El Apagador
Den er kold nu. Altså helt kold.|Ya está frío. Frío del todo, quiero decir.
Dybets jæger|Cazador del Abismo
Gå ned i Det endeløse dyb, og fæld femten af de lysende dernede. Så har jeg ikke mere at lære dig.|Baja al Abismo sin Fin y abate allí a quince de los que brillan. Entonces no me quedará nada que enseñarte.
Fæld lysende fjender i Dybet|Abate enemigos brillantes en el Abismo
Tag den her. Den var min, dengang jeg var den bedste.|Toma esto. Era mío cuando yo era la mejor.
Uden en skramme|Sin un rasguño
En rigtig jæger bliver ikke ramt. Fæld tyve uden at tage skade.|A un cazador de verdad no lo alcanzan. Abate a veinte sin recibir daño.
Fæld fjender i træk uden at blive ramt|Abate enemigos seguidos sin que te golpeen
Tyve. Og ikke en plet på dig. Det er næsten uhøfligt.|Veinte. Y ni una mancha. Es casi de mala educación.
Fuld opsætning|Equipo completo
En kæde er kun så god som det led, du glemte. Hav noget på alle otte pladser, og kom tilbage.|Una cadena vale lo que el eslabón que olvidaste. Lleva algo en los ocho espacios y vuelve.
Hav udstyr på alle pladser|Lleva equipo en todos los espacios
Nu ligner du en, der har tænkt sig at komme hjem igen.|Ahora sí parece que piensas volver a casa.
Alterets pris|El precio del altar
De gamle altre giver kraft, men ingen har skrevet ned, hvad de tager. Rør ved fire, og sig, hvordan du har det.|Los viejos altares dan poder, pero nadie ha apuntado lo que quitan. Toca cuatro y dime cómo te encuentras.
Rør ved altre|Toca altares
Du ser ud, som du plejer. Det skriver jeg ned.|Te veo como siempre. Lo apunto.
et evnepoint|un punto de habilidad
dit våben er forstærket|tu arma está reforzada
Historien er slut, men dybet er ikke.|La historia ha terminado, pero el Abismo no.
Nok! Jeg sagde det til dem. Klokken var forkert. De smed mig i vandet for det.|¡Basta! Se lo dije. La campana estaba mal. Me tiraron al agua por eso.
Morvar ved det nu. Lad mig gå, så hjælper jeg dig, når du står foran ham.|Morvar ya lo sabe. Déjame ir y te ayudaré cuando estés frente a él.
Morvar fik det at vide til sidst. Lad mig gå. Der er ikke flere at advare.|Morvar se enteró al final. Déjame ir. Ya no queda nadie a quien advertir.
Lad ham gå|Dejarlo ir
Ulv var altid den eneste, der stillede spørgsmål. Måske skulle vi have svaret.|Ulv siempre fue el único que hacía preguntas. Quizá debimos responder.
Afslut det|Acabar con esto
Bliv ved lyden, til den er færdig|Quédate junto al sonido hasta que termine
Ulv kommer dig til hjælp|Ulv acude en tu ayuda
"Jeg skylder dig en."|«Te debo una».
Du gik for langt væk. Prøv igen, når du vil|Te alejaste demasiado. Inténtalo de nuevo cuando quieras
Forbandelsen er brudt|La maldición se ha roto
Kisten var forbandet|El cofre estaba maldito
Overlev, så er den din|Sobrevive y será tuyo
Ikke endnu! De er her stadig!|¡Todavía no! ¡Siguen aquí!
De ville give mig til dybet. Jeg har kun det her at give dig.|Iban a entregarme al Abismo. Solo tengo esto para darte.
Jeg hørte klokken svare nede fra. Sig til Edda, at hun har ret.|Oí la campana responder desde abajo. Dile a Edda que tiene razón.
Tak. Jeg finder selv vejen op.|Gracias. Encontraré sola el camino de subida.
Den tog min arm og min kammerat. Har du en eliksir? Jeg kan ikke betale. Ikke i dag.|Me quitó el brazo y a mi compañero. ¿Tienes una poción? No puedo pagar. Hoy no.
Det glemmer jeg ikke. Måske ses vi igen.|No lo olvidaré. Quizá volvamos a vernos.
Folk tror, jeg savner at se. Jeg savner at høre klokken.|La gente cree que echo de menos ver. Echo de menos oír la campana.
Når du går ned, så tæl trinene. Når du går op, så lad være.|Cuando bajes, cuenta los escalones. Cuando subas, no.
Dybet er ikke ondt. Det er sultent. Det er noget andet.|El Abismo no es malvado. Tiene hambre. Es distinto.
Der er stille i nat. Det plejede at være et godt tegn.|Esta noche hay silencio. Antes era buena señal.
Jeg jager ikke for sjov. Jeg jager, fordi jeg er god til det.|No cazo por diversión. Cazo porque se me da bien.
Rul altid mod siden. Aldrig bagud. Bagud er der altid en til.|Rueda siempre hacia un lado. Nunca hacia atrás. Detrás siempre hay otro.
Rødt på gulvet betyder flyt dig. Det er hele undervisningen.|Rojo en el suelo significa muévete. Esa es toda la lección.
Jeg ringer stadig med hånden i søvne.|Mi mano sigue tocando la campana en sueños.
Vi var fyrre brødre. Nu er jeg en god samling.|Éramos cuarenta hermanos. Ahora yo solo hago la reunión.
Morvar lærte mig at læse. Det gør det sværere.|Morvar me enseñó a leer. Eso lo hace más difícil.
Priserne er høje, fordi kunderne dør. Det er ikke personligt.|Los precios son altos porque los clientes se mueren. No es nada personal.
Slå hårdt, og passer du på klingen, passer den på dig.|Golpea fuerte, y si cuidas la hoja, ella te cuidará.
Du fandt den. Må jeg få den?|La encontraste. ¿Me la das?
dit eget valg|tu propia elección
Tag opgaven|Aceptar la misión
Ny opgave|Nueva misión
En soldat med én arm var her. Han sagde ikke dit navn, men han efterlod den her til dig.|Vino un soldado con un solo brazo. No dijo tu nombre, pero dejó esto para ti.
Ja?|¿Sí?
Køb og sælg|Comprar y vender
Brug essen|Usar la fragua
Farvel|Adiós
ædelsten|gema
en ædelsten|una gema
et bedre våben|un arma mejor
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp.|Ahora no tienes misiones. La gente del campamento con un signo de exclamación necesita ayuda.
Lysporten til lejren|Puerta de luz al campamento
Ned til næste etage|Bajar al siguiente piso
Du er på benene igen|Vuelves a estar en pie
Spillet kunne ikke starte 3D-grafikken på denne enhed.|El juego no pudo iniciar los gráficos 3D en este dispositivo.
Dansk|Dansk
English|English
Etage|Piso
Niveau|Nivel
Lejren, {0}|El campamento, {0}
{0} ({1} af {2})|{0} ({1} de {2})
Find {0} steder: {1}|Encuentra {0} lugares: {1}
Find {0}|Encuentra {0}
Skaf {0} fra {1}|Consigue {0} de {1}
Rør ved {0}, og hold stand|Toca y resiste: {0}
Klaret: {0}|Completado: {0}
Belønning: {0}|Recompensa: {0}
Belønning: {0}.|Recompensa: {0}.
Sted: {0}. Belønning: {1}.|Lugar: {0}. Recompensa: {1}.
{0} er varm og tungere, end den ser ud. {1} venter på den i lejren.|{0}: está caliente y pesa más de lo que parece. {1} lo espera en el campamento.
{0} er fundet|Hallazgo: {0}
{0}: {1} af {2}|{0}: {1} de {2}
{0}: {1}|{0}: {1}
{0}: {1}.|{0}: {1}.
{0} eliksirer|{0} pociones
Du har reddet {0} fange|Has rescatado a {0} cautivo
Du har reddet {0} fanger|Has rescatado a {0} cautivos
{0} af {1} kapitler|{0} de {1} capítulos
Akt {0}, kapitel {1}, {2}|Acto {0}, capítulo {1}, {2}
Du klarede|Lo que hiciste
Dit valg|Tu elección
Hjulpet|Ayudados
Dem, du har hjulpet|A quienes has ayudado
{0} mangler endnu|Aún faltan {0}
Når du har klaret en sideopgave, står den, du hjalp, her.|Cuando completes una misión secundaria, aquí aparecerá a quién ayudaste.
Historien|La historia
Sideopgaver|Misiones secundarias
Tal med {0} i lejren|Habla con {0} en el campamento
Tal med {0}|Habla con {0}
{0} af {1} klaret|{0} de {1} completadas
{0} af {1} klaret. {2} venter i lejren|{0} de {1} completadas. {2} esperan en el campamento
Hold stand i {0}|Resiste: {0}
Gå ud ad porten, eller tag vejstenen. Målet er {0}|Sal por la puerta o usa la piedra de viaje. Tu meta: {0}
Følg vejen mod {0}|Sigue el camino hacia {0}
Gå ind i {0}|Entra en {0}
Find lysporten til {0}|Encuentra la puerta de luz hacia {0}
Det skal ske på {0}|Tiene que ser en {0}
Ældgammel {0}|{0} ancestral
Gå ned til {0}|Baja hasta {0}
Prøve {0}|Prueba {0}
Hold stand i {0} sekunder|Resiste durante {0} segundos
Tal med {0} her i lejren|Habla con {0} aquí, en el campamento
{0} sekunder|{0} segundos
{0} % af din skade.|{0} % de tu daño.
{0} % af din skade flere gange i sekundet.|{0} % de tu daño varias veces por segundo.
eliksirer|pociones
erfaring|de experiencia
Det endeløse dyb {0}|El Abismo sin Fin {0}
Dybet tog {0} guld. Dit udstyr og dit niveau beholder du.|El Abismo se llevó {0} de oro. Conservas tu equipo y tu nivel.
Længste rus|Frenesí más largo
Tilbage til lejren|Volver al campamento
KRIT!|¡CRÍT!
KRIT|CRÍT
Brydende bølge|Ola rompiente
Stødet fortsætter som en bølge gennem jorden og lammer alt på en lang linje.|El golpe sigue como una ola por el suelo y aturde a todos en una larga línea.
Kastet skjold|Escudo lanzado
Skjoldet flyver ud, springer mellem op til fem fjender og kommer tilbage til dig.|El escudo sale volando, rebota entre hasta cinco enemigos y vuelve a ti.
Flammespor|Rastro de llamas
Du efterlader et spor af ild, som fjenderne må gå igennem.|Dejas un rastro de fuego que los enemigos tienen que cruzar.
Tre stormløb|Tres embestidas
Du kan storme tre gange lige efter hinanden. De to sidste er gratis.|Puedes embestir tres veces seguidas. Las dos últimas son gratis.
Efterskælv|Réplicas
Jorden ryster tre gange mere på det samme sted.|El suelo tiembla tres veces más en el mismo sitio.
Revnen|La grieta
Slaget åbner en lang, brændende revne foran dig.|El golpe abre una larga grieta ardiente frente a ti.
Viet jord|Tierra consagrada
Ilden bliver på stedet, fylder mere og heler dig, så længe du står i den. Den er længere om at blive klar igen.|El fuego se queda en el sitio, ocupa más y te cura mientras estés dentro. Tarda más en volver a estar listo.
Tre sole|Tres soles
Tre kugler af ild kredser om dig og brænder alt, de rører.|Tres bolas de fuego giran a tu alrededor y queman todo lo que tocan.
Skrækråb|Grito de terror
Fjenderne omkring dig stivner i to sekunder, og du heles for hver af dem.|Los enemigos que te rodean se paralizan dos segundos, y cada uno te cura.
De gamle riddere|Los viejos caballeros
To riddere af lys rejser sig og kæmper ved din side, så længe råbet varer.|Dos caballeros de luz se alzan y luchan a tu lado mientras dure el grito.
Dommens søjle|Pilar del Juicio
Én kæmpe søjle, der bliver ved med at brænde i fire sekunder.|Un solo pilar gigante que arde durante cuatro segundos.
Lyskors|Cruz de luz
Søjlerne marcherer ud fra dig i fire retninger.|Los pilares avanzan desde ti en cuatro direcciones.
Splintret kugle|Bola astillada
Kuglen springer i fem mindre kugler, når den rammer.|Al impactar, la bola estalla en cinco más pequeñas.
Den lille sol|El pequeño sol
En stor, langsom sol ruller fremad og brænder alt omkring sig.|Un sol grande y lento rueda hacia delante y quema todo a su alrededor.
Tre sten|Tres piedras
Tre mindre meteorer falder efter hinanden.|Tres meteoritos más pequeños caen uno tras otro.
Krater|Cráter
Stenen efterlader et krater af lava, der brænder i fem sekunder.|La piedra deja un cráter de lava que arde durante cinco segundos.
Stormens herre|Señor de la tormenta
Ilden falder omkring dig og følger med, hvor du går.|El fuego cae a tu alrededor y te sigue adonde vayas.
Askens øje|Ojo de ceniza
Al ilden falder på ét sted og trækker fjenderne ind.|Todo el fuego cae en un solo lugar y atrae a los enemigos.
Dybfrost|Helada profunda
Istapper|Carámbanos
Tolv istapper skyder ud fra dig og går gennem fjender.|Doce carámbanos salen disparados de ti y atraviesan a los enemigos.
Kuglelyn|Centella
En kugle af lyn driver langsomt fremad og rammer alt, den kommer nær.|Una bola de rayos avanza despacio y golpea todo lo que se le acerca.
Voksende lyn|Rayo creciente
Lynet springer dobbelt så langt og slår hårdere for hvert hop.|El rayo salta el doble de lejos y golpea más fuerte con cada salto.
Isfængsel|Prisión de hielo
Fjenderne fryser fast fra start, og isen sprænges, når den slipper.|Los enemigos se congelan desde el principio, y el hielo estalla al soltarlos.
Snestorm|Ventisca
Kulden følger med dig i otte sekunder.|El frío te sigue durante ocho segundos.
Knoglekæmpe|Gigante de hueso
Ét kæmpe skelet i stedet for flere små. Det slår i jorden og tåler meget.|Un esqueleto gigante en lugar de varios pequeños. Golpea el suelo y aguanta mucho.
Skeletskytter|Esqueletos arqueros
Skeletterne skyder på afstand og bliver tæt på dig.|Los esqueletos disparan a distancia y se quedan cerca de ti.
Skjoldstødet slår tre gange, og hvert slag når længere.|El Golpe de escudo pega tres veces, y cada golpe llega más lejos.
Stormløbet ender i et brag, der vælter alle.|La embestida termina en un estallido que derriba a todos.
Gravhammeren kalder fem lyssøjler ned over fjenderne.|El Martillo sepulcral hace caer cinco pilares de luz sobre los enemigos.
Fjender, der dør i din hellige ild, eksploderer.|Los enemigos que mueren en tu fuego sagrado explotan.
Krigsråbet gør dine andre evner klar igen med det samme.|El Grito de guerra recarga al instante tus otras habilidades.
Hver lyssøjle, der rammer, heler dig og giver mana.|Cada pilar de luz que acierta te cura y te da maná.
Hver tredje ildkugle er kæmpestor.|Cada tercera bola de fuego es enorme.
Meteoren får følge af fire små.|Al meteorito lo siguen cuatro pequeños.
Mens askestormen raser, koster dine evner ingen mana.|Mientras ruge la Tormenta de ceniza, tus habilidades no cuestan maná.
Fjender, der dør af din isnova, springer i en ny isnova.|Los enemigos que mueren por tu Nova de hielo estallan en otra nova de hielo.
Kædelynet slår to gange og giver mana for hver, det rammer.|La Cadena de rayos golpea dos veces y da maná por cada enemigo alcanzado.
Fjender i isgraven tager 40 % mere skade af alt.|Los enemigos en la Tumba de hielo reciben un 40 % más de daño de todo.
Dine skeletter eksploderer, når de falder, og rejser sig én gang mere.|Tus esqueletos explotan al caer y se levantan una vez más.
Den tredje hånd|La Tercera Mano
Stormens hove|Cascos de la Tormenta
Klokkerens hammer|Martillo del Campanero
Ligbålets glød|Brasas de la Pira
Råbets maske|Máscara del Grito
Søjlebærerens kåbe|Túnica del Portador de Pilares
Tre brændte fingre|Tres Dedos Quemados
Faldet stjernesten|Piedra Estelar Caída
Kåben af aske|Túnica de Ceniza
Vinterskridt|Paso de Invierno
Fanget torden|Trueno Cautivo
Isdronningens krone|Corona de la Reina de Hielo
Knoglekongens scepter|Cetro del Rey de Hueso
Hvert tiende slag sender en trykbølge ud omkring dig.|Cada décimo golpe lanza una onda expansiva a tu alrededor.
Dine evner koster liv i stedet for mana, og du slår 20 % hårdere.|Tus habilidades cuestan vida en lugar de maná, y pegas un 20 % más fuerte.
Står du stille et øjeblik, får du et skjold, der tager det næste slag.|Si no te mueves un momento, ganas un escudo que absorbe el próximo golpe.
Du slår 30 % hårdere mod udvalgte fjender og bosser.|Pegas un 30 % más fuerte a los elegidos y a los jefes.
Jo færre fjender omkring dig, jo hårdere slår du. Op til 40 % mod en enkelt.|Cuantos menos enemigos te rodean, más fuerte pegas. Hasta un 40 % contra uno solo.
Krukker, kasser og tønder eksploderer, når de går i stykker.|Las vasijas, cajas y barriles explotan al romperse.
Fjender tæt på dig brænder.|Los enemigos cercanos a ti arden.
Når du parerer, går alle fjender i stå et øjeblik.|Cuando paras un golpe, todos los enemigos se paralizan un momento.
Din ultimative evne fyldes 60 % hurtigere.|Tu habilidad definitiva se llena un 60 % más rápido.
Under halvt liv heler hvert drab dig.|Por debajo de la mitad de la vida, cada muerte te cura.
Når du ruller, flyver der tre dolke mod de nærmeste fjender.|Cuando ruedas, tres dagas vuelan hacia los enemigos más cercanos.
Når du parerer, slår en lyssøjle ned på fjenden.|Cuando paras un golpe, un pilar de luz cae sobre el enemigo.
Hver femte evne er gratis og slår dobbelt så hårdt.|Cada quinta habilidad es gratis y pega el doble de fuerte.
Bosser og kister giver altid jernstøv, og alt guld tæller 25 % mere.|Los jefes y cofres siempre dan polvo de hierro, y todo el oro cuenta un 25 % más.
Den ellevte klang|El Undécimo Tañido
Blodpagten|El Pacto de Sangre
Den stilles krone|Corona del Quieto
Jægerens hjørnetand|Colmillo del Cazador
Den sidste mands greb|Agarre del Último Hombre
Gravrøverens støvler|Botas del Saqueador de Tumbas
Fakkelbærerens dragt|Atuendo del Portador de la Antorcha
Det stoppede ur|El Reloj Parado
Utålmodighed|Impaciencia
Vægterens blik|Mirada del Vigía
Nattens dansers|Danzante de la Noche
Den sidste portvagts|Último Guardián de la Puerta
Askens døtres|Hijas de la Ceniza
Smedeslægtens|Herencia de los Herreros
Runen {0}|Runa: {0}
Is|Hielo
Jern|Hierro
Vind|Viento
Torden|Trueno
Blod|Sangre
Nat|Noche
Sol|Sol
Sjæl|Alma
Smedens vrede|Ira del Herrero
Stormkald|Llamada de la Tormenta
Natterov|Robo Nocturno
Himlens dom|Juicio del Cielo
Det sidste ord|La Última Palabra
Vinterens mur|Muro del Invierno
Kødets ed|Juramento de la Carne
Skyggegang|Andar Sombrío
Daggry|Alba
Dæmonens blik|Mirada del Demonio
Rasende kald|Llamada Furiosa
Klart hoved|Mente Clara
Forstærk|Reforzar
Runer|Runas
Kræfter|Poderes
Smed nyt|Forjar
{0} for {1} guld og {2} jernstøv|{0} por {1} de oro y {2} de polvo de hierro
{0} jernstøv|{0} de polvo de hierro
+{0} jernstøv|+{0} de polvo de hierro
+{0} guld, +{1} jernstøv|+{0} de oro, +{1} de polvo de hierro
Indgraveret|Grabado
Indgår i runeordene {0}|Forma parte de las palabras rúnicas {0}
Kan blive bedre fra niveau {0}|Puede mejorar más a partir del nivel {0}
Forstærk til +{0} for {1} guld|Reforzar a +{0} por {1} de oro
Forstærk til +{0} for {1} guld og {2} jernstøv|Reforzar a +{0} por {1} de oro y {2} de polvo de hierro
Tag stenene ud for {0} guld|Sacar las piedras por {0} de oro
Hver forstærkning gør alle tal på tingen 10 % bedre. Fra +{0} koster det også jernstøv.|Cada refuerzo mejora todos los valores del objeto un 10 %. A partir de +{0} también cuesta polvo de hierro.
Runeordet sidder i dit udstyr.|La palabra rúnica está en tu equipo.
Du har ikke noget på som {0}.|No llevas nada en: {0}.
Dit {0} skal have to huller. Brok kan bore dem.|Hacen falta dos huecos: {0}. Brok puede abrirlos.
Du mangler en rune. De falder fra udvalgte fjender, bosser og kister.|Te falta una runa. Las sueltan los elegidos, los jefes y los cofres.
Hullerne er optaget. Lad Brok tage stenene ud først.|Los huecos están ocupados. Pídele antes a Brok que saque las piedras.
Smelt 3 {0} til en sjældnere rune for {1} guld|Fundir 3 {0} en una runa más rara por {1} de oro
Runeord til {0}|Palabra rúnica para: {0}
Runeord|Palabra rúnica
Sættes i {0}|Se engarza en: {0}
Sæt runerne i|Engarzar las runas
Skriv kraften i bogen for {0} guld|Escribir el poder en el libro por {0} de oro
Den kraft står allerede i din bog.|Ese poder ya está en tu libro.
Tingen går til grunde, men kraften er din for altid.|El objeto se destruye, pero el poder es tuyo para siempre.
Vælg det udstyr, kraften skal ind i. Det skal være sjældent eller bedre.|Elige el equipo para el poder. Debe ser raro o mejor.
Erstatter: {0}|Sustituye: {0}
Indgraver for {0} guld og {1} jernstøv|Grabar por {0} de oro y {1} de polvo de hierro
Tag en legendarisk ting fra tasken og lad Brok skrive dens kraft i din bog. Bagefter kan kraften indgraveres i andet udstyr, så tit du vil.|Toma un objeto legendario de la bolsa y deja que Brok escriba su poder en tu libro. Después podrás grabarlo en otro equipo tantas veces como quieras.
Legendariske ting i tasken|Objetos legendarios en la bolsa
Du har ingen lige nu.|Ahora no tienes ninguno.
Din bog, {0} af {1} kræfter|Tu libro, {0} de {1} poderes
Hvad skal Brok lave?|¿Qué debe forjar Brok?
Eller en del til et sæt|O una pieza de un conjunto
{0} af 4 på|{0} de 4 puestas
Du får helst en del, du ikke har i forvejen.|Es más probable que recibas una pieza que aún no tengas.
Smed en del for {0} guld og {1} jernstøv|Forjar una pieza por {0} de oro y {1} de polvo de hierro
Smed den for {0} guld og {1} jernstøv|Forjar por {0} de oro y {1} de polvo de hierro
Du skal være niveau {0}.|Necesitas el nivel {0}.
Tasken er fuld.|La bolsa está llena.
Altid sjælden eller bedre og et niveau over dig selv. En gang imellem bliver det en legendarisk ting.|Siempre raro o mejor y un nivel por encima del tuyo. De vez en cuando sale legendario.
Jernstøv får du, når du sælger udstyr, du ikke skal bruge.|Consigues polvo de hierro al vender equipo que no necesitas.
Trukket ind|Atraído
Anfører fældet|Cabecilla derrotado
Knogletand|Diente de Hueso
Stenhjerte|Corazón de Piedra
Ravneklo|Garra de Cuervo
Asketunge|Lengua de Ceniza
Blodskæg|Barba de Sangre
Nattesang|Canto Nocturno
Kædebryder|Rompecadenas
Gravøje|Ojo de Tumba
Ormebid|Mordisco de Gusano
Frostånd|Aliento de Escarcha
Lysslukker|Apagavelas
Klokkedøv|Sordo de Campanas
Halvhoved|Media Cabeza
Sjælebid|Muerdealmas
Jernlunge|Pulmón de Hierro
Tusindsår|Mil Heridas
Mosefod|Pie de Ciénaga
Tågegænger|Andanieblas
Benknuser|Rompehuesos
Sidstebørn|Último Hijo
Revne|Grieta
Vogterens kammer|La Cámara del Guardián
Stenregn|Lluvia de piedras
Loftet falder ned, og stenene rammer alle|El techo se desploma y las piedras golpean a todos
Manakilde|Manantial de maná
Dine evner er hurtigere klar, og mana vender hurtigt tilbage|Tus habilidades se recargan antes y el maná vuelve rápido
Skattejagt|Caza del tesoro
Tyve med fyldte poser løber rundt et sted herinde|Por aquí corren ladrones con las bolsas llenas
Revnesten, trin {0}|Piedra de grieta, grado {0}
Trin {0}|Grado {0}
Revnen lukker sig|La grieta se cierra
Revnen lukker sig: {0}|La grieta se cierra: {0}
Så hurtigt, at du springer {0} trin op|Tan rápido que saltas {0} grados
Næste trin er åbent|El siguiente grado está abierto
Lukket på {0}|Cerrada en {0}
{0} · Fæld vogteren|{0} · Derrota al guardián
{0} · Find vejen ned|{0} · Encuentra el camino de bajada
Fæld vogteren|Derrota al guardián
Find vejen ned|Encuentra el camino de bajada
Tilbage til {0}|Volver a {0}
Tre revner|Tres grietas
Der er kommet revner i landet. Bag dem ligger der steder, som ikke var der i går. I hver af dem står der en vogter. Fæld tre, og se, om det stopper.|Se han abierto grietas en la tierra. Detrás hay lugares que ayer no existían. En cada uno hay un guardián. Derrota a tres y mira si se detiene.
Fæld vogterne i tre revner|Derrota a los guardianes de tres grietas
Det stoppede ikke. Men du kom hjem med noget, der skinner. Det er også en slags svar.|No se detuvo. Pero volviste con algo que brilla. También es una especie de respuesta.
Revner|Grietas
Et nyt sted hver gang. Fæld vogteren hurtigt, så springer du flere trin.|Un lugar nuevo cada vez. Derrota rápido al guardián y saltarás varios grados.
Trin {0}, niveau {1}|Grado {0}, nivel {1}
Højeste trin: {0}, på {1}|Grado más alto: {0}, en {1}
Slå til tønder, der gløder. De ruller mod fjenden og springer i luften|Golpea los barriles que brillan. Ruedan hacia el enemigo y explotan
Revnede søjler og mure vælter ned over fjenderne, når du slår til dem|Los pilares y muros agrietados caen sobre los enemigos cuando los golpeas
Den blå bro falder, når du er kommet over og fjenderne følger efter|El puente azul se cae cuando ya has cruzado y los enemigos te siguen
Fælder rammer alle. Lok fjenderne ind i dem|Las trampas dañan a todos. Atrae a los enemigos hacia ellas
Tunge slag kan skubbe fjender ud over kanten|Los golpes pesados pueden tirar a los enemigos por el borde
Glødende ting|Cosas que brillan
Tønder, revnede søjler og mure kan bruges mod fjenderne|Barriles, pilares y muros agrietados sirven contra los enemigos
Kanten|El borde
Tunge slag sender fjender i dybet|Los golpes pesados mandan a los enemigos al vacío
Faldt i dybet|Cayó al vacío
Ud over kanten|Por el borde
Greb fat|Se agarró
Du fandt et skjult rum|Has encontrado una sala oculta
Munkenes gemme|El escondite de los monjes
Det tilmurede kapel|La capilla tapiada
Smedens kammer|La cámara del herrero
Den tavse celle|La celda callada
Relikviekammeret|La cámara de las reliquias
Kong Halds skatkiste|El arca del rey Hald
Mindebog|Libro de la memoria
Gådestenen|La piedra de los acertijos
Gåden er løst|Acertijo resuelto
Stenen åbner sig|La piedra se abre
Forkert rækkefølge|Orden equivocado
Stenen kalder på nogen|La piedra llama a alguien
Skattekort|Mapa del tesoro
Et kryds på Gravmarken|Una cruz en los Campos de Tumbas
Krydset er her|La cruz está aquí
Bliv stående på det for at grave|Quédate encima para cavar
Skatten er din|El tesoro es tuyo
Du har et kort mere til dette sted|Tienes otro mapa de este lugar
Nogen ville også have den|Alguien más lo quería
Et sjældent væsen|Una criatura rara
Hemmeligheder|Secretos
Skjulte rum|Salas ocultas
Gåder|Acertijos
Skatte|Tesoros
Sjældne væsner|Criaturas raras
Et kryds på Den døde skov|Una cruz en el Bosque Muerto
Et kryds på Slaggemarken|Una cruz en los Campos de Escoria
Rod|Raíz
Smeden tændte sin esse, til skoven var væk. Så kom røgen, sort som nat. Til sidst lå jernet koldt.|El herrero encendió su fragua hasta que no quedó bosque. Luego vino el humo, negro como la noche. Al final el hierro quedó frío.
Natten kom først. Et bål holdt den ude, til frosten slukkede det. Kun det, der gror, sov videre.|Primero llegó la noche. Una hoguera la mantuvo lejos hasta que la helada la apagó. Solo lo que crece siguió durmiendo.
Det grønne brød stenen. Vinteren fyldte sprækken. Flammen åbnede den, og mørket slap ud.|Lo verde rompió la piedra. El invierno llenó la rendija. La llama la abrió, y escapó la oscuridad.
Alt var frosset. Så faldt mørket. I mørket groede det, og solen brændte det af.|Todo estaba helado. Luego cayó la oscuridad. En la oscuridad creció, y el sol lo quemó.
Mørket under et træ, træet under sneen, sneen over gløderne.|La oscuridad bajo un árbol, el árbol bajo la nieve, la nieve sobre las brasas.
Ilden døde i sneen. Rødderne drak vandet, og så faldt natten.|El fuego murió en la nieve. Las raíces bebieron el agua, y luego cayó la noche.
Først vinter, så forår, så sommerens hede, så lange nætter.|Primero invierno, luego primavera, luego el calor del verano, luego noches largas.
Et frø i jorden. Et lyn i træet. En skygge af aske. En tavs frost.|Una semilla en la tierra. Un rayo en el árbol. Una sombra de ceniza. Una helada muda.
Ridset i væggen: "Abbeden gik ned med knebelen. Han kom op uden skygge."|Grabado en la pared: «El abad bajó con el badajo. Subió sin sombra».
Ridset i væggen: "Vi murede os inde. Den kan ikke låne en mund, der er lukket."|Grabado en la pared: «Nos tapiamos dentro. No puede tomar prestada una boca cerrada».
Ridset i væggen: "Tæl slagene. Når der er tretten, er det ikke klokken, der ringer."|Grabado en la pared: «Cuenta las campanadas. Si son trece, no es la campana la que suena».
Ridset i væggen: "Brok smedede døren. Han bad os om ikke at sige, hvad den skulle holde ude."|Grabado en la pared: «Brok forjó la puerta. Nos pidió no decir qué debía mantener fuera».
Ridset i væggen: "Den lærte min mors stemme på én nat. Jeg svarede. Undskyld."|Grabado en la pared: «Aprendió la voz de mi madre en una noche. Le respondí. Perdón».
Ridset i væggen: "Kong Hald betalte for tavshed. Han fik den."|Grabado en la pared: «El rey Hald pagó por el silencio. Lo obtuvo».
Ridset i væggen: "Syv dybder. Vi talte kun til fem, før rebet slap op."|Grabado en la pared: «Siete profundidades. Solo contamos cinco antes de que se acabara la cuerda».
Ridset i væggen: "Hvis du læser det her, så grav aldrig ved det sorte kryds om natten."|Grabado en la pared: «Si lees esto, nunca caves de noche en la cruz negra».
Guldkongen|El Rey Dorado
Den hvide jæger|El Cazador Blanco
Slaggehjertet|El Corazón de Escoria
Den trettende munk|El Decimotercer Monje
Klokkestøberen|El Fundidor de Campanas
Den ældste af de blege|El Mayor de los Pálidos
Sorte Signe|Signe la Negra
Tusindben|Milpiés
Den, der gik forkert|El que se Extravió
Krukkeånden|El Espíritu de las Vasijas
Han blev begravet med alt sit guld. Han er vågnet for at tælle det.|Lo enterraron con todo su oro. Ha despertado para contarlo.
Tove siger, at han jagede her, før skoven døde.|Tove dice que cazaba aquí antes de que muriera el bosque.
Et stykke af smedjen, der blev ved med at slå.|Un trozo de la forja que siguió latiendo.
Klostret havde tolv munke. Ingen ved, hvem han er.|La abadía tenía doce monjes. Nadie sabe quién es él.
Han støbte klokken og bad om at blive glemt.|Fundió la campana y pidió que lo olvidaran.
Den faldt længe før dig.|Cayó mucho antes que tú.
Hun solgte kort til skatte, der ikke var der.|Vendía mapas de tesoros que no existían.
Æggemoderens første barn.|El primer hijo de la Madre de los Huevos.
Den ligner en helt. Den har dit sværd.|Parece un héroe. Tiene tu espada.
Nogen boede i de krukker.|Alguien vivía en esas vasijas.
{0} er i din samling|{0} se une a tu colección
{0} fundet|Hallazgo: {0}
{0} løst|Resuelto: {0}
{0} gravet op|Desenterrado: {0}
{0} af {1} fældet|{0} de {1} derrotados
{0} kort. Krydset står på det lille kort, når du er der|{0} mapas. La cruz sale en el minimapa cuando estás allí
Krydset står på det lille kort, når du er der|La cruz sale en el minimapa cuando estás allí
Set ved {0}|Se ha visto en: {0}
Bor i noget, der kan gå i stykker|Vive en algo que se puede romper
Sigrid|Sigrid
Gamle Ib|El viejo Ib
Vigga|Vigga
Kåre|Kåre
Odd|Odd
Reddet|Rescatado
Urtekone|Herbolaria
Kistevogter|Guardián del cofre
Kortmager|Cartógrafa
Dusørjæger|Cazarrecompensas
Stenhugger|Cantero
Skjald|Juglaresa
Sigrid, urtekone|Sigrid, herbolaria
Vigga, kortmager|Vigga, cartógrafa
Kåre, dusørjæger|Kåre, cazarrecompensas
Odd, stenhugger|Odd, cantero
Liv, skjald|Liv, juglaresa
Herovre! De tager mine urter, og så tager de mig!|¡Aquí! ¡Se llevan mis hierbas y luego me llevarán a mí!
Jeg kan koge noget stærkt af næsten ingenting. Vis mig bare vejen til jeres lejr.|Puedo preparar algo fuerte con casi nada. Solo dime cómo llegar a su campamento.
Her lugter af aske og våd uld. Jeg får gang i gryden.|Aquí huele a ceniza y lana mojada. Pondré la olla al fuego.
Jeg har nøglerne! De får dem ikke! Hører du? De får dem ikke!|¡Tengo las llaves! ¡No me las quitarán! ¿Me oyes? ¡No me las quitarán!
Jeg har passet på andres ting i fyrre år. Jeg kan passe på dine.|Llevo cuarenta años cuidando cosas ajenas. Puedo cuidar las tuyas.
Din kiste er for lille. Jeg har gjort plads til tolv ting mere.|Tu cofre es muy pequeño. He hecho sitio para doce cosas más.
Du der! Jeg ved, hvor der ligger noget. Få mig ud, så siger jeg det.|¡Oye, tú! Sé dónde hay algo escondido. Sácame de aquí y te lo cuento.
Jeg har tegnet hver sten herude. Også dem, der flytter sig.|He dibujado cada piedra de por aquí. También las que se mueven.
Godt lys her. Kom forbi, hvis du vil vide, hvor du skal grave.|Buena luz aquí. Pásate si quieres saber dónde cavar.
Fire mod én. Det plejer at være mig, der er de fire.|Cuatro contra uno. Normalmente los cuatro soy yo.
Jeg skylder dig. Og jeg betaler altid. Det er hele mit fag.|Te debo una. Y siempre pago. En eso consiste mi oficio.
Jeg har sat en tavle op. Der er penge i at gøre det, du gør i forvejen.|He puesto un tablón. Se gana dinero haciendo lo que ya haces.
De vil have mig til at hugge et ansigt. Jeg vil ikke se det ansigt.|Quieren que talle un rostro. No quiero ver ese rostro.
Jeg hugger hellere dit. Sten husker længere end folk.|Prefiero tallar el tuyo. La piedra recuerda más que la gente.
Tre blokke, tre støtter. Bring mig guld og jernstøv, så gør stenen dig stærkere.|Tres bloques, tres estatuas. Tráeme oro y polvo de hierro, y la piedra te dará fuerza.
Den bad mig synge. Jeg har bidt mig i tungen i tre dage.|Me pidió que cantara. Llevo tres días mordiéndome la lengua.
Endelig. Jeg har en sang til dig. Du skal bare vælge hvilken.|Por fin. Tengo una canción para ti. Solo tienes que elegir cuál.
Her er stille nok til at synge. Vælg en sang, så følger den dig ned.|Aquí hay silencio suficiente para cantar. Elige una canción y bajará contigo.
{0} er fri|Libertad para {0}
Urtekone i lejren|Herbolaria en el campamento
Kistevogter i lejren|Guardián del cofre en el campamento
Kortmager i lejren|Cartógrafa en el campamento
Dusørjæger i lejren|Cazarrecompensas en el campamento
Stenhugger i lejren|Cantero en el campamento
Skjald i lejren|Juglaresa en el campamento
Ét bryg ad gangen, ellers bliver du syg. Det holder i otte minutter.|Un brebaje cada vez, o te sentará mal. Dura ocho minutos.
{0}: {1}, {2} guld|{0}: {1}, {2} de oro
Klingebryg|Brebaje de hojas
Barkbryg|Brebaje de corteza
Guldbryg|Brebaje de oro
Nattebryg|Brebaje de noche
mere skade|más daño
mere liv|más vida
flere fund og mere guld|más hallazgos y más oro
kritisk chance og angrebsfart|probabilidad de crítico y velocidad de ataque
Udvid boden|Ampliar el puesto
Udvid boden for {0}|Ampliar el puesto por {0}
Ja, for {0}|Sí, por {0}
Boden er udvidet|El puesto se ha ampliado
{0} er på trin {1}|{0} alcanza el grado {1}
To eliksirer mere i bæltet og stærkere bryg.|Dos pociones más en el cinturón y brebajes más fuertes.
Kortene viser de bedste steder.|Los mapas muestran los mejores lugares.
Én dusør mere ad gangen og bedre løn.|Una recompensa más a la vez y mejor paga.
Støtterne bliver billigere.|Las estatuas salen más baratas.
Sangene bliver stærkere.|Las canciones se vuelven más fuertes.
Jeg sælger kort, og jeg sælger rygter. Rygterne er billigere, men de bider.|Vendo mapas y vendo rumores. Los rumores son más baratos, pero muerden.
Du har allerede et kort fra før. Krydset står på det lille kort, når du er der.|Ya tienes un mapa. La cruz sale en el minimapa cuando estás allí.
Du har allerede {0} kort fra før. Krydset står på det lille kort, når du er der.|Ya tienes {0} mapas. La cruz sale en el minimapa cuando estás allí.
Køb et skattekort for {0} guld|Comprar un mapa del tesoro por {0} de oro
Køb et rygte om et sjældent væsen for {0} guld|Comprar un rumor sobre una criatura rara por {0} de oro
Du leder efter {0}|Buscas: {0}
Set ved {0}. Gå derhen, så finder den dig.|Se ha visto en: {0}. Ve allí y te encontrará.
{0} er set ved {1}.|{0} ronda por: {1}.
Tavlen er din. Gør det, du gør i forvejen, og kom og hent pengene.|El tablón es tuyo. Haz lo que ya haces y ven por el dinero.
Hent {0} guld: {1}|Cobrar {0} de oro: {1}
{0} ({1} af {2}), {3} guld|{0} ({1} de {2}), {3} de oro
Dusør betalt|Recompensa cobrada
Ny dusør på tavlen|Nueva recompensa en el tablón
Dusøren er klar|La recompensa está lista
{0}. Hent lønnen hos Kåre|{0}. Recoge la paga con Kåre
Klar. Hent lønnen hos Kåre|Listo. Recoge la paga con Kåre
Dusører|Recompensas
Fæld anførere med navn|Derrota a cabecillas con nombre
Skub fjender ud over kanten|Tira enemigos por el borde
Spræng tønder i kamp|Haz explotar barriles en combate
Luk revner|Cierra grietas
Find skjulte rum|Encuentra salas ocultas
Vælt søjler og mure|Derriba pilares y muros
Løs en gåde|Resuelve un acertijo
Fæld en boss|Derrota a un jefe
Ryd op|Haz limpieza
Spræng eller knus tre på én gang|Revienta o aplasta a tres a la vez
Lad en bro falde under dem|Haz que se hunda un puente bajo ellos
Grav en skat op|Desentierra un tesoro
Hver støtte gør dig stærkere for altid.|Cada estatua te hace más fuerte para siempre.
Ulvestøtten|La estatua del lobo
Bjergstøtten|La estatua de la montaña
Kragestøtten|La estatua del cuervo
fund og guld|hallazgos y oro
{0} er færdig: +{1} % {2}|{0}, terminada: +{1} % ({2})
{0} trin {1}: +{2} % {3}, {4}|{0} grado {1}: +{2} % ({3}), {4}
+{0} % {1}|+{0} % ({1})
Én sang ad gangen. Den følger dig, til du vælger en anden.|Una canción cada vez. Te acompaña hasta que elijas otra.
Synges nu: {0}: {1}|Suena ahora: {0}: {1}
Vejsangen|La canción del camino
Sangen om sølvet|La canción de la plata
Vagtsangen|La canción de la guardia
Klingernes vise|La balada de las hojas
liv, der kommer igen|vida que vuelve
Din kiste|Tu cofre
Gem dine ting|Guarda tus cosas
Gem dine bedste ting i kisten ved bålet i lejren|Guarda tus mejores cosas en el cofre junto a la hoguera
Kisten|El cofre
Tasken|La bolsa
Tag op|Sacar
Læg i kisten|Meter en el cofre
Vælg flere|Elegir varios
Vælg alle|Elegir todos
Annuller|Cancelar
Ingen valgt|Nada elegido
Tag {0} op|Sacar {0}
Læg {0} i kisten|Meter {0} en el cofre
Der er kun plads til {0} af de {1} valgte|Solo hay sitio para {0} de los {1} elegidos
{0} valgt|Elegidos: {0}
Tryk på de ting, du vil flytte.|Toca los objetos que quieras mover.
Tryk på de ting, du vil sælge.|Toca los objetos que quieras vender.
Vælg alle tager ikke det med, der er låst eller bedre end dit eget.|«Elegir todos» deja fuera lo bloqueado y lo que es mejor que tu equipo.
Sælg {0} for {1} guld|Vender {0} por {1} de oro
Vælg kun ting fra én side ad gangen|Elige objetos de un solo lado a la vez
{0} af {1} flyttet|Movidos: {0} de {1}
6 pladser: {0} guld|6 espacios: {0} de oro
Betal {0} guld?|¿Pagar {0} de oro?
Du har {0} af {1} guld|Tienes {0} de {1} de oro
Din kiste er så stor, som den kan blive.|Tu cofre ya no puede crecer más.
Din kiste er blevet større|Tu cofre ahora es más grande
{0} pladser|{0} espacios
Kisten er fuld|El cofre está lleno
Kun denne helt kan åbne kisten.|Solo este héroe puede abrir el cofre.
Træk en ting over i den anden side. Du kan også trykke på den to gange.|Arrastra un objeto al otro lado. También puedes tocarlo dos veces.
Tingene fra den gamle fælles kiste ligger her nu.|Las cosas del antiguo cofre común están aquí ahora.
Tingene fra den gamle fælles kiste ligger hos den af dine helte, du har spillet mest.|Las cosas del antiguo cofre común están con el héroe al que más has jugado.
Den er i et af dine builds. Tag den op igen, før du skifter til det.|Pertenece a una de tus builds. Sácalo antes de cambiar a ella.
Lejren vokser|El campamento crece
{0} er flyttet ind|{0} se ha instalado
Reddet af dig|Rescatado por ti
Du mangler jernstøv|Te falta polvo de hierro
Jeg sover med åbne øjne her. Men jeg sover.|Aquí duermo con los ojos abiertos. Pero duermo.
Er det rigtigt, at den taler med min brors stemme dernede?|¿Es verdad que ahí abajo habla con la voz de mi hermano?
Jeg kan ikke slås. Men jeg kan passe ilden.|No sé pelear. Pero puedo cuidar el fuego.
De siger, at du går ned igen. Hvorfor går du ned igen?|Dicen que vas a bajar otra vez. ¿Por qué bajas otra vez?
I går lo en af os. Det var en fremmed lyd.|Ayer uno de nosotros se rio. Fue un sonido extraño.
Hvis du finder en rød kasket, så er den min.|Si encuentras una gorra roja, es mía.
Klokkekolossen|El Coloso de la Campana
Den gamle rod|La Vieja Raíz
Slaggekongen|El Rey de Escoria
Klokkeskrænten|La Ladera de la Campana
Rodens rand|El Borde de la Raíz
Slaggekongens kar|La Tina del Rey de Escoria
Kæmpens afsats|La Cornisa del Gigante
Kæmpens del|Parte del gigante
Venstre næve|Puño izquierdo
Højre næve|Puño derecho
Den stjålne klokke|La campana robada
Den krumme gren|La rama torcida
Den lange gren|La rama larga
Rodhjertet|El corazón de raíz
Den hule klo|La garra hueca
Hammerhånden|La mano martillo
Ovnen|El horno
Klokken. Jeg bar den op. Lad mig få lov at sætte den.|La campana. Yo la subí. Déjame soltarla.
Jeg er træt. Hvorfor er jeg så træt?|Estoy cansado. ¿Por qué estoy tan cansado?
Nu er der stille. Tak.|Ahora hay silencio. Gracias.
Den vågner ikke for lyd. Den vågner for varme.|No despierta con el ruido. Despierta con el calor.
Barken åbner sig. Der er nogen derinde.|La corteza se abre. Hay alguien dentro.
Skoven trækker vejret igen.|El bosque vuelve a respirar.
Kharn smed mig væk. Jeg blev bare ved med at størkne.|Kharn me tiró. Yo solo seguí endureciéndome.
Hældt ud. Hældt ud. Altid hældt ud.|Vertido. Vertido. Siempre vertido.
Kold. Endelig kold.|Frío. Por fin frío.
Kolossens greb|Agarre del Coloso
Rodens trin|Pasos de la Raíz
Slaggekongens krone|Corona del Rey de Escoria
Hvert tiende slag i træk får jorden til at skælve.|Cada décimo golpe seguido hace temblar la tierra.
Står du stille, griber rødder fat i fjenderne omkring dig.|Si no te mueves, unas raíces agarran a los enemigos que te rodean.
Når du bliver ramt, sprøjter glohed slagge ud over fjenderne.|Cuando te golpean, salpica escoria ardiente sobre los enemigos.
Den sover endnu|Aún duerme
Kom igen på niveau {0}|Vuelve en el nivel {0}
Slå delene i stykker, så falder hovedet ned til dig|Rompe las partes y la cabeza caerá a tu alcance
Den er faldet. Gå gennem lyset|Ha caído. Cruza la luz
{0} er knust|Destruido: {0}
{0} synker ned i dybet|{0} se hunde en el Abismo
Faldet én gang|Ha caído una vez
Faldet {0} gange|Ha caído {0} veces
Venter i {0}|Espera en {0}
Vågner på niveau {0}|Despierta en el nivel {0}
Asger|Asger
Thyra|Thyra
Broder Mads|Hermano Mads
Nøgle|Llave
Skjoldbærer|Portaescudo
Den, der huskede|La que recordó
Lægemunk|Monje sanador
Tam edderkop|Araña domesticada
Asger, skjoldbærer|Asger, portaescudo
Thyra, den, der huskede|Thyra, la que recordó
Broder Mads, lægemunk|Hermano Mads, monje sanador
Nøgle, tam edderkop|Llave, araña domesticada
Skjoldbrag|Estruendo de escudo
Slår skjoldet i jorden. Fjender tæt på bliver svimle, og du får mere rustning et øjeblik.|Clava el escudo en el suelo. Los enemigos cercanos quedan aturdidos y ganas armadura un momento.
Pilevifte|Abanico de flechas
Skyder fem pile gennem rækken og mærker den stærkeste. Mærkede fjender tager 18 % mere skade.|Dispara cinco flechas a través de la fila y marca al más fuerte. Los enemigos marcados reciben un 18 % más de daño.
Håndspålæggelse|Imposición de manos
Heler dig, når du er hårdt såret, og brænder de fjender, der står tæt på dig.|Te cura cuando te queda poca vida y quema a los enemigos que tienes cerca.
Spind|Telaraña
Kaster et net, der holder fjender fast. Den henter også guld, sten og eliksirer til dig.|Lanza una red que sujeta a los enemigos. También te trae oro, piedras y pociones.
Tag dem fra venstre! Nej, dit venstre!|¡Ve por la izquierda! ¡No, tu izquierda!
Jeg har båret skjold for fire herrer. De er døde. Du ser ud til at kunne holde dig på benene.|He llevado el escudo de cuatro señores. Están muertos. Tú pareces capaz de tenerte en pie.
Skal vi?|¿Vamos?
Skjoldet er tungt. Det er meningen.|El escudo pesa. De eso se trata.
Jeg går forrest. Det plejer jeg.|Yo voy delante. Como siempre.
Min far ligger her et sted. Vi lader ham ligge.|Mi padre yace por aquí. Dejémoslo descansar.
Træer uden fugle. Hold øje med rødderne.|Árboles sin pájaros. Ojo con las raíces.
Varmen kryber op gennem støvlerne.|El calor sube por las botas.
Jeg har stået vagt ved den dør. Dengang sang de derinde.|Hice guardia en esa puerta. Entonces ahí dentro cantaban.
Smeder. Jeg skylder altid smeder penge.|Herreros. Siempre les debo dinero.
Hvis den kalder på mig med min mors stemme, så slå mig.|Si me llama con la voz de mi madre, pégame.
Hvor langt ned har du tænkt dig?|¿Hasta dónde piensas bajar?
Det her sted findes ikke i morgen. Godt.|Este lugar no existirá mañana. Mejor.
Den der er større end mit skjold.|Ese es más grande que mi escudo.
Lavt til loftet. Pas på hjelmen.|Techo bajo. Cuidado con el casco.
Den bliver liggende.|Ese ya no se levanta.
Godt. Næste.|Bien. El siguiente.
Jeg sætter mig lige lidt.|Me siento solo un momento.
Bag mig! Nu!|¡Detrás de mí! ¡Ya!
Skyd ikke. Jeg er en af dem, men jeg husker mit navn.|No dispares. Soy una de ellos, pero recuerdo mi nombre.
Thyra. Jeg siger det hver morgen, så det bliver siddende. Thyra.|Thyra. Lo digo cada mañana para que no se me vaya. Thyra.
Jeg sover ikke. Jeg tæller.|No duermo. Cuento.
Thyra. Ja, det er mig.|Thyra. Sí, soy yo.
Buen knirker. Det gør jeg også.|El arco cruje. Yo también.
Jeg vågnede tre rækker derfra. Alene.|Desperté a tres filas de allí. Sola.
Her blev jeg skudt. Pilen sad i mange år.|Aquí me dispararon. La flecha siguió clavada muchos años.
Det tørrer mine knogler ud. Det er næsten rart.|Me seca los huesos. Casi resulta agradable.
De sang mig ned i jorden herinde.|Aquí dentro cantaron cuando me enterraron.
Kæder til de levende. Klokker til de døde.|Cadenas para los vivos. Campanas para los muertos.
Den siger mit navn. Den siger det forkert.|Dice mi nombre. Lo dice mal.
Jo længere ned, jo færre husker noget.|Cuanto más abajo, menos recuerdan.
Det flimrer. Som dengang jeg var ny.|Parpadea. Como cuando yo era nueva.
Sigt efter hænderne.|Apunta a las manos.
Stille. Jeg kan høre vand.|Silencio. Oigo agua.
Hvil. Rigtigt, denne gang.|Descansa. Esta vez de verdad.
Den glemte at dukke sig.|Se le olvidó agacharse.
Jeg har prøvet det før. Vent på mig.|Ya he pasado por esto. Espérame.
Du bløder. Jeg misunder dig lidt.|Estás sangrando. Te envidio un poco.
Bror! Søster! Hvem du end er! Skynd dig!|¡Hermano! ¡Hermana! ¡Quien seas! ¡Date prisa!
Jeg sprang fra, da de begyndte at messe baglæns. Jeg kan lægge forbindinger, og jeg kan bede højt.|Me escapé cuando empezaron a rezar al revés. Sé vendar heridas y sé rezar en voz alta.
Har du drukket vand i dag?|¿Has bebido agua hoy?
Jeg beder for os begge. Mest for dig.|Rezo por los dos. Sobre todo por ti.
Klokken er tavs. Det er den bedste lyd, jeg ved.|La campana calla. Es el mejor sonido que conozco.
Så mange kors, og ingen til at læse navnene.|Cuántas cruces, y nadie que lea los nombres.
Vi samlede urter her om foråret.|En primavera recogíamos hierbas aquí.
Asken er fra klostret. Jeg kan lugte røgelsen.|La ceniza viene de la abadía. Huelo el incienso.
Min celle var den tredje til venstre. Lad os ikke kigge.|Mi celda era la tercera a la izquierda. Mejor no mirar.
Jeg troede, at helvede var et billede.|Creía que el infierno era solo una imagen.
Morvar hørte den i syv år. Hold dig for ørerne.|Morvar la escuchó siete años. Tápate los oídos.
Jeg har ikke flere bønner til de her etager.|No me quedan oraciones para estos pisos.
Skabt i går, væk i morgen. Herren har humor.|Creado ayer, desaparecido mañana. El Señor tiene sentido del humor.
Det der er ikke med i bogen.|Ese no sale en el Libro.
Nogen har boet her. Se, et leje.|Aquí ha vivido alguien. Mira, un lecho.
Gå i fred. Eller bare gå.|Ve en paz. O vete, sin más.
Amen. Hvem har mere vand?|Amén. ¿Quién tiene más agua?
Åh. Så ondt gør det altså.|Ay. Así que duele tanto.
Hold stille, så jeg kan komme til!|¡No te muevas, que no llego!
Klik. Klik klik.|Clic. Clic clic.
Klik! (Den lægger en rusten nøgle foran dig og ser stolt ud.)|¡Clic! (Deja una llave oxidada delante de ti y te mira con orgullo.)
Klik.|Clic.
Klik klik klik.|Clic clic clic.
(Den sover med alle otte øjne åbne.)|(Duerme con los ocho ojos abiertos.)
Klik. (Den graver. Der er ingenting.)|Clic. (Cava. No hay nada.)
(Den gemmer sig bag dit ben.)|(Se esconde detrás de tu pierna.)
Klik! Klik! (Den danser på de varme sten.)|¡Clic! ¡Clic! (Baila sobre las piedras calientes.)
(Den spinder en tråd fra dør til dør.)|(Teje un hilo de puerta en puerta.)
Klik. (Den er hjemme.)|Clic. (Está en casa.)
(Den siger ingenting. Det har den aldrig gjort før.)|(No dice nada. Nunca había pasado.)
Klik? (Den kigger ned. Så på dig.)|¿Clic? (Mira hacia abajo. Luego a ti.)
(Den prøver at æde væggen.)|(Intenta comerse la pared.)
(Den måler kæmpen med et forben.)|(Mide al gigante con una pata delantera.)
Klik klik! (Den har fundet en ske.)|¡Clic clic! (Ha encontrado una cuchara.)
Klik!|¡Clic!
(Den sætter sig på toppen.)|(Se sienta encima.)
(Den ruller sig sammen til en kugle.)|(Se hace una bola.)
KLIK!|¡CLIC!
Ræk hånden frem|Tender la mano
Går med dig|Te acompaña
Bliv her|Quédate aquí
Gå med mig|Ven conmigo
går med dig nu|te acompaña ahora
bliver i lejren|se queda en el campamento
Se udstyr|Ver equipo
{0} går med dig|{0} te acompaña
Giv svenden udstyr under Svend|Equipa a tu compañero en Compañero
{0} venter i lejren|{0} espera en el campamento
Du kan have én svend med ad gangen|Solo puedes llevar un compañero a la vez
Svend|Compañero
Ikke fundet|Sin encontrar
Skal være i {0}|Dicen que está en: {0}
{0} % mindre skade|{0} % menos de daño
Legendarisk udstyr gør evnen stærkere.|El equipo legendario refuerza la habilidad.
Bliv i lejren|Quedarse en el campamento
Tag med|Llevar
Giv det bedste|Dar lo mejor
Tag tilbage|Recuperar
Giv til {0}|Dar a {0}
Du har intet i tasken, som passer til {0}.|No tienes nada en la bolsa que le sirva a {0}.
Tungt våben|Arma pesada
Stav|Bastón
Til en anden klasse|Para otra clase
Mærket|Marcado
Monsterbog|Bestiario
Bedrifter|Hazañas
Mesterskab|Maestría
Mesterskab {0}|Maestría {0}
{0} bedrifter klaret|{0} hazañas logradas
Se dem under Opgaver|Míralas en Misiones
Første side i monsterbogen er åben|La primera página del bestiario está abierta
Side {0} i monsterbogen er åben|La página {0} del bestiario está abierta
Side {0} i monsterbogen|Página {0} del bestiario
{0} af {1} sider er åbne. Hver side giver {2} % mere skade mod netop den slags.|{0} de {1} páginas abiertas. Cada página da un {2} % más de daño contra esa especie en concreto.
Ukendt|Desconocido
Du har ikke mødt den endnu.|Aún no te lo has encontrado.
Én er faldet|Ha caído uno
{0}. Du gør {1} % mere skade mod dem|{0}. Les haces un {1} % más de daño
Alle sider er åbne.|Todas las páginas están abiertas.
Første side fortæller, hvem den var.|La primera página cuenta quién era.
Anden side fortæller, hvordan den fældes lettest.|La segunda página cuenta cómo derrotarlo con más facilidad.
Svaghed.|Debilidad.
Hæder|Honor
Næste titel er|Tu próximo título es
, og med den følger {0}.|, y con él: {0}.
{0} af {1}. Du har alle titler.|{0} de {1}. Tienes todos los títulos.
Din titel|Tu título
Tæt på|Casi logradas
Ny titel og {0}|Nuevo título y {0}
Verden|Mundo
Omgivelser|Entorno
Bytte|Botín
Folk|Gente
Mesterskab {0}. Du har {1} mesterpoint.|Maestría {0}. Tienes {1} puntos de maestría.
Mesterskab {0}. Næste point kommer af sig selv, når du fælder fjender.|Maestría {0}. El siguiente punto llega solo al derrotar enemigos.
Niveauerne stopper ved {0}. Derefter giver erfaring mesterpoint, som aldrig hører op.|Los niveles terminan en {0}. Después, la experiencia da puntos de maestría sin fin.
{0} pr. point|{0} por punto
Giv et point|Gastar un punto
Fordel pointene igen|Repartir de nuevo los puntos
Værnet holdt dig oppe|Tu protección te mantuvo en pie
En, der blev lagt i jorden og rejst igen. Den ved ikke, hvem den var.|Alguien a quien enterraron y volvieron a levantar. No sabe quién era.
Langsom og modig. Slå flere på én gang, så når den aldrig at løfte armen.|Lento y valiente. Golpea a varios a la vez y nunca llegará a levantar el brazo.
Klækket i varm aske. Den spiser gløder og bider alt, der ikke er en glød.|Nacida en ceniza caliente. Come brasas y muerde todo lo que no sea una brasa.
Kommer altid i flok og tåler næsten intet.|Siempre viene en grupo y no aguanta casi nada.
Han meldte sig frivilligt. Det er det værste ved ham.|Se ofreció voluntario. Eso es lo peor de él.
Kaster på afstand og går baglæns. Rul hen til ham.|Lanza de lejos y camina hacia atrás. Rueda hacia él.
Buen er vokset fast i hånden. Pilene laver den af sine egne ribben.|El arco se le ha soldado a la mano. Hace las flechas con sus propias costillas.
Står stille, når den sigter. Et sidelæns skridt er nok.|Se queda quieto al apuntar. Basta un paso a un lado.
Det, der er tilbage af et skrig, når ingen hørte det.|Lo que queda de un grito que nadie oyó.
Bliver usynlig og dukker op bag dig. Vent, og slå så.|Se vuelve invisible y aparece detrás de ti. Espera y luego golpea.
Den vogtede de døde. Nu vogter den dem mod at blive døde igen.|Vigilaba a los muertos. Ahora vigila que no vuelvan a morir.
Slår i en ring om sig selv. Gå ud af ringen, og gå så ind igen.|Golpea en círculo a su alrededor. Sal del círculo y vuelve a entrar.
Slagge i form af en mand. Smedene lavede den for at få fri om søndagen.|Escoria con forma de hombre. Los herreros lo hicieron para librar los domingos.
Efterlader brændende jord, når den falder. Bliv ikke stående.|Deja el suelo ardiendo al caer. No te quedes ahí.
En dødemaner læser navne op, og navnene rejser sig.|Un nigromante lee nombres en voz alta, y los nombres se levantan.
Fæld den først, ellers bliver du aldrig færdig.|Derrótalo primero o no acabarás nunca.
Skjoldet er en kirkedør. Man kan stadig se hængslerne.|El escudo es una puerta de iglesia. Aún se ven las bisagras.
Skjoldet dækker forfra. Kom om på siden, eller slå hårdt.|El escudo cubre el frente. Rodéalo o golpea fuerte.
Den løb hjem fra krigen. Den er ikke holdt op med at løbe.|Volvió de la guerra corriendo. No ha dejado de correr.
Springer i en lige linje. Rul til siden, når den dukker sig.|Salta en línea recta. Rueda a un lado cuando se agache.
Et barn af smeltediglen. Den vil bare være tæt på nogen.|Un hijo del crisol. Solo quiere estar cerca de alguien.
Eksploderer. Få den til at gøre det hos sine venner.|Explota. Haz que lo haga entre sus amigos.
Hun synger den samme linje, og alle omkring hende bliver stærkere.|Canta siempre el mismo verso, y todos a su alrededor se hacen más fuertes.
Afbryd sangen med et tungt slag eller en svimlende evne.|Corta la canción con un golpe pesado o una habilidad que aturda.
Den stjæler ikke for at blive rig. Den stjæler, fordi det rasler.|No roba para hacerse rico. Roba porque tintinea.
Den løber fra dig og taber guld for hvert slag. Skær vejen af.|Huye de ti y suelta oro con cada golpe. Córtale el paso.
Abbed Morvar hørte Stemmen i syv år. Så begyndte han at svare.|El abad Morvar oyó la Voz durante siete años. Luego empezó a responder.
Når klokken lyser, så stil dig der, hvor ringen ikke er.|Cuando brille la campana, ponte donde no esté el anillo.
Kharn smedede kæden, der skulle holde Stemmen fast. Han smedede den for kort.|Kharn forjó la cadena que debía sujetar a la Voz. La forjó demasiado corta.
Efter det store slag sidder hammeren fast. Det er dit øjeblik.|Tras el gran golpe, el martillo se queda clavado. Es tu momento.
Den har aldrig haft en krop før. Den lånte denne af alle, der lyttede.|Nunca había tenido cuerpo. Este lo tomó prestado de todos los que escuchaban.
Den lyver om, hvor den er. Se på gulvet, ikke på den.|Miente sobre dónde está. Mira el suelo, no a ella.
Hver rede har en moder. Denne her har aldrig forladt sin.|Cada nido tiene una madre. Esta nunca ha dejado el suyo.
Knus æggene, før de klækker.|Aplasta los huevos antes de que eclosionen.
Kong Hald tog sin hær med i graven. Ingen spurgte hæren.|El rey Hald se llevó su ejército a la tumba. Nadie preguntó al ejército.
Når han kalder på hæren, står han selv stille.|Cuando llama al ejército, él mismo se queda quieto.
Den gør alt det, du gør. Den mener det bare.|Hace todo lo que tú haces. Solo que lo hace en serio.
Den bruger dine egne evner. Du ved, hvornår de er brugt op.|Usa tus propias habilidades. Tú sabes cuándo se han agotado.
Et klokketårn, der rejste sig, da klokken faldt.|Un campanario que se levantó cuando cayó la campana.
Slå hånden, når den ligger på broen. Falder begge, falder hovedet.|Golpea la mano cuando esté sobre el puente. Si caen las dos, cae la cabeza.
Skoven døde. Roden fik ikke besked.|El bosque murió. Nadie avisó a la raíz.
Knus æggene, og bliv ikke stående på det bløde.|Aplasta los huevos y no te quedes en lo blando.
Alt det, smedjen smed væk i hundrede år, smeltet sammen og fornærmet.|Todo lo que la forja tiró en cien años, fundido y ofendido.
Han køler af, når han har spyttet. Slå brystet der.|Se enfría después de escupir. Golpéale entonces el pecho.
Mange af dem|Muchos de ellos
Fæld {0} fjender|Derrota a {0} enemigos
Navnløse nu|Ya sin nombre
Fæld {0} anførere|Derrota a {0} cabecillas
Høje fald|Grandes caídas
Fæld {0} bosser|Derrota a {0} jefes
Tårnfald|Cae la torre
Fæld {0} forskellige kæmper|Derrota a {0} gigantes distintos
Fæld en kæmpe|Derrota a un gigante
Uden at trække vejret|Sin tomar aliento
Nå en kæde på {0} slag|Alcanza una cadena de {0} golpes
Alle på én gang|Todos a la vez
Fæld {0} fjender på tre sekunder|Derrota a {0} enemigos en tres segundos
Det så jeg komme|Lo vi venir
Lav {0} perfekte parader|Haz {0} paradas perfectas
Ikke en skramme|Ni un rasguño
Fæld {0} bosser uden at blive ramt|Derrota a {0} jefes sin recibir un golpe
Fæld en boss uden at blive ramt|Derrota a un jefe sin recibir un golpe
På et hængende hår|Por un pelo
Fæld {0} bosser med under en tiendedel af dit liv tilbage|Derrota a {0} jefes con menos de un décimo de tu vida
Fæld en boss med under en tiendedel af dit liv tilbage|Derrota a un jefe con menos de un décimo de tu vida
Nogen har muret en dør til|Alguien ha tapiado una puerta
Find {0} skjulte rum|Encuentra {0} salas ocultas
Svaret er nej|La respuesta es no
Løs {0} gåder|Resuelve {0} acertijos
Kryds på kortet|Una cruz en el mapa
Grav {0} skatte op|Desentierra {0} tesoros
Sjældne bekendtskaber|Conocidos poco comunes
Fæld {0} forskellige sjældne væsner|Derrota a {0} criaturas raras distintas
Trin for trin|Grado a grado
Nå trin {0} i revnerne|Alcanza el grado {0} en las grietas
Ingen bund|Sin fondo
Nå etage {0} i det endeløse dyb|Alcanza el piso {0} del Abismo sin Fin
Pas på, den er tung|Cuidado, pesa
Spræng {0} tønder|Haz explotar {0} barriles
Storbrag|Gran estallido
Ram mindst tre fjender med samme brag {0} gange|Alcanza al menos a tres enemigos con una explosión {0} veces
Den korte vej ned|El atajo hacia abajo
Skub {0} fjender ud over kanten|Tira a {0} enemigos por el borde
Det holder nok|Seguro que aguanta
Lad en bro falde under dine fjender {0} gange|Haz caer un puente bajo tus enemigos {0} veces
Lad en bro falde under dine fjender|Haz caer un puente bajo tus enemigos
Løst murværk|Mampostería suelta
Vælt {0} søjler og mure|Derriba {0} pilares y muros
Husundersøgelse|Registro domiciliario
Smadr {0} krukker, kasser og tønder|Rompe {0} vasijas, cajas y barriles
Den orange stråle|El rayo naranja
Saml {0} legendariske ting op|Recoge {0} objetos legendarios
Saml en legendarisk ting op|Recoge un objeto legendario
Det passer sammen|Van a juego
Bær fire dele af samme sæt|Lleva cuatro piezas del mismo conjunto
Rigtigt stavet|Bien escrito
Lav {0} runeord|Crea {0} palabras rúnicas
Lav et runeord|Crea una palabra rúnica
Slidte ambolte|Yunques gastados
Forstærk udstyr {0} gange|Refuerza equipo {0} veces
Det rasler|Tintinea
Saml {0} guld op|Recoge {0} de oro
Et stykke af en kæmpe|Un trozo de gigante
Knus {0} dele af kæmper|Rompe {0} partes de gigantes
Ingen efterlades|Nadie se queda atrás
Red {0} folk til lejren|Rescata a {0} personas para el campamento
Ikke alene længere|Ya no hay soledad
Find {0} følgesvende|Encuentra a {0} compañeros
Find en følgesvend|Encuentra a un compañero
Småting er også ting|Lo pequeño también cuenta
Klar {0} sideopgaver|Completa {0} misiones secundarias
Tavshed|Silencio
Hør Stemmen holde op|Oye callar a la Voz
Hver sin dag|Día a día
Klar dagens prøve {0} gange|Supera la prueba del día {0} veces
Klar dagens prøve|Supera la prueba del día
Flere liv|Más de una vida
Hav {0} helte på niveau 10|Lleva a {0} héroes al nivel 10
Den, der læser|Quien lee, sabe
Åbn {0} sider i monsterbogen|Abre {0} páginas del bestiario
Efter toppen|Más allá de la cima
Nå mesterskab {0}|Alcanza la maestría {0}
Askefødt|Estirpe de ceniza
Lygtebærer|Portafarol
Broløber|Cruzapuentes
Klokkehører|Quien oye la campana
Navnekender|Memoria de nombres
Kæmpefælder|Matagigantes
Dybets gæst|Huésped del Abismo
Den, der bliver|Quien se queda
to evnepoint|dos puntos de habilidad
{0} egenskabspoint|{0} puntos de atributo
en legendarisk ting|un objeto legendario
to legendariske ting|dos objetos legendarios
Værn|Protección
Færd|Viaje
Held|Suerte
+3 % skade|+3 % de daño
+2 % liv|+2 % de vida
+0,5 % fart og hurtigere evner|+0,5 % de velocidad y habilidades más rápidas
+4 % flere fund og 5 % mere guld|+4 % de hallazgos y 5 % más de oro
+6 % kritisk chance|+6 % de probabilidad de crítico
35 % mere skade mod fjender, der ikke er såret endnu|35 % más de daño a enemigos que aún no están heridos
Den ultimative evne lades 30 % hurtigere|La habilidad definitiva se carga un 30 % más rápido
+3 rustning pr. niveau|+3 de armadura por nivel
Eliksirer heler 15 % mere og giver rustning i fire sekunder|Las pociones curan un 15 % más y dan armadura durante cuatro segundos
Et dræbende slag efterlader dig med 30 % liv. Højst hvert andet minut|Un golpe mortal te deja con un 30 % de vida. Como mucho cada dos minutos
+3 mana i sekundet|+3 de maná por segundo
25 % mere skade i to sekunder efter et rul|25 % más de daño durante dos segundos tras rodar
Rullet er klar 25 % hurtigere|La voltereta está lista un 25 % antes
Plads til to eliksirer mere|Espacio para dos pociones más
Anførere og bosser taber en ting mere|Los cabecillas y los jefes sueltan un objeto más
Dobbelt så stor chance for legendariske ting|Doble probabilidad de objetos legendarios
Kamp|Combate
Himlen hjalp til|El cielo echó una mano
Lad himlen ramme {0} fjender|Deja que el cielo alcance a {0} enemigos
Natarbejde|Trabajo nocturno
Fæld {0} fjender ude i natten|Derrota a {0} enemigos fuera, de noche
Morgen|Mañana
Dag|Día
Skumring|Anochecer
Det bliver lyst|Amanece
Nattens væsner går hjem|Las criaturas de la noche se van a casa
Natten falder på|Cae la noche
Fjenderne slår hårdere, men giver mere erfaring og bedre fund|Los enemigos pegan más fuerte, pero dan más experiencia y mejores hallazgos
Regn|Lluvia
Ild slukker dobbelt så hurtigt|El fuego se apaga el doble de rápido
Tordenvejr|Tormenta
Lynet slår ned, hvor ringen lyser. Lok fjenderne derhen|El rayo cae donde brilla el círculo. Atrae allí a los enemigos
Tåge|Niebla
Fjenderne ser dig først, når du er tæt på|Los enemigos no te ven hasta que estás cerca
Sne|Nieve
Fjenderne går langsommere|Los enemigos caminan más lento
Askeregn|Lluvia de ceniza
Ild brænder længere|El fuego arde más tiempo
Glødestorm|Tormenta de brasas
Gløder falder, hvor ringen lyser. Lok fjenderne derhen|Caen brasas donde brilla el círculo. Atrae allí a los enemigos
Lysende sporer|Esporas luminosas
Du får mana hurtigere tilbage|Recuperas maná más rápido
Hvil til det bliver lyst|Descansar hasta que amanezca
Hvil til det bliver nat|Descansar hasta la noche
Bålet er gået ud|El fuego se ha apagado
Bålet er tændt igen|El fuego arde de nuevo
Lysstyrke|Brillo
Udseende|Aspecto
{0} af {1} fundet. Alle dine helte deler dem.|{0} de {1} encontrados. Todos tus héroes los comparten.
Som udstyret|Igual que el equipo
Hoved|Cabeza
Dragt|Traje
Kappe|Capa
Farve|Color
Magi|Magia
Fodspor|Huellas
hoved: {0}|cabeza: {0}
dragt: {0}|traje: {0}
kappe: {0}|capa: {0}
farve: {0}|color: {0}
magi: {0}|magia: {0}
fodspor: {0}|huellas: {0}
Farver ligger i kister, i skjulte rum og hos anførere|Los colores están en cofres, en salas ocultas y con los cabecillas
Farver ligger i kister, i skjulte rum og hos anførere.|Los colores están en cofres, en salas ocultas y con los cabecillas.
Uden hjelm|Sin casco
De dødes hjelm|Casco de los muertos
Skyttens hue|Capucha del arquero
Løberens horn|Cuernos del corredor
Kultens maske|Máscara del culto
Dødemanerens horn|Cuernos del nigromante
Kongehjelmen|Casco del rey
Glødehatten|Sombrero de brasa
Den hornede hætte|Capucha con cuernos
Stemmens krone|Corona de la Voz
Åbn første side om de sjæleløse|Abre la primera página sobre los desalmados
Åbn første side om gravskytterne|Abre la primera página sobre los arqueros de tumbas
Åbn første side om gravløberne|Abre la primera página sobre los corredores de tumbas
Åbn første side om kultisterne|Abre la primera página sobre los cultistas
Åbn første side om dødemanerne|Abre la primera página sobre los nigromantes
Åbn anden side om gravvogterne|Abre la segunda página sobre los guardianes de tumbas
Fæld Kong Hald|Derrota al rey Hald
Fæld Skyggen af dig|Derrota a tu sombra
Fæld Stemmen i dybet|Derrota a la Voz del Abismo
Fæld Klokkekolossen|Derrota al Coloso de la Campana
Fæld Den gamle rod|Derrota a la Vieja Raíz
Fæld Slaggekongen|Derrota al Rey de Escoria
Fæld Æggemoderen|Derrota a la Madre de los Huevos
Rejsetøj|Ropa de viaje
Fuld dragt|Traje completo
Knogledragten|Traje de huesos
Gravridderens panser|Coraza del Caballero de la Tumba
Skyggevæverens læder|Cuero del Tejedor de Sombras
Askeheksens klæder|Ropas de la Bruja de Ceniza
Få titlen Lygtebærer|Consigue el título Portafarol
Uden kappe|Sin capa
Den lange kappe|La capa larga
Lasekappen|La capa andrajosa
Riddernes skørt|Tabardo de los caballeros
Heksens sløjfer|Lazos de la bruja
Morvars kappe|Capa de Morvar
Find tre følgesvende|Encuentra a tres compañeros
Red to folk til lejren|Rescata a dos personas para el campamento
Find fem skjulte rum|Encuentra cinco salas ocultas
Løs fire gåder|Resuelve cuatro acertijos
Midnat|Medianoche
Mos|Musgo
Ben|Hueso
Kongeguld|Oro del rey
Ravn|Cuervo
Rust|Óxido
Dybt vand|Agua profunda
Munkeviolet|Violeta de monje
Nyfalden sne|Nieve recién caída
Gløder|Brasas
Fæld 25 fjender i snevejr|Derrota a 25 enemigos bajo la nieve
Fæld 25 fjender i en glødestorm|Derrota a 25 enemigos en una tormenta de brasas
Gift|Veneno
Helligt lys|Luz sagrada
Sjæle|Almas
Stjernelys|Luz de estrellas
Spræng 25 tønder|Haz explotar 25 barriles
Nå trin 3 i revnerne|Alcanza el grado 3 en las grietas
Lav 20 perfekte parader|Haz 20 paradas perfectas
Fæld fem bosser|Derrota a cinco jefes
Fæld fem sjældne væsner|Derrota a cinco criaturas raras
Fæld 100 fjender ude i natten|Derrota a 100 enemigos fuera, de noche
Nå mesterskab 5|Alcanza la maestría 5
Aske|Ceniza
Frost|Escarcha
Sporer|Esporas
Guldstøv|Polvo de oro
Skygger|Sombras
Fæld 100 fjender på Slaggemarken|Derrota a 100 enemigos en los Campos de Escoria
Fæld 60 fjender i snevejr|Derrota a 60 enemigos bajo la nieve
Fæld 100 fjender i Den døde skov|Derrota a 100 enemigos en el Bosque Muerto
Saml 10.000 guld op|Recoge 10.000 de oro
Nå niveau 20|Alcanza el nivel 20
Sjælebinder|Atador de Almas
Høster med en lang le og rejser de fjender, der falder, til sin egen hær. Jo flere der dør, jo stærkere bliver du.|Siega con una guadaña y levanta a los caídos como su propio ejército. Cuantos más mueren, más fuerte te haces.
Knogler|Huesos
De døde|Los muertos
Knoglespyd|Lanza de hueso
Et spyd af ben, der går gennem alle på en lang linje.|Una lanza de hueso que atraviesa a todos en una larga línea.
Splintrende spyd|Lanza astillada
Hver fjende, spyddet rammer, sender tre splinter videre.|Cada enemigo alcanzado por la lanza arroja tres astillas más.
Tre spyd|Tres lanzas
Tre spyd på én gang i en smal vifte.|Tres lanzas a la vez en un abanico estrecho.
Knoglefængsel|Prisión de hueso
Ribben skyder op af jorden, holder fjenderne fast og klemmer dem.|Brotan costillas del suelo, sujetan a los enemigos y los aprietan.
Tornekrans|Corona de espinas
Knoglerne kredser om dig i syv sekunder og flår alt, de rører.|Los huesos giran a tu alrededor siete segundos y desgarran todo lo que tocan.
Sammenbrud|Derrumbe
Fængslet falder sammen til sidst og knuser alle, der er inde i det.|Al final la prisión se derrumba y aplasta a todos los que están dentro.
Slebet ben|Hueso afilado
Marvknuser|Rompetuétanos
+3 % kritisk chance og +8 % kritisk skade pr. rang.|+3 % de probabilidad de crítico y +8 % de daño crítico por rango.
Blodhøst|Cosecha de sangre
Et langt sving med leen, der heler dig for hver fjende, du rammer.|Un largo tajo de guadaña que te cura por cada enemigo golpeado.
Rund høst|Cosecha completa
Leen svinger hele vejen rundt og når længere ud.|La guadaña da una vuelta completa y llega más lejos.
Kastet le|Guadaña arrojada
Leen flyver ud, skærer alle på vejen og kommer tilbage til din hånd.|La guadaña sale volando, corta a todos a su paso y vuelve a tu mano.
Forbandelse|Maldición
Et mærke på alle i området. De tager 30 % mere skade af alt i otte sekunder.|Una marca sobre todos los de la zona. Reciben un 30 % más de daño de todo durante ocho segundos.
Livets tyv|Ladrón de vida
Når du rammer en forbandet fjende, heler du dig.|Golpear a un enemigo maldito te cura.
Smitte|Contagio
Dør en forbandet fjende, springer forbandelsen videre til alle omkring den.|Cuando muere un enemigo maldito, la maldición salta a todos los que lo rodean.
Gravens hænder|Manos de la tumba
Hænder griber op af jorden, holder fjenderne og river i dem.|Unas manos salen de la tierra, sujetan a los enemigos y los desgarran.
Massegrav|Fosa común
Graven er meget større og trækker alle ind mod midten.|La tumba es mucho más grande y arrastra a todos hacia el centro.
Vandrende grav|Tumba errante
Hænderne følger dig i otte sekunder.|Las manos te siguen durante ocho segundos.
Tykt blod|Sangre espesa
+6 % liv og 0,5 % livsdræn pr. rang.|+6 % de vida y 0,5 % de robo de vida por rango.
Rejs de faldne|Levantar a los caídos
Knoglegolem|Gólem de hueso
Ligene samles til én kæmpe, der slår i jorden og tager slagene for dig.|Los cadáveres se unen en un gigante que golpea el suelo y recibe los golpes por ti.
Blodofre|Ofrendas de sangre
Dine faldne eksploderer, når de falder igen eller tiden går ud.|Tus caídos explotan cuando vuelven a caer o se les acaba el tiempo.
Ligsprængning|Explosión de cadáver
Et lig eksploderer. Er der ingen, springer det mindre brag i fjenden selv.|Un cadáver explota. Si no hay ninguno, una explosión menor estalla en el propio enemigo.
Kædesprængning|Explosión en cadena
Dør nogen af braget, eksploderer de også.|Quien muere por la explosión también explota.
Ligdunst|Gas de cadáver
Hvert brag efterlader en grøn sky, der æder af fjenderne i fire sekunder.|Cada explosión deja una nube verde que corroe a los enemigos durante cuatro segundos.
De dødes herre|Señor de los muertos
+14 % skade fra dem, der kæmper for dig, pr. rang.|+14 % de daño de quienes luchan por ti, por rango.
Sjælehøst|Cosecha de almas
Hvert drab giver 3 liv og 3 mana, og du får 0,6 mana i sekundet, pr. rang.|Cada enemigo derrotado da 3 de vida y 3 de maná, y ganas 0,6 de maná por segundo, por rango.
Falkejæger|Halconera
Skyder hurtigt på lang afstand, lægger fælder og har en falk, der selv finder sit bytte.|Dispara rápido desde lejos, pone trampas y tiene un halcón que encuentra solo a su presa.
Bue|Arco
Fælder|Trampas
Falk|Halcón
Fem pile i en vifte.|Cinco flechas en abanico.
Søgende pile|Flechas buscadoras
Pilene drejer selv efter fjenderne.|Las flechas giran solas hacia los enemigos.
Splintpile|Flechas de esquirlas
Hver pil springer i stumper, der rammer alle tæt på.|Cada flecha se rompe en esquirlas que alcanzan a todos los que están cerca.
Gennemborer|Flecha perforante
En tung pil, der går gennem alt på sin vej.|Una flecha pesada que atraviesa todo a su paso.
Lynpil|Flecha de rayo
Hver fjende, pilen rammer, sender et lyn videre til to andre.|Cada enemigo alcanzado por la flecha lanza un rayo a otros dos.
Eksplosiv pil|Flecha explosiva
Pilen eksploderer i den første, den rammer.|La flecha explota en el primero al que alcanza.
Himmel af pile|Cielo de flechas
Pile falder tæt over et stort område.|Las flechas caen espesas sobre una gran zona.
Skyen følger med|Nube seguidora
Pilene falder omkring dig i fire sekunder, hvor du end går.|Las flechas caen a tu alrededor durante cuatro segundos, vayas donde vayas.
Brændende himmel|Cielo ardiente
Pilene brænder, og ilden bliver liggende.|Las flechas arden, y el fuego se queda en el suelo.
Stram streng|Cuerda tensa
Rolig hånd|Pulso firme
+3 % kritisk chance og +3 % angrebsfart pr. rang.|+3 % de probabilidad de crítico y +3 % de velocidad de ataque por rango.
Klingefælde|Trampa de cuchillas
En fælde, der klapper sammen om den første, der træder i den. Du kan have tre.|Una trampa que se cierra sobre el primero que la pisa. Puedes tener tres.
Frostfælde|Trampa de escarcha
Fælden fryser alle omkring den i to sekunder.|La trampa congela a todos a su alrededor durante dos segundos.
Kasteminer|Minas arrojadas
Tre små miner, der også springer af sig selv efter et øjeblik.|Tres minas pequeñas que también estallan solas al cabo de un momento.
Baglæns spring|Salto atrás
Spring væk fra fjenden, og send tre pile af sted i luften.|Salta lejos del enemigo y dispara tres flechas en el aire.
Efterladt fælde|Trampa de despedida
Der ligger en klingefælde, hvor du stod.|Donde estabas queda una trampa de cuchillas.
Dobbeltspring|Doble salto
Du kan springe to gange i træk, og du skyder hurtigere bagefter.|Puedes saltar dos veces seguidas y luego disparas más rápido.
Let til bens|Pies ligeros
Jægerens snilde|Astucia de cazadora
4 % kortere ventetid og 0,5 mana i sekundet pr. rang.|4 % menos de recarga y 0,5 de maná por segundo, por rango.
Overlever|Supervivencia
Falkens angreb|Ataque del halcón
Falken styrtdykker. Den ramte bliver mærket og tager 20 % mere skade i seks sekunder.|El halcón se lanza en picado. Su blanco queda marcado y recibe un 20 % más de daño durante seis segundos.
Falkens runde|Ronda del halcón
Falken flyver tæt om dig i seks sekunder og rammer alt, der kommer nær.|El halcón vuela muy cerca de ti durante seis segundos y golpea todo lo que se acerca.
To falke|Dos halcones
En falk mere jager med dig i 15 sekunder, og de styrter begge.|Un segundo halcón caza contigo durante 15 segundos, y los dos se lanzan en picado.
Jagtens time|La hora de la caza
Hurtigere, skarpere og lettere til bens i ti sekunder.|Más velocidad, más filo y pies más ligeros durante diez segundos.
Skyggejagt|Caza de sombras
Røg skjuler dig. Fjenderne mister dig af syne i to sekunder, og du slår 25 % hårdere.|El humo te oculta. Los enemigos te pierden de vista durante dos segundos, y golpeas un 25 % más fuerte.
Åndeflokken|Bandada de espíritus
Tre åndefalke jager med dig, så længe jagten varer.|Tres halcones espectrales cazan contigo mientras dure la caza.
Skarpe kløer|Garras afiladas
+16 % skade fra din falk pr. rang.|+16 % de daño de tu halcón por rango.
Ørneblik|Ojo de águila
Høstle|Guadaña de siega
Sjælele|Guadaña de almas
Dybets le|Guadaña del Abismo
Jagtbue|Arco de caza
Langbue|Arco largo
Dybets bue|Arco del Abismo
Dræber dit knoglespyd, eksploderer den døde.|Cuando tu lanza de hueso mata, el muerto explota.
Ligsprængning tager tre lig på én gang.|Explosión de cadáver usa tres cadáveres a la vez.
Mens knoglerne er ude, tager du 35 % mindre skade.|Mientras los huesos están fuera, recibes un 35 % menos de daño.
Hver fjende, Blodhøst rammer, giver dig 5 % mere skade i seks sekunder.|Cada enemigo golpeado por Cosecha de sangre te da un 5 % más de daño durante seis segundos.
Forbandede fjender, der dør, rejser sig og kæmper for dig i ti sekunder.|Los enemigos malditos que mueren se levantan y luchan por ti durante diez segundos.
Du kan have to faldne mere, og de slår 25 % hårdere.|Puedes tener dos caídos más, y golpean un 25 % más fuerte.
Hver pil i viften springer videre til én fjende mere.|Cada flecha del abanico salta a un enemigo más.
Gennemborer slår 25 % hårdere for hver fjende, den går igennem.|Flecha perforante golpea un 25 % más fuerte por cada enemigo que atraviesa.
Mens pilene falder, angriber du 40 % hurtigere.|Mientras caen las flechas, atacas un 40 % más rápido.
Du lægger tre klingefælder på én gang.|Colocas tres trampas de cuchillas a la vez.
Når du springer baglæns, skyder du en pil mod alle nær dig.|Al saltar atrás, disparas una flecha a todos los que tienes cerca.
Falken slår ned på tre fjender i træk.|El halcón ataca a tres enemigos seguidos.
Hvert ottende drab rejser den faldne af sig selv.|Uno de cada ocho enemigos derrotados se levanta solo para ti.
Hvert tredje skud med buen sender falken af sted.|Cada tercer disparo del arco envía al halcón.
Ti nøgne fingre|Diez dedos desnudos
Kirkegårdens ring|Anillo del camposanto
Ribbenskåben|La túnica de costillas
Hjerteblod|Sangre del corazón
Den forbandedes maske|Máscara de los malditos
Hærførerens le|Guadaña del caudillo
Fire fjedre|Cuatro resortes
Pilens øje|Ojo de la flecha
Stjernekappen|La capa de estrellas
Krybskyttens nøgle|Llave del furtivo
Den, der aldrig lander|El que nunca aterriza
Falkonerens hætte|Capucha de la halconera
Klokkerens høst|La cosecha del campanero
Klokkestrengen|La cuerda de la campana
Smeltedigelens le|Guadaña del crisol
Glødestreng|Cuerda de brasa
Den sidste høst|La última cosecha
Himlens ryg|El espinazo del cielo
Knoglepanser|Armadura de hueso
Ben vokser op omkring dig og tager slaget. Så springer panseret, og splinterne flyver ud i fjenderne.|Crecen huesos a tu alrededor y paran el golpe. Luego la armadura estalla y las astillas vuelan hacia los enemigos.
Sidespring|Paso lateral
Vig uden om slaget i sidste øjeblik. Falken slår straks ned på den, der prøvede. Skud flyver tilbage.|Esquiva el golpe en el último momento. El halcón ataca al instante a quien lo intentó. Los disparos vuelven atrás.
De dødes march|Marcha de los muertos
Ni faldne rejser sig på én gang og kaster sig over fjenderne. Efter syv sekunder eksploderer de.|Nueve caídos se levantan a la vez y se lanzan sobre los enemigos. A los siete segundos explotan.
Tusind pile|Mil flechas
Pile flyver til alle sider i tre sekunder og finder selv fjenderne, mens du løber frit.|Durante tres segundos vuelan flechas en todas direcciones y encuentran solas a los enemigos mientras corres libremente.
Blodrus|Frenesí de sangre
Stjernehimmel|Cielo estrellado
De sidste to, der faldt, rejser sig og kæmper for dig i 22 sekunder. Er der ingen lig, kommer der skeletter op af jorden.|Los dos últimos en caer se levantan y luchan por ti durante 22 segundos. Si no hay cadáveres, salen esqueletos de la tierra.
% skade fra hjælpere|% de daño de aliados
skade fra hjælpere|daño de aliados
Dine forvandlinger varer fire sekunder længere.|Tus transformaciones duran cuatro segundos más.
Når en forvandling slutter, er en tredjedel af den ultimative evne allerede fyldt.|Cuando termina una transformación, un tercio de la habilidad definitiva ya está cargado.
Når du ruller som en skikkelse, slår du jorden i stykker dér, hvor du ruller fra.|Al rodar con otra forma, destrozas el suelo en el lugar que dejas.
Hamskifterens tand|Diente del cambiaformas
Tom ham|Piel vacía
Såler uden skygge|Suelas sin sombra
Klagegenfærdet|El Espectro Doliente
Svæver hurtigt og er svær at ramme. Hvert drab giver liv.|Flota rápido y es difícil de golpear. Cada enemigo derrotado da vida.
Gennem alt|A través de todo
Far lige igennem fjenderne og skær dem alle.|Pasa justo a través de los enemigos y córtalos a todos.
Klagesang|Lamento
Et skrig, der lammer alle omkring dig.|Un grito que paraliza a todos a tu alrededor.
Høst|Cosecha
Træk fjenderne ind, og mej dem ned med ét sving. Hver, du rammer, giver liv.|Atrae a los enemigos y siégalos de un solo tajo. Cada uno que golpees da vida.
Smeltekolossen|El Coloso Fundido
Tåler næsten dobbelt så meget og slår, så jorden ryster.|Aguanta casi el doble y golpea hasta hacer temblar la tierra.
Glødende klippe|Roca ardiente
Kast en klippe, der sprænger der, hvor den rammer.|Lanza una roca que estalla donde cae.
Jordskælv|Terremoto
Tre bølger gennem jorden, hver større end den forrige.|Tres ondas por el suelo, cada una mayor que la anterior.
Hærdet skal|Coraza endurecida
Næsten intet kan skade dig i et par sekunder. Så sprænger skallen.|Casi nada puede herirte durante unos segundos. Luego la coraza estalla.
Alt, du rammer, bliver forgiftet, og giften springer videre, når nogen dør.|Todo lo que golpeas queda envenenado, y el veneno salta a otros cuando alguien muere.
Giftspyt|Escupitajo venenoso
Fem klatter gift i en vifte.|Cinco gotas de veneno en abanico.
Et spind klæber fjenderne fast til gulvet.|Una telaraña pega a los enemigos al suelo.
Udklækning|Eclosión
Fem unger kravler frem og jager for dig. De sprænger til sidst.|Cinco crías salen arrastrándose y cazan para ti. Al final explotan.
Kharns egen krop. Alt, du rammer, brænder.|El propio cuerpo de Kharn. Todo lo que golpeas arde.
Buldr frem gennem alt, og efterlad brændende jord.|Arrasa con todo a tu paso y deja el suelo ardiendo.
Økseorkan|Tormenta de hacha
Sving øksen rundt, mens du går, hvorhen du vil.|Haz girar el hacha mientras caminas adonde quieras.
Ildregn|Lluvia de fuego
Smedjens gløder falder ned over fjenderne.|Las brasas de la forja caen sobre los enemigos.
Klokkeabbeden|El Abad de la Campana
Kæmper på afstand. Hvert tredje slag er et klokkeslag.|Lucha a distancia. Cada tercer golpe es una campanada.
Klokkeslag|Campanada
Lyden kaster alle væk og lammer dem.|El sonido lanza a todos hacia atrás y los paraliza.
Rejs brødrene|Levantar a los hermanos
Fire brødre kæmper ved din side.|Cuatro hermanos luchan a tu lado.
Dommens lys|Luz del juicio
Seks søjler af lys slår ned i de nærmeste.|Seis columnas de luz caen sobre los más cercanos.
Den, der kaldte. Leen skærer på lang afstand, og alt adlyder.|La que llamaba. La guadaña corta desde lejos, y todo obedece.
Kuglespiral|Espiral de orbes
En spiral af mørke kugler ud til alle sider.|Una espiral de orbes oscuros en todas direcciones.
Stilhed|Quietud
Alt omkring dig går i stå.|Todo se detiene a tu alrededor.
Spejle|Espejos
Tre genskær med le høster sammen med dig.|Tres reflejos con guadaña siegan contigo.
Du tager deres kroppe på. Jeg gjorde det samme, dengang jeg havde en.|Te pones sus cuerpos. Yo hacía lo mismo cuando tenía uno.
Pas på. En dag passer den for godt.|Cuidado. Un día te quedará demasiado bien.
Sådan begyndte jeg også.|Así empecé yo también.
Skikkelsen tog slaget for dig|Tu forma recibió el golpe por ti
har nået trin|alcanza el rango
Ny skikkelse|Nueva forma
Du ligner dem mere, for hver af dem du fælder. Vælg en skikkelse under dine evner, hvis du tør.|Con cada uno que derrotas te pareces más a ellos. Elige una forma entre tus habilidades, si te atreves.
klagegenfærd|espectros dolientes
smeltegolemer|gólems fundidos
for at få den|para conseguirla
Varer|Dura
sekunder og længere, når du dræber. Tryk igen for at slutte med et brag.|segundos, y más si matas. Pulsa otra vez para terminar con una explosión.
Næste trin om|Siguiente rango en
drab.|enemigos derrotados.
Skikkelser tager den ultimative knaps plads, når du vælger dem.|Las formas ocupan el lugar de la habilidad definitiva cuando las eliges.
Varer {0} sekunder og længere, når du dræber.|Dura {0} segundos, y más si matas.
Tryk igen for at slutte med et brag.|Pulsa otra vez para terminar con una explosión.
Næste trin om {0} drab.|Siguiente rango en {0} enemigos derrotados.
Fæld {0} klagegenfærd for at få den: {1} af {2}|Derrota a {0} espectros dolientes para conseguirla: {1} de {2}
Fæld {0} smeltegolemer for at få den: {1} af {2}|Derrota a {0} gólems fundidos para conseguirla: {1} de {2}
Fæld {0} for at få den|Derrota a {0} para conseguirla
har nået trin {0}|alcanza el rango {0}
trin {0} af {1}|rango {0} de {1}
Vejen er skyllet væk|El camino se lo llevó el agua
Vandet trækker sig først, når Stemmen i dybet er tavs|El agua no se retirará hasta que calle la Voz del Abismo
Vejen ligger under vand|El camino está bajo el agua
Den dukker op, når Dronning Ysra er faldet|Aparecerá cuando haya caído la reina Ysra
Den druknede kyst|La Costa Ahogada
Vandet står højere, end det må.|El agua está más alta de lo que debería.
Morgenrøden|La Aurora
Et skib, der sejler videre uden hav.|Un barco que sigue navegando sin mar.
Lastrummet|La Bodega
Agterdækket|La Cubierta de Popa
Den sunkne by|La Ciudad Hundida
Tårnene stikker op af vandet igen.|Las torres vuelven a asomar del agua.
Havneporten|La Puerta del Puerto
De druknede gader|Las Calles Ahogadas
Klokkegården|El Patio de la Campana
Dronningens sal|La Sala de la Reina
Hvidvidden|El Páramo Blanco
Solen er ikke stået op i dag.|Hoy no ha salido el sol.
Ulvenes hi|La Guarida de los Lobos
Sporene går kun ind.|Las huellas solo entran.
Den blå gang|El Pasaje Azul
Hiet|La Guarida
Stjernetårnet|La Torre de las Estrellas
Ingen har bygget det.|Nadie la construyó.
Foden af tårnet|El Pie de la Torre
Linsegangen|La Galería de las Lentes
Uret i skyerne|El Reloj en las Nubes
Det lyttende rum|La Sala que Escucha
Smuglernes sidste gemme|El Último Escondite de los Contrabandistas
Den tørre lomme|La Bolsa Seca
Under kølen|Bajo la Quilla
Den sovende sprække|La Grieta Dormida
Jægerens sidste lejr|El Último Campamento del Cazador
Under isen|Bajo el Hielo
Nordlys|Aurora boreal
Druknet|Ahogado
Klippekrabbe|Cangrejo de roca
Sirene|Sirena
Ankerbærer|Portador del ancla
Rimulv|Lobo de escarcha
Isgolem|Gólem de hielo
Stjernepræst|Sacerdote de las estrellas
Kaptajn Rorik|El capitán Rorik
Fenrisungen|El Cachorro de Fenris
Dronning Ysra|La reina Ysra
Lytteren|El que Escucha
Lokket|Atraído
På ryggen!|¡Boca arriba!
Alle mand på dæk. Også dem uden ben.|Todos a cubierta. También los que no tienen piernas.
Passagerer betaler forud. Har du ikke mønt, tager jeg vejret fra dig.|Los pasajeros pagan por adelantado. ¿No tienes moneda? Entonces me quedo con tu aliento.
Han sang for mig, før jeres første sten blev lagt.|Cantaba para mí antes de que pusieran su primera piedra.
Hør, hvor stille her er. Hør det!|Escucha qué silencio hay aquí. ¡Escúchalo!
Du lugter af aske og klokkemetal. Hvad gjorde du ved ham?|Hueles a ceniza y a metal de campana. ¿Qué le hiciste?
"Hvem af os er dig?"|«¿Cuál de nosotros eres tú?»
"Bliv stille. Bliv her. Bliv min."|«Calla. Quédate. Sé parte de mí».
"Der er du. Jeg har holdt en plads."|«Ahí estás. Te guardé un sitio».
Tavs:|Silenciado:
Salt i brønden|Sal en el pozo
Smag på vandet sammen med Edda|Prueba el agua con Edda
Hør på brønden. Den plejer at tie. I nat har den skvulpet.|Escucha el pozo. Suele callar. Esta noche ha chapoteado.
Smag på vandet. Salt. Vi bor fem dage fra havet.|Prueba el agua. Sal. Vivimos a cinco días del mar.
Stemmen talte ikke kun til os. Langt ude under vandet var der én, der sang tilbage. Nu hører hun ham ikke mere, og så kommer hun selv op for at finde ham. Vejen går gennem Slaggemarken og ned til kysten.|La Voz no nos hablaba solo a nosotros. Lejos, bajo el agua, alguien le respondía cantando. Ahora ella ya no la oye y sube a buscarla en persona. El camino pasa por los Campos de Escoria y baja hasta la costa.
Tre slukkede fyr|Tres faros apagados
Tænd de tre fyr på kysten|Enciende los tres faros de la costa
Slukket fyr|Faro apagado
Hvem tænder lys på min kyst? Er det dig, der har gjort ham tavs?|¿Quién enciende luces en mi costa? ¿Fuiste tú quien lo hizo callar?
Han sang for mig hver nat i tusind år. Hvad sagde du til ham?|Cantó para mí cada noche durante mil años. ¿Qué le dijiste?
Jeg kan se fyrene helt herfra. Folk er begyndt at gå væk fra vandet i stedet for ned i det.|Veo los faros desde aquí. La gente empieza a alejarse del agua en vez de meterse en ella.
Der ligger en by derude. Den har ligget på bunden, siden længe før min oldemor blev født. Nu stikker tårnene op.|Hay una ciudad ahí fuera. Lleva en el fondo desde mucho antes de que naciera mi bisabuela. Ahora asoman las torres.
Havnefogeden|El Alcaide del Puerto
Fæld Havnefogeden ved byens port|Derrota al Alcaide del Puerto en la puerta de la ciudad
Min havnefoged. Han holdt porten lukket i tre hundrede år, og det var for jeres skyld.|Mi alcaide. Mantuvo la puerta cerrada trescientos años, y lo hizo por ustedes.
Kom så ned. Jeg vil se den, der har bragt tavsheden.|Baja, pues. Quiero ver a quien trajo el silencio.
De tre sluser|Las tres esclusas
Luk de tre sluser i de druknede gader|Cierra las tres esclusas en las Calles Ahogadas
Slusehåndtag|Palanca de la esclusa
Vandet gør ikke ondt på dem. Det holder dem sammen.|El agua no les hace daño. Los mantiene unidos.
Vi ringede også med klokker engang. Så holdt vi op. Så kom havet. Tænk over det.|Nosotros también tocábamos campanas. Luego dejamos de hacerlo. Luego vino el mar. Piénsalo.
Brønden er faldet en alen. Børnene danser omkring den.|El pozo ha bajado dos pies. Los niños bailan a su alrededor.
Men hørte du, hvad hun sagde? De holdt op med at ringe, og så kom havet. Det var ikke hende, der sendte det.|¿Pero oíste lo que dijo? Dejaron de tocar, y entonces vino el mar. No fue ella quien lo envió.
Den druknede klokke|La campana ahogada
Ring med den druknede klokke, og hold stand|Toca la campana ahogada y resiste
Den klang. Jeg havde glemt den klang.|Ese sonido. Había olvidado ese sonido.
Kom op i min sal, og sig det til mig selv. Hvorfor måtte han ikke tale mere?|Sube a mi sala y dímelo a la cara. ¿Por qué no podía seguir hablando?
Dronningen under havet|La reina bajo el mar
Fæld Dronning Ysra|Derrota a la reina Ysra
Han bad ikke om at måtte sove. Han larmede. Det var for jeres skyld.|No pedía dormir. Hacía ruido. Era por ustedes.
Han ville have en mund, så han kunne råbe højere. Noget var begyndt at lytte.|Quería una boca para poder gritar más fuerte. Algo había empezado a escuchar.
Der er noget i nord, som lytter. Det kan kun finde den, der er alene. Så længe han talte, og jeg sang, og I ringede, kunne det ikke skelne os fra hinanden.|Hay algo en el norte que escucha. Solo encuentra a quien está solo. Mientras él hablaba, yo cantaba y ustedes tocaban, no podía distinguirnos.
Nu er her helt stille. Hør selv. Det er ikke en god stilhed.|Ahora todo está en silencio. Escucha. No es un buen silencio.
Havets krone|La corona del mar
Vi ringer hver aften. Men én klokke er ikke nok mere.|Tocamos la campana cada noche. Pero una sola ya no basta.
Du har hendes krone med. Den drypper stadig.|Trajiste su corona. Aún gotea.
Havet vil altid have en, der bærer den. Det behøver ikke være dig.|El mar siempre querrá que alguien la lleve. No tienes por qué ser tú.
Giv havet kronen tilbage|Devuelve la corona al mar
Kronen synker, og for første gang i tusind år går tidevandet ud til tiden. De druknede lægger sig ned, én efter én.|La corona se hunde y, por primera vez en mil años, la marea baja a su hora. Los ahogados se acuestan, uno a uno.
Havets fred: +3 liv i sekundet for altid.|Paz del mar: +3 de vida por segundo, para siempre.
Behold kronen|Quédate la corona
Den passer. Det er næsten det værste ved den.|Te queda bien. Eso es casi lo peor de ella.
Havets magt: +8 % skade og +20 mana for altid.|Poder del mar: +8 % de daño y +20 de maná, para siempre.
Solen, der blev væk|El sol que no vino
Tal med Broder Aske om mørket|Habla con el hermano Aske sobre la oscuridad
Solen stod ikke op i morges. Jeg har siddet hele natten med vores gamle salmebog.|Esta mañana no salió el sol. Pasé toda la noche con nuestro viejo libro de salmos.
"Syng, til det bliver lyst. Syng, hvis du er alene. Den hører dem, der tier." Vi har sunget det forkert i tusind år. Det er ikke en salme. Det er en advarsel.|«Canta hasta que amanezca. Canta si no hay nadie contigo. Oye a los que callan». Lo hemos cantado mal mil años. No es un salmo. Es una advertencia.
Den tog solen. I mørke går folk hver for sig, og så er de nemme at finde.|Se llevó el sol. En la oscuridad cada uno va por su lado, y así es fácil encontrarlos.
Gå mod nord, forbi kysten. Der står et tårn derude, som ingen har bygget.|Ve al norte, más allá de la costa. Allí hay una torre que nadie construyó.
De frosne klokker|Las campanas heladas
Ring med de tre frosne klokker på Hvidvidden|Toca las tres campanas heladas del Páramo Blanco
Frossen klokke|Campana helada
"Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det."|«¿Por qué no me respondes en susurros? Todos los demás lo hicieron».
"Så er vi alene hernede."|«Entonces estamos solos aquí abajo».
Vi kan høre klokkerne helt hertil. Alle ringer med, hvad de har. Gryder, spande, Broks hammer.|Oímos las campanas desde aquí. Todos tocan con lo que tienen. Ollas, cubos, el martillo de Brok.
Det er den værste musik, jeg har hørt. Den bliver ved, til du er hjemme.|Es la peor música que he oído. Seguirá hasta que vuelvas a casa.
Stjernetyderen|La Lectora de Estrellas
Fæld Stjernetyder Ormhild på Hvidvidden|Derrota a Ormhild, la Lectora de Estrellas, en el Páramo Blanco
Stjernetyder Ormhild|Ormhild, la Lectora de Estrellas
"Vi ville bare vide, om der var nogen derude." Det sagde hun, den første nat.|«Solo queríamos saber si había alguien ahí fuera». Eso dijo la primera noche.
Hun talte ikke til mig. Men jeg hørte det.|No me hablaba a mí. Pero la oí.
Linserne|Las lentes
Vend de tre linser væk fra jorden|Aparta las tres lentes de la tierra
Stjernelinse|Lente estelar
"Når du går ned, så tæl trinene. Når du går op, så lad være."|«Cuando bajes, cuenta los escalones. Cuando subas, no lo hagas».
"Jeg savner at høre klokken."|«Echo de menos oír la campana».
Den sagde mine egne ord til dig. Dem sagde jeg ved bålet for en uge siden.|Te dijo mis propias palabras. Las dije junto al fuego hace una semana.
Den har hørt alt, hvad vi har sagt til hinanden. Så lad den også høre det her: Vi er stadig mange.|Ha oído todo lo que nos hemos dicho. Pues que oiga también esto: seguimos siendo muchos.
Træk stjerneuret op, og hold stand|Da cuerda al reloj de las estrellas y resiste
Stjerneuret|El reloj de las estrellas
Solen! Det er kun en stribe, men den er der. Børnene står på taget og råber til den.|¡El sol! Es solo una franja, pero está ahí. Los niños están en el tejado gritándole.
Tårnet er kortere nu. Den sidste etage er den, hvor den selv bor.|La torre es más corta ahora. El último piso es donde vive.
Få Lytteren til at lukke ørerne|Haz que El que Escucha deje de escuchar
"Er der nogen?"|«¿Hay alguien ahí?»
Det var det første, jeg sagde, og det var mine egne ord. Ingen svarede. Så begyndte jeg at lytte.|Fue lo primero que dije, y eran mis propias palabras. Nadie respondió. Entonces empecé a escuchar.
I var så mange på én gang. Jeg ville bare høre jer én ad gangen.|Eran tantos a la vez. Solo quería oírlos de uno en uno.
Den, der lyttede|El que escuchaba
Så det var alt. Noget, der råbte ud i mørket og aldrig fik svar.|Así que eso era todo. Algo que gritó en la oscuridad y nunca tuvo respuesta.
Det lytter stadig, meget svagt. Hvad vil du sige til det?|Aún escucha, muy débilmente. ¿Qué quieres decirle?
Fortæl den en historie|Cuéntale una historia
Du sætter dig ved bålet og begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret for at høre resten.|Te sientas junto al fuego y empiezas desde el principio: la campana de la Abadía de Ceniza ha sonado cada noche durante mil años. Lejos, en el norte, alguien contiene el aliento para oír el resto.
En, der lytter: +15 % erfaring og +20 % chance for sjældne fund for altid.|Alguien que escucha: +15 % de experiencia y +20 % de probabilidad de hallazgos raros, para siempre.
Sig ingenting|No digas nada
Du siger ikke noget. Efter lang tid lukker det sig som et øje. Natten over Askeporten er igen kun en nat.|No dices nada. Tras mucho tiempo se cierra como un ojo. La noche sobre Puerta Ceniza vuelve a ser solo una noche.
Stilhedens styrke: +10 % skade og +4 % kritisk chance for altid.|Fuerza del silencio: +10 % de daño y +4 % de probabilidad de crítico, para siempre.
En dronning under havet sang med Stemmen hver nat i tusind år. Nu er den tavs, og hun leder efter grunden.|Una reina bajo el mar cantó con la Voz cada noche durante mil años. Ahora la Voz calla, y la reina busca el motivo.
Byen holdt op med at ringe med sine klokker. Så kom havet. Det var ikke hende, der sendte det.|La ciudad dejó de tocar sus campanas. Entonces vino el mar. No fue ella quien lo envió.
Den kan kun finde den, der er alene. Stemmen, dronningen og klokkerne larmede for at gemme os alle sammen.|Solo encuentra a quien está solo. La Voz, la reina y las campanas hacían ruido para escondernos a todos.
Den har ingen egne ord. Den gentager kun det, den har hørt andre sige.|No tiene palabras propias. Solo repite lo que ha oído decir a otros.
Den bor øverst i tårnet, og den har hørt alt, hvad I har sagt ved bålet.|Vive en lo alto de la torre y ha oído todo lo que dijeron junto al fuego.
Den råbte engang ud i mørket, og ingen svarede. Nu venter den på, hvad du vil sige.|Una vez gritó en la oscuridad y nadie respondió. Ahora espera lo que vas a decir.
Told|Aduana
Der ligger tre kister på kysten, som aldrig blev fortoldet. Jeg vil gerne rette op på den fejl.|En la costa hay tres cofres que nunca pasaron por la aduana. Me gustaría corregir ese error.
Ufortoldet kiste|Cofre sin declarar
Find de ufortoldede kister|Encuentra los cofres sin declarar
Fuldt lovligt nu. Næsten.|Ahora es todo legal. Casi.
Skibsnagler|Clavos de barco
De druknede har nagler i støvlerne. Det er godt jern, som har været under vand i hundrede år. Skaf mig otte.|Los ahogados llevan clavos en las botas. Buen hierro que lleva cien años bajo el agua. Consígueme ocho.
Tag skibsnagler fra de druknede|Quita clavos de barco a los ahogados
Det ruster ikke mere. Det har rustet færdig.|Ya no se oxida. Ha terminado de oxidarse.
Forsangersken|La primera voz
Der er én, der synger for de andre under vandet. Hun synger rent. Det er derfor, de følger hende ned.|Hay una que canta para los demás bajo el agua. Canta afinada. Por eso la siguen hasta el fondo.
Nu synger de hver sin melodi. Det er meget bedre.|Ahora cada uno canta su propia melodía. Mucho mejor.
Den, der gik forrest|El que va delante
Hver flok har en, der går forrest. Jeg har jaget den ulv i elleve vintre. Jeg er for gammel til sneen nu.|Cada manada tiene uno que va delante. Llevo once inviernos cazando a ese lobo. Ya soy muy vieja para la nieve.
Elleve Vintre|Once Inviernos
Hun var smuk, ikke? Sig, at hun var smuk.|Era hermosa, ¿verdad? Dime que era hermosa.
Is i essen|Hielo en la fragua
Jeg har hørt, at isgolemer har en kerne, der ikke kan smelte. Jeg vil se, hvem der giver op først. Den eller min esse.|He oído que los gólems de hielo tienen un núcleo que no se derrite. Quiero ver quién se rinde antes. Él o mi fragua.
Tag iskerner fra isgolemer|Quita núcleos de hielo a los gólems de hielo
Uafgjort. Det er første gang.|Empate. Es la primera vez.
De, der gik først|Los que fueron primero
En lille flok munke gik mod nord for at finde solen. Det er længe siden. Læg en hånd på dem, hvis du ser dem.|Un pequeño grupo de monjes fue al norte a buscar el sol. Hace mucho de eso. Ponles una mano encima si los ves.
En frossen munk|Un monje congelado
Find munkene i sneen|Encuentra a los monjes en la nieve
De var kun en dagsrejse fra tårnet. Tak, fordi du gik resten af vejen.|Estaban a solo un día de la torre. Gracias por recorrer el resto del camino.
Det var her, han plejede at svare mig. Nu er der kun måger.|Aquí solía responderme. Ahora solo hay gaviotas.
Rorik sejlede ud for at finde ham. Han leder stadig.|Rorik zarpó para encontrarlo. Aún sigue buscando.
Tør dine fødder. Her boede fire tusind.|Límpiate los pies. Aquí vivían cuatro mil personas.
"Kom ind. Det er kun regnen."|«Entra. Es solo la lluvia».
"Stille. Den hører os."|«Silencio. Nos oye».
"Hallo? Hallo?"|«¿Hola? ¿Hola?»
Læg dig ned. Vandet bærer dig.|Acuéstate. El agua te sostiene.
Du kan blive her. Her er plads til alle.|Puedes quedarte aquí. Hay sitio para todos.
Endnu en, der tier.|Alguien más que calla.
"Mor? Er det dig?"|«¿Mamá? ¿Eres tú?»
"Det var ikke meningen, at det skulle være sådan."|«No tenía que ser así».
"Læg dig ned. Jeg skal nok sige det til dem deroppe."|«Acuéstate. Yo se lo diré a los de arriba».
Hvert femte slag sender en bølge ud foran dig, som skubber alle væk.|Cada quinto golpe lanza una ola ante ti que empuja a todos.
Et halvt sekund efter hver evne slår et ekko ned, dér hvor du stod.|Medio segundo después de cada habilidad, un eco golpea donde estabas.
Når du parerer, trækker kæder alle fjender i nærheden ind til dig.|Cuando paras un golpe, unas cadenas arrastran hacia ti a todos los enemigos cercanos.
Ysras tidevand|La marea de Ysra
Havnefogedens anker|El ancla del alcaide del puerto
Trefork af koral|Tridente de coral
Den, der høster havet|El que siega el mar
Harpens sidste streng|La última cuerda del arpa
To skår af natten|Dos esquirlas de noche
Det sidste klokkeslag|La última campanada
Stjernetyderens stav|El bastón de la lectora de estrellas
Den tavse måne|La luna callada
Buen, der lytter|El arco que escucha
Dykkerens hjelm|El casco del buzo
Rebslagerens greb|El agarre del cordelero
Rimulvens poter|Las patas del lobo de escarcha
Ringen, der svarer|El anillo que responde
Stjernetyderens øje|El ojo de la lectora de estrellas
Den gik i land for at finde nogen at holde i hånden.|Salió a tierra para encontrar a alguien a quien dar la mano.
Får den fat i dig, bliver du langsom. Slå først, eller rul fri.|Si te agarra, pierdes velocidad. Golpea primero o rueda para soltarte.
Den har boet i en rustning. Nu er den en rustning.|Vivía en una armadura. Ahora es una armadura.
Skallen holder til det meste. Et tungt slag eller en parade vender den om på ryggen.|El caparazón lo aguanta casi todo. Un golpe pesado o una parada lo pone boca arriba.
Hun synger om et sted, der er varmt. Det passer ikke.|Canta sobre un lugar cálido. No es verdad.
Ringen viser, hvor langt sangen når. Rul, når den lukker sig, så slipper den dig.|El círculo muestra hasta dónde llega el canto. Rueda cuando se cierre y te soltará.
Han kastede anker, da skibet sank. Han har ikke sluppet det siden.|Echó el ancla cuando se hundió el barco. No la ha soltado desde entonces.
Kæden flyver i en lige linje. Gå til siden, eller rul igennem den.|La cadena vuela en línea recta. Apártate o rueda a través de ella.
Flokken jager i en ring. Den, du ser, er ikke den, der springer.|La manada caza en círculo. El que ves no es el que salta.
Kommer mange på én gang, men tåler ikke meget.|Vienen muchos a la vez, pero no aguantan mucho.
En gletsjer, der huskede, at den engang var en mand.|Un glaciar que recordó que una vez fue un hombre.
Når den falder, springer den i stykker. Gå væk fra ringen.|Al caer se hace pedazos. Sal del círculo.
Han peger på en stjerne, og stjernen ser ned.|Señala una estrella, y la estrella mira hacia abajo.
Lyset følger efter dig, men det er langsommere, end du er.|La luz te sigue, pero es más lenta que tú.
Kaptajn Rorik har aldrig indrømmet, at Morgenrøden sank.|El capitán Rorik nunca ha admitido que la Aurora se hundió.
Rul gennem kæden. Lader du den ramme, står du lige foran ham.|Rueda a través de la cadena. Si te alcanza, acabas justo delante de él.
Den er kun en unge. Ingen har fundet moderen.|Es solo un cachorro. Nadie ha encontrado a la madre.
Løber den ind i en mur, har du god tid.|Si choca contra un muro, tienes tiempo de sobra.
Dronning Ysra regerede en by. Så regerede hun en havbund.|La reina Ysra gobernaba una ciudad. Luego gobernó un fondo marino.
Der er altid ét hul i bølgen. Find det, før du slår.|Siempre hay un hueco en la ola. Encuéntralo antes de golpear.
Den har hørt alt, hvad der nogensinde er sagt. Ingen har sagt noget til den.|Ha oído todo lo que se ha dicho jamás. Nadie le ha dicho nada a él.
Den slår dér, hvor du lige har stået. Bliv aldrig stående.|Golpea donde acabas de estar. No dejes nunca de moverte.
Perlekongen|El Rey de las Perlas
Han har samlet på dem hele livet. Den sidste er han selv.|Las coleccionó toda la vida. La última es él mismo.
Fimbul|Fimbul
Vinteren, før den blev til en årstid.|El invierno, antes de ser una estación.
Rustning og saltvand. Det bliver en dyr tur.|Armadura y agua salada. Este viaje va a salir caro.
De har stadig fane på tårnet. Den hænger opad i vandet.|Aún tienen una bandera en la torre. En el agua cuelga hacia arriba.
Jeg har sovet i sne før. Det gør man kun én gang.|Ya he dormido en la nieve. Eso solo se hace una vez.
Hvem bygger et tårn uden dør? Åh. Der er døren.|¿Quién construye una torre sin puerta? Ah. Ahí está la puerta.
Havet tog dem og gav dem igen. Det kender jeg godt.|El mar se los llevó y los devolvió. Sé lo que es eso.
Ingen af dem husker deres navn. Jeg har prøvet at spørge.|Ninguno recuerda su nombre. Intenté preguntar.
Kulden kan jeg ikke mærke. Det er næsten det værste.|No siento el frío. Eso es casi lo peor.
Tal lavt. Nej. Tal højt. Hele tiden.|Habla bajo. No. Habla alto. Todo el tiempo.
Her plejede vi at velsigne bådene.|Aquí bendecíamos las barcas.
Se, de havde et kapel. Bænkene er fulde.|Mira, tenían una capilla. Los bancos están llenos.
Lad os synge. Jeg mener det. Nu.|Cantemos. Lo digo en serio. Ahora.
Der står noget på væggen. Det er alt, hvad jeg har sagt i dag.|Hay algo escrito en la pared. Es todo lo que he dicho hoy.
(Den prøver at skræmme en krabbe. Krabben vinder.)|(Intenta asustar a un cangrejo. Gana el cangrejo.)
(Den går på loftet, hvor der er tørt.)|(Camina por el techo, donde está seco.)
Klik. (Den er kravlet ind under din kappe.)|Clic. (Se ha metido debajo de tu capa.)
(Den siger ingenting. Det gør den ellers altid.)|(No dice nada. Normalmente siempre lo hace.)
Et kryds på Den druknede kyst|Una cruz en la Costa Ahogada
Et kryds på Hvidvidden|Una cruz en el Páramo Blanco
Tavs: {0}|Silenciado: {0}
Valg|Decisiones
Du har ingen eliksir|No tienes ninguna poción
Guld|Oro
Halvdan|Halvdan
Signe|Signe
Agnes|Agnes
Torben|Torben
Karl|Karl
Rigmor|Rigmor
Folkene ved ovnen|La gente del horno
Passageren|La Pasajera
Lyt|Escuchar
Fra ovnen|Del horno
Røveren ved vejen|El ladrón del camino
Vent. Jeg ved godt, hvad jeg er. Men det gør ondt.|Espera. Sé lo que soy. Pero duele.
Forbind ham|Véndalo
Koster en eliksir|Cuesta una poción
Halvdan. Sådan hedder jeg. Jeg glemmer det ikke. Det her, mener jeg.|Halvdan. Así me llamo. No lo olvidaré. Esto, quiero decir.
Du brugte din eliksir på en røver.|Gastaste tu poción en un ladrón.
Halvdan stod ved vejen i Slaggemarken, da du kom. Nu bor han i lejren og passer på alles punge.|Halvdan estaba junto al camino en los Campos de Escoria cuando llegaste. Ahora vive en el campamento y cuida las bolsas de todos.
Tag hans pung|Quítale la bolsa de monedas
Min søster finder dig. Hun finder altid folk.|Mi hermana te encontrará. Siempre encuentra a la gente.
Du tog hans pung og gik.|Le quitaste la bolsa y te fuiste.
Signe ventede på dig i Den døde skov. Hun ville have sin brors pung tilbage.|Signe te esperaba en el Bosque Muerto. Quería recuperar la bolsa de su hermano.
To bure, én nøgle|Dos jaulas, una llave
To bure. Én nøgle, og den er rustet næsten igennem. Den holder til én lås.|Dos jaulas. Una llave, y está casi comida por el óxido. Aguantará para una cerradura.
Hun kan brygge|Ella sabe preparar brebajes
Tak. Jeg brygger det stærkeste, jeg kan. Det skal jo bruges til noget, at det blev mig.|Gracias. Prepararé lo más fuerte que pueda. De algo tiene que servir que haya sido yo.
Du låste Agnes ud. Nøglen knækkede.|Dejaste salir a Agnes. La llave se rompió.
Agnes brygger i lejren: +1 eliksir. Torben gik igen i Glødedybet, til du fandt ham.|Agnes prepara brebajes en el campamento: +1 poción. Torben vagó por las Brasas Profundas hasta que lo encontraste.
Han kan smede|Él sabe forjar
Jeg er stærk. Jeg kan bære. Sig, hvad jeg skal bære.|Soy fuerte. Puedo cargar. Dime qué debo cargar.
Du låste Torben ud. Nøglen knækkede.|Dejaste salir a Torben. La llave se rompió.
Torben hjælper Brok: smedjen er 15 % billigere. Agnes gik igen i Glødedybet, til du fandt hende.|Torben ayuda a Brok: la herrería es un 15 % más barata. Agnes vagó por las Brasas Profundas hasta que la encontraste.
Den gamle eg|El viejo roble
Egen lever stadig. Den er den eneste herinde, der gør.|El roble sigue vivo. Es el único aquí dentro.
Vand den|Riégalo
Et enkelt blad folder sig ud. Resten af skoven holder vejret.|Se abre una sola hoja. El resto del bosque contiene el aliento.
Du gav den gamle eg din eliksir.|Le diste tu poción al viejo roble.
Under egen står der nu altid et alter, og lysende sporer driver gennem skoven.|Ahora siempre hay un altar bajo el roble, y esporas luminosas flotan por el bosque.
Brænd den|Quémalo
Ilden tager skoven med|El fuego se llevará el bosque
Ilden springer fra træ til træ. Det hvisker ikke længere. Det skriger.|El fuego salta de árbol en árbol. Ya no susurra. Grita.
Du brændte den gamle eg.|Quemaste el viejo roble.
Den døde skov brænder stadig. Alt derinde har mistet en femtedel af sit liv.|El Bosque Muerto sigue ardiendo. Todo lo que hay en él ha perdido una quinta parte de su vida.
Vi må ikke gå. Går ilden ud, kommer han op efter os.|No podemos irnos. Si el fuego se apaga, él sube por nosotros.
Sluk ovnen|Apaga el horno
Så kan de gå|Así podrán irse
Er det sandt? Bare gå? Hvilken vej er der, hvor det ikke er varmt?|¿De verdad? ¿Irnos sin más? ¿Hacia dónde no hace calor?
Du slukkede ovnen, og de gik.|Apagaste el horno, y se fueron.
Folkene fra ovnen bor i lejren. Tre af dem fulgte med dig ned til Klokkens bund.|La gente del horno vive en el campamento. Tres de ellos bajaron contigo al Fondo de la Campana.
Tag jernet|Toma el hierro
Støv og en rune|Polvo y una runa
Nå. Så fortsætter vi. Der er jo ild endnu.|Bueno. Entonces seguimos. Todavía queda fuego.
Du tog jernet og lod ovnen brænde.|Tomaste el hierro y dejaste arder el horno.
Kharn gav dem rustning på. De stod i Glødedybet og kendte dig igen.|Kharn les puso armadura. Estaban en las Brasas Profundas y te reconocieron.
Den sidste passager|La última pasajera
Undskyld. Er det her, man venter på færgen?|Perdona. ¿Es aquí donde se espera el transbordador?
Giv hende en lygte|Dale un farol
Så kan hun finde hjem|Así podrá volver a casa
Så lys! Nu kan jeg se gaden. Jeg bor lige derhenne, under vandet.|¡Cuánta luz! Ahora veo la calle. Vivo justo allí, bajo el agua.
Du gav hende en lygte.|Le diste un farol.
Hun gik foran dig i Den sunkne by. Hvor hun har været, kan du se hele kortet.|Caminó delante de ti en la Ciudad Hundida. Por donde pasó, puedes ver todo el mapa.
Vis hende vandet|Muéstrale el agua
Der kommer ingen færge|No vendrá ningún transbordador
Nå. Det var det, jeg var bange for.|Ah. Eso me temía.
Du sagde, at der ikke kom nogen færge.|Le dijiste que no vendría ningún transbordador.
Hun lærte at synge. Hun ventede på dig i Klokkegården.|Aprendió a cantar. Te esperó en el Patio de la Campana.
Spilledåsen|La caja de música
En spilledåse på bunden af en by. Den spiller stadig, meget langsomt.|Una caja de música en el fondo de una ciudad. Aún suena, muy despacio.
Lad den spille|Déjala sonar
Byen lytter til den|La ciudad la escucha
Oppe over dig bliver der stille i gaderne. De lytter.|Por encima de ti se callan las calles. Están escuchando.
Du trak spilledåsen op og lod den stå.|Le diste cuerda a la caja de música y la dejaste allí.
De druknede i byen ser dig først, når du er tæt på. De hører efter noget andet.|Los ahogados de la ciudad no te ven hasta que estás cerca. Escuchan otra cosa.
Knus den|Rómpela
Der er perler i låget|Hay perlas en la tapa
Den sagde aldrig den sidste tone. Et sted oppe i byen rejser nogen sig.|Nunca tocó la última nota. En algún lugar de la ciudad, alguien se levanta.
Du knuste spilledåsen og tog perlerne.|Rompiste la caja de música y tomaste las perlas.
Det var Ysras. Hun havde mere liv, da du nåede op til hende, og hun gav mere fra sig.|Era de Ysra. Tenía más vida cuando llegaste a ella, y dejó más cosas.
Ulven i saksen|El lobo en el cepo
En ung rimulv sidder fast i en saks. Den knurrer, men den kigger på dine hænder.|Un joven lobo de escarcha está atrapado en un cepo. Gruñe, pero te mira las manos.
Åbn saksen|Abre el cepo
Den kan bide|Puede morder
Den slikker poten. Så kigger den på dig, længere end en ulv plejer.|Se lame la pata. Luego te mira, más tiempo de lo que suele un lobo.
Du åbnede saksen.|Abriste el cepo.
Den fulgte dig ind i Ulvenes hi og hele vejen op i tårnet.|Te siguió a la Guarida de los Lobos y hasta lo alto de la torre.
Tag skindet|Toma la piel
Det er varme støvler. Langt væk bliver der hylet, længe.|Son unas botas calientes. A lo lejos algo aúlla, durante mucho rato.
Du tog skindet og fik et par gode støvler.|Tomaste la piel y conseguiste un buen par de botas.
Fenrisungen kunne lugte støvlerne. Den havde mere liv og ventede ikke på dig.|El Cachorro de Fenris olió las botas. Tenía más vida y no te esperó.
Din egen stemme|Tu propia voz
"Er du der stadig? Svar mig. Jeg er jo bare dig."|«¿Sigues ahí? Respóndeme. Solo soy tú».
Svar den|Respóndele
Så kender den dig|Así te conocerá
"Tak. Nu ved jeg, hvordan du lyder."|«Gracias. Ahora sé cómo suenas».
Du svarede din egen stemme.|Respondiste a tu propia voz.
Dit eget billede ventede i Uret i skyerne. Men Lytteren kunne ikke længere tage dine evner fra dig.|Tu propia imagen te esperaba en el Reloj en las Nubes. Pero El que Escucha ya no podía quitarte las habilidades.
Et evnepoint|Un punto de habilidad
Linsen drejer lidt på hovedet. Så ser den væk.|La lente ladea un poco la cabeza. Luego aparta la mirada.
Du lod den spørge.|La dejaste preguntar.
Du lærte noget af stilheden. Det gjorde Lytteren også: Den tog dine evner i længere tid.|Aprendiste algo del silencio. El que Escucha también: te quitó las habilidades durante más tiempo.
Abbedens sal er stille. Der brænder lys, og der står altid et alter.|La sala del abad está en calma. Arden velas, y siempre hay un altar.
Morvars skygge går igen i Abbedens sal. Den vil have sin kraft tilbage.|La sombra de Morvar ronda la sala del abad. Quiere recuperar su fuerza.
Brok tager halv pris og nynner, når han tror, at ingen hører det.|Brok cobra la mitad y tararea cuando cree que nadie lo oye.
Brok ved det godt. Han venter på, at du selv siger det.|Brok lo sabe. Espera a que se lo digas tú.
Klokken ringer over Askeporten hver aften, når solen går ned.|La campana suena sobre Puerta Ceniza cada tarde, al ponerse el sol.
Stjernerne står tættere over Askeporten nu, og der falder flere af dem.|Las estrellas están más juntas sobre Puerta Ceniza, y caen más.
Havet er roligt. På kysten er en tredjedel af de druknede gået hjem.|El mar está en calma. En la costa, un tercio de los ahogados se ha ido a casa.
De druknede på kysten bøjer hovedet for dig. De slår kun, hvis du slår først.|Los ahogados de la costa inclinan la cabeza ante ti. Solo atacan si tú atacas primero.
Hver nat er der nogen langt mod nord, der holder vejret, når I fortæller historier.|Cada noche, muy al norte, alguien contiene el aliento mientras cuentan historias.
Natten er kun en nat. Du hører selv, hvor stille den er.|La noche es solo una noche. Escucha lo callada que está.
Jeg passer på pungene. Ja, jeg kan selv høre det.|Yo cuido las bolsas de todos. Sí, ya sé cómo suena.
Signe skriver, at jeg er blevet kedelig. Det er det pæneste, hun har skrevet.|Signe escribe que me he vuelto aburrido. Es lo más bonito que ha escrito nunca.
Hvis nogen mangler en ske, så er det ikke mig.|Si a alguien le falta una cuchara, no fui yo.
Torben havde en bror. Jeg tænker på det hver dag.|Torben tenía un hermano. Pienso en ello todos los días.
Drik det hurtigt. Det er bedst, hvis man ikke når at smage det.|Bébelo rápido. Es mejor si no te da tiempo a saborearlo.
Brok siger, at jeg slår skævt. Han siger det hver dag. Han siger det pænt.|Brok dice que golpeo torcido. Lo dice todos los días. Lo dice con cariño.
Agnes sang for mig dernede. Gennem tremmerne.|Agnes me cantaba allá abajo. A través de los barrotes.
Her er koldt om morgenen. Det er vidunderligt.|Aquí hace frío por las mañanas. Es maravilloso.
Vi vågner stadig for at passe ilden. Så husker vi det.|Aún nos despertamos para cuidar el fuego. Luego nos acordamos.
Ingen har råbt ad os i dag.|Hoy nadie nos ha gritado.
Halvdan går med dig|Halvdan camina contigo
Du ser træt ud. Jeg går med her igennem. Så er vi lige.|Tienes cara de cansancio. Te acompaño por aquí. Así quedamos en paz.
Du tog min brors pung. Nu tager jeg din.|Le quitaste la bolsa a mi hermano. Ahora te quito la tuya.
Han var ikke engang en god røver. Han var bare min bror.|Ni siquiera era un buen ladrón. Solo era mi hermano.
Agnes, der blev tilbage|Agnes, la que se quedó atrás
Torben, der blev tilbage|Torben, el que se quedó atrás
Der var kun én nøgle. Jeg har talt det efter mange gange.|Solo había una llave. Lo he contado muchas veces.
Hils Agnes. Sig, at det var i orden.|Saluda a Agnes. Dile que estuvo bien.
Hils Torben. Sig, at det var i orden.|Saluda a Torben. Dile que estuvo bien.
Vi holder trappen. Gå du ned og sluk den sidste ild.|Nosotros defendemos la escalera. Tú baja y apaga el último fuego.
Formanden fra ovnen|El capataz del horno
En af folkene ved ovnen|Alguien del horno
Det er dig med jernet. Vi husker dine støvler.|Eres tú, con el hierro. Recordamos tus botas.
Så fik vi fri alligevel.|Al final sí tuvimos el día libre.
Kom, jeg går foran. Pas på trinnet. Der er et trin.|Ven, yo voy delante. Cuidado con el escalón. Hay un escalón.
Der kom ingen færge. Så lærte jeg at synge efter den.|No vino ningún transbordador. Así que aprendí a cantarle para llamarlo.
Er det dig? Så kan jeg vist godt gå nu.|¿Eres tú? Entonces creo que ya puedo irme.
Min fader gav mig den dåse. Den kunne tre melodier.|Mi padre me regaló esa caja. Sabía tres melodías.
Et sted bag dig knaser det i sneen. Ulven fra saksen er fulgt med.|En algún lugar detrás de ti cruje la nieve. El lobo del cepo te ha seguido.
Den har allerede lugtet dine støvler.|Ya ha olido tus botas.
Dit eget billede|Tu propia imagen
"Jeg har øvet mig på dig hele natten."|«Llevo toda la noche practicando cómo ser tú».
"Så er der kun én tilbage. Hvem af os var det?"|«Entonces solo queda uno. ¿Cuál de nosotros era?»
Morvars skygge|La Sombra de Morvar
Du har noget, der er mit.|Tienes algo que es mío.
Nogen har fyldt dine flasker|Alguien ha llenado tus frascos
Nogen har lagt noget til dig ved ilden|Alguien te ha dejado algo junto al fuego
Du var dernede. Du så ham. Du behøver ikke sige noget.|Estuviste allá abajo. Lo viste. No tienes que decir nada.
Sådan ser de på dig|Así te ven
Den milde|Corazón blando
Folk lægger små gaver til dig ved ilden.|La gente te deja pequeños regalos junto al fuego.
Den hårde|Corazón duro
Fjender med under 35 % liv tager 12 % mere skade. De er bange for dig.|Los enemigos con menos del 35 % de vida reciben un 12 % más de daño. Te tienen miedo.
Midt imellem|Entre los dos
Ingen ved helt, hvor de har dig.|Nadie sabe muy bien a qué atenerse contigo.
Hård|Duro
Mild|Blando
Valg ude i verden træffer du ved at stille dig i en af de to cirkler. {0} af {1} er truffet.|En el mundo decides poniéndote en uno de los dos círculos. {0} de {1} decisiones tomadas.
Det, du har valgt|Lo que has elegido
Det er ikke glemt.|No se ha olvidado.
Du har ikke truffet nogen store valg endnu.|Aún no has tomado grandes decisiones.
+{0} støv|+{0} de polvo
Spring over|Saltar
Næste|Siguiente
Spring slutningen over|Saltar el final
Korte filmscener|Escenas cortas
Se slutningen igen|Ver el final otra vez
Slutningen kan ses igen hjemme i lejren.|Puedes volver a ver el final en el campamento.
Han lånte dybet en klokke. Det beholdt hans mund.|Le prestó una campana al Abismo. El Abismo se quedó con su boca.
Broks bror. Han lovede sig selv, at det kun var for en tid.|El hermano de Brok. Se prometió que solo sería por un tiempo.
Den har kaldt på dig fra den første nat|Te llama desde la primera noche
Færgen sejler stadig. Den tager bare ingen med hjem.|El transbordador aún navega. Solo que no lleva a nadie a casa.
Hun sang, så noget værre ikke skulle høre jer|Cantaba para que algo peor no los oyera
Vinteren har fået tænder|Al invierno le han salido dientes
Den løfter hovedet. Sneen holder op med at falde.|Levanta la cabeza. La nieve deja de caer.
Den har hørt alt, hvad du har sagt ved bålet|Ha oído todo lo que dijiste junto al fuego
Den bar klokken op ad skrænten og fik aldrig lov at hvile|Subió la campana por la ladera y nunca lo dejaron descansar
Den er ældre end skoven, den holder fast i|Es más vieja que el bosque al que se aferra
Alt det, Kharn smed væk|Todo lo que Kharn tiró
De døde på Gravmarken ligger stille nu. Nogen har plantet noget mellem stenene.|Los muertos de los Campos de Tumbas yacen quietos ahora. Alguien ha plantado algo entre las piedras.
På Gravmarken er der stadig fodspor om morgenen. De går samme vej som dig.|En los Campos de Tumbas aún hay huellas por la mañana. Van por el mismo camino que tú.
Halvdan går vejen igennem hver aften med en lygte, hvis nogen er faret vild.|Halvdan recorre el camino cada noche con un farol, por si alguien se ha perdido.
Huset ved vejen er tomt. Folk siger, at der boede to søskende.|La casa junto al camino está vacía. Dicen que vivían allí dos hermanos.
Den gamle eg har fået blade. Børnene har talt dem. Der er syv.|El viejo roble tiene hojas. Los niños las han contado. Hay siete.
Den døde skov brænder stadig. Man kan se den fra muren om natten.|El Bosque Muerto sigue ardiendo. De noche se ve desde la muralla.
I Den døde skov er det første græs kommet op. Ingen tør træde på det.|En el Bosque Muerto ha brotado la primera hierba. Nadie se atreve a pisarla.
Ovnene på Slaggemarken er kolde, og der bor svaler i den største.|Los hornos de los Campos de Escoria están fríos, y en el más grande viven golondrinas.
Ovnene på Slaggemarken brænder endnu. Ingen siger højt, hvem der passer dem.|Los hornos de los Campos de Escoria siguen ardiendo. Nadie dice en voz alta quién los cuida.
Slaggen er størknet. Man kan gå over den nu, hvis man går hurtigt.|La escoria se ha endurecido. Ya se puede cruzar, si caminas rápido.
Havet går ud og kommer igen, som det skal. De druknede er gået hjem.|El mar se va y vuelve, como debe ser. Los ahogados se han ido a casa.
Havet gør, hvad du siger. Det spørger hver morgen.|El mar hace lo que dices. Pregunta cada mañana.
Nede i gaderne under vandet brænder der én lygte.|Abajo, en las calles bajo el agua, arde un solo farol.
Når vinden er rigtig, kan man høre en kvinde synge ude fra molen.|Cuando el viento es favorable, se oye cantar a una mujer en el muelle.
På Hvidvidden løber en ung ulv foran sit eget spor. Den ser sig tilbage efter dig.|En el Páramo Blanco, un lobo joven corre por delante de su propio rastro. Mira atrás para buscarte.
På Hvidvidden hyler de, når du går forbi. De kender støvlerne.|En el Páramo Blanco aúllan cuando pasas. Conocen las botas.
Navnet passer på Hvidvidden igen. Sneen var grå, så længe nogen kan huske.|El Páramo Blanco vuelve a merecer su nombre. La nieve era gris desde que se tiene memoria.
De rejser en statue på pladsen. Den ligner dig, og navnet på soklen er dit.|Levantan una estatua en la plaza. Se parece a ti, y el nombre del pedestal es el tuyo.
Somme tider, når du taler, er der lidt for længe stille bagefter. Som om nogen nikker.|A veces, cuando hablas, después hay silencio un poco más de la cuenta. Como si alguien asintiera.
Du taler ikke højt med dig selv mere. Det gør ingen, der har været deroppe.|Ya no hablas contigo en voz alta. Nadie que haya estado allá arriba lo hace.
Agnes dækker op til to hver aften. Torbens plads står tom, og hun taler ikke om nøglen.|Agnes pone la mesa para dos cada noche. El lugar de Torben queda vacío, y ella no habla de la llave.
Torben dækker op til to hver aften. Pladsen over for ham står tom, og han taler ikke om nøglen.|Torben pone la mesa para dos cada noche. El lugar frente a él queda vacío, y él no habla de la llave.
Brok nynner igen. Det er altid den samme sang, og den er til to.|Brok vuelve a tararear. Es siempre la misma canción, y es para dos.
Brok spørger ikke. Han hamrer bare lidt hårdere, når du går forbi.|Brok no pregunta. Solo martillea un poco más fuerte cuando pasas.
Klokken ringer hver aften. Nu betyder det bare, at der er mad.|La campana suena cada noche. Ahora solo significa que está lista la cena.
Klokken over porten har ingen knebel mere. Børnene tæller stjerneskud i stedet.|La campana sobre la puerta ya no tiene badajo. Los niños cuentan estrellas fugaces en su lugar.
Du begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret.|Empiezas desde el principio: la campana de la Abadía de Ceniza ha sonado cada noche durante mil años. Muy al norte, alguien contiene el aliento.
Nogen spørger, hvad der skete deroppe. Du lægger en gren på bålet og siger ingenting.|Alguien pregunta qué pasó allá arriba. Echas una rama al fuego y no dices nada.
Der er altid en plads til dig ved ilden, og den er altid den varmeste.|Siempre hay un sitio para ti junto al fuego, y siempre es el más cálido.
De rykker lidt til side, når du sætter dig. Så rykker de tilbage igen.|Se apartan un poco cuando te sientas. Luego vuelven a acercarse.
Der er en plads til dig ved ilden. Den har været der hele tiden.|Hay un sitio para ti junto al fuego. Estuvo ahí todo el tiempo.
Niveau {0}, {1} fældet, {2} minutter i dybet|Nivel {0}, {1} derrotados, {2} minutos en el Abismo
Læs historien højt|Leer la historia en voz alta
Indtalte stemmer|Voces grabadas
Stemmer|Voces
Din helt, fortælleren, folkene i lejren og de store fjender taler engelsk. Teksten på skærmen følger spillets sprog.|Tu héroe, el narrador, la gente del campamento y los grandes enemigos hablan en inglés. El texto en pantalla sigue el idioma del juego.
Telefonens egen stemme læser, mens du spiller.|La voz de tu teléfono lee mientras juegas.
Sæt dig. Jeg fortæller, mens du slås.|Siéntate. Yo cuento mientras tú luchas.
Udmattet!|¡Agotado!
Fortryd|Deshacer
Gør til app|Convertir en app
1. Tryk på Del i Safari. Den kan ligge under de tre prikker.|1. Toca Compartir en Safari. Puede estar en los tres puntos.
2. Vælg Føj til hjemmeskærm, og tryk Tilføj.|2. Elige Añadir a pantalla de inicio (o Agregar a inicio) y confirma.
3. Åbn DREADKNELL fra det nye ikon.|3. Abre DREADKNELL desde el nuevo icono.
Åbn browserens menu, og vælg Føj til startskærm eller Installer app. Åbn så DREADKNELL fra det nye ikon.|Abre el menú del navegador y elige Añadir a pantalla de inicio o Instalar app. Luego abre DREADKNELL desde el nuevo icono.
Ny|Nuevo
Ny figur|Nueva figura
Heltene, deres våben, falken, bosserne og de fleste monstre, folk og ting i verden er lavet til spillet med Meshy, og stemmerne er lavet med ElevenLabs.|Los héroes, sus armas, el halcón, los jefes y la mayoría de los monstruos, la gente y las cosas del mundo se hicieron para el juego con Meshy, y las voces con ElevenLabs.
Fallen Paladin in Corrupted Black Plate Armor|Fallen Paladin in Corrupted Black Plate Armor
Monstre|Monstruos
Lyde, musik, overflader, bevægelser, skrifter og kode fra andre står med navn i licenserne.|Los sonidos, la música, las superficies, los movimientos, las fuentes y el código de otros figuran en las licencias.
Læs alle licenser|Leer todas las licencias
Licenser|Licencias
Licenserne kunne ikke hentes. Prøv igen med net.|No se pudieron cargar las licencias. Inténtalo de nuevo con conexión.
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
Legendarisk|Legendario
Blodsmag|Sabor a sangre
Rasende|Furia
Ustoppelig|Imparable
Dødens høst|Cosecha de la muerte
{0} drab|{0} derrotados
Så det er dig, de hvisker om dernede. Jeg tager dit hoved med hjem.|Así que de ti susurran allá abajo. Me llevo tu cabeza a casa.
Stå stille. Så går det hurtigt.|No te muevas. Así será rápido.
De andre er bange for dig. Jeg ville se hvorfor.|Los demás te temen. Quería ver por qué.
Du slog {0} ihjel. Vi lå i samme grav.|Mataste a {0}. Yacíamos en la misma tumba.
Kan du huske mig? Jeg kan huske dig.|¿Te acuerdas de mí? Yo me acuerdo de ti.
Det, du skar i mig, er groet skævt sammen. Se selv.|Lo que me cortaste sanó torcido. Míralo bien.
Jeg har øvet mig, siden vi sås.|He practicado desde que nos vimos.
Du lå så stille sidst. Læg dig igen.|La última vez no te movías nada. Acuéstate otra vez.
Jeg har slået dig ihjel én gang. Det er nemmere anden gang.|Ya te maté una vez. La segunda es más fácil.
Du gik midt i det hele. Det gør man ikke.|Te fuiste en plena pelea. Eso no se hace.
Løb du fra mig? Jeg fandt dig igen.|¿Huiste de mí? Te encontré otra vez.
Jeg er færdig med at løbe. En af os bliver her.|Se acabó el correr. Uno de los dos se queda aquí.
Ikke i dag. Men nu ved jeg, hvordan du slår.|Hoy no. Pero ahora sé cómo golpeas.
Vi er ikke færdige.|No hemos terminado.
Godt. Jeg kommer igen, når det er mørkt.|Bien. Volveré cuando oscurezca.
Læg dig ned. Sådan.|Acuéstate. Eso es.
Jeg troede, du var større.|Creía que eras más grande.
Husk mit navn. Det er alt.|Recuerda mi nombre. Eso es todo.
Så blev det dig. Godt.|Así que fuiste tú. Bien.
{0} er tilbage|{0} ha vuelto
Stærkere end sidst|Más fuerte que la última vez
Stærkere end nogensinde|Más fuerte que nunca
{0} slap væk|{0} ha escapado
Den har lært dig at kende|Ha aprendido a conocerte
{0} er besejret|{0} ha caído
Den kommer ikke igen|No volverá
Hjemvendt|De vuelta
Kommet hjem|En casa de nuevo
Bygger op igen|Reconstruyendo
Omrejsende købmand|Mercader ambulante
Se varerne|Ver la mercancía
Varer fra vejen|Mercancías del camino
Der er du!|¡Ahí estás!
Godt at se dig.|Me alegro de verte.
Kom og få varmen.|Ven a calentarte.
Pas på dig selv.|Cuídate.
Det er den, der ryddede her!|¡Tú eres quien limpió este lugar!
Vi gik herfra med det, vi kunne bære. Nu bærer vi det hjem igen.|Nos fuimos con lo que podíamos cargar. Ahora lo traemos de vuelta a casa.
I går var her kun knogler. I dag er her suppe.|Ayer aquí solo había huesos. Hoy hay sopa.
Børnene tør sove igen. Det gør jeg også næsten.|Los niños se atreven a dormir otra vez. Yo también, casi.
Vi har tændt ild. Kan den ses langt væk? Godt. Så ved de, at vi er her.|Hemos encendido un fuego. ¿Se ve desde lejos? Bien. Así sabrán que estamos aquí.
Min far er begravet lige derovre. Han blev liggende denne gang.|Mi padre está enterrado ahí mismo. Esta vez se quedó en su sitio.
Man glemmer, hvordan stilhed lyder. Den er god.|Uno olvida cómo suena el silencio. Es bueno.
Der kommer stadig nogle af dem om natten. Men de er færre.|Todavía vienen algunos por la noche. Pero son menos.
Jeg så dig slås. Jeg stod bag en sten. Jeg kommer til at fortælle det bedre, end det var.|Te vi pelear. Estaba detrás de una piedra. Lo contaré mejor de lo que fue.
Vi samler brædder og sten. Det kan blive til et tag inden vinteren.|Juntamos tablas y piedras. Quizá sea un techo antes del invierno.
Her stinker stadig af ham. Men døren er åben.|Aquí todavía apesta a él. Pero la puerta está abierta.
Vi troede, stedet var tabt. Det var det også.|Creíamos que este lugar estaba perdido. Y lo estaba.
{0} gik forbi i nat. Den spurgte efter dig.|{0} pasó por aquí anoche y preguntó por ti.
Her. Det er ikke meget. Det er dit alligevel.|Toma. No es mucho. Aun así es tuyo.
{0} af {1} steder er fri|{0} de {1} lugares son libres
Folk er på vej hjem|La gente vuelve a casa
Bag dig bliver der tændt en ild. Nogen har holdt øje med dig.|Detrás de ti se enciende un fuego. Alguien te estaba observando.
Varer! Ærlige varer!|¡Mercancías! ¡Mercancías honradas!
Sandstorm|Tormenta de arena
Ingen kan se langt. Heller ikke dem|Nadie ve lejos. Ellos tampoco
Noget kommer ud af stormen|Algo sale de la tormenta
Stormen lægger sig|La tormenta amaina
Den har gravet noget frem|Ha desenterrado algo
Baghold|Emboscada
De lå og ventede på dig|Te estaban esperando
Du brød bagholdet|Rompiste la emboscada
Ikke nu. Du har selskab.|Ahora no. Tienes compañía.
Kom nærmere. Jeg har kun én vare. Det er dig.|Acércate. Solo tengo una mercancía. Tú.
Alt er til salg. Også dig.|Todo está en venta. Tú también.
Du spurgte ikke, hvad det koster.|No preguntaste cuánto cuesta.
Den falske købmand|El falso mercader
Den falske købmand er faldet|El falso mercader ha caído
Varerne var ægte nok|La mercancía sí era auténtica
Vibration ved store slag|Vibración con golpes fuertes
Holder pause, mens batterispareren er tændt.|En pausa mientras el ahorro de batería está activado.
Vejen til Askeporten|El camino a Puerta Ceniza
Følg vejen op til lejren|Sigue el camino que sube al campamento
Vejen op|El camino de subida
Bag den gamle port|Tras la vieja puerta
Udsigten|El mirador
Under lejren|Bajo el campamento
Gå bare. Jeg ved, hvor vejen ender.|Ve, ve. Sé dónde acaba el camino.
Stemmen ser dig gennem dem.|La Voz te ve a través de ellas.
Han så, hvordan Stemmen kom op.|Vio cómo subió la Voz.
De druknede spærrer vejen, til de får fred.|Los ahogados cierran el paso hasta que hallen la paz.
Klangen kan måske holde Stemmen nede.|Su sonido quizá contenga a la Voz.
Han gav Stemmen klokkens knebel.|Le dio a la Voz el badajo de la campana.
Brok kan se, hvem der har smedet den.|Brok sabrá quién lo forjó.
De leder folk i ring, så ingen når smedjen.|Hacen que la gente camine en círculos para que nadie llegue a la forja.
Han taler for Stemmen og vogter vejen.|Habla por la Voz y vigila el camino.
De viser, hvad Kharn smeder dernede.|Muestran lo que Kharn forja allá abajo.
De spærrer vejen ned til Kharn.|Cierran el paso hacia Kharn.
Han smeder en mund til Stemmen.|Está forjando una boca para la Voz.
Du bærer knebelen. Nu vil den tale gennem dig.|Llevas el badajo. Ahora quiere hablar a través de ti.
Få Stemmen til at tie. Du bærer knebelen. Nu vil den tale gennem dig.|Haz callar a la Voz. Llevas el badajo. Ahora quiere hablar a través de ti.
Noget ude i havet svarer Stemmen.|Algo en el mar responde a la Voz.
Uden lys går folk ud i vandet.|Sin luz, la gente se mete en el agua.
Han holder den druknede by lukket.|Mantiene cerrada la ciudad ahogada.
Vandet holder de druknede fast.|El agua retiene a los ahogados.
Klangen kan få dronningen til at huske.|Su sonido puede hacer recordar a la reina.
Havet stiger, så længe hun kalder.|El mar sube mientras ella llama.
Solen stod ikke op i morges.|Esta mañana no salió el sol.
Lytteren tager kun den, der er alene.|El que Escucha solo se lleva a quien está solo.
Hun åbnede døren for det, der lytter.|Ella abrió la puerta a lo que escucha.
Gennem dem hører den alt, hvad I siger.|A través de ellas oye todo lo que dicen.
Uret kan få solen op igen.|El reloj puede hacer que vuelva el sol.
Mørket varer, så længe den lytter.|La oscuridad durará mientras escuche.
Døren giver sig ikke|La puerta no cede
Den ser dig gennem de sorte lys. Sluk dem først|Te ve a través de las velas negras. Apágalas primero
Vejen er spærret|El camino está cerrado
Den åbner sig, når de sorte lys er slukket|Se abre cuando se apaguen las velas negras
Du kom op af sandet. Du er den første i syv nætter.|Saliste de la arena. Nadie lo había hecho en siete noches.
Jeg ringede med klokken, før jeg blev blind. Nu tier den, og noget taler gennem de døde. Vi kalder det Stemmen.|Yo tocaba la campana antes de quedarme ciega. Ahora calla, y algo habla a través de los muertos. Lo llamamos la Voz.
Den ser os gennem tre sorte lys ude på Gravmarken. Sluk dem, før den finder herind.|Nos ve a través de tres velas negras en los Campos de Tumbas. Apágalas antes de que encuentre cómo entrar aquí.
Hvad er der sket?|¿Qué ha pasado?
Du rører ikke mine lys. Du slår bare. Så lærer jeg dig at kende på larmen.|No tocas mis velas. Solo golpeas. Te conoceré entonces por el ruido.
Vejene er åbne|Los caminos están abiertos
Der er huler, fremmede og folk, der har brug for dig|Hay cuevas, forasteros y gente que te necesita
Tak. Det var ikke mig, der talte. Den låner os, når vi er døde.|Gracias. No era yo quien hablaba. Nos toma prestados cuando estamos muertos.
Den ligger under klostret. Så længe klokken ringede, kunne vi ikke høre den.|Yace bajo la abadía. Mientras sonaba la campana, no podíamos oírla.
Den leder efter én, der stadig trækker vejret. Den har spurgt os alle om dig.|Busca a alguien que aún respire. Nos ha preguntado a todos por ti.
En befriet død|Un muerto liberado
Tre lys, sagde hun. Hun har aldrig set dem. Det er mig, der har set hende.|Tres velas, dijo ella. Nunca las ha visto. Soy yo quien la ha visto a ella.
Den låner de dødes stemmer. Den ligger under klostret, og den leder efter dig.|Toma prestadas las voces de los muertos. Yace bajo la abadía y te busca.
Den tavse klokke|La campana callada
Edda ved porten|Edda en la puerta
Folk i lejren har brug for hjælp, når de tre lys er slukket.|La gente del campamento necesitará ayuda cuando se apaguen las tres velas.
Gå ud ad porten til Gravmarken|Sal por la puerta a los Campos de Tumbas
i hvert slag|con cada golpe
så meget kan du tåle|es lo que aguantas
stopper {0} % af skaden|detiene el {0} % del daño
{0} % af vejen til niveau {1}|{0} % del camino al nivel {1}
{0} % af vejen til næste mesterpoint|{0} % del camino al siguiente punto de maestría
Fordel selv|Repartir a mano
Helten bliver stærkere af sig selv, hver gang du stiger i niveau.|El héroe se hace más fuerte solo cada vez que subes de nivel.
Alle egenskabspoint er brugt|Todos los puntos de atributo están gastados
egenskabspoint|puntos de atributo
egenskabspoint tilbage|punto de atributo por gastar
Tag alle point tilbage|Recuperar todos los puntos
+3 egenskabspoint|+3 puntos de atributo
evnepoint. Vælg en evne, der lyser|punto de habilidad. Elige una habilidad que brille
evnepoint. Vælg evner, der lyser|puntos de habilidad. Elige habilidades que brillen
Ingen evnepoint lige nu|Ningún punto de habilidad por ahora
Ingen evnepoint lige nu. Du får ét på niveau {0}|Ningún punto de habilidad por ahora. Recibirás uno en el nivel {0}
Forbedr for 1 point|Mejorar por 1 punto
Lær for 1 point|Aprender por 1 punto
Køb|Comprar
Sælg|Vender
Eliksirer|Pociones
Eliksir|Poción
Dagens fund|Hallazgo del día
Ukendt ting|Objeto desconocido
Solgt. Der kommer et nyt i morgen|Vendido. Mañana habrá uno nuevo
Du mangler {0} guld|Te faltan {0} de oro
Tasken er fuld. Sælg noget først|La bolsa está llena. Vende algo primero
Køb og tag på for {0} guld|Comprar y equipar por {0} de oro
Kun køb|Solo comprar
Du ser først, hvad det er, når du har betalt. Det kan være alt fra almindeligt til legendarisk.|Solo ves qué es después de pagar. Puede ser cualquier cosa, de común a legendaria.
Den er din. Der kommer et nyt fund i morgen.|Es tuyo. Mañana habrá un nuevo hallazgo.
Tryk på en vare for at se den. Grøn pil betyder, at den er bedre end det, du har på.|Toca un objeto para verlo. Una flecha verde significa que es mejor que lo que llevas.
Dagens fund er en legendarisk ting, som skifter hver dag.|El hallazgo del día es un objeto legendario que cambia cada día.
Der er nye varer, hver gang du er steget i niveau.|Hay mercancía nueva cada vez que subes de nivel.
Sælg alt skrammel for {0} guld|Vender todos los trastos por {0} de oro
Du har intet skrammel|No tienes trastos
Én ting.|Un objeto.
{0} ting.|{0} objetos.
Det, der er bedre end dit eget, bliver aldrig solgt.|Lo que es mejor que lo tuyo nunca se vende.
Tasken er tom.|La bolsa está vacía.
Sælg for {0} guld|Vender por {0} de oro
Tryk på en ting for at se den og sælge den alene. Tallet under tingen er prisen.|Toca un objeto para verlo y venderlo por separado. El número de abajo es el precio.
Når du sælger udstyr, får du også lidt jernstøv, som Brok bruger i smedjen.|Al vender equipo recibes también un poco de polvo de hierro, que Brok usa en la herrería.
Giver {0} % af dit liv og {1} % af din mana med det samme.|Devuelve al instante el {0} % de tu vida y el {1} % de tu maná.
Dit bælte|Tu cinturón
Bæltet er fyldt.|El cinturón está lleno.
Fyld bæltet for {0} guld|Llenar el cinturón por {0} de oro
Køb {0} for {1} guld|Comprar {0} por {1} de oro
Her gør dit guld dig stærkere. Vælg dit yndlingsudstyr.|Aquí tu oro te hace más fuerte. Elige tu equipo favorito.
Akt {0}|Acto {0}
Akt {0}: {1}|Acto {0}: {1}
Mere at finde|Más por descubrir
Der er nu fremmede og hemmeligheder i {0}|Ahora hay forasteros y secretos en {0}
De druknede|Los ahogados
Den lange nat|La larga noche
Stemmen er tavs. Nu stiger havet, og noget derude leder efter den.|La Voz calla. Ahora sube el mar, y algo ahí fuera la busca.
Havet har lagt sig. Men i morges stod solen ikke op.|El mar se ha calmado. Pero esta mañana no salió el sol.
De døde herude taler alle med den samme stemme.|Los muertos de aquí hablan todos con la misma voz.
Munkene ringede med klokken her. Nu er den tavs, og abbeden lukker ingen ind.|Aquí los monjes tocaban la campana. Ahora calla, y el abad no deja entrar a nadie.
Noget har lagt æg under det gamle kapel.|Algo ha puesto huevos bajo la vieja capilla.
Stemmen får folk til at gå i ring herude. Smedjen ligger på den anden side.|Aquí la Voz hace que la gente camine en círculos. La forja está al otro lado.
En konge ligger begravet her. Han ligger bare ikke stille.|Aquí yace un rey. Solo que no yace quieto.
Ingen historie og ingen bund. Gå, så langt du tør.|Sin historia y sin fondo. Llega tan lejos como te atrevas.
Her løb smedjen over. Porten ned til Kharn er for enden af vejen.|Aquí se desbordó la forja. La puerta que baja a Kharn está al final del camino.
Glasset husker alle, der går forbi. Også dig.|El cristal recuerda a todos los que pasan. A ti también.
Brok og Kharns gamle smedje. I bunden smeder Kharn en mund til Stemmen.|La vieja forja de Brok y Kharn. En el fondo, Kharn forja una boca para la Voz.
Her ligger Stemmen. Den vil tale gennem den knebel, du bærer.|Aquí yace la Voz. Quiere hablar a través del badajo que llevas.
Havet stiger hver nat, og de druknede går i land.|El mar sube cada noche, y los ahogados salen a tierra.
Skibet sank for længe siden. Kaptajnen har ikke opdaget det.|El barco se hundió hace mucho. El capitán no se ha dado cuenta.
Byen lå på havets bund. Dronning Ysra har løftet den op for at lede efter Stemmen.|La ciudad estaba en el fondo del mar. La reina Ysra la levantó para buscar a la Voz.
Her er nat hele døgnet. Det, der lytter, tager dem, der går alene.|Aquí es de noche todo el día. Lo que escucha se lleva a quien camina solo.
Flokken kommer herfra. Den største er stadig kun en unge.|La manada viene de aquí. El más grande aún es un cachorro.
Øverst bor Lytteren. Den hører alt, hvad du siger.|En lo más alto vive El que Escucha. Oye todo lo que dices.
Her synger fuglene stadig. Ingen har fortalt dem om Stemmen.|Aquí los pájaros aún cantan. Nadie les ha hablado de la Voz.
Under den ældste eg gror der noget, som ikke er et træ.|Bajo el roble más viejo crece algo que no es un árbol.
Mosen giver aldrig noget tilbage. Men den husker det hele.|El pantano nunca devuelve nada. Pero lo recuerda todo.
Kroen sank en vinternat. Gæsterne sidder her endnu og venter på maden.|La posada se hundió una noche de invierno. Los huéspedes siguen sentados esperando la cena.
Sandet dækkede en by, et folk og en sol. Solen brænder stadig dernede.|La arena cubrió una ciudad, un pueblo y un sol. El sol sigue ardiendo allá abajo.
Trappen går ned, og varmen kommer nedefra.|La escalera baja, y el calor viene de abajo.
Alle døre er låst indefra. Ingen svarer, når du banker.|Todas las puertas están cerradas por dentro. Nadie responde cuando llamas.
Borgmesteren holder stadig møde. Første punkt er dig.|El alcalde sigue en reunión. El primer punto eres tú.
Stien er smal, og bjerget lytter. Træd varsomt.|El sendero es estrecho y la montaña escucha. Pisa con cuidado.
Hver krystal holder på en tone. Nogen er begyndt at slå dem i stykker.|Cada cristal guarda una nota. Alguien ha empezado a romperlos.
Det store sand|El Gran Arenal
Et hav uden vand.|Un mar sin agua.
Det begravede soltempel|El Templo del Sol Enterrado
De svøbtes sal|La Sala de los Amortajados
Solens grav|La Tumba del Sol
Sandsvøbt|Amortajado de arena
Skarabæ|Escarabajo
Solpræst|Sacerdote del sol
Sandgolem|Gólem de arena
Solkongen Amrek|Amrek, el Rey Sol
Skorpionens hul|El Agujero del Escorpión
Den tørre brønd|El Pozo Seco
Karavanens sidste nat|La Última Noche de la Caravana
I har glemt mit navn. Solen har ikke.|Ustedes olvidaron mi nombre. El sol no.
Hvem lukker nat ind i min grav?|¿Quién deja entrar la noche en mi tumba?
Amrek lod sig begrave med solen, så ingen andre kunne få den.|Amrek se hizo enterrar con el sol para que nadie más pudiera tenerlo.
Strålerne går i lige linjer. Stil dig mellem dem.|Los rayos van en línea recta. Ponte entre ellos.
Karavanen|La caravana
Min bror førte en karavane ind i sandet med tre vandsække og alt for godt humør. Find det, der er tilbage. Jeg vil helst vide det.|Mi hermano llevó una caravana a la arena con tres odres de agua y demasiado buen humor. Encuentra lo que quede. Prefiero saberlo.
En vandsæk|Un odre de agua
Find karavanens vandsække|Encuentra los odres de la caravana
De var tomme. Så nåede de da at drikke. Tak.|Estaban vacíos. Al menos llegaron a beber. Gracias.
Solens guld|El oro del sol
En konge dernede gik i graven med solen på hovedet. Det er ikke guld. Det er noget, der er varmere. Jeg vil se, om han kan undvære den.|Allá abajo un rey se fue a la tumba con el sol en la cabeza. No es oro. Es algo más caliente. Quiero ver si puede prescindir de él.
Gravens vogter|Guardián de la tumba
Se, den gløder stadig. Den må du have med i essen.|Mira, aún brilla. Eso irá bien en la fragua.
Et kryds på Det store sand|Una cruz en el Gran Arenal
Sangskoven|El Bosque Cantor
Et sted, ingen har nået at slå ihjel.|Un lugar que nadie ha tenido tiempo de matar.
Løvkryb|Reptador de hojas
Rodskytte|Arquero de raíz
Skovånd|Espíritu del bosque
Barktrold|Trol de corteza
Under den syngende eg|Bajo el Roble Cantor
Grævlingens stue|El Salón del Tejón
Den hule stamme|El Tronco Hueco
Blomsterregn|Lluvia de flores
Den ældste rod|La Raíz más Vieja
Rodgangene|Los Túneles de Raíces
Hjertet under egen|El Corazón bajo el Roble
Rodkongen|El Rey de las Raíces
I hugger, og jeg gror. Sådan har det altid været.|Ustedes cortan y yo crezco. Siempre ha sido así.
Hvem træder på mine rødder?|¿Quién pisa mis raíces?
Han var en eg, til nogen begravede en krone under ham.|Era un roble hasta que alguien enterró una corona debajo.
Rødderne kommer op dér, hvor du står. Bliv ved med at flytte dig.|Las raíces salen donde estás. No dejes de moverte.
Tre urter|Tres hierbas
Jeg troede, urterne var væk for altid. Men når de gror et sted endnu, vil jeg have dem i min gryde. Tre slags. Du kan kende dem på, at de er grønne.|Creía que las hierbas se habían perdido para siempre. Pero si aún crecen en algún sitio, las quiero en mi olla. Tres clases. Las reconocerás porque son verdes.
En sjælden urt|Una hierba rara
Pluk tre sjældne urter|Recoge tres hierbas raras
De dufter af før. Sæt dig lidt, så får du den første skål.|Huelen a los viejos tiempos. Siéntate un rato y tendrás el primer tazón.
Den, der tier|El que calla
Hele skoven synger, undtagen ét sted. Dér går en trold, og hvor den går, holder fuglene op. Jeg kan ikke lide stilhed længere. Ikke den slags.|Todo el bosque canta, menos en un sitio. Allí anda un trol, y por donde pasa los pájaros callan. Ya no me gusta el silencio. No ese.
Den tavse trold|El Trol Callado
Hør. Nu synger de igen. Tak.|Escucha. Vuelven a cantar. Gracias.
Et kryds på Sangskoven|Una cruz en el Bosque Cantor
Tågemosen|El Pantano de Niebla
Den giver aldrig noget tilbage.|Nunca devuelve nada.
Mosefolk|Gente del pantano
Mudderklo|Garra de lodo
Lygtemand|Fuego fatuo
Muddergolem|Gólem de lodo
Tørvegraverens hul|El Hoyo del Turbero
Den kolde kælder|El Sótano Frío
Under pilen|Bajo el Sauce
Mosetåge|Niebla del pantano
Den sunkne kro|La Posada Hundida
Kroen sank en vinternat. Gæsterne sidder her endnu.|La posada se hundió una noche de invierno. Los huéspedes siguen sentados.
Skænkestuen|La Taberna
Vinkælderen|La Bodega de Vinos
Krofatter Muld|El posadero Mantillo
Sidste omgang! Døren er låst!|¡Última ronda! ¡La puerta está cerrada!
En gæst! Sæt dig. Vi lukker aldrig.|¡Un huésped! Siéntate. Nunca cerramos.
Han skænkede videre, da vandet nåede knæene. Og da det nåede loftet.|Siguió sirviendo cuando el agua le llegó a las rodillas. Y cuando llegó al techo.
Når han råber sidste omgang, kaster han med alt. Hold dig i bevægelse.|Cuando anuncia la última ronda, lo lanza todo. No dejes de moverte.
Tønderne fra kroen|Los barriles de la posada
Der lå en kro ude i mosen med det bedste øl i syv sogne. Kroen er sunket. Øl flyder. Find tre tønder, så spørger jeg ikke, hvor de har ligget.|En el pantano había una posada con la mejor cerveza de siete parroquias. La posada se hundió. La cerveza flota. Encuentra tres barriles y no preguntaré dónde han estado.
En tønde med segl|Un barril sellado
Find tre tønder fra kroen|Encuentra tres barriles de la posada
Den smager af mose. Nej. Den smager af før. Skål.|Sabe a pantano. No. Sabe a los viejos tiempos. Salud.
Lyset, der lokker|La luz que atrae
Alle, der er gået vild i mosen, fulgte et lys. Det er det samme lys hver gang. Sluk det, så folk kan nøjes med at gå vild af sig selv.|Todos los que se perdieron en el pantano siguieron una luz. Siempre es la misma. Apágala, para que la gente pueda perderse por su cuenta.
Det gamle lygteskær|El Viejo Resplandor
Så er det mørkt derude. Det er bedre end den slags lys.|Pues ahora está oscuro ahí fuera. Mejor eso que esa clase de luz.
Et kryds på Tågemosen|Una cruz en el Pantano de Niebla
Krystaltinderne|Los Picos de Cristal
Så højt oppe hører man sig selv.|A esta altura oyes tu propia voz.
Klippeulv|Lobo de los riscos
Krystalkryb|Reptador de cristal
Tonepræst|Sacerdote del tono
Krystalgolem|Gólem de cristal
Ørnens sprække|La Fisura del Águila
Den blå åre|La Veta Azul
Minearbejdernes hvil|El Descanso de los Mineros
Krystalstøv|Polvo de cristal
Den syngende grotte|La Gruta Cantora
Hver krystal holder på en tone.|Cada cristal guarda una nota.
Drypstenshallen|La Sala de las Estalactitas
Den dybe tone|La Nota Grave
Stenklangen|El Carillón de Piedra
Hør, hvor smukt I går i stykker.|Oigan qué hermoso se rompen.
Én tone til. Den sidste.|Una nota más. La última.
Stille. Den er næsten ren.|Silencio. Es casi pura.
Han slog krystallerne i stykker for at finde den ene tone, der kunne overdøve Stemmen.|Rompió los cristales para encontrar la única nota capaz de tapar a la Voz.
Han slår skiftevis tæt på sig og langt fra sig. Lyt efter takten.|Golpea cerca y lejos, por turnos. Escucha el ritmo.
Tre rene toner|Tres notas puras
Klokkerne i lejren lyder forkert efter alt det her. Der gror krystaller på tinderne, og hver af dem holder på en tone. Hent mig tre, der er rene. Du kan høre det. Alle kan høre det.|Después de todo esto, las campanas del campamento suenan mal. En los picos crecen cristales, y cada uno guarda una nota. Tráeme tres que sean puros. Lo oirás. Cualquiera lo oye.
En ren krystal|Un cristal puro
Find tre rene krystaller|Encuentra tres cristales puros
Hør. Sådan lød morgenen, da jeg var barn.|Escucha. Así sonaba la mañana cuando yo era niño.
Den hårdeste sten|La piedra más dura
Jeg har slået på alt, der kan slås på. Nu siger de, at der går en golem rundt deroppe af noget, ingen hammer bider på. Jeg vil have et stykke. Et stort.|He golpeado todo lo que se puede golpear. Ahora dicen que allá arriba anda un gólem hecho de algo que ningún martillo muerde. Quiero un trozo. Uno grande.
Den ubrudte|El Inquebrantado
Hammeren sprang. Endelig noget, der gider kæmpe imod.|El martillo se partió. Por fin algo que se defiende.
Et kryds på Krystaltinderne|Una cruz en los Picos de Cristal
Ildpladsen|La Hoguera
Torvet|La Plaza
Smedjen|La Herrería
Våben og rustning|Armas y armadura
Teltene|Las Tiendas
Venner og hvile|Amigos y descanso
Mindelunden|La Arboleda del Recuerdo
Støtter og sejre|Estatuas y victorias
Øvepladsen|El Patio de Entrenamiento
Prøv dine evner|Prueba tus habilidades
Et skår af klokken, han døde ved.|Una esquirla de la campana junto a la que murió.
Hammeren er stadig varm.|El martillo aún está caliente.
Stenen er tavs. Man lytter alligevel.|La piedra calla. Uno escucha de todos modos.
Den mindste af klokkerne fra dens kæde.|La más pequeña de las campanas de su cadena.
Den er skåret over. Den spirer.|Está cortada. Está brotando.
Et stykke af kronen. Det drypper ikke mere.|Un trozo de la corona. Ya no gotea.
Lad ham ligge denne gang.|Esta vez déjalo descansar.
Skibet, som han huskede det.|El barco, tal como él lo recordaba.
Havet lukkede sig om den.|El mar se cerró sobre ella.
En mælketand.|Un diente de leche.
Tal frit.|Habla sin miedo.
Solen står op uden ham nu.|El sol sale ahora sin él.
Fuglene synger over ham.|Los pájaros cantan sobre él.
Der er lukket.|Está cerrado.
Mødet er hævet.|Se levanta la sesión.
Bank på den. Den synger.|Dale un golpecito. Canta.
Bager|Panadero
Brødet er fra i går. Jeg er fra i forgårs.|El pan es de ayer. Yo soy de anteayer.
Tag et. Du ser tynd ud under alt det jern.|Toma uno. Se te marcan los huesos debajo de tanto hierro.
Mel, salt og aske. Mest mel.|Harina, sal y ceniza. Sobre todo harina.
Øver sig|Practicando
Hundrede slag om dagen. Jeg er nået til elleve.|Cien golpes al día. Voy por once.
Dukken fører. Men kun lidt.|Va ganando el muñeco. Pero por poco.
Vil du prøve banen? Jeg skal nok kigge væk.|¿Quieres probar el patio? Miraré para otro lado.
Leger|Jugando
Du kan ikke fange mig!|¡No me atrapas!
Jeg er Klokkekolossen! Bom! Bom!|¡Soy el Coloso de la Campana! ¡Bum! ¡Bum!
Er det et rigtigt sværd?|¿Es una espada de verdad?
Tove siger, at jeg må få en bue, når jeg er ti.|Tove dice que tendré un arco cuando cumpla diez.
Har du set en drage?|¿Has visto un dragón?
Hunden sover i min seng.|El perro duerme en mi cama.
Falsk alarm!|¡Falsa alarma!
Hvem ringer?|¿Quién toca?
Er de her? Er de her nu?|¿Ya están aquí? ¿Están aquí ya?
Ti stille med den klokke!|¡Silencio con esa campana!
En tom bod|Un puesto vacío
Et tomt lager|Un almacén vacío
Et tomt bord|Una mesa vacía
Ingen er flyttet ind endnu|Aún no se ha instalado nadie
Tørrede urter hænger der endnu. Hende, der kendte dem, kom aldrig frem til lejren.|Aún cuelgan hierbas secas. La mujer que las conocía nunca llegó al campamento.
Tre kroge til nøgler, og ingen nøgler. En gammel mand skulle have passet på det her.|Tres ganchos para llaves, y ninguna llave. Un anciano debía cuidar de esto.
Et halvt kort er ridset i bordet. Resten har kortmageren taget med sig ud i landet.|Hay medio mapa grabado en la mesa. La cartógrafa se llevó el resto por la región.
En tom sokkel|Un pedestal vacío
Den venter på nogen|Espera a alguien
Slået af dig|Derrotado por ti
Navnet er ikke hugget endnu.|El nombre aún no está tallado.
Opslagstavlen|El tablón de anuncios
Se dine opgaver|Ver tus misiones
Portklokken|La campana de la puerta
Ring med den|Tocarla
Ønskebrønden|El pozo de los deseos
Kast guld i den|Echar oro
Se ud over Askedalen|Mirar el Valle de Ceniza
En løs sten|Una piedra suelta
Der er hult bag den|Suena hueco detrás
En glemt kiste|Un cofre olvidado
Låget står på klem|La tapa está entreabierta
Klø ham bag øret|Rascarle detrás de la oreja
kan lide dig nu|ahora te quiere
logrer|mueve la cola
Vaks|Rusty
Lad være|Dejarlo
Brønden hørte dig|El pozo te ha oído
Hvad ønskede du dig? Jeg hørte det ikke helt.|¿Qué has pedido? No lo he oído bien.
Bag stenen lå en seddel: "Til den, der bliver længere end jeg."|Detrás de la piedra había una nota: «Para quien se quede más tiempo que yo».
Den kiste har jeg ledt efter i to år. Behold det, der var i.|Llevo dos años buscando ese cofre. Quédate lo que había dentro.
Askeklostret. Der er lys i et enkelt vindue. Nogen er flyttet ind igen.|La Abadía de Ceniza. Hay luz en una sola ventana. Alguien ha vuelto a vivir allí.
Askeklostret. Tårnet er tomt, og alligevel lytter man efter klokken.|La Abadía de Ceniza. La torre está vacía, y aun así uno espera oír la campana.
+{0} % held med fund i fem minutter|+{0} % de suerte con los hallazgos durante cinco minutos
Vindeby|Villaviento
Alle døre er låst indefra.|Todas las puertas están cerradas por dentro.
Bortløben byboer|Vecino descarriado
Nattevægter|Sereno
Sodkryb|Reptador de hollín
Husånd|Fantasma de la casa
Klokkesvend|Mozo de campanas
Bagerens kælder|El Sótano del Panadero
Den tomme smedje|La Herrería Vacía
Under apoteket|Bajo la Botica
Vindeby rådhus|El Ayuntamiento de Villaviento
Borgmesteren holder stadig møde.|El alcalde sigue en reunión.
Arkivet|El Archivo
Mødesalen|La Sala de Juntas
Borgmester Tavs|El alcalde Callado
Punkt to: Den fremmede er vedtaget væk.|Punto dos: queda aprobada la eliminación del forastero.
Eventuelt! Er der nogen, der har noget til eventuelt?|¡Ruegos y preguntas! ¿Alguien tiene ruegos o preguntas?
Mødet er sat. Første punkt er dig.|Se abre la sesión. El primer punto eres tú.
Han lod byen stemme om, hvorvidt den skulle høre Stemmen. Der var ingen stemmer imod.|Hizo votar al pueblo si debía escuchar a la Voz. No hubo votos en contra.
Han følger dagsordenen. Når han banker i bordet, skal du ud til siden.|Sigue el orden del día. Cuando golpee la mesa, apártate.
Post til Vindeby|Correo para Villaviento
Jeg har båret breve til Vindeby i tyve år. De tre sidste nåede jeg ikke at hente. Kasserne står der sikkert endnu. Nogen skal læse dem, selv om det er for sent.|Llevé cartas a Villaviento durante veinte años. Las tres últimas no llegué a recogerlas. Seguro que los buzones siguen allí. Alguien debe leerlas, aunque sea tarde.
En postkasse|Un buzón
Tøm tre postkasser|Vacía tres buzones
"Kom hjem, når du kan." Alle tre. Så læser jeg dem højt i aften.|«Vuelve a casa cuando puedas». Las tres. Entonces las leeré en voz alta esta noche.
Den sidste vagt|La última guardia
Vindeby havde en vægter, der råbte timerne. Han råber dem stadig. Men han går i ring, og hver gang han råber, forsvinder der et lys i et vindue. Lad ham få fri.|Villaviento tenía un sereno que cantaba las horas. Aún las canta. Pero camina en círculos, y cada vez que canta se apaga una luz en una ventana. Déjalo descansar.
Vægteren, der aldrig fik fri|El Sereno sin Descanso
Klokken er mange, og alt er vel. Sådan sagde han det, da jeg var dreng.|Es tarde, y todo está sereno. Así lo decía cuando yo era niño.
Et kryds på Vindeby|Una cruz en Villaviento
Du er solskoldet. Midt om natten.|Te has quemado con el sol. En plena noche.
Så solen er fri igen? Den må gerne vente til i morgen.|¿Así que el sol vuelve a ser libre? Que espere hasta mañana.
Der er sand i din rygsæk. Og i min suppe.|Hay arena en tu mochila. Y en mi sopa.
Fuglene kom forbi i morges. De sang noget nyt.|Esta mañana pasaron los pájaros. Cantaban algo nuevo.
Du har blade i håret. Lad dem sidde.|Tienes hojas en el pelo. Déjalas ahí.
En eg med krone på. Jeg har set dummere konger.|Un roble con corona. He visto reyes más tontos.
Du lugter af mose og gammelt øl.|Hueles a pantano y a cerveza vieja.
Så er regningen endelig betalt.|Entonces la cuenta por fin está pagada.
Lukketid. Det var også på tide.|Hora de cerrar. Ya era hora.
Det var det møde. Endelig.|Se acabó la reunión. Por fin.
Der er lys i et vindue i Vindeby. Et rigtigt et.|Hay luz en una ventana de Villaviento. Una de verdad.
Ingen stemte imod dig, vel?|Nadie votó en tu contra, ¿verdad?
Det ringer for mine ører. Men det er en god tone.|Me zumban los oídos. Pero es una buena nota.
Bjerget er holdt op med at lytte. Det synger bare.|La montaña ha dejado de escuchar. Solo canta.
Han ledte efter én tone. Du gav ham den.|Buscaba una sola nota. Tú se la diste.
Kom væk, når gulvet bliver rødt|Aléjate cuando el suelo se ponga rojo
Nye evner|Nuevas habilidades
Hvert niveau giver et point til en evne|Cada nivel da un punto para una habilidad
Ultimativ evne|Habilidad definitiva
Den fyldes, når du slår. Nu er den klar|Se llena al golpear. Ahora está lista
Smeden i lejren gør dit udstyr stærkere for guld|El herrero del campamento refuerza tu equipo a cambio de oro
Parade|Parada
Tryk lige før et slag, så vakler fjenden|Pulsa justo antes de un golpe y el enemigo se tambalea
Sæt dem i huller i dit udstyr. Her er den første|Engárzalas en los huecos de tu equipo. Aquí tienes la primera
Monsterbogen|El bestiario
Den husker alt, du fælder. Se under Opgaver|Recuerda todo lo que derrotas. Mira en Misiones
Ylva har fået noget sjældent hjem i lejren|Ylva tiene algo raro en el campamento
To runer i det rigtige udstyr bliver til et ord. Spørg Brok|Dos runas en el equipo adecuado forman una palabra. Pregunta a Brok
Skikkelser|Formas
Fæld nok af en slags, så kan du blive til den. Se under Evner|Derrota a suficientes de una especie y podrás convertirte en ella. Mira en Habilidades
Broks bog|El libro de Brok
Han kan flytte kraften fra en legendarisk ting til en anden|Puede pasar el poder de un objeto legendario a otro
Brok kan nu lave udstyr til dig fra bunden|Brok ya puede forjarte equipo desde cero
Tove har tre etager til dig, og de er nye hver dag|Tove tiene tres pisos para ti, y son nuevos cada día
Essen er kold. Sluk et af de sorte lys derude, så tænder jeg den for dig.|La fragua está fría. Apaga una de las velas negras de ahí fuera y te la enciendo.
Åbn alt nu|Abrir todo ahora
Alt er åbent|Todo está abierto
Ramt af {0}|Te golpeó: {0}
et skud|un disparo
noget på gulvet|algo en el suelo
noget rødt på gulvet|algo rojo en el suelo
Du havde stadig 1 eliksir|Aún tenías 1 poción
Du havde stadig {0} eliksirer|Aún tenías {0} pociones
Rul væk fra ringen|Rueda fuera del círculo
Brug din evne, når der er mange|Usa tu habilidad cuando haya muchos
Hør, hvad Edda vil dig|Escucha qué quiere Edda
Din evne slår hårdere end et slag. Den koster mana, det lilla|Tu habilidad golpea más fuerte que un golpe normal. Cuesta maná, la barra violeta
Gå ud af den røde ring. Bagefter er den åben|Sal del círculo rojo. Después queda expuesto
Gå først ud af ringen og så ind til den igen|Sal primero del círculo y luego vuelve a acercarte
Gå helt ind til den, og løb så ud|Acércate del todo y luego aléjate corriendo
Ringen vokser. Følg efter den indad|El círculo crece. Síguelo hacia dentro
Stil dig mellem de røde streger|Ponte entre las líneas rojas
Gå om bag den, når den løfter armen|Ponte detrás cuando levante el brazo
Gå om bag den, når den krummer sig|Ponte detrás cuando se encoja
Gå helt ind til den. Inderst rammer den ikke|Acércate del todo. Ahí no te alcanza
Løb væk fra den, til begge ringe er brugt|Aléjate hasta que se gasten los dos círculos
Gå til siden. Løber den ind i en mur, er den åben|Apártate. Si choca contra un muro, queda expuesto
Gå til siden to gange. Den kommer igen|Apártate dos veces. Vuelve otra vez
Gå til siden, når stregen kommer|Apártate cuando aparezca la línea
Gå ud af ringen. Dér lander den|Sal del círculo. Ahí es donde cae
Kuglerne følger dig. Rul forbi dem|Los orbes te siguen. Rueda para esquivarlos
Bliv ved med at gå, så rammer det ikke|Sigue caminando y no te dará
Bliv ved med at gå, til det holder op|Sigue caminando hasta que pare
Stil dig mellem strålerne, og flyt dig så ét skridt|Ponte entre los rayos y luego muévete un paso
Stil dig mellem strålerne, og følg dem rundt|Ponte entre los rayos y gira con ellos
To af dem er billeder. De falder for ét slag|Dos de ellos son imágenes. Caen de un solo golpe
Løb ind i lyset. Kun dér er du i sikkerhed|Corre hacia la luz. Solo ahí estás a salvo
Løb væk, til den holder op med at snurre|Aléjate hasta que deje de girar
Han dukker op bag dig. Gå ud af ringen, og slå så|Aparece detrás de ti. Sal del círculo y luego golpea
Død munk|Monje muerto
Hun lander, hvor du står. Gå ud af ringen, og bliv ved med at gå|Cae donde estás. Sal del círculo y sigue caminando
Gå ud af ringen, og bliv væk, til frosten har bredt sig|Sal del círculo y no te acerques hasta que la escarcha se extienda
Gå ud af ringen, og bliv ved med at gå. Rødderne følger efter|Sal del círculo y sigue caminando. Las raíces te siguen
Krusene falder, hvor du står. Bliv ved med at gå|Las jarras caen donde estás. Sigue caminando
Nyklækket unge|Cría recién nacida
Halds vagt|Guardia de Hald
Stamgæst|Parroquiano
Fæld dem, den kalder på, først|Derrota primero a los que llama
Ild og fælder gør ondt, så længe du står i dem|El fuego y las trampas hacen daño mientras estés en ellos
Gå til siden, når nogen sigter på dig|Apártate cuando alguien te apunte
Rødt på gulvet betyder flyt dig, før ringen er fuld|Rojo en el suelo significa: muévete antes de que se llene el círculo
Lok dem til dig få ad gangen, så de ikke står om dig|Atráelos de a pocos para que no te rodeen
Et segl i {0} kan brydes nu|Ya se puede romper un sello en {0}
Kisten i {0} kan åbnes nu|Ya se puede abrir el cofre de {0}
Et segl er brudt|Se ha roto un sello
Forseglet kiste|Cofre sellado
Seglet brydes, når du er niveau {0}|El sello se rompe cuando llegues al nivel {0}
Seglet brydes, når {0} er faldet|El sello se rompe cuando haya caído {0}
Du har råd til et bedre våben hos Brok|Puedes pagar un arma mejor con Brok
{0} guld til et bedre våben|{0} de oro para un arma mejor
{0} på næste niveau|{0} en el siguiente nivel
Ny evne|Nueva habilidad
{0} % til niveau {1}|{0} % para el nivel {1}
1 drab til en ny skikkelse|1 enemigo más para una nueva forma
{0} drab til en ny skikkelse|{0} enemigos más para una nueva forma
Dit udstyr og dit niveau beholder du.|Conservas tu equipo y tu nivel.
Prøver du igen, starter du lige uden for bossens rum.|Si lo reintentas, empiezas justo fuera de la sala del jefe.
Knoglelejren|El Campamento de Huesos
De døde har slået lejr og venter på nogen|Los muertos han acampado y esperan a alguien
Hængetræet|El Árbol de los Ahorcados
Én af dem hænger der ikke mere|Uno de ellos ya no cuelga allí
Klokkerens tårn|La Torre del Campanero
Klokken er væk. Vogteren blev|La campana ya no está. El guardián se quedó
Offerstenen|La Piedra de las Ofrendas
Nogen ligger bundet og er stadig i live|Alguien yace atado y sigue vivo
Der er en vej ned under stenene|Hay un camino que baja bajo las piedras
Du har fundet alle stederne|Has encontrado todos los lugares
Lykkehjulet|La Rueda de la Fortuna
Skæve Sune|Sune el Torcido
Skæve Sune i lejren lader dig satse guld. Det er svært at vinde|En el campamento, Sune el Torcido te deja apostar oro. Es difícil ganar
Hjulet er ikke smurt endnu. Kom igen, når du har noget at tabe.|La rueda aún no está engrasada. Vuelve cuando tengas algo que perder.
Én tur til. Det siger de alle sammen.|Una vuelta más. Eso dicen todos.
Hjulet er ærligt. Det er mere, end man kan sige om mig.|La rueda es honrada. Es más de lo que se puede decir de mí.
Tomt. Hjulet er ærligt. Det er bare ikke venligt.|Vacío. La rueda es honrada. Solo que no es amable.
Næsten. Det hedder også ingenting.|Casi. Es otra forma de decir nada.
Tak for guldet. Det er i gode hænder.|Gracias por el oro. Está en buenas manos.
Ingenting. Jeg har set det ske for bedre folk.|Nada. He visto que les pase a gente mejor.
Se dér. Det kunne jeg have brugt selv.|Mira eso. Me habría venido bien a mí.
Et held. Gå nu, mens du er foran.|Qué suerte. Vete ahora que vas ganando.
Hjulet kan lide dig. Jeg er mere i tvivl.|A la rueda le gustas. Yo lo dudo más.
Den store. Jeg har ikke set den falde i årevis. Tag den, før jeg fortryder.|El premio gordo. Hacía años que no lo veía caer. Tómalo antes de que me arrepienta.
Hjulet drejer|La rueda gira
Hvert felt har samme chance. De mørke felter er tomme.|Cada casilla tiene la misma probabilidad. Las oscuras están vacías.
Stop hjulet|Parar la rueda
Drej for {0} guld|Girar por {0} de oro
Den store præmie|El premio gordo
Du vandt|Has ganado
Du fik indsatsen igen|Recuperas tu apuesta
Indsats|Apuesta
Lille|Pequeña
Stor|Grande
Ting fra et sæt|Objeto de conjunto
Legendarisk ting|Objeto legendario
Sjælden ting|Objeto raro
Magisk ting|Objeto mágico
Ingenting|Nada
Rune|Runa
Den tabte last|La Carga Perdida
Kuskene løb. Kasserne blev|Los cocheros huyeron. Las cajas se quedaron
Den stille grav|La Tumba Silenciosa
Her er der ingen, der følger efter dig|Aquí nadie te sigue
Tag til {0}|Viajar a {0}
1 opgave er lagt til side, til der er plads|1 misión apartada hasta que haya sitio
{0} opgaver er lagt til side, til der er plads|{0} misiones apartadas hasta que haya sitio
Tilbage på listen|De vuelta en la lista
Opgaven er klaret|Misión completada
vejen til {0}|el camino a {0}
{0} flytter ind i lejren|{0} se muda al campamento
Et sendebud|Un mensajero
Hør budskabet|Oír el mensaje
Et lig med en seddel|Un cadáver con una nota
Seddel fra {0}|Nota de {0}
Bud fra {0}|Mensaje de {0}
Hjælp mig først! De er her stadig!|¡Ayúdame primero! ¡Todavía están aquí!
Jeg finder selv hjem herfra.|Desde aquí sé volver a casa.
{0} er varm og tungere, end den ser ud. Hvad gør du med den?|{0}: caliente y más pesado de lo que parece. ¿Qué harás con él?
Du følger den nu|Ahora sigues esta misión
Følg|Seguir
Læg til side|Apartar
Tag frem|Retomar
Byt ind|Cambiar
{0} af {1} aktive|{0} de {1} activas
Der er fuldt. Historien tæller med som én af de tre. Når en af dem er klaret, dukker den næste op ude i verden.|La lista está llena. La historia cuenta como una de las tres. Cuando completes una, la siguiente aparecerá en el mundo.
Der er fuldt. Når en af dem er klaret, dukker den næste op ude i verden.|La lista está llena. Cuando completes una, la siguiente aparecerá en el mundo.
De husker, hvor langt du er nået. Bytter du en ind, bliver {0} lagt til side.|Recuerdan hasta dónde llegaste. Si retomas una, se apartará esta: {0}.
Lagt til side|Apartada
De husker, hvor langt du er nået.|Recuerdan hasta dónde llegaste.
Du har ingen opgaver lige nu. Folk i lejren har brug for hjælp, når de tre lys er slukket.|No tienes misiones por ahora. La gente del campamento necesitará ayuda cuando se apaguen las tres velas.
Vips|Vips
Sværhed|Dificultad
Lærke|Lærke
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp, og ude i verden dukker der nye op.|No tienes misiones por ahora. La gente del campamento con un signo de exclamación necesita ayuda, y en el mundo aparecen nuevas.
Befri {0}|Libera a {0}
Urtekonen|La herbolaria
Sigrid gik ud efter urter og kom ikke hjem. De døde på Gravmarken har taget hende. Vi kunne bruge hende her i lejren.|Sigrid salió por hierbas y no volvió a casa. Los muertos de los Campos de Tumbas la tienen. Nos vendría bien aquí en el campamento.
Så er der endelig nogen, der kan koge andet end vand.|Por fin alguien que sabe hervir algo más que agua.
Manden med nøglerne|El hombre de las llaves
Gamle Ib har passet på alles kister i fyrre år. Nu sidder han fast i Den døde skov. Hent ham, før han giver nøglerne fra sig.|El viejo Ib ha cuidado los cofres de todos durante cuarenta años. Ahora está atrapado en el Bosque Muerto. Tráelo antes de que entregue las llaves.
Han talte nøglerne to gange. De var der alle.|Contó las llaves dos veces. Estaban todas.
Kortmageren|La cartógrafa
Vigga tegner kort over Slaggemarken. Jeg har ikke fået et i tre uger. Det ligner hende ikke. Find hende.|Vigga dibuja mapas de los Campos de Escoria. Hace tres semanas que no recibo ninguno. No es propio de ella. Encuéntrala.
Hun er allerede i gang med et nyt.|Ya ha empezado otro.
Fire mod én|Cuatro contra uno
Kåre skylder mig en jagt. Han gik ind på Vandfaldsbroen og kom ikke ud. Få ham med hjem.|Kåre me debe una cacería. Entró en el Puente de las Cascadas y no salió. Tráelo a casa.
Han siger, at han havde styr på det. Det havde han ikke.|Dice que lo tenía todo bajo control. No era así.
Stenhuggeren|El cantero
Odd huggede vores helgener. Nu holder de ham i Klagegangen og vil have et andet ansigt. Få ham ud.|Odd talló nuestros santos. Ahora lo tienen en la Galería de los Lamentos y quieren otro rostro. Sácalo de allí.
Han ser på stenene igen. Det er et godt tegn.|Vuelve a mirar las piedras. Es buena señal.
Liv synger, så man glemmer mørket. Hun sidder på Slaggebroerne og tier, fordi Stemmen beder hende synge. Hent hende hjem.|Liv canta hasta hacerte olvidar la oscuridad. Está en los Puentes de Escoria y calla, porque la Voz le pide que cante. Tráela a casa.
Hør. Hun synger. Det er længe siden, her lød sådan.|Escucha. Está cantando. Hacía mucho que aquí no sonaba así.
Kulsviernes lejr|El Campamento de los Carboneros
Milerne ryger endnu. Folkene gør ikke|Las carboneras aún humean. La gente no
Kongeegen|El Roble Rey
Den døde sidst. Noget bor i den|Murió el último. Algo vive en él
Skovridertårnet|La Torre del Guardabosques
Han så det komme. Det hjalp ikke|Lo vio venir. No sirvió de nada
Ulvegraven|La Fosa de los Lobos
Nogen faldt i. Nogen råber|Alguien cayó dentro. Alguien grita
Rodgabet|Las Fauces de Raíces
Rødderne har åbnet en vej ned|Las raíces han abierto un camino de bajada
Den væltede brændevogn|El Carro de Leña Volcado
Brænde til en vinter, der ikke hørte op|Leña para un invierno que nunca acabó
Svamperingen|El Corro de Setas
Træd ind. Her er der stille|Entra. Aquí hay calma
Minefolkenes lejr|El Campamento de los Mineros
De graver stadig. De har bare glemt hvorfor|Siguen cavando. Solo han olvidado por qué
Den kolde ovn|El Horno Frío
Ilden gik ud. Fyrbøderen blev stående|El fuego se apagó. El fogonero se quedó
Skorstenen|La Chimenea
Den ses fra hele marken. Det ved de godt|Se ve desde todo el campo. Ellos lo saben
Lænkepladsen|El Patio de las Cadenas
Én af lænkerne rasler endnu|Una de las cadenas aún tintinea
Den glemte skakt|El Pozo de Mina Olvidado
Stigen er væk. Vejen er der endnu|La escalera ya no está. El camino sigue ahí
Malmvognen|La Vagoneta de Mineral
Ingen kom efter den sidste last|Nadie vino por la última carga
Smedens hvil|El Descanso del Herrero
En ambolt og lidt skygge|Un yunque y algo de sombra
Strandrøvernes lejr|El Campamento de los Raqueros
De tændte falske blus. Nu venter de på dig|Encendían faros falsos. Ahora te esperan a ti
Skibsribbene|Las Costillas del Barco
Et skib døde her. Noget andet flyttede ind|Aquí murió un barco. Otra cosa se instaló en él
Skibsvraget|El Naufragio
Lasten nåede aldrig i land. Mandskabet gjorde|La carga nunca llegó a tierra. La tripulación sí
Fyrpasserens tårn|La Torre del Farero
Lyset gik ud. Vagten gjorde ikke|La luz se apagó. La guardia no
Tidevandspælen|El Poste de la Marea
Bundet til lavvande. Vandet stiger|Atado con marea baja. El agua sube
Smuglerkløften|La Hendidura de los Contrabandistas
Tovet hænger der endnu|La cuerda sigue colgando
Den strandede båd|La Barca Varada
Lasten er tør. Næsten|La carga está seca. Casi
Muslingehaven|El Jardín de Mejillones
Havet kommer herop for at hvile|El mar sube aquí a descansar
Pelsjægernes lejr|El Campamento de los Tramperos
Bålet brænder. Ingen fryser mere|El fuego arde. Ya nadie tiene frío
Frostkongens sæde|El Asiento del Rey de la Escarcha
Han satte sig for at hvile. Så kom sneen|Se sentó a descansar. Luego vino la nieve
Stjernekiggerens tårn|La Torre del Astrónomo
Kikkerten peger stadig opad|El catalejo aún apunta hacia arriba
Isgrebet|El Abrazo del Hielo
Frosset fast, men ikke færdig|Congelado, pero no acabado
Den blå sprække|La Grieta Azul
Vinden kommer nedefra|El viento viene de abajo
Den tabte slæde|El Trineo Perdido
Hundene løb hjem. Slæden blev|Los perros volvieron a casa. El trineo se quedó
De varme sten|Las Piedras Calientes
Her smelter sneen. Ingen ved hvorfor|Aquí se derrite la nieve. Nadie sabe por qué
Til forsiden|Al inicio
Mine helte|Mis héroes
Indstillinger|Ajustes
Giv navn|Poner nombre
Skift navn|Cambiar el nombre
Slet|Borrar
Slet helt? Tryk igen|¿Borrar del todo? Toca otra vez
Fortryd sletningen|Deshacer el borrado
Helten er slettet|El héroe se ha borrado
Helten kunne ikke slettes|No se pudo borrar el héroe
Der er plads til otte helte. Slet en for at lave en ny.|Hay sitio para ocho héroes. Borra uno para crear otro.
Historien er klaret|La historia está completa
Navn|Nombre
Skriv navn|Escribe un nombre
Heltens navn|Nombre del héroe
Hvad hedder din helt?|¿Cómo se llama tu héroe?
Foreslå et navn|Sugerir un nombre
Gem navn|Guardar el nombre
Forrige klasse|Clase anterior
Næste klasse|Clase siguiente
Der er du jo, {0}.|Ahí estás, {0}.
Godt at se dig, {0}.|Me alegro de verte, {0}.
{0}! Kom og varm dig.|¡{0}! Ven a calentarte.
Pas på dig selv, {0}.|Cuídate, {0}.
Se, det er {0}.|Miren, es {0}.
Vi talte lige om dig, {0}.|Justo hablábamos de ti, {0}.
{0}. Vis mig klingen.|{0}. Enséñame la hoja.
{0}! Min bedste kunde. Sig det ikke til de andre.|¡{0}! Mi mejor cliente. No se lo digas a los demás.
Jeg kendte dine skridt, {0}.|Reconocí tus pasos, {0}.
Jeg bad for dig, {0}.|Recé por ti, {0}.
Du går for højt, {0}.|Caminas haciendo mucho ruido, {0}.
Dér går {0}, der gik hele vejen ned.|Ahí va {0}, que bajó hasta el fondo.
Min datter leger, at hun er {0}.|Mi hija juega a ser {0}.
Et bål i ruinerne|Una hoguera en las ruinas
Lejren rejser sig|El campamento se levanta
Muren står igen, og Øvepladsen er åben|La muralla está en pie de nuevo, y el Patio de Entrenamiento está abierto
Lejren bliver en landsby|El campamento se vuelve aldea
Broen til Den gamle by er repareret|El puente a la Ciudad Vieja está reparado
Landsbyen får en port|La aldea tiene puerta
Vejen til Den øvre by er åben|El camino a la Ciudad Alta está abierto
Landsbyen bliver til en by|La aldea se vuelve ciudad
Nye huse bag muren, og lys i alle vinduer|Casas nuevas tras la muralla y luz en todas las ventanas
Askeporten står igen|Puerta Ceniza vuelve a alzarse
Byen er hel. Statuen på pladsen ligner nogen|La ciudad está entera. La estatua de la plaza se parece a alguien
Broen er faldet i dybet. Når Abbed Morvar er væk, tør vi hente tømmer til en ny.|El puente cayó al Abismo. Cuando el abad Morvar ya no esté, nos atreveremos a traer madera para uno nuevo.
Derovre ligger Mindelunden. Vi bygger broen, når der er en sejr at mindes.|Allí está la Arboleda del Recuerdo. Haremos el puente cuando haya una victoria que recordar.
Den gamle by. Halvdelen af broen ligger i dybet. Så længe Kharn lever, går ingen derover.|La Ciudad Vieja. Medio puente está en el Abismo. Mientras Kharn viva, nadie cruza.
Låst indefra. Edda siger, at den åbner sig, når Stemmen tier.|Cerrada por dentro. Edda dice que se abrirá cuando calle la Voz.
Den gamle by|La Ciudad Vieja
Folk fra landene|Gente de todas las tierras
Den øvre by|La Ciudad Alta
Hvor man kan se langt|Donde se ve muy lejos
Broen er væk|El puente ya no está
Lukket endnu|Aún cerrado
Kroen|La Posada
Tårnet|La Torre
Færdig|Listo
Trin {0} af 3|Fase {0} de 3
{0}, trin {1} af 3|{0}, fase {1} de 3
{0} trin {1}: {2} guld og {3} jernstøv|{0} fase {1}: {2} de oro y {3} de polvo de hierro
{0} trin {1}: {2} guld|{0} fase {1}: {2} de oro
{0}: færdig|{0}: terminado
{0}: når Stemmen er faldet|{0}: cuando haya caído la Voz
{0}: når Abbed Morvar er faldet|{0}: cuando haya caído el abad Morvar
Byg for {0} guld og {1} jernstøv|Construir por {0} de oro y {1} de polvo de hierro
Byg for {0} guld|Construir por {0} de oro
Alt hos Brok koster 10 % mindre.|Todo cuesta un 10 % menos con Brok.
Alt hos Brok koster 20 % mindre, og nyt udstyr fra ham er +1 fra starten.|Todo cuesta un 20 % menos con Brok, y su equipo nuevo empieza en +1.
Alt hos Brok koster 30 % mindre, nyt udstyr er +2, og han kan forstærke én gang mere.|Todo cuesta un 30 % menos con Brok, el equipo nuevo empieza en +2 y puede reforzar una vez más.
Ylva har to varer mere.|Ylva tiene dos artículos más.
Ylva har fire varer mere, og én af dem hører altid til et sæt.|Ylva tiene cuatro artículos más, y uno siempre es de un conjunto.
Alt hos Ylva koster 15 % mindre.|Todo cuesta un 15 % menos con Ylva.
Du går mæt ud ad porten: 6 % mere liv i 10 minutter.|Sales con el estómago lleno: 6 % más de vida durante 10 minutos.
Du går mæt ud ad porten: 9 % mere liv i 15 minutter.|Sales con el estómago lleno: 9 % más de vida durante 15 minutos.
Du går mæt ud ad porten: 12 % mere liv i 20 minutter.|Sales con el estómago lleno: 12 % más de vida durante 20 minutos.
Når du går ud, står den nærmeste kiste på dit kort.|Al salir, el cofre más cercano aparece en tu mapa.
Når du går ud, står de to nærmeste kister på dit kort.|Al salir, los dos cofres más cercanos aparecen en tu mapa.
Når du går ud, står de tre nærmeste kister på dit kort.|Al salir, los tres cofres más cercanos aparecen en tu mapa.
Bygmester|Constructora
Bygmesteren|La constructora
Grethe, bygmester|Grethe, constructora
Grethe i lejren kan bygge smedjen, torvet og kroen større for guld|En el campamento, Grethe puede ampliar la herrería, la plaza y la posada a cambio de oro
Kom igen, når du har prøvet lidt mere. Så taler vi om tømmer.|Vuelve cuando hayas visto un poco más. Entonces hablaremos de madera.
Jeg har ikke mere at bygge. Det har jeg aldrig sagt før.|No me queda nada por construir. Nunca había dicho eso.
Du bestemmer, hvad der kommer først. Jeg bestemmer, om det er i vater.|Tú decides qué va primero. Yo decido si está a nivel.
Den er færdig. Klap den på muren, når du går forbi.|Está terminado. Dale una palmada al muro cuando pases.
Mere kan jeg ikke bygge, så længe Stemmen hvisker i stenene.|No puedo construir más mientras la Voz susurre en las piedras.
Ikke før Abbed Morvar er væk. Jeg bygger ikke noget, han kan brænde af.|No hasta que el abad Morvar ya no esté. No construyo nada que él pueda quemar.
Den mur holder. Den næste holder længere.|Ese muro aguanta. El próximo aguantará más.
Giv mig tømmer, så giver jeg dig et tag.|Dame madera y te daré un techo.
Rør ikke ved snoren. Den er lige.|No toques la cuerda. Está recta.
Graver fra Gravmarken|Sepulturero de los Campos de Tumbas
Klokkekolossen gik hen over min have i elleve år. Her. Den lå i dens fodspor.|El Coloso de la Campana pasó por mi huerto durante once años. Toma. Estaba en su huella.
Jeg har gravet for alle andre. Nu graver jeg en kælder.|He cavado para todos los demás. Ahora cavo un sótano.
Der er stille i Gravmarken. Rigtig stille.|Los Campos de Tumbas están en silencio. Silencio de verdad.
God jord, det her. Lidt aske, men god.|Buena tierra, esta. Algo de ceniza, pero buena.
Skovkone fra Den døde skov|Mujer del bosque, del Bosque Muerto
Skoven slap os, da roden døde. Den lagde den her i min hånd.|El bosque nos soltó cuando murió la raíz. Me puso esto en la mano.
Jeg har plantet noget bag støtterne. Sig det ikke til Odd.|He plantado algo detrás de las estatuas. No se lo digas a Odd.
Træerne derude har fået blade. Tre, sidst jeg talte.|Los árboles de allá tienen hojas. Tres, la última vez que conté.
Lyt. Fugle.|Escucha. Pájaros.
Kulsvier fra Slaggemarken|Carbonero de los Campos de Escoria
Slaggekongen er kold nu. Vi skrabede ham af. Det er godt jern.|El Rey de Escoria ya está frío. Lo raspamos. Es buen hierro.
Broks kul er for vådt. Jeg har sagt det til ham.|El carbón de Brok está muy húmedo. Ya se lo dije.
Mine hænder bliver aldrig rene. Det er fint nok.|Mis manos nunca quedan limpias. No pasa nada.
Røgen herfra er hvid. Det er god røg.|El humo de aquí es blanco. Es buen humo.
Krydderihandler fra Det store sand|Mercader de especias del Gran Arenal
Amrek tog told af hvert et frø. Her er din del af det, han ikke fik.|Amrek cobraba impuestos por cada semilla. Aquí tienes tu parte de lo que no se llevó.
Smag. Nej, kun lidt. Nu skal du have vand.|Prueba. No, solo un poco. Ahora necesitas agua.
I skal have noget i den gryde. Alt andet end det, Gerda kommer i.|Hay que echarle algo a esa olla. Cualquier cosa menos lo que le echa Gerda.
Her er koldt. Men her er ingen konger.|Aquí hace frío. Pero no hay reyes.
Fuglefanger fra Sangskoven|Pajarero del Bosque Cantor
Rodkongen havde stjålet sangen. De bar det her med hjem i næbbet.|El Rey de las Raíces había robado el canto. Trajeron esto a casa en el pico.
Jeg fanger dem ikke mere. Jeg fodrer dem.|Ya no los atrapo. Les doy de comer.
Den lille grå dér. Den synger falsk, men den synger.|Ese pequeño gris. Desafina, pero canta.
Vips har lovet at lade rederne være.|Vips ha prometido no tocar los nidos.
Ølbrygger fra Tågemosen|Cervecero del Pantano de Niebla
Muld blandede mosevand i øllet. I tyve år. Drik det her i stedet.|Mantillo le echaba agua de pantano a la cerveza. Durante veinte años. Bebe esto mejor.
Det skal stå en uge. Kom igen om en uge.|Tiene que reposar una semana. Vuelve en una semana.
Ingen frøer i den her. Det lover jeg.|En esta no hay ranas. Lo prometo.
En kro uden mand bag disken er bare et rum.|Una posada sin nadie tras el mostrador es solo una habitación.
Fisker fra Den druknede kyst|Pescador de la Costa Ahogada
Agnete|Agnete
Dækket på Agnete|La cubierta del Agnete
Kaptajn Villemand|Capitán Villemand
Gå om bord på Agnete|Subir a bordo del Agnete
En klokke ringer ude i tågen|Una campana suena en la niebla
Noget kommer ind mod kysten|Algo se acerca a la costa
Spøgelsesskibet har lagt til|El barco fantasma ha atracado
Nå om bord, før klokken ringer igen|Sube a bordo antes de que la campana suene otra vez
Skibet sejler snart|El barco zarpa pronto
Agnete er sejlet|El Agnete ha zarpado
Hun kommer igen en anden nat|Volverá otra noche
Er det dig, Agnete?|¿Eres tú, Agnete?
Klokken kalder mandskabet op|La campana llama a la tripulación
Agnete er fri i nat|El Agnete es libre esta noche
Du har fået fodsporet Morild. Tag det på under Karakter|Obtuviste las huellas Brillo de mar. Póntelas en Personaje
Gå i land|Bajar a tierra
Gå i land gennem lyset|Vuelve a tierra por la luz
Han er faldet. Gå i land gennem lyset|Ha caído. Vuelve a tierra por la luz
Find ham agter på skibet|Búscalo en la popa
Morild|Brillo de mar
Gå om bord på skibet, der kommer i tågen|Sube al barco que llega con la niebla
Rorik sejlede hen over mit net hver nat. Han smed det her over bord.|Rorik navegaba sobre mi red cada noche. Tiró esto por la borda.
Der er ikke meget at fiske her. Men man vænner sig til det.|Aquí no hay mucho que pescar. Pero uno se acostumbra.
Jeg binder net. Børnene bruger dem som gynge.|Tejo redes. Los niños las usan de columpio.
Vinden er i vest. Det er den altid.|El viento viene del oeste. Como siempre.
Skriver fra Vindeby|Escribano de Villaviento
Borgmesterens regnskab gik ikke op. Det her er dit. Skriv under her. Nej, vent, det behøver du ikke.|Las cuentas del alcalde no cuadraban. Esto es tuyo. Firma aquí. No, espera, no hace falta.
Jeg skriver alles navne ned. Så glemmer vi ingen igen.|Anoto los nombres de todos. Así no volveremos a olvidar a nadie.
Vindeby har holdt sit første møde uden Tavs. Det varede ti minutter.|Villaviento celebró su primera reunión sin Callado. Duró diez minutos.
Du står på side ét, to og fire.|Sales en las páginas uno, dos y cuatro.
Dykker fra Den sunkne by|Buzo de la Ciudad Hundida
Da Ysra faldt, kunne vi se bunden. Den her lå foran tronen.|Cuando cayó Ysra pudimos ver el fondo. Esto estaba ante el trono.
Jeg holder stadig vejret, når jeg sover.|Aún contengo la respiración cuando duermo.
Der er gader dernede. Jeg kunne vise dig vej.|Hay calles allá abajo. Podría enseñarte el camino.
Tørre sko. Jeg havde glemt, hvordan det føles.|Zapatos secos. Había olvidado lo que se siente.
Stensliber fra Krystaltinderne|Lapidario de los Picos de Cristal
Stenklangen sprang i tusind stykker. Jeg har slebet det største.|El Carillón de Piedra saltó en mil pedazos. He tallado el mayor.
Slå let på den. Hører du? Et a.|Dale un toque suave. ¿Oyes? Un la.
En god sten vil gerne ses. En dårlig vil gerne sælges.|Una buena piedra quiere que la vean. Una mala quiere que la vendan.
Luften er tyk hernede. Som suppe.|El aire es espeso aquí abajo. Como una sopa.
Slædefører fra Hvidvidden|Conductor de trineo del Páramo Blanco
Fenrisungen tog mine hunde. Du tog den. Så er du også min flok.|El Cachorro de Fenris se llevó a mis perros. Tú acabaste con él. Así que también eres de mi manada.
Vaks er en god hund. For varm, men god.|Rusty es un buen perro. Demasiado caliente, pero bueno.
Kalder I det her kulde?|¿A esto lo llaman frío?
Jeg har hængt slæden op. Det er første gang.|He colgado el trineo. Es la primera vez.
Stjernekigger fra Stjernetårnet|Astrónomo de la Torre de las Estrellas
Lytteren samlede på alt, der var værd at høre om. Det her er værd at eje.|El que Escucha coleccionaba todo lo que valía la pena oír. Esto vale la pena tenerlo.
Der er en ny stjerne over porten. Jeg har ikke givet den navn endnu.|Hay una estrella nueva sobre la puerta. Aún no le he puesto nombre.
Man kan tænke højt heroppe nu.|Aquí arriba ya se puede pensar en voz alta.
Kikkerten er din, når du vil. Tør linsen af bagefter.|El telescopio es tuyo cuando quieras. Limpia la lente después.
Hvor har du fundet den? Nej, sig det ikke.|¿Dónde encontraste eso? No, no me lo digas.
Den dér ting lyser. Er det meningen, at den lyser?|Esa cosa brilla. ¿Se supone que tiene que brillar?
Min mor fortalte om sådan en. Jeg troede, hun løj.|Mi madre me habló de uno así. Creí que mentía.
Hører du? Hammerslag. Det er en god lyd.|¿Oyes? Martillazos. Es un buen sonido.
Det ligner næsten en by. Næsten.|Casi parece una ciudad. Casi.
Grethe har smilet. Én gang. Jeg så det.|Grethe sonrió. Una vez. Yo lo vi.
Du kom ud af en revne. Folk plejer kun at gå ind i dem.|Saliste de una grieta. La gente normalmente solo entra en ellas.
Der er noget lilla på din støvle. Rør det ikke.|Tienes algo morado en la bota. No lo toques.
I går var her et bål. Se nu.|Ayer aquí había una hoguera. Mira ahora.
Jeg har fået en dør. Jeg har lukket den tolv gange i dag.|Ahora tengo una puerta. Hoy la he cerrado doce veces.
Flere kommer hver dag. De spørger alle efter dig.|Cada día llegan más. Todos preguntan por ti.
Solen stod op i sandet i dag. Helt af sig selv.|Hoy salió el sol en la arena. Él solito.
Amrek? Ham med solen? Du er altså ikke bange for noget.|¿Amrek? ¿El del sol? De verdad que no le temes a nada.
Der synges i skoven igen. Falsk, men højt.|Vuelven a cantar en el bosque. Desafinado, pero fuerte.
En konge af rødder. Hvad er det næste, en dronning af sten?|Un rey de raíces. ¿Qué será lo próximo, una reina de piedra?
Så er der lukket på Den sunkne kro. Det var på tide.|Así que la Posada Hundida ha cerrado. Ya era hora.
Du drak vel ikke noget dernede?|No beberías nada ahí abajo, ¿verdad?
Vindeby har åbnet skodderne. Alle på én gang.|Villaviento ha abierto las contraventanas. Todas a la vez.
En borgmester? Ja, ja. Nogen skulle jo gøre det.|¿Un alcalde? Bueno, bueno. Alguien tenía que hacerlo.
Vi kunne høre tinderne synge helt herned i nat.|Anoche oímos cantar a los picos hasta aquí abajo.
Du har krystal i skægget. Eller i håret. Overalt.|Tienes cristal en la barba. O en el pelo. Por todas partes.
Det gamle alter|El viejo altar
En velsignelse venter|Una bendición espera
Stenen er kold|La piedra está fría
Stenen er kold. Den varmes op igen, mens du er ude.|La piedra está fría. Se calentará de nuevo mientras estés fuera.
Navnene er slidt væk, men stenen er varm. Du kan bede om én ting.|Los nombres se han borrado, pero la piedra está caliente. Puedes pedir una cosa.
Rigdom|Riqueza
Styrke: 8 % mere skade i 15 minutter|Fuerza: 8 % más de daño durante 15 minutos
Liv: 8 % mere liv i 15 minutter|Vida: 8 % más de vida durante 15 minutos
Rigdom: 15 % mere guld og fund i 15 minutter|Riqueza: 15 % más de oro y hallazgos durante 15 minutos
8 % mere skade i 15 minutter|8 % más de daño durante 15 minutos
8 % mere liv i 15 minutter|8 % más de vida durante 15 minutos
15 % mere guld og fund i 15 minutter|15 % más de oro y hallazgos durante 15 minutos
Stjernekikkerten|El telescopio
Se efter noget sjældent|Buscar algo raro
Skyerne er i vejen|Las nubes estorban
Skyerne er i vejen. Prøv igen, når du har været ude.|Las nubes estorban. Inténtalo de nuevo después de salir.
Et kryds, ridset i en klippe langt ude. Du tegner det af.|Una cruz, grabada en una roca a lo lejos. La copias.
Du har allerede nok at lede efter.|Ya tienes bastante que buscar.
Vogterens kiste|El cofre del guardián
Den har ventet på dig|Te estaba esperando
I låget er der ridset et tal for hver vinter. Der er plads til én til.|En la tapa hay un número por cada invierno. Queda sitio para uno más.
Statuen|La estatua
Læg hånden på den|Poner la mano encima
5 % mere skade|5 % más de daño
5 % hurtigere løb|5 % más de velocidad al correr
5 % mindre skade taget|5 % menos de daño recibido
I 2 minutter, fra du går ud af lejren|Durante 2 minutos, desde que sales del campamento
Styrke fra statuen|Fuerza de la estatua
5 % mere skade i 2 minutter|5 % más de daño durante 2 minutos
5 % hurtigere løb i 2 minutter|5 % más de velocidad al correr durante 2 minutos
5 % mindre skade taget i 2 minutter|5 % menos de daño recibido durante 2 minutos
Læs på soklen|Leer el pedestal
Ansigtet er slidt væk. Nogen har gjort soklen ren, som om de venter på et nyt navn.|El rostro está borrado. Alguien ha limpiado el pedestal, como si esperaran un nuevo nombre.
I soklen er der hugget nye ord: Gik ned. Kom op igen.|En el pedestal hay palabras nuevas: Bajó. Volvió a subir.
Den rejsende|El viajero
Dér er du. Jeg har ventet på dig.|Ahí estás. Te estaba esperando.
Et øjeblik. Det er dig, jeg skal tale med.|Un momento. Es contigo con quien debo hablar.
Omrejsende|Mercader ambulante
Rasmus, omrejsende|Rasmus, mercader ambulante
En omrejsende har noget sjældent med til dig|Un mercader ambulante te trae algo raro
Jeg har kun én ting, og den er god. I morgen er jeg et andet sted.|Solo tengo una cosa, y es buena. Mañana estaré en otro sitio.
Se den i tasken|Verlo en la bolsa
Nej tak, gå bare|No, gracias, puedes irte
Lad mig tænke|Déjame pensarlo
Bud|Mensajero
Et bud har noget til dig|Un mensajero tiene algo para ti
Jeg fandt det her på en, der ikke skulle bruge det mere. Der er et kryds på.|Encontré esto en alguien que ya no lo necesitaba. Tiene una cruz marcada.
Har brug for hjælp|Necesita ayuda
En fremmed har brug for hjælp|Un forastero necesita ayuda
De tog alt på vejen herhen. Min datter er syg, og jeg har intet at betale med.|Me lo quitaron todo en el camino. Mi hija está enferma y no tengo con qué pagar.
Giv ham {0} guld|Darle {0} de oro
Giv ham to eliksirer|Darle dos pociones
Jeg kan ikke hjælpe|No puedo ayudar
Du har ikke to eliksirer|No tienes dos pociones
Tak. Jeg glemmer det ikke. Næste gang du kommer hjem, ligger der noget til dig.|Gracias. No lo olvidaré. La próxima vez que vuelvas a casa habrá algo esperándote.
En pakke til dig|Un paquete para ti
Der ligger en pakke ved bålet|Hay un paquete junto al fuego
På sedlen står der: "Fra os alle sammen."|La nota dice: «De parte de todos».
Et hul i jorden|Un hoyo en el suelo
Vaks har gravet noget op|Rusty ha desenterrado algo
Der er tandmærker på. Vaks ser meget stolt ud.|Tiene marcas de dientes. Rusty parece muy orgulloso.
Brændet er tørt|La leña está seca
Broks esse er rødglødende|La fragua de Brok está al rojo vivo
Essen har aldrig været varmere. Næste forstærkning får du for ingenting. Skynd dig.|La fragua nunca ha estado más caliente. El próximo refuerzo es gratis. Date prisa.
En gave fra Ejnar|Un regalo de Ejnar
Ejnar har betalt sin gæld|Ejnar ha pagado su deuda
På låget står der: "Hun er rask. Tak."|En la tapa dice: «Está curada. Gracias».
Nyt i lejren|Novedades en el campamento
{0} nye folk i lejren|{0} personas nuevas en el campamento
De har alle noget med til dig|Todas traen algo para ti
Bæltet er fyldt|Tu cinturón está lleno
Vagten i tårnet|El vigía de la torre
Har set {0} kister. De står på dit kort|Ha visto {0} cofres. Están en tu mapa
Har set en kiste. Den står på dit kort|Ha visto un cofre. Está en tu mapa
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
Du fandt {0}|Has encontrado {0}
Krybskytternes lejr|El Campamento de los Furtivos
De skød efter sangen|Disparaban hacia el canto
Den tavse eg|El Roble Callado
Ingen fugle her. Lyt selv|Aquí no hay pájaros. Escucha
Fuglefængerens tårn|La Torre del Pajarero
Burene står åbne. Næsten alle|Las jaulas están abiertas. Casi todas
Tornekredsen|El Círculo de Espinas
Den voksede, mens nogen sov i den|Creció mientras alguien dormía dentro
Grævlingegraven|La Tejonera
Nogen har gravet videre|Alguien siguió cavando
Honningkærren|El Carro de Miel
Bierne har spist det meste|Las abejas se han comido casi todo
Blomsterengen|El Prado de Flores
Sæt dig. Skoven synger for dig|Siéntate. El bosque canta para ti
Tørvegravernes lejr|El Campamento de los Turberos
De gravede for dybt og blev venlige med det, der kom op|Cavaron demasiado hondo y se hicieron amigos de lo que salió
Den gamle pil|El Viejo Sauce
Den græd ikke, før de hængte ham|No lloraba hasta que ahorcaron a un hombre
Det skæve vagttårn|La Atalaya Torcida
Det synker en tomme om året|Se hunde una pulgada al año
Offerstenene|Las Piedras de las Ofrendas
Mosen skal have noget. Den fik nogen|El pantano quiere algo. Se llevó a alguien
Mosekonens dør|La Puerta de la Bruja del Pantano
Den stod på klem|Estaba entreabierta
Den tabte pram|La Barcaza Perdida
Færgemanden stod af. For tidligt|El barquero se bajó. Demasiado pronto
Den tørre ø|La Isla Seca
Her kan man stå. Det er sjældent|Aquí se puede estar de pie. Es raro
Ørkenrøvernes lejr|El Campamento de los Bandidos del Desierto
De har vand. De deler ikke|Tienen agua. No la comparten
Brødrenes grave|Las Tumbas de los Hermanos
De ligger side om side og taler ikke sammen|Yacen uno junto al otro y no se hablan
Karavanernes fyr|El Faro de las Caravanas
Det viste vej. Så kom sandet|Mostraba el camino. Luego vino la arena
Solens ring|El Círculo del Sol
Bundet i middagssolen. Den går aldrig ned her|Atado al sol del mediodía. Aquí nunca se pone
Den plyndrede grav|La Tumba Saqueada
Tyvene gik ned. Ingen kom op med noget|Los ladrones bajaron. Nadie subió con nada
Den begravede vogn|El Carro Enterrado
Kamelerne nåede hjem|Los camellos llegaron a casa
Den hemmelige oase|El Oasis Secreto
Drik. Sig det ikke til nogen|Bebe. No se lo digas a nadie
Plyndrernes lejr|El Campamento de los Saqueadores
De tog det hele. Så kunne de ikke komme ud|Se lo llevaron todo. Luego no pudieron salir
Skafottet|El Patíbulo
Bødlen var den eneste, der mødte op|El verdugo fue el único que se presentó
Brandtårnet|La Torre de Incendios
Klokken ringede. Ingen løb|La campana sonó. Nadie corrió
Gabestokken|La Picota
Dømt for at lukke op|Condenado por abrir la puerta
Brønden uden bund|El Pozo sin Fondo
De smed ikke kun spande derned|No solo tiraban cubos
Flyttelæsset|El Carro de la Mudanza
Pakket i hast. Aldrig kørt|Cargado con prisa. Nunca salió
Rosenhaven|El Jardín de Rosas
Nogen vander den stadig|Alguien aún lo riega
Krystalminernes lejr|El Campamento de la Mina de Cristal
De synger, mens de hugger. Falsk|Cantan mientras pican. Desafinan
Ørnens rede|El Nido del Águila
Den, der bor her, kom aldrig ned igen|Quien vive aquí nunca volvió a bajar
Ekkotårnet|La Torre del Eco
Råb, og det svarer før dig|Grita, y responde antes que tú
Klangringen|El Círculo de los Tonos
Hver krystal holder på en stemme. Én lever|Cada cristal guarda una voz. Una está viva
Revnen, der nynner|La Fisura que Tararea
Tonen kommer nedefra|El tono viene de abajo
Bjergbærernes last|La Carga de los Porteadores
De satte den fra sig for at se på udsigten|La dejaron para mirar las vistas
Herfra kan man se alt det, man har gået|Desde aquí se ve todo lo que has caminado
Genvej til lejren|Atajo al campamento
En genvej er åben|Hay un atajo abierto
Den går hjem til lejren, og du kan gå tilbage igen|Lleva al campamento, y puedes volver por él
Vejen deler sig|El camino se divide
Den døde skov er vejen i historien. Sangskoven er en stille omvej|El Bosque Muerto es el camino de la historia. El Bosque Cantor es un desvío tranquilo
Prøvesten: {0}|Piedra de prueba: {0}
En prøvesten er vågnet: {0}|Ha despertado una piedra de prueba: {0}
Prøven er bestået: {0}|Prueba superada: {0}
Prøvestenen sover igen|La piedra de prueba vuelve a dormir
Den venter på dig|Te está esperando
Sværmen|El Enjambre
Rækken|La Fila
Kredsen|El Círculo
Horden|La Horda
Udfordreren|El Retador
Parret|La Pareja
Mange, svage og tæt sammen|Muchos, débiles y muy juntos
De står på linje|Están en línea
Skytter hele vejen rundt|Tiradores por todos lados
Din store evne er ladet|Tu habilidad definitiva está cargada
Én, der er værd at prøve kræfter med|Un rival a tu altura
To stærke på én gang|Dos fuertes a la vez
Prøvet og bestået|Prueba superada
Bestå {0} styrkeprøver|Supera {0} pruebas de fuerza
Tilbage fra de døde|De vuelta de entre los muertos
Saml {0} dødsmærker|Reúne {0} marcas de muerte
Saml et dødsmærke|Reúne una marca de muerte
Dødsporten|La Puerta de la Muerte
Dødsport: {0}|Puerta de la muerte: {0}
Dødsporte|Puertas de la muerte
Dødsport, trin {0}: kræver niveau {1}|Puerta de la muerte, grado {0}: requiere nivel {1}
Dødsmærker: {0} af {1}|Marcas de muerte: {0} de {1}
{0}: trin {1}, kræver niveau {2}|{0}: grado {1}, requiere nivel {2}
Porten kræver niveau {0}|La puerta requiere el nivel {0}
Gå ind igen, hvis du tør alligevel|Entra otra vez si te atreves de todos modos
Du har fundet en dødsport|Has encontrado una puerta de la muerte
Den kræver niveau {0}. Den er kun for den, der har lyst|Requiere el nivel {0}. Es solo para quien tenga ganas
Du har fået et dødsmærke|Has recibido una marca de muerte
+{0} % skade og +{1} % liv for altid. {2} af {3}|+{0} % de daño y +{1} % de vida para siempre. {2} de {3}
Porten er åben til trin {0}|La puerta está abierta hasta el grado {0}
Fæld herren, eller gå op igen|Derrota al señor o vuelve a subir
Du er stærk nok til dødsporten i {0}|Ya tienes fuerza para la puerta de la muerte de {0}
Den første krypt|La Primera Cripta
Rodens underside|El Envés de la Raíz
Køkkenet under kroen|La Cocina bajo la Posada
Galgehulen|La Cueva de la Horca
Den sorte sols kammer|La Cámara del Sol Negro
Den nederste esse|La Fragua más Honda
Under tidevandet|Bajo la Marea
Den tolvte time|La Duodécima Hora
Isens hjerte|El Corazón del Hielo
Den knuste tone|La Nota Quebrada
Abbed Ulrik den Glemte|El abad Ulrik el Olvidado
Rodfader|El Padre de las Raíces
Kokken Slam|El cocinero Fango
Den Hængte|El Ahorcado
Den Sorte Sol|El Sol Negro
Hammerfader Dorn|Dorn, Padre del Martillo
Den Druknede Søster|La Hermana Ahogada
Natvægter Tolv|El sereno Doce
Isjomfruen|La Doncella de Hielo
Den Knuste Tone|La Nota Quebrada
Morvar fik klokken efter mig. Jeg fik aldrig lov at dø.|Morvar recibió la campana después de mí. A mí nunca me dejaron morir.
Ring igen. Ring, til de kommer op.|Toca otra vez. Toca hasta que suban.
Klostrets første abbed. Hans navn blev hugget ud af alle bøger.|El primer abad del monasterio. Arrancaron su nombre de todos los libros.
Når klokken slår, er midten farlig først og kanten bagefter.|Cuando suena la campana, primero es peligroso el centro y luego el borde.
Ulrik? Det navn har jeg kun set som et hul i en bog.|¿Ulrik? Ese nombre solo lo he visto como un agujero en un libro.
Alt, hvad du går på, er mig.|Todo lo que pisas soy yo.
Jeg har drukket kongers blod. Dit er tyndt.|He bebido sangre de reyes. La tuya es aguada.
Rodkongen var kun et skud på ham.|El Rey de las Raíces era solo un brote suyo.
Bliv ikke stående, hvor jorden slår revner.|No te quedes donde se agrieta el suelo.
Skoven sover tungt i dag. Var det dig?|El bosque duerme hondo hoy. ¿Has sido tú?
Gryden mangler noget. Den mangler altid noget.|A la olla le falta algo. Siempre le falta algo.
Rør rundt! Rør rundt!|¡Remueve! ¡Remueve!
Han lavede mad til kroen. Så slap maden op, men ikke gæsterne.|Cocinaba para la posada. Luego se acabó la comida, pero no los huéspedes.
Han kan ikke dreje, når han løber. Træd til siden.|No puede girar cuando corre. Apártate.
Jeg har spist på den kro. Sig ikke mere.|Yo comí en esa posada. No digas más.
De tog ned rebet. De tog ikke mig ned.|Bajaron la soga. A mí no me bajaron.
Du er ikke den første, der kom for sent.|No eres el primero que llega tarde.
Dømt for noget, en anden gjorde. Den anden er død nu.|Condenado por algo que hizo otro. El otro ya está muerto.
Han lander, hvor du står. Rul, når ringen kommer.|Cae donde estás tú. Rueda cuando salga el círculo.
Rebet hænger stille nu. Tak.|La soga cuelga quieta ahora. Gracias.
Amrek tog lyset med sig. Jeg er resten.|Amrek se llevó la luz. Yo soy lo que queda.
Se ikke op. Der er ikke noget deroppe mere.|No mires arriba. Ya no hay nada allí.
Solens bagside har også en konge.|La otra cara del sol también tiene un rey.
Strålerne drejer. Gå med dem rundt.|Los rayos giran. Camina con ellos.
Der var en skygge på solen i går. Den er væk.|Ayer había una sombra en el sol. Ya no está.
Kharn var min lærling. Han var den blide.|Kharn fue mi aprendiz. Él era el amable.
Koldt jern knækker. Lad os se, hvad du er.|El hierro frío se parte. Veamos qué eres tú.
Den første smed under klostret. Hans ild gik ud, og han smedede videre.|El primer herrero bajo la abadía. Su fuego se apagó, y él siguió forjando.
Lok ham ind i en mur, når han løber. Så er han åben.|Atráelo contra un muro cuando corra. Entonces queda expuesto.
Dorn lærte min farfars farfar at slå. Og du slog ham.|Dorn enseñó a golpear al abuelo de mi abuelo. Y tú lo golpeaste a él.
Min søster fik kronen. Jeg fik havet på hovedet.|Mi hermana recibió la corona. A mí me cayó el mar encima.
Træk vejret. Bare én gang. Så er det overstået.|Respira. Solo una vez. Y se habrá acabado.
Ysra havde en søster. Det står der ingen steder.|Ysra tenía una hermana. No está escrito en ninguna parte.
Kuglerne følger dig, men de er langsomme. Løb i en bue.|Los orbes te siguen, pero son lentos. Corre en curva.
Så Ysra havde en søster. Stakkels begge to.|Así que Ysra tenía una hermana. Pobrecitas las dos.
Klokken er tolv. Den har været tolv længe.|Son las doce. Hace mucho que son las doce.
Alle skal være inde nu. Alle.|Todos deben estar dentro ya. Todos.
Han gik runden hver nat. Så blev det ikke morgen.|Hacía su ronda cada noche. Luego ya no amaneció.
Tæl slagene. Der er altid en pause efter det sidste.|Cuenta las campanadas. Siempre hay una pausa tras la última.
Klokken slog ét i nat. For første gang i mange år.|Anoche el reloj dio la una. Por primera vez en muchos años.
Stå stille. Så gør det ikke ondt.|No te muevas. Así no dolerá.
Du er varm endnu. Det går over.|Aún estás caliente. Ya se pasará.
Hun frøs ihjel, mens hun ventede på nogen. Hun venter endnu.|Murió de frío esperando a alguien. Aún espera.
Når alt bliver mørkt, så find en af de lyse pletter.|Cuando todo se oscurezca, busca una de las manchas de luz.
Det er mildere i dag. Mærker I det?|Hoy hace menos frío. ¿Lo notan?
Bjerget sang engang. Jeg er der, hvor det holdt op.|La montaña cantó una vez. Yo soy donde dejó de hacerlo.
En tone til. Den, der flækker alt.|Una nota más. La que lo parte todo.
Et stykke af bjerget, som slog sig løs, da sangen stoppede.|Un trozo de la montaña que se desprendió cuando cesó el canto.
Bølgerne kommer indefra og ud. Gå ind, når den første er slået.|Las ondas van de dentro hacia fuera. Entra cuando haya pasado la primera.
Bjerget nynnede i morges. Jeg svarede.|La montaña tarareaba esta mañana. Le respondí.
Dit hjem|Tu hogar
Seng, skab og våben|Cama, armario y armas
En hytte med plads til fire våben på væggen. En nat i sengen giver 10 % mere erfaring i 15 minutter.|Una cabaña con sitio para cuatro armas en la pared. Una noche en la cama da un 10 % más de experiencia durante 15 minutos.
Et rigtigt hus med plads til seks våben. En nat i sengen giver 15 % mere erfaring i 15 minutter.|Una casa de verdad con sitio para seis armas. Una noche en la cama da un 15 % más de experiencia durante 15 minutos.
Din egen gård med plads til otte våben. En nat i sengen giver 20 % mere erfaring i 20 minutter.|Tu propia granja con sitio para ocho armas. Una noche en la cama da un 20 % más de experiencia durante 20 minutos.
Våbenvæggen|La pared de armas
Våbenvæggen, {0} af {1}|La pared de armas, {0} de {1}
{0} af {1} våben|{0} de {1} armas
Hvert våben på væggen giver 1 % mere skade.|Cada arma en la pared da un 1 % más de daño.
Hæng op: {0}|Colgar: {0}
Tag et våben ned|Descolgar un arma
Lad det hænge|Dejarla colgada
Det kommer op i tasken.|Va a la bolsa.
{0} % mere skade fra væggen|{0} % más de daño por la pared
Væggen er tom. Et sjældent våben, du ikke bruger mere, kan hænge her og gøre dig stærkere.|La pared está vacía. Un arma rara que ya no uses puede colgar aquí y hacerte más fuerte.
Din seng|Tu cama
Dit telt|Tu tienda
Læg dig lidt|Acostarte un rato
Du er udhvilet|Descanso completo
Udhvilet|Descansado
{0} % mere erfaring i {1} minutter|{0} % más de experiencia durante {1} minutos
Du er ikke træt endnu. Sengen står her, når du kommer hjem igen.|Aún no tienes sueño. La cama estará aquí cuando vuelvas a casa.
Klædeskabet|El armario
Skift udseende|Cambiar el aspecto
Den sidste, der faldt for dig|El último que cayó ante ti
Den sidste, der faldt for dig.|El último que cayó ante ti.
Så dybt har du været.|Hasta aquí has bajado.
Der er stadig plads øverst.|Aún queda sitio arriba del todo.
Revne {0}|Grieta {0}
Så dybt har du været|Hasta aquí has bajado
Der er stadig plads øverst|Aún queda sitio arriba del todo
Der er fest i lejren|Hay fiesta en el campamento
Sæt dig til bords. Den er for dig|Siéntate a la mesa. Es por ti
Det er markedsdag|Es día de mercado
Fremmede boder ved bålet, og Ylva sælger billigere|Puestos nuevos junto al fuego, e Ylva vende más barato
Vagten har set fakler ude på vejen|La guardia ha visto antorchas en el camino
Ring med portklokken, når du er klar til at tage imod dem|Toca la campana de la puerta cuando quieras recibirlos
Solveig|Solveig
Trine|Trine
Holger|Holger
Synger ved bålet|Canta junto al fuego
Bytter tre for én|Cambia tres por uno
Smag, det er gratis|Prueba, es gratis
Sæt dig. Den næste er god.|Siéntate. La próxima es buena.
Strengene er kolde. Giv mig et øjeblik.|Las cuerdas están frías. Dame un momento.
Tre for én. Bedre bliver det ikke.|Tres por uno. No hay trato mejor.
Vis mig, hvad du ikke vil have.|Enséñame lo que no quieras.
Smag først. Spørg bagefter.|Primero prueba. Pregunta después.
Det er pølse. Jeg siger ikke af hvad.|Es salchicha. No digo de qué.
Den gik ned, da alle gik hjem. {0} så op og slog blikket ned.|Todos se fueron a casa, uno solo bajó. {0} alzó la vista y la apartó.
{0} var stor, og natten var lang. Nu er der kun denne sang.|{0} fue grande y la noche, un quebranto. Ya no queda más que este canto.
Syv mand sagde: det kan ikke ske. {0} sagde det samme, og faldt ned.|Siete hombres dijeron: no puede pasar. {0} dijo lo mismo y cayó sin hablar.
Hæld op for den, der gik derud. {0} blev derude. Her er lys og brød.|Sirvan por quien allá fuera quedó. {0} no volvió. Aquí hay pan, luz y calor.
Der gik en helt ud ad porten i dag. Vi synger resten, når turen er slut.|Hoy un héroe la puerta cruzó. Cantaremos el resto cuando acabe lo que empezó.
Visen bliver i hovedet|La canción se te queda en la cabeza
10 % mere guld og mere liv, der kommer igen, i 10 minutter|10 % más de oro y la vida se recupera antes durante 10 minutos
Kom med tre ting af samme slags sjældenhed. Så får du én, der er bedre.|Tráeme tres cosas de la misma rareza. Te daré una mejor.
Trine bytter|Trine hace trueque
Tre af dine for én af mine. Jeg tager dem, du har mindst brug for.|Tres de las tuyas por una mía. Me quedo con las que menos necesitas.
Byt: {0}|Cambiar: {0}
Ikke i dag|Hoy no
Du har fået. Lad være med at se på mig på den måde.|Ya te di lo tuyo. No me mires así.
Det smager af røg og peber|Sabe a humo y pimienta
15 % mere guld og fund i 15 minutter, og bæltet er fyldt|15 % más de oro y hallazgos durante 15 minutos, y tu cinturón está lleno
Der er mere, hvis du kan. Det kan ingen.|Hay más, si puedes. Nadie puede.
Mæt og glad|Barriga llena, corazón contento
10 % mere skade og liv i 20 minutter, og {0} guld fra dem alle sammen|10 % más de daño y vida durante 20 minutos, y {0} de oro de parte de todos
Festbordet|La mesa del banquete
Sæt dig til bords|Siéntate a la mesa
Slå alarm|Dar la alarma
De er ved porten!|¡Están en la puerta!
Ind i teltene! Nu!|¡A las tiendas! ¡Ya!
Hold dem ude ved porten!|¡No los dejes pasar de la puerta!
Jeg vidste det. Jeg sagde det.|Lo sabía. Lo dije.
Lejren bliver angrebet|Atacan el campamento
Hold porten|Defiende la puerta
Den sidste flok|El último grupo
Der kommer flere|Vienen más
Deres fører er med|Su cabecilla viene con ellos
Porten holdt|La puerta resistió
Lejren har lagt en tak til dig ved porten|El campamento te ha dejado un regalo junto a la puerta
De andre løb til|Los demás acudieron corriendo
Resten blev jaget væk. Du er på benene igen|El resto fue expulsado. Ya estás de nuevo en pie
Du stod der bare. Midt i porten.|Te plantaste ahí. En medio de la puerta.
Jeg gemte mig bag gryden. Fortæl det ikke til nogen.|Me escondí detrás de la olla. No se lo cuentes a nadie.
Hvis de kommer igen, så ring. Så gemmer jeg mig igen.|Si vuelven, toca la campana. Yo volveré a esconderme.
De, der bliver siddende|Las que se Quedan
Vejen tilbage|El Camino de Vuelta
Kåben, ingen så|La Capa que Nadie Vio
Vædderens pande|La Frente del Carnero
Muren, der husker|El Muro que Recuerda
Ilden, der ikke sover|El Fuego que No Duerme
Gnisten i isen|La Chispa en el Hielo
Det brudte lys|La Luz Quebrada
Stjernerytterens støvler|Las Botas del Jinete Estelar
Lænkede skridt|Pasos Encadenados
Krogen fra graven|El Garfio de la Tumba
Hornet, de døde hører|El Cuerno que Oyen los Muertos
Den summende streng|La Cuerda que Zumba
Den, der venter|El que Espera
Byttets navn|El Nombre de la Presa
Dolkene bliver siddende i fjenderne. Rammer du med noget andet, bliver de alle revet ud på én gang.|Las dagas se quedan clavadas en los enemigos. Si golpeas con otra cosa, se arrancan todas a la vez.
Du kan springe tilbage til det sted, du kom fra, hvis du bruger evnen igen inden for tre sekunder.|Puedes volver de un salto al lugar de donde viniste si usas la habilidad otra vez antes de tres segundos.
Novaen skjuler dig i to et halvt sekund. Dit første slag bryder skyggen og rammer tre gange så hårdt. Bosser ser dig stadig.|La nova te oculta durante dos segundos y medio. Tu primer golpe rompe la sombra y pega el triple de fuerte. Los jefes te siguen viendo.
Muren gemmer hvert slag, den tager. Når du sænker skjoldet, slår den dem alle tilbage i ét brag.|El muro guarda cada golpe que recibe. Cuando bajas el escudo, los devuelve todos en un solo estallido.
Du skubber fjenderne foran dig og kaster dem til sidst. Står der en mur, bliver de knust mod den.|Empujas a los enemigos delante de ti y al final los lanzas. Si hay un muro, se estrellan contra él.
Ilden går ikke ud, så længe du bliver ved med at slå, og den vokser for hvert slag.|El fuego no se apaga mientras sigas golpeando, y crece con cada golpe.
Rammer ildkuglen en kold eller frossen fjende, springer isen og river alle omkring den.|Si la bola de fuego da a un enemigo helado o congelado, el hielo estalla y desgarra a todos a su alrededor.
Du rider selv på meteoren. Intet kan ramme dig, før du lander sammen med den.|Montas el meteorito. Nada puede darte hasta que aterrices con él.
Hvert skud, der flyver gennem isen, deler sig i tre.|Cada disparo que atraviesa el hielo se divide en tres.
Rammer du en fjende, springer alle dine faldne hen til den og slår med det samme.|Si das a un enemigo, todos tus caídos saltan hacia él y golpean al instante.
Spyddet har modhager og river alle, det rammer, ind til dig.|La lanza tiene púas y arrastra hacia ti a todos los que alcanza.
Forbandede fjender er lænket sammen. Rammer du én, mærker de andre det halve.|Los enemigos malditos están encadenados. Si das a uno, los demás sienten la mitad.
Der løber et lyn mellem dine fælder, også lige efter at de er klappet. Det brænder alle, der går igennem.|Entre tus trampas corre un rayo, incluso justo después de cerrarse. Quema a todos los que lo cruzan.
Står du stille, får viften en pil mere for hvert halve sekund, op til fem.|Si no te mueves, el abanico gana una flecha cada medio segundo, hasta cinco.
Jagten udpeger ét bytte, som falken bliver ved med at slå ned på. Fælder du det, begynder jagten forfra.|La caza señala una presa sobre la que el halcón se lanza una y otra vez. Si la abates, la caza vuelve a empezar.
{0} dolke|{0} dagas
Fra skyggen|Desde la sombra
{0} slag tilbage|{0} golpes devueltos
Slaget tilbage|Golpe devuelto
Byttet|La presa
Den faldende klokke|La Campana que Cae
Gå væk fra klokken, og løb så helt ind til den. Dér når klangen dig ikke|Aléjate de la campana y luego corre hasta pegarte a ella. Ahí no te alcanza el tañido
Den glødende kæde|La Cadena al Rojo
Kæden lukker sig om dig. Løb ud gennem hullet|La cadena se cierra a tu alrededor. Sal corriendo por el hueco
Koret|El Coro
Gulvet rammes ét stykke ad gangen. Gå hen, hvor det lige har slået ned|El suelo recibe golpes por partes. Ve a donde acaba de golpear
Under loftet|Bajo el Techo
Løb fra skyggen på gulvet. Når den står stille, falder hun|Huye de la sombra del suelo. Cuando se detiene, ella cae
Den flyvende krone|La Corona Voladora
Kronen kommer tilbage. Bliv væk fra hele buen|La corona vuelve. Aléjate de toda la curva
Tre snit i mørket|Tres Cortes en la Oscuridad
Gå til siden for hver streg. Der kommer tre|Apártate de cada línea. Vienen tres
Bredsiden|La Andanada
Kuglerne kommer fra den ene side til den anden. Gå hen, hvor de lige har ramt|Las balas van de un lado a otro. Ve a donde acaban de caer
Havets hvirvel|El Remolino del Mar
Stil dig mellem de to arme af vand|Colócate entre los dos brazos de agua
Jagten|La Caza
Den løber rundt om dig. Gå til siden, når stregen kommer|Corre a tu alrededor. Apártate cuando salga la línea
Den lytter|Está escuchando
Stå helt stille, til den er færdig med at lytte|No te muevas nada hasta que termine de escuchar
Solhjulet|La Rueda Solar
Gå med strålerne rundt. Det er lettest tæt på ham|Camina en círculo con los rayos. Es más fácil cerca de él
De jagende rødder|Las Raíces Cazadoras
Løb fra rødderne. Lok dem ind i ham selv, så er han åben|Huye de las raíces. Llévalas hasta él y quedará expuesto
Sidste omgang|Última Ronda
Stil dig mellem tønderne|Colócate entre los barriles
Den klingende sten|La Piedra Resonante
Halvdelen af gulvet slår først. Gå så derhen, hvor det lige har slået|Primero golpea medio suelo. Luego ve a donde acaba de golpear
Afstemningen|La Votación
Den ene halvdel slår først. Gå så over på den|Una mitad golpea primero. Luego pásate a ella
De tretten slag|Las Trece Campanadas
Slagene går rundt som et ur. Gå ud af midten før det sidste|Los golpes giran como un reloj. Sal del centro antes del último
Flettede rødder|Raíces Trenzadas
Stil dig i et hul mellem rødderne, og flyt dig så ét skridt|Colócate en un hueco entre las raíces y luego muévete un paso
Slaggefloden|El Río de Escoria
Find den tørre stribe. Den flytter sig én gang|Busca la franja seca. Se mueve una vez
De to klokker|Las Dos Campanas
Løb ind til klokken, hver gang en er faldet|Corre hacia la campana cada vez que caiga una
Den drejende kæde|La Cadena Giratoria
Hullet i kæden drejer. Følg det, og løb ud|El hueco de la cadena gira. Síguelo y sal corriendo
Fem reb|Cinco Sogas
Gå til siden for hver streg. Der kommer fem|Apártate de cada línea. Vienen cinco
De fire strømme|Las Cuatro Corrientes
Stil dig mellem to af armene|Colócate entre dos de los brazos
Vinterstille|Silencio de Invierno
Stå helt stille, begge gange hun lytter|No te muevas nada las dos veces que escuche
Den sorte krans|La Guirnalda Negra
Gå med strålerne rundt. Halvvejs vender de|Camina en círculo con los rayos. A medio camino cambian de sentido
Hele skovens rødder|Las Raíces de Todo el Bosque
Hele kælderen|La Bodega Entera
Stil dig mellem tønderne. Der kommer to rækker|Colócate entre los barriles. Vienen dos filas
Den knuste skala|La Escala Rota
Skift plads tre gange. Gå altid derhen, hvor det lige har slået|Cambia de sitio tres veces. Ve siempre a donde acaba de golpear
Midnatsrunden|La Ronda de Medianoche
Skift side, hver gang der er slået. Der kommer fire slag|Cambia de lado tras cada golpe. Vienen cuatro golpes
Stå stille!|¡No te muevas!
Den hørte dig ikke|No te ha oído
For|A favor
Imod|En contra
Den hvide dame|La Dama Blanca
Hun går den samme vej hver nat. Hun har glemt hvorhen.|Recorre el mismo camino cada noche. Ha olvidado hacia dónde.
Kulkongen|El Rey Carbonero
Han brændte skoven én gang. Den har ikke glemt det.|Quemó el bosque una vez. El bosque no lo ha olvidado.
Gnistmoderen|La Madre de las Chispas
Hver gnist herude er et af hendes børn.|Cada chispa de aquí es una de sus hijas.
Månesangeren|La Cantora de la Luna
Hun synger kun, når månen hører efter.|Solo canta cuando la luna escucha.
Den blinde stjerneseer|El Astrólogo Ciego
Han så for længe på den forkerte stjerne.|Miró demasiado tiempo la estrella equivocada.
Sangmoderen|La Madre de las Canciones
Alle viser i skoven begyndte med hende.|Todas las canciones del bosque empezaron con ella.
Mosebruden|La Novia del Pantano
Brylluppet blev udsat. Hun venter stadig.|La boda se aplazó. Ella sigue esperando.
Den gyldne skarabæ|El Escarabajo de Oro
Den rullede solen op hver morgen. Så tabte den den.|Cada mañana subía el sol rodando. Luego se le cayó.
Lygtetænderen|El Farolero
Han tændte hver lygte i byen. Ingen slukkede ham.|Encendía todos los faroles del pueblo. A él nadie lo apagó.
Tusindklang|Milsones
Slå på den, og hele bjerget svarer.|Golpéalo y responde toda la montaña.
Set ved {0}, kun om natten|Visto cerca de {0}, solo de noche
Et glemt lys brænder igen|Una luz olvidada vuelve a arder
{0} af 3 i {1}|{0} de 3 en {1}
De tre lys i {0} brænder|Arden las tres luces de {0}
Alle glemte lys brænder|Arden todas las luces olvidadas
Ingen har set det i hundrede år|Nadie ha visto eso en cien años
Et lille lys|Una lucecita
Det vil have dig med|Quiere que la sigas
Kisten flyttede sig|El cofre se movió
Nu er kisten træt|Ahora el cofre está cansado
Den bliver stående|Se queda quieto
Blodstenen|La Piedra de Sangre
Den tager af dit liv og giver igen. Gå, når du har fået nok|Toma de tu vida y da algo a cambio. Vete cuando tengas bastante
Du har ikke liv nok at give af|No tienes suficiente vida que dar
Blodstenen er stille igen|La Piedra de Sangre vuelve a callar
Du gav den alt, den ville have|Le diste todo lo que quería
Den sovende|El Durmiente
Den sovendes skat|El tesoro del Durmiente
Den vågnede aldrig|No llegó a despertar
Flere fund og mere guld et stykke tid|Más hallazgos y más oro durante un rato
For hver bunke sover den lettere|Con cada montón duerme más ligero
Den vågnede|Se ha despertado
Zzz|Zzz
Du bærer ilden|Llevas el fuego
Nå hen til det kolde fyrfad, før den går ud|Llega al brasero frío antes de que se apague
Ilden nåede frem|El fuego llegó a su destino
{0} et stykke tid|{0} durante un rato
Ilden gik ud|El fuego se apagó
Du kan hente den igen|Puedes volver a buscarlo
Friske spor|Huellas frescas
Noget sjældent er gået den vej|Algo raro se fue por ahí
De glemte lys|Las Luces Olvidadas
Tre i hvert land. Når de alle brænder, får du landets gave|Tres en cada tierra. Cuando arden todas, recibes el don de la tierra
{0}: {1} af 3|{0}: {1} de 3
Et koldt fyrfad står frit, langt fra vejen|Hay un brasero frío al descubierto, lejos del camino
Noget lyser svagt under en bunke krukker|Algo brilla débilmente bajo un montón de vasijas
Et lille lys i luften vil vise vej|Una lucecita en el aire quiere mostrar el camino
+3 % liv for altid|+3 % de vida para siempre
+1,5 liv i sekundet for altid|+1,5 de vida por segundo para siempre
+3 % skade for altid|+3 % de daño para siempre
+3 % fart for altid|+3 % de velocidad para siempre
+3 % kortere ventetid for altid|+3 % menos de recarga para siempre
+1 mana i sekundet for altid|+1 de maná por segundo para siempre
+2 % undvigelse for altid|+2 % de esquiva para siempre
+15 % guld for altid|+15 % de oro para siempre
+10 % flere fund for altid|+10 % de hallazgos para siempre
+2 % kritisk chance for altid|+2 % de probabilidad de crítico para siempre
{0} nye opgaver i lejren|{0} misiones nuevas en el campamento
1 ny opgave i lejren|1 misión nueva en el campamento
{0} venter på dig|{0} te espera
I gang|En curso
Kan afsluttes|Lista para entregar
Portalen åbner sig ikke|El portal no se abre
Portalen slipper dig ikke ind|El portal no te deja entrar
Portal til lejren|Portal al campamento
Ikke midt i en kamp mod en boss|No en plena pelea con un jefe
Ikke midt i en kamp mod en leder|No en plena pelea con un cabecilla
Ikke så tæt på en boss|No tan cerca de un jefe
Klar igen om {0}|Listo de nuevo en {0}
Portalen falder sammen|El portal se derrumba
Portalen står allerede åben|El portal ya está abierto
Se den|Verlo
Se dem|Verlos
Se, hvad han kan gøre|Mira lo que puede hacer
Tag den|Tomar
Slå på den her|Golpear esta
Gratis|Gratis
Du kan tage én af dem.|Puedes llevarte una.
Tryk på en ting for at se den.|Toca un objeto para verlo.
Sådan ser du ud med den|Así te ves con él
Du har valgt et andet udseende under Karakter. Det skjuler den her, til du vælger det fra.|Has elegido otro aspecto en Personaje. Oculta este hasta que lo quites.
Ikke midt i en prøve|No en medio de una prueba
Ikke, mens ritualet er i gang|No durante el ritual
Ikke, mens der er fjender på dig|No mientras te ataquen enemigos
Portal hjem|Portal a casa
Gå hjem og sælg, og kom tilbage til samme sted|Ve a casa a vender y vuelve al mismo lugar
Lås|Bloquear
Lås op|Desbloquear
Låst op|Desbloqueado
Låst. Den kan ikke sælges eller smadres|Bloqueado. No se puede vender ni destruir
Du har låst den ting. Lås den op i tasken, hvis Brok skal bruge den.|Has bloqueado este objeto. Desbloquéalo en la bolsa si Brok debe usarlo.
Det, der er bedre end dit eget, bliver aldrig solgt. Det gør det, du har låst, heller ikke.|Lo que es mejor que lo tuyo nunca se vende. Lo que has bloqueado, tampoco.
Største slag {0}|Mayor golpe {0}
+{0} % mod dit forrige udstyr|+{0} % frente a tu equipo anterior
−{0} % mod dit forrige udstyr|−{0} % frente a tu equipo anterior
Det samme som dit forrige udstyr|Igual que con tu equipo anterior
Øv dig, og se din skade|Practica y mira tu daño
Én sjælden handel|Un trato poco común
Sylfest har én sjælden ting med|Sylfest trae un objeto raro
Pas på den. Jeg gjorde det ikke.|Cuídalo. Yo no lo hice.
Sylfest|Sylfest
{0}. Halv pris, fordi den er tung at bære.|{0}. A mitad de precio, porque pesa mucho.
Ikke lige nu|Ahora no
Jeg har kun én ting med. Til gengæld er den god.|Solo traigo una cosa. Pero es buena.
Jeg rejser i morgen. Det gør jeg altid.|Mañana me voy. Siempre me voy.
Træk et kort|Sacar una carta
Runa lægger kort ved bålet|Runa echa las cartas junto al fuego
Det var det kort, jeg også ville have taget.|Esa es la carta que yo también habría sacado.
Tre kort med bagsiden op. Nej, vent. Du må gerne se dem.|Tres cartas boca abajo. No, espera. Puedes verlas.
{0}: {1} i 20 minutter|{0}: {1} durante 20 minutos
{0} i 20 minutter|{0} durante 20 minutos
8 % mere skade|8 % más de daño
10 % mere liv|10 % más de vida
15 % mere guld og fund|15 % más de oro y hallazgos
Sværdet|La Espada
Træet|El Árbol
Månen|La Luna
Kortene ligger klar. De har ventet på dig.|Las cartas están listas. Te estaban esperando.
Træk et kort. Det bider ikke. Ikke det første.|Saca una carta. No muerde. La primera no.
Et gratis slag med hammeren|Un martillazo gratis
Eskil forstærker én ting gratis|Eskil refuerza un objeto gratis
Den holdt. Den holdt! Sig det til Brok.|Aguantó. ¡Aguantó! Díselo a Brok.
Eskil|Eskil
Vælg én ting, du har på. Jeg slår ét slag, og det er gratis.|Elige algo que lleves puesto. Doy un solo golpe, y es gratis.
{0} til +{1}|{0} a +{1}
Den er blevet stærkere|Se ha vuelto más fuerte
Jeg er i lære. Sig det ikke til Brok, hvis det går galt.|Soy aprendiz. No se lo digas a Brok si sale mal.
Første gang er gratis. Det siger mester, man skal sige.|La primera vez es gratis. El maestro dice que hay que decirlo.
Den stod her i morges|Estaba aquí esta mañana
Der står en fremmed kiste i lejren|Hay un cofre desconocido en el campamento
En drivvåd kiste|Un cofre empapado
Ingen ved, hvem der har stillet den. I låget står der dit navn, stavet forkert.|Nadie sabe quién lo puso. En la tapa está tu nombre, mal escrito.
Vælg en ædelsten|Elige una gema
Hjørdis har ædelsten med fra bjerget|Hjørdis trae gemas de la montaña
Godt. Så kan jeg gå oprejst igen.|Bien. Ya puedo andar erguida otra vez.
Hjørdis|Hjørdis
Tag én. Så er der to tilbage, og det er lige, hvad jeg kan bære.|Toma una. Así quedan dos, justo lo que puedo cargar.
Tre sten i lommen, og jeg kan kun bære to.|Tres piedras en el bolsillo, y solo puedo cargar dos.
Bjerget gav mig dem. Jeg gav det min hammer.|La montaña me las dio. Yo le di mi martillo.
Et kort med et kryds|Un mapa con una cruz
Ask har fundet et skattekort|Ask ha encontrado un mapa del tesoro
Grav dybt. Dybere end det.|Cava hondo. Más hondo que eso.
Ask|Ask
Kortet er ægte. Krydset er i hvert fald.|El mapa es auténtico. La cruz, al menos.
Tag kortet|Tomar el mapa
Jeg fandt et kryds. Jeg har for ondt i knæet til resten.|Encontré una cruz. Me duele demasiado la rodilla para el resto.
Kort er lette. Det er spaden, der er tung.|Los mapas pesan poco. Lo que pesa es la pala.
Du har jo lommerne fulde af kort. Så tag min pung i stedet, den er lettere.|Ya tienes los bolsillos llenos de mapas. Toma mejor mi monedero, pesa menos.
Tag guldet|Tomar el oro
Vælg en rune|Elige una runa
Vidar har tre runer med|Vidar trae tres runas
Den valgte dig. Jeg holdt bare posen.|Te eligió a ti. Yo solo sostenía la bolsa.
Vidar|Vidar
Tag én, og sæt den, hvor den passer. Brok ved, hvilke der hører sammen.|Toma una y ponla donde encaje. Brok sabe cuáles van juntas.
Tre tegn. Kun ét af dem er dit.|Tres signos. Solo uno es el tuyo.
Rør ikke, før du har valgt.|No toques hasta haber elegido.
Alt dit er bedre, end jeg kan lave det. Tag jernstøvet i stedet.|Todo lo tuyo es mejor de lo que yo sé hacer. Llévate mejor el polvo de hierro.
Tag jernstøvet|Tomar el polvo de hierro
I lejren i dag|Hoy en el campamento
Dagens gæst|Invitado del día
Pungen er fuld|Tu monedero está lleno
Kort|Mapa
Verdenskort|Mapa del mundo
Find mig|¿Dónde estoy?
Udgang|Salida
Dit mærke|Tu marca
Tryk på kortet for at sætte dit mærke|Toca el mapa para poner tu marca
Tryk på mærket for at fjerne det|Toca la marca para quitarla
Der har du ikke været endnu|Aún no has estado ahí
Dertil er der ingen vej|No hay camino hasta ahí
Brug en vejsten for at rejse|Usa una piedra de viaje para viajar
{0} af {1} steder fundet|{0} de {1} lugares encontrados
Dit bytte fra sidst er samlet op|Tu botín de la última vez está recogido
{0} ting|{0} objetos
Telefonen er fuld|El teléfono está lleno
Din helt kan ikke gemmes. Slet noget på telefonen, og åbn spillet igen|No se puede guardar tu héroe. Borra algo del teléfono y abre el juego de nuevo
Se den i brug|Verla en acción
Uden valg|Sin elegir
Afspil klippet|Reproducir el clip
Luk klippet|Cerrar el clip
Uden|Sin
Med|Con
Rang 5|Rango 5
Uden evnen|Sin la habilidad
Med evnen|Con la habilidad
Skade i klippet|Daño en el clip
Skade taget|Daño recibido
Liv tilbage|Vida restante
Gange brugt|Veces usada
Mana at bruge|Maná disponible
Liv og mana fra drab|Vida y maná por bajas
Brandskade|Daño por quemadura
Største combobonus|Mayor bonificación de combo
Løbefart|Velocidad al correr
Skade, du tager|Daño que recibes
Ventetid|Recarga
Mest liv|Vida máxima
Skade tilbage|Daño devuelto
Liv i sekundet|Vida por segundo
Mana i sekundet|Maná por segundo
Mest mana|Maná máximo
Liv og mana pr. drab|Vida y maná por baja
Skade fra dem, der hjælper dig|Daño de tus ayudantes
Skade mod det, der brænder|Daño a lo que arde
Skade mod kolde fjender|Daño a enemigos helados
Sporet i skoven|El Rastro en el Bosque
Vaks lå ikke ved bålet i morges. Der er kun spor efter ham, ud ad porten og mod Den døde skov. Han har aldrig før forladt mig om natten. Find ham.|Rusty no estaba junto al fuego esta mañana. Solo quedan sus huellas, que salen por la puerta hacia el Bosque Muerto. Nunca me había dejado de noche. Encuéntralo.
Han valgte dig. Det gør han kun én gang.|Te eligió a ti. Eso solo lo hace una vez.
Følg sporene efter Vaks|Sigue las huellas de Rusty
Gå hen til Vaks|Ve con Rusty
Hold dem væk fra Vaks|Mantenlos lejos de Rusty
Tag halsbåndet|Toma el collar
Halsbåndet|El collar
Potespor. Han har løbet, og han er ikke stoppet.|Huellas de patas. Iba corriendo y no se detuvo.
Der ligger en kriger mellem rødderne. Vaks ligger hos ham og rejser sig ikke.|Entre las raíces yace un guerrero. Rusty está echado a su lado y no se levanta.
Han vil ikke gå. Og der kommer nogen mellem træerne.|No quiere irse. Y algo viene entre los árboles.
Så blev der stille. I krigerens hånd ligger et slidt halsbånd med et navn: Vaks.|Entonces se hizo el silencio. En la mano del guerrero hay un collar gastado con un nombre: Rusty.
Noget kalder fra mørket med en død stemme. Vaks løfter hovedet.|Algo llama desde la oscuridad con voz muerta. Rusty levanta la cabeza.
Kom, lille hund. Din herre er her hos mig. Her er varmt.|Ven, perrito. Tu amo está aquí conmigo. Aquí hace calor.
Vaks vender ryggen til mørket og sætter sig ved din side. Fra nu af går han med dig.|Rusty da la espalda a la oscuridad y se sienta a tu lado. Desde ahora camina contigo.
Der er du, gamle dreng. Kom, så får du dit bånd på igen. Han er din nu. Pas på ham, så passer han på dig.|Ahí estás, viejo amigo. Ven, que te pongo el collar. Ahora es tuyo. Cuídalo y él te cuidará.
Vaks har gøet ad kæmper. Men ikke ad høns.|Rusty ha ladrado a gigantes. Pero no a gallinas.
Vaks går med dig|Rusty va contigo
Han henter det guld, du løber fra|Recoge el oro que dejas atrás
Vaks løber til lejren|Rusty corre al campamento
Han sælger dit skrammel og er tilbage om et minut|Vende tus trastos y vuelve en un minuto
1 ting|1 objeto
Vaks er tilbage|Rusty ha vuelto
Vaks er på vej|Rusty está en camino
Vaks er tilbage om et minut|Rusty vuelve en un minuto
Vaks er tilbage om {0} sekunder|Rusty vuelve en {0} segundos
Send Vaks med skrammel|Enviar a Rusty con los trastos
Selv: ja|Por su cuenta: sí
Selv: nej|Por su cuenta: no
Vaks sælger selv, når tasken er ved at være fuld|Rusty vende por su cuenta cuando la bolsa está casi llena
Sælg 1 overflødig ting for {0} guld|Vender 1 objeto sobrante por {0} de oro
Sælg {0} overflødige ting for {1} guld|Vender {0} objetos sobrantes por {1} de oro
Sæt og legendariske ting, du ikke har brug for. Nye kræfter og sæt, du samler på, bliver i tasken.|Conjuntos y objetos legendarios que no necesitas. Los poderes nuevos y los conjuntos que estás reuniendo se quedan en la bolsa.
Fortryd salget|Deshacer la venta
Fortryd købet|Deshacer la compra
Købet er fortrudt|La compra se ha deshecho
Træk en vare herover for at købe den.|Arrastra un artículo aquí para comprarlo.
Træk en ting herover for at sælge den.|Arrastra un objeto aquí para venderlo.
Læg den på ambolten|Ponerlo en el yunque
Salget er fortrudt|La venta se ha deshecho
Flyt plusser|Mover los más
Flyt, og tag den på for {0} guld|Mover y ponérselo por {0} de oro
Flyt til det, du har på, for {0} guld|Mover a lo que llevas puesto por {0} de oro
De to ting bytter plusser. Bagefter kan du sælge den gamle.|Los dos objetos intercambian sus más. Después puedes vender el viejo.
Plusserne er flyttet|Los más se han movido
Brok kan flytte +{0} over på den. Så er den bedre end det, du har på.|Brok puede pasarle +{0}. Así es mejor que lo que llevas puesto.
Ja, jeg hjælper|Sí, ayudaré
Jeg er ikke sikker endnu|Todavía no lo sé
Oluf|Oluf
Sidsel|Sidsel
Kirsten|Kirsten
Jeppe|Jeppe
Mogens|Mogens
Hov. Du trækker vejret. Det er der ikke mange her, der gør.|Vaya. Respiras. Aquí no son muchos los que lo hacen.
Jeg har gravet her i fyrre år. De plejer at blive liggende.|Llevo cuarenta años cavando aquí. Suelen quedarse quietos.
Der er stille i jorden igen. Det er sådan, jeg kan lide den.|La tierra vuelve a estar en calma. Así es como me gusta.
Tre sten denne gang. Og så satte jeg mig på dem.|Tres piedras esta vez. Y luego me senté encima.
Kom forbi en anden gang. Bare ikke for tidligt, hvis du forstår.|Pásate otro día. Pero no demasiado pronto, ya me entiendes.
Den tomme grav|La Tumba Vacía
Jeg har gravet grave her i fyrre år, og i morges var en af dem tom.|Llevo cuarenta años cavando tumbas aquí, y esta mañana una estaba vacía.
Ingen har gravet den op. Den er skubbet op nedefra. Det var Sorte Anders, der lå i den, og ham var der ingen, der savnede.|Nadie la desenterró. La empujaron desde abajo. Ahí estaba Anders el Sombrío, y a ese no lo echaba de menos nadie.
Hans støvler har sat spor hele vejen. Vil du lægge ham ned igen?|Sus botas dejaron huellas todo el camino. ¿Lo devuelves a la tierra?
Godt. Følg støvlerne. Han trak altid på det venstre ben.|Bien. Sigue las botas. Siempre arrastraba la pierna izquierda.
Det forstår jeg godt. Jeg bliver her og holder øje med de andre.|Lo entiendo. Me quedo aquí vigilando a los demás.
Sporene går den vej. Han kan ikke være nået langt med det ben.|Las huellas van por ahí. Con esa pierna no puede haber llegado lejos.
Er det gjort? Så ruller jeg tre sten oven på ham. To var åbenbart ikke nok.|¿Está hecho? Entonces le echo tres piedras encima. Por lo visto, dos no bastaban.
Følg støvlesporene fra den tomme grav|Sigue las huellas de botas desde la tumba vacía
Dybe spor af støvler. Det ene ben slæber efter det andet.|Huellas de botas profundas. Una pierna se arrastra tras la otra.
Sporene holder op. Han står stille og venter på nogen.|Las huellas terminan. Está quieto, esperando a alguien.
Sorte Anders|Anders el Sombrío
Læg Sorte Anders i jorden igen|Devuelve a Anders el Sombrío a la tierra
Vent! Du har et sværd. Må jeg spørge dig om noget?|¡Espera! Tú sabes pelear. ¿Puedo pedirte algo?
Jeg går ikke længere alene. Ikke i mørke.|Ya no camino sola. En la oscuridad no.
Bålet brænder hele natten nu. Så kan min bror se, hvor vi bor.|El fuego arde ahora toda la noche. Así mi hermano puede ver dónde vivimos.
Jeg har lagt et sted til dig ved ilden. Det er dit, når du vil.|Te guardé un sitio junto al fuego. Es tuyo cuando quieras.
Min bror gik ind i skoven for tre dage siden. Han hedder Anton. Hvis du møder ham, så sig, at jeg er hjemme.|Mi hermano entró en el bosque hace tres días. Se llama Anton. Si lo encuentras, dile que estoy en casa.
Vejen hjem|El Camino a Casa
Jeg har gået i ring siden i går. Vores plads ligger derovre, men der står nogen på stien, og de vender sig hver gang, jeg træder på en gren.|Llevo dando vueltas desde ayer. Nuestro sitio está ahí, pero hay alguien en el sendero, y se vuelven cada vez que piso una rama.
Jeg kan godt finde vej. Jeg tør bare ikke gå den alene. Vil du gå med mig hjem?|Conozco el camino. Es solo que no me atrevo a ir sola. ¿Me acompañas a casa?
Tak. Jeg går forrest. Bliv tæt på, ja?|Gracias. Yo voy delante. No te alejes, ¿sí?
Nej. Nej, det er klart. Så venter jeg, til der kommer en anden.|No. No, claro. Entonces esperaré a que venga otra persona.
Er du klar? Jeg går, når du går.|¿Vamos? Yo voy cuando tú vayas.
Der er vores telt. Det står her endnu. Nu tænder jeg op, og så slukker jeg ikke igen. Tag dem her, de var min fars.|Ahí está nuestra tienda. Sigue en pie. Ahora encenderé el fuego y no lo apagaré más. Toma esto, era de mi padre.
Følg Sidsel hjem|Acompaña a Sidsel a casa
Bag dig! Jeg bliver her!|¡Detrás de ti! ¡Me quedo aquí!
Min far sagde altid, at man ikke skulle tælle gravene. Jeg er nået til nitten.|Mi padre decía siempre que no hay que contar las tumbas. Voy por diecinueve.
Hørte du det? Nej. Det var bare vinden. Sig, at det var vinden.|¿Has oído eso? No. Era solo el viento. Di que era el viento.
Der er røg! Nej, det er tåge. Men vi er tæt på nu.|¡Hay humo! No, es niebla. Pero ya estamos cerca.
Du der. Du har et ærligt ansigt. Det er sjældent her.|Oye, tú. Tienes cara honrada. Eso es raro por aquí.
Min mand ringede deroppe i tredive år. Nu er det mig, der hører efter.|Mi marido tocó la campana ahí arriba durante treinta años. Ahora soy yo quien escucha.
Jeg ringer med den hver aften. Ét slag for ham og ét for dig.|La toco cada noche. Un toque por él y otro por ti.
Den, der lyver, ser altid på ens hænder. Husk det.|El que miente siempre te mira las manos. Recuérdalo.
Jeppe kommer med fisk om søndagen nu. Jeg siger tak. Jeg tæller også mine skeer.|Jeppe me trae pescado los domingos. Le doy las gracias. Y cuento mis cucharas.
Den lille sølvklokke|La Campanilla de Plata
Min mand var klokker. Det eneste, jeg har efter ham, er en lille klokke af sølv, og i nat blev den stjålet.|Mi marido era campanero. Lo único que me queda de él es una campanilla de plata, y anoche me la robaron.
Kun to har været her: Jeppe, der fisker, og Mogens, der har får. De siger begge to, at det var den anden.|Solo dos han estado aquí: Jeppe, que pesca, y Mogens, que tiene ovejas. Los dos dicen que fue el otro.
En af dem lyver. Vil du finde ud af hvem?|Uno de ellos miente. ¿Averiguas cuál?
Jeppe bor nede ved dammen. Mogens går ved Hængetræet. Lyt efter det, de ikke siger.|Jeppe vive abajo, junto al estanque. Mogens anda por el Árbol de los Ahorcados. Escucha lo que no dicen.
Så sidder jeg her lidt endnu. Den, der har taget den, sover nok heller ikke.|Pues me quedaré aquí sentada un rato más. Quien se la llevó tampoco dormirá.
Har du talt med dem begge to? Skynd dig ikke. En løgn bliver ringere af at vente.|¿Has hablado con los dos? No tengas prisa. Una mentira empeora con la espera.
Hør, hvad Jeppe og Mogens siger|Escucha lo que dicen Jeppe y Mogens
Mig? Jeg har siddet ved dammen og fisket hele natten! Jeg fangede ni. Mogens gik forbi med noget under kappen. Noget, der klirrede.|¿Yo? ¡Estuve pescando en el estanque toda la noche! Saqué nueve. Mogens pasó con algo bajo la capa. Algo que tintineaba.
Et af mine lam var væk, så jeg gik rundt med lygten hele natten. Jeg kom forbi dammen ved midnat. Der sad ingen. Mere ved jeg ikke.|Me faltaba un cordero, así que anduve con el farol toda la noche. Pasé por el estanque a medianoche. No había nadie. No sé más.
Jeppes fiskegrej|Los aparejos de Jeppe
Se på Jeppes fiskegrej ved dammen|Mira los aparejos de Jeppe junto al estanque
En fiskestang og et tomt net. Der er spindelvæv på snøren, og nettet er knastørt.|Una caña y una red vacía. Hay telarañas en el sedal, y la red está seca del todo.
Fortæl Kirsten, hvem der lyver|Dile a Kirsten quién miente
Du har set dem begge i øjnene nu. Hvem af dem lyver?|Ya los has mirado a los dos a los ojos. ¿Cuál miente?
Jeppe lyver|Jeppe miente
Mogens lyver|Mogens miente
Spindelvæv på snøren. Ni fisk, sagde han! Jeg gik derned, og han gav mig klokken, før jeg havde åbnet munden. Hør, hvor fint den synger.|Telarañas en el sedal. ¡Nueve peces, decía! Bajé hasta allí y me dio la campanilla antes de que abriera la boca. Escucha qué bien canta.
Det sagde jeg til Mogens, og han gik uden et ord. Næste morgen lå klokken på mit trin, og den lugtede af fisk. Det var Jeppe. Men uden dig havde han aldrig fået dårlig samvittighed.|Se lo dije a Mogens y se fue sin decir palabra. A la mañana siguiente la campanilla estaba en mi puerta y olía a pescado. Fue Jeppe. Pero sin ti nunca le habría remordido la conciencia.
Fiskene bider ikke. De er begyndt at kigge på mig i stedet.|Los peces no pican. En vez de eso han empezado a mirarme.
Der er langt til bunden af den dam. Længere, end der burde være.|El fondo de ese estanque está lejos. Más de lo que debería.
Jeg har sagt undskyld. To gange. Hun lod mig gøre det tre.|Pedí perdón. Dos veces. Ella me hizo hacerlo tres.
Nu fisker jeg faktisk. Det er meget sværere, end jeg troede.|Ahora pesco de verdad. Es mucho más difícil de lo que creía.
Jeg havde tolv får. Nu har jeg elleve og en, der ikke vil kigge på mig.|Tenía doce ovejas. Ahora tengo once y una que no quiere mirarme.
Hold dig fra træet derovre. Fårene gør, og de er klogere end os.|No te acerques a ese árbol. Las ovejas no lo hacen, y son más listas que nosotros.
Lammet kom selv hjem. Det havde en klokke om halsen, som jeg ikke har givet det.|El cordero volvió solo a casa. Traía al cuello una campana que yo no le puse.
Jeg er ikke vred på Jeppe. Fårene er.|No estoy enfadado con Jeppe. Las ovejas sí.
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
Stå stille! Nej. Du er et menneske. Undskyld.|¡Alto ahí! No. Eres una persona. Perdona.
Vi var seks på vagt her. De andre hørte nogen kalde.|Éramos seis de guardia. Los demás oyeron que alguien los llamaba.
Jeg sov i ni timer. Ni! Jeg drømte ikke engang.|Dormí nueve horas. ¡Nueve! Ni siquiera soñé.
Der er stadig nogen, der kalder derude. Jeg har lært at synge højere.|Ahí fuera alguien sigue llamando. He aprendido a cantar más alto.
Ingen er kommet for at afløse mig. Men du kom. Det tæller.|Nadie ha venido a relevarme. Pero viniste tú. Eso cuenta.
Jeg har ikke sovet i tre nætter. Vi var seks, der passede ilden her, og nu er der kun mig.|Llevo tres noches sin dormir. Éramos seis cuidando el fuego y ahora solo quedo yo.
Går den ud, kommer de helt ind på vejen. Holder jeg øjnene åbne, begynder jeg at kende dem.|Si se apaga, llegan hasta el camino. Si mantengo los ojos abiertos, empiezo a reconocerlos.
Vil du tage den ene nat? Bare den ene. Så jeg kan lukke øjnene.|¿Te encargas de una noche? Solo una. Para que pueda cerrar los ojos.
Bålet er klar deroppe. Tænd det, og bliv ved det, til solen står op. Hvis nogen kalder på dig, så er det ikke mig.|La hoguera está lista ahí arriba. Enciéndela y quédate junto a ella hasta que salga el sol. Si alguien te llama, no soy yo.
Nej, det er i orden. Jeg står her jo alligevel.|No, está bien. Total, yo ya estoy aquí.
Bålet ligger lidt nord for os. Jeg lover at sove, hvis du lover at blive.|La hoguera está un poco al norte. Prometo dormir si prometes quedarte.
Er det morgen? Er det virkelig morgen? Du stod der hele natten. Giv mig dit våben et øjeblik, så sliber jeg det. Det er det eneste, jeg kan gøre godt.|¿Es de día? ¿De verdad es de día? Estuviste ahí toda la noche. Dame tu arma un momento y te la afilo. Es lo único que se me da bien.
Vagtbålet|La hoguera de guardia
Tænd vagtbålet, og hold det i gang, til det bliver morgen|Enciende la hoguera de guardia y mantenla viva hasta el amanecer
Ilden tager fat. Skoven bliver mørkere rundt om den, og noget begynder at gå.|El fuego prende. El bosque se oscurece a su alrededor, y algo echa a andar.
Der er lys mellem stammerne. De går hjem, én efter én.|Hay luz entre los troncos. Se van a casa, uno tras otro.
Hallo? Er du virkelig? Sig noget, som skoven ikke ville sige.|¿Hola? ¿Eres real? Di algo que el bosque no diría.
Jeg kan se vejen herfra. Det er bare benene, der ikke vil.|Desde aquí veo el camino. Son solo las piernas las que no quieren.
Er hun hjemme? Så ved jeg, hvilken vej jeg skal gå.|¿Está en casa? Entonces ya sé hacia dónde ir.
Jeg bliver her, til benet kan bære. Så går jeg efter røgen.|Me quedo aquí hasta que la pierna aguante. Luego seguiré el humo.
Skoven kalder stadig med Sidsels stemme. Men nu ved jeg, at den lyver.|El bosque sigue llamando con la voz de Sidsel. Pero ahora sé que miente.
Et ord til Sidsel|Un Mensaje para Sidsel
Jeg gik ind efter brænde, og så hørte jeg min søster kalde. Dybere og dybere inde. Men det var ikke hende.|Entré por leña y oí a mi hermana llamarme. Cada vez más adentro. Pero no era ella.
Nu er mit ben brækket, og Sidsel tror nok, jeg er død. Hun er et sted på Gravmarken.|Ahora tengo la pierna rota, y Sidsel creerá que he muerto. Está en algún lugar de los Campos de Tumbas.
Vil du finde hende og sige, at jeg lever? Giv hende mit tørklæde, ellers tror hun ikke på det.|¿La buscas y le dices que estoy vivo? Dale mi bufanda, o no se lo creerá.
Tak. Hun tæller grave, når hun er bange. Så ved du, hvem hun er.|Gracias. Cuenta tumbas cuando tiene miedo. Así la reconocerás.
Nej. Du har dit eget at gå efter. Det forstår jeg.|No. Tú tienes tu propio camino. Lo entiendo.
Fandt du hende? Sidsel. Hun er på Gravmarken, uden for skoven.|¿La encontraste? Sidsel. Está en los Campos de Tumbas, fuera del bosque.
Hun græd? Så er hun sur på mig. Det er godt. Det er rigtig godt.|¿Lloró? Entonces está enfadada conmigo. Eso es bueno. Es muy bueno.
Giv Antons tørklæde til Sidsel på Gravmarken|Dale la bufanda de Anton a Sidsel en los Campos de Tumbas
Det tørklæde har jeg selv strikket. Hvor har du det fra?|Esa bufanda la tejí yo. ¿De dónde la sacaste?
Lever han? Lever han!? Det fjols. Det kæmpestore, dumme fjols. Sig, at jeg venter med maden.|¿Está vivo? ¡¿Está vivo?! Ese tonto. Ese grandísimo tonto. Dile que lo espero para cenar.
Han kommer, når benet kan bære|Vendrá cuando la pierna aguante
Hører du det? Der. Nu er det der igen.|¿Lo oyes? Ahí. Ahí está otra vez.
Vi brændte kul, min mand og jeg. Skoven gav, og vi tog ikke for meget.|Hacíamos carbón, mi marido y yo. El bosque daba, y no tomábamos demasiado.
Her er så stille om natten nu. Jeg troede, jeg ville savne det. Det gør jeg ikke.|Ahora las noches son tan silenciosas. Creí que lo echaría de menos. No es así.
Jeg tænder milen igen i morgen. Han ville have skældt mig ud for at vente så længe.|Mañana vuelvo a encender la carbonera. Me habría regañado por esperar tanto.
Stemmen i træerne|La Voz en los Árboles
Min mand døde i efteråret. Jeg vaskede ham selv, og jeg lagde ham selv i jorden.|Mi marido murió en otoño. Yo misma lo lavé, y yo misma lo enterré.
Men hver nat går han rundt derude og kalder på mig. Han siger, at han fryser. Han siger, at jeg skal komme.|Pero cada noche anda ahí fuera y me llama. Dice que tiene frío. Dice que vaya.
Det er ikke ham. Jeg ved det godt. Få det til at holde op, før jeg går derud alligevel.|No es él. Lo sé bien. Haz que pare, antes de que salga de todos modos.
Det går fra min dør og ind mellem træerne. Sporene er for store til at være hans.|Va desde mi puerta hacia los árboles. Las huellas son demasiado grandes para ser suyas.
Så stopper jeg voks i ørerne en nat til.|Pues me pondré cera en los oídos una noche más.
Det kaldte lige igen. Med hans stemme. Det er ikke hans ord, men det er hans stemme.|Acaba de llamar otra vez. Con su voz. No son sus palabras, pero es su voz.
Det holdt op midt i mit navn. Så er han død nu. Rigtig død. Tak. Tag hans ring, den skal ikke ligge i en skuffe.|Paró en mitad de mi nombre. Entonces ahora sí está muerto. Muerto de verdad. Gracias. Toma su anillo, no debe quedarse en un cajón.
Følg sporene fra Rikkes dør|Sigue las huellas desde la puerta de Rikke
Kolde spor i mosset. De går frem og tilbage foran døren, før de går ind i skoven.|Huellas frías en el musgo. Van y vienen ante la puerta antes de entrar en el bosque.
Rikke, siger nogen mellem træerne. Rikke, her er så koldt.|«Rikke», dice alguien entre los árboles. «Rikke, aquí hace tanto frío».
Efterligneren|El Imitador
Få Efterligneren til at tie|Haz callar al Imitador
Tys. Hør. Der var den. Den synger lidt falsk om eftermiddagen.|Chis. Escucha. Ahí estaba. Por la tarde desafina un poco.
Fuglene her kan hele sange. De har dem fra os. Eller også er det omvendt.|Los pájaros de aquí se saben canciones enteras. Las aprendieron de nosotros. O al revés.
Jeg behøver ikke gå længere. Det er rart at være kommet frem.|Ya no necesito andar más. Qué gusto haber llegado.
Vi sad lige her. Han holdt min hånd og sang så falsk, at fuglene fløj op.|Nos sentamos justo aquí. Me tomó de la mano y cantó tan mal que los pájaros salieron volando.
Sæt dig. Man kan sagtens redde verden om fem minutter.|Siéntate. El mundo se puede salvar igual dentro de cinco minutos.
En gang til|Una Vez Más
Jeg er 81 år, og jeg vil gerne se det sted, hvor jeg blev friet til. Bare en gang til.|Tengo 81 años y me gustaría ver el lugar donde me pidieron matrimonio. Solo una vez más.
Der er ikke ret langt. Men rødderne er begyndt at gribe ud efter folk, og jeg er ikke så hurtig, som jeg var.|No está muy lejos. Pero las raíces han empezado a agarrar a la gente, y ya no soy tan rápida como antes.
Du behøver ikke bære mig. Du skal bare gå ved siden af.|No tienes que cargarme. Solo tienes que caminar a mi lado.
Så går vi. Du må gerne nynne. Jeg siger ikke noget, hvis det er falsk.|Pues vamos. Puedes tararear. No diré nada si desafinas.
Selvfølgelig. Du er ung. Du har travlt.|Claro. Tienes juventud. Tienes prisa.
Nå, er du klar til en lille tur med en gammel dame?|Bueno, ¿te animas a un paseíto con una anciana?
Her var det. Lige her. Tak, fordi du gik langsomt. Nu skal jeg lære dig noget, han lærte mig: Man rammer bedst, når man ikke skynder sig.|Fue aquí. Justo aquí. Gracias por caminar despacio. Ahora te enseñaré algo que él me enseñó: se acierta mejor cuando no hay prisa.
Følg Dagny til det sted, hun husker|Acompaña a Dagny al lugar que recuerda
Åh, nu kommer de. Tag du dem. Jeg holder øje.|Ay, ya vienen. Encárgate tú. Yo vigilo.
Han hed Aksel. Han var en elendig danser. Det var derfor, jeg lagde mærke til ham.|Se llamaba Aksel. Bailaba fatal. Por eso me fijé en él.
Vi havde 52 år. Folk siger, det er længe. Det er det ikke.|Tuvimos 52 años. La gente dice que es mucho. No lo es.
Jeg kan lugte det. Skovmærker. Så er vi der næsten.|Ya lo huelo. Aspérula. Entonces casi hemos llegado.
Gå ikke så hårdt! De kan mærke det gennem jorden.|¡No pises tan fuerte! Lo notan a través de la tierra.
En bi ved altid, hvor den bor. Det er mere, end man kan sige om folk.|Una abeja siempre sabe dónde vive. No se puede decir lo mismo de la gente.
De summer igen. Hør! Det er den bedste sang i hele skoven.|Vuelven a zumbar. ¡Escucha! Es la mejor canción de todo el bosque.
Jeg har fortalt bierne om dig. Det skal man. Ellers bliver de fornærmede.|Les he hablado de ti a las abejas. Hay que hacerlo. Si no, se ofenden.
De tavse bier|Las Abejas Calladas
Mine bier er holdt op med at summe. De lever, men de sidder helt stille i stadet og venter på noget.|Mis abejas han dejado de zumbar. Están vivas, pero siguen quietas en la colmena, esperando algo.
Jeg har tre stader ude i skoven, og jeg er for tyk til at løbe, hvis noget kommer efter mig.|Tengo tres colmenas en el bosque, y estoy demasiado gordo para correr si algo me persigue.
Vil du kigge i dem og finde ud af, hvad de er bange for?|¿Miras dentro y averiguas de qué tienen miedo?
Bank på først. Man skal altid banke på.|Primero llama. Siempre hay que llamar.
Nej, nej. De er vant til at vente. Det er jeg også.|No, no. Están acostumbradas a esperar. Yo también.
Tre stader. Bank på, kig ned, og vær høflig.|Tres colmenas. Llama, mira dentro y ten buenos modales.
Den åd altså honningen og lyttede til dem imens? Hvor er det uhyggeligt. Her, tag det her. Det sad i den ene bistade, og bierne har ikke brug for det.|¿Así que se comía la miel mientras las escuchaba? Qué espanto. Toma, llévate esto. Estaba en una de las colmenas, y a las abejas no les hace falta.
Bistade|Colmena
Kig i Malthes bistader|Mira en las colmenas de Malthe
Stadet er fuldt af bier. Ingen af dem rører sig. De sidder alle sammen med hovedet den samme vej.|La colmena está llena de abejas. Ninguna se mueve. Todas miran hacia el mismo lado.
Honningen er væk. Der er mærker efter klør i vokset.|La miel ya no está. Hay marcas de garras en la cera.
Her er bunden revet ud. Noget stort har gravet sig ind nedefra, og det er her endnu.|Aquí han arrancado el fondo. Algo grande cavó desde abajo, y sigue aquí.
Vokstanden|Diente de Cera
Fæld Vokstanden|Abate a Diente de Cera
Har du et øjeblik? Jeg har tre mænd og fire historier.|¿Tienes un momento? Tengo tres hombres y cuatro historias.
Man tæller sine folk, når de går ned, og når de kommer op. Det er hele arbejdet.|Uno cuenta a su gente cuando baja y cuando sube. En eso consiste todo el trabajo.
Nøglen hænger om min hals nu. Den vejer mere, end man skulle tro.|Ahora llevo la llave al cuello. Pesa más de lo que parece.
Alle fire spiser ved det samme bord igen. De taler ikke. Men de spiser.|Los cuatro vuelven a comer en la misma mesa. No hablan. Pero comen.
Den låste skakt|El Pozo Cerrado
Nogen låste skakten i går aftes, mens en af mine folk stadig var dernede. Han bankede på hele natten.|Alguien cerró el pozo anoche mientras uno de los míos seguía abajo. Estuvo golpeando toda la noche.
Bo, Gorm og Tage havde nøglen imellem sig. To af dem fortæller mig sandheden, og én gør ikke.|Bo, Gorm y Tage tenían la llave. Dos me dicen la verdad, y uno no.
Jeg kan ikke se det på dem. De er alle tre sorte i hovedet. Kan du?|No se les nota. Los tres tienen la cara negra de hollín. ¿Tú lo notas?
Spørg dem, hvem der gik først. Det er altid der, det går galt for dem.|Pregúntales quién se fue primero. Siempre se equivocan ahí.
Fint. Så bliver skakten lukket, til jeg ved det.|Bien. Entonces el pozo seguirá cerrado hasta que lo sepa.
Bo, Gorm og Tage. To taler sandt. Tal med dem alle tre, før du siger noget.|Bo, Gorm y Tage. Dos dicen la verdad. Habla con los tres antes de decir nada.
Hør, hvad Bo, Gorm og Tage siger|Escucha lo que dicen Bo, Gorm y Tage
Jeg gik først. Jeg hængte nøglen på krogen, og så gik jeg. Spørg Gorm, han var der hele aftenen.|Yo me fui primero. Colgué la llave en el gancho y me fui. Pregúntale a Gorm, estuvo ahí toda la noche.
Mig? Jeg gik tidligt. Min ryg er ikke, hvad den har været. Da jeg gik, sad Tage og Bo der begge to.|¿Yo? Me fui temprano. Mi espalda ya no es lo que era. Cuando me fui, Tage y Bo seguían ahí sentados.
Gorm gik først, med hånden på ryggen. Så gik jeg. Jeg så ikke nogen nøgle på nogen krog.|Gorm se fue primero, con la mano en la espalda. Luego me fui yo. No vi ninguna llave en ningún gancho.
Fortæl Kasper, hvem der lyver|Dile a Kasper quién miente
Nå? Hvem af dem låste døren?|¿Y bien? ¿Cuál de ellos cerró la puerta?
Bo lyver|Bo miente
To mod én om, hvem der gik først. Ja. Han græd, da jeg spurgte. Han troede, skakten var tom, og bagefter turde han ikke sige det. Nu skal han bære lampen for os alle i en måned.|Dos contra uno sobre quién se fue primero. Sí. Lloró cuando le pregunté. Creía que el pozo estaba vacío y luego no se atrevió a decirlo. Ahora llevará la lámpara por todos durante un mes.
Gorm lyver|Gorm miente
Det sagde jeg højt ved bordet. Så rejste Bo sig og lagde nøglen foran mig. Han ville ikke lade en anden tage den. Så du fik sandheden frem alligevel.|Lo dije en voz alta en la mesa. Entonces Bo se levantó y puso la llave delante de mí. No quiso que otro cargara con la culpa. Así que al final sacaste la verdad.
Tage lyver|Tage miente
Vil du op mod skoven igen? Så er der noget, jeg gerne vil spørge om.|¿Vuelves hacia el bosque? Entonces quisiera pedirte algo.
Asken lægger sig på alt. Jeg er holdt op med at tørre den af.|La ceniza se posa en todo. He dejado de limpiarla.
Rikke skriver ikke breve. Hun sender kul. Det er sådan, hun siger det.|Rikke no escribe cartas. Manda carbón. Es su manera de decirlo.
Jeg rejser hjem til hende, når vejen er fri. Det har jeg sagt højt nu, så er det sandt.|Iré a casa con ella cuando el camino esté libre. Ya lo he dicho en voz alta, así que es verdad.
Ni års tavshed|Nueve Años de Silencio
Min søster Rikke bor i Den døde skov. Vi har ikke talt sammen i ni år, og jeg kan ikke længere huske hvorfor.|Mi hermana Rikke vive en el Bosque Muerto. Llevamos nueve años sin hablarnos, y ya no recuerdo por qué.
Jeg skrev et brev til hende. Så brændte vognen, og kisten med brevet ligger et sted derude i slaggen.|Le escribí una carta. Luego se quemó el carro, y el cofre con la carta está ahí fuera, entre la escoria.
Vil du finde det og give det til hende? Hun må gerne brænde det. Bare hun læser det først.|¿La buscas y se la das? Puede quemarla si quiere. Con tal de que la lea antes.
Der er en lille due på låget. Den har Rikke skåret, dengang vi var børn.|En la tapa hay una palomita. La talló Rikke cuando éramos niñas.
Nej. Man kan jo ikke bede fremmede om alt.|No. No se le puede pedir todo a un extraño.
Kisten først, og så Rikke. Hun bor ved kulmilerne i Den døde skov.|Primero el cofre y luego Rikke. Vive junto a las carboneras del Bosque Muerto.
Læste hun det? Hele vejen til bunden? Så sov jeg ikke for ingenting i nat.|¿La leyó? ¿Hasta el final? Entonces no pasé la noche en vela por nada.
Kisten med duen|El cofre de la paloma
Find kisten med Regitses brev|Encuentra el cofre con la carta de Regitse
Låget er svedet, men duen er der endnu. Brevet er tørt.|La tapa está chamuscada, pero la paloma sigue ahí. La carta está seca.
Giv brevet til Rikke i Den døde skov|Dale la carta a Rikke en el Bosque Muerto
Den due har jeg skåret. Giv mig det.|Esa paloma la tallé yo. Dámela.
Hun skriver, at det var hendes skyld. Det var det ikke. Det var min. Det har jeg vidst i ni år.|Escribe que fue culpa suya. No lo fue. Fue mía. Lo sé desde hace nueve años.
Hun venter på dig i asken|Te espera entre la ceniza
Jeg har ikke gjort noget. Hvorfor kigger du sådan på mig?|Yo no he hecho nada. ¿Por qué me miras así?
Jeg bærer lampen. Alle kan se mig nu. Det er meningen.|Llevo la lámpara. Ahora todos me ven. De eso se trata.
Han dernede har tilgivet mig. Jeg er ikke færdig med at gøre det selv.|El de ahí abajo me perdonó. Yo aún no he terminado de hacerlo.
Fyrre år med hakke. Ryggen husker hvert eneste af dem.|Cuarenta años con el pico. Mi espalda se acuerda de cada uno.
Jeg sagde det jo. Jeg gik tidligt. Det gør jeg altid.|Ya lo dije. Me fui temprano. Siempre lo hago.
Hvis du finder en god ryg derude, så tag den med til mig.|Si encuentras una buena espalda por ahí, tráemela.
Jeg siger ikke mere, end jeg bliver spurgt om.|No digo más de lo que me preguntan.
Du spurgte ordentligt. Det gør ikke mange.|Preguntaste como se debe. No muchos lo hacen.
Skakten er åben igen. Jeg går ned som den første nu og op som den sidste.|El pozo está abierto de nuevo. Ahora soy el primero en bajar y el último en subir.
Vil du over? Nej? Godt. Jeg sejler ikke mere.|¿Quieres cruzar? ¿No? Bien. Ya no navego.
Vandet her har ingen bund. Jeg har målt efter. Snoren kom op med en knude på.|Aquí el agua no tiene fondo. Lo he medido. La cuerda volvió con un nudo.
Jeg sejler igen. Men kun om dagen. Og jeg tæller støvlerne.|Vuelvo a navegar. Pero solo de día. Y cuento las botas.
Oluf har sendt mig en sten. Der står "Tak" på den. Han er ikke meget for ord.|Oluf me ha mandado una piedra. Dice «Gracias». No es hombre de muchas palabras.
Den tredje passager|El Tercer Pasajero
I tirsdags satte jeg to mand over. Da jeg lagde til, steg der tre af.|El martes pasado crucé a dos hombres. Cuando atraqué, bajaron tres.
Den tredje betalte. To mønter, helt kolde. Det var først bagefter, jeg så, hvad det er for nogle. Det er dem, man lægger på de dødes øjne.|El tercero pagó. Dos monedas, heladas. Solo después vi qué eran. Son las que se ponen sobre los ojos de los muertos.
Find ham, før han skal tilbage igen. Og tag mønterne med dig. Jeg vil ikke have dem.|Encuéntralo antes de que quiera volver. Y llévate las monedas. No las quiero.
Han drypper stadig. Følg det våde.|Todavía gotea. Sigue lo mojado.
Så håber jeg, han tager en anden færge.|Pues espero que tome otra barca.
To mønter, og de bliver aldrig varme. Find ham, der betalte.|Dos monedas, y nunca se calientan. Encuentra al que pagó.
Tog graveren dem? Så skylder jeg både dig og ham en tur over. Den dag I tør.|¿El sepulturero se las quedó? Entonces les debo un viaje a ti y a él. El día que se atrevan.
Følg de våde spor fra færgen|Sigue las huellas mojadas desde la barca
Våde fodspor. De bliver ikke tørre, og de bliver ikke mindre.|Huellas mojadas. No se secan ni se borran.
Han står med ryggen til og kigger ud over vandet.|Está de espaldas, mirando el agua.
Send den tredje passager tilbage|Manda de vuelta al tercer pasajero
Han synker uden en lyd. Mønterne i din lomme er blevet varme.|Se hunde sin un sonido. Las monedas de tu bolsillo se han calentado.
Giv mønterne til graveren Oluf på Gravmarken|Dale las monedas al sepulturero Oluf en los Campos de Tumbas
De mønter kender jeg. Dem lagde jeg selv, for syv år siden. På en mand, der druknede.|Conozco esas monedas. Las puse yo mismo, hace siete años. Sobre un hombre que se ahogó.
Så er det altså ham. Han hed Klemens, og han skyldte alle penge. Tænk, at han betalte til sidst.|Así que es él. Se llamaba Klemens y le debía dinero a todos. Quién iba a decir que al final pagaría.
Læg dem tilbage, hvor de hører til|Devuélvelas a donde pertenecen
Bliv på det faste! Godt. Du lytter. Det er der ikke mange, der gør.|¡Quédate en lo firme! Bien. Escuchas. No muchos lo hacen.
Mosen tager en støvle om året. Den plejer at nøjes med det.|El pantano se lleva una bota al año. Suele conformarse con eso.
Tre lys i nat. Tre lys i går. Ingen er gået forkert.|Tres luces esta noche. Tres luces anoche. Nadie se ha perdido.
Lygtemændene er fornærmede. Det kan de sagtens være.|Los fuegos fatuos están ofendidos. Allá ellos.
De rigtige lys|Las Luces Verdaderas
Min mor tændte lygterne herude, og hendes mor før hende. Så folk kan se, hvor jorden holder.|Mi madre encendía aquí los faroles, y su madre antes que ella. Para que la gente vea dónde el suelo es firme.
Nu er tre af dem gået ud, og andre lys er begyndt at danse derude. De viser også vej. Bare ikke hjem.|Ahora se han apagado tres, y otras luces han empezado a bailar por ahí. También muestran un camino. Pero no el de casa.
Vil du tænde mine tre? Jeg kan ikke gå fra den sidste.|¿Enciendes mis tres? No puedo separarme del último.
Gå efter det, der står stille. Alt, der danser, vil have dig i vandet.|Ve hacia lo que está quieto. Todo lo que baila te quiere en el agua.
Så bliver jeg stående ved den her. Én er bedre end ingen.|Pues me quedo junto a este. Uno es mejor que ninguno.
Tre lygter. Dem, der står stille. Husk det.|Tres faroles. Los que están quietos. Recuérdalo.
Jeg kan se dem alle tre herfra. Det har jeg ikke kunnet siden min mor. Tag hendes kappe. Den har holdt mosen ude i tres år.|Veo los tres desde aquí. No podía desde los tiempos de mi madre. Toma su capa. Mantuvo fuera el pantano sesenta años.
Slukket lygte|Farol apagado
Tænd Bentes tre lygter|Enciende los tres faroles de Bente
Lygten tænder. Ude i mørket slukker et andet lys.|El farol se enciende. En la oscuridad se apaga otra luz.
Nu er der to, der står stille. De andre danser hurtigere.|Ahora hay dos quietas. Las demás bailan más deprisa.
Den sidste brænder. Mosen bliver mørk rundt om dem, og for første gang kan du se stien.|Arde el último. El pantano se oscurece a su alrededor, y por primera vez ves el sendero.
Velkommen til min butik! Den er tom. Men velkommen!|¡Te doy la bienvenida a mi tienda! Está vacía. ¡Pero pasa!
Alt kan sælges. Jeg solgte engang en skygge. Han kom aldrig igen for at klage.|Todo se puede vender. Una vez vendí una sombra. El cliente nunca volvió a quejarse.
Forretningen går strålende! Jeg har solgt en krukke. Til mig selv.|¡El negocio va de maravilla! He vendido una vasija. A mí mismo.
Bente sendte mig et par støvler. Den ene er stadig våd. Fin kone.|Bente me mandó un par de botas. Una sigue mojada. Gran mujer.
En ærlig handel|Un Trato Honrado
Røverne tog alt, hvad jeg havde. Det gør ikke noget. Jeg havde også snydt mig til det meste.|Los bandidos se llevaron todo lo que tenía. No importa. La mayor parte la conseguí con trampas.
Men tre krukker olie var bestilt. Af en kvinde ved navn Bente, ude i Tågemosen. Hun betalte på forhånd, og hun stolede på mig!|Pero había tres vasijas de aceite encargadas. Por una mujer llamada Bente, en el Pantano de Niebla. ¡Pagó por adelantado y confió en mí!
Det har ingen gjort før. Vil du skaffe krukkerne og give hende dem? Jeg vil så nødig vænne hende af med det.|Nadie lo había hecho antes. ¿Consigues las vasijas y se las llevas? No me gustaría quitarle esa costumbre.
Fremragende! De kan ikke bære langt i den varme. Krukkerne står nok, hvor røverne blev trætte.|¡Excelente! Con este calor no pueden cargar mucho rato. Las vasijas estarán donde se cansaron los bandidos.
Forstår jeg! Jeg ville også sige nej. Jeg er her, hvis du bliver klogere.|¡Lo entiendo! Yo también diría que no. Aquí estaré si entras en razón.
Tre krukker til Bente i Tågemosen. Og sig, at jeg ikke har drukket af dem.|Tres vasijas para Bente, en el Pantano de Niebla. Y dile que no he bebido de ellas.
Gav hun dig hånden? Og sagde tak? Til mig? Jeg må sætte mig ned.|¿Te dio la mano? ¿Y dio las gracias? ¿A mí? Tengo que sentarme.
Krukke med olie|Vasija de aceite
Find Selims krukker med olie|Encuentra las vasijas de aceite de Selim
Proppen sidder i endnu. Der står "Bente" på den med pæn skrift.|El tapón sigue puesto. Dice «Bente» con buena letra.
Endnu en. Nogen har prøvet at drikke af den og fortrudt.|Otra más. Alguien intentó beber de ella y se arrepintió.
Det var den sidste. De er tunge, og de dufter af rosmarin.|Esa era la última. Pesan mucho y huelen a romero.
Giv olien til Bente i Tågemosen|Llévale el aceite a Bente en el Pantano de Niebla
Tre krukker? Han skyldte mig tre, og her er tre. Så skylder jeg min nabo en undskyldning. Hun sagde, han ville stikke af.|¿Tres vasijas? Me debía tres, y aquí hay tres. Entonces le debo una disculpa a mi vecina. Decía que se largaría.
Med det her kan jeg holde lygterne tændt til foråret. Sig ham tak. Rigtig tak.|Con esto mantengo los faroles encendidos hasta la primavera. Dale las gracias. Las gracias de verdad.
Det skal jeg nok|Se lo diré
Har du vand? Nej, behold det. Jeg spurgte bare for at se dit ansigt.|¿Tienes agua? No, quédatela. Solo preguntaba para verte la cara.
Vand siger aldrig, hvor det er. Man skal lytte efter fluerne.|El agua nunca dice dónde está. Hay que escuchar a las moscas.
Drik, før du går. Det er ikke til salg. Det er bare til at drikke.|Bebe antes de irte. No se vende. Es solo para beber.
I nat kom der en ræv og drak. Så er stedet godkendt.|Anoche vino un zorro a beber. El lugar queda aprobado.
Jeg fylder en krukke til hver, der ikke kom med. Det tager tid.|Lleno una vasija por cada uno que no llegó. Lleva su tiempo.
Vand for enden|Agua al Final
Vi var ni, der gik efter vandet. Min mor tegnede vejen i sandet for mig, da jeg var lille, og jeg har den stadig i hovedet.|Éramos nueve buscando el agua. Mi madre me dibujó el camino en la arena cuando era pequeña, y aún lo tengo en la cabeza.
Jeg er den eneste, der kan finde derhen. Og jeg er den eneste, der er tilbage.|Soy la única que sabe llegar. Y soy la única que queda.
Gå med mig. Hvis vandet er der, var det ikke for ingenting.|Ven conmigo. Si el agua está ahí, no fue en vano.
Kom. Gå i mine spor. Sandet er ikke lige venligt alle steder.|Ven. Pisa donde yo piso. La arena no es igual de amable en todas partes.
Så går jeg, når månen er oppe. Eller også går jeg ikke.|Pues iré cuando salga la luna. O no iré.
Jeg har vejen i hovedet. Bliv ved mig, så har du den også.|Llevo el camino en la cabeza. No te separes de mí y tú también lo tendrás.
Vand. Det er her. Mor, det er her! Drik. Drik først, du. Og tag de her. Ni par støvler, og kun ét par ben til dem.|Agua. Está aquí. ¡Madre, está aquí! Bebe. Bebe tú primero. Y toma estas. Nueve pares de botas y un solo par de piernas para ellas.
Følg Nadia til vandet|Acompaña a Nadia hasta el agua
De har ventet på os. Jeg bliver stående!|Nos estaban esperando. ¡Yo me quedo aquí!
Tre klitter, så en sort sten. Så til højre. Så tæller man til hundrede.|Tres dunas, luego una piedra negra. Luego a la derecha. Luego se cuenta hasta cien.
Min bror gik her sidste år. Han kom til den sorte sten.|Mi hermano pasó por aquí el año pasado. Llegó hasta la piedra negra.
Vent. Kan du høre det? Fluer!|Espera. ¿Lo oyes? ¡Moscas!
Kan du læse? Det er ikke for at være uhøflig. Det er vigtigt.|¿Sabes leer? No es por faltarte al respeto. Es importante.
Sandet dækker alt. Det er ikke ondt. Det er bare grundigt.|La arena lo cubre todo. No es mala. Solo es concienzuda.
Hører du? Ingenting. Det er sådan, det skal lyde.|¿Oyes? Nada. Así es como debe sonar.
Jeg siger de tre navne hver aften. Det tager et øjeblik. Et øjeblik er nok.|Digo los tres nombres cada noche. Se tarda un momento. Un momento basta.
Tre navne|Tres Nombres
Der ligger tre herude, som ingen har sagt navnet på i tusind år. Når ingen siger ens navn, sover man uroligt.|Aquí yacen tres cuyos nombres nadie ha dicho en mil años. Cuando nadie dice tu nombre, duermes intranquilo.
Mine øjne er væk. Jeg kan ikke længere læse, hvad der står på stenene.|Mis ojos ya no ven. No puedo leer lo que dicen las piedras.
Gå ud til dem. Tør sandet af, og sig navnene højt. Det er alt. Det er ikke en kamp. Det er bare venligt.|Ve con ellos. Limpia la arena y di los nombres en voz alta. Eso es todo. No es una pelea. Es solo amabilidad.
Sig dem langsomt. De er ikke vant til at blive kaldt på.|Dilos despacio. No están acostumbrados a que los llamen.
De har ventet i tusind år. De kan godt vente på dig.|Han esperado mil años. Pueden esperarte a ti.
Tre sten i sandet. Tør dem af, og læs højt.|Tres piedras en la arena. Límpialas y lee en voz alta.
Jeg hørte dem svare. Du gjorde ikke? Det kommer. Lad mig lægge hånden på din pande. Sådan. Nu er der plads til lidt mere derinde.|Los oí responder. ¿Tú no? Ya llegará. Déjame ponerte la mano en la frente. Así. Ahora cabe un poco más ahí dentro.
Sten med et navn|Piedra con un nombre
Læs de tre navne højt|Lee los tres nombres en voz alta
"Menat, som bagte brød." Vinden lægger sig et øjeblik.|«Menat, que horneaba pan». El viento se calma un momento.
"Senu, som var bange for mørket." Sandet på stenen er varmt.|«Senu, que temía a la oscuridad». La arena sobre la piedra está tibia.
"Ipi, tre år." Der står ikke mere. Det behøver der heller ikke.|«Ipi, tres años». No dice más. Ni hace falta.
Pas på fødderne! Der er noget i vandkanten, og det er sultent.|¡Cuidado con los pies! Hay algo en la orilla, y tiene hambre.
Havet giver, og havet tager. For tiden tager det mest.|El mar da y el mar quita. Últimamente, más que nada quita.
Fik du set det? Tre torsk! Tre rigtige torsk!|¿Viste eso? ¡Tres bacalaos! ¡Tres bacalaos de verdad!
Jeg har hængt kloen over døren. Børnene tror, jeg selv gjorde det. Lad dem tro det.|Colgué la pinza sobre la puerta. Los niños creen que lo hice yo. Que lo crean.
Gamle Klo|Vieja Pinza
Tre net har den klippet i stykker. Tre! Og i går tog den min båds ror, bare for at drille.|Me ha cortado tres redes. ¡Tres! Y ayer se llevó el timón de mi barca, solo por fastidiar.
Vi kalder den Gamle Klo. Min far kaldte den det samme, og hans far kendte den, da den var lille.|La llamamos Vieja Pinza. Mi padre la llamaba igual, y su padre la conoció cuando era pequeña.
Saml mine net ind, så den bliver nysgerrig. Og når den kommer, så slår du. Hårdt.|Recoge mis redes, así le entrará la curiosidad. Y cuando venga, golpea. Fuerte.
Ha! Endelig en med ben i næsen! Slå efter leddene, ikke skallen!|¡Ja! ¡Por fin alguien con agallas! ¡Golpea las articulaciones, no el caparazón!
Klogt. Meget klogt. Jeg gjorde det samme i tredive år.|Sabia decisión. Muy sabia. Yo hice lo mismo treinta años.
Nettene først! Så kommer den af sig selv. Den kan ikke lade være.|¡Primero las redes! Luego vendrá sola. No puede evitarlo.
Er den død? Gamle Klo? Helt død? Jeg ved snart ikke, hvad jeg skal give fisken skylden for nu! Her, tag den. Den hang i nettet, da jeg fik det af min far.|¿Está muerta? ¿Vieja Pinza? ¿Muerta del todo? ¡Ya no sé a quién echarle la culpa! Ten, toma esto. Colgaba de la red cuando me la dio mi padre.
Ødelagt net|Red destrozada
Saml Villads' net ind|Recoge las redes de Villads
Klippet over i ét snit. Som med en saks på størrelse med en dør.|Cortada de un solo tajo. Como con unas tijeras del tamaño de una puerta.
Nettet rykker i din hånd. Der er noget i den anden ende.|La red da un tirón en tu mano. Hay algo al otro extremo.
Fæld Gamle Klo|Abate a Vieja Pinza
Tæl med mig. Et skib, to skibe. Nej. Det var bare bølger.|Cuenta conmigo. Un barco, dos barcos. No. Eran solo olas.
Min far passede fyret. Jeg passede ham. Nu passer jeg på ingenting.|Mi padre cuidaba el faro. Yo lo cuidaba a él. Ahora no cuido nada.
Alle fem nåede ind. En af dem har bedt mig danse på lørdag.|Llegaron los cinco. Uno de ellos me ha invitado a bailar el sábado.
Jeg tænder det hver aften nu. Jeg er fyrpasser. Prøv at høre, hvor godt det lyder.|Ahora lo enciendo cada noche. Soy farera. Escucha qué bien suena.
Lys til fem både|Luz para Cinco Barcas
Der er fem både derude i nat. Jeg har set dem gå. Uden et lys sejler de lige ind i skærene.|Hay cinco barcas ahí fuera esta noche. Las vi salir. Sin una luz irán directas contra las rocas.
Fyret er væk, men der står en kurv på stranden, og den kan ses langt væk, hvis nogen holder den i live.|El faro ya no está, pero hay un fogaril en la playa que se ve de lejos si alguien lo mantiene vivo.
Det, der bor i vandet, hader lys. Jeg kan ikke holde det ude alene.|Lo que vive en el agua odia la luz. No puedo contenerlo yo sola.
Tænd den, og bliv der. Jeg tæller sejl.|Enciéndelo y quédate ahí. Yo cuento velas.
Så håber jeg, de har månen med sig.|Pues espero que tengan la luna de su lado.
Kurven står nede ved vandet. Fem både. Glem dem ikke.|El fogaril está junto al agua. Cinco barcas. No las olvides.
Et. To. Tre. Fire. Og der! Fem! De er her alle fem! Tag det her. Min far gav det til den bedste vagt, og det har ligget i skuffen længe.|Una. Dos. Tres. Cuatro. ¡Y ahí! ¡Cinco! ¡Están las cinco! Toma esto. Mi padre se lo daba al mejor vigía, y llevaba mucho en el cajón.
Fyrkurven|El fogaril
Tænd fyrkurven, og hold den i gang, til bådene er inde|Enciende el fogaril y mantenlo vivo hasta que lleguen las barcas
Flammen slår op. Langt ude svarer et lille lys. Og noget andet kommer op af vandet.|La llama se alza. A lo lejos responde una lucecita. Y algo más sale del agua.
Det bliver lyst. Der er sejl i bugten.|Amanece. Hay velas en la bahía.
Jeg er ikke smugler. Det siger jeg bare, før du spørger.|No soy contrabandista. Lo digo antes de que preguntes.
Alt i de kasser er mit. Det bliver det i hvert fald om lidt.|Todo lo que hay en esas cajas es mío. O lo será dentro de poco.
Klaus fik pungen. Jeg beholdt den halve. Nej! En fjerdedel. Næsten ingenting.|Klaus recibió la bolsa. Me quedé con la mitad. ¡No! Una cuarta parte. Casi nada.
Den anden er væk. Han tog en båd. Han sprang i som den første.|El otro se fue. Tomó una barca. Fue el primero en saltar dentro.
To kaptajner|Dos Capitanes
Et skib gik ned på revet, og jeg fandt kaptajnens pung på stranden. Tung. Og jeg vil aflevere den! Ja, grin du bare.|Un barco se hundió en el arrecife y encontré la bolsa del capitán en la playa. Pesada. ¡Y quiero devolverla! Sí, tú ríete.
Men nu er der to mænd, der begge siger, at de var kaptajnen. Krag og Klaus. Den ene er passager med lange fingre.|Pero ahora hay dos hombres que dicen ser el capitán. Krag y Klaus. Uno es un pasajero de dedos largos.
Tal med dem. Du kan sikkert kende en kaptajn, når du hører en.|Habla con ellos. Seguro que reconoces a un capitán cuando lo oyes.
Spørg dem, hvad de gjorde, da skibet gik ned. Ikke hvad de hedder.|Pregúntales qué hicieron cuando se hundió el barco. No cómo se llaman.
Så beholder jeg pungen lidt endnu. Bare for at passe på den.|Pues me quedo la bolsa un poco más. Solo para cuidarla.
Krag og Klaus. En kaptajn og en løgner. Hvem er hvem?|Krag y Klaus. Un capitán y un mentiroso. ¿Cuál es cuál?
Hør, hvad Krag og Klaus gjorde, da skibet sank|Escucha qué hicieron Krag y Klaus cuando se hundió el barco
Jeg er kaptajnen, ja. Det var en forfærdelig nat. Jeg sprang straks i båden, for en kaptajn skal jo gå forrest, ikke? Pungen er min. Den er af læder.|Yo soy el capitán, sí. Fue una noche terrible. Salté enseguida al bote, porque un capitán debe ir delante, ¿no? La bolsa es mía. Es de cuero.
Vi var fjorten. Elleve kom i land. Jeg stod ved roret, til vandet tog det, og så svømmede jeg. Pungen? Giv den til enkerne. Der er tre.|Éramos catorce. Once llegaron a tierra. Estuve al timón hasta que se lo llevó el agua, y luego nadé. ¿La bolsa? Dásela a las viudas. Son tres.
Fortæl Asmus, hvem der er kaptajnen|Dile a Asmus quién es el capitán
Nå? Hvem skal have pungen?|¿Y bien? ¿Quién se queda la bolsa?
Krag lyver|Krag miente
Først i båden! Ha! Det skulle han aldrig have sagt. Klaus tog pungen og gav den til de tre enker, hver eneste mønt. Jeg har aldrig set noget så dumt. Jeg græd som et barn.|¡El primero en el bote! ¡Ja! Nunca debió decir eso. Klaus tomó la bolsa y se la dio a las tres viudas, hasta la última moneda. Nunca vi nada tan tonto. Lloré como un niño.
Klaus lyver|Klaus miente
Så gav jeg Krag pungen, og han løb! Lige ind i de elleve, der overlevede. De kendte ham godt. Klaus fik pungen, og enkerne fik pengene. Det endte godt, men det var ikke din skyld.|Así que le di la bolsa a Krag, ¡y echó a correr! Directo hacia los once que sobrevivieron. Lo conocían bien. Klaus se quedó la bolsa, y las viudas, el dinero. Acabó bien, pero no gracias a ti.
En kaptajn uden skib. Kan du forestille dig noget mere sørgeligt? Har du en mønt?|Un capitán sin barco. ¿Te imaginas algo más triste? ¿Tienes una moneda?
Godt, godt! Jeg var passager. På første klasse!|¡Está bien, está bien! Era pasajero. ¡De primera clase!
Jeg har aldrig løjet i mit liv. Bortset fra den dag. Og i dag.|Nunca he mentido en mi vida. Salvo aquel día. Y hoy.
Jeg venter på tidevandet. Det skylder mig tre mand.|Espero la marea. Me debe tres hombres.
Jeg har skrevet de tre navne på et bræt. Det næste skib skal hedde det hele.|He escrito los tres nombres en una tabla. El próximo barco los llevará todos.
Man går ikke fra roret. Det er ikke modigt. Det er bare arbejdet.|Uno no abandona el timón. No es valentía. Es solo el trabajo.
Kom herover! Du er den første i dag, der ikke har banket på.|¡Ven aquí! Eres la primera persona hoy que no ha llamado a la puerta.
Jeg bager stadig. Ellers glemmer byen, hvordan den plejede at dufte.|Sigo horneando. Si no, la ciudad olvidará cómo olía antes.
Ingen bankede i nat. Jeg vågnede alligevel. Så bagte jeg boller.|Anoche no llamó nadie. Me desperté igual. Así que hice panecillos.
Tag en bolle. Tag to. Du er alt for tynd til at redde nogen.|Toma un panecillo. Toma dos. Con esa delgadez no vas a salvar a nadie.
Den, der banker|El que Llama a la Puerta
Der er nogen, der banker på min dør hver nat klokken tre. Tre slag. Og når jeg åbner, er gaden tom.|Alguien llama a mi puerta cada noche a las tres. Tres golpes. Y cuando abro, la calle está vacía.
I går strøede jeg mel på trappen. I morges var der spor i det. Fødder, der går væk fra døren. Ingen, der går hen til den.|Ayer esparcí harina en el escalón. Esta mañana había huellas. Pies que se alejan de la puerta. Ninguno que llegue a ella.
Jeg er bager, skat, ikke tåbelig. Følg melet, før det blæser væk.|Soy panadera, cielo, no tonta. Sigue la harina antes de que se la lleve el viento.
Godt barn. Og bank ikke på noget derude. Man ved aldrig, hvem der åbner.|Así me gusta. Y no llames a ninguna puerta ahí fuera. Nunca se sabe quién abrirá.
Så lægger jeg en stol for døren igen. Den er tung nok.|Pues vuelvo a poner una silla contra la puerta. Pesa bastante.
Melet, skat. Følg melet. Det går ud ad gaden.|La harina, cielo. Sigue la harina. Va calle abajo.
Var den inde i huset hele tiden? Den bankede for at komme ud? Åh, nej. Nej, det vil jeg ikke tænke på. Tag dem her på, og lad os tale om noget andet.|¿Estuvo dentro de la casa todo el tiempo? ¿Llamaba para salir? Ay, no. No, no quiero pensar en eso. Ponte estas, y hablemos de otra cosa.
Følg sporene af mel|Sigue las huellas de harina
Hvide fodspor på brostenene. De begynder inde bag døren.|Huellas blancas en los adoquines. Empiezan dentro, detrás de la puerta.
Tre slag. Lige bag dig.|Tres golpes. Justo detrás de ti.
Fæld den, der banker|Abate al que llama a la puerta
Klokken er, hvad den er, og alt er ikke vel.|Es la hora que es, y no todo está bien.
Jeg er byens sidste vægter. Eller den første. Det kommer an på, hvad der sker nu.|Soy el último sereno de la ciudad. O el primero. Depende de lo que pase ahora.
Klokken er ti, og alt er vel. Åh, hvor har jeg savnet at sige det.|Son las diez, y todo está bien. Ay, cuánto echaba de menos decirlo.
Der gik et gardin til side i går. En rigtig hånd. Jeg vinkede.|Ayer se corrió una cortina. Una mano de verdad. Saludé.
Alt er vel|Todo Está Bien
I tredive år gik jeg gennem gaderne og råbte, at alt var vel. Så en nat var det løgn, og jeg råbte det alligevel.|Durante treinta años recorrí las calles gritando que todo estaba bien. Una noche fue mentira, y lo grité igual.
De låste dørene, fordi jeg sagde, de kunne sove. Dem skylder jeg en nat, hvor det er sandt.|Cerraron las puertas porque dije que podían dormir. Les debo una noche en que sea verdad.
Tænd lygterne på min rute. Så går vi vagten sammen, dig og mig. Én nat, og så råber jeg det igen.|Enciende los faroles de mi ronda. Luego haremos la guardia juntos, tú y yo. Una noche, y volveré a gritarlo.
Lygterne først. Så klokken på torvet. Gå midt på gaden, så de kan høre dig.|Primero los faroles. Luego la campana de la plaza. Camina por el centro de la calle, para que te oigan.
Nej. Det forstår jeg. Jeg sagde også selv nej, den nat det gjaldt.|No. Lo entiendo. Yo también dije que no la noche que importaba.
Lygterne på ruten, og så vagten. Jeg øver mig på at råbe.|Los faroles de la ronda y luego la guardia. Estoy practicando el grito.
Klokken er seks! Alt er vel! Hører du det? Alt er vel, og det er sandt! Kom her med dit våben. En vægter ved, hvordan man holder en klinge skarp i fugtig luft.|¡Son las seis! ¡Todo está bien! ¿Lo oyes? ¡Todo está bien, y es verdad! Trae tu arma. Un sereno sabe mantener afilada una hoja en el aire húmedo.
Slukket gadelygte|Farola apagada
Tænd lygterne på Valdemars rute|Enciende los faroles de la ronda de Valdemar
Lygten tænder. Et sted over dig bliver en skodde åbnet en lille smule.|El farol se enciende. En algún lugar sobre ti se abre un poquito un postigo.
To lygter. Der er nogen, der hvisker bag en dør, og de lyder som mennesker.|Dos faroles. Alguien susurra tras una puerta, y suenan como personas.
Den sidste. Nu kan man se fra den ene ende af gaden til den anden.|El último. Ahora se ve de un extremo de la calle al otro.
Vægterens klokke|La campana del sereno
Ring med vægterens klokke, og hold vagt, til det bliver morgen|Toca la campana del sereno y monta guardia hasta el amanecer
Klokken lyder gennem de tomme gader. Alt det, der ikke bor her, vender hovedet.|La campana suena por las calles vacías. Todo lo que no vive aquí vuelve la cabeza.
Morgenen kommer mellem tagene, og ingen er kommet forbi dig.|La mañana llega entre los tejados, y nadie ha pasado de ti.
Sæt fødderne let. Den hører sne, der bliver trådt på.|Pisa con cuidado. Ella oye la nieve cuando la pisan.
Kulden er ærlig. Den siger, hvad den vil, og så gør den det.|El frío es honrado. Dice lo que quiere, y luego lo hace.
Jeg begravede hende ordentligt. Hun var en bedre jæger end mig.|La enterré como es debido. Cazaba mejor que yo.
Mit ansigt? Ja, det var hende. Men jeg skød først. Vi var lige gode om det.|¿Mi cara? Sí, fue ella. Pero yo disparé primero. La culpa fue de los dos.
Hvidtand|Colmillo Blanco
For tolv år siden skød jeg en hvalp. Moren så på mig. Hun løb ikke. Hun så bare på mig.|Hace doce años maté a un lobezno. La madre me miró. No huyó. Solo me miró.
Siden har hun fulgt mig hver vinter. Hun har taget mine hunde, én om året. Nu er der ikke flere hunde.|Desde entonces me sigue cada invierno. Se ha llevado a mis perros, uno al año. Ya no quedan perros.
Jeg er for gammel til at gøre det, og for stolt til at løbe. Gør det hurtigt. Det skylder jeg hende.|Soy muy viejo para hacerlo y muy orgulloso para huir. Hazlo rápido. Se lo debo.
Hun var her i nat. Sporene er friske. Vis hende respekt.|Estuvo aquí anoche. Las huellas son frescas. Muéstrale respeto.
Så venter vi, hun og jeg. Vi er gode til det.|Pues esperaremos, ella y yo. Se nos da bien.
Følg sporene. Er de dybe, står hun stille og ser på dig.|Sigue las huellas. Si son hondas, está quieta, mirándote.
Så er det forbi. Tolv år. Jeg troede, jeg ville blive glad. Giv mig din klinge. Jeg har en sten, der kun har slebet én kniv, og den kniv skal ikke bruges mere.|Entonces se acabó. Doce años. Creí que me alegraría. Dame tu hoja. Tengo una piedra que solo ha afilado un cuchillo, y ese cuchillo ya no se usará más.
Følg Hvidtands spor|Sigue las huellas de Colmillo Blanco
Poter, større end din hånd. Hun går i en bue rundt om lejren, igen og igen.|Patas más grandes que tu mano. Da vueltas alrededor del campamento, una y otra vez.
Hun har hørt dig for længst. Hun har bare ventet på, at du kom tæt nok på.|Hace rato que te ha oído. Solo esperaba a que te acercaras lo suficiente.
Fæld Hvidtand|Abate a Colmillo Blanco
Bliv ved med at gå rundt! Står du stille, bliver du en af dem.|¡No dejes de moverte! Si te detienes, te conviertes en uno de ellos.
Folk tror, man fryser ihjel. Man sætter sig bare ned og bliver enig med kulden.|La gente cree que uno muere congelado. Solo te sientas y llegas a un acuerdo con el frío.
Jeg kan mærke mine tæer! Alle otte!|¡Siento los dedos de los pies! ¡Los ocho!
Her er varmt nok til at være uvenner. Det er luksus.|Aquí hace calor suficiente para pelearse. Es un lujo.
Der kom to til i nat. De så røgen. Nu er vi tre.|Anoche llegaron dos más. Vieron el humo. Ahora somos tres.
Der er sten et sted herude, hvor sneen aldrig bliver liggende. Jeg har set det én gang, fra en bakke, som en mørk plet i alt det hvide.|En algún lugar hay piedras donde la nieve nunca cuaja. Lo vi una vez, desde una loma, como una mancha oscura en todo lo blanco.
Kan man bo dér, kan man bo herude. Så behøver ingen at gå sydpå og dø af det i stedet.|Si se puede vivir ahí, se puede vivir aquí. Así nadie tendrá que ir al sur y morir de eso en su lugar.
Min slæde er i stykker, og mine fingre er ikke meget bedre. Gå med mig, og hold ulvene fra mig.|Mi trineo está roto, y mis dedos no están mucho mejor. Ven conmigo y mantén lejos a los lobos.
Så går vi nu. Ikke om lidt. Nu.|Pues nos vamos ya. No dentro de un rato. Ya.
Fint. Så går jeg i cirkler lidt endnu.|Bien. Entonces daré vueltas un rato más.
Vi står stille. Hvorfor står vi stille?|Estamos parados. ¿Por qué estamos parados?
Den er varm. Læg hånden på! Den er varm! Her bliver jeg, og herfra flytter ingen mig. Tag min pels, jeg får ikke brug for den mere. Det har jeg aldrig sagt før.|Está caliente. ¡Pon la mano! ¡Está caliente! Aquí me quedo, y de aquí no me mueve nadie. Toma mi abrigo, ya no me hará falta. Eso no lo había dicho nunca.
Følg Gunhild til de varme sten|Acompaña a Gunhild hasta las piedras calientes
Slå du! Jeg hopper på stedet imens!|¡Pelea tú! ¡Yo saltaré en el sitio mientras tanto!
Mit råd: Tænk aldrig på suppe. Nu gjorde jeg det. Pokkers.|Mi consejo: nunca pienses en sopa. Ya lo hice. Rayos.
Jeg havde en mand. Han satte sig ned lige derovre. Vi går videre.|Tuve marido. Se sentó justo ahí. Seguimos andando.
Sneen er våd her. Våd! Ved du, hvad det betyder?|Aquí la nieve está mojada. ¡Mojada! ¿Sabes lo que significa?
Kom du nedefra? Fra havet? Lugter det stadig af tang?|¿Vienes de abajo? ¿Del mar? ¿Todavía huele a algas?
Jeg var fisker engang. Nu hugger jeg hul i isen og bliver skuffet.|Una vez fui pescador. Ahora hago agujeros en el hielo y me llevo decepciones.
Villads! Han skylder mig stadig en båd. Jeg skylder ham to.|¡Villads! Todavía me debe una barca. Yo le debo dos.
Når isen går, går jeg også. Hjem. Tænk, at det ord stadig virker.|Cuando se vaya el hielo, me iré yo también. A casa. Quién diría que esa palabra aún funciona.
Flaskepost|Mensaje en una Botella
Jeg har en ven ved kysten. Villads. Vi delte båd i tyve år, og så sagde jeg noget dumt om hans net.|Tengo un amigo en la costa. Villads. Compartimos barca veinte años, y luego dije una tontería sobre sus redes.
Jeg har skrevet tre breve til ham. Jeg puttede dem i flasker og lagde dem på isen. Dybt inde tænkte jeg nok, at de aldrig ville nå frem.|Le he escrito tres cartas. Las metí en botellas y las dejé en el hielo. En el fondo creo que pensaba que nunca llegarían.
Nu vil jeg gerne have, at det ene når frem. Find en flaske, der ikke er knust, og giv ham den.|Ahora quiero que una llegue. Busca una botella que no esté rota y dásela.
Isen har flyttet dem. Den flytter alt. Se efter noget, der blinker.|El hielo las ha movido. Lo mueve todo. Busca algo que brille.
Nej. Det var nok også det, jeg håbede på.|No. Supongo que era lo que esperaba.
Bare én hel flaske. Og så Villads, ved vandet. Han råber meget. Det er sådan, han er glad.|Solo una botella entera. Y luego Villads, junto al agua. Grita mucho. Así es como está contento.
Han grinede? Højt? Så er vi venner igen. Tyve år og én flaske. Tag den her, den er fra dengang, jeg var ung og troede, jeg skulle slås.|¿Se rio? ¿A carcajadas? Entonces volvemos a ser amigos. Veinte años y una botella. Toma esto, es de cuando era joven y creía que iba a pelear.
En flaske i isen|Una botella en el hielo
Find Halvors flasker i sneen|Encuentra las botellas de Halvor en la nieve
Den er knust. Blækket er løbet ud i isen som en lille blå sø.|Está rota. La tinta se ha derramado en el hielo como un pequeño lago azul.
Den her er hel. Der står "Undskyld" uden på, med store bogstaver.|Esta está entera. Por fuera dice «Perdona», en letras grandes.
Giv Halvors brev til Villads ved kysten|Dale la carta de Halvor a Villads en la costa
Fra Halvor? Den gamle torsk! Lever han? Hvad skriver han? "Dine net var fine nok." Fine nok!|¿De Halvor? ¡Ese viejo bacalao! ¿Está vivo? ¿Qué escribe? «Tus redes no estaban mal». ¡No estaban mal!
Tyve år har han brugt på at skrive det! Ha! Sig, at hans gamle plads i båden er tom. Den har den været hele tiden.|¡Tardó veinte años en escribir eso! ¡Ja! Dile que su viejo sitio en la barca está libre. Lo ha estado siempre.
Han vil blive glad|Se alegrará
Sig ikke noget! Nej, sig noget. Bare ikke i den tone.|¡No digas nada! No, di algo. Pero no en ese tono.
Bjerget synger hele tiden. De fleste hører det bare som vind.|La montaña canta todo el tiempo. La mayoría solo oye viento.
Nu er sangen hel. Jeg sov for første gang i et år.|Ahora la canción está completa. He dormido por primera vez en un año.
Kirstens mand hørte bjerget helt nede fra Gravmarken. Han må have haft gode ører.|El marido de Kirsten oía la montaña desde los Campos de Tumbas. Debía de tener buen oído.
Hvis alle klokker ringede på én gang, ville verden så stemme? Jeg spørger bare.|Si todas las campanas sonaran a la vez, ¿estaría afinado el mundo? Solo pregunto.
Den manglende tone|La Nota que Falta
Bjerget synger en sang med syv toner. Jeg har skrevet dem alle sammen ned, undtagen én. Der, hvor den skulle være, er der bare et hul.|La montaña canta una canción de siete notas. Las he escrito todas menos una. Donde debería estar solo hay un hueco.
De hele krystaller husker resten. Rør ved tre af dem, og lyt med hånden. Så ved du, hvordan hullet lyder.|Los cristales enteros recuerdan el resto. Toca tres y escucha con la mano. Así sabrás cómo suena el hueco.
Og så skal du finde en, der kender den sidste tone. Jeg tror, det er en klokker. Det lyder som en klokker.|Y luego debes encontrar a alguien que conozca la última nota. Creo que es un campanero. Suena a campanero.
Du har varme hænder. Det er godt. Krystaller er generte.|Tienes las manos calientes. Eso es bueno. Los cristales son tímidos.
Så lytter jeg til hullet lidt endnu. Det er næsten også musik.|Pues escucharé el hueco un rato más. Casi es música también.
Tre krystaller og en klokker. Nynner du? Bliv ved med at nynne!|Tres cristales y un campanero. ¿Estás tarareando? ¡No pares!
Vis mig den. Nej, syng den! Der! Der var den! Hører du bjerget? Det trækker vejret! Luk øjnene. Nu er der en tone i dig, som ingen kan tage.|Enséñamela. ¡No, cántala! ¡Ahí! ¡Era esa! ¿Oyes la montaña? ¡Respira! Cierra los ojos. Ahora llevas dentro una nota que nadie puede quitarte.
Syngende krystal|Cristal cantor
Lyt til tre syngende krystaller|Escucha tres cristales cantores
To toner. De går opad, som et spørgsmål.|Dos notas. Suben, como una pregunta.
To mere. De svarer, men de svarer ikke helt.|Dos más. Responden, pero no del todo.
De to sidste, og så stilhed. Du ved præcis, hvor lang den er.|Las dos últimas, y luego silencio. Sabes exactamente cuánto dura.
Spørg klokkerens enke Kirsten på Gravmarken om den sidste tone|Pregunta por la última nota a Kirsten, la viuda del campanero, en los Campos de Tumbas
Nyn det igen. Ja. Ja, den kender jeg. Den nynnede min mand hver aften, når han gik op ad trappen til klokken.|Tararéalo otra vez. Sí. Sí, esa la conozco. La tarareaba mi marido cada noche al subir la escalera de la campana.
Han sagde, at bjergene havde glemt slutningen, og at en eller anden måtte huske den for dem. Jeg troede, det var noget, han fandt på.|Decía que las montañas habían olvidado el final y que alguien debía recordarlo por ellas. Creí que se lo inventaba.
Hør efter. Sådan her ender den.|Escucha. Así termina.
Jeg tager den med hjem til bjerget|Se la llevaré a la montaña
Hallo! Hallo, hallo! Hørte du det? Det var kun mig, der sagde det første.|¡Hola! ¡Hola, hola! ¿Has oído? Yo solo dije el primero.
Jeg bærer ting op, og jeg bærer ting ned. Bjerget er ligeglad. Det er det, jeg kan lide ved det.|Subo cosas y bajo cosas. A la montaña le da igual. Eso es lo que me gusta de ella.
Hallo! Hør? Stille. Pragtfuldt.|¡Hola! ¿Oyes? Silencio. Maravilloso.
Jeg siger stadig godnat til det. Det svarer ikke. Det er sådan, det skal være.|Todavía le doy las buenas noches. No responde. Así debe ser.
Ekkoet, der svarede|El Eco que Respondió
Alle råber hallo heroppe. Det gør man bare. Og ekkoet siger hallo igen.|Aquí arriba todos gritan hola. Es lo que se hace. Y el eco devuelve el hola.
I går råbte jeg hallo, og ekkoet sagde: "Hvem er der?"|Ayer grité hola, y el eco dijo: «¿Quién anda ahí?».
Jeg løb. Men i nat hørte jeg det uden for teltet. Det øvede sig på mit navn. Find det, før det kan det ordentligt!|Eché a correr. Pero anoche lo oí fuera de la tienda. Practicaba mi nombre. ¡Encuéntralo antes de que lo diga bien!
Der er støv af krystal, hvor det har gået. Og du, sig ikke dit navn højt.|Hay polvo de cristal por donde ha pasado. Y oye, no digas tu nombre en voz alta.
Nej? Nej? Hørte du? Det sagde det to gange!|¿No? ¿No? ¿Lo oíste? ¡Lo dijo dos veces!
Følg støvet! Og hvis jeg kalder på dig, så er det måske ikke mig!|¡Sigue el polvo! ¡Y si te llamo, puede que no sea yo!
Hallo? Hallo! Ingenting! Ingenting overhovedet! Åh, det er den bedste lyd, jeg har hørt! Den her fandt jeg, dér hvor det boede. Tag den, før den siger noget.|¿Hola? ¡Hola! ¡Nada! ¡Nada de nada! ¡Ay, es el mejor sonido que he oído! Encontré esto donde vivía. Tómalo antes de que diga algo.
Følg sporet af krystalstøv|Sigue el rastro de polvo de cristal
Glitrende støv i trin, der er for lange til et menneske.|Polvo brillante en zancadas demasiado largas para una persona.
Hallo, siger nogen med din egen stemme.|«Hola», dice alguien con tu propia voz.
Ekkoet|El Eco
Få Ekkoet til at tie|Haz callar al Eco
Den sjette vagt|La Sexta Guardia
Sten uden sne|Piedras sin Nieve
Ildmoder|Madre del Fuego
Ild, tæt på|Fuego, de cerca
Gå helt ind i flokken, og lad ilden springe fra fjende til fjende.|Métete en el grupo y deja que el fuego salte de enemigo en enemigo.
Løbeild|Fuego Desatado
Dine slag brænder mere, og du gør 10 % mere skade mod det, der brænder. Dør en brændende fjende, springer ilden videre til tre andre.|Tus golpes queman más y haces un 10 % más de daño a lo que arde. Si muere un enemigo en llamas, el fuego salta a otros tres.
Ildfugl|Pájaro de Fuego
En fugl af ild flyver gennem fjenderne og hjem til dig igen. Den rammer på begge ture og sætter ild til jorden.|Un pájaro de fuego atraviesa a los enemigos y vuelve a ti. Golpea a la ida y a la vuelta y prende fuego al suelo.
Bålet går|La Hoguera Andante
Du bliver selv til ild i otte sekunder. Alt i nærheden brænder, du løber hurtigere og tager halvt så meget skade. Til sidst springer bålet.|Te conviertes en fuego durante ocho segundos. Todo lo cercano arde, corres más rápido y recibes la mitad de daño. Al final, la hoguera estalla.
Stormvinter|Invierno de Tormentas
Is og lyn, på afstand|Hielo y rayos, a distancia
Bliv på afstand. Frys dem først, og lad så lynet knuse dem.|Mantén la distancia. Primero congélalos y luego deja que el rayo los destroce.
Statisk kulde|Frío Estático
Dine almindelige skud køler, og du gør 10 % mere skade mod kolde fjender. Rammer et lyn en kold fjende, springer isen og river alle omkring den.|Tus disparos básicos enfrían y haces un 10 % más de daño a enemigos helados. Si un rayo da a un enemigo helado, el hielo estalla y desgarra a todos a su alrededor.
Lynkrystal|Cristal de Tormenta
En krystal af is vokser op og fryser alle omkring den. Så slår lynet ned i den, og den springer.|Un cristal de hielo crece y congela a todos a su alrededor. Luego le cae un rayo y estalla.
Den hvide storm|La Tormenta Blanca
En snestorm følger dig i otte sekunder. Den gør alle langsomme, og lynene slår ned i dem. Til sidst fryser alt til.|Una ventisca te sigue durante ocho segundos. Ralentiza a todos y les caen rayos. Al final, todo se congela.
Hvirvlen flyver frem, bliver stående og trækker fjenderne ind. Du heles, når den rammer.|El torbellino sale volando, se queda en el sitio y atrae a los enemigos. Te cura cuando golpea.
Dolkene flyver ud til alle sider og kommer hjem igen. Hver dolk, du griber, giver mana.|Las dagas vuelan hacia todos lados y regresan. Cada daga que atrapas da maná.
Stormen jager selv, trækker fjenderne ind og varer længere for hvert drab.|La tormenta caza sola, atrae a los enemigos y dura más con cada baja.
En skygge bliver stående og eksploderer, og dræber du en fjende, kan du springe igen.|Una sombra se queda atrás y explota, y si matas a un enemigo puedes saltar otra vez.
Tre bølger efter hinanden, og hver af dem fryser fjenderne fast.|Tres ondas seguidas, y cada una congela a los enemigos en el sitio.
To tvillinger, som begge gør dine andre evner efter.|Dos gemelos que imitan tus otras habilidades.
Stødet løber som en bølge gennem jorden, og skjoldet flyver ud og springer mellem fjenderne.|El golpe recorre el suelo como una ola, y el escudo sale volando y rebota entre los enemigos.
Tre stormløb lige efter hinanden, og hvert af dem efterlader et spor af ild.|Tres embestidas seguidas, y cada una deja un rastro de fuego.
En lang, brændende revne åbner sig, og jorden ryster tre gange mere, hvor du slog.|Se abre una larga grieta ardiente, y la tierra tiembla tres veces más donde golpeaste.
Viet jord brænder og heler dig, mens tre sole kredser om dig.|El suelo consagrado arde y te cura mientras tres soles giran a tu alrededor.
To riddere af lys rejser sig, og fjenderne stivner, mens du heles for hver af dem.|Se alzan dos caballeros de luz, y los enemigos quedan paralizados mientras te curas por cada uno.
Søjlerne marcherer ud i et kors, og jorden bliver ved med at brænde bag dem.|Las columnas avanzan en cruz, y el suelo sigue ardiendo tras ellas.
En stor, langsom sol ruller fremad, kaster ildkugler efter fjenderne og springer til sidst i otte mere.|Un sol grande y lento rueda hacia delante, lanza bolas de fuego y al final estalla en ocho más.
Tre meteorer falder, og hver af dem efterlader et krater af lava.|Caen tres meteoritos, y cada uno deja un cráter de lava.
Ilden følger med dig, og fjenderne bliver trukket sammen, hvor den falder.|El fuego te sigue, y los enemigos son atraídos hacia donde cae.
Fjenderne fryser helt fast, og tolv istapper skyder ud fra dig.|Los enemigos quedan congelados, y doce carámbanos salen disparados de ti.
En kugle af lyn driver fremad, og hvert lyn fra den springer to gange videre.|Una bola de rayos avanza, y cada rayo salta dos veces más.
Kulden følger dig, fryser dem fast, der er tæt på, og sprænges til sidst.|El frío te sigue, congela a los que están cerca y al final estalla.
Et kæmpe skelet slår i jorden, og to skeletskytter skyder bag det.|Un esqueleto gigante golpea el suelo, y dos arqueros esqueleto disparan detrás.
Tre spyd på én gang, og hver fjende, de rammer, sender splinter videre.|Tres lanzas a la vez, y cada enemigo alcanzado lanza astillas.
Knogler kredser om dig, og et fængsel holder fjenderne og falder sammen om dem.|Los huesos giran a tu alrededor, y una prisión retiene a los enemigos y se derrumba sobre ellos.
Leen svinger hele vejen rundt og flyver så ud og hjem igen.|La guadaña da una vuelta entera y luego sale volando y regresa.
Du heles af de forbandede, og dør en af dem, springer forbandelsen videre.|Los malditos te curan, y si muere uno, la maldición salta a otro.
En stor grav følger dig og trækker alle ind i sig.|Una gran tumba te sigue y arrastra a todos a su interior.
En golem og to faldne rejser sig. Golemen eksploderer, når den falder.|Se alzan un gólem y dos caídos. El gólem explota al caer.
Dør nogen af braget, eksploderer de også, og hvert brag efterlader en grøn sky.|Si la explosión mata a alguien, también explota, y cada estallido deja una nube verde.
Pilene drejer selv efter fjenderne og springer i stumper, når de rammer.|Las flechas giran solas hacia los enemigos y estallan en pedazos al dar.
Pilen eksploderer i den første, den rammer, og sender lyn videre fra alle i braget.|La flecha explota en el primero que alcanza y lanza rayos desde todos los que pilla el estallido.
Brændende pile falder omkring dig, hvor du end går.|Caen flechas ardientes a tu alrededor, vayas donde vayas.
Tre små miner, der fryser alle omkring dem, når de springer.|Tres minas pequeñas que congelan a todos a su alrededor al estallar.
Du kan springe to gange i træk, og der ligger en fælde begge steder.|Puedes saltar dos veces seguidas, y queda una trampa en ambos sitios.
Falken flyver rundt om dig, mens en falk mere jager.|El halcón vuela a tu alrededor mientras otro halcón caza.
Røg skjuler dig, og tre åndefalke jager med.|El humo te oculta, y tres halcones espectrales cazan contigo.
Vælg din vej|Elige tu camino
Vejens evne|Habilidad del camino
Begge former|Ambas formas
Vejens ultimative evne|Habilidad definitiva del camino
Mesterpoint|Puntos de maestría
Læg den på en knap under Evner|Ponla en un botón en Habilidades
Begge former på én gang|Ambas formas a la vez
Du er nået til toppen|Has llegado a la cima
Fra nu af giver erfaring mesterpoint|Desde ahora, la experiencia da puntos de maestría
Ny evne: {0}|Habilidad nueva: {0}
Vælg {0}|Elegir {0}
En af dine evner kan få begge sine former på én gang. Tryk på dit billede, og vælg den|Una de tus habilidades puede tener ambas formas a la vez. Toca tu retrato y elígela
Du er klar til at vælge din vej. Tryk på dit billede, og se de to veje|Ya puedes elegir tu camino. Toca tu retrato y mira los dos caminos
Din vej|Tu camino
Ingen af dine evner har rang {0} endnu.|Ninguna de tus habilidades tiene aún el rango {0}.
niveau {0}|nivel {0}
Skiftes i lejren|Se cambia en el campamento
Skift for {0} guld|Cambiar por {0} de oro
Begge på én gang|Ambas a la vez
{0} af {1} brugt|{0} de {1} usados
Flyttes hertil fra {0}.|Se mueve aquí desde {0}.
Begge|Ambas
Pointene gælder stadig, og der kommer flere efter niveau {0}|Los puntos siguen contando, y vendrán más después del nivel {0}
Mesterskab {0}. Pointene gælder stadig, og der kommer flere efter niveau {1}.|Maestría {0}. Los puntos siguen contando, y vendrán más después del nivel {1}.
Nedgange|Descensos
Veje til andre lande|Caminos a otras tierras
Tryk på det lille kort for at se hele landet|Toca el mapa pequeño para ver toda la tierra
{0} står lige ved siden af dig|{0} está justo a tu lado
Vaks, Samira, Vips og Lærke|Rusty, Samira, Vips y Lærke
Nu ser du mig!|¡Ahora me ves!
Blink, og du er død!|¡Parpadea y estás muerto!
For langsomme. Alle sammen.|Demasiado lentos. Todos.
Hvem er den næste?|¿Quién sigue?
Jeg bløder. Lad os få det overstået.|Estoy sangrando. Acabemos con esto.
Ikke her. Ikke sådan her.|Aquí no. Así no.
Åh, du skal med mig.|Oh, tú te vienes conmigo.
Nogen døde for den her. Heldigt for mig.|Alguien murió por esto. Qué suerte la mía.
De store falder på samme måde.|Los grandes caen igual.
Alle har et blødt punkt. Jeg finder dit.|Todos tienen un punto débil. Encontraré el tuyo.
Du hørte mig ikke komme. Det gør de aldrig.|No me oíste venir. Nunca me oyen.
Hvad sagde jeg? Et blødt punkt.|¿Qué dije? Un punto débil.
Ned med dig.|Al suelo.
Hurtigere. Jeg kan mærke det.|Más rápido. Lo noto.
Hør klokken!|¡Oigan la campana!
Fald på knæ!|¡De rodillas!
Muren står endnu!|¡El muro sigue en pie!
Kom bare! Alle sammen!|¡Vamos, vengan! ¡Todos!
Jeg står stadig op!|¡Sigo en pie!
Så hårdt slår du altså.|Así que así de fuerte pegas.
Godt stål. Det skal bæres med ære.|Buen acero. Hay que llevarlo con honor.
Nogen passede godt på den her.|Alguien cuidó bien de esto.
Du kommer ikke forbi mig.|No pasarás de aquí.
Jeg har begravet større end dig.|He enterrado a más grandes que tú.
Løft dit våben. Jeg slår ingen bagfra.|Alza tu arma. No golpeo a nadie por la espalda.
Hvil nu. Det er forbi.|Descansa. Se acabó.
Endnu en grav at passe.|Otra tumba que cuidar.
Skjoldet føles lettere.|El escudo pesa menos.
Lad himlen brænde!|¡Que arda el cielo!
Aske til aske!|¡Cenizas a las cenizas!
Nogen skal feje op efter mig.|Alguien tendrá que barrer detrás de mí.
Var det varmt nok?|¿Hacía suficiente calor?
Ilden er ved at gå ud!|¡El fuego se apaga!
Hold dem væk fra mig!|¡Aléjenlos de mí!
Den gløder jo. Den er min.|Mira, brilla. Es mío.
Sikke en smuk lille ting.|Qué cosita tan bonita.
Du ser ud til at kunne brænde.|Tienes pinta de arder bien.
Jeg er blevet brændt før. Nu er det din tur.|A mí ya me quemaron. Ahora te toca a ti.
Store ord. Er du også brændbar?|Grandes palabras. ¿También ardes?
Og så var der kun aske.|Y entonces solo quedó ceniza.
Du brændte længere end de fleste.|Ardiste más que la mayoría.
Den brænder klarere nu.|Ahora arde con más fuerza.
Op med jer! Alle sammen!|¡Arriba! ¡Todos!
De døde går med mig!|¡Los muertos caminan conmigo!
Tak. Jeg manglede folk.|Gracias. Me faltaba gente.
Læg jer ned. Eller rejs jer igen.|Acuéstense. O levántense otra vez.
Ikke endnu. Jeg har ikke gravet min egen.|Todavía no. No he cavado la mía.
Så tæt på plejer jeg ikke at stå.|No suelo ponerme tan cerca.
Den døde får ikke brug for den.|Al muerto no le hará falta.
Man finder altid noget, når man graver.|Siempre se encuentra algo al cavar.
Jeg skal bruge en større kiste.|Voy a necesitar un ataúd más grande.
Jeg har allerede taget mål af dig.|Ya te he tomado las medidas.
Du har mange sjæle. Dem tager jeg med.|Tienes muchas almas. Me las llevo.
Seks fod ned. Måske syv.|Seis pies bajo tierra. Quizá siete.
Velkommen i flokken.|Ya eres de los míos.
De hører mig tydeligere nu.|Ahora me oyen mejor.
Slip dem alle løs!|¡Que vuelen todas!
Se op!|¡Miren arriba!
Ingen slipper væk!|¡Nadie escapa!
Jeg ramte dem alle. Talte du?|Les di a todos. ¿Los contaste?
Jeg må have afstand!|¡Necesito distancia!
Den ramte. Det sker ikke igen.|Esa me dio. No volverá a pasar.
Falken så den først.|El halcón lo vio primero.
Godt fund. Den tager vi.|Buen hallazgo. Nos lo llevamos.
Stort mål. Svært at ramme ved siden af.|Blanco grande. Difícil fallar.
Jagten er slut. Der står du.|Se acabó la caza. Ahí estás.
Falken er sulten, og du er langsom.|El halcón tiene hambre, y tú eres lento.
Rent skud.|Tiro limpio.
Godt bytte. Kom, lad os gå videre.|Buena presa. Ven, sigamos.
Jeg ser længere nu.|Ahora veo más lejos.
Hænderne og brystet kan slås i stykker|Se pueden romper las manos y el pecho
Dag {0}|Día {0}
Som før|Como antes
Intet nyt endnu|Nada nuevo aún
Ny ultimativ|Nueva definitiva
Niveau {0}: ny ultimativ evne|Nivel {0}: nueva habilidad definitiva
Niveau {0}: ny evne|Nivel {0}: nueva habilidad
Den er ladet op. Tryk på knappen, der lyser|Está cargada. Toca el botón que brilla
Tryk på knappen, der lyser|Toca el botón que brilla
Tryk på knappen, der lyser. Før lå {0} der|Toca el botón que brilla. Antes ahí estaba: {0}
Tryk på dit billede, og se de to veje|Toca tu retrato para ver los dos caminos
Tryk på dit billede, og vælg evnen|Toca tu retrato y elige la habilidad
Begge former til en evne mere|Ambas formas para una habilidad más
Ny ultimativ: {0}|Nueva definitiva: {0}
Vælg en evne, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Elige una habilidad que tendrá ambas formas a la vez. Hasta ahora solo podías tener una. Puedes cambiarlo en el campamento.
Vælg to evner, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Elige dos habilidades que tendrán ambas formas a la vez. Hasta ahora solo podías tener una. Puedes cambiarlo en el campamento.
Begge former igen|Ambas formas otra vez
Helt|Héroe
Udgave {0}|Versión {0}
Spillet er opdateret|El juego se ha actualizado
På nu, niveau {0}|Puesto, nivel {0}
Ny, niveau {0}|Nuevo, nivel {0}
I tasken, niveau {0}|En la bolsa, nivel {0}
I kisten, niveau {0}|En el cofre, nivel {0}
På dig|Puesto
Virker altid|Siempre activo
Ventetid {0} sek.|Recarga {0} s
Koster ikke mana. Ventetiden er kortere, når du parerer|No cuesta maná. La recarga es más corta si paras un golpe
Dagmar|Dagmar
Joar|Joar
Halfred|Halfred
Merete|Merete
Terkel|Terkel
Du bandt hende op|La desataste
Giver op|Se rinde
Holder øje med vejen|Vigila el camino
På vej hjem|De camino a casa
Der er lys i vinduerne på Gravmarken. Nogen er begyndt at kalde det hjem.|Hay luz en las ventanas de los Campos de Tumbas. Alguien ha empezado a llamarlo hogar.
Abbeden er kommet i jorden. Jeg gravede selv, og jeg gravede dybt.|El abad está bajo tierra. Cavé yo mismo, y cavé hondo.
De siger, at du gik ind i klostret alene. Jeg turde ikke engang gå hjem alene.|Dicen que entraste sin nadie al monasterio. Yo ni siquiera me atrevía a volver sola a casa.
I nat sov jeg hele natten. Nu, hvor Morvar er væk, er klokken bare en klokke igen.|Anoche dormí de un tirón. Ahora que Morvar no está, la campana vuelve a ser solo una campana.
Vandet er klart, efter at abbeden faldt. Jeg kan se fiskene. De kan også se mig.|El agua está clara desde que cayó el abad. Veo los peces. Ellos también me ven.
Fårene sover liggende nu. Det har de ikke gjort, så længe Morvar levede.|Las ovejas duermen echadas ahora. No lo hacían mientras vivía Morvar.
Da kæmpen væltede, sprang to af mine grave op. Jeg klager ikke. Jeg siger det bare.|Cuando cayó el gigante, se abrieron dos de mis tumbas. No me quejo. Solo lo digo.
Kæmpen gik hen over min mark hvert efterår. I år kan jeg så noget.|El gigante cruzaba mi campo cada otoño. Este año podré sembrar.
Var det dig, der var nede i Rugehulen? Der er ikke flere ben i mit net.|¿Fuiste tú quien bajó a la Cueva de Cría? Ya no hay patas en mi red.
Der er ingen, der hvisker mere. Nu må jeg selv holde gang i samtalen.|Ya nadie susurra. Ahora tengo que mantener la conversación yo solo.
Jeg er begyndt på din grav tre gange nu. Hver gang rejser du dig. Bliv endelig ved med det.|Ya he empezado tu tumba tres veces. Cada vez te levantas. Sigue así, por favor.
Du er faldet det samme sted igen og igen. Det sted er ikke klogere end dig. Det er bare mere tålmodigt.|Has caído en el mismo lugar una y otra vez. Ese lugar no es más listo que tú. Solo tiene más paciencia.
Du bliver ved med at falde det samme sted. Gå udenom, eller kom stærkere igen. Begge dele er i orden.|Sigues cayendo en el mismo lugar. Rodéalo o vuelve con más fuerza. Ambas cosas están bien.
Jeg kan lugte røgen, før du når porten. Du er glad for ild.|Huelo el humo antes de que llegues a la puerta. Te gusta el fuego.
Al den ild. Du skulle have været smed.|Tanto fuego. Lo tuyo era la herrería.
Der var rim på sporet bag dig. Så ved jeg, hvem der har gået der.|Había escarcha en el rastro tras de ti. Así sé quién pasó por ahí.
Mine tænger synger, når du går forbi. Hold de lyn uden for smedjen.|Mis tenazas cantan cuando pasas. Deja esos rayos fuera de la herrería.
Din skygge kom ind ad porten før dig. Den har lettere trin, end du har.|Tu sombra cruzó la puerta antes que tú. Tiene el paso más ligero.
Folk siger, at de døde følger efter dig. Bare de også betaler.|Dicen que los muertos te siguen. Con tal de que también paguen.
Den klinge er slidt på begge sider. Du skærer hurtigere, end du tænker.|Esa hoja está gastada por los dos lados. Cortas más rápido de lo que piensas.
Jeg kan høre dig helt ude fra skoven. Det lyder, som om nogen vælter huse.|Te oigo desde el bosque. Suena como si alguien derribara casas.
Jeg fandt elleve af dine pile i dag. De ti sad, hvor de skulle.|Hoy encontré once de tus flechas. Diez estaban donde debían.
Der bliver varmt i mit ansigt, når du løfter hånden. Det er længe siden, jeg har mærket lys.|Se me calienta la cara cuando alzas la mano. Hacía mucho que no sentía la luz.
Du gav Morvar fred. Jeg har bedt for jer begge to.|Le diste paz a Morvar. He rezado por los dos.
Du tog Morvars kraft. Jeg kan høre ham i dine skridt.|Tomaste el poder de Morvar. Lo oigo en tus pasos.
En af Morvars vagter hilste på mig i dag. Han sagde, at du lod ham gå.|Uno de los guardias de Morvar me saludó hoy. Dijo que lo dejaste ir.
Der stod en mand ved porten i nat. Han spurgte, hvem der slog hans bror ihjel.|Anoche había un hombre en la puerta. Preguntó quién mató a su hermano.
Dagmar. Sådan hedder jeg. Husk det, for jeg husker dit ansigt.|Dagmar. Así me llamo. Recuérdalo, porque yo recordaré tu cara.
Du bandt mig op. Nu er det min tur. Når ringen er rød, så gå ud af den. Når den er væk, så slå til. Og tag de her med.|Me desataste. Ahora me toca a mí. Cuando el círculo esté rojo, sal de él. Cuando desaparezca, golpea. Y llévate estas.
Jeg nåede aldrig at sige ordentligt tak. Den her lå under stenen sammen med mig. Den er din.|Nunca llegué a darte las gracias como es debido. Esto estaba bajo la piedra conmigo. Es tuyo.
Jeg lå på den sten i to dage. Nu sover jeg på siden.|Estuve dos días sobre esa piedra. Ahora duermo de lado.
Hvis du finder flere bundet derude, så send dem herhen. Jeg har suppe.|Si encuentras más gente atada ahí fuera, mándala aquí. Tengo sopa.
Jeg tæller dem, der kommer hjem. Du er altid nummer ét.|Cuento a los que vuelven a casa. Tú siempre eres el número uno.
Vi er på vej hjem. Jeg havde glemt, hvor kort der egentlig er.|Vamos a casa. Había olvidado lo corto que es en realidad.
Se, der er lys i vinduet. Det er mit vindue.|Mira, hay luz en la ventana. Es mi ventana.
Jeg går på vejen om aftenen nu. Bare fordi jeg kan.|Ahora paseo por el camino al anochecer. Solo porque puedo.
Før løb vi her. Nu går vi. Det er dig, vi kan takke for det.|Antes corríamos por aquí. Ahora caminamos. Te lo debemos a ti.
Jeg holder øje med vejen. Det er ærligt arbejde.|Vigilo el camino. Es un trabajo honrado.
Vi er lige nu. Men jeg bliver her alligevel.|Estamos en paz. Pero me quedo de todos modos.
Vagten, der gav op|El guardia que se rindió
Nok! Jeg smider sværdet. Jeg tog abbedens mønt, fordi min bror skulle have mad. Gør, hvad du vil.|¡Basta! Suelto la espada. Acepté la moneda del abad porque mi hermano tenía que comer. Haz lo que quieras.
Han husker det|Lo recordará
Fæld ham|Matarlo
Guld og hans udstyr|Oro y su equipo
Så går jeg. Hvis det en dag ser sort ud for dig, så se dig over skulderen.|Entonces me voy. Si algún día lo ves todo negro, mira por encima del hombro.
Du lod Joar gå.|Dejaste ir a Joar.
Joar kom, da du var omringet, og kæmpede ved din side. Nu holder han øje med vejen på Gravmarken.|Joar vino cuando te rodeaban y luchó a tu lado. Ahora vigila el camino de los Campos de Tumbas.
Halfred. Sig det ikke til Halfred.|Halfred. No se lo digas a Halfred.
Du fældede Joar, efter at han havde smidt sværdet.|Mataste a Joar después de que soltara la espada.
Hans bror Halfred ledte efter dig på Gravmarken og fandt dig.|Su hermano Halfred te buscó en los Campos de Tumbas y te encontró.
Joar havde en bror. Det skulle du have spurgt ham om.|Joar tenía un hermano. Deberías haberle preguntado por él.
Nu er der ingen tilbage, der leder efter nogen.|Ya no queda nadie que busque a nadie.
Du lod mig gå. Så nu går jeg ikke!|Me dejaste ir. ¡Así que ahora no me voy!
Joar, abbedens vagt|Joar, guardia del abad
Halfred, Joars bror|Halfred, hermano de Joar
Joar kæmper ved din side|Joar lucha a tu lado
Builds|Builds
Build {0}|Build {0}
Gem alt det udstyr og alle de evner, du bruger nu. Så kan du altid skifte tilbage med ét tryk. Tingene kan ikke sælges eller smadres imens.|Guarda todo el equipo y las habilidades que usas ahora. Así siempre puedes volver con un toque. Mientras tanto, los objetos no se pueden vender ni destruir.
Gem her|Guardar aquí
Gem igen|Guardar de nuevo
I brug|En uso
I brug, men ændret|En uso, pero modificado
Gemt|Guardado
Skift|Cambiar
Skift tilbage|Volver
Ikke, før din ultimative evne er slut|No hasta que termine tu habilidad definitiva
Ikke midt i en kamp|No en plena pelea
Din vej skiftes i lejren|Tu camino se cambia en el campamento
er væk|ya no está
ligger i kisten|está en el cofre
ligger på våbenvæggen|está en la pared de armas
ligger hos din svend|la tiene tu compañero
{0} ting er ikke i tasken|{0} objetos no están en la bolsa
I et build|En una build
Den hører til et af dine builds|Pertenece a una de tus builds
Den ting hører til et af dine builds, så Brok rører den ikke.|Ese objeto pertenece a una de tus builds, así que Brok no lo toca.
Den sorte terning|El Cubo Negro
Læg gamle ting i den ved bålet i lejren, og prøv dig frem|Mete objetos viejos junto a la hoguera del campamento y prueba
Læg noget i den|Mete algo dentro
Den er kold|Está frío
Terningen er kold|El cubo está frío
Tre søskende|Tres Hermanas
Tre søskende deler én plads på kroppen. Kun én går derfra, og hun er den stærkeste.|Tres hermanas comparten un solo lugar en el cuerpo. Solo una se marcha, y es la más fuerte.
Tre ting til samme plads bliver til én på dit niveau, som regel et trin bedre. Tre gule kan blive til noget legendarisk.|Tres objetos del mismo espacio se convierten en uno de tu nivel, casi siempre un grado mejor. Tres amarillos pueden dar algo legendario.
Fem blå|Cinco Azules
Fem blå, som ingen vil have, ved tilsammen, hvor nogen har gravet.|Cinco azules que nadie quiere saben, entre todos, dónde ha cavado alguien.
Fem magiske ting bliver til et skattekort.|Cinco objetos mágicos se convierten en un mapa del tesoro.
Du har allerede fem skattekort. Grav dem op først.|Ya tienes cinco mapas del tesoro. Desentierra esos primero.
Fem farver|Cinco Colores
Rød, blå, gul, grøn og violet. Når de ligger sammen i mørket, begynder de at tale.|Rojo, azul, amarillo, verde y violeta. Cuando yacen juntos en la oscuridad, empiezan a hablar.
Én af hver af de fem ædelsten bliver til en rune.|Una de cada una de las cinco gemas se convierte en una runa.
En hel kriger|Un Guerrero Entero
Våben, hoved, krop, hænder og fødder, alle gule. Så rejser der sig én med et navn.|Arma, cabeza, cuerpo, manos y pies, todo amarillo. Entonces se alza alguien con nombre.
Et våben, en hjelm, en brynje, handsker og støvler, alle sjældne, bliver til en del af et sæt. Helst et, du er i gang med.|Un arma, un casco, una armadura, guantes y botas, todo raro, se convierten en una pieza de un conjunto. Mejor si es uno que ya empezaste.
Tvillinger|Gemelos
To ens dele af det samme sæt. Den ene går ud for at finde den, der mangler.|Dos piezas iguales del mismo conjunto. Una sale a buscar la que falta.
To ens dele fra et sæt bliver til en af de dele, du mangler.|Dos piezas iguales de un conjunto se convierten en una de las que te faltan.
Et hul mere|Un Hueco Más
To ens runer bider sig ind i det, Brok siger er for småt at bore i.|Dos runas iguales muerden lo que Brok dice que es demasiado pequeño para taladrar.
En ring, et smykke, handsker eller støvler og to ens runer: tingen får et hul til en ædelsten eller en rune. Kun ét hul i hver.|Un anillo, un amuleto, guantes o botas y dos runas iguales: el objeto gana un hueco para una gema o una runa. Solo uno por objeto.
En gammel ven|Un Viejo Amigo
Du er vokset fra den. Giv den en rune og en sten uden revner, så følger den med dig igen.|Se te ha quedado pequeño. Dale una runa y una piedra sin grietas, y volverá a acompañarte.
En grøn eller orange ting, der er mindst tre niveauer bagud, en rune og en klar eller fejlfri ædelsten: tingen kommer op på dit niveau og beholder alt, der er arbejdet på den.|Un objeto verde o naranja con al menos tres niveles de atraso, una runa y una gema clara o impecable: el objeto sube a tu nivel y conserva todo el trabajo hecho en él.
Regnbuen|El Arcoíris
Blå, gul, grøn og orange. Én af hver, og himlen åbner sig.|Azul, amarillo, verde y naranja. Uno de cada, y el cielo se abre.
En magisk, en sjælden, en fra et sæt og en legendarisk ting bliver til en legendarisk ting, du ikke har.|Un objeto mágico, uno raro, uno de conjunto y uno legendario se convierten en uno legendario que no tienes.
Samme navn|El Mismo Nombre
To med det samme navn. Den ene husker, hvem den var i gamle dage.|Dos con el mismo nombre. Uno recuerda quién era en los viejos tiempos.
To legendariske ting med samme navn bliver til én, der er ældgammel og en tredjedel stærkere. Den bedste af de to bliver.|Dos objetos legendarios con el mismo nombre se convierten en uno ancestral, un tercio más fuerte. Queda el mejor de los dos.
De tre ældste|Los Tres Más Viejos
Tre orange med hvert sit navn går ind. Én kommer ud, og den er ældre end dem alle.|Entran tres naranjas, cada uno con su nombre. Sale uno, y es más viejo que todos ellos.
Tre forskellige legendariske ting bliver til en ældgammel, du ikke har.|Tres objetos legendarios distintos se convierten en uno ancestral que no tienes.
Den venter på mere.|Espera más.
Kold. De her hører ikke sammen.|Frío. Estos no van juntos.
Den bliver lun. Der mangler noget.|Se está calentando. Falta algo.
Den brænder. Luk den.|Está ardiendo. Ciérralo.
Den drejer|Está girando
Tingene kommer ikke ud igen.|Los objetos no volverán a salir.
Luk terningen|Cerrar el cubo
Tag ud|Sacar
Vis det nu|Mostrar ya
Læg noget nyt i|Meter algo nuevo
Tag den på|Ponérselo
Stenene, der sad i det gamle, ligger i din pung.|Las piedras de los objetos viejos están en tu bolsita.
Tasken er tom. Ting, du har på, kan ikke lægges i.|La bolsa está vacía. Lo que llevas puesto no se puede meter.
I et build. Den kan ikke lægges i|En una build. No se puede meter
Låst. Den kan ikke lægges i|Bloqueado. No se puede meter
Tryk på en ting for at lægge den i.|Toca un objeto para meterlo.
Du mangler noget|Te falta algo
Læg i|Meter
Kom igen, når du er på niveau {0}|Vuelve cuando seas de nivel {0}
Den rører på sig, men den venter, til du er på niveau {0}.|Se mueve, pero espera a que seas de nivel {0}.
Siden er stadig glat. Kom igen på niveau {0}.|Este lado sigue liso. Vuelve en el nivel {0}.
{0} er bedre end det, du har på.|{0} es mejor que lo que llevas puesto.
{0} er bedre end det, din svend har på.|{0} es mejor que lo que lleva tu compañero.
Ny opskrift, {0} af {1}|Receta nueva, {0} de {1}
Gåder {0} af {1}|Acertijos {0} de {1}
Der er et kryds på {0}. Stil dig på krydset for at grave.|Hay una cruz en {0}. Ponte sobre la cruz para cavar.
Fiskested|Lugar de Pesca
Fisk her|Pescar aquí
Træk op!|¡Recoge!
Skalle|Rutilo
Aborre|Perca
Gedde|Lucio
Suder|Tenca
Ål|Anguila
Malle|Siluro
Sild|Arenque
Torsk|Bacalao
Havkat|Pez lobo
Sandkarpe|Carpa de arena
Solaborre|Perca sol
Oasemalle|Siluro de oasis
Løje|Alburno
Ørred|Trucha
Laks|Salmón
Karusse|Carpín
Mudderål|Anguila de fango
Kæmpemalle|Siluro gigante
Sælg {0} fisk for {1} guld|Vender {0} peces por {1} de oro
{0} fisk til Ylva for {1} guld|{0} peces para Ylva por {1} de oro
Alt|Todo
Vis i tasken|Ver en la bolsa
Rør skærmen|Toca la pantalla
Der er ikke kommet noget nyt, siden du sidst så i tasken.|No ha entrado nada nuevo desde que miraste la bolsa por última vez.
Du har ikke noget af den slags i tasken.|No tienes nada de ese tipo en la bolsa.
Dine fisk|Tus peces
Andre fisk|Otros peces
Ylva i lejren køber dem alle for {0} guld. De fylder ikke i tasken.|Ylva los compra todos en el campamento por {0} de oro. No ocupan sitio en la bolsa.
Vagn|Vagn
Aslaug|Aslaug
Mette|Mette
Frida|Frida
Rolf|Rolf
Sølva|Solva
Villum|Villum
Kresten|Kresten
Abelone|Abelone
Husker dig|Te recuerda
Fylder dit bælte|Llena tu cinturón
Manden i snaren|El Hombre en el Lazo
Grin bare. Jeg satte selv den snare, og jeg glemte hvor. Den holder. Det gør mine altid.|Ríete, ríete. Ese lazo lo puse yo y olvidé dónde. Aguanta. Los míos siempre aguantan.
Skær ham fri|Cortar la cuerda
Han kender alle fugle|Conoce a todos los pájaros
Tak. Fuglene her fortæller mig alt. Nu fortæller de også dig det.|Gracias. Los pájaros de aquí me lo cuentan todo. Ahora también te lo contarán a ti.
Du skar snaresætteren fri.|Liberaste al trampero.
Vagns fugle leder for dig i Sangskoven: Alle kister står på kortet fra starten.|Los pájaros de Vagn buscan para ti en el Bosque Cantor: todos los cofres están en el mapa desde el principio.
Tag hans fangst|Llevarte su captura
Guld og et godt skind|Oro y una buena piel
Så gå. Men se dig godt for. Jeg har sat flere, end jeg kan huske.|Pues vete. Pero mira dónde pisas. He puesto más de los que recuerdo.
Du tog fangsten og lod ham hænge.|Te llevaste la captura y lo dejaste colgado.
Vagn kom selv ned. Han ventede ved vejen i Sangskoven med sine venner.|Vagn bajó solo. Esperó con sus amigos junto al camino del Bosque Cantor.
Vagns fugle har set efter|Los pájaros de Vagn han buscado
Alle kister står på kortet|Todos los cofres están en el mapa
Vagn, der kom ned igen|Vagn, el que volvió a bajar
Hører du dem? De siger, hvor kisterne er. De siger også, at du går for tungt.|¿Los oyes? Dicen dónde están los cofres. También dicen que pisas muy fuerte.
Der var du! Det tog mig to dage at komme ned. Jeg brugte dem på at tænke på dig.|¡Ahí estás! Tardé dos días en bajar. Los pasé pensando en ti.
Du gik lige i den. Nej, vent. Det var mig igen.|Caíste de lleno. No, espera. Ese fui yo otra vez.
Stenen uden navn|La Piedra sin Nombre
Kan du se mig? Der står intet navn på min sten. Jeg hed Aslaug. Jeg tror nok, at jeg hed Aslaug.|¿Puedes verme? En mi piedra no hay nombre. Me llamaba Aslaug. Creo que me llamaba Aslaug.
Rids hendes navn|Grabar su nombre
Så er hun husket|Así será recordada
Aslaug. Der står det. Så glemmer jeg heller ikke dig.|Aslaug. Ahí está. Entonces yo tampoco te olvidaré.
Du ridsede Aslaugs navn i stenen.|Grabaste el nombre de Aslaug en la piedra.
Aslaug går med dig i Den døde skov. Når du er ved at falde, løfter hun dig op, én gang for hvert besøg.|Aslaug camina contigo por el Bosque Muerto. Cuando estás a punto de caer te levanta, una vez por visita.
Tag ringen|Llevarte el anillo
Den ligger på stenen|Está sobre la piedra
Den ring var det eneste, jeg kunne huske.|Ese anillo era lo único que podía recordar.
Du tog ringen fra stenen uden navn.|Te llevaste el anillo de la piedra sin nombre.
Aslaug ledte efter sin ring. Hun fandt dig.|Aslaug buscaba su anillo. Te encontró a ti.
Aslaug løfter dig op|Aslaug te levanta
Aslaug, som ingen husker|Aslaug, a quien nadie recuerda
Jeg går ved siden af dig herinde. Du kan ikke høre mig, men det gør skoven.|Aquí dentro camino a tu lado. Tú no me oyes, pero el bosque sí.
Ikke endnu. Der er ikke plads til dit navn her.|Todavía no. Aquí no hay sitio para tu nombre.
Du har noget på fingeren. Det er mit. Det er alt det, der er mig.|Tienes algo en el dedo. Es mío. Es todo lo que soy.
Nu kan jeg ikke engang huske, hvorfor jeg var vred.|Ahora ni siquiera recuerdo por qué estaba enfadada.
Mette og kisten|Mette y el Cofre
Stå ikke bare der! Mosen har mit ene ben, og min kiste har det andet. Du når kun at trække én af os op!|¡No te quedes ahí! El pantano me tiene una pierna y mi cofre la otra. ¡Solo te da tiempo a sacar a uno de los dos!
Træk Mette op|Sacar a Mette
Kisten synker|El cofre se hunde
Der røg ti års varer. Men jeg har benet endnu. Kom forbi, så giver jeg en flaske.|Ahí se van diez años de mercancía. Pero aún tengo la pierna. Pásate y te regalo un frasco.
Du trak Mette op og lod kisten synke.|Sacaste a Mette y dejaste que se hundiera el cofre.
Mette har en bod ved vejen i Tågemosen. Hun fylder dit bælte, når du har kæmpet for det.|Mette tiene un puesto junto al camino del Pantano de Niebla. Llena tu cinturón cuando te lo has ganado peleando.
Træk kisten op|Sacar el cofre
Den er tung af guld|Pesa de tanto oro
Kisten? Du tager kisten?|¿El cofre? ¿Te llevas el cofre?
Du trak kisten op og lod mosen beholde Mette.|Sacaste el cofre y dejaste a Mette en el pantano.
Mosen gav Mette tilbage. Hun ventede på dig ved vejen i Tågemosen.|El pantano devolvió a Mette. Te esperó junto al camino del Pantano de Niebla.
Mette fra mosen|Mette del pantano
Her. Drik den ikke på én gang. Jo, gør bare det. Det er derfor, de er små.|Toma. No te lo bebas de golpe. Bueno, hazlo. Por eso son pequeños.
Dit bælte er jo fuldt. Kom igen, når du har slået på noget.|Pero si tienes el cinturón lleno. Vuelve cuando le hayas pegado a algo.
Jeg har fået en ny kiste. Den er af træ, der flyder. Man lærer jo.|Tengo un cofre nuevo. Es de madera que flota. Una aprende.
Kisten flød. Det gjorde jeg ikke.|El cofre flotó. Yo no.
Behold den. Bunden var alligevel fuld af vand.|Quédatelo. De todos modos, el fondo estaba lleno de agua.
Sangskoven synger igen. Den er lidt ude af øvelse.|El Bosque Cantor vuelve a cantar. Le falta un poco de práctica.
Der står røg op mellem de døde træer. Det er ikke ild. Det er nogen, der laver mad.|Sube humo entre los árboles muertos. No es un incendio. Es alguien cocinando.
Der hænger lygter i mosen i aften. Denne gang er det nogen, der vil have dig til at finde hjem.|Hay faroles en el pantano esta noche. Esta vez alguien quiere que encuentres el camino a casa.
Hør! Nattergalen har fundet sin tone igen. Jeg vidste ikke, at jeg savnede den.|¡Escucha! El ruiseñor ha recuperado su nota. No sabía que la echaba de menos.
Jeg går bare en tur. Tænk, at man kan sige det her.|Solo estoy dando un paseo. Quién diría que aquí se puede decir eso.
Jeg har sat dør i huset. Ikke for at lukke nogen ude. Bare for at kunne åbne den.|Le he puesto puerta a la casa. No para dejar a nadie fuera. Solo para poder abrirla.
Rødderne rykker sig ikke mere, når jeg træder på dem.|Las raíces ya no se mueven cuando las piso.
Kongen i højen er holdt op med at tælle os. Så begyndte vi at blive flere.|El rey del túmulo ha dejado de contarnos. Y empezamos a ser más.
Jeg har plantet et træ. Et levende. Sig det ikke til de andre træer.|He plantado un árbol. Uno vivo. No se lo digas a los otros árboles.
Jeg sov med vinduet åbent i nat. I Den døde skov! Min kone tror ikke på det.|Anoche dormí con la ventana abierta. ¡En el Bosque Muerto! Mi mujer no se lo cree.
Der er en sti her igen. Den kommer af, at nogen går på den.|Aquí vuelve a haber un sendero. Eso pasa cuando la gente camina por él.
Kroen er lukket for altid. Så nu drikker vi hjemme, og det er meget bedre.|La posada cerró para siempre. Ahora bebemos en casa, y es mucho mejor.
Hvis en lygte vinker til dig, så er det bare mig.|Si un farol te saluda, soy solo yo.
Tågen letter om morgenen nu. Jeg har opdaget, at jeg har en nabo.|Ahora la niebla se levanta por las mañanas. He descubierto que tengo un vecino.
Pas på det tredje bræt. Alt andet kan du stole på.|Cuidado con la tercera tabla. En lo demás puedes confiar.
Rodkongen er væk, og fuglene er kommet hjem. De spurgte efter dig. På deres måde.|El Rey de las Raíces ya no está, y los pájaros han vuelto a casa. Preguntaron por ti. A su manera.
Bierne summer dit navn nu. Det lyder som alt det andet, de summer. Men jeg kan høre det.|Las abejas zumban tu nombre ahora. Suena como todo lo demás que zumban. Pero yo lo oigo.
Vagn siger, at du skar ham ned. Han siger det til alle. Også til træerne.|Vagn dice que lo soltaste. Se lo cuenta a todos. Hasta a los árboles.
Nogen lod Vagn hænge i sin egen snare. Jeg spørger ikke, hvem det var.|Alguien dejó a Vagn colgado en su propio lazo. No pregunto quién fue.
Kong Hald er faldet? Så har jeg stået vagt mod ingenting siden i tirsdags.|¿El rey Hald ha caído? Entonces llevo montando guardia contra nada desde el martes.
Træerne hvisker mindre, efter at kongen faldt. Nu kan jeg høre, hvad de siger. Det er mest om vejret.|Los árboles susurran menos desde que cayó el rey. Ahora oigo lo que dicen. Casi todo es sobre el tiempo.
Der står et navn på stenen ved vejen nu. Aslaug. Hun passede børn i min gade. Jeg havde glemt det.|Ahora hay un nombre en la piedra del camino. Aslaug. Cuidaba a los niños de mi calle. Lo había olvidado.
Der græder nogen ved stenen om natten. Hun siger, at hun mangler en ring.|Alguien llora junto a la piedra por las noches. Dice que le falta un anillo.
Krofatter er død, og jeg skyldte ham for tolv krus. Jeg giver dig ét af dem.|El posadero ha muerto y yo le debía doce jarras. Te invito a una de ellas.
Siden kroen lukkede, bliver mine lygter hængende. Der er ingen, der flytter dem længere.|Desde que cerró la posada, mis faroles se quedan donde los cuelgo. Ya nadie los mueve.
Mette solgte mig en flaske i dag. Hun sagde, at du trak hende op. Og at du er stærk, men langsom.|Mette me vendió un frasco hoy. Dijo que la sacaste. Y que tienes fuerza, pero vas lento.
Mettes hat flød forbi i går. Kun hatten. Har du set hende?|Ayer pasó flotando el sombrero de Mette. Solo el sombrero. ¿La has visto?
Let for dig nu. Her er der kun lidt guld og få sjældne ting.|Ya es fácil para ti. Aquí solo hay un poco de oro y pocos objetos raros.
To veje venter|Dos caminos esperan
Ny evne på niveau {0}|Habilidad nueva en el nivel {0}
Ny ultimativ på niveau {0}|Nueva definitiva en el nivel {0}
Evne på niveau {0}|Habilidad en el nivel {0}
Ultimativ på niveau {0}|Definitiva en el nivel {0}
Se {0}|Ver {0}
Det nye kommer af sig selv.|Lo nuevo llega solo.
Vælg én. Du beholder alle dine evner, og det nye kommer af sig selv.|Elige uno. Conservas todas tus habilidades, y lo nuevo llega solo.
Dine tre knapper|Tus tres botones
Træk en evne over på en af de tre knapper|Arrastra una habilidad a uno de los tres botones
Træk den over på en af de tre knapper.|Arrástrala a uno de los tres botones.
Den har sin egen knap|Tiene su propio botón
Lær evnen først|Aprende primero la habilidad
Den virker altid og skal ikke ligge på en knap|Siempre está activa y no necesita botón
Den slap væk|Se escapó
Rudskalle|Gardí
Karpe|Carpa
Stør|Esturión
En kæmpe falk af ånd flyver over dig i otte sekunder. Den slår ned dér, hvor der er flest fjender.|Un halcón espectral gigante vuela sobre ti durante ocho segundos. Se lanza donde hay más enemigos.
Solridder|Caballero del Sol
Hellig ild, der heler|Fuego sagrado que cura
Kald solen ned over fjenderne. Lyset brænder dem og heler dig.|Haz caer el sol sobre los enemigos. La luz los quema y te cura.
Hvert tredje slag sender en stråle af lys gennem fjenderne foran dig. Rammer den, heler den dig lidt.|Cada tercer golpe lanza un rayo de luz a través de los enemigos que tienes delante. Si acierta, te cura un poco.
Solfald|Caída del Sol
En sol tænder sig over fjenderne og brænder dem. Så falder den, og du heles for hver, den rammer.|Un sol se enciende sobre los enemigos y los quema. Luego cae, y te curas por cada uno que alcanza.
Lysets vinger|Alas de Luz
Du får vinger af lys i otte sekunder. De heler dig hele tiden, og lyset slår ned i fjenderne omkring dig.|Tienes alas de luz durante ocho segundos. Te curan todo el tiempo, y la luz golpea a los enemigos a tu alrededor.
Jernfæstning|Fortaleza de Hierro
Skjold og pigge, stå fast|Escudo y púas, mantente firme
Stil dig midt i flokken. Den, der slår på dig, får slaget igen.|Ponte en medio del grupo. Quien te golpea recibe el golpe de vuelta.
Du tager 12 % mindre skade. Når du bliver ramt, springer der splinter af jern ud i alle omkring dig.|Recibes un 12 % menos de daño. Cuando te golpean, saltan esquirlas de hierro contra todos a tu alrededor.
Piggeskjold|Escudo de Púas
I fire sekunder tager du halvt så meget skade, og piggene slår ud i alle omkring dig. Til sidst springer de af.|Durante cuatro segundos recibes la mitad de daño, y las púas golpean a todos a tu alrededor. Al final, salen disparadas.
Den levende borg|El Castillo Viviente
Du bliver til en borg af stål i otte sekunder. Næsten intet gør skade på dig, og jorden ryster for hvert skridt.|Te conviertes en un castillo de acero durante ocho segundos. Casi nada te hace daño, y el suelo tiembla a cada paso.
Bladdanser|Danzante de Hojas
Klinger, helt tæt på|Hojas, muy de cerca
Bliv i bevægelse midt i flokken. Jo længere du danser, jo hurtigere slår du.|No dejes de moverte en medio del grupo. Cuanto más bailas, más rápido golpeas.
Dansetrin|Paso de Baile
Stålhud|Piel de Acero
Blodtrang|Sed de Sangre
Hvert tungt slag og hvert drab er et trin. Et trin giver 5 % hurtigere slag og 2 % mere fart, op til seks trin.|Cada golpe pesado y cada baja es un paso. Un paso da un 5 % más de velocidad de ataque y un 2 % más de velocidad, hasta seis pasos.
Angrebsfart, seks trin|Velocidad de ataque, seis pasos
Klingekrans|Corona de Hojas
Seks krumme klinger kredser om dig i fem sekunder. Så flyver de ud til alle sider.|Seis hojas curvas giran a tu alrededor durante cinco segundos. Luego salen volando en todas direcciones.
Den røde dans|La Danza Roja
Du snurrer med klingerne ude i otte sekunder. Du løber hurtigere og tager halvt så meget skade.|Giras con las hojas extendidas durante ocho segundos. Corres más rápido y recibes la mitad de daño.
Genganger|Aparecido
Skygger, der kæmper for dig|Sombras que luchan por ti
Kald skyggerne op af jorden, og lad dem slå, mens du holder dig væk.|Llama a las sombras del suelo y deja que golpeen mientras tú te mantienes lejos.
Skyggefølge|Séquito de Sombras
Fælder du en fjende, rejser der sig en skygge, som kæmper for dig i syv sekunder. Du kan have tre. Alle, der hjælper dig, slår 20 % hårdere.|Si abates a un enemigo, se alza una sombra que lucha por ti durante siete segundos. Puedes tener tres. Todos tus ayudantes golpean un 20 % más fuerte.
Skyggehånd|Mano de Sombra
En hånd griber op af jorden og holder fjenderne fast. Den trækker en mørk tvilling med op, som bliver og kæmper.|Una mano sale del suelo y retiene a los enemigos. Trae consigo un gemelo oscuro que se queda y lucha.
Skyggehæren|El Ejército de Sombras
Syv skygger rejser sig og kæmper for dig i otte sekunder, mens du selv tager mindre skade. Til sidst springer de.|Siete sombras se alzan y luchan por ti durante ocho segundos mientras recibes menos daño. Al final, estallan.
Knoglekonge|Rey de Huesos
En hær af døde|Un ejército de muertos
Lad de døde kæmpe for dig. Jo flere fjender der falder, jo flere bliver I.|Deja que los muertos luchen por ti. Cuantos más enemigos caigan, más serán ustedes.
Kongens bud|La Orden del Rey
Hver tredje fjende, der falder, rejser sig igen og kæmper for dig. Du kan have tre af dem. Alle dine døde slår 25 % hårdere.|Uno de cada tres enemigos que caen se levanta y lucha por ti. Puedes tener tres. Todos tus muertos golpean un 25 % más fuerte.
Knoglenæve|Puño de Hueso
En kæmpe næve af knogler bryder op af jorden og slår alle omkuld. To skeletter kravler op af hullet efter den.|Un enorme puño de huesos brota del suelo y derriba a todos. Tras él salen dos esqueletos del agujero.
Den døde konge|El Rey Muerto
Kongen rejser sig og kæmper for dig i ni sekunder. Han tager en del af slagene for dig, og jorden ryster, når han slår.|El rey se alza y lucha por ti durante nueve segundos. Recibe parte de los golpes por ti, y el suelo tiembla cuando golpea.
Blodfyrste|Príncipe de Sangre
Blod for liv, tæt på|Sangre por vida, de cerca
Brug dit eget blod som våben, og drik det igen fra fjenderne.|Usa tu propia sangre como arma y bébela de vuelta de los enemigos.
Jo mindre liv du har, jo hårdere slår du, fra 6 til 30 %. Hvert drab giver dig 3 % af dit liv.|Cuanta menos vida tienes, más fuerte golpeas, del 6 al 30 %. Cada baja te da un 3 % de tu vida.
Skade med lidt liv|Daño con poca vida
Blodpigge|Púas de Sangre
Tre pigge af dit eget blod skyder op af jorden foran dig. Det koster lidt liv, men du heles for hver, de rammer.|Tres púas de tu propia sangre brotan del suelo delante de ti. Cuesta algo de vida, pero te curas por cada enemigo que alcanzan.
Blodbølgen|La Ola de Sangre
Bølger af blod ruller ud fra dig i otte sekunder. Du drikker af alle, de rammer.|Olas de sangre salen de ti durante ocho segundos. Bebes de todos los que alcanzan.
Skarpskytte|Tiradora de Élite
Ét hårdt skud, langt fra|Un disparo fuerte, de lejos
Hold afstand. Stil fjenderne på række, og skyd gennem dem alle.|Mantén la distancia. Pon a los enemigos en fila y dispara a través de todos.
Langt sigte|Puntería Lejana
Jo længere væk fjenden er, jo hårdere rammer du. Helt op til 25 % mere skade.|Cuanto más lejos está el enemigo, más fuerte le das. Hasta un 25 % más de daño.
Skade på lang afstand|Daño a larga distancia
Mesterskud|Tiro Maestro
Du trækker vejret og skyder én pil, der går gennem alt på sin vej. Fælder den nogen, er den klar igen på den halve tid.|Tomas aire y disparas una flecha que atraviesa todo a su paso. Si abate a alguien, vuelve a estar lista en la mitad de tiempo.
Himmelpilen|La Flecha del Cielo
En kæmpe pil af lys flyver gennem alle fjender. Den vender selv om og kommer igen seks gange.|Una enorme flecha de luz atraviesa a todos los enemigos. Da la vuelta sola y regresa seis veces.
Flokfører|Guía de la Bandada
Flere falke, der jager for dig|Más halcones que cazan para ti
Peg fjenderne ud, og bliv i bevægelse, mens falkene slår ned.|Señala a los enemigos y no dejes de moverte mientras los halcones se lanzan.
Flokken|La Bandada
En åndefalk følger dig altid og jager selv. Alle dine falke slår 15 % hårdere.|Un halcón espectral te sigue siempre y caza solo. Todos tus halcones golpean un 15 % más fuerte.
Tre dyk|Tres Picados
Tre falke dykker ned på det samme sted, den ene efter den anden. De, der bliver ramt, tager mere skade bagefter.|Tres halcones se lanzan sobre el mismo punto, uno tras otro. Los alcanzados reciben más daño después.
Den store falk|El Gran Halcón
Der er lys i hvert eneste vindue, og nogen har sat en ekstra stol frem.|Hay luz en todas y cada una de las ventanas, y alguien ha puesto una silla de más.
De har hængt mørke faner op. Ingen siger, at det er for din skyld.|Han colgado estandartes oscuros. Nadie dice que sea por ti.
Der er lys i nogle af vinduerne. I de andre er gardinet trukket for.|Hay luz en algunas ventanas. En las otras, la cortina está echada.
Lige kommet til|Recién llegado
Vagt|Guardia
Vi hørte, at man kan sove her. Så vi gik hele natten.|Oímos que aquí se puede dormir. Así que caminamos toda la noche.
Jeg har fået et vindue. Et helt vindue.|Me han dado una ventana. Una ventana entera.
Kan du danse? Nej, heller ikke jeg. Kom.|¿Sabes bailar? No, yo tampoco. Ven.
Jeg synger med på det hele. Jeg kan bare ikke ordene.|Canto todas las canciones. Solo que no me sé la letra.
Min søn vil vise dig sit træsværd. Sig, at det er godt.|Mi hijo quiere enseñarte su espada de madera. Dile que es buena.
Jeg solgte alt og gik herhen. Jeg fortryder ikke.|Lo vendí todo y vine andando. No me arrepiento.
Ingen ballade på min vagt. Heller ikke din. Undskyld.|Nada de líos en mi guardia. Tampoco tuyos. Perdona.
Alt er roligt. Det bliver det, når du går forbi.|Todo en calma. Siempre pasa cuando tú andas cerca.
Jeg står her, så de andre kan sove. De bad om det, da du kom hjem.|Estoy aquí para que los demás puedan dormir. Lo pidieron cuando volviste a casa.
Vi hilser på dig. Det er en ordre.|Te saludamos. Es una orden.
Fanerne er mørke nu. Det var folks eget valg.|Los estandartes son oscuros ahora. Fue decisión de la gente.
Jeg ved, hvad du gjorde. Derfor står jeg ret.|Sé lo que hiciste. Por eso estoy firme.
Morvar fik lov at sove. Det er mere, end han gav os. Det var pænt af dig.|A Morvar lo dejaste dormir. Es más de lo que él nos dio. Fue un gesto amable.
Du bærer noget af Morvar nu. Vi mærkede det, før du nåede porten.|Ahora llevas algo de Morvar. Lo sentimos antes de que llegaras a la puerta.
Brok fortalte mig om sin bror. Det var dig, der sagde det til ham. Det skulle siges.|Brok me habló de su hermano. Fuiste tú quien se lo dijo. Había que decirlo.
Brok synger i smedjen. Han synger ikke godt. Men det er din skyld, og jeg takker.|Brok canta en la herrería. No canta bien. Pero es gracias a ti, y te lo agradezco.
Brok spurgte, og du svarede ikke. Jeg så det på ham. Jeg så det også på dig.|Brok preguntó y no respondiste. Se lo vi en la cara. A ti también.
Der er noget, du ikke har sagt til Brok. Kul ryger, når det bliver gemt for længe.|Hay algo que no le has dicho a Brok. El carbón echa humo si se esconde demasiado tiempo.
Du ringede, og Stemmen sover. Jeg holder øje med rebet, når du er ude.|Tocaste la campana, y la Voz duerme. Yo vigilo la cuerda cuando no estás.
Da du ringede med klokken, holdt børnene op med at græde om natten. Jeg lytter stadig efter dem.|Cuando tocaste la campana, los niños dejaron de llorar por la noche. Aún estoy pendiente de ellos.
Du knuste knebelen. Der er ingen, der svarer mig mere. Jeg vænner mig til det.|Rompiste el badajo. Ya nadie me responde. Me voy acostumbrando.
Klokken kommer aldrig til at ringe igen. Så må vi selv holde styr på tiden.|La campana no volverá a sonar. Así que tendremos que llevar la hora nosotros.
Du gav havet en hel krone tilbage. Af guld. Jeg sov dårligt den nat.|Le devolviste al mar una corona entera. De oro. Esa noche dormí mal.
Kronen ligger på bunden, hvor den hører til. Mine folk sover. Tak.|La corona está en el fondo, donde debe estar. Mi gente duerme. Gracias.
Den krone, du beholdt. Nej, jeg vil ikke købe den. Ikke for noget.|Esa corona que te quedaste. No, no quiero comprarla. Por nada del mundo.
Havet gør, som du siger. Sig noget pænt til det en gang imellem.|El mar hace lo que tú dices. Dile algo bonito de vez en cuando.
Er det rigtigt, at du fortalte den en historie? Var jeg med?|¿Es verdad que le contaste una historia? ¿Salía yo?
Du satte dig og fortalte mørket en historie. Det havde ingen af os turdet.|Te sentaste y le contaste una historia a la oscuridad. Ninguno de nosotros se habría atrevido.
De siger, at du bare tav, til den gik. Jeg kunne ikke have holdt min mund.|Dicen que callaste hasta que se fue. Yo no habría podido cerrar la boca.
Du sagde ingenting, og den lukkede øjet. Sådan gør man også med ulve.|No dijiste nada, y cerró el ojo. Así se hace también con los lobos.
Jeg kan høre folk le igen. Det begyndte med dig.|Vuelvo a oír reír a la gente. Empezó contigo.
Kom ind i varmen. Smedjen er altid åben for dig.|Entra, que hace calor. La herrería siempre está abierta para ti.
Jeg har hængt buen op. Kun for i aften.|He colgado el arco. Solo por esta noche.
Folk er glade. Glade folk køber mere. Bliv endelig ved.|La gente está contenta. La gente contenta compra más. Sigue así, por favor.
Der er altid en skål til dig. Den største.|Siempre hay un tazón para ti. El más grande.
Børnene leger, at de er dig. De slås om det.|Los niños juegan a ser tú. Se pelean por ello.
De bliver stille, når du kommer. Jeg kan høre det bedre end dem.|Se callan cuando llegas. Lo oigo mejor que ellos.
Du gjorde det, der skulle gøres. Jeg spørger ikke om mere.|Hiciste lo que había que hacer. No pregunto más.
Folk sover trygt, fordi du er her. De låser også døren. Af samme grund.|La gente duerme tranquila porque estás aquí. También cierran la puerta con llave. Por la misma razón.
Prisen er den samme for dig. Selvfølgelig er den det.|El precio es el mismo para ti. Claro que lo es.
Sæt dig endelig. De andre var alligevel ved at gå.|Siéntate, por favor. Los demás ya se iban de todos modos.
Børnene leger ikke ved porten, når du er hjemme. Det går over.|Los niños no juegan junto a la puerta cuando estás en casa. Ya se les pasará.
Nogle af dem takker dig. Andre tier. Begge dele er ærligt.|Algunos te dan las gracias. Otros callan. Ambas cosas son sinceras.
Du har gjort godt, og du har gjort ondt. Det har jeg også.|Has hecho el bien, y has hecho el mal. Yo también.
De taler om dig ved bålet. De bliver ikke enige.|Hablan de ti junto al fuego. No se ponen de acuerdo.
Halvdelen vil give dig hånden. Den anden halvdel holder på pungen.|La mitad quiere darte la mano. La otra mitad se agarra el monedero.
Der er en plads til dig. Sid, hvor du vil. De vænner sig til det.|Hay un sitio para ti. Siéntate donde quieras. Ya se acostumbrarán.
Nogle af børnene vinker til dig. De andre kigger først på deres mor.|Algunos niños te saludan. Los demás miran primero a su madre.
Tilbage til evnerne|Volver a las habilidades
Hvad er det?|¿Qué es?
Hvad er runer?|¿Qué son las runas?
Hvad er ædelsten?|¿Qué son las gemas?
Her får du det|Dónde se consigue
Det bruger du det til|Para qué sirve
Det gør dig stærkere, mest hos smeden Brok.|Te hace más fuerte, sobre todo en la herrería de Brok.
Fjender, kister og krukker|Enemigos, cofres y vasijas
Udstyr, du sælger hos Ylva|Equipo que vendes a Ylva
Vaks, når han sælger for dig|Rusty, cuando vende por ti
Kåres dusører|Las recompensas de Kåre
Forstærk dit udstyr hos Brok|Refuerza tu equipo con Brok
Køb udstyr og eliksirer hos Ylva|Compra equipo y pociones a Ylva
Byg lejren større hos Grethe|Amplía el campamento con Grethe
Hug støtter hos Odd|Encarga estatuas a Odd
Støv af gammelt udstyr. Det betaler for det arbejde, guld ikke kan klare alene.|Polvo de equipo viejo. Paga el trabajo para el que no basta el oro.
Udstyr, du sælger hos Ylva. Sjældne ting giver mest|Equipo que vendes a Ylva. Lo raro da más
Nye sider i monsterbogen|Páginas nuevas del bestiario
Prøvesten og revner|Piedras de prueba y grietas
Brok smeder nyt udstyr til dig|Brok te forja equipo nuevo
Brok sætter en legendarisk kraft i andet udstyr|Brok pone un poder legendario en otro equipo
Brok forstærker udstyr længere end +9|Brok refuerza el equipo más allá de +9
Grethes bygninger fra trin 2|Los edificios de Grethe desde la fase 2
Odds støtter, der virker for altid|Las estatuas de Odd, que duran para siempre
Større boder til dem, du har reddet|Puestos más grandes para los que rescataste
Sæt den i et tomt hul i dit udstyr, så bliver det bedre.|Ponla en un hueco vacío de tu equipo para mejorarlo.
Bosser, anførere og kister|Jefes, cabecillas y cofres
Gåder og skjulte rum|Acertijos y salas ocultas
Skade, når den sidder i dit våben|Daño, cuando está en tu arma
Forsvar og liv, når den sidder i andet udstyr|Armadura y vida, cuando está en otro equipo
Tre ens bliver til én bedre, i tasken eller hos Brok|Tres iguales se convierten en una mejor, en la bolsa o con Brok
Sættes i huller som ædelsten. To bestemte runer i samme ting bliver til et runeord med sin egen kraft.|Se ponen en huecos como las gemas. Dos runas concretas en el mismo objeto forman una palabra rúnica con su propio poder.
Bosser, anførere og revner|Jefes, cabecillas y grietas
Kåres dusører, en gang imellem|Las recompensas de Kåre, de vez en cuando
Se runeordene hos Brok under Runer|Mira las palabras rúnicas con Brok en Runas
Tre ens bliver til én sjældnere hos Brok|Tres iguales se convierten en una más rara con Brok
Det finder du ud af lidt længere fremme. Gem det bare|Lo descubrirás un poco más adelante. Guárdalo y ya
Jernstøv|Polvo de hierro
Flere pladser i din egen kiste|Más espacio en tu propio cofre
Statuen står lige ved siden af dig|La estatua está justo a tu lado
Tryk på den, og gå så ud ad porten|Tócala y luego sal por la puerta
Klods|Pedrusco
Zahra|Zahra
Arne|Arne
Tora|Tora
Jens|Jens
Idris|Idris
Leila|Leila
Turid|Turid
Viggo|Viggo
Ørkenrøver|Bandido del desierto
Den, der gik i stå|El que se detuvo
En smeltegolem står midt i et skridt. Den gik i stå på vej et sted hen. Inde i brystet er der en enkelt glød tilbage.|Un gólem fundido está parado a medio paso. Se detuvo de camino a alguna parte. En su pecho queda una sola brasa.
Pust til gløden|Soplar la brasa
Koster halvdelen af dit liv lige nu|Cuesta la mitad de tu vida actual
Gløden vokser. Den tager det skridt, den begyndte på for hundrede år siden. Så går den efter dig.|La brasa crece. Da el paso que empezó hace cien años. Luego te sigue.
Du pustede til gløden i den golem, der var gået i stå.|Soplaste la brasa del gólem que se había detenido.
Klods går med dig i Slaggemarken, hver gang du kommer. Han er ikke hurtig. Han er bare med.|Pedrusco camina contigo por los Campos de Escoria cada vez que vienes. No es rápido. Solo te acompaña.
Tag kernen|Llevarte el núcleo
Kernen er lun i hånden. Længere henne ad vejen er der noget tungt, der vender sig om.|El núcleo está tibio en tu mano. Más adelante, algo pesado se da la vuelta.
Du tog kernen ud af den golem, der var gået i stå.|Le quitaste el núcleo al gólem que se había detenido.
Den havde en bror. Han gik ikke i stå.|Tenía un hermano. Ese no se detuvo.
Klods går med dig|Pedrusco va contigo
Klods' bror, der vågnede|El hermano de Pedrusco, que despertó
Klods' bror|El hermano de Pedrusco
Klods har stået og ventet på dig. Der er en lille kreds af varme rundt om fødderne.|Pedrusco te ha estado esperando. Hay un pequeño círculo de calor alrededor de sus pies.
Den ser på din taske. Den kan høre, hvad der ligger i den.|Mira tu bolsa. Puede oír lo que hay dentro.
Den falder på knæ først. Så bliver den til sten igen, med hånden rakt frem.|Primero cae de rodillas. Luego vuelve a ser piedra, con la mano extendida.
Røvernes dronning|Reina de los bandidos
Stop. Du vinder. Mine folk får intet at spise, hvis jeg dør her. Så sig, hvad det skal koste.|Alto. Tú ganas. Mi gente no comerá si muero aquí. Así que di cuánto me va a costar.
Tag hendes løfte|Aceptar su promesa
Røverne lader dig gå fri|Los bandidos te dejan pasar
Så hør mit løfte. Min lejr er din. Mit vand er dit. Det lover jeg kun én gang.|Entonces oye mi promesa. Mi campamento es tuyo. Mi agua es tuya. Solo lo prometo una vez.
Du lod Zahra gå og tog hendes løfte.|Dejaste ir a Zahra y aceptaste su promesa.
Røverne på Det store sand er dine venner. I deres lejr er der ingen, der slår, og kisten er din.|Los bandidos del Gran Arenal son tus amigos. En su campamento nadie te ataca, y el cofre es tuyo.
Tag hendes skat|Llevarte su tesoro
Guld og en sjælden ting|Oro y un objeto raro
Tag den. Men du har lige taget brødet fra fyrre mennesker.|Llévatelo. Pero acabas de quitarle el pan a cuarenta personas.
Du tog røvernes skat.|Te llevaste el tesoro de los bandidos.
Zahra kom efter skatten. Hun havde alle dem med, der var sultne.|Zahra vino por el tesoro. Trajo a todos los que tenían hambre.
Zahra, røvernes dronning|Zahra, reina de los bandidos
Røvernes lejr er din|El campamento de los bandidos es tuyo
Der er ingen, der slår derinde|Ahí nadie te ataca
Der er du. Tag af kisten. Vi har allerede talt den, så lad som om du ikke ved det.|Ahí estás. Toma del cofre. Ya lo hemos contado, así que haz como si no lo supieras.
Sov her, hvis du vil. Mine folk stjæler kun fra dem, de ikke kender.|Duerme aquí si quieres. Mi gente solo roba a quien no conoce.
Han nikker til dig. Det er mere, end karavanerne nogensinde har fået.|Te saluda con la cabeza. Es más de lo que recibieron nunca las caravanas.
Skatten var ikke min. Den var deres. Se dem i øjnene denne gang.|El tesoro no era mío. Era suyo. Míralos a los ojos esta vez.
Så giv dem i det mindste vand. Jeg beder dig.|Entonces dales al menos agua. Te lo ruego.
Hils|Saludar
Det sidste bål|El Último Fuego
Sæt dig, hvis du vil. Der er til en halv time endnu. Jeg har lyst til at se det gå ud sammen med nogen.|Siéntate si quieres. Queda para media hora. Me gustaría verlo apagarse con alguien.
Hæld en eliksir på ilden|Echar una poción al fuego
Se nu der! Så højt har det ikke brændt, siden min kone levede. Kom igen. Der er altid plads.|¡Mira eso! No ardía tan alto desde que vivía mi mujer. Vuelve. Siempre hay sitio.
Du gav din eliksir til den gamle mands bål.|Diste tu poción al fuego del anciano.
Arnes bål brænder ved vejen i Hvidvidden. Det heler dig og giver varme med på vejen.|El fuego de Arne arde junto al camino en el Páramo Blanco. Te cura y te da calor para el viaje.
Tag hans pels|Llevarte su abrigo
Den er tyk og varm|Es grueso y cálido
Ja. Du skal jo også videre. Hundene forstår det nok ikke.|Sí. Tú también tienes que seguir. Los perros no lo entenderán, creo.
Du tog pelsen fra den gamle mand ved bålet.|Le quitaste el abrigo al anciano del fuego.
Arnes hunde kunne lugte pelsen. De fandt dig ved vejen.|Los perros de Arne olieron el abrigo. Te encontraron junto al camino.
Varm dig ved bålet|Calentarse junto al fuego
Varme med på vejen|Calor para el camino
{0} % mere liv i 5 minutter|{0} % más de vida durante 5 minutos
Bamse, Arnes gamle hund|Oso, el viejo perro de Arne
Bamse|Oso
Arnes hund|Perro de Arne
Jeg har holdt pladsen varm. Bogstaveligt talt.|Te he guardado el sitio caliente. Literalmente.
Stræk hænderne frem. Man taler bedre, når man kan mærke dem.|Acerca las manos. Se habla mejor cuando uno las siente.
I nat så jeg tre rejsende ved lyset fra mit bål. De troede, at jeg var et sted.|Anoche vi a tres viajeros a la luz de mi fuego. Creyeron que yo era un lugar.
Hundene er sultne, og du lugter af ham. De er ikke vrede. De leder bare efter ham.|Los perros tienen hambre, y hueles a él. No están furiosos. Solo lo buscan.
Den lægger hovedet på pelsen. Så er den hjemme.|Apoya la cabeza en el abrigo. Ya está en casa.
Slaggen er holdt op med at løbe. Nogen har sat en stol ud foran den og ser på den, som var det havet.|La escoria ha dejado de correr. Alguien ha puesto una silla delante y la mira como si fuera el mar.
Solen går ned på Det store sand. Det har den ikke gjort i tre hundrede år. Folk er kommet ud for at se på det.|El sol se pone en el Gran Arenal. No lo hacía desde hace trescientos años. La gente ha salido a verlo.
Det sner i Hvidvidden, og sneen larmer. Den har fået lov til det igen.|Nieva en el Páramo Blanco, y la nieve hace ruido. Ya puede hacerlo otra vez.
Min far smedede lænker. Jeg smeder hængsler. Det er næsten det samme, bare omvendt.|Mi padre forjaba cadenas. Yo forjo bisagras. Es casi lo mismo, pero al revés.
Jorden er stadig varm her. Man kan bage brød i den. Prøv det en dag.|Aquí la tierra sigue caliente. Se puede hornear pan en ella. Pruébalo un día.
Jeg tæller ikke længere slagene fra smedjen. Jeg fløjter i stedet for. Falsk, siger Tora.|Ya no cuento los golpes de la fragua. En vez de eso silbo. Desafinado, dice Tora.
Kharn skrev vores navne på væggen. Vi har malet den hvid.|Kharn escribió nuestros nombres en la pared. La hemos pintado de blanco.
Skyggen var ulovlig, da Solkongen levede. Nu går jeg på denne side af vejen hele dagen.|La sombra estaba prohibida cuando vivía el Rey Sol. Ahora camino por este lado todo el día.
Der står vand i brønden igen. Det smager af sand. Det er det bedste, jeg har smagt.|Hay agua otra vez en el pozo. Sabe a arena. Es lo mejor que he probado.
Jeg har set stjernerne for første gang. Hvorfor er der ingen, der har sagt, at de er så mange?|He visto las estrellas por primera vez. ¿Por qué nadie me dijo que eran tantas?
Gå bare. Vejen er sikker. Næsten sikker. Den er en vej.|Adelante. El camino es seguro. Casi seguro. Es un camino.
Vi må tale højt nu. Jeg har råbt hele formiddagen. Bare for at gøre det.|Ya podemos hablar alto. Llevo toda la mañana gritando. Solo por hacerlo.
Han lyttede til os alle sammen. Nu må han nøjes med det, stjernerne siger.|Nos escuchaba a todos. Ahora tendrá que conformarse con lo que digan las estrellas.
Jeg har sat fakler ved vejen. Hvis du ser en, der er gået ud, så er det vinden. Ikke noget andet.|He puesto antorchas junto al camino. Si ves una apagada, es el viento. Nada más.
Jeg sang for min datter i aftes. Der kom ingen og tog sangen.|Anoche le canté a mi hija. Nadie vino a llevarse la canción.
Kharn er død, og jeg vågner stadig, før klokken ringer. Der er ikke nogen klokke. Jeg bliver liggende alligevel.|Kharn está muerto, y sigo despertándome antes de que suene la campana. No hay campana. Me quedo en la cama igual.
De siger, at du slukkede Kharn. Så skylder jeg dig en god nats søvn. Jeg har allerede brugt den.|Dicen que apagaste a Kharn. Entonces te debo una buena noche de sueño. Ya la he gastado.
Går der en golem bag dig? Nå. Så længe den går bag dig og ikke bag mig.|¿Te sigue un gólem? Bueno. Mientras vaya detrás de ti y no de mí.
Den golem ved vejen har stået der altid. Nu er der hul i brystet på den. Hvem gør sådan noget?|Ese gólem del camino ha estado ahí siempre. Ahora tiene un agujero en el pecho. ¿Quién hace algo así?
Solen gik ned i aftes. Jeg troede, at den var død. Så kom den op igen. Du må gerne sige det på forhånd næste gang.|Anoche se puso el sol. Creí que se había muerto. Luego volvió a salir. La próxima vez avísame.
Kongen er væk, og sandet er bare sand. Jeg har gået på det med bare fødder.|El rey ya no está, y la arena es solo arena. He caminado descalzo sobre ella.
Zahras folk hilste på mig ved brønden. De tog ikke engang min spand. Hvad har du gjort ved dem?|La gente de Zahra me saludó en el pozo. Ni siquiera se llevaron mi cubo. ¿Qué les has hecho?
Røverne tigger nu. Det var nemmere at være bange for dem.|Los bandidos ahora mendigan. Era más fácil tenerles miedo.
Lytteren er væk. Jeg sagde min kones navn højt i morges. Ingen svarede. Det var dejligt.|El que Escucha ya no está. Esta mañana dije en voz alta el nombre de mi mujer. Nadie respondió. Fue precioso.
Jeg sad ved Arnes bål i aftes. Han fortalte om dig. Du bliver højere, hver gang han fortæller det.|Anoche me senté junto al fuego de Arne. Habló de ti. Cada vez que lo cuenta ganas altura.
Gamle Arne sad ved vejen uden pels. Hans hunde lå oven på ham. Jeg håber, at det var for at varme ham.|El viejo Arne estaba junto al camino sin abrigo. Sus perros estaban echados sobre él. Espero que fuera para darle calor.
Mikkel|Mikkel
Iselin|Iselin
Ebbe|Ebbe
Agathe|Agathe
Ludvig|Ludvig
Folke|Folke
Asbjørg|Asbjorg
Marie|Marie
Søren|Soren
Tyven med de hurtige ben|El Ladrón de Piernas Rápidas
Okay, okay! Her er din pung. Jeg har ikke åbnet den. Jo, jeg har åbnet den. Skal vi ikke bare sige, at du fandt den?|¡Está bien, está bien! Aquí está tu monedero. No lo he abierto. Bueno, sí lo he abierto. ¿Decimos que lo encontraste?
Lad ham løbe|Dejarlo ir
Han ved, hvor byen gemmer sit guld|Sabe dónde esconde el pueblo su oro
Virkelig? Så skal du få noget at vide. De har guld i støvlerne. Alle sammen. Ryst dem.|¿De verdad? Entonces te cuento algo. Llevan oro en las botas. Todos. Sacúdelos.
Du lod tyven i Vindeby løbe.|Dejaste ir al ladrón de Villaviento.
Mikkel har fortalt dig, hvor de gemmer det. Fjenderne i Vindeby taber mere guld til dig.|Mikkel te contó dónde lo esconden. Los enemigos de Villaviento sueltan más oro para ti.
Giv ham til vægteren|Entregarlo al sereno
Der er en dusør|Hay una recompensa
Nej, ikke ham! Han låser alle inde! Han har aldrig låst nogen ud igen!|¡No, él no! ¡Encierra a todos! ¡Nunca ha soltado a nadie!
Du gav tyven i Vindeby til vægteren og fik dusøren.|Entregaste al ladrón de Villaviento al sereno y cobraste la recompensa.
Mikkel brød ud. Han ventede på dig med dem, der sad inde i de andre celler.|Mikkel se fugó. Te esperó con los de las otras celdas.
Fanget|Atrapado
Kigger på din pung|Le echa el ojo a tu monedero
Holder øje for dig|Vigila por ti
Din pung er væk|Tu monedero no está
Løb efter ham|Corre tras él
De har guld i støvlerne|Llevan oro en las botas
Fjenderne i Vindeby taber mere guld|Los enemigos de Villaviento sueltan más oro
Mikkel, der brød ud|Mikkel, el fugado
En hånd i din lomme, og så er pungen væk. Ejeren af hånden løber allerede ned ad gaden.|Una mano en tu bolsillo y el monedero desaparece. El dueño de la mano ya corre calle abajo.
Rystede du dem? Det klirrer, ikke? Jeg sagde det jo.|¿Los sacudiste? Tintinean, ¿verdad? Te lo dije.
Jeg stjæler ikke fra dig mere. Du løber for hurtigt.|Ya no te robo. Corres demasiado rápido.
Jeg talte mursten i tre uger! Nu kender jeg dem alle sammen. Der er en til dig!|¡Conté ladrillos durante tres semanas! Ya me los sé todos. ¡Aquí hay uno para ti!
Okay, okay. Du fangede mig. Igen.|Está bien, está bien. Me atrapaste. Otra vez.
Navnene i bjerget|Los Nombres en la Montaña
Stå stille. Jeg hugger alle dem ind, du har mødt på vejen. Skal jeg skrive det, som det var? Eller kun det gode?|No te muevas. Estoy grabando a todos los que encontraste en el camino. ¿Lo escribo como fue? ¿O solo lo bueno?
Skriv det hele|Escribirlo todo
Også det, du fortryder|También lo que lamentas
Godt. Bjerget glemmer ikke, og det lyver ikke. Dem, du hjalp, kan finde dig nu.|Bien. La montaña no olvida y no miente. Los que ayudaste ya pueden encontrarte.
Du lod Iselin skrive det hele i bjerget.|Dejaste que Iselin lo escribiera todo en la montaña.
Dem, du hjalp på vejen, læste dit navn i bjerget. De kom til Den syngende grotte og kæmpede ved din side.|Los que ayudaste en el camino leyeron tu nombre en la montaña. Fueron a la Gruta Cantora y lucharon a tu lado.
Skriv kun det gode|Escribir solo lo bueno
3 egenskabspoint|3 puntos de atributo
Som du vil. Det bliver smukt. Men grotten synger efter det, der står, og nu synger den falsk.|Como quieras. Quedará hermoso. Pero la gruta canta lo que está escrito, y ahora desafina.
Du fik Iselin til kun at skrive det gode.|Hiciste que Iselin escribiera solo lo bueno.
Stenklangen hørte den falske tone. Han havde mere liv, da du nåede ned til ham, og han gav mere fra sig.|El Carillón de Piedra oyó la nota falsa. Tenía más vida cuando llegaste hasta él, y también dio más.
Hugger navne|Graba nombres
Jeg er nået til dit navn. Det er langt. Ikke navnet. Alt det, der står under det.|He llegado a tu nombre. Es largo. No el nombre. Todo lo que pone debajo.
Bjerget rystede i nat. Jeg tror, at det læste.|Anoche tembló la montaña. Creo que estaba leyendo.
Det er smukt, ikke? Ingen har grædt foran det endnu. Det plejer de.|Es hermoso, ¿no? Nadie ha llorado delante todavía. Suelen hacerlo.
Vi læste dit navn i bjerget. Så gik vi herned alle sammen.|Leímos tu nombre en la montaña. Y bajamos todos hasta aquí.
Kan du høre det? Den tone passer ikke. Det er den, du bad mig skrive.|¿Lo oyes? Esa nota no encaja. Es la que me pediste escribir.
Det falske blus|La Luz Falsa
Rolig nu. Det er bare en lygte. Skibene ser den, de sejler herind, og så ligger der varer på stranden. Der er et på vej lige nu.|Calma. Es solo un farol. Los barcos lo ven, vienen hacia aquí, y luego hay mercancía en la playa. Ahora mismo viene uno.
Flyt lygten|Mover el farol
Så går skibet fri|Así se salva el barco
Der sejlede hun. Fuldt lastet. Nå. Så må jeg lære at vinke rigtigt.|Ahí se va. Bien cargado. En fin. Tendré que aprender a saludar como es debido.
Du flyttede det falske blus, og skibet gik fri.|Moviste la luz falsa, y el barco se salvó.
Skibene på Den druknede kyst kaster en kiste i land til dig. Ebbe passer på den, til du kommer.|Los barcos de la Costa Ahogada te arrojan un cofre a tierra. Ebbe lo guarda hasta que llegas.
Del lasten med ham|Repartir la carga con él
Hør, nu rammer hun. Vi venter bare, til de holder op med at råbe.|Escucha, ya encalla. Solo esperamos a que dejen de gritar.
Du lod skibet gå på grund og delte lasten.|Dejaste encallar el barco y repartiste la carga.
Skibet havde en kaptajn. Han gik i land.|El barco tenía un capitán. Llegó a tierra.
Passer på din kiste|Guarda tu cofre
Ebbes kiste|El cofre de Ebbe
Kaptajnen på det sidste skib|El Capitán del Último Barco
En af besætningen|Uno de la tripulación
De smed en kiste i land til dig. Jeg har ikke åbnet den. Se på mig. Jeg er en ny mand.|Te arrojaron un cofre a tierra. No lo he abierto. Mírame. Soy un hombre nuevo.
Der er ingen skibe i dag. De kommer, når du har gjort vandet lidt mere sikkert.|Hoy no hay barcos. Vendrán cuando hayas hecho el agua un poco más segura.
Nu vinker de til mig, når de sejler forbi. Jeg vidste ikke, at man kunne savne det.|Ahora me saludan al pasar. No sabía que eso se podía echar de menos.
Han har vand i støvlerne og en lygte i hånden. Den er magen til den, der stod på stranden.|Tiene agua en las botas y un farol en la mano. Es igual que el que estaba en la playa.
Han sætter lygten fra sig. Ude på vandet er der et skib, der vender om.|Deja el farol en el suelo. En el agua, un barco da la vuelta.
Der går en dør op i Vindeby. Så en til. Nogen spørger, om det er slut, og ingen skal stemme om svaret.|Se abre una puerta en Villaviento. Luego otra. Alguien pregunta si se acabó, y nadie tiene que votar la respuesta.
Tinderne synger rent igen. Nogen er begyndt at nynne med.|Los picos vuelven a cantar afinados. Alguien ha empezado a tararear con ellos.
Tidevandet trækker sig tilbage og lægger et par sko på stranden. Nogen er kommet for at hente dem.|La marea se retira y deja un par de zapatos en la playa. Alguien ha venido a buscarlos.
Jeg har hilst på hele gaden i dag. Vi har boet her i tyve år, og jeg kendte ikke farven på deres døre.|Hoy he saludado a toda la calle. Llevamos veinte años viviendo aquí y no sabía de qué color eran sus puertas.
Mødet er hævet. For altid. Jeg har aldrig været så glad for en dagsorden.|Se levanta la sesión. Para siempre. Nunca un orden del día me hizo tan feliz.
Jeg låste op i morges. Så låste jeg op igen, bare for at høre det.|Esta mañana abrí la cerradura. Luego la abrí otra vez, solo por oírla.
Hvis du ser Borgmester Tavs, så sig ingenting. Det ville han hade.|Si ves al alcalde Callado, no digas nada. Lo odiaría.
Jeg stemmer bjerget. Det tager nok hundrede år. Jeg har kun fri om søndagen.|Estoy afinando la montaña. Tardaré unos cien años. Solo descanso los domingos.
Hør dér. Den tone var væk, da jeg var barn.|Escucha. Esa nota faltaba cuando era niño.
Broerne holder. Jeg har hoppet på dem alle sammen. Sig det ikke til min mor.|Los puentes aguantan. He saltado en todos. No se lo digas a mi madre.
Man kan råbe herfra og høre sig selv i morgen. Jeg har råbt godmorgen.|Desde aquí puedes gritar y oírte mañana. He gritado buenos días.
Min mand gik i vandet, da hun sang. I går kom hans hue i land. Jeg har vasket den.|Mi marido se metió en el agua cuando ella cantaba. Ayer llegó su gorro a la orilla. Lo he lavado.
Havet siger bare hav nu. Jeg kan sove med vinduet åbent.|El mar ahora solo suena a mar. Puedo dormir con la ventana abierta.
Jeg har bygget en båd. Den er lille. Jeg skal ikke så langt.|He construido una barca. Es pequeña. No voy muy lejos.
Der var krabber til middag. Så er vi lige, krabberne og jeg.|Hubo cangrejo para cenar. Así que estamos en paz, los cangrejos y yo.
Borgmesteren er væk, og folk kommer ned og køber brød igen. De siger endda, hvad de hedder.|El alcalde ya no está, y la gente vuelve a bajar a comprar pan. Hasta dicen cómo se llaman.
Jeg råbte, at klokken var ni, og at alt var vel. Og det var sandt.|Grité que eran las nueve y que todo estaba bien. Y era verdad.
Mikkel betalte for sit brød i dag. Med penge! Jeg bed i mønten for en sikkerheds skyld.|Mikkel pagó hoy su pan. ¡Con dinero! Mordí la moneda por si acaso.
Tak for tyven. Jeg låste ham inde. Jeg var lidt i tvivl om, hvad jeg så skulle.|Gracias por el ladrón. Lo encerré. No sabía muy bien qué hacer después.
Hører du den tone? Det er stilheden efter Stenklangen. Den er ren.|¿Oyes esa nota? Es el silencio después del Carillón de Piedra. Es puro.
Bjerget skubber ikke længere til mig, når jeg går over broen. Så det må være faldet, det derinde.|La montaña ya no me empuja cuando cruzo el puente. Así que debe de haber caído, eso de ahí dentro.
Jeg læste dit navn i bjerget. Jeg læste også det nedenunder. Tak, fordi du lod det stå.|Leí tu nombre en la montaña. También leí lo de debajo. Gracias por dejarlo ahí.
Der står kun pæne ting om dig i bjerget. Så ved jeg godt, at der mangler noget.|En la montaña solo hay cosas buenas sobre ti. Así que sé que falta algo.
Der er stille på havet efter dronningen. Jeg fangede en fisk i dag. Bare en fisk.|El mar está tranquilo tras la reina. Hoy pesqué un pez. Solo un pez.
Fyret lyser for skibe igen og ikke for hende. Far ville have kunnet lide dig.|El faro vuelve a alumbrar a los barcos y no a ella. A mi padre le habrías caído bien.
Ebbe er blevet ærlig. Det er forfærdeligt for forretningen. Altså for hans. Jeg har jo ingen.|Ebbe se ha vuelto honrado. Es terrible para el negocio. Para el suyo, digo. Yo no tengo.
Der gik et skib på grund i nat. Fyret var tændt. De må have set et andet lys.|Anoche encalló un barco. El faro estaba encendido. Debieron de ver otra luz.
Ravnens snor|El cordel del cuervo
Ravnen kommer igen i morgen|El cuervo vuelve mañana
Dag {0} af 7|Día {0} de 7
Syv små poser hænger på snoren. Ravnen kommer med én om dagen.|Del cordel cuelgan siete saquitos. El cuervo trae uno al día.
Alle syv er hentet. I morgen begynder ravnen forfra med en ny pose.|Ya recogiste los siete. Mañana el cuervo empieza de nuevo con otro saquito.
I morgen er det dag 7. Du sprang en dag over, så ravnen har kun en jævn ting med.|Mañana es el día 7. Te saltaste un día, así que el cuervo solo trae algo sencillo.
I morgen er det dag 7, og så har ravnen noget godt med til dig.|Mañana es el día 7, y el cuervo te traerá algo bueno.
Dag {0} af 7 er hentet. I morgen er posen større.|Día {0} de 7 recogido. Mañana el saquito será más grande.
Ravnen venter, til du har plads|El cuervo espera a que tengas sitio
Den ligger i tasken|Está en tu bolsa
En ravn ved bålet|Un cuervo junto al fuego
Den har en pose med til dig|Tiene un saquito para ti
Du sprang en dag over|Te saltaste un día
Du sprang {0} dage over|Te saltaste {0} días
Ravnen er rykket tilbage til dag {0}|El cuervo ha retrocedido al día {0}
Ravnen er tilbage|El cuervo ha vuelto
Den begynder forfra på dag 1|Empieza de nuevo en el día 1
Hold for at gå hurtigere|Mantén pulsado para acelerar
Hurtigt »|Rápido »
Stemmerne er på engelsk.|Las voces están en inglés.
Sproget kunne ikke hentes|No se pudo cargar el idioma
Prøv igen med net|Inténtalo de nuevo con conexión
Privatlivspolitik|Política de privacidad
Meld en fejl i teksten|Informar de un error en el texto
Der står|Dice
Der burde stå|Debería decir
Beskeden er kopieret|El mensaje está copiado
Sæt den ind, hvor du vil skrive|Pégalo donde quieras escribir
Beskeden kunne ikke deles|No se pudo compartir el mensaje
Skriv fejlen ned, og prøv igen|Anota el error e inténtalo de nuevo
Telefonen har ingen stemme på det sprog. Den kan hentes i telefonens indstillinger.|El teléfono no tiene voz en este idioma. Se puede descargar en los ajustes del teléfono.
Skjul joysticket|Ocultar el joystick
en almindelig ting|un objeto común
en magisk ting|un objeto mágico
en sjælden ting|un objeto raro
en unik ting|un objeto único
Lejren følger døgnet hos dig|El campamento sigue tu hora del día
Fodspor i sne og sand|Huellas en la nieve y la arena
Hvil til det bliver lyst ude i landene|Descansar hasta que amanezca en las tierras
Hvil til det bliver nat ude i landene|Descansar hasta que anochezca en las tierras
Morgen ude i landene|Amanece en las tierras
Nat ude i landene|Es de noche en las tierras
Av!|¡Ay!
Nu er vi lige.|Ahora estamos a mano.
Hønsene vinder altid.|Las gallinas siempre ganan.
En gammel støvle|Una bota vieja
Den anden støvle|La otra bota
Det umage par|El Par Desparejado
Den er til venstre fod.|Es del pie izquierdo.
De er begge til venstre fod.|Las dos son del pie izquierdo.
Den ramte bunden. Kast en til.|Llegó al fondo. Echa otra.
Du bliver ved. Det gør jeg også.|Tú sigues. Yo también.
Det var ikke nok.|No fue suficiente.
Brændende fodspor|Huellas ardientes
Sidder du fast?|¿No puedes salir?
Om 60 sekunder kommer helten hjem til lejren. Du mister intet, men du kommer ikke tilbage til samme sted.|En 60 segundos volverás al campamento. No pierdes nada, pero no regresarás al mismo lugar.
Du må gerne bevæge dig imens. Bliver der kæmpet, stopper nedtællingen.|Puedes moverte mientras tanto. Si hay combate, la cuenta atrás se detiene.
Ja, hjælp mig fri|Sí, sácame de aquí
Stop nedtællingen|Detener la cuenta atrás
Her har du siddet fast|Lugares donde no podías salir
Vis os listen, så kan vi rette fejlen.|Muéstranos la lista para que podamos corregir el error.
Du er fri igen|Ya puedes moverte
Stedet er gemt|El lugar se ha guardado
Nedtællingen er stoppet|La cuenta atrás se ha detenido
Den kan ikke bruges i kamp|No se puede usar en combate
Hjem om {0}|Regreso en {0}
Stop|Parar
Rimstøv|Polvo de escarcha
Se op. Himlen brænder, og den er kold.|Mira arriba. El cielo arde, y está frío.
Min mor sagde, at det er de døde, der danser.|Mi madre decía que son los muertos, que bailan.
Grønt lys. Og for én gangs skyld vil det os ikke noget ondt.|Luz verde. Y por una vez no quiere hacernos daño.
Jeg har set det én gang før. Da var jeg barn.|Ya lo vi una vez, en mi infancia.
Stille. Bare et øjeblik.|Silencio. Solo un momento.
Så er himlen der altså endnu.|Así que el cielo sigue ahí.
Tryk to gange hurtigt her for at drikke uden at slippe slaget|Toca dos veces rápido aquí para beber sin soltar el ataque
Dobbelttryk|Doble toque
Tryk to gange hurtigt, hvor du styrer, for at drikke en eliksir|Toca dos veces rápido donde te mueves para beber una poción
Dobbelttryk drikker en eliksir|Doble toque para beber una poción
Tryk to gange hurtigt i den side, hvor du styrer. Det virker, når du mangler liv eller mana.|Toca dos veces rápido en el lado con el que te mueves. Funciona cuando te falta vida o maná.
Vejen er låst|El camino está cerrado
Tryk på hånden for at se, hvad der ligger bag|Toca la mano para ver qué hay detrás
Se, hvad der ligger bag|Mira qué hay detrás
Du er klar til mere|Ya puedes con más
Den næste erfaring venter i Den døde skov|La próxima experiencia te espera en el Bosque Muerto
Vejen til Den døde skov er åben|El camino al Bosque Muerto está abierto
Hele spillet er låst op|El juego completo está desbloqueado
Lås hele spillet op|Desbloquear el juego completo
Fuldt spil|Completo
Ni lande mere, resten af historien og niveau 40|Nueve tierras más, el resto de la historia y el nivel 40
Dit køb er på plads.|Tu compra está activa.
Tak, spillet er dit|Gracias, el juego es tuyo
Alle lande er åbne, og dine helte har alt, hvad de havde.|Todas las tierras están abiertas y tus héroes conservan todo lo que tenían.
Spil videre|Seguir jugando
Ni lande mere med nye fjender og bosser|Nueve tierras más con nuevos enemigos y jefes
Resten af historien|El resto de la historia
Niveau 40 og to veje for hver helt|Nivel 40 y dos caminos para cada héroe
Gælder alle dine helte, nu og senere|Vale para todos tus héroes, ahora y después
Du betaler én gang. Der er ingen reklamer og intet andet at købe.|Pagas una sola vez. No hay anuncios ni nada más que comprar.
Købet venter på en godkendelse. Spillet åbner af sig selv, når den er givet.|La compra espera una autorización. El juego se abrirá solo cuando la reciba.
Der er intet køb på denne Apple-konto.|No hay ninguna compra en esta cuenta de Apple.
App Store svarede ikke. Prøv igen lidt senere.|El App Store no respondió. Inténtalo de nuevo más tarde.
Venter på App Store|Esperando al App Store
Gendan køb|Restaurar compra
Stærkest i {0}: {1} % mere skade dér.|Más fuerte aquí: {0}. Hace {1} % más de daño.
I Den døde skov går sporene op ad træerne. Aldrig ned igen.|En el Bosque Muerto las huellas suben por los árboles. Nunca bajan.
Bag Slaggemarken lugter vinden af salt. Så langt har jeg aldrig jaget.|Más allá de los Campos de Escoria el viento huele a sal. Nunca he cazado tan lejos.
I Slaggemarken ligger malmen oven på jorden. Den er bedre end min.|En los Campos de Escoria el mineral está a ras de suelo. Es mejor que el mío.
Der kom engang en klinge fra Det store sand. Den blev aldrig sløv.|Una vez llegó una hoja del Gran Arenal. Nunca perdió el filo.
I Vindeby betalte de med blåt glas. Jeg savner den by.|En Villaviento pagaban con vidrio azul. Extraño ese pueblo.
Jeg solgte engang en sten fra Krystaltinderne. Den sang hele vejen.|Una vez vendí una piedra de los Picos de Cristal. Cantó todo el camino.
Når vinden står rigtigt, kan jeg høre Sangskoven hertil.|Cuando el viento sopla bien, oigo el Bosque Cantor desde aquí.
Der er så stille i Hvidvidden, at man kan høre sneen falde.|En el Páramo Blanco hay tanto silencio que se oye caer la nieve.
Klostret sendte brød til kroen i Tågemosen. Nu svarer ingen.|El monasterio mandaba pan a la posada del Pantano de Niebla. Ahora nadie responde.
Mine brødre gik mod Den døde skov. De bad mig ikke vente.|Mis hermanos se fueron hacia el Bosque Muerto. Me dijeron que no esperara.
Saml op|Recoger
Gule og bedre|Amarillo y mejor
Helten samler alting op.|Tu héroe lo recoge todo.
Almindeligt og blåt udstyr bliver liggende.|El equipo común y el azul se quedan en el suelo.
Tryk på navnet, hvis du vil have det alligevel. Guld, eliksirer, ædelsten og alt, der er bedre end dit eget, samles altid op.|Toca el nombre si lo quieres de todos modos. El oro, las pociones, las gemas y todo lo que sea mejor que tu equipo se recogen siempre.
Grønne og bedre|Verde y mejor
Kun sæt og legendariske ting samles op.|Solo se recogen los objetos de conjunto y legendarios.
Harpunjæger|Arponera
Kaster harpunen, trækker fjenderne hen til sig og svinger sig selv hen til dem, der ikke kan flyttes.|Lanza el arpón, arrastra a los enemigos y se balancea hasta los que no se pueden mover.
Harpunen|El arpón
Kæden|La cadena
Havet|El mar
Harpunkast|Lanzamiento de arpón
Kast harpunen. Den første, den rammer, bliver trukket hen til dig. Bosser står fast og tager mere skade i stedet.|Lanza el arpón. El primer enemigo alcanzado es arrastrado hasta ti. Los jefes no se mueven y reciben más daño a cambio.
Fire på linen|Cuatro en la cuerda
Harpunen går videre og trækker op til fire fjender med hjem.|El arpón sigue adelante y trae de vuelta hasta cuatro enemigos.
Tungt træk|Tirón pesado
Den, der bliver trukket ind, slår alle omkring dig omkuld.|El enemigo arrastrado derriba a todos a tu alrededor.
Entring|Abordaje
Sæt harpunen fast, og sving dig hen til fjenden. Alle, hvor du lander, bliver ramt.|Engancha el arpón y balancéate hasta el enemigo. Todos los que estén donde caes reciben el golpe.
Fra dæk til dæk|De cubierta en cubierta
Du kan svinge dig tre gange i træk.|Puedes balancearte tres veces seguidas.
Ryd dækket|Despejar la cubierta
Når du lander, bliver alle slynget væk, og du tager mindre skade i tre sekunder.|Al caer, todos salen despedidos y recibes menos daño durante tres segundos.
Kædesving|Giro de cadena
Sving harpunen i kæden hele vejen rundt om dig.|Haz girar el arpón con su cadena a tu alrededor.
Malstrøm|Vorágine
Alle, kæden rammer, bliver trukket helt ind til dig.|Todos los que golpea la cadena son arrastrados hasta ti.
Lang kæde|Cadena larga
Kæden når længere ud og går rundt to gange.|La cadena llega más lejos y da dos vueltas.
Gennemstik|Atravesar
Et langt stød, der går gennem alle på række.|Una larga estocada que atraviesa a todos los que están en línea.
Naglet fast|Clavados
De, der bliver ramt, sidder fast et øjeblik.|Los alcanzados quedan atrapados un momento.
Gennembrud|Irrupción
Du følger selv med stødet og kommer ud på den anden side.|Sigues la estocada y sales por el otro lado.
Modhager|Lengüetas
Hvalfangeren|La ballenera
Et enkelt, tungt kast. Jo mere liv fjenden har tilbage, jo hårdere rammer det. Linen bliver siddende og river i såret.|Un único lanzamiento pesado. Cuanta más vida le quede al enemigo, más fuerte golpea. La cuerda queda clavada y desgarra la herida.
Slæbelinen|Cuerda de remolque
Fjenden kan ikke komme væk fra dig, så længe linen sidder, og den river dobbelt så hårdt.|El enemigo no puede alejarse de ti mientras la cuerda aguante, y desgarra el doble.
Fangstens ret|Derecho de captura
Fælder du fjenden, mens linen sidder, er kastet klar igen, og du heles.|Si matas al enemigo mientras la cuerda aguanta, el lanzamiento vuelve a estar listo y te curas.
Stærke arme|Brazos fuertes
+4 % skade og +8 % kritisk skade pr. rang.|+4 % de daño y +8 % de daño crítico por rango.
Ankerslag|Golpe de ancla
Et anker falder ned. Det trækker fjenderne ind under sig, før det rammer.|Cae un ancla. Arrastra a los enemigos debajo de ella antes de golpear.
For anker|Anclados
Ankeret bliver stående i fire sekunder og holder fjenderne fast i kæder.|El ancla permanece cuatro segundos y sujeta a los enemigos con cadenas.
Hiv op|Levar anclas
Du river ankeret hjem til dig, og alle på vejen kommer med.|Arrancas el ancla hacia ti, y todos los que están en su camino vienen con ella.
Bølgebrud|Rompiente
En bølge ruller frem, skubber fjenderne foran sig og gør dem langsomme.|Una ola avanza, empuja a los enemigos y los ralentiza.
Tre dønninger|Tres oleadas
Tre bølger efter hinanden.|Tres olas seguidas.
Tilbageløb|Resaca
Bølgen løber tilbage og tager fjenderne med hen til dig.|La ola retrocede y trae a los enemigos hasta ti.
Søben|Piernas de marinero
+2 % fart og +3 % angrebsfart pr. rang.|+2 % de velocidad y +3 % de velocidad de ataque por rango.
Saltet hud|Piel salada
Blod i vandet|Sangre en el agua
Vandet farves rødt, og hajerne kommer. I seks sekunder bider de i fjenderne i blodet.|El agua se tiñe de rojo y llegan los tiburones. Durante seis segundos muerden a los enemigos en la sangre.
Flere finner|Más aletas
To hajer bider på samme tid.|Dos tiburones muerden a la vez.
Rødt hav|Mar rojo
Blodet følger med dig, og hvert bid heler dig lidt.|La sangre te sigue, y cada mordisco te cura un poco.
Rusten harpun|Arpón oxidado
Hvalharpun|Arpón ballenero
Dybets harpun|Arpón de las profundidades
Stram line|Cuerda tensa
Hold linen stram foran dig. Den, der slår, bliver rykket omkuld og trukket helt hen til dig, også skytter.|Mantén la cuerda tensa ante ti. Quien golpee cae y es arrastrado hasta ti, incluso los arqueros.
Dybets kæber|Fauces de las profundidades
Et hvirvlende dyb åbner sig under fjenderne og trækker dem ind mod midten. Så smækker kæberne sammen, to gange.|Un abismo giratorio se abre bajo los enemigos y los arrastra al centro. Luego las fauces se cierran, dos veces.
Hvaldræber|Matadora de ballenas
Få, tunge stød mod de største|Pocas estocadas pesadas contra los más grandes
Gå efter den største først. Dine stød er bedst mod bosser og fjender med meget liv.|Ve primero por el más grande. Tus estocadas son mejores contra jefes y enemigos con mucha vida.
Storvildt|Caza mayor
Du gør 12 % mere skade mod bosser og tunge fjender, og op til 15 % mere mod dem, der har meget liv tilbage.|Haces un 12 % más de daño a jefes y enemigos pesados, y hasta un 15 % más a los que tienen mucha vida restante.
Skade mod store fjender|Daño a enemigos grandes
Hjertestik|Perforacorazones
Du samler alle kræfter i ét stød. Det rammer kun den første, men endnu hårdere, hvis det er en boss eller en tung fjende.|Pones todas tus fuerzas en una sola estocada. Solo alcanza al primero, pero aún más fuerte si es un jefe o un enemigo pesado.
Den hvide hval|La ballena blanca
Den hvide hval følger dig i otte sekunder. Den bryder op af jorden dér, hvor der er flest fjender.|La ballena blanca te sigue durante ocho segundos. Emerge del suelo donde hay más enemigos.
Sørøver|Pirata
Fart og kæder midt i flokken|Velocidad y cadenas en medio del grupo
Træk hele flokken ind, og bliv i bevægelse. Jo flere du får fat i, jo hurtigere bliver du.|Arrastra a todo el grupo y no dejes de moverte. Cuantos más atrapes, más velocidad ganas.
Medvind|Viento de popa
Hver fjende, du trækker til dig, giver 4 % hurtigere slag og 2 % mere fart i fire sekunder, op til otte gange.|Cada enemigo que arrastras da un 4 % de velocidad de ataque y un 2 % de velocidad durante cuatro segundos, hasta ocho veces.
Angrebsfart, otte gange|Velocidad de ataque, ocho veces
Entrehager|Garfios de abordaje
Otte hager flyver ud på én gang og trækker fjenderne ind til dig. Så slår du dem alle.|Ocho garfios salen a la vez y arrastran a los enemigos hasta ti. Luego los golpeas a todos.
Storm om bord|Tormenta a bordo
Kæden går rundt om dig i otte sekunder, mens du løber hurtigere. Hagerne bliver ved med at trække nye fjender ind.|La cadena gira a tu alrededor durante ocho segundos mientras corres más rápido. Los garfios siguen arrastrando nuevos enemigos.
Harpunen trækker op til fire fjender med hjem, og hver af dem slår alle omkring dig omkuld.|El arpón trae de vuelta hasta cuatro enemigos, y cada uno derriba a todos a tu alrededor.
Du kan svinge dig tre gange i træk, og hver gang bliver alle slynget væk.|Puedes balancearte tres veces seguidas, y cada vez todos salen despedidos.
Den lange kæde går rundt to gange og trækker alle ind til dig.|La cadena larga da dos vueltas y arrastra a todos hasta ti.
Du følger med stødet, og de, der bliver ramt, sidder fast.|Sigues la estocada, y los alcanzados quedan atrapados.
Fjenden kan ikke komme væk, og fælder du den, er kastet klar igen.|El enemigo no puede alejarse, y si lo matas, el lanzamiento vuelve a estar listo.
Ankeret holder fjenderne fast, og til sidst river du det hjem med dem alle.|El ancla sujeta a los enemigos, y al final la arrancas hacia ti con todos ellos.
Tre bølger, og hver af dem løber tilbage med fjenderne.|Tres olas, y cada una retrocede con los enemigos.
Blodet følger med dig, og to hajer bider på samme tid.|La sangre te sigue, y dos tiburones muerden a la vez.
Har du trukket en fjende ind, flyver harpunen selv ud efter den næste.|Cuando has arrastrado a un enemigo, el arpón sale solo tras el siguiente.
Når du lander, trækker linen alle i nærheden med hen til dig.|Al caer, la cuerda arrastra hasta ti a todos los que están cerca.
Dør en fjende i blodet, bider hajen straks igen.|Si un enemigo muere en la sangre, el tiburón vuelve a morder al instante.
Der falder et anker mere lige bagefter.|Justo después cae otra ancla.
Den, der aldrig slipper|El que nunca suelta
Støvler fra det døde skib|Botas del barco muerto
Hajtand på en snor|Diente de tiburón en un cordel
Kaptajnens frakke|Abrigo del capitán
Fanget!|¡Atrapado!
Alle evner er åbne|Todas las habilidades están abiertas
Evner på højere rang|Habilidades de mayor rango
Vælg mellem de to veje|Elige entre los dos caminos
Vejens evne og ultimative|Habilidad y definitiva del camino
Test: Harpunjægeren|Prueba: la Arponera
Den første helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Du spiller med en testhelt, og intet bliver gemt. Du lander ved en flok, der står stille, til du slår.|La primera heroína de la parte 2. La figura es prestada hasta que esté la definitiva. Juegas con una heroína de prueba y no se guarda nada. Apareces junto a un grupo que no se mueve hasta que golpeas.
Svaret|La Respuesta
Klokkeskræmsel|Espantapájaros de campana
Støvsværmer|Enjambre de polvo
Vandbærer|Aguador
Kornkryb|Reptador del trigo
Drømmerest|Resto de un sueño
Det ligner de andre, til nogen larmer. Så lyser øjnene, og klokken slår tre slag og ét.|Se parece a los demás hasta que alguien hace ruido. Entonces se le encienden los ojos, y la campana da tres toques y uno.
Gå stille forbi, eller fæld det før det fjerde slag. Så når det ikke at kalde.|Pasa en silencio, o derríbalo antes del cuarto toque. Así no llega a llamar.
Små møl, der bærer søvnen rundt på vingerne.|Pequeñas polillas que llevan el sueño en las alas.
Støvet gør alle tunge i kroppen, også dens egne. Lok de andre ind i skyen.|El polvo vuelve pesado cualquier cuerpo, también los suyos. Atrae a los demás hacia la nube.
Den vander kornet med det sidste af havet. Den har glemt, at den må sætte krukken fra sig.|Riega el trigo con lo que queda del mar. Ha olvidado que puede dejar el cántaro.
Slå krukken i stykker, og gå så væk. Alt omkring den begynder at gro.|Rompe el cántaro y aléjate. Todo a su alrededor empieza a crecer.
Den bor nede mellem stråene og bider dem, der træder på dem.|Vive abajo, entre los tallos, y muerde a quien los pisa.
En drøm, som ingen vågnede fra.|Un sueño del que nadie despertó.
De sorte marker|Los campos negros
Gå stille. De er lige faldet i søvn.|Camina en silencio. Acaban de dormirse.
Nogen har redt op til flere, end der er kommet.|Alguien ha tendido más camas que gente ha llegado.
Her gemmer den alt det lys, den har slugt.|Aquí esconde toda la luz que se ha tragado.
Det, der gror i stilhed|Lo que crece en silencio
Klokken er væk, men den nåede at så noget. Gå ned, hvor havet løb hen.|La campana ya no está, pero alcanzó a sembrar algo. Baja adonde se fue el mar.
Søvngængernes lejr|El Campamento de los Sonámbulos
De slog telt. Så lagde de sig et andet sted|Montaron tiendas. Luego se acostaron en otro lugar
Møllen|El molino
Vingerne drejer. Der har ikke været korn i den i mange år|Las aspas giran. Hace muchos años que no entra grano
Markvogterens tårn|La torre del guarda del campo
Han holdt øje med kornet. Det holdt også øje med ham|Vigilaba el trigo. El trigo también lo vigilaba a él
I går stod de et andet sted|Ayer estaban en otro sitio
Den tomme gård|La granja vacía
Der er dækket op til fem. Kun den ene stol er slidt|La mesa está puesta para cinco. Solo una silla está gastada
Høstvognen|El carro de la cosecha
Halm, spader og en liste med navne|Paja, palas y una lista de nombres
Læet ved egen|El abrigo del roble
Her er ingen klokker. Du må gerne sukke|Aquí no hay campanas. Puedes suspirar
Rodens lomme|El Bolsillo de la Raíz
Den glemte kartoffelkælder|El sótano de papas olvidado
Under møllen|Bajo el molino
Stille regn|Lluvia callada
Regnen trommer på kornet og dækker dine skridt|La lluvia tamborilea en el trigo y tapa tus pasos
Bedet|El Lecho
Række efter række af små senge.|Filas y filas de camas pequeñas.
Stien med lygter|El Sendero de los Faroles
Sovesalen|El Dormitorio
Drivhuset|El Invernadero
Det store bed|El Gran Lecho
Lygtekælderen|El Sótano de los Faroles
Alt lys, der er blevet væk, er her.|Toda la luz que se ha perdido está aquí.
Rodtrappen|La Escalera de Raíces
Den slugte lygte|El Farol Tragado
Vejen er et hul fuldt af hav|El camino es un hoyo lleno de mar
Vandet løber væk, når Lodsen er faldet|El agua se retira cuando ha caído la Piloto
Høstdronningen|La reina de la cosecha
Alle kornkryb på markerne er hendes børn. Hun kender dem ikke fra hinanden.|Todos los reptadores de los campos son hijos suyos. No los distingue.
Markerne er stadig stille. Men nu er det kun kornet, der sover.|Los campos siguen en silencio. Pero ahora solo duerme el trigo.
Marken, som ingen høster|El campo que nadie cosecha
Tavs!|¡Silencio!
De vågner!|¡Se despiertan!
Krukken!|¡El cántaro!
Natsværmeren|La Polilla Nocturna
Gør det ondt? Er det snart forbi?|¿Duele? ¿Falta poco para que acabe?
Hvor mange senge? Hvor mange senge? Hvor mange senge?|¿Cuántas camas? ¿Cuántas camas? ¿Cuántas camas?
Hvem er du? Hvem er du? Hvem er du?|¿Quién eres? ¿Quién eres? ¿Quién eres?
Den henter spørgsmålene ud af munden på dem, der sover. Den har aldrig selv haft et.|Saca las preguntas de la boca de los que duermen. Nunca ha tenido una propia.
Når den slår tre slag og ét, så løb ind i lyset, før det fjerde.|Cuando dé tres campanadas y una más, corre a la luz antes de la cuarta.
Den Ældste Kande|La Jarra Más Antigua
Den bøjer sig og suger. Alt, der lyser, læner sig ind mod den.|Se inclina y succiona. Todo lo que brilla se inclina hacia ella.
Den slugte sin første lygte, før der var nogen, der tændte dem. Den er stadig sulten.|Se tragó su primer farol antes de que hubiera quien los encendiera. Todavía tiene hambre.
Sluk dens lygter én ad gangen. I mørke tør den ikke lukke låget.|Apaga sus faroles uno por uno. En la oscuridad no se atreve a cerrar la tapa.
Børnene sover igen. De snorker bare.|Los niños duermen otra vez. Solo roncan.
Du har støv på skuldrene. Det glimter.|Tienes polvo en los hombros. Brilla.
Jeg drømte om ingenting i nat. Det var dejligt.|Anoche no soñé con nada. Fue maravilloso.
Alle lygterne i lejren brænder klarere i aften. Er det dig?|Todos los faroles del campamento brillan más esta noche. ¿Es cosa tuya?
En plante, der spiser lys. Jeg troede ellers, jeg havde set det hele.|Una planta que come luz. Y yo que creía haberlo visto todo.
Hvem er du?|¿Quién eres?
Tre slag og ét|Tres campanadas y una
Tæt på, langt fra, tæt på. Løb så ind i lyset, før det fjerde slag|Cerca, lejos, cerca. Luego corre a la luz antes de la cuarta campanada
Alt lys på én gang|Toda la luz a la vez
Stil dig mellem strålerne, og gå ét skridt til siden|Ponte entre los rayos y da un paso a un lado
Hvert sjette slag drysser støv af vingerne ud foran dig, og fjenderne i skyen bliver langsomme.|Uno de cada seis golpes esparce polvo de alas delante de ti y ralentiza a los enemigos en la nube.
Vingeskæret|El Filo del Ala
Det fjerde slag|La Cuarta Campanada
Følehornet|La Antena
Den, der høster søvnen|La que siega el sueño
Støv på strengen|Polvo en la cuerda
Lygten, der blev slugt|El farol que fue tragado
Ét|Uno
To|Dos
Tre|Tres
En slugt lygte|Un farol tragado
Slukket|Apagado
Mørkt|Oscuridad
Lyset beskytter den|La luz la protege
Ja.|Sí.
Et barn, der sover|Un niño dormido
Er der noget under min seng?|¿Hay algo debajo de mi cama?
Ikke endnu.|Todavía no.
Broder Aske, der sover|Hermano Aske, dormido
Kunne jeg have reddet dem?|¿Pude haberlos salvado?
Én af dem.|A uno de ellos.
Det tredje fugleskræmsel er tomt. Der ligger kun lidt blåt støv i halmen.|El tercer espantapájaros está vacío. Solo hay un poco de polvo azul en la paja.
Brok, der sover|Brok, dormido
Sagde min bror noget?|¿Dijo algo mi hermano?
Han spurgte, om du levede.|Preguntó si vivías.
Sylve|Sylve
Støv på læberne|Polvo en los labios
Tal med Edda i lejren|Habla con Edda en el campamento
Klokken nåede at så noget, før den forsvandt.|La campana sembró algo antes de desaparecer.
Børnene talte i søvne i nat. Alle sammen, på samme tid. De stillede spørgsmål.|Anoche los niños hablaron dormidos. Todos, al mismo tiempo. Hacían preguntas.
I morges havde de blåt støv på læberne. Det har jeg også. Jeg kan ikke huske, hvad jeg spurgte om. Det er det værste ved det.|Esta mañana tenían polvo azul en los labios. Yo también. No recuerdo qué pregunté. Eso es lo peor.
Spørgsmål, der ikke var til dig|Preguntas que no eran para ti
Luk øjnene på de tre store fugleskræmsler på De sorte marker|Cierra los ojos de los tres grandes espantapájaros en los campos negros
Stort fugleskræmsel|Gran espantapájaros
De gemmer på det, lejren spurgte om i søvne.|Guardan lo que el campamento preguntó dormido.
Den kom også til mig i nat. Jeg havde ikke noget at spørge om. Det fik jeg svar på af dig.|Anoche también vino a mí. No tenía nada que preguntar. La respuesta ya me la habías dado tú.
Jeg skulle have hørt det af dig.|Debí haberlo oído de ti.
Gartneren|La Jardinera
Find den, der passer markerne|Encuentra a quien cuida los campos
Nogen har redt op til alle dem, der sover.|Alguien ha tendido camas para todos los que duermen.
Væk de tre sovende|Despierta a los tres durmientes
En sovende|Alguien que duerme
De vågner ikke af sig selv.|No se despiertan solos.
De fryser ikke.|No tienen frío.
Jo, de drømmer. Om det, de spurgte om.|Sí, sueñan. Con lo que preguntaron.
Jeg har tegnet markerne, sådan som du fortalte om dem. Lygter på række, og en lys plet i midten.|He dibujado los campos tal como me los contaste. Faroles en fila, y una mancha clara en el centro.
Nede fra jorden ligner det marker. Ser man det oppefra, er det et fyr.|Desde el suelo parecen campos. Visto desde arriba, es un faro.
Og stjernen over porten, den jeg ikke har givet et navn. Den er blevet større.|Y la estrella sobre la puerta, la que no he nombrado. Se ha hecho más grande.
Tænd ilden i Drivhuset, og hold den i gang, til Natsværmeren kommer|Enciende el fuego en el Invernadero y mantenlo vivo hasta que llegue la Polilla Nocturna
Ildstedet i Drivhuset|El hogar del Invernadero
Et møl kan ikke lade en ild være i fred.|Una polilla no puede dejar un fuego en paz.
Jeg har talt på klokken hele natten. Tre slag, og så ét. Det er ikke en melodi. Det er en samtale.|He contado la campana toda la noche. Tres golpes, y luego uno. No es una melodía. Es una conversación.
“Er der nogen?” Tre ord. Det var det første, Lytteren sagde.|«¿Hay alguien ahí?» Tres palabras. Fue lo primero que dijo El que Escucha.
Og så ét ord til. “Ja.” Den svarer ikke os. Den svarer på et gammelt spørgsmål. Svaret har bare haft lang vej.|Y luego una palabra más. «Sí». No nos responde a nosotros. Responde a una vieja pregunta. La respuesta solo ha hecho un largo camino.
Fæld Natsværmeren i Det store bed|Derrota a la Polilla Nocturna en el Gran Lecho
Den henter spørgsmålene hos dem, der sover.|Recoge las preguntas de los que duermen.
Nogen hos jer spurgte, om der var nogen. Det har ingen andre spurgt mig om.|Alguien de ustedes preguntó si había alguien. Nadie más me lo ha preguntado.
Jeg gik med det samme. Der er langt.|Salí enseguida. Es lejos.
Det sidste fugleskræmsel|El último espantapájaros
Ét fugleskræmsel har stadig øjnene åbne. Det venter på ét spørgsmål, og det vil svare sandt.|Un espantapájaros sigue con los ojos abiertos. Espera una sola pregunta, y responderá la verdad.
Man kan også lukke dem.|También se pueden cerrar.
Spørg, hvor langt der er igen|Pregunta cuánto falta
Der går lang tid. Så siger det: “Ikke så langt, som der var.”|Pasa mucho tiempo. Luego dice: «No tan lejos como antes».
Øjnene går ud, men svaret bliver i dig: +15 % chance for sjældne fund, og dine evner er 6 % hurtigere klar, for altid.|Los ojos se apagan, pero la respuesta se queda en ti: +15 % de probabilidad de hallazgos raros, y tus habilidades se recargan un 6 % más rápido, para siempre.
Luk dets øjne|Ciérrale los ojos
Du lukker øjnene på det, ét ad gangen. Det når at sige det halve af et ord. Så er der mørkt over marken, og for første gang er det bare almindeligt mørke.|Le cierras los ojos, uno a uno. Llega a decir media palabra. Entonces se hace oscuro sobre el campo, y por primera vez es solo oscuridad corriente.
Almindeligt mørke: +8 % skade og +2 liv i sekundet for altid.|Oscuridad común: +8 % de daño y +2 de vida por segundo para siempre.
Klokken var et frø. Den drak havet for at vande noget, der gror under bunden.|La campana era una semilla. Bebió el mar para regar algo que crece bajo el fondo.
Den hører, hvad vi spørger om, når vi sover. Den svarer altid sandt.|Oye lo que preguntamos cuando dormimos. Siempre responde con la verdad.
Markerne bliver passet af en, der spurgte, hvor mange senge hun skulle rede.|De los campos cuida una mujer que preguntó cuántas camas debía hacer.
Set oppefra er markerne ikke marker. De er et fyr.|Vistos desde arriba, los campos no son campos. Son un faro.
“Er der nogen?” spurgte Lytteren engang. Det her er svaret. Det har haft lang vej.|«¿Hay alguien ahí?», preguntó una vez El que Escucha. Esta es la respuesta. Ha hecho un largo camino.
Det er på vej. Der er langt endnu, men ikke så langt, som der var.|Viene en camino. Todavía está lejos, pero no tanto como antes.
Lys på glas|Luz en un frasco
Der gror svampe dernede, der lyser, også når de er plukket. Skaf mig fire. Så slipper jeg for at købe olie til min lygte, og du slipper for at høre på mig.|Allá abajo crecen hongos que brillan, incluso después de cortarlos. Consígueme cuatro. Así no tendré que comprar aceite para mi farol, y tú no tendrás que escucharme.
En lyssvamp|Un hongo luminoso
Pluk lyssvampe|Recoge hongos luminosos
De lyser stadig. Den ene lyser ad mig, tror jeg.|Siguen brillando. Creo que uno me brilla a mí.
Den tungeste krukke|El cántaro más pesado
En af vandbærerne er dobbelt så stor som de andre. Den har båret i så lang tid, at krukken er groet fast. Nogen skal tage den af ryggen på den.|Uno de los aguadores es el doble de grande que los demás. Lleva tanto tiempo cargando que el cántaro se le ha pegado. Alguien tiene que quitárselo de la espalda.
Den, der aldrig satte fra sig|El que nunca lo soltó
Ler. Bare brændt ler. Jeg troede, at det var noget særligt. Det var det måske også.|Barro. Solo barro cocido. Creí que era algo especial. Quizás también lo era.
Ikke en lyd|Ni un ruido
En jæger, der larmer, er bare en, der går tur. Fæld fem klokkeskræmsler, før de når det fjerde slag. Så ved jeg, at du kan gå stille.|Quien caza haciendo ruido solo está de paseo. Derriba cinco espantapájaros de campana antes de su cuarto toque. Así sabré que sabes andar en silencio.
Fæld klokkeskræmsler, før de slår det fjerde slag|Derriba espantapájaros de campana antes de su cuarto toque
Fem. Jeg hørte ingenting. Det er det pæneste, jeg kan sige om nogen.|Cinco. No oí nada. Es lo más amable que puedo decir de alguien.
Silje|Silje
Hvisk. Nej, det gør ikke noget, hun hører det alligevel ikke.|Susurra. No, no importa, de todos modos no lo oye.
Jeg samler urter. Dernede hvor de andre sover, tør jeg ikke plukke.|Recojo hierbas. Allá abajo, donde duermen los demás, no me atrevo a cortar nada.
Hun skælder ud over, at jeg har ladet hende sove. Hele dagen. Det er det bedste, jeg har hørt.|Me regaña por haberla dejado dormir. Todo el día. Es lo mejor que he oído.
Hun spørger stadig om alt. Nu spørger hun bare mig.|Sigue preguntando por todo. Ahora solo me pregunta a mí.
Det rigtige svar|La respuesta correcta
Min søster ligger i et af bedene, og hun vil ikke vågne. Jeg har rusket i hende og råbt og sunget. Hun mumler det samme igen og igen.|Mi hermana está acostada en uno de los lechos y no quiere despertar. La he sacudido, he gritado y he cantado. Murmura lo mismo una y otra vez.
Jeg kan ikke høre, hvad det er. Jeg er for tæt på til at høre det.|No puedo oír qué es. Estoy demasiado cerca para oírlo.
Find ud af, hvad hun spurgte om. Og giv hende så et bedre svar end det, hun fik.|Averigua qué preguntó. Y luego dale una respuesta mejor que la que recibió.
Hun ligger i nærheden af møllen. Læg øret helt ned til munden.|Está tumbada cerca del molino. Acerca el oído a su boca.
Så bliver jeg siddende. Hun skal ikke ligge her alene.|Entonces me quedo aquí. No debe estar sola.
Hører du hende? Hun mumler stadig.|¿La oyes? Sigue murmurando.
Læg øret til Siljes søster|Acerca la oreja a la hermana de Silje
Siljes søster|La hermana de Silje
Hun mumler uden at åbne øjnene: “Kommer jeg til at savne hende hele livet?” Og så, med en anden stemme: “Ja.”|Murmura sin abrir los ojos: «¿La voy a extrañar toda la vida?» Y luego, con otra voz: «Sí».
Fortæl Silje, hvad hendes søster fik at vide|Cuéntale a Silje qué respuesta recibió su hermana
Vores mor døde i vinter. Så det var dét, hun spurgte om.|Nuestra madre murió este invierno. Así que eso fue lo que preguntó.
Det er jo sandt. Hvad skal jeg sige, der er bedre end sandt?|Pues es verdad. ¿Qué puedo decir que sea mejor que la verdad?
Ja, men ikke alene|Sí, pero no a solas
“Ja. Og det gør jeg også. Så er vi to om det.” Det hviskede jeg. Hun åbnede øjnene og spurgte, om der var mere suppe. Tag det her. Jeg fandt det i hendes seng, og ingen af os vil have det.|«Sí. Y yo también. Así seremos dos». Eso le susurré. Abrió los ojos y preguntó si quedaba más sopa. Toma esto. Lo encontré en su cama, y ninguna de las dos lo quiere.
Nej, det går over|No, ya se pasará
Jeg sagde, at det går over. Hun åbnede øjnene med det samme og sagde, at jeg lyver. Så skændtes vi, til hun græd, og så grinede hun. Det virkede. Tag det her, og gør aldrig sådan igen.|Le dije que ya se pasará. Abrió los ojos de inmediato y dijo que yo mentía. Discutimos hasta que lloró, y luego se rio. Funcionó. Toma esto, y no vuelvas a hacer algo así.
Lauge|Lauge
Sssh! Nej, tal bare. Du er alligevel en halv tone for lav.|¡Chist! No, habla, habla. De todos modos estás medio tono por debajo.
Jeg har stemt klokker i fyrre år. En ren tone er en ærlig tone. Det troede jeg.|Llevo cuarenta años afinando campanas. Un tono puro es un tono honesto. Eso creía yo.
Jeg har smidt gaffelen i dammen. Den sagde plask. Det var rent.|Tiré el diapasón al estanque. Hizo plaf. Eso fue puro.
Så de lyver ikke. Det gør det kun værre, det, de siger.|Así que no mienten. Eso solo hace peor lo que dicen.
Den falske tone|La nota falsa
Jeg stemmer klokker. Fugleskræmslerne herude har klokker på, og de påstår, at de aldrig lyver.|Afino campanas. Los espantapájaros de aquí llevan campanas, y ellas aseguran que nunca mienten.
En løgner kan høres. Der er altid én tone, der er falsk. Jeg har ledt i elleve år, og de er rene, hver eneste. Det kan ikke passe!|A un mentiroso se le oye. Siempre hay una nota falsa. Llevo once años buscando, y son puras, todas y cada una. ¡No puede ser!
Slå på tre af dem for mig. Dine ører er friske.|Golpea tres de ellas por mí. Tus oídos están frescos.
Her er min stemmegaffel. Hold den op til øret, og slå så på klokken.|Aquí tienes mi diapasón. Póntelo al oído y luego golpea la campana.
Elleve år. Så kan det vel vente til i morgen.|Once años. Supongo que puede esperar hasta mañana.
Slå blidt. Og hold gaffelen tæt på.|Golpea con suavidad. Y mantén el diapasón cerca.
Slå på de syngende klokker|Golpea las campanas que cantan
Syngende klokker|Campanas que cantan
Klokken synger klart. Gaffelen ved dit øre synger næsten det samme.|La campana canta con claridad. El diapasón en tu oído canta casi lo mismo.
Igen er der lidt imellem de to. Altid lige meget, og altid til samme side.|Otra vez hay una pequeña diferencia entre los dos. Siempre igual, y siempre hacia el mismo lado.
Tre klokker har samme rene tone. Kun gaffelen er for sig selv.|Tres campanas tienen la misma nota pura. Solo el diapasón va por su cuenta.
Fortæl Lauge, hvad du hørte|Cuéntale a Lauge lo que oíste
Nå? Sig det. Var der én? Bare én, der var falsk?|¿Y bien? Dilo. ¿Había una? ¿Solo una que fuera falsa?
Det er din stemmegaffel|Es tu diapasón
Giv mig den. Nej. Nej! Den har jeg stemt hver klokke i tre sogne efter. Elleve år. Så var det mig. Hør, hvor pænt de synger, når man lader være med at rette på dem. Tag min amulet. Den larmer heldigvis ikke.|Dámelo. No. ¡No! Con él he afinado todas las campanas de tres parroquias. Once años. Entonces era yo. Oye qué bonito cantan cuando uno deja de corregirlas. Toma mi amuleto. Por suerte no hace ruido.
De er alle sammen rene|Todas son puras
Alle sammen. Så er der ikke en løgn på hele marken. Jeg slog selv gaffelen mod knæet bagefter, bare for at høre noget, der var forkert. Og ved du hvad? Det var den. Det var min egen! Tag min amulet. Jeg må sidde lidt.|Todas. Entonces no hay ni una mentira en todo el campo. Después golpeé yo mismo el diapasón contra la rodilla, solo por oír algo que estuviera mal. ¿Y sabes qué? Era él. ¡Era el mío! Toma mi amuleto. Tengo que sentarme un rato.
Tal med hende|Habla con ella
Den ene lille står stadig tom.|La pequeña sigue vacía.
Læg dig ikke. Du ser træt ud, men læg dig ikke.|No te acuestes. Se te ve el cansancio, pero no te acuestes.
Træd ikke på dem. De er lige faldet i søvn.|No los pises. Acaban de dormirse.
Min mand sejlede ud med vores tre børn. Jeg spurgte, hvor mange senge jeg skulle rede. Den sagde fire. Den ene lille. Så jeg redte op.|Mi esposo se hizo a la mar con nuestros tres hijos. Pregunté cuántas camas debía tender. Me dijo que cuatro. Una de ellas pequeña. Así que las tendí.
Så skulle den bruge flere. Nu har jeg redt så mange, at jeg ikke kan tælle dem.|Luego hicieron falta más. Ahora he tendido tantas que no puedo contarlas.
Sover jeres børn tungt for tiden?|¿Sus niños duermen profundamente estos días?
Ja. Jeg vækker dem|Sí. Los voy a despertar
Jeg kommer tilbage|Volveré
Det er dit hjerte. Det kan man godt høre.|Es tu corazón. Se oye, ¿sabes?
Der er plads. Der er altid plads.|Hay lugar. Siempre hay lugar.
Den er ikke ond. Den er sulten.|No es mala. Tiene hambre.
Nej. Ikke endnu.|No. Todavía no.
Du rejser dig igen.|Te levantarás otra vez.
Det gjorde ondt. Ja.|Eso dolió. Sí.
De sovende er vågnet og gået hjem. Kun de fire første senge var aldrig blevet brugt.|Los durmientes han despertado y se han ido a casa. Solo las cuatro primeras camas no se habían usado nunca.
Svaret havde sagt, hvor mange Sylve skulle rede. Det havde aldrig sagt, at nogen kom.|La Respuesta le había dicho a Sylve cuántas tender. Nunca le dijo que alguien vendría.
Nu sidder hun ved bålet, og Gerda rækker hende en skål suppe uden at spørge om noget.|Ahora está sentada junto al fuego, y Gerda le da un plato de sopa sin preguntar nada.
Hør.|Escucha.
Tre slag. Og så ét.|Tres campanadas. Y luego una.
Den kommer ikke fra havet denne gang.|Esta vez no viene del mar.
Runa går fra kikkerten uden at tørre linsen af. Hun siger ikke noget. Hun peger på jorden.|Runa se aparta del telescopio sin limpiar la lente. No dice nada. Señala el suelo.
Alle ved bålet har to skygger. Kun den ene kommer fra ilden.|Todos junto al fuego tienen dos sombras. Solo una viene del fuego.
Der er langt endnu. Men der er ikke så langt, som der var.|Todavía está lejos. Pero no tanto como antes.
Langt mod nord står tårnet. Øjet er lukket. Noget løber ned fra det, og sneen smelter, hvor det falder.|Muy al norte se alza la torre. El ojo está cerrado. Algo corre por ella, y la nieve se derrite donde cae.
Langt mod nord løfter nogen hovedet i mørket. Og for første gang siger det noget med sine egne ord: “Er det til mig?”|Muy al norte, alguien levanta la cabeza en la oscuridad. Y por primera vez dice algo con sus propias palabras: «¿Es para mí?»
Kom fra De sorte marker|Vino de los campos negros
Jeg har sået noget bag muren. Gulerødder. Helt almindelige gulerødder.|He sembrado algo detrás del muro. Zanahorias. Zanahorias comunes y corrientes.
De siger ingenting. Jeg har lyttet hele morgenen.|No dicen nada. He escuchado toda la mañana.
Jeg har redt fire senge i mit telt. Det er bare en vane.|He tendido cuatro camas en mi tienda. Es solo una costumbre.
Akt 5 fra begyndelsen|Acto 5 desde el principio
Edda har støv på læberne|Edda tiene polvo en los labios
Luk øjnene på de tre store fugleskræmsler|Cierra los ojos de los tres grandes espantapájaros
Hold ilden i gang|Mantén vivo el fuego
Bossen i Det store bed|El jefe del Gran Lecho
Slutningen|El final
Det sidste fugleskræmsel, og det, der kommer|El último espantapájaros, y lo que viene después
Vragmand|Hombre del Naufragio
Lanternefisk|Pez Linterna
Ankerkravler|Reptador del Ancla
Vragkysten|La Costa de los Naufragios
Havet er gået. Skibene er blevet.|El mar se ha ido. Los barcos se han quedado.
Kaptajnens sidste kahyt|El Último Camarote del Capitán
Vragrøvernes lejr|El Campamento de los Raqueros
De venter på det næste skib. Det gør de aldrig længe|Esperan el próximo barco. Nunca esperan mucho
Galionshaven|El Jardín de los Mascarones
De blev savet af og stillet op. De ser stadig samme vej|Las serraron y las plantaron aquí. Siguen mirando hacia el mismo lado
Det tørre fyr|El Faro Seco
Det lyser over et hav, der ikke er der|Alumbra un mar que no está
Ankerkæden|La Cadena del Ancla
Bundet på bunden. Vandet kommer igen|Encadenados en el fondo. El agua volverá
Den åbne lastluge|La Escotilla Abierta
Skibet er væk. Lugen er her endnu|El barco ya no está. La escotilla sigue aquí
Fiskerens kutter|El Cúter del Pescador
Nettet er fuldt. Af sand|La red está llena. De arena
Den sidste pyt|El Último Charco
Her samler havet sig, når det er træt|Aquí se recoge el mar cuando está cansado
Hvalens bug|El Vientre de la Ballena
Den strandede ikke. Den tørstede.|No encalló. Murió de sed.
Mellem ribbenene|Entre las Costillas
Skibet i maven|El Barco en el Estómago
Flåden|La Flota
Ni skibe, der er kædet sammen til ét.|Nueve barcos encadenados en uno solo.
Kølgangen|El Pasaje de la Quilla
Kahytterne|Los Camarotes
Det nederste dæk|La Cubierta más Baja
Klokkens ror|El Timón de la Campana
Man går på havets bund. Alle skibene vender samme vej.|Se camina por el fondo del mar. Todos los barcos miran hacia el mismo lado.
Ni skibe, der er kædet sammen til ét. Kæden går ned.|Nueve barcos encadenados en uno solo. La cadena baja.
Den kom op for at trække vejret, og så var der ikke mere hav.|Subió a respirar, y entonces ya no quedaba mar.
Den lange ebbe|La larga bajamar
Der kom tre slag ude fra havet i nat. Og så ét.|Tres campanadas llegaron del mar esta noche. Y luego una.
Tidevandet|La marea
Vandet kommer|Viene el agua
Hold dig væk fra de røde render. Skibene løfter sig, mens det er her|Aléjate de los canales rojos. Los barcos se levantan mientras está aquí
Sidder fast|Se aferra
Skallen flyder væk!|¡El caparazón se va flotando!
Vandet er gået|El agua se ha ido
Det glimter på bunden. Skynd dig, før det synker ned|Algo brilla en el fondo. Date prisa, antes de que se hunda
I søvne!|¡Dormido!
Kornet viser vej|El trigo muestra el camino
Stå helt stille, så glimter kernerne på jorden mod noget, du ikke har fundet|No te muevas nada y los granos del suelo brillarán hacia algo que no has encontrado
Skallen er af!|¡Sin caparazón!
Lodsen|La Piloto
Du er kommet uden skib. Det er der ikke mange, der gør.|Has venido sin barco. No muchos lo hacen.
Hold kursen! Hold kursen, og hold op med at spørge!|¡Mantén el rumbo! ¡Mantén el rumbo y deja de preguntar!
Jeg har fået dem alle sammen i havn. Alle sammen!|Los llevé a todos a puerto. ¡A todos!
Hun spurgte om vej hundrede gange, og hundrede gange fik hun et svar, der passede.|Preguntó el camino cien veces, y cien veces le dieron una respuesta cierta.
Når havet står over gulvet, så følg lyset. Det går langsommere end dig.|Cuando el mar cubra el suelo, sigue la luz. Va más despacio que tú.
Skibsormen|El Gusano de Barco
Træet knager. Det er ikke skibet, der bevæger sig.|La madera cruje. No es el barco lo que se mueve.
Den har spist et helt skib indefra. Sømmene spyttede den ud.|Se comió un barco entero desde dentro. Los clavos los escupió.
Når den er gået gennem gulvet, så gå væk fra de røde ringe. Den kommer op i den sidste.|Cuando atraviese el suelo, aléjate de los círculos rojos. Sale por el último.
Lodsens kurs|El Rumbo de la Piloto
Gå med lyset. Prikkerne viser, hvor det er på vej hen|Camina con la luz. Los puntos muestran adónde va
Gennem kølen|A Través de la Quilla
Gå væk fra hver rød ring. Den kommer op i den sidste|Aléjate de cada círculo rojo. Sale por el último
Bliv ved med at gå. Ankrene falder, hvor du lige stod|No dejes de andar. Las anclas caen donde acababas de estar
Skibene kommer ét ad gangen. Gå hen, hvor det første lige er sejlet|Los barcos vienen de uno en uno. Ve adonde acaba de pasar el primero
Bådsmand Torleif|El contramaestre Torleif
Klokken, der svarede|La campana que respondió
Der er ingen knebel i vores klokke. I aftes ringede det alligevel.|Nuestra campana no tiene badajo. Anoche sonó de todos modos.
Vi ringede i aftes, som vi plejer. Da rebet hang stille, blev det ved med at ringe.|Anoche tocamos, como siempre. Cuando la cuerda quedó quieta, siguió sonando.
Hør. Tre slag, og så ét. Det kommer ude fra havet, og der hænger ingen klokke derude. Ysras klokke ligger på bunden, og den klinger dybere.|Escucha. Tres toques, y luego uno. Viene del mar, y allí no cuelga ninguna campana. La de Ysra está en el fondo, y suena más grave.
Maren var nede ved vandet i morges. Der var ikke noget vand.|Maren bajó a la orilla esta mañana. No había agua.
Det plejer at spørge dig hver morgen. Spurgte det i dag?|Suele preguntarte cada mañana. ¿Te preguntó hoy?
Du gav det kronen tilbage, og det holdt sin del af aftalen. Indtil i nat.|Le devolviste la corona, y cumplió su parte del trato. Hasta anoche.
Noget ude på havet svarer klokken.|Algo en el mar responde a la campana.
Hundrede stævne|Cien proas
Læs de tre skibsbøger på Vragkysten|Lee los tres cuadernos de bitácora en la Costa de los Naufragios
En skibsbog|Un cuaderno de bitácora
Tæt tåge. Kaptajnen råbte og spurgte om vej. Noget svarede: Ligeud. Det passede. Der var vand nok hele vejen.|Niebla espesa. El capitán gritó y preguntó el camino. Algo respondió: Todo recto. Era cierto. Hubo agua suficiente hasta el final.
Styrmanden spurgte, om vi nogensinde ser land igen. Den sagde ja. Vi ser det hver dag. Vi kan bare ikke komme fra borde.|El piloto preguntó si volveríamos a ver tierra. Dijo que sí. La vemos cada día. Solo que no podemos desembarcar.
Ingen storm. Ingen skær. Hvorfor vender alle skibene samme vej?|Ni tormenta ni arrecifes. ¿Por qué todos los barcos miran hacia el mismo lado?
Fire. Den ene er lille.|Cuatro. Uno es pequeño.
De er ikke forlist. De er sejlet hertil. Hundrede skibe, og hvert eneste peger på klokken.|No naufragaron. Navegaron hasta aquí. Cien barcos, y todos apuntan a la campana.
Spørg den ikke om noget. Heller ikke for sjov.|No le preguntes nada. Ni en broma.
Skibene ved, hvem der kaldte på dem.|Los barcos saben quién los llamó.
Fæld Bådsmand Torleif ved landgangen til Flåden|Derrota al contramaestre Torleif en la pasarela de la Flota
Er min vagt forbi?|¿Terminó mi guardia?
Tak. Jeg har spurgt i tres år.|Gracias. Llevo sesenta años preguntándolo.
Han vogter landgangen til Flåden.|Vigila la pasarela de la Flota.
De falske fyr|Los falsos faros
Sluk de tre fyr i Flåden|Apaga los tres faros de la Flota
Et falsk fyr|Un falso faro
Lad dem brænde! Der er flere på vej ind.|¡Déjalos arder! Hay más en camino.
Jeg har fået hvert eneste skib sikkert i havn. Spørg dem selv.|Llevé cada barco sano y salvo a puerto. Pregúntales.
Det her er ikke støbt. Se. Der er årer i det.|Esto no está fundido. Mira. Tiene venas.
Ingen har hængt den klokke op. Den er groet.|Nadie colgó esa campana. Creció.
Fyrene viser flere skibe vej hertil.|Los faros guían más barcos hasta aquí.
Mellem to slag|Entre dos toques
Hold ankerspillet, og hold stand, mens havet vælter ind|Sujeta el molinete y resiste mientras entra el mar
Ankerspillet|El molinete
Jeg så det herfra. Havet kom ind som en mur, og så løb det ned.|Lo vi desde aquí. El mar entró como un muro, y luego se fue hacia abajo.
Lige under klokken er der et hul, og alt vandet forsvinder i det. Et helt hav. Hvad i alverden er så tørstigt?|Justo debajo de la campana hay un agujero, y toda el agua desaparece en él. Un mar entero. ¿Qué puede tener tanta sed?
Kun ankeret holder Flåden, når vandet kommer.|Solo el ancla sujeta la Flota cuando llega el agua.
Fæld Lodsen ved klokken|Derrota a la Piloto junto a la campana
Jeg spurgte kun om én ting. Hvordan får jeg dem alle sammen sikkert i havn?|Solo pregunté una cosa. ¿Cómo los llevo a todos a salvo a puerto?
Den løj ikke. Her ligger de. Ikke ét af dem er sunket. Var det min skyld?|No mintió. Aquí están. Ni uno solo se hundió. ¿Fue culpa mía?
Nej.|No.
Klokken falder, og havet kommer hjem. Nu går det ud og ind igen, som et hav skal. Men nede i hullet, hvor vandet løb hen, er der lys.|La campana cae y el mar vuelve a casa. Ahora va y viene otra vez, como debe hacer un mar. Pero abajo, en el agujero por donde se fue el agua, hay luz.
Så kunne jeg jo have ladet være.|Entonces podría no haberlo hecho.
Hun leder skibene derhen, hvor klokken kalder.|Lleva los barcos adonde llama la campana.
Lodsens bog|El libro de la Piloto
Hun skrev det hele ned. Hvert spørgsmål og hvert svar, hundrede skibe.|Lo anotó todo. Cada pregunta y cada respuesta, cien barcos.
Der sidder folk i hele landet og venter på at vide det. Nogle af svarene er slemme.|Por todo el país hay gente esperando saberlo. Algunas respuestas son terribles.
Læs bogen højt ved bålet|Leer el libro en voz alta junto al fuego
Det tager tre aftener. Nogle går, før du er færdig. Den fjerde aften er der færre lys i vinduerne, for der er ingen, de skal vise hjem mere. Senere hilser fremmede på dig ude i landene og siger tak.|Lleva tres noches. Algunos se van antes de que termines. La cuarta noche hay menos luces en las ventanas, porque ya no queda nadie a quien guiar a casa. Más tarde, por los caminos, gente desconocida te saluda y te da las gracias.
Tak fra hundrede huse: +10 % liv og +15 % guld for altid.|Gracias de cien hogares: +10 % de vida y +15 % de oro para siempre.
Lad havet få bogen|Dejar el libro al mar
Den synker langsomt. Hjemme siger du, at der ikke stod noget. Edda kan høre, når folk lyver. Hun nikker alligevel. Lysene i vinduerne bliver ved med at brænde.|Se hunde despacio. En casa dices que no decía nada. Edda oye cuando alguien miente. Aun así, asiente. Las luces de las ventanas siguen encendidas.
Det, du bærer alene: +10 % skade og +3 % kritisk chance for altid.|Lo que cargas en silencio: +10 % de daño y +3 % de probabilidad de crítico, para siempre.
En klokke ude på havet svarer lejrens. Den slår tre slag og så ét.|Una campana en el mar responde a la del campamento. Da tres toques, y luego uno.
Den, der svarer, taler sandt. Skibene fik præcis det, de spurgte om.|Quien responde dice la verdad. Los barcos recibieron justo lo que pidieron.
Skibsbøgerne|Los cuadernos de bitácora
Klokken på havet er ikke støbt. Der er årer i den. Den er groet.|La campana del mar no está fundida. Tiene venas. Creció.
Havet løb ned i et hul under klokken. Nede i hullet er der lys.|El mar se fue por un agujero bajo la campana. Al fondo del agujero hay luz.
Kokken fra Haabet|El cocinero del Esperanza
Der går en kok rundt derude med halvdelen af en kabys på ryggen. Han hed Vilhelm, og han lavede den bedste suppe på kysten.|Por ahí anda un cocinero con media cocina de barco a la espalda. Se llamaba Vilhelm, y hacía la mejor sopa de la costa.
Han ville ikke have brudt sig om at se sig selv sådan. Gør det hurtigt.|No le habría gustado verse así. Hazlo rápido.
Kok Vilhelm|El cocinero Vilhelm
Han havde en grydeske i støvlen. Den hænger over min dør nu.|Llevaba un cucharón en la bota. Ahora cuelga sobre mi puerta.
Grå guld|Oro gris
Der ligger en hval på Vragkysten, og inde i den ligger der noget, der dufter så godt, at konger har solgt slotte for det.|En la Costa de los Naufragios hay una ballena, y dentro hay algo que huele tan bien que hubo reyes que vendieron castillos por ello.
Det ser forfærdeligt ud. Tag alt det, du kan finde. Hold vejret imens.|Tiene un aspecto horrible. Toma todo lo que encuentres. Y aguanta la respiración.
En klump ambra|Un trozo de ámbar gris
Find ambra i Hvalens bug|Encuentra ámbar gris en el Vientre de la Ballena
Puha. Ja. Det er den ægte vare. Du skal bade, før du går hen til de andre.|Uf. Sí. Es auténtico. Date un baño antes de acercarte a los demás.
Vandet er kommet tilbage! Min bror står i det til livet og griner.|¡Ha vuelto el agua! Mi hermano está metido hasta la cintura, riéndose.
Hundrede skibe. Og hun kendte dem alle ved navn.|Cien barcos. Y los conocía a todos por su nombre.
Spiste den et helt skib? Hvad gjorde den af sømmene?|¿Se comió un barco entero? ¿Y qué hizo con los clavos?
Eskild|Eskild
Du har tørre støvler på! Kommer du oppe fra land?|¡Llevas las botas secas! ¿Vienes de tierra firme?
Kaptajnen sagde, at jeg skulle blive ved skibet. Så det gør jeg.|El capitán me dijo que me quedara junto al barco. Y eso hago.
Sand. Rigtigt sand, der er varmt. Det havde jeg glemt.|Arena. Arena de verdad, calentita. Se me había olvidado.
Jeg er stadig tolv. Men i morges havde jeg fået en bumse!|Sigo teniendo doce años. ¡Pero esta mañana me salió un grano!
Er der andre børn der, hvor du bor? Hvad leger de?|¿Hay más niños donde vives? ¿A qué juegan?
Tolv år|Doce años
Jeg spurgte engang, hvor længe man er tolv. Det var bare for sjov. Der var en, der svarede: "Så længe du bliver her."|Una vez pregunté cuánto tiempo se tienen doce años. Era solo una broma. Alguien respondió: «Mientras te quedes aquí».
Det er tres år siden. De andre blev gamle, og jeg vaskede dækket.|Hace sesenta años de eso. Los demás envejecieron, y yo fregaba la cubierta.
Jeg tror godt, jeg må gå nu. Men jeg har ikke gået på land i så lang tid. Går du med?|Creo que ya puedo irme. Pero hace tanto que no piso tierra. ¿Vienes conmigo?
Jeg skal bare have min pibe! Den ligger i kisten. Så går vi.|¡Solo necesito mi silbato! Está en el cofre. Y nos vamos.
Det gør ikke noget. Jeg er her jo i morgen også.|No pasa nada. Mañana también estaré aquí.
Er du klar? Jeg har aldrig været mere klar.|¿Vamos? Nunca he estado más listo.
Mine fødder er tunge! Mærk selv. Er det sådan, det er at blive ældre? Tag min kniv. Kaptajnen sagde, at jeg fik den, når jeg blev stor.|¡Me pesan los pies! Toca. ¿Así es hacerse mayor? Toma mi cuchillo. El capitán dijo que sería mío cuando fuera grande.
En skibskiste|Un cofre de marinero
Hent Eskilds pibe i skibskisten|Saca el silbato de Eskild del cofre de marinero
En fløjte af ben, og et stykke papir med tolv streger på. Under dem står der: igen, igen, igen.|Un silbato de hueso y un trozo de papel con doce rayas. Debajo dice: otra vez, otra vez, otra vez.
Følg Eskild op på land|Acompaña a Eskild a tierra firme
Der kommer nogen! Jeg løber ikke. Jeg står bare meget stille!|¡Viene alguien! No huyo. ¡Solo me quedo muy quieto!
Det dér er Haabet. Og det dér er Marie. Jeg kan dem alle sammen.|Ese es el Esperanza. Y ese es el Marie. Me los sé todos.
Man må ikke spørge om noget heroppe, vel? Er det dét? Hov.|Aquí arriba no se puede preguntar nada, ¿verdad? ¿Es eso? Ay.
Det lugter af græs! Kan du lugte det?|¡Huele a hierba! ¿Lo hueles?
Dorthea|Dorthea
Undskyld. Du har vel ikke set et brev? Et lille et. Med blåt lak.|Perdona. ¿No habrás visto una carta? Una pequeña. Con lacre azul.
Han skrev et brev fra hvert skib, han sejlede med. Elleve skibe. Jeg har ti breve.|Escribió una carta desde cada barco en que navegó. Once barcos. Tengo diez cartas.
Nu har jeg elleve. De ligger i rækkefølge.|Ahora tengo once. Están en orden.
Jeg bliver her lidt endnu. Det er rart at sidde ved siden af hans skib.|Me quedo un poco más. Es agradable sentarse al lado de su barco.
Man kan godt være vred på en, man savner. Det går fint sammen.|Se puede estar enfadada con alguien a quien echas de menos. Las dos cosas van bien juntas.
Det ellevte brev|La undécima carta
Min mand sejlede i enogtyve år. Han skrev et brev til mig fra hvert skib, og han havde elleve skibe.|Mi marido navegó veintiún años. Me escribió una carta desde cada barco, y tuvo once barcos.
Jeg har ti breve. Det sidste skib ligger derovre, og jeg kan ikke få mig selv til at gå ind i hans kahyt.|Tengo diez cartas. El último barco está allí, y no me atrevo a entrar en su camarote.
Vil du hente det? Og læse det for mig? Mine øjne er ikke til den slags mere.|¿Me la traes? ¿Y me la lees? Mis ojos ya no están para esas cosas.
Skibet hedder Dorthea. Det var hans idé. Jeg syntes, det var for meget.|El barco se llama Dorthea. Fue idea suya. A mí me pareció demasiado.
Nej. Det er også mange år at vente på et brev. Et par dage mere gør ikke noget.|No. Son muchos años esperando una carta. Unos días más no importan.
Var der et brev? Du må gerne sige det, hvis der ikke var.|¿Había una carta? Puedes decírmelo si no la había.
Et brev med blåt lak|Una carta con lacre azul
Find brevet i kahytten på Dorthea|Encuentra la carta en el camarote del Dorthea
"Kære Dorthea. I nat spurgte jeg, om du sidder hjemme og venter på mig. Den sagde nej. Så ved jeg det. Pas godt på dig selv."|«Querida Dorthea. Anoche pregunté si estás en casa, esperándome. Dijo que no. Ahora ya lo sé. Cuídate mucho».
Læs brevet for Dorthea|Léele la carta a Dorthea
Du har det. Jeg kan se det på dig. Læs det for mig. Hele brevet, også hvis det er slemt.|La tienes. Se te nota. Léemela. La carta entera, aunque sea terrible.
Læs hele brevet|Leer la carta entera
Nej, siger den? Nej. Jeg sad ikke hjemme. Jeg var ude at lede efter ham! Hver eneste dag, i alle havne. Åh, din dumme mand. Det skulle du have spurgt om.|¿Dijo que no? No. No estaba en casa. ¡Había salido a buscarlo! Todos los días, en todos los puertos. Ay, hombre tonto. Eso es lo que tenías que haber preguntado.
Læs kun det første og det sidste|Leer solo el principio y el final
"Kære Dorthea. Pas godt på dig selv." Er det alt? Det ligner ham. Han var aldrig god til lange breve. Men du holdt en pause, dér i midten. Det gør ikke noget. Du mente det godt.|«Querida Dorthea. Cuídate mucho». ¿Eso es todo? Muy propio de él. Nunca se le dieron bien las cartas largas. Pero hiciste una pausa, ahí en medio. No importa. Lo hiciste con buena intención.
Børge|Børge
Rør ikke ved damerne! De er talt.|¡No toques a las damas! Están contadas.
Galionsfigurer. Fireogtredive af dem. Folk giver gode penge for et ansigt.|Mascarones de proa. Treinta y cuatro. La gente paga bien por una cara.
Hun står, hvor hun skal. Jeg har bundet hende. For en sikkerheds skyld.|Está donde debe. La he atado. Por si acaso.
De vender sig stadig om natten. Alle sammen samme vej. Jeg er holdt op med at rette på dem.|Siguen girándose de noche. Todas hacia el mismo lado. Ya no las enderezo.
Jeg har tænkt på noget. Måske er de ikke til salg.|He estado pensando. Quizá no estén en venta.
Damen, der gik|La dama que echó a andar
Jeg samler galionsfigurer. Saver dem af, sætter dem på række, sover godt om natten. Fireogtredive damer.|Colecciono mascarones de proa. Los sierro, los pongo en fila y duermo bien. Treinta y cuatro damas.
I morges var der treogtredive, og der går spor herfra. Store spor. Jeg er skrothandler, jeg er ikke dum. Træ går ikke.|Esta mañana había treinta y tres, y de aquí salen huellas. Huellas grandes. Soy chatarrero, no tonto. La madera no camina.
Find hende. Og find ud af, hvem der har taget hende.|Encuéntrala. Y averigua quién se la llevó.
Hun har et blåt tørklæde og en revne i kinden. Man kan ikke tage fejl.|Lleva un pañuelo azul y tiene una grieta en la mejilla. No hay pérdida.
Nej, nej. Det er jo også bare et stykke træ. Det siger jeg også til mig selv.|No, no. Solo es un trozo de madera. Eso me digo yo también.
Er hun fundet? Jeg har talt de andre tre gange, mens du var væk.|¿Ha aparecido? He contado a las otras tres veces mientras no estabas.
Der er hun jo! En krabbe? Med min dame på ryggen? Så er det, fordi de alle sammen vil derhen. Mod den klokke. Tag det her. Det sad i hendes hånd, og jeg vil ikke have det liggende.|¡Ahí está! ¿Un cangrejo? ¿Con mi dama a cuestas? Entonces es que todos quieren ir allí. Hacia esa campana. Toma esto. Lo tenía en la mano, y no quiero tenerlo por aquí.
Følg sporene fra Børges galionsfigurer|Sigue las huellas desde los mascarones de Børge
Brede furer i sandet, og mellem dem et langt, lige slæb. Nogen har trukket noget tungt.|Surcos anchos en la arena y, entre ellos, un rastro largo y recto. Alguien ha arrastrado algo pesado.
En kvinde af træ står med ryggen til. Så rejser hun sig, og der er ben under hende.|Una mujer de madera te da la espalda. Entonces se levanta, y debajo de ella hay patas.
Den nye galionsfigur|El Nuevo Mascarón
Få galionsfiguren tilbage|Recupera el mascarón de proa
Skibsdreng fra Vragkysten|Grumete de la Costa de los Naufragios
Jeg er tretten nu! Det blev jeg i går. Den her er til dig, for den er blevet for lille til mig.|¡Ya tengo trece años! Los cumplí ayer. Esto es para ti, porque a mí ya me queda pequeño.
Maren lærer mig at dykke. Jeg må ikke spørge hende om mere end ti ting om dagen.|Maren me enseña a bucear. No puedo preguntarle más de diez cosas al día.
Jeg har fået en seng, der ikke gynger. Det er meget svært at sove i den.|Me han dado una cama que no se mece. Es muy difícil dormir en ella.
Der er en hund her! En rigtig hund!|¡Aquí hay un perro! ¡Un perro de verdad!
Ni. Men det er ikke det, du skulle have talt.|Nueve. Pero no es eso lo que debías contar.
Nej. De har ikke spist siden.|No. No han comido desde entonces.
Vandet kommer tilbage. Det siger ikke, hvor længe det bliver.|El agua volverá. No dice cuánto tiempo se quedará.
Hun er lige foran dig.|Está justo delante de ti.
Den døde af tørst.|Murió de sed.
Det dér er min kaptajns skib. Det er mindre, end jeg husker.|Ese es el barco de mi capitán. Es más pequeño de lo que recuerdo.
Jeg spurgte også engang. Jeg har fortrudt svaret, ikke spørgsmålet.|Yo también pregunté una vez. Lamento la respuesta, no la pregunta.
Eskild er flyttet ind|Eskild se ha instalado
Begyndelsen|El principio
Klokken svarer. Tal med Edda|La campana responde. Habla con Edda
Landet, tidevandet og skibsbøgerne|La región, la marea y las bitácoras
Ved landgangen til Flåden|En la pasarela de la Flota
De falske fyr i Kahytterne|Los falsos faros de los Camarotes
Hold ankerspillet|Sujeta el molinete
Bossen ved Klokkens ror|El jefe del Timón de la Campana
Controlleren er klar|Mando listo
Controlleren er koblet fra|Mando desconectado
Du kan styre på skærmen imens|Mientras tanto puedes usar la pantalla
Controller|Mando
Slå, tal og brug|Atacar, hablar y usar
Skift opgave|Cambiar de misión
Vælg|Elegir
Skift side|Cambiar de página
Forbundet:|Conectado:
Ikke forbundet. Tænd den, og tryk på en af dens knapper.|No está conectado. Enciéndelo y pulsa uno de sus botones.
Tryk på en knap|Pulsa un botón
Venstre pind går, og højre pind sigter.|El stick izquierdo mueve y el derecho apunta.
Vælg en handling, og tryk på den knap, du vil bruge.|Elige una acción y pulsa el botón que quieras usar.
Byt A med B og X med Y|Cambiar A por B y X por Y
Brug den, hvis knapperne gør det omvendte af det, der står.|Úsalo si los botones hacen lo contrario de lo que dicen.
Byt om på pindene|Intercambiar los sticks
Vibration i controlleren|Vibración del mando
Knapsymboler|Símbolos de los botones
Venstre pind|Stick izquierdo
Højre pind|Stick derecho
Gå og løb|Andar y correr
Peg, hvor du vil slå. Hold en evne nede imens for at sigte|Apunta a donde quieras golpear. Mantén pulsada una habilidad a la vez para apuntarla
Gå med venstre pind|Anda con el stick izquierdo
Hold en evneknap nede, og peg med højre pind. Evnen kommer, når du slipper|Mantén pulsado un botón de habilidad y apunta con el stick derecho. La habilidad sale al soltar
Slå med den her, lige før fjenden rammer. Så vakler den|Úsalo justo antes de que el enemigo golpee. Entonces se tambalea
Du er steget et niveau. Åbn dine evner, og vælg en|Has subido de nivel. Abre tus habilidades y elige una
En af dine evner kan nu virke på to måder. Åbn dine evner, og vælg|Una de tus habilidades puede actuar ahora de dos formas. Abre tus habilidades y elige
Åbn dine evner. Der er et valg, der venter på dig|Abre tus habilidades. Hay una elección esperándote
Her er du i sikkerhed. Tal med folk, og tag vejstenen ned igen|Aquí estás a salvo. Habla con la gente y vuelve a bajar por la Piedra de Viaje
Hvert syvende slag kaster et anker ned over den, du rammer.|Uno de cada siete golpes deja caer un ancla sobre el enemigo al que golpeas.
Kommer du under halvt liv, lukker en skal sig om dig i tre sekunder. Den er klar igen efter tyve.|Cuando bajas de la mitad de la vida, un caparazón se cierra a tu alrededor durante tres segundos. Vuelve a estar listo a los veinte.
Har du stået eller gået stille et øjeblik, rammer dit næste slag en ekstra gang, og fjenden svimler.|Tras un momento sin moverte o andando en silencio, tu siguiente golpe acierta una vez más y aturde al enemigo.
Hver fjerde fjende, du fælder, slår en klokke. Klangen rammer alle i nærheden og gør dem svimle.|Uno de cada cuatro enemigos que matas hace sonar una campana. El sonido golpea a todos los que están cerca y los aturde.
Hver tredje fjende, du fælder, efterlader et frø. Det springer ud, når den næste kommer for tæt på.|Uno de cada tres enemigos que matas deja una semilla. Estalla cuando el siguiente se acerca demasiado.
Når du ruller, bliver der et falsk lys tilbage. Det trækker fjenderne til sig, og så brister det.|Cuando ruedas, dejas atrás una luz falsa. Atrae a los enemigos y luego estalla.
Hver fjerde evne sender en bølge ud til alle sider og giver dig noget af din mana igen.|Una de cada cuatro habilidades lanza una ola hacia todos lados y te devuelve parte del maná.
Lodsens kniv|El Cuchillo de la Piloto
Ankeret, der aldrig kom op|El Ancla que nunca subió
Pejlestaven|La Vara de Sondeo
Kølens krumning|La Curva de la Quilla
Den sidste kurs|El Último Rumbo
Den, der fandt havn|El que encontró puerto
Sugesnablen|La Trompa Sedienta
Den udhulede skal|El Caparazón Hueco
Det falske fyr|El Faro Falso
Hætten fra havets bund|La Capucha del fondo del mar
Klokkens tunge|La Lengua de la Campana
Listesko|Zapatos Sigilosos
Gartnerens fingre|Los Dedos de la Jardinera
Kappen, der holder vejret|La Capa que contiene el aliento
Den sidste udkig|El Último Vigía
Han råbte, at der var land. Så blev der for meget af det.|Gritó que había tierra. Luego hubo demasiada.
Fyrpigen|La Niña del Faro
Hun holdt lyset tændt hver nat. Hun sagde aldrig til nogen, at det stod det forkerte sted.|Mantenía la luz encendida cada noche. Nunca le dijo a nadie que estaba en el lugar equivocado.
Ankerkongen|El Rey de las Anclas
Hvert skib, der sank, gav den et anker mere at bære.|Cada barco que se hundía le daba un ancla más que cargar.
Den våde brudgom|El Novio Empapado
Han sejlede hjem til sit bryllup. Nogen venter på ham i mosen.|Navegaba a casa para su boda. Alguien lo espera en la ciénaga.
Den, der vandede for meget|El que regaba demasiado
Den får besked på at stoppe, når marken siger til. Marken siger aldrig til.|Debe parar cuando el campo lo diga. El campo nunca lo dice.
Drømmen uden ejer|El Sueño sin Dueño
Den leder efter den, der drømte den. De skiltes på et godt sted.|Busca a quien lo soñó. Se separaron en un buen momento.
Den hvide sværm|El Enjambre Blanco
De fandt et lys, der ikke brændte dem. Nu passer de på det.|Encontraron una luz que no los quemaba. Ahora la protegen.
Den øverste rå|La Verga más Alta
Der er lys langs vejen på Vragkysten. Nogen har bygget huse af skibene.|Hay luces junto al camino en la Costa de los Naufragios. Alguien ha hecho casas con los barcos.
Vi spurgte, om der var land forude. Det var der. Jeg har gravet min løn ned ved ankeret.|Preguntamos si había tierra delante. La había. He enterrado mi paga junto al ancla.
Til den, der finder den her: Havet venter ikke på mig. Tag det, der ligger ved ankeret.|A quien encuentre esto: el mar no me espera. Toma lo que hay junto al ancla.
Kaptajnen siger, at klokken kalder os hjem. Jeg graver min ring ned ved ankeret, til jeg er sikker.|El capitán dice que la campana nos llama a casa. Entierro mi anillo junto al ancla hasta tener la certeza.
Kære mor. Jeg kan gå hele vejen hjem nu. Jeg skal bare hente det, jeg gemte ved ankeret.|Querida madre. Ahora puedo ir andando hasta casa. Solo me falta recoger lo que escondí junto al ancla.
Lydløst|Sin ruido
Skallen lukker sig|El caparazón se cierra
Ankeret står på dit lille kort|El ancla está en tu mapa pequeño
Kisten er groet til|El cofre está cubierto de algas
Den åbner sig, når vandet kommer|Se abrirá cuando venga el agua
Havet har åbnet kisten|El mar ha abierto el cofre
Den bliver ved med at være åben|Seguirá abierto
Det lå her endnu|Seguía aquí
Ingen har hentet det|Nadie vino a buscarlo
Klokkerne sover|Las campanas duermen
Gå helt stille hen til kisten. Så giver den mere|Acércate al cofre en silencio. Así dará más
Lysfrø|Semillas de luz
De flyver fra larm. Saml alle fem|Huyen del ruido. Reúne las cinco
Alle fem lysfrø|Las cinco semillas de luz
De slår rod i din hånd, og så er de væk|Echan raíces en tu mano y luego desaparecen
Klokkerne sover endnu|Las campanas siguen dormidas
Lodsens lampeglas|El vidrio de lámpara de la Piloto
Nektarkolben|El matraz de néctar
Alkymist|Alquimista
Kaster flasker, der reagerer med hinanden på jorden: ild tænder olie, og gift springer i luften. Hver tredje flaske er ild.|Lanza frascos que reaccionan entre sí en el suelo: el fuego prende el aceite y el veneno estalla. Uno de cada tres frascos es de fuego.
Ildkolbe|Frasco de fuego
En kolbe med ild. Den tænder olie og sprænger giftskyer.|Un frasco de fuego. Prende el aceite y hace estallar las nubes de veneno.
Tre kolber|Tres frascos
Du kaster tre kolber i en vifte.|Lanzas tres frascos en abanico.
Vedvarende ild|Fuego persistente
Ilden bliver liggende og brænder i fire sekunder.|El fuego se queda en el suelo y arde durante cuatro segundos.
Tre kolber i en vifte, og ilden bliver liggende efter dem alle.|Tres frascos en abanico, y todos dejan fuego en el suelo.
Giftsky|Nube de veneno
En sky af gift, der bliver hængende. Rammer du den med ild, springer den. Rammer du den med frost, bliver den til krystaller.|Una nube de veneno que se queda flotando. Si la alcanzas con fuego, estalla. Si la alcanzas con escarcha, se vuelve cristales.
Krybende tåge|Niebla reptante
Skyen er større og kryber selv efter fjenderne.|La nube es más grande y se arrastra sola tras los enemigos.
Hosteanfald|Ataque de tos
Fjender i skyen hoster og må stå stille igen og igen.|Los enemigos dentro de la nube tosen y tienen que pararse una y otra vez.
Den store sky kryber efter fjenderne, og de hoster i den.|La gran nube se arrastra tras los enemigos, y dentro de ella tosen.
Frostkolbe|Frasco de escarcha
En kolbe med frost. Den gør fjenderne stive af kulde et øjeblik og derefter langsomme.|Un frasco de escarcha. Deja tiesos a los enemigos un momento y luego los ralentiza.
Glasskår|Esquirlas de vidrio
Kolben splintres, og ti skår flyver ud til alle sider.|El frasco se hace añicos, y diez esquirlas salen volando en todas direcciones.
Rimtæppe|Manto de escarcha
Jorden bliver liggende frossen i fem sekunder.|El suelo queda congelado durante cinco segundos.
Skårene flyver ud til alle sider, og jorden bliver liggende frossen.|Las esquirlas salen volando en todas direcciones, y el suelo queda congelado.
Oliekolbe|Frasco de aceite
En pøl af olie, som fjenderne går langsomt i. Tænd den med ild.|Un charco de aceite que ralentiza a los enemigos. Préndelo con fuego.
Den store dunk|El bidón grande
Pølen er meget større og ligger længere.|El charco es mucho más grande y dura más.
Klæbrig olie|Aceite pegajoso
Fjenderne hænger fast i olien, og den brænder hårdere.|Los enemigos se quedan pegados en el aceite, y arde con más fuerza.
En stor pøl, som fjenderne hænger fast i.|Un gran charco en el que los enemigos se quedan pegados.
Stærkere bryg|Brebaje más fuerte
+7 % skade og +2 % brændende skade pr. rang.|+7 % de daño y +2 % de daño de quemadura por rango.
Fyrværkeri|Fuegos artificiales
En kasse med raketter. De finder selv fjenderne og tænder alt, de rammer.|Una caja de cohetes. Encuentran solos a los enemigos y prenden todo lo que alcanzan.
Kanonslag|Gran petardo
Til sidst springer hele kassen.|Al final estalla la caja entera.
Lang lunte|Mecha larga
Der er seks raketter mere i kassen.|Hay seis cohetes más en la caja.
Seks raketter mere, og til sidst springer hele kassen.|Seis cohetes más, y al final estalla la caja entera.
Syrebad|Baño de ácido
Syre, der æder rustningen. De, der bliver ramt, tager 18 % mere skade i fem sekunder.|Ácido que corroe la armadura. Los alcanzados reciben un 18 % más de daño durante cinco segundos.
Kongevand|Agua regia
De tager 30 % mere skade i stedet.|Reciben un 30 % más de daño en su lugar.
Syreregn|Lluvia ácida
Det regner med syre på stedet tre gange.|Llueve ácido en el sitio tres veces.
Kongevand regner ned tre gange.|Llueve agua regia tres veces.
Koncentrat|Concentrado
+4 % skade og +1,5 % kritisk chance pr. rang.|+4 % de daño y +1,5 % de probabilidad de crítico por rango.
De, der bliver ramt, er forgiftet i seks sekunder. Dør en af dem, springer smitten til tre andre.|Los alcanzados quedan envenenados durante seis segundos. Si uno muere, el contagio salta a otros tres.
Epidemi|Epidemia
Smitten springer også, mens de lever.|El contagio también salta mientras siguen vivos.
Bristefærdig|A punto de reventar
De smittede brister, når de dør, og rammer alle omkring sig.|Los infectados revientan al morir y golpean a todos los que tienen alrededor.
Smitten springer, mens de lever, og de brister, når de dør.|El contagio salta mientras viven, y revientan al morir.
Øvede fingre|Dedos expertos
+3 % angrebsfart og 1,5 % kortere ventetid pr. rang.|+3 % de velocidad de ataque y 1,5 % menos de recarga por rango.
Hærdet mave|Estómago curtido
+5 % liv og +4 rustning pr. rang.|+5 % de vida y +4 de armadura por rango.
Styrkebryg|Brebaje de fuerza
Du tømmer flasken i én slurk og kaster den efter den nærmeste. I otte sekunder gør du 22 % mere skade og løber hurtigere.|Vacías el frasco de un trago y se lo lanzas al enemigo más cercano. Durante ocho segundos haces un 22 % más de daño y corres más rápido.
Bjørneblod|Sangre de oso
Du tager også 25 % mindre skade, så længe brygget virker.|También recibes un 25 % menos de daño mientras dura el brebaje.
Kviksølv|Azogue
Du kaster også hurtigere, og dine evner er hurtigere klar.|También lanzas más rápido, y tus habilidades están listas antes.
Du tager mindre skade, kaster hurtigere, og dine evner er hurtigere klar.|Recibes menos daño, lanzas más rápido, y tus habilidades están listas antes.
Krudttønde|Barril de pólvora
En tønde krudt med tændt lunte. Rammer du den med ild, før den selv springer, slår den endnu hårdere.|Un barril de pólvora con la mecha encendida. Si lo alcanzas con fuego antes de que estalle solo, golpea aún más fuerte.
Pestkolbe|Frasco de peste
En tung, grøn tåge, der jager fjenderne og smitter alle, den rører.|Una niebla verde y densa que persigue a los enemigos e infecta a todo el que toca.
Pyroman|Pirómano
Læg olie og gift ud, og sæt ild til det hele. Dine reaktioner når længere ud.|Reparte aceite y veneno, y préndele fuego a todo. Tus reacciones llegan más lejos.
Tønder, flammer og store brag|Barriles, llamas y grandes explosiones
Kort lunte|Mecha corta
Du gør 12 % mere skade mod det, der brænder, og dine tre reaktioner er 25 % større.|Haces un 12 % más de daño a lo que arde, y tus tres reacciones son un 25 % más grandes.
Hele hylden|La estantería entera
I otte sekunder kaster du alt på hylden. Kolber med ild regner ned over fjenderne, og til sidst kommer det store brag.|Durante ocho segundos lanzas todo lo que hay en la estantería. Llueven frascos de fuego sobre los enemigos, y al final llega la gran explosión.
Skade mod brændende fjender|Daño a enemigos en llamas
Giftmester|Maestro del veneno
Smit den første, og lad resten klare sig selv. Forgiftede fjender er svage.|Infecta al primero y deja que el resto se haga solo. Los enemigos envenenados son débiles.
Gift, der breder sig af sig selv|Veneno que se extiende solo
Langsom gift|Veneno lento
Forgiftede fjender tager 10 % mere skade og slår 12 % svagere.|Los enemigos envenenados reciben un 10 % más de daño y golpean un 12 % más flojo.
Den grønne time|La hora verde
Tågen følger dig i otte sekunder. Alle, der kommer nær, bliver forgiftet, og til sidst bliver tågen til krystal og springer.|La niebla te sigue durante ocho segundos. Todo el que se acerca queda envenenado, y al final la niebla se vuelve cristal y estalla.
Skade mod forgiftede fjender|Daño a enemigos envenenados
Røgbombe|Bomba de humo
Knus en røgbombe for dine fødder lige før et slag. Fjenderne kan ikke se dig i røgen, og du løber hurtigere. Skud flyver tilbage.|Rompe una bomba de humo a tus pies justo antes de un golpe. Los enemigos no te ven en el humo, y corres más rápido. Los disparos salen rebotados.
Den store blanding|La gran mezcla
Alt, hvad du har i tasken, på én gang. Først frost, så gift, og til sidst ild.|Todo lo que llevas en la bolsa, de una vez. Primero escarcha, luego veneno y al final fuego.
Skrabet kolbe|Frasco rayado
Blyglas|Vidrio de plomo
Den sorte retort|La retorta negra
Flasken uden bund|El frasco sin fondo
Et øjeblik efter falder der en ildkolbe mere det samme sted.|Un momento después cae otro frasco de fuego en el mismo sitio.
Det plettede forklæde|El delantal manchado
Når en giftsky reagerer, bliver der en mindre sky tilbage.|Cuando una nube de veneno reacciona, deja una nube más pequeña.
Støvler med svedne såler|Botas de suelas chamuscadas
Når du ruller, taber du en pøl olie bag dig.|Cuando ruedas, dejas un charco de aceite detrás de ti.
Den sidste patients navneskilt|La placa del último paciente
Smitten springer til dobbelt så mange.|El contagio salta al doble de enemigos.
Flammehav!|¡Mar de llamas!
Brag!|¡Bum!
Krystal!|¡Cristal!
Træd et skridt tilbage. Nej, to.|Da un paso atrás. No, dos.
Hver eneste plante her står i mine bøger. Som gift.|Cada una de estas plantas está en mis libros. Como veneno.
Den svarede også mig. Den er meget præcis. Det er det værste ved den.|A mí también me respondió. Es muy precisa. Eso es lo peor que tiene.
Test: Alkymisten|Prueba: el Alquimista
Den anden helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Prøv at kaste ild på olie og på gift, og frost på gift. Du spiller med en testhelt, og intet bliver gemt.|El segundo héroe de la parte 2. La figura es prestada hasta que esté hecha la de verdad. Prueba a lanzar fuego al aceite y al veneno, y escarcha al veneno. Juegas con un héroe de prueba, y nada se guarda.
Skibet letter snart|El barco está por levantarse
Gå ind under det, når vandet er kommet|Métete debajo cuando haya llegado el agua
Sandet er tørt|La arena está seca
Muslingerne har lukket sig. Vandet kommer igen|Los mejillones se cerraron. El agua volverá
Vandet er på vej|El agua viene en camino
Bliv på bredden, til det er gået igen|Quédate en la orilla hasta que se retire
Muslingerne er åbne|Los mejillones están abiertos
Skynd dig, før sandet er tørt|Date prisa, antes de que la arena se seque
Fra Haabet|Del Esperanza
Hun sover|Está dormida
Hun hører dig|Te oye
Stå stille, til hun går videre|No te muevas hasta que siga caminando
En spire|Un brote
Stå helt stille ved den, til den tør komme op|Quédate a su lado sin moverte hasta que se anime a salir
Mand fra Haabet|Hombre del Esperanza
Ragna|Ragna
Ingeborg|Ingeborg
Kan du høre dem knage? De ligger ikke godt.|¿Los oyes crujir? No están bien acostados.
Et skib skal have vand under sig. Ellers glemmer det, hvad det er.|Un barco necesita agua debajo. Si no, olvida lo que es.
Jeg har mønterne i lommen. De er stadig våde. Det bliver de nok ved med.|Tengo las monedas en el bolsillo. Siguen mojadas. Supongo que así se quedarán.
Så du, hvor let det løftede sig? Femogtyve ton eg. Jeg byggede det godt.|¿Viste con qué facilidad se levantó? Veinticinco toneladas de roble. Lo construí bien.
Jeg tegner et nyt skib. Det skal have et bord, man kan spise ved, og ingen mønt.|Estoy dibujando un barco nuevo. Tendrá una mesa donde se pueda comer, y ninguna moneda.
Mønten under kølen|La moneda bajo la quilla
Jeg byggede de to skibe, der spærrer genvejene. Under kølen på hvert af dem slog jeg en sølvmønt fast, så de altid ville komme hjem.|Yo construí los dos barcos que cierran los atajos. Bajo la quilla de cada uno clavé una moneda de plata, para que siempre volvieran a casa.
De kom hertil i stedet, og jeg tror, det er mønterne, der holder på dem.|Vinieron a parar aquí, y creo que son las monedas las que los retienen.
Hver gang havet kommer, letter de et øjeblik. Så kan man nå ind under. Jeg er for gammel til at løbe. Er du?|Cada vez que llega el mar, se levantan un momento. Entonces se puede pasar por debajo. Yo ya no tengo edad para correr. ¿Y tú?
Vent på de tre slag og det ene. Når skibet letter, løber du. Når det synker igen, skal du være ude.|Espera las tres campanadas y la otra. Cuando el barco se levante, corres. Cuando vuelva a bajar, tienes que estar fuera.
Klogt. Jeg ville heller ikke kravle ind under noget, jeg selv har bygget.|Muy sensato. Yo tampoco me metería debajo de algo que construí yo misma.
Lyt efter klokken. Skibet letter, når vandet kommer, og ikke et øjeblik før.|Escucha la campana. El barco se levanta cuando llega el agua, y ni un momento antes.
To mønter. Den ene har min fars tandmærker, for han stolede aldrig på sølv. Tag den her. Den sad på roret af det første skib, jeg byggede. Det kom altid hjem.|Dos monedas. Una tiene las marcas de los dientes de mi padre, porque nunca se fio de la plata. Toma esto. Estaba en el timón del primer barco que construí. Ese siempre volvió a casa.
En sølvmønt|Una moneda de plata
Hent sølvmønterne under de to skibe, mens havet løfter dem|Recoge las monedas de plata de debajo de los dos barcos mientras el mar los levanta
Mønten sidder løst. Den falder ned i din hånd, som om den har ventet.|La moneda está floja. Cae en tu mano como si te hubiera estado esperando.
Den anden mønt er varm. Over dig knager hele skibet, og så lyder det næsten som en sang.|La segunda moneda está tibia. Sobre ti cruje todo el barco, y luego casi suena como una canción.
Nikolaj|Nikolaj
Stå stille et øjeblik. Nej, gå bare. Den var alligevel tom.|No te muevas un momento. No, sigue. De todos modos estaba vacío.
Muslingerne åbner sig, når havet lige er gået. Så lukker de igen og siger ikke mere den dag.|Los mejillones se abren cuando el mar acaba de retirarse. Después se cierran y no dicen nada más ese día.
Hun græd. Så spurgte hun, hvorfor jeg lugtede af krabbe.|Lloró. Después me preguntó por qué olía a cangrejo.
Hun har den på, når hun fodrer hønsene. Jeg har aldrig set noget så fint.|Se lo pone para dar de comer a las gallinas. Nunca he visto nada tan bonito.
Fjorten år for sent|Catorce años tarde
Da jeg friede, lovede jeg min kone en perlekæde. Det er fjorten år siden. Hun siger, at hun har glemt det. Det siger hun, hver gang vi ser en perlekæde.|Cuando le pedí matrimonio a mi esposa, le prometí un collar de perlas. Hace catorce años de eso. Ella dice que ya lo olvidó. Lo dice cada vez que vemos un collar de perlas.
Der ligger perler i renderne, lige når havet har trukket sig tilbage. Muslingerne står åbne, til sandet er tørt.|Hay perlas en los canales, justo cuando el mar se ha retirado. Los mejillones siguen abiertos hasta que la arena se seca.
Mit knæ kan ikke løbe om kap med et hav. Kan dine?|Mis rodillas no pueden correr contra un mar. ¿Las tuyas sí?
Stil dig på bredden, og vent på vandet. Når det er gået, har du et kvart minut.|Ponte en la orilla y espera el agua. Cuando se haya ido, tienes un cuarto de minuto.
Fjorten år er heller ikke så meget. Det siger hun også selv.|Catorce años tampoco son tantos. Ella misma lo dice.
Var du i renden, før sandet tørrede? Det er hele hemmeligheden.|¿Estabas en el canal antes de que se secara la arena? Ese es todo el secreto.
Fem! Så er der også til låsen. Hun kommer til at sige, at det ikke var nødvendigt. Og så kommer hun til at tage den på. Den her er fra mig. Den lå i en musling, der var alt for stor.|¡Cinco! Así alcanza también para el broche. Va a decir que no hacía falta. Y después se lo va a poner. Esto es de mi parte. Estaba en un mejillón demasiado grande.
En åben musling|Un mejillón abierto
Saml perler i renderne, lige når havet er gået|Junta perlas en los canales justo después de que se retire el mar
En musling så stor som en hånd. Perlen er lun, som om nogen lige har sluppet den.|Un mejillón tan grande como una mano. La perla está tibia, como si alguien la acabara de soltar.
Karen|Karen
Spørg mig ikke om noget. Jeg har fået nok af svar.|No me preguntes nada. Ya tuve suficientes respuestas.
Man kan få lov at spørge om alt herude. Det er derfor, man skal lade være.|Aquí se puede preguntar por todo. Por eso mismo no hay que hacerlo.
Tre køer og en båd. Han har også skrevet, hvem der skylder ham penge. Det er kun mig.|Tres vacas y un bote. También anotó quién le debe dinero. Solo yo.
Jeg spurgte aldrig, hvad der lå i kisten. Det var det eneste spørgsmål, jeg manglede.|Nunca pregunté qué había en el cofre. Era la única pregunta que me faltó.
Tre svar og tre kister|Tres respuestas y tres cofres
Jeg spurgte stemmen ude ved klokken, om min far havde efterladt mig noget. "Ja," sagde den.|Le pregunté a la voz, allá junto a la campana, si mi padre me había dejado algo. «Sí», dijo.
Det ligger i en kiste, og der er tre. Jeg spurgte, om der er et anker ved den rigtige. "Ja." Om der brænder en lygte ved den. "Nej." Om der er noget farligt i de andre. "Ikke for mig."|Está en un cofre, y hay tres. Pregunté si hay un ancla junto al correcto. «Sí». Si arde un farol a su lado. «No». Si hay algo peligroso en los otros. «Para mí no».
Så gik jeg. Vil du se efter?|Entonces me fui. ¿Vas a ver?
Et anker og ingen lygte. Den lyver aldrig. Det er det, der er så trættende ved den.|Un ancla y ningún farol. Nunca miente. Eso es lo que cansa de ella.
Så lader vi den stå. Far har også ventet længe på mig.|Entonces lo dejamos ahí. Mi padre también me esperó mucho tiempo.
Et anker ved kisten, og ingen lygte. Husk, at den mente begge dele.|Un ancla junto al cofre, y ningún farol. Recuerda que se refería a las dos cosas.
En gældsbog! Han skyldte for tre køer og en båd. Den sagde, at han havde efterladt mig noget. Det passer jo! Men se, der var pakket noget ind i hans tørklæde. Tag det. Jeg beholder tørklædet.|¡Un libro de deudas! Debía tres vacas y un bote. La voz dijo que me había dejado algo. ¡Pues es verdad! Pero mira, había algo envuelto en su pañuelo. Llévatelo. Yo me quedo con el pañuelo.
En gammel kiste|Un cofre viejo
Find den rigtige af de tre kister ud fra svarene|Encuentra cuál de los tres cofres es el correcto según las respuestas
Et anker, og ingen lygte. Kisten er ikke låst. Indeni ligger en tyk bog og et tørklæde.|Un ancla, y ningún farol. El cofre no tiene llave. Dentro hay un libro grueso y un pañuelo.
Både et anker og en lygte. Kisten er tom, men noget har ligget og ventet ved den.|Un ancla y también un farol. El cofre está vacío, pero algo estaba esperando a su lado.
Her er kun lygten. Den er tændt af nogen, der gerne vil have besøg.|Aquí solo está el farol. Lo encendió alguien que quiere tener visitas.
Magda|Magda
Kom ind i lyset. Så kan jeg se, om du trækker vejret.|Ven a la luz. Así veo si respiras.
Min far passede fyret. Nu er han gået ned til markerne for at sove, siger mor. Han kan sove fra alt.|Mi padre cuidaba el faro. Ahora ha bajado a los campos a dormir, dice mamá. Duerme pase lo que pase.
Jeg tænder lygten hver aften. I går kom der én til. Han takkede og gik videre.|Enciendo el farol todas las noches. Ayer vino uno más. Dio las gracias y siguió su camino.
Der er ingen, der går i ring dernede mere. Jeg har set på sporene.|Ya nadie camina en círculos allá abajo. Miré las huellas.
De tre fra Haabet|Los tres del Esperanza
Tre mænd fra Haabet går rundt i ring derude. De leder efter land, og hver gang de ser et lys, følger de det. Det har altid været det forkerte.|Tres hombres del Esperanza caminan en círculos por allá. Buscan tierra, y cada vez que ven una luz, la siguen. Siempre ha sido la equivocada.
Tag min lygte. De går efter den, hvis du går, så de kan følge med. Før dem op til græsset.|Toma mi farol. Lo seguirán si caminas a su paso. Llévalos hasta la hierba.
Husk vandet. De er druknet én gang.|Cuidado con el agua. Ya se ahogaron una vez.
Hold den højt. Og vend dig om en gang imellem. Det gør man, når man har nogen med.|Mantenlo en alto. Y date la vuelta de vez en cuando. Es lo que se hace cuando se va con alguien.
Så går jeg selv, når benene vil. Det har jeg sagt i en uge.|Entonces iré yo cuando las piernas quieran. Llevo una semana diciéndolo.
Står de stille, kan de ikke se lygten. Gå tilbage, så kommer de.|Si se detienen, es que no ven el farol. Vuelve atrás y vendrán.
Jeg så lyset hele vejen herfra. Tre mand bag det, og så ingen. Nu ved de, hvordan det er at komme hjem. Giv mig dit våben, så sliber jeg det. Det har jeg lært af at pudse glas.|Vi la luz desde aquí todo el camino. Tres hombres detrás, y luego ninguno. Ahora saben lo que es volver a casa. Dame tu arma y te la afilo. Lo aprendí puliendo vidrio.
Før de tre druknede op til græsset med lygten|Lleva a los tres ahogados hasta la hierba con el farol
Et lys. Et rigtigt lys.|Una luz. Una luz de verdad.
Først er der sand, og så er der græs. Det sagde min mor altid.|Primero hay arena, y luego hay hierba. Mi madre siempre lo decía.
Hvor er lyset?|¿Dónde está la luz?
Den første tager støvlerne af. Så de to andre. De går ud i græsset, og ingen af dem vender sig om.|El primero se quita las botas. Luego los otros dos. Se adentran en la hierba, y ninguno mira atrás.
Knud|Knud
Tal sagte. Hun sover. Hun går også, men hun sover.|Habla bajito. Está dormida. También camina, pero está dormida.
Min kone går i søvne. Jeg satte klokker på døren. Hun tog dem af og lagde dem pænt på bordet.|Mi esposa camina dormida. Puse campanitas en la puerta. Ella las quitó y las dejó bien ordenadas sobre la mesa.
Der står en margerit i en kop på bordet. Vi taler ikke om den. Vi vander den bare.|Hay una margarita en una taza sobre la mesa. No hablamos de ella. Solo la regamos.
Hun sover hele natten nu. Det er mig, der ligger vågen og hører på det.|Ahora duerme toda la noche. Soy yo el que se queda despierto escuchándola.
Hvor Ragna går hen|Adónde va Ragna
Hver aften står min kone op med lukkede øjne og går ud i kornet. Hun kommer hjem med jord under neglene og husker ingenting.|Cada noche mi mujer se levanta con los ojos cerrados y se mete en el trigo. Vuelve con tierra bajo las uñas y no recuerda nada.
Jeg har prøvet at følge efter. Så træder jeg på en gren, og hun vågner og bliver så ked af det.|He intentado seguirla. Entonces piso una rama, y ella se despierta y se pone muy triste.
Du går mere stille end mig. Se, hvor hun går hen. Men væk hende ikke.|Tú haces menos ruido que yo al caminar. Mira adónde va. Pero no la despiertes.
Hun går lige om lidt. Hold afstand, og løb ikke. Hun hører alt.|Se va en un momento. Mantén la distancia y no corras. Lo oye todo.
Det er i orden. Hun plejer jo at komme hjem.|No pasa nada. Casi siempre vuelve a casa.
Er hun standset? Så stå helt stille, til hun går videre.|¿Se detuvo? Entonces no te muevas nada hasta que siga caminando.
Følg efter Ragna uden at vække hende|Sigue a Ragna sin despertarla
Hvem der?|¿Quién anda ahí?
Ragna sætter sig på knæ. Midt i alt det visne korn står der en lille hvid margerit. Hun vander den af sine hænder og smiler med lukkede øjne.|Ragna se arrodilla. En medio de todo el trigo marchito hay una pequeña margarita blanca. La riega con las manos y sonríe con los ojos cerrados.
Fortæl Knud, hvad du så|Cuéntale a Knud lo que viste
Du så det. Hvad laver hun derinde om natten?|Lo viste. ¿Qué hace ahí dentro por las noches?
Hun passer en margerit|Cuida una margarita
En margerit? Dem havde hun i håret, da vi blev gift. Hun sagde engang, at hun savnede noget hernede, der bare var en blomst. Så fandt hun den altså selv. Tag det her. Det var hendes fars, og han ville have kunnet lide dig.|¿Una margarita? Las llevaba en el pelo cuando nos casamos. Una vez dijo que aquí abajo echaba de menos algo que fuera solo una flor. Así que la encontró ella sola. Toma esto. Era de su padre, y le habrías caído bien.
Det skal hun selv fortælle dig|Eso te lo tiene que contar ella
Så er det ikke noget slemt. Det kan jeg se på dig. Jeg spurgte hende ved morgenmaden, hvad hun drømte. Hun blev helt rød, og så tog hun mig i hånden og viste mig det. En margerit! Tag det her. Du kan holde på noget.|Entonces no es nada malo. Se te nota en la cara. En el desayuno le pregunté qué había soñado. Se puso toda roja, me tomó de la mano y me la enseñó. ¡Una margarita! Toma esto. Sabes guardar un secreto.
Valborg|Valborg
Kan du nynne? Nej, lad være. Ikke her.|¿Sabes tararear? No, déjalo. Aquí no.
Jeg har sunget syv børn i søvn. Den ottende var min mand.|He dormido a siete niños cantando. El octavo era mi esposo.
De sover nu. Også den lille, der altid skulle have et vers til.|Ya duermen. Hasta la pequeña que siempre quería una estrofa más.
Jeg nynner den stadig. Så falder jeg i søvn midt i andet vers. Den virker altså.|Todavía la tarareo. Me duermo a mitad de la segunda estrofa. O sea que funciona.
Vuggevisen|La canción de cuna
De fire fugleskræmsler derovre kan min vuggevise. Jeg sang den en aften, og de tog den. Nu ligger den i dem, og jeg kan ikke huske den mere.|Esos cuatro espantapájaros de allí se saben mi canción de cuna. La canté una noche y se la quedaron. Ahora está dentro de ellos, y yo ya no la recuerdo.
Hvis nogen spiller den for dem, falder hele den ende af marken til ro. De viser selv, hvordan den går.|Si alguien se la toca, todo ese lado del campo se calmará. Ellos mismos enseñan cómo va.
Tre vers, og hvert vers er lidt længere end det før. Sådan er det med vuggeviser. Ellers når børnene ikke at sove.|Tres estrofas, y cada una es un poco más larga que la anterior. Así son las canciones de cuna. Si no, los niños no alcanzan a dormirse.
Se, hvem af dem der lyser, og husk rækken. Gå så hen til dem i samme orden.|Mira cuál de ellos se ilumina y recuerda el orden. Luego acércate a ellos en ese mismo orden.
Så bliver de vågne. Det er jeg også. Det skal nok gå.|Entonces se quedarán despiertas. Yo también. Ya nos arreglaremos.
Kommer du i tvivl, så vent lidt. De spiller den gerne forfra.|Si dudas, espera un poco. Con gusto la tocan otra vez.
Der var den! Jeg kunne høre den helt herfra, og jeg nåede at lukke øjnene i tredje vers. Tag de her. Jeg syede dem til min mand, og han brugte dem aldrig. Han sagde, at de var for fine.|¡Ahí estaba! La oí desde aquí, y hasta cerré los ojos en la tercera estrofa. Toma esto. Lo cosí para mi esposo, y nunca lo usó. Decía que era demasiado fino.
Spil vuggevisen for de fire fugleskræmsler|Toca la canción de cuna a los cuatro espantapájaros
Se efter|Mira
Din tur|Tu turno
Ikke den|Esa no
Første vers|Primera estrofa
Andet vers|Segunda estrofa
De lukker øjnene, én efter én. Den sidste når at spille en enkelt tone til.|Cierran los ojos, uno tras otro. El último alcanza a tocar una nota más.
Esther|Esther
Kan du larme? Virkelig larme?|¿Sabes hacer ruido? ¿Ruido de verdad?
Alle hvisker hernede. Jeg er gift med en fyrpasser. Vi råber.|Aquí abajo todos susurran. Estoy casada con un farero. Nosotros gritamos.
Nu klager han over suppen. Det har jeg savnet sådan!|Ahora se queja de la sopa. ¡Cuánto lo extrañaba!
Han siger, at Magdas lygte trænger til en ny væge. Den trænger til ham.|Dice que el farol de Magda necesita una mecha nueva. Lo que necesita es a él.
Min mand Gunder har passet fyr i tredive år. Han kan sove gennem storm, torden og mig. Så lagde han sig i et bed hernede, og nu har jeg prøvet alt.|Mi esposo Gunder ha cuidado faros durante treinta años. Duerme con tormentas, con truenos y conmigo. Luego se acostó en una cama aquí abajo, y ya lo he probado todo.
Alle siger, at man skal fælde klokkeskræmslerne, før de slår det fjerde slag, for det vækker alting. Alting!|Todos dicen que hay que derribar a los espantapájaros de campana antes del cuarto toque, porque lo despierta todo. ¡Todo!
Der står et klokkeskræmsel lige ved siden af ham. Larm for det. Og lad det så være i fred.|Hay un espantapájaros de campana justo a su lado. Hazle ruido. Y luego déjalo en paz.
Slå ikke på det. Løb rundt om det! Og vær klar, for han er ikke den eneste, der vågner.|No le pegues. ¡Corre a su alrededor! Y prepárate, porque no es el único que se despierta.
Så råber jeg lidt videre. Jeg har hele natten.|Entonces sigo gritando un poco más. Tengo toda la noche.
Har du fældet det? Så kommer der et nyt. De skyder op som ukrudt.|¿Lo has derribado? Pues vendrá otro. Salen como la mala hierba.
Hvad sagde hun? Nej, sig det ikke, så græder jeg. Tag den her. Gunder har sovet på den i to år, så den er varm.|¿Qué dijo ella? No, no me lo digas, que lloro. Toma esto. Gunder ha dormido encima durante dos años, así que está calentito.
Lad klokkeskræmslet ved Gunder slå det fjerde slag|Deja que el espantapájaros junto a Gunder dé el cuarto toque
Klokkeskræmslet er faldet, og Gunder snorker videre. Der rejser sig allerede et nyt ved siden af ham.|El espantapájaros ha caído, y Gunder sigue roncando. Ya se levanta otro a su lado.
Gunder sætter sig op. "Er det min vagt?" siger han. Så lytter han til klokken. "Den går for langsomt."|Gunder se incorpora. «¿Es mi guardia?», dice. Luego escucha la campana. «Va atrasada».
Fortæl Magda, at hendes far er vågen|Dile a Magda que su padre está despierto
Er far vågen? Er du sikker? Du må ikke sige det, hvis du bare tror det.|¿Mi padre está despierto? ¿De verdad? No lo digas si solo lo crees.
Så står han for enden af trappen i morgen og siger, at jeg har pudset glasset forkert. Det har jeg glædet mig til i to år.|Entonces mañana estará al pie de la escalera y dirá que pulí mal el vidrio. Llevo dos años esperándolo con ilusión.
Han spurgte, om det var hans vagt|Preguntó si era su guardia
Solvej|Solvej
Vil du se mine planter? Man kan ikke se dem endnu.|¿Quieres ver mis plantas? Todavía no se ven.
Jeg kan godt være stille. Jeg har været det én gang.|Yo sé estar callada. Lo estuve una vez.
Der kom en gulerod! Den smagte af jord og gulerod.|¡Salió una zanahoria! Sabía a tierra y a zanahoria.
Den ene var ikke en gulerod. Den vinkede. Den har jeg sat i en potte for sig selv.|Una no era una zanahoria. Saludó con la mano. La puse en una maceta para ella sola.
Jeg har plantet tre til. Kommer du og står stille i morgen?|Planté tres más. ¿Vienes mañana a quedarte sin moverte?
Tre almindelige frø|Tres semillas comunes
Jeg har plantet tre frø oppefra! Helt almindelige, uden lys i. Men de vil ikke op, når nogen larmer, og jeg larmer hele tiden. Mor siger, at jeg også larmer, når jeg sover.|¡Planté tres semillas de allá arriba! Comunes y corrientes, sin luz dentro. Pero no quieren salir cuando alguien hace ruido, y yo hago ruido todo el tiempo. Mamá dice que también hago ruido cuando duermo.
Kan du stå stille? Helt, helt stille? Du skal stå ved dem, til de tør.|¿Puedes quedarte sin moverte? ¿Nada, nada, nada? Tienes que quedarte junto a ellas hasta que se animen.
Der står et klokkeskræmsel tæt på hver af dem. De må ikke vågne!|Hay un espantapájaros de campana cerca de cada una. ¡No deben despertarse!
Du må heller ikke klø dig på næsen. Det har jeg prøvet.|Tampoco puedes rascarte la nariz. Ya lo probé.
Så spørger jeg en sten. De er gode til det.|Entonces se lo pediré a una piedra. A ellas se les da bien.
Har du stået stille? Også med fødderne?|¿No te moviste? ¿Ni los pies?
De kom op! Alle tre! Jeg så det, og jeg skreg kun lidt. Du må få den her. Jeg fandt den, da jeg gravede efter orme.|¡Salieron! ¡Las tres! Lo vi, y solo grité un poquito. Puedes quedarte con esto. Lo encontré cuando buscaba lombrices.
Stå stille ved spirerne, til de kommer op|Quédate sin moverte junto a los brotes hasta que salgan
Den gemmer sig|Se esconde
En grøn spids. Den ser sig om og bliver oppe.|Una punta verde. Mira alrededor y se queda fuera.
Den næste skubber en sten til side, helt forsigtigt.|El siguiente aparta una piedra, con mucho cuidado.
Den sidste kommer op og læner sig mod dit ben.|El último sale y se apoya en tu pierna.
Birk|Birk
Den dømte|El condenado
Rakker|Peón de la horca
Den, der vogtede vejen|El que vigilaba el camino
Tågeenke|Viuda de la niebla
Ravneflok|Bandada de cuervos
Den stod i køen, da de holdt op. Den venter stadig på sin tur.|Estaba en la cola cuando pararon. Todavía espera su turno.
Kommer op af jorden, hvor ravnene sidder. Se efter dem, før du går videre.|Sale de la tierra donde se posan los cuervos. Búscalos antes de seguir.
Rakkeren bar dem op ad bakken. Ingen har sagt, at han kan gå hjem.|Los subía a cuestas por la colina. Nadie le ha dicho que puede irse a casa.
Han er langsom. Gå om bag ham, når han løfter armene.|Es lento. Ponte detrás de él cuando levante los brazos.
Den skød dem, der løb. Nu løber der ikke flere.|Disparaba a los que corrían. Ya no corre nadie.
Står langt væk i tågen. Tænd et fyrfad, så kan du se den.|Está lejos, en la niebla. Enciende un brasero y podrás verlo.
Hun kom hver dag for at se, om han hang der endnu.|Venía cada día a ver si él seguía colgado.
De har spist godt på bakken i mange år.|Llevan muchos años comiendo bien en la colina.
Dykker og flyver væk igen. Slå, når de er lige over dig.|Bajan en picado y se alejan. Golpea cuando estén justo encima de ti.
Galgebakken|La Colina de las Horcas
Ravnene ved altid, hvor der ligger nogen.|Los cuervos siempre saben dónde yace alguien.
Han hænger øksen på plads hver aften.|Cada noche cuelga el hacha en su sitio.
Gravernes lejr|El campamento de los sepultureros
De gravede om dagen. Om natten blev hullerne fyldt igen|Cavaban de día. De noche los hoyos volvían a llenarse
Den store galge|La gran horca
Der er plads til ni. De stod i kø|Hay sitio para nueve. Hacían cola
Dommerens tårn|La torre del juez
Herfra sagde de navnene højt. Vinden tog dem|Desde aquí decían los nombres en voz alta. El viento se los llevó
De syv bure|Las siete jaulas
Vinden drejer dem. Den er blevet god til det|El viento las hace girar. Ya se le da bien
Den åbne grav|La tumba abierta
Den er gravet for stor. Nogen regnede med flere|La cavaron demasiado grande. Alguien esperaba a más
Ligvognen|El carro de los muertos
Hesten gik hjem. Vognen er stadig læsset|El caballo se fue a casa. El carro sigue cargado
Ravnenes træ|El árbol de los cuervos
Sæt dig under det. De siger til, hvis der kommer nogen|Siéntate debajo. Ellos avisan si viene alguien
Under rødderne|Bajo las raíces
Graverens skjul|El escondite del sepulturero
Den niende grav|La novena tumba
Bødlens kælder|El sótano del verdugo
Rebenes rum|La sala de las sogas
Ventesalen|La sala de espera
Bødlens stue|El salón del verdugo
Den ottende|El octavo
De hængte syv den dag. Der var plads til en mere i graven.|Aquel día ahorcaron a siete. En la tumba cabía uno más.
Den gamle ravn|El viejo cuervo
Den kan sige ét ord. Den siger det kun til dem, der skal dø.|Sabe decir una palabra. Solo se la dice a quienes van a morir.
Enken i hvidt|La viuda de blanco
Hun tog ham ned med sine egne hænder. Så satte hun sig og ventede på, at han blev varm.|Lo bajó con sus propias manos. Luego se sentó a esperar a que entrara en calor.
Nogen har skåret rebene ned på Galgebakken. De hænger ikke længere og svajer.|Alguien ha cortado las sogas de la Colina de las Horcas. Ya no cuelgan balanceándose.
Hver femte fjende, du fælder, kalder tre ravne ned over den næste.|Cada quinto enemigo que matas lanza tres cuervos sobre el siguiente.
Den, der aldrig ramte to gange|La que nunca golpeó dos veces
Rebskæreren|El cortasogas
Dommerens stav|El bastón del juez
Fjeren og strengen|La pluma y la cuerda
Krogen fra galgen|El gancho de la horca
Det sidste glas|El último trago
Bødlens hætte|La capucha del verdugo
Den sidste bøddel|El último verdugo
Næste.|Siguiente.
Jeg har talt forkert. Der er én tilbage.|He contado mal. Queda uno.
Hvem hænger mig, når du er færdig?|¿Quién me ahorcará cuando termines?
Alle, der gav ham ordrer, er døde. Han hængte dem selv, da de bad om at måtte gå.|Todos los que le daban órdenes están muertos. Los ahorcó él mismo cuando pidieron marcharse.
Når han løfter øksen op over hovedet, så stil dig ved et af bålene.|Cuando levante el hacha sobre la cabeza, ponte junto a una de las hogueras.
Jeg hørte reb falde i nat. Det lød som regn.|Anoche oí caer sogas. Sonaba como la lluvia.
Du har gjort noget ved den bakke. Ravnene er fløjet.|Has hecho algo en esa colina. Los cuervos se han ido.
Du er dømt.|La sentencia está dictada.
Dommen|La sentencia
Løb hen til et af bålene, før øksen falder|Corre a una de las hogueras antes de que caiga el hacha
Den, der bar dem op|El que los subía
Der er en rakker på Galgebakken, som er større end de andre. Han bærer stadig nogen på ryggen, og de er holdt op med at sprælle for længe siden. Læg ham ned. Og læg dem ned bagefter, hvis du orker.|En la Colina de las Horcas hay un peón más grande que los demás. Aún lleva a alguien a la espalda, y hace mucho que dejó de patalear. Túmbalo. Y tumba después al otro, si tienes ánimo.
Bæreren|El porteador
Var der nogen på ryggen? Nej. Sig det ikke. Her.|¿Llevaba a alguien a la espalda? No. No me lo digas. Toma.
Pas på kanten. Den er ikke til dig.|Cuidado con el borde. No es para ti.
Jeg graver. Nogen skal, og de andre er gået hjem.|Yo cavo. Alguien tiene que hacerlo, y los demás se han ido a casa.
Der er stille om natten nu. Jeg hører kun min egen spade.|Ahora las noches son tranquilas. Solo oigo mi propia pala.
Jeg har plantet lyng på dem alle sammen. Den gror af sig selv.|He plantado brezo en todas. Crece solo.
Syv grave, seks navne|Siete tumbas, seis nombres
De hængte syv på én dag. De syv sagde, at nogen havde svaret dem, og det måtte man ikke sige.|Ahorcaron a siete en un día. Los siete decían que alguien les había contestado, y eso no se podía decir.
Seks af dem har jeg navne til. Den syvende gravede de ned uden et ord, og nu ligger der en sten uden noget på.|De seis tengo el nombre. Al séptimo lo enterraron sin decir palabra, y ahora hay una lápida sin nada escrito.
Nogen skar tegn i stolperne, mens de ventede. Find dem for mig. Jeg vil bare have det rigtigt.|Alguien talló señales en los postes mientras esperaban. Encuéntralas por mí. Solo quiero que esté bien.
Tre stolper har fået kniven. Kig efter dem lige ved vejen.|Tres postes tienen marcas de cuchillo. Búscalos junto al camino.
Så skriver jeg ingenting i dag heller.|Entonces hoy tampoco escribo nada.
Fandt du noget i træet?|¿Has encontrado algo en la madera?
Find tegnene på stolperne|Encuentra las señales de los postes
Tegn i træet|Señales en la madera
Nogen har skåret et hus i træet. Der er røg fra skorstenen, og ved døren står der en meget lille person.|Alguien ha tallado una casa en la madera. Sale humo de la chimenea, y junto a la puerta hay una persona muy pequeña.
Her er huset igen. Nu er døren åben, og den lille er væk.|Aquí está otra vez la casa. Ahora la puerta está abierta y la personita ya no está.
Et navn, skåret af en, der lige har lært bogstaverne: Liv.|Un nombre, tallado por alguien que acababa de aprender las letras: Liv.
Fortæl Asta, hvad du fandt|Cuéntale a Asta lo que encontraste
Et barn. De skrev ikke, at det var et barn.|Una niña. No escribieron que era una niña.
Hvad skal der stå på stenen?|¿Qué debe decir la lápida?
Liv. Så står der det. Jeg skar det dybt, så regnen ikke kan tage det. Her. Den lå i jorden ved siden af hende, og den er for stor til hende. Den passer nok bedre til en voksen.|Liv. Pues eso dice. Lo tallé hondo para que la lluvia no se lo lleve. Toma. Estaba en la tierra junto a ella, y le queda grande. Le irá mejor a una persona adulta.
Tegn huset i stedet|Dibuja la casa en su lugar
Med døren åben. Ja. Dem, der kan læse, må spørge, og dem, der ikke kan, forstår det godt. Her. Den lå i jorden ved siden af hende. Jeg tror, at nogen ville have givet hende den.|Con la puerta abierta. Sí. Quien sepa leer tendrá que preguntar, y quien no sepa lo entenderá. Toma. Estaba en la tierra junto a ella. Creo que alguien quería dárselo.
Stå stille. Du skræmmer dem.|No te muevas. Los asustas.
Jeg fodrer ravnene. De har spist det, der var værre.|Doy de comer a los cuervos. Han comido cosas peores.
Den siger det stadig. Men nu siger den det til mig om morgenen, og så er det næsten rart.|Todavía lo dice. Pero ahora me lo dice a mí por la mañana, y casi es agradable.
Bødlen fodrede dem også. Det var det eneste pæne, nogen sagde om ham.|El verdugo también les daba de comer. Era lo único bueno que se decía de él.
Ravnen, der kan et ord|El cuervo que sabe una palabra
Jeg havde en ravn, der kunne sige “ja”. Ikke andet. Man kunne spørge den om hvad som helst.|Tenía un cuervo que sabía decir «sí». Nada más. Se le podía preguntar cualquier cosa.
Folk gik helt herop for at spørge. Så begyndte de at hænge folk for det, den svarede.|La gente subía hasta aquí para preguntar. Luego empezaron a ahorcar a gente por lo que contestaba.
Nu er den fløjet. Den slår sig ned, hvor nogen har spurgt den om noget. Find ud af, hvor den er.|Ahora ha volado. Se posa donde alguien le ha preguntado algo. Averigua dónde está.
Den mister fjer, når den er ked af det. Følg dem.|Pierde plumas cuando está triste. Síguelas.
Nej. Det er også bare en fugl.|No. Al fin y al cabo, solo es un pájaro.
Den kommer ikke, når jeg kalder. Det har den aldrig gjort.|No viene cuando lo llamo. Nunca lo ha hecho.
Følg fjerene fra ravnen|Sigue las plumas del cuervo
Sorte fjer, én ad gangen. De ligger, som om nogen har lagt dem.|Plumas negras, de una en una. Parece que alguien las haya colocado.
Fjerene holder op ved et reb, der er skåret over.|Las plumas terminan junto a una soga cortada.
Hende, der spurgte|La que preguntó
Fæld hende, der har fanget ravnen|Derrota a la que atrapó al cuervo
Fortæl Birk, at ravnen er fri|Dile a Birk que el cuervo está libre
Den kom hjem før dig. Den sidder deroppe og siger det igen.|Volvió a casa antes que tú. Está ahí arriba diciéndolo otra vez.
Hvad spurgte hun den om, hende i tågen?|¿Qué le preguntó, la de la niebla?
Om han var uskyldig|Si él era inocente
Og den sagde ja. Selvfølgelig gjorde den det. Den siger altid ja. Men jeg kendte ham, og den havde ret. Tag det her. Det var hans, og nu ved vi, at det er ærligt.|Y dijo que sí. Claro que sí. Siempre dice que sí. Pero yo lo conocía, y el cuervo tenía razón. Toma esto. Era suyo, y ahora sabemos que es honrado.
Det vil du ikke vide|No quieres saberlo
Nej. Det vil jeg nok ikke. Tak for det. Tag det her. Jeg har haft det i lommen så længe, at jeg har glemt, hvem det var fra.|No. Seguramente no. Gracias. Toma esto. Lo llevo en el bolsillo desde hace tanto que he olvidado de quién era.
På Galgebakken hængte de dem, der sagde, at nogen havde svaret. Den yngste hed Liv.|En la Colina de las Horcas ahorcaban a quienes decían que alguien había contestado. La más joven se llamaba Liv.
Et koldt fyrfad|Un brasero frío
Et bur|Una jaula
Tågen viger for ilden|La niebla cede ante el fuego
De døde kan ikke gemme sig, hvor det brænder. Der er et fyrfad ved hvert sted|Los muertos no pueden esconderse donde arde. Hay un brasero en cada lugar
Hele bakken brænder|Toda la colina arde
Tågen letter. Nu kan alle se, hvad der er sket her|La niebla se levanta. Ahora todos pueden ver lo que pasó aquí
Kom frem!|¡Salgan!
Er det min tur?|¿Me toca a mí?
En stemme i buret|Una voz en la jaula
Tak. Jeg havde talt til fire hundrede. Der står en kiste, som bødlen glemte. Jeg har kigget på den hele tiden.|Gracias. Iba por cuatrocientos. Hay un cofre que el verdugo olvidó. Lo he estado mirando todo el tiempo.
Ravnene letter|Los cuervos alzan el vuelo
Der ligger nogen under dem. Gå udenom, eller gør dig klar|Hay alguien debajo. Da un rodeo o prepárate
Ravne, bure og kolde fyrfade i tågen|Cuervos, jaulas y braseros fríos en la niebla
Rebets krumning|La curva de la soga
Silas|Silas
Kræmmer|Buhonero
Den sidste mønt|La última moneda
Timeglasset uden bund|El reloj de arena sin fondo
Støvler, der har gået for langt|Botas que anduvieron demasiado
Kappen med de mange lommer|El abrigo de los muchos bolsillos
Handsker med en hånd for meget|Guantes con una mano de más
Hatten, der hilser|El sombrero que saluda
Lygten, der ikke var til salg|El farol que no estaba en venta
Blodets kvittering|El recibo de sangre
Når du samler guld op, springer mønterne videre og rammer op til tre fjender.|Cuando recoges oro, las monedas saltan y golpean hasta a tres enemigos.
Hver tolvte fjende, du fælder, gør alle dine evner klar igen.|Uno de cada doce enemigos que matas recarga todas tus habilidades.
Jo længere du løber uden at stoppe, jo hårdere rammer dit næste slag. Op til tre gange så hårdt.|Cuanto más corres sin parar, más fuerte es tu siguiente golpe. Hasta el triple de fuerte.
Hver anden eliksir, du drikker, er der stadig noget i flasken. Den bliver ikke brugt op.|En una de cada dos pociones que bebes queda algo en el frasco. No se gasta.
En hånd, ingen kan se, slår hvert andet sekund den svageste fjende tæt på dig.|Una mano que nadie ve golpea cada dos segundos al enemigo más débil cerca de ti.
Fjender, der får øje på dig, hilser først. De står stille et øjeblik. Bosser hilser ikke.|Los enemigos que te ven saludan primero. Se quedan quietos un momento. Los jefes no saludan.
En lille lygte svæver efter dig. Fjender i dens lys tager 20 % mere skade.|Un pequeño farol flota detrás de ti. Los enemigos bajo su luz reciben un 20 % más de daño.
Har du ikke mana nok til en evne, betaler du resten med lidt af dit liv.|Si te falta maná para una habilidad, pagas el resto con un poco de tu vida.
Godt, du kom. Jeg var ved at pakke.|Qué bien que llegas. Ya iba a recoger.
Jeg kommer ikke tit, og jeg har aldrig mere end én ting med. Til gengæld finder du den ikke andre steder.|No vengo a menudo y nunca traigo más de una cosa. Pero no la encontrarás en ningún otro sitio.
Så mødes vi igen. Vognen er tom, på nær én ting.|Nos vemos otra vez. El carro está vacío, salvo por una cosa.
Jeg gemte den til dig. Der var andre, der spurgte.|Te lo he guardado. Otros preguntaron.
Vent, til de er væk. Jeg handler ikke i larm.|Espera a que se vayan. No hago tratos con ruido.
Pas godt på den. Der kommer ikke en til.|Cuídalo bien. No habrá otro igual.
Som du vil. Så finder jeg noget andet til næste gang.|Como quieras. Buscaré otra cosa para la próxima vez.
Jeg har ikke mere. Sådan er det at have én ting.|No me queda nada. Así es tener una sola cosa.
Vi ses på en anden vej. Jeg ved ikke hvilken.|Nos veremos en otro camino. No sé en cuál.
Der går en rundt og ligner mig. Han har for mange tænder.|Anda por ahí uno que se parece a mí. Tiene demasiados dientes.
Jeg bliver her lidt endnu. Hent dit guld, hvis du mangler noget.|Me quedo un rato más. Ve por tu oro, si te falta.
Den løber ingen steder. Det gør jeg, men ikke i dag.|No se va a escapar. Yo sí, pero hoy no.
Se, hvad han har med|Ver qué ha traído
Find noget andet til næste gang|Busca otra cosa para la próxima vez
Du hører en lille klokke|Oyes una campanilla
En kræmmer holder ved vejen et sted i landet|Un buhonero se ha parado junto al camino en algún lugar de esta tierra
På kredit|A crédito
Forfra|Otra vez
Der er mere i den|Aún queda algo
Ridset i væggen: "Vandet taler højere end os. Her kan ingen høre, at vi er her."|Grabado en la pared: «El agua habla más fuerte que nosotros. Aquí nadie puede oír que estamos».
Ridset i væggen: "Vi var ni, da jeg huggede den første dør. Vi lukkede den efter os og sov hele natten."|Grabado en la pared: «Éramos nueve cuando tallé la primera puerta. La cerramos y dormimos toda la noche».
Ridset i væggen: "Den finder dem, der er alene. Derfor hugger jeg aldrig et rum til kun én."|Grabado en la pared: «Encuentra a quienes están solos. Por eso nunca tallo una sala para una sola persona».
Ridset i væggen: "Min datter spørger, hvorfor vi altid bor bag vand. Jeg siger, at vi er fisk."|Grabado en la pared: «Mi hija pregunta por qué siempre vivimos detrás del agua. Le digo que somos peces».
Ridset i væggen: "Drik af kilden. Den var her før dørene, og den er her, når vi er væk."|Grabado en la pared: «Bebe del manantial. Estaba aquí antes que las puertas y seguirá aquí cuando no estemos».
Ridset i væggen: "Vi er syv nu. Anders gik ud for at høre, om det var holdt op."|Grabado en la pared: «Ahora somos siete. Anders salió a escuchar si había parado».
Ridset i væggen: "Hun hugger selv døre nu. Hendes er pænere end mine."|Grabado en la pared: «Ahora ella talla sus propias puertas. Las suyas son más bonitas que las mías».
Ridset i væggen: "I nat sagde vandet mit navn. Jeg svarede ikke."|Grabado en la pared: «Anoche el agua dijo mi nombre. No respondí».
Ridset i væggen: "Jeg bliver her. Hun tog hammeren med. To døre endnu, sagde hun."|Grabado en la pared: «Me quedo aquí. Ella se llevó el martillo. Dos puertas más, dijo».
Ridset i væggen: "Far. Det her er den sidste. Der er ingen tilbage at gemme, så den er til dig, der fandt den."|Grabado en la pared: «Padre. Esta es la última. Ya no queda nadie a quien esconder, así que es para ti, que la encontraste».
Du fandt en hemmelig dør|Has encontrado una puerta secreta
Den stod bag vandet hele tiden|Estuvo detrás del agua todo el tiempo
Rummet bag vandet|La sala tras el agua
Se dig omkring|Mira a tu alrededor
Gå op igen, når du er klar|Vuelve a subir cuando quieras
Du drak af kilden|Has bebido del manantial
+1 % liv for altid|+1 % de vida para siempre
Liv og mana er fyldt|Vida y maná al máximo
Du har fundet alle ti døre|Has encontrado las diez puertas
Nu er der ingen, der gemmer sig mere|Ya nadie se esconde
Rum bag vandfald|Salas tras las cascadas
Klokken kaldte dig tilbage. Den kalder altid to gange.|La campana te trajo de vuelta. Siempre llama dos veces.
Du faldt på mit gulv. Stenene husker din vægt.|Caíste sobre mi suelo. Las piedras recuerdan tu peso.
Igen? Brødrene har allerede redt et leje til dig.|¿Otra vez? Los hermanos ya te prepararon un lecho.
Du lukkede mine øjne. Klokken åbnede dem igen.|Me cerraste los ojos. La campana los volvió a abrir.
Jeg har været død. Der var stille. Giv mig det igen.|Estuve muerto. Había silencio. Devuélvemelo.
Tilbage på ambolten. Godt. Jeg var ikke færdig med at hamre.|De vuelta al yunque. Bien. No había terminado de martillar.
Jeg har lige fejet din aske op. Nu skal jeg til det igen.|Acababa de barrer tus cenizas. Ahora tendré que hacerlo otra vez.
Blødt jern kommer altid igen. Det lærer bare aldrig noget.|El hierro blando siempre vuelve. Pero nunca aprende.
Du slukkede mig. Men gløder kan man altid puste liv i.|Me apagaste. Pero las brasas siempre se pueden avivar.
Du slog mig i stykker. Hvem tror du er bedst til at smede ting sammen?|Me hiciste pedazos. ¿Quién crees que es el mejor uniendo piezas en la forja?
Du kom tilbage. Du tror, det var din egen idé.|Volviste. Crees que fue idea tuya.
Dit hjerte tav næsten sidst. Jeg lyttede.|La última vez tu corazón casi calló. Yo escuchaba.
Hvor mange gange vil du dø for at høre mig?|¿Cuántas veces quieres morir para oírme?
Troede du, der blev stille? Det var bare mig, der trak vejret.|¿Creíste que era silencio? Solo era yo, tomando aliento.
Du gjorde mig tavs. Så talte du selv, og jeg lånte din stemme.|Me hiciste callar. Luego hablaste tú, y tomé prestada tu voz.
Havet gav dig tilbage. Det plejer at beholde, hvad det får.|El mar te devolvió. Suele quedarse con lo que recibe.
Du har stadig vand i lungerne. Jeg kan høre det.|Aún tienes agua en los pulmones. Puedo oírla.
Sig dit navn denne gang. Sidst nåede jeg kun at høre bobler.|Di tu nombre esta vez. La última vez solo oí burbujas.
Du tog min krone. Tidevandet lagde den på mit hoved igen.|Me quitaste la corona. La marea volvió a ponérmela.
Jeg lå så stille på bunden. Så hørte jeg dine skridt.|Yo yacía tan quieta en el fondo. Entonces oí tus pasos.
"Der er du igen. Pladsen er stadig varm."|«Ahí estás otra vez. El sitio aún está tibio».
"Du holdt op med at trække vejret. Jeg talte sekunderne."|«Dejaste de respirar. Conté los segundos».
"Jeg hørte dig falde. Jeg hører det stadig."|«Te oí caer. Todavía lo oigo».
"Den stilhed, du gav mig, var ikke tom."|«El silencio que me diste no estaba vacío».
"Jeg har lært dine skridt udenad."|«Me aprendí tus pasos de memoria».
Den kan lugte, at du er kommet igen. Æggene begynder at rokke.|Huele que has vuelto. Los huevos empiezan a moverse.
Den slikker på gulvet dér, hvor du faldt.|Lame el suelo donde caíste.
Et nyt kuld er klækket. Ungerne ved godt, hvem du er.|Ha nacido una nueva camada. Las crías saben bien quién eres.
Den går i en bue om dig. Den har lært noget.|Te rodea a distancia. Ha aprendido algo.
Jeg gav dig en grav ved siden af min. Du gik bare fra den.|Te di una tumba junto a la mía. Y la dejaste sin más.
Knæl denne gang. Det er kortere vej ned.|Arrodíllate esta vez. Así caerás desde más cerca.
Du lagde mig ned. Jeg har aldrig kunnet ligge stille.|Me acostaste. Nunca he sabido quedarme quieto.
Låget igen! Får en konge da aldrig ro?|¡Otra vez la tapa! ¿Es que un rey nunca tiene paz?
Du døde. Jeg blev stående. Hvem af os er så skyggen?|Tú moriste. Yo seguí en pie. Entonces, ¿quién de los dos es la sombra?
Jeg har øvet mig på dit fald. Vis mig det igen.|He practicado tu caída. Muéstramela otra vez.
Så længe du står i lyset, står jeg her.|Mientras estés en la luz, yo estaré aquí.
Du slog dig selv ihjel. Mærkede du det slet ikke?|Fue tu propia vida la que quitaste. ¿De verdad no lo sentiste?
Du faldt. Jeg bærer også dig, hvis jeg skal.|Caíste. También cargaré contigo, si debo.
Jeg ville ikke ramme dig. Klokken er så tung.|No quería golpearte. La campana pesa tanto.
Jeg fik den sat. Så begyndte den at ringe igen.|Pude soltarla. Luego volvió a sonar.
Mine skuldre husker vægten. De rejste mig op.|Mis hombros recuerdan el peso. Ellos me levantaron.
Dit blod løb ned til den. Den har sovet lettere siden.|Tu sangre bajó hasta ella. Desde entonces duerme más ligero.
Den kender din varme nu. Den var vågen, før du kom.|Ya conoce tu calor. Estaba despierta antes de que llegaras.
Du fældede den. Stubben skød igen.|La talaste. El tocón volvió a brotar.
Rødder glemmer ikke. De vokser bare udenom.|Las raíces no olvidan. Solo crecen alrededor.
Der sidder stadig lidt af dig på min hånd. Det er størknet.|Aún queda un poco de ti en mi mano. Se ha endurecido.
Er du ikke kølet af endnu? Det er jeg heller ikke.|¿Aún no te has enfriado? Yo tampoco.
Jeg var kold. Det var rart. Hvem tændte op under mig?|Estaba frío. Era agradable. ¿Quién encendió el fuego debajo de mí?
Du knuste mig. Stykkerne flød bare sammen igen.|Me hiciste añicos. Los pedazos volvieron a fundirse.
Du gik over bord sidst. Billetten gælder ikke til hjemturen.|La última vez caíste por la borda. El pasaje no incluye la vuelta.
Jeg har skrevet dig i bogen. Endnu en tur, og stadig ingen mønt.|Te tengo en el libro. Otro viaje, y sigues sin moneda.
Du sænkede mig. Det har havet også prøvet.|Me hundiste. El mar también lo ha intentado.
Et skib uden hav kan ikke gå ned. Det kan kaptajnen heller ikke.|Un barco sin mar no puede hundirse. Su capitán tampoco.
Den slikker sig om munden. Den husker, hvordan du smager.|Se relame. Recuerda a qué sabes.
Den har ikke travlt. Den ved, hvordan det gik sidst.|No tiene prisa. Sabe cómo acabó la última vez.
Den bærer et ar, hvor du ramte. Den viser det frem.|Lleva una cicatriz donde lo heriste. Te la enseña.
Den knurrede, før du var inde. Den kender dine skridt.|Gruñó antes de que entraras. Conoce tus pasos.
Solen gik ned over dig. Hvem gav dig lov til at stå op igen?|El sol se puso sobre ti. ¿Quién te dio permiso para volver a salir?
Sandet havde allerede skjult dit navn.|La arena ya había cubierto tu nombre.
Solen går ned hver aften. Og hver morgen står jeg op.|El sol se pone cada tarde. Y cada mañana yo me levanto.
Du skylder mig en død. Jeg tager told af alt.|Me debes una muerte. Yo cobro impuestos por todo.
Der gror noget nu, hvor du faldt.|Ahora crece algo donde caíste.
Kommer du efter dit blod? Det har skoven drukket.|¿Vienes por tu sangre? El bosque se la bebió.
Du huggede mig om. Jeg talte ringene, mens jeg ventede.|Me talaste. Conté mis anillos mientras esperaba.
Træer falder. Skoven bliver stående.|Los árboles caen. El bosque sigue en pie.
En stamgæst! Jeg har ikke engang nået at tørre din plads af.|¡Clientela fiel! Ni siquiera me dio tiempo a limpiar tu sitio.
Du gik uden at betale sidst. Nå nej. Du blev båret ud.|La última vez te fuiste sin pagar. Ah, no. Te sacaron en brazos.
Du smed værten ud af hans egen kro! Det koster en omgang.|¡Echaste al dueño de su propia posada! Eso te costará una ronda.
Jeg sagde jo, at vi aldrig lukker.|Ya te dije que nunca cerramos.
Du gik i stykker i den forkerte toneart. Vi tager den forfra.|Te rompiste en el tono equivocado. Otra vez desde el principio.
Jeg har gemt lyden af dig. Den mangler en slutning.|Guardé tu sonido. Le falta un final.
Du knuste mig. Nu synger hvert skår for sig selv.|Me hiciste añicos. Ahora cada fragmento canta por su cuenta.
Et ekko kommer altid tilbage.|Un eco siempre vuelve.
Referatet fra sidst: Den fremmede døde. Er der indvendinger?|Acta de la última sesión: el forastero murió. ¿Alguna objeción?
Du er på dagsordenen igen. Sagen er hurtig at behandle.|Vuelves a estar en el orden del día. El asunto se resuelve rápido.
Jeg er genvalgt. Der var ingen andre, der stillede op.|Me han reelegido. No se presentó nadie más.
Én stemte for min død. Vi tæller om.|Un voto a favor de mi muerte. Vamos a recontar.
Du fik lov at dø. Hvorfor kom du tilbage?|A ti te dejaron morir. ¿Por qué volviste?
Klokken slog for dig sidst. Hørte du det?|La última vez la campana dobló por ti. ¿La oíste?
Du gav mig ro. Så ringede de igen.|Me diste descanso. Luego volvieron a tocar.
Det var næsten forbi. Næsten er det værste ord, jeg kender.|Casi había terminado. Casi es la peor palabra que conozco.
Jeg drak, hvad du spildte. Har du mere med?|Bebí lo que derramaste. ¿Traes más?
Du blev til jord et øjeblik. Det klædte dig.|Por un momento fuiste tierra. Te sentaba bien.
Du skar stammen over. Roden mærkede ingenting.|Cortaste el tronco. La raíz no sintió nada.
Du lagde mig i jorden. Hvor troede du, jeg kom fra?|Me metiste en la tierra. ¿De dónde creías que venía?
Dér er det, der manglede! Det løb bare fra gryden.|¡Ahí está lo que faltaba! Solo se había escapado de la olla.
Du var for sej sidst. Du skal koge længere.|La última vez tu carne salió dura. Necesitas hervir más.
Du væltede min gryde! Nu må jeg begynde forfra!|¡Volcaste mi olla! ¡Ahora tengo que empezar de cero!
Jeg faldt selv i suppen. Der manglede salt.|Yo mismo caí en la sopa. Le faltaba sal.
Er du her igen? Rebet er langt nok til to.|¿Tú otra vez? La soga alcanza para dos.
Du faldt helt til jorden. Du er heldig.|Caíste hasta el suelo. Qué suerte tienes.
Du skar mig ned. Nogen bandt knuden igen.|Me descolgaste. Alguien volvió a hacer el nudo.
Jeg rørte jorden et øjeblik. Den var blød.|Toqué el suelo un momento. Era blando.
Dit lys gik ud sidst. Det blev ikke engang mørkere.|La última vez tu luz se apagó. Ni siquiera oscureció más.
Du brænder igen. Det går over.|Ardes de nuevo. Ya se te pasará.
Man kan ikke slukke en sol, der allerede er gået ud.|No se puede apagar un sol que ya se extinguió.
Du bar lys herned sidst. Jeg spiste det.|La última vez trajiste luz aquí abajo. Me la comí.
Du knækkede sidst. Så må vi hamre dig en gang til.|La última vez te quebraste. Habrá que martillarte de nuevo.
Samme jern, samme revne. Jeg ved, hvor jeg skal slå.|El mismo hierro, la misma grieta. Sé dónde golpear.
Godt slag, det sidste. Jeg har rettet bulen ud.|Buen golpe, el último. Ya enderecé la abolladura.
En god hammer overlever sin smed. Jeg er begge dele.|Un buen martillo sobrevive a su herrero. Yo soy ambas cosas.
Du holdt op med at kæmpe imod vandet. Det var smukt.|Dejaste de luchar contra el agua. Fue hermoso.
Der er plads til dig hernede. Det sagde jeg også sidst.|Aquí abajo hay sitio para ti. Ya lo dije la última vez.
Du lod mig drive op til lyset. Havet hentede mig hjem.|Me dejaste flotar hasta la luz. El mar me trajo a casa.
Jeg er druknet før. Man vænner sig til det.|Ya me he ahogado antes. Una se acostumbra.
Du var her for lidt siden. Klokken var også tolv dengang.|Estuviste aquí hace un rato. También eran las doce.
Jeg har skrevet dig i vagtbogen. Fundet død klokken tolv.|Te anoté en el libro de guardia. Muerte constatada a las doce.
Min vagt var slut. Så blev klokken tolv igen.|Mi guardia había terminado. Luego volvieron a dar las doce.
Jeg faldt på min post. Ingen kom for at afløse mig.|Caí en mi puesto. Nadie vino a relevarme.
Jeg gemte dig så fint i isen. Hvem lukkede dig ud?|Te guardé tan bien en el hielo. ¿Quién te dejó salir?
Du rystede så smukt sidst.|La última vez temblabas tan bonito.
Du smeltede mig. Det blev vinter igen.|Me derretiste. Volvió el invierno.
Din varme sidder i mig endnu. Tag den tilbage.|Tu calor sigue dentro de mí. Llévatelo.
Du skreg en ren tone sidst. Jeg har ledt efter den siden.|La última vez gritaste una nota pura. La busco desde entonces.
Et vers til? Det ender ligesom det forrige.|¿Otra estrofa? Termina como la anterior.
Du knuste noget, der var knust i forvejen.|Rompiste algo que ya estaba roto.
Du glemte et skår. Det var nok.|Olvidaste un fragmento. Con eso bastó.
Du gik på grund sidst. Jeg har tændt et lys mere.|La última vez encallaste. He encendido una luz más.
Jeg mistede dig af syne. Nu har jeg dig på kursen igen.|Te perdí de vista. Ahora vuelves a estar en el rumbo.
Du slukkede mit lys. Så lå skibene i mørke og kaldte.|Apagaste mi luz. Y los barcos llamaban en la oscuridad.
Jeg kom selv i havn. Der var ingen på kajen.|Yo también llegué a puerto. No había nadie en el muelle.
Den kommer op samme sted som sidst. Dér smagte det godt.|Sale por el mismo sitio que la última vez. Ahí sabía bien.
Dybt nede bliver der gnavet i noget, du tabte.|En lo hondo, algo roe una cosa que perdiste.
Du flækkede den. Den har brugt tiden på at gro sammen.|Lo partiste. Ha usado el tiempo para volver a unirse.
Planken under dig giver sig. Den har ikke glemt dine skridt.|La tabla cede bajo tus pies. No ha olvidado tus pasos.
Var du ikke død? Var du ikke død?|¿No habías muerto? ¿No habías muerto?
Drømte du om mig? Hvordan endte det?|¿Soñaste conmigo? ¿Cómo terminó?
Slukkede du mig? Hvem tændte mig så?|¿Tú me apagaste? ¿Y quién me encendió?
Hvor var jeg henne? Hvor var jeg henne?|¿Dónde estuve? ¿Dónde estuve?
Der er kommet en lygte mere i den. Den lyser i din farve.|Tiene un farol más dentro. Brilla con tu color.
Låget står på klem. Den har gemt plads til dig.|La tapa está entreabierta. Te ha guardado sitio.
En ny kande har åbnet sit låg. Den læner sig mod dig.|Una nueva jarra ha abierto su tapa. Se inclina hacia ti.
Den er sulten igen. Det var den også, da den faldt.|Vuelve a tener hambre. También la tenía cuando cayó.
Himmeldanser|Danzante celeste
Lysulven|El Lobo de luz
Himmelvæveren|La Tejedora del cielo
Lysulven er i din samling|El Lobo de luz está en tu colección
Himmelvæveren er i din samling|La Tejedora del cielo está en tu colección
Den løber hen over himlen hele året. I nat løber den her.|Corre por el cielo todo el año. Esta noche corre aquí.
Hun væver lyset på himlen. I nat tabte hun en tråd.|Teje la luz del cielo. Esta noche se le cayó un hilo.
Fæld et væsen, der kun kommer i nordlys|Abate a una criatura que solo sale con la aurora boreal
Noget danser i nordlyset|Algo baila bajo la aurora boreal
De gør intet, før du kommer for tæt på|No hacen nada mientras no te acerques demasiado
Noget er trådt ud af nordlyset|Algo ha salido de la aurora boreal
Det står på kortet og går, når lyset går|Está en el mapa y se irá con la luz
Dansen er forbi|El baile ha terminado
De efterlod noget i sneen|Dejaron algo en la nieve
Set ved {0}, kun i nordlys|Visto cerca de {0}, solo con la aurora boreal
Dig har jeg allerede streget ud. Læg dig ned igen.|A ti ya te taché de la lista. Vuelve a tumbarte.
Rebet passede dig godt. Jeg har gemt det.|La soga te sentaba bien. La he guardado.
Du fældede mig. Dommen står stadig ved magt.|Me derribaste. La sentencia sigue en pie.
Øksen har fået et hak efter dig. Den glemmer ikke.|El hacha tiene una mella por ti. No olvida.
Jake|Jake
Gogge|Gogge
Træner|Entrena
En tung sten|Una piedra pesada
Ingen har løftet den|Nadie la ha levantado
Seks.|Seis.
Syv.|Siete.
Otte.|Ocho.
En.|Uno.
To.|Dos.
To en halv.|Dos y medio.
Brok, har du et øjeblik?|Brok, ¿tienes un momento?
Sæt mig ned.|Bájenme.
Jernet bliver koldt, mens I leger.|El hierro se enfría mientras ustedes juegan.
Ikke nu igen.|Otra vez no.
Han har taget på.|Ha engordado.
Det er forklædet.|Es el delantal.
Den har vi prøvet at løfte i to år.|Llevamos dos años intentando levantarla.
Den sad løs. Det var os, der løsnede den.|Estaba suelta. Nosotros la aflojamos.
Med én hånd.|Con una mano.
Jeg så det ikke. Så tæller det ikke.|No lo vi. Entonces no cuenta.
Gør det igen.|Hazlo otra vez.
Nej. Lad være.|No. Mejor no.
Var det ikke otte før?|¿No eran ocho antes?
Jeg tæller kun de pæne.|Solo cuento las bonitas.
Hvor mange var det?|¿Cuántas fueron?
Otte. Det er altid otte.|Ocho. Siempre son ocho.
Nu er det din tur.|Ahora te toca a ti.
Jeg har lige talt. Det er også hårdt.|Acabo de contar. Eso también cansa.
Er den ikke lidt let?|¿No está un poco liviano?
Sig det igen, når du har fået luft.|Dilo otra vez cuando recuperes el aliento.
Jeg løfter den højest.|Yo lo levanto más alto.
Du starter også højest oppe.|También empiezas más arriba.
Grenen er tungere i dag.|La rama pesa más hoy.
Det er, fordi den er våd.|Es porque está mojada.
Er tønden tom?|¿El barril está vacío?
Den var fuld, da vi begyndte.|Estaba lleno cuando empezamos.
Ved Brok, at vi har lånt hans ambolt?|¿Brok sabe que tomamos prestado su yunque?
Han ved, at den er væk.|Sabe que ya no está.
Nu mangler vi kun noget tungere.|Ahora solo nos falta algo más pesado.
Kig ikke på Brok. Han kan mærke det.|No mires a Brok. Lo nota.
Kort vej op. Det kalder jeg teknik.|Poco camino hasta arriba. A eso lo llamo técnica.
Gogge tæller, og jeg løfter. Det passer os begge bedst.|Gogge cuenta y yo levanto. Nos conviene a los dos.
En mere. Der er altid en mere.|Una más. Siempre hay una más.
Jeg kan se helt til klostret herfra. Jake tager mit ord for det.|Desde aquí veo hasta el monasterio. Jake confía en mi palabra.
Formen er i orden. Det er tallene, der driller.|La forma está bien. Los números son el problema.
Vil du tælle? Du skal bare stoppe ved otte.|¿Quieres contar? Solo tienes que parar en ocho.
Jake og Gogge|Jake y Gogge`};
