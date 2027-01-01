/* DREADKNELL på portugisisk, som det tales i Brasilien (você). Hentes først, når sproget er valgt (sprog.js). Øverst står reglerne for navne, der sættes sammen, og nederst alle linjer som "dansk|portugisisk". Navne og faste ord: kilder/sprog/ordliste.md */
ORD.pt={
  og:' e ',pct:'',lille:1,
  af:{ed:['cruel||cruéis','da Ira'],dmg:['afiado','das Feridas'],hp:['vigoroso','da Vida'],mp:['lunar||lunares','das Almas'],arm:['endurecido','da Pedra'],crit:['certeiro','da Precisão'],cdm:['letal||letais','do Carrasco'],leech:['vampírico','do Sangue'],as:['veloz||velozes','da Pressa'],ms:['ágil||ágeis','da Fuga'],str:['colossal||colossais','da Força'],dex:['felino','da Astúcia'],vit:['tenaz||tenazes','da Resistência'],ene:['sábio','da Sabedoria'],reg:['regenerador|regeneradora|regeneradores|regeneradoras','da Cura'],mf:['afortunado','da Fortuna'],cdr:['atemporal||atemporais','da Calma'],burn:['ardente','do Fogo'],dodge:['espectral||espectrais','da Névoa'],thorn:['espinhoso','dos Espinhos'],sk:['magistral||magistrais','da Maestria']},
  mod:{Lynhurtig:'fulminante',Knusende:'esmagador|esmagadora|esmagadores|esmagadoras',Ubøjelig:'inflexível||inflexíveis',Brændende:'ardente',Frostbidt:'congelado',Blodsugende:'sanguinário',Tordnende:'trovejante',Skærmet:'blindado',Flygtig:'fugidio',Sprængfarlig:'explosivo',Strålende:'radiante',Giftig:'venenoso',Dragende:'arrastador|arrastadora|arrastadores|arrastadoras',Mangfoldig:'múltiplo',Helende:'curandeiro',Opildnende:'encorajador|encorajadora|encorajadores|encorajadoras',Genfødt:'renascido',Regnende:'chuvoso',Lænket:'acorrentado'},
  koen:s=>/^Sabres\b/i.test(s)?2:/^(Adagas|Lâminas|Luvas|Manoplas|Botas)(?!\w)/i.test(s)?3:/^(Espada|Foice|Cota|Armadura|Aranha|Sereia|Cria|Garra|Safira|Esmeralda|Ametista|Parte)(?!\w)/i.test(s)?1:0,
  boej(a,g){const L=a.split('|');if(L.length>1)return g>1?L[g]||L[2]:g&&L[1]||L[0];return(g%2?a.replace(/o$/,'a'):a)+(g>1?'s':'')},
  ting(b,p,q){return b+' '+this.boej(this.af[p][0],this.koen(b))+(q?' '+this.af[q][1]:'')},
  udv(b,L){const g=this.koen(b);return storF(b)+' '+L.map(m=>this.boej(this.mod[m],g)).join(', ')},
  aeld(s){return s+' '+this.boej('ancestral||ancestrais',this.koen(s))},
  ra:['do Pesar','das Cinzas','de Sangue','da Noite','de Osso','da Sombra','da Morte','do Inverno','da Tumba','de Ferro','das Almas','de Espinhos','da Mentira','da Lua'],rb:['Mordida','Garra','Canção','Corte','Guardião','Sussurro','Juramento','Abraço','Chama','Coroa','Presa','Chamado','Enxame','Fúria'],
  raad:(a,b)=>b+' '+a,
  sten:{Flækket:'rachado',Klar:'claro',Fejlfri:'perfeito',Strålende:'radiante',Kongelig:'real'},stenN(q,s){return s+' '+this.boej(this.sten[q],this.koen(s))},
  saet:{vogter:['Guardião das Cinzas','do Guardião das Cinzas',{h:'Elmo',a:'Couraça',g:'Luvas',b:'Botas'}],hvisken:['Sussurrador do Abismo','do Sussurrador do Abismo',{h:'Máscara',g:'Garra',m:'Sinal',r:'Selo'}],danser:['Dançarino da Noite','do Dançarino da Noite',{h:'Véu',a:'Traje',g:'Dedos',b:'Sapatos',r:'Anel'}],portvagt:['Último Guardião do Portão','do Último Guardião do Portão',{h:'Viseira',a:'Peitoral',g:'Punhos',b:'Passos',m:'Chave'}],doetre:['Filhas das Cinzas','das Filhas das Cinzas',{h:'Diadema',a:'Túnica',b:'Sandálias',m:'Lágrima',r:'Voto'}],gravkor:['Coro das Tumbas','do Coro das Tumbas',{h:'Crânio',a:'Túnica',g:'Dedos',b:'Pés',r:'Anel'}],vindjaeger:['Caçador do Vento','do Caçador do Vento',{h:'Capuz',a:'Gibão',g:'Garra',b:'Botas',m:'Pena'}],arv:['Herança dos Ferreiros','da Herança dos Ferreiros',{a:'Avental',g:'Luvas',m:'Corrente',r:'Sinete'}]},
  revT:{glemte:'esquecido',druknede:'afogado',hule:'oco',sovende:'adormecido',blinde:'cego',syvende:'sétimo',kolde:'frio',brændte:'queimado',forseglede:'selado',grådige:'ganancioso',tavse:'silencioso',sorte:'negro'},
  revN:{grotte:'f Gruta',mine:'f Mina',hule:'f Caverna',have:'m Jardim',bro:'f Ponte',borg:'f Fortaleza',brønd:'m Poço',labyrint:'m Labirinto',katakombe:'f Catacumba',sal:'m Salão',katedral:'f Catedral',krypt:'f Cripta',passage:'f Passagem',kælder:'m Porão'},
  rev(t,n){const[g,o]=this.revN[n].split(' '),a=this.boej(this.revT[t],g==='f'?1:0);return(g==='f'?'A ':'O ')+(t==='syvende'?storF(a)+' '+o:o+' '+a)},
  // et navn midt i en sætning: kendeordet med lille, og de + o bliver do
  ind(f,v){if(midt(f)&&/^([OA]s?|Aquel[ea]|Seu|Sua) /.test(v))v=lilleF(v);const m=/(^|[\s(])(de|em|a|por) $/i.exec(f),t=/^([oa]s?|aquel[ea]) /.exec(v);
    if(m&&t){const p=m[2].toLowerCase(),o=t[1],n=o[0]==='a'&&o.length>2?{de:'d'+o,em:'n'+o,a:'à'+o.slice(1),por:'por '+o}[p]:{de:'d'+o,em:'n'+o,a:{o:'ao',os:'aos',a:'à',as:'às'}[o],por:'pel'+o}[p];return[f.slice(0,-p.length-1)+(m[2]===p?n:storF(n))+' ',v.slice(t[0].length)]}return[f,v]},
  txt:`DREADKNELL|DREADKNELL
Askeporten|Portão das Cinzas
Den sidste lejr før dybet.|O último acampamento antes do Abismo.
Askeklostret|A Abadia das Cinzas
Brændte ruiner over vandfaldene.|Ruínas queimadas acima das cachoeiras.
De knuste haller|Os Salões Destruídos
Vandfaldsbroen|A Ponte das Cachoeiras
Klagegangen|A Galeria dos Lamentos
Abbedens krypt|A Cripta do Abade
Glødedybet|As Brasas Profundas
Smedjen under verden.|A forja sob o mundo.
Slaggebroerne|As Pontes de Escória
Essen|A Fornalha
Lænkeværket|A Oficina das Correntes
Smeltetronen|O Trono Derretido
Klokkens bund|O Fundo do Sino
Her begyndte det.|Foi aqui que tudo começou.
Det endeløse dyb|O Abismo sem Fim
Ingen historie, ingen bund. Hver etage er sværere og giver bedre bytte.|Sem história, sem fundo. Cada andar é mais difícil e dá um saque melhor.
Gravmarken|Os Campos das Tumbas
Grave, kapeller og vejen op til klostret.|Tumbas, capelas e a estrada que sobe até a abadia.
Den døde skov|A Floresta Morta
Træerne gror stadig. Bare ikke opad.|As árvores ainda crescem. Só que não para cima.
Slaggemarken|Os Campos de Escória
Her løb smedjen over.|Foi aqui que a forja transbordou.
Rugehulen|A Caverna da Ninhada
Noget har lagt æg under kapellet.|Alguma coisa pôs ovos embaixo da capela.
Æggekammeret|A Câmara dos Ovos
Kong Halds høj|O Túmulo do Rei Hald
En konge, der aldrig lagde sig ned.|Um rei que nunca se deitou.
Højens gang|A Passagem do Túmulo
Kongens kammer|A Câmara do Rei
Spejlsalen|O Salão dos Espelhos
Du er her allerede.|Você já está aqui.
Glasgangen|A Passagem de Vidro
Skjult hule|Caverna oculta
Den druknede kælder|O Porão Inundado
Smuglernes hul|O Buraco dos Contrabandistas
Rævens grav|A Toca da Raposa
Rodkælderen|O Porão das Raízes
Svampegrotten|A Gruta dos Cogumelos
Under den væltede eg|Sob o Carvalho Caído
Den kolde skorsten|A Chaminé Fria
Slaggelommen|O Bolsão de Escória
Smedens gemme|O Esconderijo do Ferreiro
Prøvebanen|O Campo de Treino
Her kan du øve dig. Intet tæller med.|Aqui você pode praticar. Nada conta.
Intet tæller med her|Aqui nada conta
Dagens prøve|Provação do dia
Etage {0}|Andar {0}
Prøve {0} af 3|Provação {0} de 3
Sjæleløs|Desalmado
Glødeedderkop|Aranha de brasa
Kultist|Cultista
Gravskytte|Arqueiro das tumbas
Klagegenfærd|Espectro lamentoso
Gravvogter|Guardião das tumbas
Smeltegolem|Golem derretido
Dødemaner|Invocador dos mortos
Skjolddrager|Porta-escudo
Gravløber|Corredor das tumbas
Slaggebarn|Cria de escória
Klagesanger|Cantor fúnebre
Skattetyven|Ladrão de tesouros
Abbed Morvar|O abade Morvar
Kharn Smeltefyrste|Kharn, senhor da Fundição
Stemmen i dybet|A Voz do Abismo
Stemmen|A Voz
Æggemoderen|A Mãe dos Ovos
Kong Hald|O rei Hald
Skyggen af dig|A Sua Sombra
Den sultne Asger|Asger, o Faminto
Rane Knoglekæbe|Rane Queixo-de-Osso
Søster Sod|Irmã Fuligem
Bue-Birthe|Birthe do Arco
Den tredje bror|O Terceiro Irmão
Halvard Uden Hoved|Halvard Sem-Cabeça
Mor Mørke|Mãe Trevas
Ligtoget|O Cortejo Fúnebre
Det kaldte|O Invocado
Vogteren af {0}|O Guardião: {0}
Herolden|O Arauto
Skyggevæver|Tecelão das Sombras
Hurtig snigmorder med to krumme klinger. Rammer mange gange og forsvinder i skyggerne.|Um assassino veloz com duas lâminas curvas. Golpeia muitas vezes e some nas sombras.
Klinge|Lâmina
Skygge|Sombra
Instinkt|Instinto
Skyggehvirvel|Turbilhão de sombras
Drej rundt og skær alle omkring dig.|Gire e corte todos à sua volta.
Sugende hvirvel|Turbilhão voraz
Trækker fjender ind til dig og heler dig, når du rammer.|Puxa os inimigos até você e cura você quando acerta.
Kastet hvirvel|Turbilhão lançado
Hvirvlen flyver frem og bliver stående i to sekunder, mens du selv kæmper videre.|O turbilhão voa para a frente e fica dois segundos no lugar enquanto você continua lutando.
Dolkeregn|Chuva de adagas
Kast en vifte af dolke, der går gennem fjender.|Lance um leque de adagas que atravessam os inimigos.
Nålekrans|Coroa de agulhas
Dolkene flyver ud til alle sider på én gang.|As adagas voam para todos os lados de uma só vez.
Hjemvendte dolke|Adagas que retornam
Dolkene vender om og rammer igen på vejen tilbage. Hver dolk, du griber, giver mana.|As adagas dão meia-volta e acertam de novo no retorno. Cada adaga que você pega dá mana.
Klingestorm|Tempestade de lâminas
En lang hvirvel, hvor du frit kan gå.|Um turbilhão longo durante o qual você pode andar livremente.
Stormens øje|Olho da tempestade
Trækker fjender ind. Hvert drab gør stormen længere.|Puxa os inimigos. Cada morte prolonga a tempestade.
Løssluppen storm|Tempestade à solta
Stormen jager selv fjenderne i fem sekunder, mens du gør noget andet.|A tempestade caça os inimigos sozinha por cinco segundos enquanto você faz outra coisa.
Hvæssede klinger|Lâminas afiadas
+7 % skade pr. rang.|+7% de dano por grau.
Hurtige hænder|Mãos rápidas
+6 % angrebsfart pr. rang.|+6% de velocidade de ataque por grau.
Skyggespring|Salto sombrio
Spring til en fjende, og ram alle ved landingen.|Salte até um inimigo e acerte todos ao pousar.
Blodspring|Salto de sangue
Dræber du en fjende, når du lander, kan du springe igen med det samme.|Se você matar um inimigo ao pousar, pode saltar de novo na hora.
Efterladt skygge|Sombra deixada para trás
En skygge bliver stående, hvor du var. Den lokker fjenderne til sig og eksploderer.|Uma sombra fica onde você estava. Ela atrai os inimigos e explode.
Mørk nova|Nova sombria
En bølge af mørke, der gør fjender langsomme.|Uma onda de escuridão que deixa os inimigos lentos.
Frossen nat|Noite congelada
Fjenderne fryser helt fast i halvandet sekund.|Os inimigos ficam congelados por um segundo e meio.
Tre bølger|Três ondas
Tre bølger efter hinanden. Hver er større end den forrige.|Três ondas seguidas. Cada uma é maior que a anterior.
Skyggetvilling|Gêmeo sombrio
En skygge af dig selv kæmper med i 12 sekunder.|Uma sombra de você luta ao seu lado por 12 segundos.
To skygger|Duas sombras
To tvillinger i stedet for én. De slår lidt svagere.|Dois gêmeos em vez de um. Eles batem um pouco mais fraco.
Spejlbillede|Reflexo
Tvillingen gør dine andre evner efter med halv styrke.|O gêmeo imita as suas outras habilidades com metade da força.
Dødsmærke|Marca da morte
+14 % kritisk skade pr. rang.|+14% de dano crítico por grau.
Smidighed|Agilidade
+3 % undvigelse og +2 % fart pr. rang.|+3% de esquiva e +2% de velocidade por grau.
Blodtørst|Sede de sangue
Du heles for 1 % af din skade pr. rang.|Você se cura em 1% do seu dano por grau.
Rusens mester|Mestre do frenesi
Din combo giver 12 % mere skadebonus pr. rang.|O seu combo dá 12% a mais de bônus de dano por grau.
Dræberblik|Olhar assassino
+4 % kritisk chance pr. rang.|+4% de chance de crítico por grau.
Gravridder|Cavaleiro da Tumba
Tungt pansret kriger med skjold og hellig ild. Tåler meget og slår hårdt.|Guerreiro de armadura pesada, com escudo e fogo sagrado. Aguenta muito e bate forte.
Våben|Arma
Tro|Fé
Panser|Armadura
Skjoldstød|Golpe de escudo
Stød skjoldet frem, og lam fjenderne foran dig.|Avance o escudo e atordoe os inimigos à sua frente.
Stormløb|Investida
Løb gennem fjenderne, og vælt dem omkuld.|Corra através dos inimigos e derrube-os.
Gravhammer|Martelo sepulcral
Et slag i jorden, der ryster hele rummet.|Um golpe no chão que sacode a sala inteira.
Tunge slag|Golpes pesados
+8 % skade pr. rang.|+8% de dano por grau.
Kampraseri|Fúria de batalha
+5 % angrebsfart og +2 % kritisk pr. rang.|+5% de velocidade de ataque e +2% de crítico por grau.
Hellig ild|Fogo sagrado
Flammer brænder omkring dig og følger med.|Chamas ardem à sua volta e seguem você.
Krigsråb|Grito de guerra
Mere skade, rustning og fart i 9 sekunder.|Mais dano, armadura e velocidade por 9 segundos.
Himmelsøjle|Pilar celestial
Lyssøjler slår ned over fjenderne.|Pilares de luz caem sobre os inimigos.
Helligt våben|Arma sagrada
Dine slag brænder for 8 % af skaden pr. rang.|Os seus golpes queimam 8% do dano por grau.
Jernhud|Pele de ferro
+7 rustning pr. rang.|+7 de armadura por grau.
Stålvilje|Vontade de aço
+7 % liv pr. rang.|+7% de vida por grau.
Tornepanser|Armadura de espinhos
Fjender, der rammer dig, tager 25 % af din skade pr. rang.|Inimigos que acertam você recebem 25% do seu dano por grau.
Genopretning|Recuperação
+1,5 liv i sekundet pr. rang.|+1,5 de vida por segundo por grau.
Askeheks|Bruxa das Cinzas
Kaster ild, is og lyn på afstand og kalder de døde til hjælp. Stærk, men skrøbelig.|Lança fogo, gelo e raios de longe e chama os mortos para ajudar. Poderosa, mas frágil.
Ild|Fogo
Is og lyn|Gelo e raio
Død|Morte
Ildkugle|Bola de fogo
En kugle af ild, der eksploderer.|Uma bola de fogo que explode.
Meteor|Meteoro
Kald en brændende sten ned fra mørket.|Faça cair uma pedra em chamas da escuridão.
Askestorm|Tempestade de cinzas
Ild regner over et stort område.|Chove fogo sobre uma grande área.
Glød|Brasa
+6 % skade og 4 % brandskade pr. rang.|+6% de dano e 4% de dano de queimadura por grau.
Hurtig tunge|Língua ágil
+5 % kastefart og 4 % kortere ventetid pr. rang.|+5% de velocidade de conjuração e 4% menos de recarga por grau.
Isnova|Nova de gelo
En ring af is, der gør fjender langsomme.|Um anel de gelo que deixa os inimigos lentos.
Kædelyn|Corrente de raios
Lyn, der springer fra fjende til fjende.|Raios que saltam de inimigo em inimigo.
Isgrav|Tumba de gelo
Et felt af is, der bremser og skader.|Um campo de gelo que retarda e fere.
Isnende blik|Olhar gélido
+3 % kritisk chance og +6 % kritisk skade pr. rang.|+3% de chance de crítico e +6% de dano crítico por grau.
Rejs knogler|Erguer ossos
Et skelet kæmper for dig i 22 sekunder.|Um esqueleto luta por você durante 22 segundos.
Sjælebrønd|Poço das almas
+14 mana og +1 mana i sekundet pr. rang.|+14 de mana e +1 de mana por segundo por grau.
Askeskjold|Escudo de cinzas
+5 % liv og +5 rustning pr. rang.|+5% de vida e +5 de armadura por grau.
Dødshøst|Colheita da morte
Hvert drab giver 3 liv og 3 mana pr. rang.|Cada morte dá 3 de vida e 3 de mana por grau.
Skyggeparade|Aparada sombria
Løft klingerne lige før et slag. Slaget preller af, fjenden vakler, og du slår igen. Skud flyver tilbage.|Erga as lâminas logo antes de um golpe. Ele ricocheteia, o inimigo cambaleia e você revida. Os disparos voltam.
Skjoldmur|Parede de escudo
Stå bag skjoldet et øjeblik og tag næsten ingen skade. Løfter du det lige før et slag, vakler fjenden.|Fique um instante atrás do escudo e quase não receba dano. Se você o erguer logo antes de um golpe, o inimigo cambaleia.
Askeslør|Véu de cinzas
Et slør af aske tager næste slag og kaster fjenderne tilbage. Skud flyver tilbage.|Um véu de cinzas absorve o próximo golpe e empurra os inimigos. Os disparos voltam.
Tusind skygger|Mil sombras
Du bliver til skygge og skærer dig gennem alle fjender omkring dig. Intet kan ramme dig imens.|Você vira sombra e corta todos os inimigos à sua volta. Nada pode acertar você enquanto isso.
Dommens klokke|Sino do Juízo
Tre klokkeslag ryster jorden, hvert større end det forrige. Du heles for 30 % af dit liv.|Três badaladas sacodem o chão, cada uma maior que a anterior. Você recupera 30% da sua vida.
Askens time|A Hora das Cinzas
Himlen falder ned. Ild rammer fjenderne omkring dig i tre sekunder.|O céu desaba. O fogo atinge os inimigos à sua volta por três segundos.
Almindelig|Comum
Magisk|Mágico
Sjælden|Raro
Sæt|Conjunto
Unik|Único
Hjelm|Elmo
Rustning|Armadura
Handsker|Luvas
Støvler|Botas
Amulet|Amuleto
Ring|Anel
Krumme dolke|Adagas curvas
Natklinger|Lâminas noturnas
Afgrundssabler|Sabres abissais
Langsværd|Espada longa
Stridsøkse|Machado de guerra
Bøddelsværd|Espada de carrasco
Askestav|Cajado de cinzas
Runestav|Cajado rúnico
Dybets stav|Cajado do Abismo
Læderhætte|Capuz de couro
Jernhjelm|Elmo de ferro
Kronehjelm|Elmo coroado
Læderkofte|Gibão de couro
Ringbrynje|Cota de malha
Pladepanser|Armadura de placas
Læderhandsker|Luvas de couro
Jernhandsker|Manoplas de ferro
Rejsestøvler|Botas de viagem
Jernstøvler|Botas de ferro
Rustne klinger|Lâminas enferrujadas
skade|de dano
% skade|% de dano
liv|de vida
% liv|% de vida
mana|de mana
rustning|de armadura
% kritisk chance|% de chance de crítico
% kritisk skade|% de dano crítico
% livsdræn|% de roubo de vida
% angrebsfart|% de velocidade de ataque
% fart|% de velocidade
styrke|de força
behændighed|de destreza
udholdenhed|de vitalidade
energi|de energia
liv i sekundet|de vida por segundo
% flere fund|% de achados
% kortere ventetid|% menos de recarga
% brandskade|% de dano de queimadura
% undvigelse|% de esquiva
% torne|% de espinhos
til alle lærte evner|em todas as habilidades aprendidas
% guld|% de ouro
mana i sekundet|de mana por segundo
% combo-bonus|% de bônus de combo
liv og mana pr. drab|de vida e mana por morte
kritisk chance|chance de crítico
kritisk skade|dano crítico
livsdræn|roubo de vida
angrebsfart|velocidade de ataque
fart|velocidade
flere fund|achados
kortere ventetid|menos recarga
brandskade|dano de queimadura
undvigelse|esquiva
torne|espinhos
guld|de ouro
combo-bonus|bônus de combo
Kritiske slag udløser nogle gange en skyggenova.|Golpes críticos às vezes disparam uma nova de sombras.
Du efterlader ild, når du ruller.|Você deixa fogo para trás quando rola.
Dine slag kaster nogle gange lyn mod tre fjender.|Os seus golpes às vezes lançam raios em três inimigos.
Dine projektiler får følge af et ekstra.|Um projétil extra acompanha os seus.
Fjender eksploderer, når de dør.|Os inimigos explodem ao morrer.
Eliksirer udløser en brændende nova.|As poções disparam uma nova ardente.
Dine slag gør fjender langsomme.|Os seus golpes deixam os inimigos lentos.
Fjender under 15 % liv dør med det samme. Gælder ikke bosser.|Inimigos abaixo de 15% de vida morrem na hora. Não vale para chefes.
Én gang pr. etage rejser du dig igen med halvt liv.|Uma vez por andar, você se levanta de novo com metade da vida.
Guld heler dig.|O ouro cura você.
Mens hvirvlen drejer, flyver der dolke ud til alle sider.|Enquanto o turbilhão gira, adagas voam para todos os lados.
Dolkene eksploderer i alt, de rammer.|As adagas explodem em tudo o que acertam.
Når du lander, slår en Mørk nova ud fra dig.|Ao pousar, uma Nova sombria explode de você.
Novaen trækker fjender ind og sætter ild til dem.|A nova puxa os inimigos e os incendeia.
Tvillingen forsvinder aldrig, og dens slag heler dig.|O gêmeo nunca some, e os golpes dele curam você.
Når stormen slutter, slipper den al sin kraft i ét brag.|Quando a tempestade acaba, ela solta toda a sua força em um só estouro.
Kritiske slag kalder nogle gange en brændende sten ned.|Golpes críticos às vezes fazem cair uma pedra em chamas.
Under 35 % liv slår du 60 % hårdere.|Abaixo de 35% de vida, você bate 60% mais forte.
Dine evner har 20 % chance for at gentage sig selv gratis.|As suas habilidades têm 20% de chance de se repetir de graça.
Når du ruller, eksploderer det sted, du lander.|Quando você rola, o lugar onde você para explode.
Tusind nåle|Mil Agulhas
Danserens fangarme|Tentáculos do Dançarino
Den, der falder|Aquele que Cai
Sugende mørke|Trevas Vorazes
Den andens ansigt|O Rosto do Outro
Kappen fra stormens øje|Manto do Olho da Tempestade
Morvars sidste bøn|Última Prece de Morvar
Klokkeknuser|Quebra-sinos
Den tavse abbeds stav|Cajado do Abade Calado
Kharns hjørnetænder|Presas de Kharn
Smeltefyrstens dom|Sentença do Senhor da Fundição
Essens hjerte|Coração da Fornalha
Den hule krone|Coroa Oca
Druknet ansigt|Rosto Afogado
Nattens hud|Pele da Noite
Glødekappen|Manto de Brasas
Tyvens sidste greb|Última Garra do Ladrão
Bødlens håndtryk|Aperto de Mão do Carrasco
Askefjed|Passo de Cinzas
Vandfaldets skridt|Passos da Cachoeira
Dybets øje|Olho do Abismo
Lænken fra smedjen|Corrente da Forja
Sjælebryder|Quebra-almas
Skillingen fra det hinsides|Moeda do Além
Natten før verden|A Noite antes do Mundo
Den sidste klokke|O Último Sino
Stemmens strube|Garganta da Voz
Askekongens kåbe|Túnica do Rei das Cinzas
Tordenens hæle|Calcanhares do Trovão
Ekko af i går|Eco de Ontem
Den niende ed|O Nono Juramento
Rubin|Rubi
Safir|Safira
Topas|Topázio
Smaragd|Esmeralda
Ametyst|Ametista
Flækket|Rachado
Klar|Claro
Fejlfri|Perfeito
Strålende|Radiante
Kongelig|Real
Saml alle|Fundir todas
{0} sten bliver til {1}|{0} gemas viram {1}
{0} sten er samlet til {1}|{0} gemas fundidas em {1}
Du har {0} af 3. Tre ens bliver til én bedre.|Você tem {0} de 3. Três iguais viram uma melhor.
Kampens alter|Altar do Combate
+40 % skade|+40% de dano
Vindens alter|Altar do Vento
+25 % fart og angrebsfart|+25% de velocidade e velocidade de ataque
Stenens alter|Altar da Pedra
+60 rustning|+60 de armadura
Sjælens alter|Altar da Alma
Meget hurtig mana|Mana muito rápida
Rigdommens alter|Altar da Riqueza
Flere fund og mere guld|Achados melhores e mais ouro
Normal|Normal
Første rejse|Primeira jornada
Rejse|Jornada
Nem|Fácil
Svær|Difícil
Iron|Iron
Blood|Blood
Bone|Bone
Som dybet er flest.|O Abismo como a maioria o conhece.
Mareridt|Pesadelo
Fjender er op til 11 niveauer højere, hurtigere og oftere udvalgte. De bliver stærkere, når du gør. Ældgamle ting kan falde.|Os inimigos têm até 11 níveis a mais, são mais rápidos e há mais escolhidos. Eles ficam mais fortes quando você fica. Itens ancestrais podem cair.
Askens dom|Juízo das Cinzas
Fjender er op til 23 niveauer højere og langt stærkere, når du nærmer dig niveau 40. Her falder det bedste, der findes.|Os inimigos têm até 23 níveis a mais e são muito mais fortes quando você se aproxima do nível 40. Aqui cai o melhor que existe.
Vrimmel|Enxame
Der er flere fjender i hvert rum|Há mais inimigos em cada sala
Glasknive|Facas de vidro
Du slår dobbelt så hårdt og tåler det halve|Você bate duas vezes mais forte e aguenta a metade
Stormfart|Velocidade de tempestade
Alt går hurtigere, også dig|Tudo fica mais rápido, você também
Efterglød|Rescaldo
Døde fjender efterlader ild|Inimigos mortos deixam fogo
De udvalgte|Os Escolhidos
Langt flere lysende fjender med bedre bytte|Muito mais inimigos brilhantes com saque melhor
Frostnat|Noite de geada
Fjendernes slag gør dig langsom|Os golpes dos inimigos reduzem a sua velocidade
Kæmper|Gigantes
Fjender er større, sejere og mere værd|Os inimigos são maiores, mais resistentes e valem mais
Guldfeber|Febre do ouro
Tre gange så meget guld|Três vezes mais ouro
Lænket lyn|Raio encadeado
Dine slag springer videre som lyn|Os seus golpes saltam adiante como raios
Blodmåne|Lua de sangue
Du heles, når du dræber, men eliksirer virker kun halvt|Matar cura você, mas as poções só fazem metade do efeito
Tænder faklerne|Acendendo as tochas
Kunne ikke starte 3D-grafikken|Não foi possível iniciar os gráficos 3D
Spillebane|Área de jogo
Karakter|Personagem
Taske|Bolsa
Evner|Habilidades
Menu|Menu
Rul|Rolar
Drik eliksir|Beber poção
Angrib|Atacar
Tom plads|Espaço vazio
Luk|Fechar
Udstyr|Equipamento
Opgaver|Missões
Spil|Jogo
Tryk på en ting for at se den, eller træk den over på helten. Grøn pil betyder, at den er bedre end det, du har på.|Toque em um item para vê-lo ou arraste-o até o seu herói. Uma seta verde quer dizer que ele é melhor do que o que você está usando.
Der er ikke et tomt hul i den|Não tem nenhum engaste livre
Slip den på en ting med et tomt hul|Solte em um item com um engaste livre
Terningen er fuld|O cubo está cheio
Læg ting fra tasken i, og se, om den svarer.|Coloque itens da bolsa e veja se ele responde.
Tryk på en ting, eller træk den over i terningen.|Toque em um item ou arraste-o para o cubo.
Sæt i {0}|Engastar: {0}
Du har ingen tomme huller i dit udstyr.|O seu equipamento não tem engastes livres.
Smadr|Destruir
Tag af|Tirar
Tag på|Equipar
Taske {0} af {1}|Bolsa {0} de {1}
{0} guld|{0} de ouro
Tag det bedste på|Equipar o melhor
Smadr det ringere|Destruir o pior
Sættes i udstyr med et tomt hul.|Encaixa em equipamento com um engaste livre.
I våben: {0}|Em armas: {0}
I andet udstyr: {0}|Em outros equipamentos: {0}
{0}, {1}, niveau {2}|{0}, {1}, nível {2}
Sæt, {0} af 4 på.|Conjunto, {0} de 4 equipados.
2 dele: {0}|2 peças: {0}
4 dele: {0}|4 peças: {0}
Skade|Dano
Overlevelse|Sobrevivência
{0} {1} % af din skade.|{0} {1}% do seu dano.
{0} {1} % af din skade flere gange i sekundet.|{0} {1}% do seu dano várias vezes por segundo.
Forsvar|Defesa
Ultimativ|Suprema
Altid med|Sempre pronta
Du kan vælge én af de to fra rang {0}. Tryk på dem for at se dem.|Você pode escolher uma das duas a partir do grau {0}. Toque nelas para vê-las.
Vælg én af de to. Siden kan du skifte i lejren.|Escolha uma. Depois pode trocá-la no acampamento.
Låst herude. Skift gratis i lejren.|Bloqueado aqui fora. Troque de graça no acampamento.
Her i lejren kan du skifte gratis.|Aqui no acampamento você pode trocar de graça.
Her kan du skifte frit.|Aqui você pode trocar à vontade.
Du kan skifte, til du lukker menuen.|Você pode trocar até fechar o menu.
Udgaver skiftes i lejren|As versões são trocadas no acampamento
{0} valg venter. Tryk på det, der lyser|{0} escolhas esperam. Toque no que brilha
Vælg en udgave:|Escolha uma versão:
Du har fået en ny skikkelse|Você tem uma nova forma
En evne kan få begge former|Uma habilidade pode ter as duas formas
Koster ikke mana. Ventetid {0} sek., kortere når du parerer|Não custa mana. Recarga {0} s, menor quando você apara
Fyldes, når du slår, dræber og parerer|Enche quando você acerta, mata e apara
Åbner på niveau {0}|Libera no nível {0}
Har sin egen knap og skal ikke læres|Tem botão próprio e não precisa ser aprendida
{0} af {1}|{0} de {1}
{0} mana, ventetid {1} sek.|{0} de mana, recarga {1} s
Virker altid.|Sempre ativa.
Kræver niveau {0}|Requer nível {0}
Fuldt lært|Aprendida por completo
Forbedr|Melhorar
Lær|Aprender
Forbedr, {0} point|Melhorar, {0} pontos
Lær, {0} point|Aprender, {0} pontos
Knap {0}|Botão {0}
Nulstil alle evner for {0} guld|Redefinir as habilidades por {0} de ouro
Evnerne bygger nu på hinanden|As habilidades agora se encadeiam
Du har fået 1 evnepoint tilbage|Você recebeu 1 ponto de habilidade de volta
Du har fået {0} evnepoint tilbage|Você recebeu {0} pontos de habilidade de volta
Evnepoint til overs|Pontos de habilidade de sobra
Et evnepoint blev til et mesterpoint. Brug det under Karakter|Um ponto de habilidade virou um ponto de maestria. Use-o em Personagem
{0} evnepoint blev til mesterpoint. Brug dem under Karakter|{0} pontos de habilidade viraram pontos de maestria. Use-os em Personagem
Træet er fyldt. {0} point er gemt til vejens evne|A árvore está completa. {0} guardados para a habilidade do seu caminho
Træet er fyldt. Nye evnepoint bliver til mesterpoint|A árvore está completa. Novos pontos viram pontos de maestria
Brug mesterpoint|Usar maestria
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Du har {0} at give.|Os pontos de habilidade que não cabem mais na árvore viram pontos de maestria. Você tem {0} para distribuir.
Evnepoint, der ikke er plads til i træet, bliver til mesterpoint. Fra niveau {0} giver erfaring dem også.|Os pontos de habilidade que não cabem mais na árvore viram pontos de maestria. A partir do nível {0}, a experiência também os dá.
Brug dem under Evner|Use-os em Habilidades
Nulstil alle evner gratis|Redefinir as habilidades de graça
Lær først {0}|Aprenda antes {0}
Kræver mindst ét point i evnen lige ovenover.|Requer pelo menos um ponto na habilidade logo acima.
Næste point|Próximo ponto
Nu|Agora
{0} sek.|{0} s
Varighed|Duração
Skud|Disparos
Spring|Saltos
På én gang|Ao mesmo tempo
Styrke|Força
rustning og skade|armadura e dano
Behændighed|Destreza
kritisk chance og fart|chance de crítico e velocidade
kritisk chance og fart, skade|chance de crítico e velocidade, dano
Udholdenhed|Vitalidade
Energi|Energia
mana og skade|mana e dano
Skade i sekundet|Dano por segundo
Liv|Liv
Mana|Mana
{0} ({1} % mindre skade)|{0} ({1}% menos de dano)
Kritisk chance|Chance de crítico
Kritisk skade|Dano crítico
Angrebsfart|Velocidade de ataque
Fart|Velocidade
Undvigelse|Esquiva
Livsdræn|Roubo de vida
Flere fund|Achados
Fældede fjender|Inimigos abatidos
Dybeste etage|Andar mais fundo
ingen endnu|nenhum ainda
{0}, niveau {1}|{0}, nível {1}
Du har {0} egenskabspoint|Você tem {0} pontos de atributo
Du får 3 egenskabspoint pr. niveau|Você ganha 3 pontos de atributo por nível
Mere {0}|Mais {0}
Fordel for mig|Distribuir por mim
Lyd|Som
Effekter|Efeitos
Musik|Música
Slå al lyd fra|Desligar todo o som
Skærm|Tela
Vis skadetal|Mostrar números de dano
Rystelser|Tremor da tela
Batterisparer|Economia de bateria
Roligere billede og færre effekter. Skærmen hviler, når du holder pause.|Imagem mais calma e menos efeitos. A tela descansa quando você faz uma pausa.
Tændt, fordi din telefon sparer på strømmen.|Ativada porque seu celular está poupando energia.
Tænder selv, når telefonen sparer på strømmen.|Liga sozinha quando o celular poupa energia.
Dit eget valg gælder igen, når batterispareren er slukket.|Sua própria escolha volta a valer quando a economia de bateria está desligada.
Hviler. Tryk for at fortsætte|Em repouso. Toque para continuar
Kortets størrelse|Tamanho do mapa
Størst|Máximo
Rute på kortet|Rota no mapa
Pil, der viser vej|Seta que mostra o caminho
Vis billeder i sekundet|Mostrar quadros por segundo
Mål en stor kamp|Medir uma grande luta
Mål igen|Medir de novo
Sidste måling: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Última medição: {0} quadros por segundo, {1} no pior momento, {2} engasgos, {3}
Store kampe: {0} billeder i sekundet, {1} når det er tungest, {2} hak, {3}|Grandes lutas: {0} quadros por segundo, {1} no pior momento, {2} engasgos, {3}
Måler. {0} sekunder igen|Medindo. Faltam {0} segundos
Spillet gemmer selv. Du kan stoppe når som helst.|O jogo salva sozinho. Você pode parar quando quiser.
Nyt|Novo
Grafik|Gráficos
Automatisk|Automático
Mellem|Média
Flydende|Fluido
Balance|Equilibrado
Flot|Bonito
Måler din telefon og vælger selv|Mede seu celular e escolhe por você
Kører lettest og sparer på batteriet|O mais leve, poupa bateria
Næsten lige så flot, men lettere at køre|Quase tão bonito, mas mais leve
Alt er slået til|Tudo está ligado
Lige nu:|Agora:
Gnister og dis|Faíscas e névoa
Fjender og farefelter er lige tydelige på dem alle.|Os inimigos e as zonas de perigo ficam igualmente visíveis em todos.
Kamera|Câmera
Tæt|Perto
Langt|Longe
Sprog|Idioma
Styring|Controles
Du kan ikke gå uden våben|Você não pode andar sem arma
1 ting er smadret|1 item destruído
{0} ting er smadret|{0} itens destruídos
giver intet|não dá nada
Du har taget {0} ting på|Você equipou {0} itens
Du har allerede det bedste på|Você já está usando o melhor
Du mangler guld|Falta ouro
Vejsten|Pedra de viagem
Dødsport|Portal da morte
Vejstenen|A Pedra de Viagem
Om spillet|Sobre o jogo
{0} af {1} lande fundet|{0} de {1} terras encontradas
Prøver|Provações
Dungeons fundet|Masmorras encontradas
Steder fundet|Lugares encontrados
Samlet fremgang|Progresso total
Steder|Lugares
Glemte lys|Luzes esquecidas
Bosser|Chefes
Lande|Terras
I gang: {0}|Em andamento: {0}
Tal med {0} her i landet|Fale com {0} aqui nesta terra
Historien fører dig hertil|A história vai trazer você até aqui
Der kommer flere, når du er nået længere|Mais virão quando você tiver avançado
Se efter søjler af lys langt fra vejen|Procure pilares de luz longe da estrada
Kolde fyrfade, langt fra vejen|Braseiros frios, longe da estrada
Kommer kun om natten|Só aparece à noite
Nogle kommer kun om natten|Alguns só aparecem à noite
Kommer kun en gang imellem|Só aparece de vez em quando
Gå ned i {0}|Desça até {0}
Én venter bag dødsporten|Um deles espera atrás do portal da morte
Du har ikke fundet vejen endnu|Você ainda não encontrou o caminho
1 land er ikke fundet endnu|1 terra ainda não encontrada
{0} lande er ikke fundet endnu|{0} terras ainda não encontradas
Belønningen ved 100 %|A recompensa em 100%
Den er din, og den bliver hos dig|É sua e fica com você
Den venter på dig i lejren|Espera por você no acampamento
Der er kommet nyt i verden, siden du klarede det hele|Há novidades no mundo desde que você completou tudo
Titlen|O título
Den, der så det hele|Quem viu tudo
{0} for altid|{0} para sempre
En legendarisk ting til din klasse|Um item lendário para a sua classe
Farven, magien og fodsporene Morgenrøde|A cor, a magia e as pegadas Aurora
En fest i lejren|Uma festa no acampamento
Morgenrøde|Aurora
Klar 100 % af verden med en helt|Complete 100% do mundo com um herói
Du har klaret alt i hele verden|Você completou tudo no mundo inteiro
Der venter noget på dig i lejren|Algo espera por você no acampamento
Farven, magien og fodsporene Morgenrøde ligger under Udseende|A cor, a magia e as pegadas Aurora estão em Aparência
100 % klaret|100% completo
Rejs hertil|Viajar para cá
Luk siden|Fechar o painel
Ukendt land|Terra desconhecida
Der går en vej hertil fra {0}.|Uma estrada chega até aqui vinda de {0}.
Gå selv derhen, så letter tågen.|Vá até lá e a névoa vai se dissipar.
Genvejen til lejren er åben|O atalho para o acampamento está aberto
Sværhed: {0}|Dificuldade: {0}
Porten står i {0}. Gå selv derhen første gang.|O portal fica em {0}. Na primeira vez, vá a pé.
Porten står i {0}, men den er låst, til {1} er faldet. Gå selv derhen første gang.|O portal fica em {0}, mas continua trancado até {1} cair. Na primeira vez, vá a pé.
{0} Niveau {1} til {2}.|{0} Nível {1} a {2}.
{0} Niveau {1}.|{0} Nível {1}.
Du er her|Você está aqui
Lejren|O acampamento
Niveau {0} til {1}|Nível {0} a {1}
Vejstenen er ikke fundet|Pedra de viagem não encontrada
Ylvas varer|Loja da Ylva
Stadig i live. Kræfterne beholder jeg, men vejret må du gerne trække lidt endnu.|Ainda com vida. Fico com as suas forças, mas pode respirar mais um pouco.
Kan du mærke jorden? Han bærer klokken for mig nu.|Sente o chão? Agora ele carrega o sino para mim.
Et lille stykke af dine kræfter slap ud. Det sker ikke igen.|Um pedacinho das suas forças me escapou. Não vai acontecer de novo.
Syv nætter ledte du efter mig. Nu står du her, uden en skramme.|Sete noites me procurando. E aqui está você, sem um arranhão.
Sikke mange kræfter. Dem tager jeg.|Quanta força. Vou ficar com ela.
Stormens hjerte|O coração da tempestade
Fæld dem alle|Acabe com todos
Dér står han. Kan du huske klangen fra sandet?|Lá está ele. Lembra do som que vinha da areia?
Klokken har stået stille siden i går. Tak for det.|O sino está parado desde ontem. Obrigado por isso.
Morvar døbte min søn. Jeg er glad for, at det blev dig.|Morvar batizou meu filho. Que bom que foi você.
Så abbeden er borte. Hvem holder nu døren?|Então o abade se foi. Quem segura a porta agora?
Kharn var min bror. Du gjorde det, jeg ikke kunne.|Kharn era meu irmão. Você fez o que eu não consegui.
Der er ingen røg over Glødkløften i dag.|Hoje não há fumaça sobre o desfiladeiro ardente.
De siger, at du slog en dæmon. Du ser mindre ud, end jeg troede.|Dizem que você matou um demônio. Eu imaginava alguém mais alto.
Jeg sov hele natten. Det har jeg ikke gjort i syv år.|Dormi a noite inteira. Não fazia isso há sete anos.
Hør. Der er ingen, der hvisker.|Escute. Ninguém está sussurrando.
Du er kommet op igen. Det gør folk ellers ikke.|Você voltou para cima. As pessoas não costumam fazer isso.
Jorden rystede, og så blev der stille. Var det ham med klokken?|A terra tremeu e depois ficou quieto. Era aquele do sino?
Så stor som en bakke, siger de. Og du slog den ned.|Grande como uma colina, dizem. E você o derrubou.
Jeg så den gå forbi som barn. Nu går den ikke mere.|Eu o vi passar quando era criança. Agora não anda mais.
Skoven lugter af regn igen.|A floresta cheira a chuva de novo.
De gamle træer knirker anderledes i dag.|As árvores velhas rangem diferente hoje.
Så den kunne altså dø. Godt at vide.|Então ele podia morrer. Bom saber.
Noget stort væltede ude ved karrene. Vi kunne høre det her.|Alguma coisa grande caiu lá perto dos tanques. Deu para ouvir daqui.
Slaggekongen? Ham skræmte min mor os med.|O Rei de Escória? Minha mãe assustava a gente com ele.
Du har aske i håret. Det klæder dig.|Você está com cinza no cabelo. Combina com você.
En konge mindre. Det er sjældent en dårlig dag.|Um rei a menos. Raramente é um dia ruim.
Hald lå i sin grav, til nogen kaldte. Nu ligger han der igen.|Hald jazia no túmulo até alguém chamar. Agora está lá de novo.
Færgen ligger stille. Endelig.|A balsa está parada. Finalmente.
Rorik skyldte mig for tre tønder sild. Det er glemt nu.|Rorik me devia três barris de arenque. Agora está esquecido.
Man siger, at havet gik ud i nat.|Dizem que o mar recuou esta noite.
En dronning. Du har slået en dronning ihjel.|Uma rainha. Você matou uma rainha.
Ulvene hyler ikke mere om natten.|Os lobos não uivam mais à noite.
Er det dens tand, du går med?|É o dente dele que você está usando?
Man kan tænke højt igen.|Dá para pensar em voz alta de novo.
Den hørte alt. Jeg håber, den ikke nåede at sige det videre.|Ele ouvia tudo. Espero que não tenha tido tempo de contar.
Du ser ud, som om du har været død.|Parece que você voltou dos mortos.
Rejs dig, børst støvet af, og gå derned igen.|Levante, sacuda a poeira e desça de novo.
Vi hørte dig falde helt herop.|Ouvimos a sua queda daqui de cima.
Dit bælte er tomt. Gå ikke ud sådan.|O seu cinto está vazio. Não saia assim.
Ingen eliksirer? Du er modig. Eller glemsom.|Sem poções? Que coragem. Ou que esquecimento.
Regn igen. Bålet hader det.|Chuva de novo. A fogueira odeia.
Søg ly, før du ruster.|Procure abrigo antes de enferrujar.
Kom hen til bålet. Du fryser jo.|Venha para perto do fogo. Você está tremendo de frio.
Du burde sove.|Você devia dormir.
Om natten går de tættere på muren.|À noite eles chegam mais perto do muro.
Hold dig i lyset.|Fique na luz.
Dér går den, der gik hele vejen ned.|Lá vai quem desceu até o fundo.
Flyt jer. Lad vores helt komme til ilden.|Abram espaço. Deixem nosso herói chegar perto do fogo.
Min datter vil være som dig. Jeg har sagt nej.|Minha filha quer ser como você. Eu disse não.
Et nyt ansigt. De plejer ikke at komme gående.|Um rosto novo. Eles não costumam chegar andando.
Du har sand i støvlerne. Kom du den vej?|Você tem areia nas botas. Veio por ali?
Sæt dig ved ilden, hvis du vil.|Sente perto do fogo, se quiser.
Se dig om. Det koster kun noget, hvis du tager det med.|Dê uma olhada. Só custa se você levar.
Har du tasken fuld igen?|A bolsa está cheia de novo?
Vis mig klingen. Nej, den anden side.|Mostre a lâmina. Não, o outro lado.
Jernet er varmt. Sig til, hvis du skal bruge noget.|O ferro está quente. Avise se precisar de algo.
Jeg kendte dine skridt.|Reconheci os seus passos.
Klokken er stille. Det er værre, end når den ringer.|O sino está calado. É pior do que quando toca.
Du går for højt. De kan høre dig.|Você pisa alto demais. Eles podem ouvir.
Der er spor ude ved porten. Friske.|Há pegadas perto do portão. Recentes.
Må asken falde let på dig.|Que a cinza caia leve sobre você.
Jeg bad for dig. Det hjalp vist.|Rezei por você. Parece que ajudou.
Godt at se dig på benene.|Bom ver você de pé.
Hej igen.|Olá de novo.
Er der mange af dem derude?|Tem muitos deles lá fora?
Pas på dig selv derude.|Cuide-se lá fora.
Du tager for meget for de pile.|Você cobra caro demais por essas flechas.
Du tager for lidt for dine sværd.|Você cobra barato demais pelas suas espadas.
Mine sværd knækker ikke.|Minhas espadas não quebram.
Nej. Derfor kommer ingen igen.|Não. Por isso ninguém volta.
Hører du klokken?|Está ouvindo o sino?
Den ringer ikke.|Ele não está tocando.
Nej. Det er det, jeg mener.|Não. É isso que eu quero dizer.
Du larmer, Brok. De kan høre dig helt ude i skoven.|Você faz barulho, Brok. Dá para ouvir lá da floresta.
Godt. Så ved de, at vi har våben.|Ótimo. Assim eles sabem que temos armas.
En lille gave til klostret?|Uma pequena doação para a abadia?
Klostret er fuldt af døde.|A abadia está cheia de mortos.
Så en lille gave til mig.|Então uma pequena doação para mim.
Der var tre ved porten i nat.|Havia três no portão esta noite.
Fire. Den ene trak ikke vejret.|Quatro. Um deles não respirava.
Er suppen færdig?|A sopa está pronta?
Den har været færdig siden i går.|Está pronta desde ontem.
Hvem har taget min kande?|Quem pegou a minha jarra?
Den står, hvor du stillede den.|Está onde você deixou.
Det var dér, den ikke var.|Era justamente lá que ela não estava.
Tror du, vi kommer hjem igen?|Você acha que um dia a gente volta para casa?
Jeg tror, vi får spist i aften. Længere er jeg ikke nået.|Acho que a gente janta hoje. Não pensei além disso.
Den nye helt spiser for tre.|O novo herói come por três.
Og slår for ti. Lad være med at tælle.|E luta por dez. Pare de contar.
Jeg drømte om havet.|Sonhei com o mar.
Så vågn op. Det kommer her aldrig.|Então acorde. Ele nunca chega aqui.
Du snorker.|Você ronca.
Jeg holder dem væk.|Assim eu mantenho eles longe.
Portvagt|Porteiro
Holder ilden|Cuida do fogo
Stig|Stig
Gerda|Gerda
Porten er åben. Det er dem derude, der er lukkede.|O portão está aberto. Fechados são aqueles lá fora.
Jeg tæller dem, der går ud. Jeg tæller igen, når de kommer hjem.|Eu conto os que saem. E conto de novo quando voltam.
Stille nat. Det kan jeg ikke lide.|Noite calma. Não gosto disso.
Et stykke brænde til, så holder den til i morgen.|Mais uma lenha e dura até amanhã.
Rør ikke gryden.|Não mexa na panela.
Sæt dig. Ilden er for alle.|Sente. O fogo é de todos.
Eliksir for {0} guld ({1} af {2})|Poção por {0} de ouro ({1} de {2})
Tag en chance for {0} guld|Tentar a sorte por {0} de ouro
Køb for {0} guld|Comprar por {0} de ouro
Tryk på en vare for at se den. Hun har nye varer, hver gang du er steget i niveau.|Toque em um item para vê-lo. Ela tem mercadorias novas cada vez que você sobe de nível.
Broks esse|Forja de Brok
Vælg det udstyr, Brok skal arbejde på.|Escolha o equipamento que Brok deve trabalhar.
Smelt 3 {0} {1} til 1 {2}|Fundir 3 × {0} {1} em 1 {2}
Kan ikke blive bedre|Não dá para melhorar mais
Forstærk for {0} guld|Reforçar por {0} de ouro
Bor et hul for {0} guld|Abrir um engaste por {0} de ouro
Byt {0} ud for {1} guld|Trocar {0} por {1} de ouro
Hver forstærkning gør alle tal på tingen 10 % bedre.|Cada reforço melhora todos os valores do item em 10%.
Der er ikke noget her endnu.|Ainda não há nada aqui.
Tasken er fuld|A bolsa está cheia
Du faldt|Você caiu
Du er faldet|Você caiu
Sted|Lugar
Prøv igen|Tentar de novo
Til lejren|Ao acampamento
Rejs til lejren|Viajar para o acampamento
Sværhedsgrad|Dificuldade
Fæld Kharn Smeltefyrste for at åbne Mareridt.|Derrote Kharn, senhor da Fundição, para liberar Pesadelo.
Klaret på {0}. Prøv igen|Concluído em {0}. Tentar de novo
Gå ind|Entrar
Dage i træk: {0}|Dias seguidos: {0}
Tid: {0}|Tempo: {0}
Tid: {0}, din bedste i dag|Tempo: {0}, o seu melhor de hoje
Du fik {0} og {1} guld.|Você recebeu {0} e {1} de ouro.
Du fik {0}|Você recebeu {0}
Dage i træk: {0}. Hver tredje dag giver en unik ting mere.|Dias seguidos: {0}. A cada três dias, mais um item único.
Belønningen er hentet i dag. I morgen er der en ny prøve.|Você já pegou a recompensa de hoje. Amanhã há uma nova provação.
Dagens prøve er klaret|Provação do dia concluída
Dagens prøve igen|Repetir a provação do dia
Dagens prøve {0}|Provação do dia {0}
Tre etager med to regler, som kun gælder i dag.|Três andares com duas regras que só valem hoje.
Klaret i dag. Bedste tid: {0}.|Concluída hoje. Melhor tempo: {0}.
Belønning: en sætdel eller en unik ting, en ædelsten og guld.|Recompensa: uma peça de conjunto ou um item único, uma gema e ouro.
Ikke nu|Agora não
Etage {0} af 3: find lysporten|Andar {0} de 3: encontre o portal de luz
Ny rejse: {0}|Nova jornada: {0}
Sværhedsgrad: {0}|Dificuldade: {0}
Fjender slår mildere og falder hurtigere|Os inimigos batem mais fraco e caem mais rápido
Fjender slår mildere|Os inimigos batem mais fraco
og falder hurtigere|e caem mais rápido
Fjender er langt farligere,|Os inimigos são bem mais perigosos,
men giver bedre bytte|mas dão saque melhor
Sådan er spillet tænkt|O jogo como foi pensado
Fjender er langt farligere, men giver bedre bytte|Os inimigos são bem mais perigosos, mas dão saque melhor
De tre porte|Os três portais
Gå gennem Iron, Blood eller Bone|Atravesse Iron, Blood ou Bone
Tre porte. Vælg selv, hvor ondt det skal gøre.|Três portais. Escolha o quanto deve doer.
Du skifter ved vejstenen i lejren|Você troca na pedra de viagem do acampamento
Dybets mærke {0}|Marca do Abismo {0}
+3 % skade og +2 % liv for altid|+3% de dano e +2% de vida para sempre
Ekko|Eco
Begynd|Começar
Fortsæt|Continuar
Start forfra|Começar do zero
Ny helt|Novo herói
Niveau {0}|Nível {0}
Slet helten? Tryk igen|Apagar o herói? Toque de novo
Hvil, handl, og gå ud ad porten|Descanse, negocie e saia pelo portão
Gå, hvorhen du vil|Vá aonde quiser
Find skattekammeret|Encontre a câmara do tesouro
Fæld {0}|Derrote {0}
{0}: find lysporten|{0}: encontre o portal de luz
Træk her for at gå|Arraste aqui para andar
Gå med W A S D, eller hold musen nede|Ande com W A S D ou segure o botão do mouse
Hold knappen nede for at slå|Segure o botão para bater
Hold mellemrum nede for at slå|Segure a barra de espaço para bater
Din evne rammer alle omkring dig. Den koster mana, det lilla|A sua habilidade acerta todos à sua volta. Ela custa mana, a barra roxa
Træk i en evneknap for selv at sigte. Evnen kommer, når du slipper|Arraste um botão de habilidade para mirar. Ela sai quando você solta
Rul væk, når gulvet bliver rødt, eller en fjende løfter armen|Role quando o chão ficar vermelho ou um inimigo erguer o braço
Slå med den blå knap nederst, lige før fjenden rammer. Så vakler den|Toque no botão azul embaixo logo antes de o inimigo acertar. Ele vai cambalear
Din ultimative evne er fyldt op. Brug den, når der er mange|A sua habilidade suprema está pronta. Use quando houver muitos
Krukker, kasser og tønder kan smadres. Nogle gange ligger der lidt i dem|Jarros, caixas e barris podem ser quebrados. Às vezes há algo dentro
Du bløder. Drik en eliksir|Você está sangrando. Beba uma poção
Pilen på gulvet viser vejen, når der er roligt|A seta no chão mostra o caminho quando está calmo
Du er steget et niveau. Tryk på dit billede, og vælg en evne|Você subiu de nível. Toque no seu retrato e escolha uma habilidade
En af dine evner kan nu virke på to måder. Tryk på dit billede, og vælg|Uma das suas habilidades agora pode agir de duas formas. Toque no seu retrato e escolha
Løb hen til kister og lysende altre for at bruge dem|Corra até os baús e altares brilhantes para usá-los
Lyset fører ned til næste etage. Gå ind i det, når du er klar|A luz leva ao próximo andar. Entre quando quiser
Her er du i sikkerhed. Tal med folk på den store knap, og tag vejstenen ned igen|Aqui você está em segurança. Fale com as pessoas pelo botão grande e use a pedra de viagem para descer de novo
Råd undervejs|Dicas pelo caminho
Hjælp til styringen|Ajuda com os controles
Venstre tommel|Polegar esquerdo
Højre tommel|Polegar direito
Tilpas knapper og joystick|Ajustar botões e joystick
Træk i en knap for at flytte den. Tryk på en for at ændre dens størrelse.|Arraste um botão para movê-lo. Toque nele para mudar o tamanho.
Der er ikke plads til mere. Flyt en knap lidt væk først.|Não há mais espaço. Afaste um botão primeiro.
Alle knapper|Todos os botões
Joystickets størrelse|Tamanho do joystick
Følsomhed|Sensibilidade
Venstrehåndet|Canhoto
Nulstil|Redefinir
Fold sammen|Recolher
Slagknappen|Botão de ataque
Første evne|Primeira habilidade
Anden evne|Segunda habilidade
Tredje evne|Terceira habilidade
Den ultimative evne|Habilidade suprema
Træk for at løbe. Et lille træk får dig til at gå|Arraste para correr. Um arrasto curto faz você andar
Stor knap|Botão grande
Hold nede for at slå, eller tal med folk|Segure para bater ou fale com as pessoas
Tre små knapper|Três botões pequenos
Dine evner. Tryk for at ramme den nærmeste, eller træk i knappen for selv at sigte|As suas habilidades. Toque para acertar o mais próximo ou arraste o botão para mirar
Knap med en ring|Botão com um anel
Ultimativ evne. Fyldes, når du slår og dræber|Habilidade suprema. Enche quando você acerta e mata
Støvle|Bota
Rul væk. Du kan ikke rammes imens|Role. Enquanto isso, nada acerta você
Skjold|Escudo
{0}. Tryk lige før et slag, så vakler fjenden|{0}. Toque logo antes de um golpe e o inimigo cambaleia
Flaske|Frasco
Drik en eliksir|Beba uma poção
Gå|Andar
Mellemrum|Espaço
Slå, eller tal med folk|Bater ou falar com as pessoas
1 til 3|1 a 3
Dine evner|As suas habilidades
4 eller R|4 ou R
I og T|I e T
Taske og evner|Bolsa e habilidades
Sådan spiller du|Como jogar
Rødt på gulvet|Vermelho no chão
Flyt dig, før cirklen er fuld|Saia antes que o círculo se encha
Kors og krone|Cruz e coroa
Fjender med kors hjælper de andre. Krone er en leder|Inimigos com cruz ajudam os outros. A coroa marca um líder
Lyssøjler|Pilares de luz
Bytte. Gul er sjælden, grøn er sæt, orange er unik|Saque. Amarelo é raro, verde é de conjunto, laranja é único
Pil på gulvet|Seta no chão
Viser vejen til opgaven eller lysporten|Mostra o caminho até a missão ou o portal de luz
Dybderus|Frenesi do Abismo
Slå uden pause, så slår du hårdere|Bata sem parar e você baterá mais forte
Tilbage|Voltar
Vis rådene igen|Mostrar as dicas de novo
Rådene kommer igen undervejs|As dicas vão voltar pelo caminho
Åben!|Aberto!
Urørlig|Intocável
Perfekt!|Perfeito!
Pareret|Aparado
Ikke klar endnu|Ainda não está pronto
Sjæleløse|Desalmados
Edderkopper|Aranhas
Skytter|Arqueiros
Udvalgt|Escolhido
Igen!|De novo!
Skjold brudt|Escudo quebrado
Blokeret|Bloqueado
Fang den, før den slipper væk|Pegue-o antes que ele fuja
Skattetyven slap væk|O ladrão escapou
Skattetyven er fanget|O ladrão foi pego
Porten er låst|O portal está trancado
Kharn Smeltefyrste bærer nøglen|Kharn, senhor da Fundição, carrega a chave
Op til {0}|Subir para {0}
Låst|Trancado
Du fandt en skjult hule|Você encontrou uma caverna oculta
Vejstenen er vækket|A pedra de viagem despertou
Du kan rejse hertil fra andre vejsten|Você pode viajar para cá a partir de outras pedras
Et ritual er i gang|Um ritual está em andamento
Stop dem, før det lykkes|Impeça-os antes que consigam
Ritualet er stoppet|O ritual foi interrompido
Ritualet lykkedes|O ritual deu certo
Noget svarede dem|Alguma coisa respondeu a eles
En stjerne falder|Uma estrela cai
Nå den, før gløden dør|Chegue até ela antes que o brilho se apague
Faldet stjerne|Estrela caída
Stjernens kraft|Força da estrela
{0}, og din store evne er klar|{0}, e a sua habilidade suprema está pronta
Din gemte helt er fundet|O seu herói salvo foi encontrado
En {0} på niveau {1} ligger gemt fra sidst.|Há um herói salvo da última vez: {0}, nível {1}.
Hent den|Carregar
Behold den nye|Ficar com o novo
Hvilken helt vil du beholde?|Qual herói você quer manter?
Helten er spillet på to enheder. Vælg den, du vil beholde.|Este herói foi jogado em dois aparelhos. Escolha qual você quer manter.
På denne enhed|Neste aparelho
På den anden enhed|No outro aparelho
Behold den her|Manter este
Brug den anden|Usar o outro
Købmand|Mercadora
Smed|Ferreiro
Henrettet|Executado
{0} er faldet|Derrotado: {0}
Et nyt evnepoint|Um novo ponto de habilidade
Et nyt evnepoint og 3 egenskabspoint|Um novo ponto de habilidade e 3 pontos de atributo
Undveg|Esquivado
Druknet ansigt giver dig livet tilbage|Rosto Afogado devolve a sua vida
Mangler mana|Falta mana
Ingen fjender nær|Nenhum inimigo por perto
Vælg, hvor du vil hen|Escolha aonde ir
Rejs til et andet sted|Viajar para outro lugar
Tal|Falar
Handl|Negociar
Smedje|Forja
Rejs|Viajar
Ryd|Limpar
Mindre|Menos
Mere|Mais
Krukker|Jarros
Udødelig|Imortal
Frie evner|Habilidades grátis
{0} skade i sekundet|{0} de dano por segundo
Fæld den|Derrote-o
Ny etage|Novo andar
Drejer din skærm|Gire a tela
+1 evnepoint|+1 ponto de habilidade
+{0} evnepoint|+{0} pontos de habilidade
+1 eliksir|+1 poção
+2 eliksirer|+2 poções
-1 eliksir|-1 poção
+{0} guld|+{0} de ouro
Kritisk|Crítico
Tre sorte lys|Três velas negras
Sluk de tre sorte lys på Gravmarken|Apague as três velas negras nos Campos das Tumbas
Sort lys|Vela negra
Et af mine øjne. Tag det. Jeg har flere, end du har hænder.|Um dos meus olhos. Pegue. Tenho mais olhos do que você tem mãos.
Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det.|Por que você não sussurra de volta? Todos os outros sussurraram.
Nu kan jeg ikke se dig. Det gør ikke noget. Jeg kan høre dig trække vejret.|Agora não vejo você. Não faz mal. Ouço a sua respiração.
Kom op til klostret. Abbeden holder døren for dig. Det gjorde han også for mig.|Suba até a abadia. O abade está segurando a porta para você. Ele fez o mesmo por mim.
Klokken, der tav|O sino que se calou
Find munken, der overlevede|Encontre o monge que sobreviveu
Stop! Sig noget. Godt. Det er din egen stemme.|Pare! Diga alguma coisa. Ótimo. É a sua própria voz.
Det er sådan, man kender dem. De taler alle sammen med den samme. Den kom op ad brønden for syv nætter siden, og den bad Abbed Morvar om knebelen fra klokken. Han gav den bort.|É assim que se reconhecem. Todos falam com a mesma. Ela subiu pelo poço há sete noites e pediu ao abade Morvar o badalo do sino. Ele entregou.
Jeg løber til lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|Vou correndo para o acampamento. Atravesse a Ponte das Cachoeiras. Os irmãos afogados não terão paz até alguém acender as velas deles.
Jeg bliver her i lejren. Gå over Vandfaldsbroen. De druknede brødre finder ingen ro, før nogen tænder deres lys.|Vou ficar aqui no acampamento. Atravesse a Ponte das Cachoeiras. Os irmãos afogados não terão paz até alguém acender as velas deles.
Jeg finder abbeden|Vou encontrar o abade
De druknedes lys|As velas dos afogados
Tænd de tre sjælelys|Acenda as três velas das almas
Sjælelys|Vela das almas
Lad dem ligge i mørket. De synger smukkere der.|Deixe-os no escuro. Lá eles cantam mais bonito.
Én til, og de holder op med at synge for mig.|Mais uma e eles vão parar de cantar para mim.
Tre stemmer hvisker tak gennem vandet. Så hvisker de i munden på hinanden: "Den har ingen mund. Den har aldrig haft en mund. Lad den ikke få en."|Três vozes sussurram um obrigado através da água. Depois sussurram todas ao mesmo tempo: "Ela não tem boca. Nunca teve boca. Não deixe que consiga uma."
Den lille klokke|O sino pequeno
Ring med den lille klokke, og hold stand|Toque o sino pequeno e resista
Klokken revner på det sidste slag. Et øjeblik er der helt stille.|O sino racha na última badalada. Por um instante, silêncio total.
Så svarer noget nedefra. Det ringer ikke. Det efterligner lyden, og det rammer næsten rigtigt.|Então alguma coisa responde lá de baixo. Não é um toque. Ela imita o som, e quase acerta.
Abbedens bøn|A prece do abade
Fæld Abbed Morvar|Derrote o abade Morvar
Nu er her stille. Det er første gang i syv nætter, at det er mig selv, der taler.|Agora há silêncio. Pela primeira vez em sete noites, sou eu mesmo quem fala.
Klokken holdt den ikke nede. Den ringede, så vi ikke kunne høre den bede. Knebelen er smedet af det samme, som Stemmen er lavet af. Den, der bærer den, kan den tale igennem.|O sino não a prendia lá embaixo. Ele tocava para não ouvirmos as súplicas dela. O badalo foi forjado da mesma matéria que a Voz. Ela pode falar por meio de quem o carrega.
Tag den. Bær den ikke længe.|Pegue. Não o carregue por muito tempo.
Morvars sidste ønske|O último desejo de Morvar
Morvar ånder stadig deroppe. Han beder om fred.|Morvar ainda respira lá em cima. Ele pede paz.
Men Stemmen har efterladt en kraft i ham, og den kunne blive din.|Mas a Voz deixou nele uma força, e ela poderia ser sua.
Giv ham fred|Dar paz a ele
Morvar lukker øjnene. Hans sidste velsignelse bliver hos dig: +25 liv for altid.|Morvar fecha os olhos. A última bênção dele fica com você: +25 de vida para sempre.
Tag hans kraft|Tomar a força dele
Kulden løber op ad din arm og bliver der: +8 % skade for altid. Et sted under dig ler nogen.|O frio sobe pelo seu braço e fica ali: +8% de dano para sempre. Em algum lugar embaixo de você, alguém ri.
Smedens mærke|A marca do ferreiro
Vis Brok knebelen i lejren|Mostre o badalo a Brok no acampamento
Lad mig se den knebel. Læg den på bordet. Ikke tæt på mig.|Deixe eu ver esse badalo. Ponha na mesa. Não perto de mim.
Se mærket her under kanten. Det er min brors. Kharn gik ned i smedjen under verden for tyve år siden, og jeg har fortalt alle, at han var død.|Está vendo a marca aqui embaixo da borda? É do meu irmão. Kharn desceu para a forja sob o mundo há vinte anos, e eu disse a todos que ele estava morto.
Den gamle knebel knækkede. Min bror smedede en ny.|O badalo velho quebrou. Meu irmão forjou um novo.
Hvis han kan smede en knebel, kan han også smede en mund. Gå gennem Den døde skov og videre til Slaggemarken. Men skoven hvisker, og folk går i ring derude.|Se ele consegue forjar um badalo, consegue forjar uma boca. Atravesse a Floresta Morta e siga até os Campos de Escória. Mas a floresta sussurra, e as pessoas andam em círculos por lá.
Jeg finder ham|Vou encontrá-lo
Hviskestenene|As pedras sussurrantes
Knus de tre hviskesten i Den døde skov|Quebre as três pedras sussurrantes da Floresta Morta
Hviskesten|Pedra sussurrante
Du går i ring. Du har været her før. Du har altid været her.|Você anda em círculos. Já esteve aqui antes. Sempre esteve aqui.
Din mor kalder på dig. Hører du det ikke? Det er mig, der gør det.|Sua mãe está chamando você. Não está ouvindo? Sou eu fazendo isso.
Der blev helt stille i skoven. Jeg kunne høre min egen buestreng for første gang i en uge.|A floresta ficou em silêncio total. Pela primeira vez em uma semana, ouvi a corda do meu arco.
Vejen mod Slaggemarken er åben. Pas på. Den, der taler højest derude, er ikke en smed.|O caminho para os Campos de Escória está aberto. Cuidado. Quem fala mais alto por lá não é ferreiro.
Fæld Herolden på Slaggemarken|Derrote o Arauto nos Campos de Escória
Det var min bedste mund. Han kunne så mange sange.|Era a minha melhor boca. Ele sabia tantas canções.
Kharn er næsten færdig med den nye. Kom ned og se den. Den har din størrelse.|Kharn está quase terminando a nova. Desça para ver. É do seu tamanho.
Brødrenes esse|A fornalha dos irmãos
Find Kharns tre ambolte|Encontre as três bigornas de Kharn
Kharns ambolt|Bigorna de Kharn
Han hamrede her, til hans hænder glemte, hvad de var.|Aqui ele martelou até as mãos esquecerem o que eram.
Han spurgte aldrig, hvem den var til. Ingen spørger nogensinde.|Ele nunca perguntou para quem era. Ninguém pergunta.
På den sidste ambolt har Kharn ridset en linje:|Na última bigorna, Kharn riscou uma linha:
"Den lovede mig, at jeg måtte holde op, når munden passer. Den passer aldrig."|"Ela me prometeu que eu poderia parar quando a boca servisse. Nunca serve."
Bryd de tre lænker om porten|Quebre as três correntes do portão
Lænke|Corrente
Lænkerne er ikke for at holde dig ude.|As correntes não são para manter você do lado de fora.
Han satte dem selv på. For at blive.|Ele mesmo as colocou. Para ficar.
Den tredje lænke falder. Langt under dig ler nogen, og midt i latteren er der en, der græder.|A terceira corrente cai. Bem abaixo de você, alguém ri, e no meio da risada alguém chora.
Vejen til Smeltetronen er åben.|O caminho para o Trono Derretido está aberto.
Smeltefyrsten|O Senhor da Fundição
Fæld Kharn Smeltefyrste|Derrote Kharn, senhor da Fundição
Du lugter af Broks esse. Lever han?|Você cheira à forja de Brok. Ele está vivo?
Jeg smedede den en mund. Den kunne ikke bruge jern. Den vil have én, der er gået hele vejen derned af sig selv. Én, der bærer knebelen.|Forjei uma boca para ela. Ferro não servia. Ela quer alguém que tenha descido até aqui por vontade própria. Alguém que carregue o badalo.
Det er dig, den har kaldt på. Siden den første nat. Gå ned, og sig nej til den. Det har ingen prøvet.|É você que ela está chamando. Desde a primeira noite. Desça e diga não a ela. Ninguém nunca tentou.
Broks bror|O irmão de Brok
Du har set Kharn. Det kan jeg se på dig.|Você viu Kharn. Está na sua cara.
Er der noget, jeg skal vide?|Tem alguma coisa que eu deva saber?
Sig, at han spurgte efter ham|Dizer que ele perguntou por ele
Brok hører det uden at sige noget. Så smiler han for første gang. Fra nu af tager han kun halv pris for sit arbejde.|Brok ouve sem dizer nada. Então sorri pela primeira vez. De agora em diante, cobra só metade pelo trabalho.
Behold det for dig selv|Guardar para si
Kharns glød slukkes i din hånd. Du beholder varmen: +10 % kritisk skade og +5 % angrebsfart for altid.|A brasa de Kharn se apaga na sua mão. O calor fica com você: +10% de dano crítico e +5% de velocidade de ataque para sempre.
Få Stemmen til at tie|Faça a Voz se calar
Tag dem tilbage. Kræfterne fra sandet. De blev aldrig mine.|Pegue de volta. A força da areia. Ela nunca foi minha.
I tusind år har I ringet, så I slap for at høre mig bede. Jeg bad om at måtte sove.|Por mil anos vocês tocaram para não me ouvir suplicar. Eu suplicava para poder dormir.
Nu holder du knebelen. Ring, og jeg sover, så længe nogen husker at ringe. Knus den, og jeg er væk. Så er her ingen, der svarer jer mere.|Agora o badalo é seu. Toque, e eu durmo enquanto alguém se lembrar de tocar. Quebre-o, e eu desapareço. Então ninguém mais vai responder a vocês aqui.
Klokken venter|O sino espera
Knebelen er din nu, og klokken hænger deroppe.|O badalo é seu agora, e o sino está pendurado lá em cima.
Ring, og Stemmen sover, så længe nogen husker det. Knus knebelen, og den er væk for altid. Så er vi alene hernede.|Toque, e a Voz dorme enquanto alguém se lembrar. Quebre o badalo, e ela some para sempre. Então ficaremos sozinhos aqui embaixo.
Ring med klokken|Tocar o sino
Klokken lyder over Askeporten for første gang i ugevis. Børnene græder ikke længere om natten. Nogen skal ringe igen i morgen, og alle ved, at det bliver dig.|O sino soa sobre o Portão das Cinzas pela primeira vez em semanas. As crianças não choram mais à noite. Alguém precisa tocar de novo amanhã, e todos sabem que será você.
Klokkens fred: +20 % erfaring og guld for altid.|Paz do sino: +20% de experiência e ouro para sempre.
Knus knebelen|Quebrar o badalo
Der kommer ingen lyd. Så ånder hele dybet ud på én gang, og stjernerne over Askeporten ser nærmere ud. Ingen ved, hvad der kommer nu. For første gang er det ikke bestemt på forhånd.|Não se ouve nada. Então o Abismo inteiro solta o ar de uma vez, e as estrelas sobre o Portão das Cinzas parecem mais próximas. Ninguém sabe o que vem agora. Pela primeira vez, nada está decidido de antemão.
Dybets kræfter: +30 % chance for sjældne fund for altid.|Forças do Abismo: +30% de chance de achados raros para sempre.
Det tavse sand|A areia muda
Kom gennem muren|Atravesse a muralha
Find den gamle port|Encontre o velho portão
Hvor du vågnede|Onde você acordou
De faldnes lejr|Acampamento dos caídos
Den gamle port|O velho portão
Gå selv ud ad porten. Vejsten og steder, du finder, kommer frem her.|Saia pelo portão a pé. As pedras de viagem e os lugares que você encontrar aparecem aqui.
De døde holder på dig|Os mortos seguram você
Fyrre brødre. Jeg lærte dem at kende på deres fodtrin. Nu kender jeg dine.|Quarenta irmãos. Aprendi a conhecê-los pelos passos. Agora conheço os seus.
Her går alle, der ledte efter hinanden. De er meget tæt på.|Aqui andam todos os que se procuravam. Estão muito perto.
Mærk varmen. Sådan føles det, når nogen er lavet til noget.|Sinta o calor. É assim quando se é feito para alguma coisa.
Bank, bank. Han hamrer stadig. Han tror, det er hans egen idé.|Toc, toc. Ele ainda martela. Acha que a ideia é dele.
Der er du. Jeg har holdt en plads.|Aí está você. Guardei um lugar.
Herfra er der ingen bund. Jeg har selv ledt.|Daqui para baixo não há fundo. Eu mesma procurei.
Shh. Hun ruger.|Psiu. Ela está chocando.
Han var konge. Jeg lod ham beholde kronen.|Ele era rei. Deixei que ficasse com a coroa.
Se dig godt for. En af jer går ud igen.|Olhe bem. Um de vocês vai sair de novo.
Du finder alt det, de gemte. Selv det, de gemte for mig.|Você acha tudo o que eles esconderam. Até o que esconderam de mim.
Au. Nej, det gør ikke ondt. Jeg ville bare se, om du stoppede.|Ai. Não, não dói. Eu só queria ver se você parava.
Tresindstyve. Du tæller ikke. Det gør jeg.|Sessenta. Você não conta. Eu conto.
De bliver ikke færre, når du slår dem ihjel. Kun mere stille.|Eles não diminuem quando você os mata. Só ficam mais quietos.
Du er blevet god til det her. Hvem tror du, du øver dig for?|Você pegou o jeito. Para quem acha que está treinando?
Læg dig ned. Jeg skal nok sige det til dem deroppe.|Deite-se. Eu aviso o pessoal lá de cima.
Sådan. Det var ikke så svært.|Pronto. Não foi tão difícil.
Du kommer igen. Det gør du altid. Derfor valgte jeg dig.|Você vai voltar. Sempre volta. Foi por isso que escolhi você.
Hils Edda. Hun svarede mig engang.|Mande lembranças a Edda. Um dia ela me respondeu.
Dit hjerte larmer. Jeg kunne få det til at tie.|Seu coração faz barulho. Eu poderia calá-lo.
Du slog en konge ihjel for at komme forbi. Det gjorde jeg også.|Você matou um rei para passar. Eu também.
De døde på Gravmarken taler alle med den samme stemme. Ingen ved, hvis den er.|Os mortos dos Campos das Tumbas falam todos com a mesma voz. Ninguém sabe de quem é.
Den kom op ad klostrets brønd for syv nætter siden og bad abbeden om klokkens knebel.|Há sete noites, ela subiu pelo poço da abadia e pediu ao abade o badalo do sino.
Den har ingen mund. Den, der bærer knebelen, kan den tale igennem. Nu bærer du den.|Ela não tem boca. Pode falar por meio de quem carrega o badalo. Agora é você quem o carrega.
Den har kaldt på dig fra den første nat. Den venter på Klokkens bund.|Ela chama você desde a primeira noite. Espera no Fundo do Sino.
Stemmen er tavs. Klokken venter på din beslutning.|A Voz se calou. O sino espera a sua decisão.
Klokken i Askeklostret har ringet hver nat i tusind år. For syv nætter siden holdt den op.|O sino da Abadia das Cinzas tocou todas as noites por mil anos. Há sete noites, parou.
Nu går de døde, og de taler alle med den samme stemme.|Agora os mortos andam, e todos falam com a mesma voz.
Rejs jer, brødre. Den her vil lukke jeres øjne igen.|Levantem-se, irmãos. Querem fechar os olhos de vocês de novo.
Hør den. Den har aldrig tiet. Den har kun ventet på dig.|Escute. Ela nunca se calou. Só estava esperando você.
Du hørte klokken og kom alligevel. Stemmen sagde, at du ville.|Você ouviu o sino e veio mesmo assim. A Voz disse que viria.
Gulvet er mit. Stå, hvor du kan.|O chão é meu. Fique onde conseguir.
Kæderne brast for hans skyld! For hans skyld!|As correntes se partiram por ela! Por ela!
Endnu et stykke jern til hans klokke.|Mais um pedaço de ferro para o sino dela.
Hvem af os er dig?|Qual de nós é você?
Bliv stille. Bliv her. Bliv min.|Silêncio. Fique aqui. Faça parte de mim.
Endelig. Jeg har kaldt på dig, siden du fik dit navn.|Finalmente. Chamo você desde que ganhou o seu nome.
Den hvæser, og gulvet svarer.|Ela sibila, e o chão responde.
Jeg var konge, da jeres sten var sand.|Eu era rei quando as pedras de vocês eram areia.
Hvem løfter låget på min kiste?|Quem levanta a tampa do meu caixão?
Jeg kender dit næste skridt.|Eu conheço o seu próximo passo.
Jeg er den, du var, før du gik herned.|Eu sou quem você era antes de descer até aqui.
Edda|Edda
Tove|Tove
Ylva|Ylva
Brok|Brok
Broder Aske|Irmão Aske
Kharn|Kharn
Morvar|Morvar
Kætteren Ulv|Ulv, o Herege
Den blinde klokker|A sineira cega
Jæger|Caçadora
Den sidste munk|O último monge
Tal med ham|Fale com ele
Han giver op|Ele se rende
Forbandet kiste|Baú amaldiçoado
Bind op|Desamarrar
Giv ham en eliksir|Dar uma poção a ele
Fanget kone|Mulher cativa
Fangen|A cativa
Såret soldat|Soldado ferido
Fange|Cativo
Ylvas kasse|A caixa de Ylva
Jeg tabte en kasse i De knuste haller, da klokken tav. Den er tung, og den klirrer. Kig ikke i den.|Perdi uma caixa nos Salões Destruídos quando o sino se calou. Ela é pesada e tilinta. Não olhe dentro.
Du kiggede. Det er helt i orden. Jeg havde også kigget.|Você olhou. Tudo bem. Eu também teria olhado.
Glødesilke|Seda de brasa
Glødeedderkopper spinder silke, der ikke kan brænde. Skaf mig otte tråde, og lad være med at spørge, hvem der køber dem.|As aranhas de brasa tecem uma seda que não queima. Traga oito fios e não pergunte quem compra.
Skaf glødesilke fra glødeedderkopper|Pegue seda de brasa das aranhas de brasa
Smukt. Kunden er mig. Jeg sover tæt på bålet.|Linda. A cliente sou eu. Durmo perto da fogueira.
Det, de gemte|O que eles esconderam
Munkene gemte alt i kister, også deres synder. Åbn fem af dem, og fortæl mig, hvad der var i.|Os monges escondiam tudo em baús, até os pecados. Abra cinco e me conte o que havia dentro.
Åbn kister|Abra baús
Guld og knogler. Det siger nok om et kloster.|Ouro e ossos. Isso diz bastante sobre uma abadia.
Vand, der husker|Água que lembra
Vandet under Vandfaldsbroen har smag af gamle ord. Fyld mine to krukker. Drik ikke af dem.|A água sob a Ponte das Cachoeiras tem gosto de palavras antigas. Encha meus dois jarros. Não beba deles.
Ylvas krukke|Jarro de Ylva
Fyld Ylvas krukker|Encha os jarros de Ylva
Tak. En slurk af det her, og man husker sin mors stemme.|Obrigada. Um gole disso e a gente se lembra da voz da mãe.
Kun det bedste|Só o melhor
Mine kunder vil have ting med navne. Find tre sjældne eller bedre, så lærer jeg dig at kende dem på lyden.|Meus clientes querem coisas com nome. Encontre três raras ou melhores e eu ensino você a reconhecê-las pelo som.
Saml sjældne ting op|Pegue itens raros
Hør, sådan ringer en god ring. Tag den her. Den ringer ikke for mig længere.|Escute, é assim que soa um bom anel. Fique com este. Para mim ele não soa mais.
Perlen i slaggen|A pérola na escória
I Essen ligger en ædelsten, som smeden Kharn aldrig fik brugt. Golemerne passer på den. Hent den.|Na Fornalha há uma gema que o ferreiro Kharn nunca chegou a usar. Os golens a guardam. Traga-a.
Kharns perle|Pérola de Kharn
Giv den til Ylva|Dar a Ylva
Hun holder den op mod ilden og siger ikke noget længe. Så betaler hun det dobbelte.|Ela a ergue contra o fogo e fica calada por muito tempo. Depois paga o dobro.
Behold den|Ficar com ela
Ylva ser på din taske og smiler. "Det havde jeg også gjort."|Ylva olha para a sua bolsa e sorri. "Eu teria feito o mesmo."
Godt jern|Bom ferro
Sjæleløse går rundt med gode klinger og dårlige hænder. Bring mig seks sværdstumper, så gør jeg dit våben bedre.|Os desalmados andam por aí com boas lâminas e más mãos. Traga seis espadas quebradas e eu melhoro a sua arma.
sværdstump|espada quebrada
Tag sværdstumper fra sjæleløse|Pegue espadas quebradas dos desalmados
Det her var engang min fars arbejde. Nu er det dit.|Isto um dia foi trabalho do meu pai. Agora é seu.
Min anden hammer|Meu outro martelo
Jeg kastede min bedste hammer efter et genfærd i Klagegangen. Den gik lige igennem. Hent den.|Joguei meu melhor martelo em um espectro na Galeria dos Lamentos. Passou direto. Traga-o.
Broks hammer|Martelo de Brok
Der er du, gamle ven. Nej, ikke dig. Hammeren.|Aí está você, velho amigo. Não, você não. O martelo.
Prøvestenen|A pedra de toque
Alle vil have ny rustning. Ingen vil passe på den gamle. Forstærk én ting hos mig, så taler vi samme sprog.|Todo mundo quer armadura nova. Ninguém quer cuidar da velha. Reforce um item comigo e falaremos a mesma língua.
Forstærk en ting hos Brok|Reforce um item com Brok
Kan du høre forskellen? Det kan den, du slår, også.|Ouve a diferença? Quem você acertar também vai ouvir.
Hjerter af slagge|Corações de escória
Slaggegolemer har en kerne, der aldrig bliver kold. Fire af dem kan holde min esse i gang hele vinteren.|Os golens derretidos têm um núcleo que nunca esfria. Quatro deles mantêm a minha forja acesa o inverno todo.
Tag hjerter fra slaggegolemer|Pegue corações dos golens derretidos
Varm som den dag, de blev lavet. Stakkels dyr.|Quentes como no dia em que foram feitos. Pobres criaturas.
Ambolten synger|A bigorna canta
I Essen står en ambolt, der selv kalder på jernet. Slå på den, og hold stand, til den er færdig med at synge.|Na Fornalha há uma bigorna que chama o ferro sozinha. Bata nela e resista até ela terminar de cantar.
Syngende ambolt|Bigorna cantante
Den sang for dig. Den har ikke sunget for nogen siden Kharn.|Ela cantou para você. Não cantava para ninguém desde Kharn.
Brevet|A carta
Kharn skrev altid breve, han ikke sendte. Hvis der ligger et i Lænkeværket, vil jeg have det. Læs det ikke højt.|Kharn sempre escrevia cartas que não mandava. Se houver uma na Oficina das Correntes, eu quero. Não leia em voz alta.
Et brev|Uma carta
"Kære Brok. Du sagde, jeg ville brænde mig." Det er alt, der står.|"Querido Brok. Você disse que eu ia me queimar." É só o que está escrito.
Lys til de døde|Velas para os mortos
Jeg er blind, men jeg kan mærke, når et lys mangler. Der mangler fire i Klagegangen.|Sou cega, mas sinto quando falta uma vela. Faltam quatro na Galeria dos Lamentos.
Dødslys|Vela dos mortos
Tænd dødslysene|Acenda as velas dos mortos
Nu kan de se vejen. Det er mere, end jeg kan.|Agora eles enxergam o caminho. É mais do que eu consigo.
Søster Alvild|Irmã Alvild
Min søster gik ind i Klagegangen for at trøste genfærdene. Nu er hun et af dem. Hjælp hende ud.|Minha irmã entrou na Galeria dos Lamentos para consolar os espectros. Agora é um deles. Ajude-a a sair.
Hun sang, da du slog. Det var godt gjort. Tag hendes smykke.|Ela cantava quando você golpeou. Você fez bem. Fique com a joia dela.
Hundrede slag|Cem golpes
Klokken slog hundrede slag ved midnat. Kan du? Uden at tabe rytmen?|O sino dava cem badaladas à meia-noite. Você consegue? Sem perder o ritmo?
Nå en Dybderus på x100|Alcance um Frenesi do Abismo de x100
Jeg talte med. Hundrede. Måske et mere.|Eu contei. Cem. Talvez um a mais.
Under alting|Embaixo de tudo
Dybet har ingen bund. Det siger de. Gå fem etager ned, og fortæl mig, om de lyver.|O Abismo não tem fundo. É o que dizem. Desça cinco andares e me diga se estão mentindo.
Nå etage 5 i Det endeløse dyb|Chegue ao andar 5 do Abismo sem Fim
Ingen bund. Hm. Så faldt min tro i det mindste ikke på noget hårdt.|Sem fundo. Hum. Pelo menos a minha fé não caiu em nada duro.
Den tørstige bøn|A prece sedenta
Munkene fastede, før de gik i kamp. Gå gennem en hel etage uden at drikke en eliksir.|Os monges jejuavam antes da batalha. Atravesse um andar inteiro sem beber nenhuma poção.
Klar en etage uden eliksir|Conclua um andar sem poção
Så er du stærkere end abbeden. Han havde altid en flaske i ærmet.|Então você tem mais força que o abade. Ele sempre tinha uma garrafa na manga.
Rosenkranse|Terços
Kultisterne var mine brødre for en uge siden. Bring mig deres rosenkranse. Seks er nok. Jeg kan navnene.|Os cultistas eram meus irmãos há uma semana. Traga os terços deles. Seis bastam. Eu sei os nomes.
Tag rosenkranse fra kultister|Pegue terços dos cultistas
Anders. Mathis. Den lille Povl. Tak.|Anders. Mathis. O pequeno Povl. Obrigado.
Den sidste salme|O último hino
Salmebogen blev revet i tre på Vandfaldsbroen. Uden den husker jeg kun omkvædet.|O hinário foi rasgado em três na Ponte das Cachoeiras. Sem ele, só me lembro do refrão.
Side af salmen|Página do hino
Find siderne fra salmebogen|Encontre as páginas do hinário
Åh. Det er ikke en salme. Det er en advarsel.|Ah. Não é um hino. É um aviso.
Kætteren|O herege
Broder Ulv sagde, at klokken var ond. Vi smed ham ud. Nu går han rundt i Vandfaldsbroens skygger. Stands ham, hvis du må.|O irmão Ulv dizia que o sino era mau. Nós o expulsamos. Agora ele vaga pelas sombras da Ponte das Cachoeiras. Detenha-o, se for preciso.
Bær dem hjem|Leve-os para casa
Der ligger fem brødre i Klagegangen, som ingen har begravet. Læg en hånd på dem, så er de ikke glemt.|Na Galeria dos Lamentos jazem cinco irmãos que ninguém enterrou. Ponha a mão sobre eles e não serão esquecidos.
En glemt broder|Um irmão esquecido
Læg en hånd på de glemte brødre|Ponha a mão sobre os irmãos esquecidos
Fem mere. Snart er jeg den eneste, der mangler.|Mais cinco. Logo só vai faltar eu.
Første jagt|Primeira caçada
Du ligner en, der kan holde på en klinge. Fæld tredive af dem, så lærer jeg dit navn.|Você parece saber segurar uma lâmina. Abata trinta deles e eu aprendo o seu nome.
Fæld fjender|Abata inimigos
Tredive. Jeg hedder Tove.|Trinta. Eu me chamo Tove.
Gravvogteren Grum|Grum, o guardião
Der går en gravvogter på Vandfaldsbroen med et navn. Dem med navne er værst. Han hedder Grum.|Na Ponte das Cachoeiras anda um guardião das tumbas com nome. Os que têm nome são os piores. Ele se chama Grum.
Så blev broen lidt bredere.|Agora a ponte ficou um pouco mais larga.
Krumme buer|Arcos tortos
Gravskytter bruger sener af gud ved hvad. De holder bedre end mine. Fem af dem.|Os arqueiros das tumbas usam cordas de sabe Deus o quê. Duram mais que as minhas. Cinco delas.
Tag buesener fra gravskytter|Pegue cordas de arco dos arqueiros das tumbas
De lugter. De virker.|Fedem. Funcionam.
Nogle af dem lyser. Dybet har valgt dem. Fæld otte af de lysende.|Alguns brilham. O Abismo os escolheu. Abata oito dos que brilham.
Fæld lysende fjender|Abata inimigos brilhantes
Otte. Dybet må finde nogle nye.|Oito. O Abismo vai ter que achar outros.
Moder Glød|Mãe Brasa
Hver edderkop har en mor. Hun bor på Slaggebroerne, og hun er større end mit telt.|Toda aranha tem mãe. Ela mora nas Pontes de Escória e é maior que a minha tenda.
Større end teltet, ikke? Ingen tror mig nogensinde.|Maior que a tenda, não é? Ninguém nunca acredita em mim.
Den, der ikke brænder|Aquele que não queima
I Lænkeværket går en golem, som selv lavaen er bange for. Kald ham Slukkeren.|Na Oficina das Correntes anda um golem que até a lava teme. Chame-o de Apagador.
Slukkeren|O Apagador
Den er kold nu. Altså helt kold.|Agora ele está frio. Quer dizer, frio mesmo.
Dybets jæger|Caçador do Abismo
Gå ned i Det endeløse dyb, og fæld femten af de lysende dernede. Så har jeg ikke mere at lære dig.|Desça ao Abismo sem Fim e abata quinze dos que brilham lá. Depois disso, não tenho mais nada a ensinar.
Fæld lysende fjender i Dybet|Abata inimigos brilhantes no Abismo
Tag den her. Den var min, dengang jeg var den bedste.|Fique com isto. Era meu quando eu era a melhor.
Uden en skramme|Sem um arranhão
En rigtig jæger bliver ikke ramt. Fæld tyve uden at tage skade.|Caçador de verdade não leva golpe. Abata vinte sem sofrer dano.
Fæld fjender i træk uden at blive ramt|Abata inimigos seguidos sem levar nenhum golpe
Tyve. Og ikke en plet på dig. Det er næsten uhøfligt.|Vinte. E nem uma mancha em você. Chega a ser falta de educação.
Fuld opsætning|Equipamento completo
En kæde er kun så god som det led, du glemte. Hav noget på alle otte pladser, og kom tilbage.|Uma corrente só vale tanto quanto o elo que você esqueceu. Use algo nos oito espaços e volte.
Hav udstyr på alle pladser|Use equipamento em todos os espaços
Nu ligner du en, der har tænkt sig at komme hjem igen.|Agora parece que você pretende voltar para casa.
Alterets pris|O preço do altar
De gamle altre giver kraft, men ingen har skrevet ned, hvad de tager. Rør ved fire, og sig, hvordan du har det.|Os velhos altares dão força, mas ninguém anotou o que eles tiram. Toque em quatro e me diga como se sente.
Rør ved altre|Toque em altares
Du ser ud, som du plejer. Det skriver jeg ned.|Você está com a cara de sempre. Vou anotar.
et evnepoint|um ponto de habilidade
dit våben er forstærket|a sua arma foi reforçada
Historien er slut, men dybet er ikke.|A história acabou, mas o Abismo não.
Nok! Jeg sagde det til dem. Klokken var forkert. De smed mig i vandet for det.|Chega! Eu disse a eles. O sino estava errado. Me jogaram na água por isso.
Morvar ved det nu. Lad mig gå, så hjælper jeg dig, når du står foran ham.|Morvar já sabe disso. Me deixe ir e eu ajudo quando você estiver diante dele.
Morvar fik det at vide til sidst. Lad mig gå. Der er ikke flere at advare.|Morvar acabou sabendo. Me deixe ir. Não há mais ninguém para avisar.
Lad ham gå|Deixá-lo ir
Ulv var altid den eneste, der stillede spørgsmål. Måske skulle vi have svaret.|Ulv sempre foi o único que fazia perguntas. Talvez devêssemos ter respondido.
Afslut det|Acabar com isso
Bliv ved lyden, til den er færdig|Fique perto do som até ele acabar
Ulv kommer dig til hjælp|Ulv vem ajudar você
"Jeg skylder dig en."|"Eu devo uma a você."
Du gik for langt væk. Prøv igen, når du vil|Você se afastou demais. Tente de novo quando quiser
Forbandelsen er brudt|A maldição foi quebrada
Kisten var forbandet|O baú estava amaldiçoado
Overlev, så er den din|Sobreviva e ele é seu
Ikke endnu! De er her stadig!|Ainda não! Eles ainda estão aqui!
De ville give mig til dybet. Jeg har kun det her at give dig.|Iam me entregar ao Abismo. Só tenho isto para dar a você.
Jeg hørte klokken svare nede fra. Sig til Edda, at hun har ret.|Ouvi o sino responder lá de baixo. Diga a Edda que ela tem razão.
Tak. Jeg finder selv vejen op.|Obrigada. Eu acho o caminho de volta sozinha.
Den tog min arm og min kammerat. Har du en eliksir? Jeg kan ikke betale. Ikke i dag.|Aquilo levou meu braço e meu companheiro. Você tem uma poção? Não posso pagar. Hoje não.
Det glemmer jeg ikke. Måske ses vi igen.|Não vou esquecer isso. Talvez a gente se veja de novo.
Folk tror, jeg savner at se. Jeg savner at høre klokken.|As pessoas acham que sinto falta de enxergar. Sinto falta de ouvir o sino.
Når du går ned, så tæl trinene. Når du går op, så lad være.|Quando descer, conte os degraus. Quando subir, não conte.
Dybet er ikke ondt. Det er sultent. Det er noget andet.|O Abismo não é mau. Tem fome. É diferente.
Der er stille i nat. Det plejede at være et godt tegn.|Esta noite está quieta. Isso costumava ser um bom sinal.
Jeg jager ikke for sjov. Jeg jager, fordi jeg er god til det.|Não caço por diversão. Caço porque sou boa nisso.
Rul altid mod siden. Aldrig bagud. Bagud er der altid en til.|Role sempre para o lado. Nunca para trás. Atrás sempre tem mais um.
Rødt på gulvet betyder flyt dig. Det er hele undervisningen.|Vermelho no chão quer dizer: mexa-se. A aula é só isso.
Jeg ringer stadig med hånden i søvne.|Minha mão ainda toca o sino enquanto durmo.
Vi var fyrre brødre. Nu er jeg en god samling.|Éramos quarenta irmãos. Agora eu sozinho já sou a reunião.
Morvar lærte mig at læse. Det gør det sværere.|Morvar me ensinou a ler. Isso torna tudo mais difícil.
Priserne er høje, fordi kunderne dør. Det er ikke personligt.|Os preços são altos porque os clientes morrem. Não é nada pessoal.
Slå hårdt, og passer du på klingen, passer den på dig.|Bata forte e, se cuidar da lâmina, ela cuidará de você.
Du fandt den. Må jeg få den?|Você a encontrou. Posso ficar com ela?
dit eget valg|a sua própria escolha
Tag opgaven|Aceitar a missão
Ny opgave|Nova missão
En soldat med én arm var her. Han sagde ikke dit navn, men han efterlod den her til dig.|Um soldado de um braço só esteve aqui. Não disse o seu nome, mas deixou isto para você.
Ja?|Sim?
Køb og sælg|Comprar e vender
Brug essen|Usar a forja
Farvel|Adeus
ædelsten|gema
en ædelsten|uma gema
et bedre våben|uma arma melhor
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp.|Você não tem missões agora. As pessoas do acampamento com um ponto de exclamação precisam de ajuda.
Lysporten til lejren|Portal de luz para o acampamento
Ned til næste etage|Descer para o próximo andar
Du er på benene igen|Você está de pé de novo
Spillet kunne ikke starte 3D-grafikken på denne enhed.|O jogo não conseguiu iniciar os gráficos 3D neste aparelho.
Dansk|Dansk
English|English
Etage|Andar
Niveau|Nível
Lejren, {0}|O acampamento, {0}
{0} ({1} af {2})|{0} ({1} de {2})
Find {0} steder: {1}|Encontre {0} lugares: {1}
Find {0}|Encontre {0}
Skaf {0} fra {1}|Consiga {0} de {1}
Rør ved {0}, og hold stand|Toque e resista: {0}
Klaret: {0}|Concluído: {0}
Belønning: {0}|Recompensa: {0}
Belønning: {0}.|Recompensa: {0}.
Sted: {0}. Belønning: {1}.|Lugar: {0}. Recompensa: {1}.
{0} er varm og tungere, end den ser ud. {1} venter på den i lejren.|{0}: está quente e pesa mais do que parece. {1} espera por isso no acampamento.
{0} er fundet|Encontrado: {0}
{0}: {1} af {2}|{0}: {1} de {2}
{0}: {1}|{0}: {1}
{0}: {1}.|{0}: {1}.
{0} eliksirer|{0} poções
Du har reddet {0} fange|Você salvou {0} cativo
Du har reddet {0} fanger|Você salvou {0} cativos
{0} af {1} kapitler|{0} de {1} capítulos
Akt {0}, kapitel {1}, {2}|Ato {0}, capítulo {1}, {2}
Du klarede|O que você fez
Dit valg|Sua escolha
Hjulpet|Ajudados
Dem, du har hjulpet|Quem você ajudou
{0} mangler endnu|Ainda faltam {0}
Når du har klaret en sideopgave, står den, du hjalp, her.|Quando você completar uma missão secundária, quem você ajudou aparece aqui.
Historien|A história
Sideopgaver|Missões secundárias
Tal med {0} i lejren|Fale com {0} no acampamento
Tal med {0}|Fale com {0}
{0} af {1} klaret|{0} de {1} concluídas
{0} af {1} klaret. {2} venter i lejren|{0} de {1} concluídas. {2} esperam no acampamento
Hold stand i {0}|Resista: {0}
Gå ud ad porten, eller tag vejstenen. Målet er {0}|Saia pelo portão ou use a pedra de viagem. O destino: {0}
Følg vejen mod {0}|Siga a estrada para {0}
Gå ind i {0}|Entre em {0}
Find lysporten til {0}|Encontre o portal de luz para {0}
Det skal ske på {0}|Tem que ser em {0}
Ældgammel {0}|{0} ancestral
Gå ned til {0}|Desça até {0}
Prøve {0}|Provação {0}
Hold stand i {0} sekunder|Resista por {0} segundos
Tal med {0} her i lejren|Fale com {0} aqui no acampamento
{0} sekunder|{0} segundos
{0} % af din skade.|{0}% do seu dano.
{0} % af din skade flere gange i sekundet.|{0}% do seu dano várias vezes por segundo.
eliksirer|poções
erfaring|de experiência
Det endeløse dyb {0}|O Abismo sem Fim {0}
Dybet tog {0} guld. Dit udstyr og dit niveau beholder du.|O Abismo levou {0} de ouro. Você mantém o equipamento e o nível.
Længste rus|Frenesi mais longo
Tilbage til lejren|Voltar ao acampamento
KRIT!|CRÍT!
KRIT|CRÍT
Brydende bølge|Onda quebrante
Stødet fortsætter som en bølge gennem jorden og lammer alt på en lang linje.|O golpe segue como uma onda pelo chão e atordoa todos em uma longa linha.
Kastet skjold|Escudo arremessado
Skjoldet flyver ud, springer mellem op til fem fjender og kommer tilbage til dig.|O escudo voa, salta entre até cinco inimigos e volta para você.
Flammespor|Rastro de chamas
Du efterlader et spor af ild, som fjenderne må gå igennem.|Você deixa um rastro de fogo que os inimigos precisam atravessar.
Tre stormløb|Três investidas
Du kan storme tre gange lige efter hinanden. De to sidste er gratis.|Você pode investir três vezes seguidas. As duas últimas são de graça.
Efterskælv|Réplicas
Jorden ryster tre gange mere på det samme sted.|O chão treme mais três vezes no mesmo lugar.
Revnen|A fenda
Slaget åbner en lang, brændende revne foran dig.|O golpe abre uma longa fenda em chamas à sua frente.
Viet jord|Solo consagrado
Ilden bliver på stedet, fylder mere og heler dig, så længe du står i den. Den er længere om at blive klar igen.|O fogo fica no lugar, ocupa mais espaço e cura você enquanto estiver nele. Demora mais para ficar pronto de novo.
Tre sole|Três sóis
Tre kugler af ild kredser om dig og brænder alt, de rører.|Três bolas de fogo giram à sua volta e queimam tudo o que tocam.
Skrækråb|Grito de terror
Fjenderne omkring dig stivner i to sekunder, og du heles for hver af dem.|Os inimigos à sua volta ficam paralisados por dois segundos, e cada um cura você.
De gamle riddere|Os velhos cavaleiros
To riddere af lys rejser sig og kæmper ved din side, så længe råbet varer.|Dois cavaleiros de luz se erguem e lutam ao seu lado enquanto o grito durar.
Dommens søjle|Pilar do Juízo
Én kæmpe søjle, der bliver ved med at brænde i fire sekunder.|Um único pilar gigante que continua queimando por quatro segundos.
Lyskors|Cruz de luz
Søjlerne marcherer ud fra dig i fire retninger.|Os pilares avançam a partir de você em quatro direções.
Splintret kugle|Bola estilhaçada
Kuglen springer i fem mindre kugler, når den rammer.|A bola se parte em cinco menores ao acertar.
Den lille sol|O pequeno sol
En stor, langsom sol ruller fremad og brænder alt omkring sig.|Um sol grande e lento rola para a frente e queima tudo à sua volta.
Tre sten|Três pedras
Tre mindre meteorer falder efter hinanden.|Três meteoros menores caem um após o outro.
Krater|Cratera
Stenen efterlader et krater af lava, der brænder i fem sekunder.|A pedra deixa uma cratera de lava que queima por cinco segundos.
Stormens herre|Senhor da tempestade
Ilden falder omkring dig og følger med, hvor du går.|O fogo cai à sua volta e segue você aonde for.
Askens øje|Olho de cinzas
Al ilden falder på ét sted og trækker fjenderne ind.|Todo o fogo cai em um só lugar e puxa os inimigos.
Dybfrost|Geada profunda
Istapper|Pingentes de gelo
Tolv istapper skyder ud fra dig og går gennem fjender.|Doze pingentes de gelo disparam de você e atravessam os inimigos.
Kuglelyn|Raio globular
En kugle af lyn driver langsomt fremad og rammer alt, den kommer nær.|Uma bola de raios avança devagar e atinge tudo de que se aproxima.
Voksende lyn|Raio crescente
Lynet springer dobbelt så langt og slår hårdere for hvert hop.|O raio salta duas vezes mais longe e bate mais forte a cada salto.
Isfængsel|Prisão de gelo
Fjenderne fryser fast fra start, og isen sprænges, når den slipper.|Os inimigos congelam desde o início, e o gelo estilhaça ao soltá-los.
Snestorm|Nevasca
Kulden følger med dig i otte sekunder.|O frio segue você por oito segundos.
Knoglekæmpe|Gigante de ossos
Ét kæmpe skelet i stedet for flere små. Det slår i jorden og tåler meget.|Um esqueleto gigante em vez de vários pequenos. Ele bate no chão e aguenta muito.
Skeletskytter|Esqueletos arqueiros
Skeletterne skyder på afstand og bliver tæt på dig.|Os esqueletos atiram de longe e ficam perto de você.
Skjoldstødet slår tre gange, og hvert slag når længere.|O Golpe de escudo acerta três vezes, e cada golpe alcança mais longe.
Stormløbet ender i et brag, der vælter alle.|A investida termina em um estouro que derruba todos.
Gravhammeren kalder fem lyssøjler ned over fjenderne.|O Martelo sepulcral faz cair cinco pilares de luz sobre os inimigos.
Fjender, der dør i din hellige ild, eksploderer.|Inimigos que morrem no seu fogo sagrado explodem.
Krigsråbet gør dine andre evner klar igen med det samme.|O Grito de guerra recarrega na hora as suas outras habilidades.
Hver lyssøjle, der rammer, heler dig og giver mana.|Cada pilar de luz que acerta cura você e dá mana.
Hver tredje ildkugle er kæmpestor.|A cada três bolas de fogo, uma é gigantesca.
Meteoren får følge af fire små.|O meteoro é seguido por quatro pequenos.
Mens askestormen raser, koster dine evner ingen mana.|Enquanto a Tempestade de cinzas dura, as suas habilidades não custam mana.
Fjender, der dør af din isnova, springer i en ny isnova.|Inimigos mortos pela sua Nova de gelo explodem em outra nova de gelo.
Kædelynet slår to gange og giver mana for hver, det rammer.|A corrente de raios acerta duas vezes e dá mana por inimigo atingido.
Fjender i isgraven tager 40 % mere skade af alt.|Inimigos na Tumba de gelo sofrem 40% mais dano de tudo.
Dine skeletter eksploderer, når de falder, og rejser sig én gang mere.|Os seus esqueletos explodem ao cair e se levantam mais uma vez.
Den tredje hånd|A Terceira Mão
Stormens hove|Cascos da Tempestade
Klokkerens hammer|Martelo do Sineiro
Ligbålets glød|Brasas da Pira
Råbets maske|Máscara do Grito
Søjlebærerens kåbe|Túnica do Portador de Pilares
Tre brændte fingre|Três Dedos Queimados
Faldet stjernesten|Pedra Estelar Caída
Kåben af aske|Túnica de Cinzas
Vinterskridt|Passo do Inverno
Fanget torden|Trovão Cativo
Isdronningens krone|Coroa da Rainha do Gelo
Knoglekongens scepter|Cetro do Rei dos Ossos
Hvert tiende slag sender en trykbølge ud omkring dig.|A cada dez golpes, um lança uma onda de choque à sua volta.
Dine evner koster liv i stedet for mana, og du slår 20 % hårdere.|As suas habilidades custam vida em vez de mana, e você bate 20% mais forte.
Står du stille et øjeblik, får du et skjold, der tager det næste slag.|Se não se mexer por um instante, você ganha um escudo que absorve o próximo golpe.
Du slår 30 % hårdere mod udvalgte fjender og bosser.|Você bate 30% mais forte em escolhidos e chefes.
Jo færre fjender omkring dig, jo hårdere slår du. Op til 40 % mod en enkelt.|Quanto menos inimigos à sua volta, mais forte você bate. Até 40% contra um só.
Krukker, kasser og tønder eksploderer, når de går i stykker.|Jarros, caixas e barris explodem ao quebrar.
Fjender tæt på dig brænder.|Inimigos perto de você queimam.
Når du parerer, går alle fjender i stå et øjeblik.|Quando você apara, todos os inimigos param por um instante.
Din ultimative evne fyldes 60 % hurtigere.|A sua habilidade suprema enche 60% mais rápido.
Under halvt liv heler hvert drab dig.|Abaixo de metade da vida, cada morte cura você.
Når du ruller, flyver der tre dolke mod de nærmeste fjender.|Quando você rola, três adagas voam até os inimigos mais próximos.
Når du parerer, slår en lyssøjle ned på fjenden.|Quando você apara, um pilar de luz cai sobre o inimigo.
Hver femte evne er gratis og slår dobbelt så hårdt.|A cada cinco habilidades, uma é de graça e bate duas vezes mais forte.
Bosser og kister giver altid jernstøv, og alt guld tæller 25 % mere.|Chefes e baús sempre dão pó de ferro, e todo ouro conta 25% a mais.
Den ellevte klang|O Décimo Primeiro Toque
Blodpagten|O Pacto de Sangue
Den stilles krone|Coroa do Quieto
Jægerens hjørnetand|Presa do Caçador
Den sidste mands greb|Pulso do Último Homem
Gravrøverens støvler|Botas do Ladrão de Tumbas
Fakkelbærerens dragt|Traje do Portador da Tocha
Det stoppede ur|O Relógio Parado
Utålmodighed|Impaciência
Vægterens blik|Olhar do Vigia
Nattens dansers|Dançarino da Noite
Den sidste portvagts|Último Guardião do Portão
Askens døtres|Filhas das Cinzas
Smedeslægtens|Herança dos Ferreiros
Runen {0}|Runa: {0}
Is|Gelo
Jern|Ferro
Vind|Vento
Torden|Trovão
Blod|Sangue
Nat|Noite
Sol|Sol
Sjæl|Alma
Smedens vrede|Ira do Ferreiro
Stormkald|Chamado da Tempestade
Natterov|Roubo Noturno
Himlens dom|Juízo do Céu
Det sidste ord|A Última Palavra
Vinterens mur|Muralha do Inverno
Kødets ed|Juramento da Carne
Skyggegang|Andar Sombrio
Daggry|Alvorada
Dæmonens blik|Olhar do Demônio
Rasende kald|Chamado Furioso
Klart hoved|Mente Clara
Forstærk|Reforçar
Runer|Runas
Kræfter|Poderes
Smed nyt|Forjar
{0} for {1} guld og {2} jernstøv|{0} por {1} de ouro e {2} de pó de ferro
{0} jernstøv|{0} de pó de ferro
+{0} jernstøv|+{0} de pó de ferro
+{0} guld, +{1} jernstøv|+{0} de ouro, +{1} de pó de ferro
Indgraveret|Gravado
Indgår i runeordene {0}|Faz parte das palavras rúnicas {0}
Kan blive bedre fra niveau {0}|Pode melhorar mais a partir do nível {0}
Forstærk til +{0} for {1} guld|Reforçar para +{0} por {1} de ouro
Forstærk til +{0} for {1} guld og {2} jernstøv|Reforçar para +{0} por {1} de ouro e {2} de pó de ferro
Tag stenene ud for {0} guld|Retirar as pedras por {0} de ouro
Hver forstærkning gør alle tal på tingen 10 % bedre. Fra +{0} koster det også jernstøv.|Cada reforço melhora todos os valores do item em 10%. A partir de +{0}, também custa pó de ferro.
Runeordet sidder i dit udstyr.|A palavra rúnica está no seu equipamento.
Du har ikke noget på som {0}.|Você não está usando nada em: {0}.
Dit {0} skal have to huller. Brok kan bore dem.|São necessários dois engastes: {0}. Brok pode abri-los.
Du mangler en rune. De falder fra udvalgte fjender, bosser og kister.|Falta uma runa. Elas caem de escolhidos, chefes e baús.
Hullerne er optaget. Lad Brok tage stenene ud først.|Os engastes estão ocupados. Peça antes a Brok para retirar as pedras.
Smelt 3 {0} til en sjældnere rune for {1} guld|Fundir 3 {0} em uma runa mais rara por {1} de ouro
Runeord til {0}|Palavra rúnica para: {0}
Runeord|Palavra rúnica
Sættes i {0}|Encaixa em: {0}
Sæt runerne i|Engastar as runas
Skriv kraften i bogen for {0} guld|Escrever o poder no livro por {0} de ouro
Den kraft står allerede i din bog.|Esse poder já está no seu livro.
Tingen går til grunde, men kraften er din for altid.|O item é destruído, mas o poder é seu para sempre.
Vælg det udstyr, kraften skal ind i. Det skal være sjældent eller bedre.|Escolha o equipamento para o poder. Ele deve ser raro ou melhor.
Erstatter: {0}|Substitui: {0}
Indgraver for {0} guld og {1} jernstøv|Gravar por {0} de ouro e {1} de pó de ferro
Tag en legendarisk ting fra tasken og lad Brok skrive dens kraft i din bog. Bagefter kan kraften indgraveres i andet udstyr, så tit du vil.|Pegue um item lendário da bolsa e deixe Brok escrever o poder dele no seu livro. Depois você pode gravá-lo em outros equipamentos quantas vezes quiser.
Legendariske ting i tasken|Itens lendários na bolsa
Du har ingen lige nu.|Você não tem nenhum agora.
Din bog, {0} af {1} kræfter|Seu livro, {0} de {1} poderes
Hvad skal Brok lave?|O que Brok deve forjar?
Eller en del til et sæt|Ou uma peça de um conjunto
{0} af 4 på|{0} de 4 equipadas
Du får helst en del, du ikke har i forvejen.|É mais provável receber uma peça que você ainda não tem.
Smed en del for {0} guld og {1} jernstøv|Forjar uma peça por {0} de ouro e {1} de pó de ferro
Smed den for {0} guld og {1} jernstøv|Forjar por {0} de ouro e {1} de pó de ferro
Du skal være niveau {0}.|Você precisa estar no nível {0}.
Tasken er fuld.|A bolsa está cheia.
Altid sjælden eller bedre og et niveau over dig selv. En gang imellem bliver det en legendarisk ting.|Sempre raro ou melhor e um nível acima do seu. De vez em quando sai um lendário.
Jernstøv får du, når du sælger udstyr, du ikke skal bruge.|Você ganha pó de ferro ao vender equipamentos de que não precisa.
Trukket ind|Puxado
Anfører fældet|Líder derrotado
Knogletand|Dente-de-Osso
Stenhjerte|Coração-de-Pedra
Ravneklo|Garra-de-Corvo
Asketunge|Língua-de-Cinza
Blodskæg|Barba-de-Sangue
Nattesang|Canto-da-Noite
Kædebryder|Quebra-Correntes
Gravøje|Olho-de-Tumba
Ormebid|Mordida-de-Verme
Frostånd|Sopro-de-Geada
Lysslukker|Apaga-Velas
Klokkedøv|Surdo-de-Sinos
Halvhoved|Meia-Cabeça
Sjælebid|Morde-Almas
Jernlunge|Pulmão-de-Ferro
Tusindsår|Mil-Feridas
Mosefod|Pé-de-Brejo
Tågegænger|Anda-Névoa
Benknuser|Quebra-Ossos
Sidstebørn|Último-Filho
Revne|Fenda
Vogterens kammer|A Câmara do Guardião
Stenregn|Chuva de pedras
Loftet falder ned, og stenene rammer alle|O teto desaba e as pedras acertam todos
Manakilde|Fonte de mana
Dine evner er hurtigere klar, og mana vender hurtigt tilbage|As suas habilidades recarregam mais rápido e a mana volta depressa
Skattejagt|Caça ao tesouro
Tyve med fyldte poser løber rundt et sted herinde|Há ladrões com sacos cheios correndo por aqui
Revnesten, trin {0}|Pedra da fenda, patamar {0}
Trin {0}|Patamar {0}
Revnen lukker sig|A fenda se fecha
Revnen lukker sig: {0}|A fenda se fecha: {0}
Så hurtigt, at du springer {0} trin op|Tão rápido que você pula {0} patamares
Næste trin er åbent|O próximo patamar está aberto
Lukket på {0}|Fechada em {0}
{0} · Fæld vogteren|{0} · Derrote o guardião
{0} · Find vejen ned|{0} · Encontre o caminho para baixo
Fæld vogteren|Derrote o guardião
Find vejen ned|Encontre o caminho para baixo
Tilbage til {0}|Voltar para {0}
Tre revner|Três fendas
Der er kommet revner i landet. Bag dem ligger der steder, som ikke var der i går. I hver af dem står der en vogter. Fæld tre, og se, om det stopper.|Abriram-se fendas na terra. Atrás delas há lugares que não existiam ontem. Em cada um há um guardião. Derrote três e veja se isso para.
Fæld vogterne i tre revner|Derrote os guardiões de três fendas
Det stoppede ikke. Men du kom hjem med noget, der skinner. Det er også en slags svar.|Não parou. Mas você voltou com algo que brilha. Também é um tipo de resposta.
Revner|Fendas
Et nyt sted hver gang. Fæld vogteren hurtigt, så springer du flere trin.|Um lugar novo a cada vez. Derrote o guardião depressa para pular vários patamares.
Trin {0}, niveau {1}|Patamar {0}, nível {1}
Højeste trin: {0}, på {1}|Maior patamar: {0}, em {1}
Slå til tønder, der gløder. De ruller mod fjenden og springer i luften|Bata nos barris que brilham. Eles rolam até o inimigo e explodem
Revnede søjler og mure vælter ned over fjenderne, når du slår til dem|Pilares e muros rachados caem sobre os inimigos quando você bate neles
Den blå bro falder, når du er kommet over og fjenderne følger efter|A ponte azul cai depois que você atravessa e os inimigos vêm atrás
Fælder rammer alle. Lok fjenderne ind i dem|As armadilhas atingem todos. Atraia os inimigos para elas
Tunge slag kan skubbe fjender ud over kanten|Golpes pesados podem jogar os inimigos pela borda
Glødende ting|Coisas que brilham
Tønder, revnede søjler og mure kan bruges mod fjenderne|Barris, pilares e muros rachados podem ser usados contra os inimigos
Kanten|A borda
Tunge slag sender fjender i dybet|Golpes pesados mandam os inimigos para o vazio
Faldt i dybet|Caiu no vazio
Ud over kanten|Pela borda
Greb fat|Segurou-se
Du fandt et skjult rum|Você encontrou uma sala oculta
Munkenes gemme|O esconderijo dos monges
Det tilmurede kapel|A capela murada
Smedens kammer|A câmara do ferreiro
Den tavse celle|A cela muda
Relikviekammeret|A câmara das relíquias
Kong Halds skatkiste|A arca do rei Hald
Mindebog|Livro da memória
Gådestenen|A pedra dos enigmas
Gåden er løst|Enigma resolvido
Stenen åbner sig|A pedra se abre
Forkert rækkefølge|Ordem errada
Stenen kalder på nogen|A pedra chama alguém
Skattekort|Mapa do tesouro
Et kryds på Gravmarken|Um X nos Campos das Tumbas
Krydset er her|O X está aqui
Bliv stående på det for at grave|Fique em cima para cavar
Skatten er din|O tesouro é seu
Du har et kort mere til dette sted|Você tem mais um mapa deste lugar
Nogen ville også have den|Mais alguém também queria
Et sjældent væsen|Uma criatura rara
Hemmeligheder|Segredos
Skjulte rum|Salas ocultas
Gåder|Enigmas
Skatte|Tesouros
Sjældne væsner|Criaturas raras
Et kryds på Den døde skov|Um X na Floresta Morta
Et kryds på Slaggemarken|Um X nos Campos de Escória
Rod|Raiz
Smeden tændte sin esse, til skoven var væk. Så kom røgen, sort som nat. Til sidst lå jernet koldt.|O ferreiro acendeu a forja até a floresta sumir. Depois veio a fumaça, preta como a noite. No fim, o ferro ficou frio.
Natten kom først. Et bål holdt den ude, til frosten slukkede det. Kun det, der gror, sov videre.|A noite veio primeiro. Uma fogueira a segurou até a geada apagá-la. Só o que cresce continuou dormindo.
Det grønne brød stenen. Vinteren fyldte sprækken. Flammen åbnede den, og mørket slap ud.|O verde quebrou a pedra. O inverno encheu a fresta. A chama a abriu, e a escuridão escapou.
Alt var frosset. Så faldt mørket. I mørket groede det, og solen brændte det af.|Tudo estava congelado. Então caiu a escuridão. No escuro aquilo cresceu, e o sol o queimou.
Mørket under et træ, træet under sneen, sneen over gløderne.|A escuridão sob uma árvore, a árvore sob a neve, a neve sobre as brasas.
Ilden døde i sneen. Rødderne drak vandet, og så faldt natten.|O fogo morreu na neve. As raízes beberam a água, e então a noite caiu.
Først vinter, så forår, så sommerens hede, så lange nætter.|Primeiro inverno, depois primavera, depois o calor do verão, depois noites longas.
Et frø i jorden. Et lyn i træet. En skygge af aske. En tavs frost.|Uma semente na terra. Um raio na árvore. Uma sombra de cinza. Uma geada muda.
Ridset i væggen: "Abbeden gik ned med knebelen. Han kom op uden skygge."|Riscado na parede: "O abade desceu com o badalo. Subiu sem sombra."
Ridset i væggen: "Vi murede os inde. Den kan ikke låne en mund, der er lukket."|Riscado na parede: "Nós nos muramos aqui dentro. Ela não pode pegar emprestada uma boca fechada."
Ridset i væggen: "Tæl slagene. Når der er tretten, er det ikke klokken, der ringer."|Riscado na parede: "Conte as badaladas. Se forem treze, não é o sino que está tocando."
Ridset i væggen: "Brok smedede døren. Han bad os om ikke at sige, hvad den skulle holde ude."|Riscado na parede: "Brok forjou a porta. Pediu que não disséssemos o que ela devia manter do lado de fora."
Ridset i væggen: "Den lærte min mors stemme på én nat. Jeg svarede. Undskyld."|Riscado na parede: "Ela aprendeu a voz da minha mãe em uma noite. Eu respondi. Perdão."
Ridset i væggen: "Kong Hald betalte for tavshed. Han fik den."|Riscado na parede: "O rei Hald pagou pelo silêncio. E o teve."
Ridset i væggen: "Syv dybder. Vi talte kun til fem, før rebet slap op."|Riscado na parede: "Sete profundezas. Só contamos cinco antes de a corda acabar."
Ridset i væggen: "Hvis du læser det her, så grav aldrig ved det sorte kryds om natten."|Riscado na parede: "Se você está lendo isto, nunca cave no X preto à noite."
Guldkongen|O Rei Dourado
Den hvide jæger|O Caçador Branco
Slaggehjertet|O Coração de Escória
Den trettende munk|O Décimo Terceiro Monge
Klokkestøberen|O Fundidor de Sinos
Den ældste af de blege|O Mais Velho dos Pálidos
Sorte Signe|Signe, a Negra
Tusindben|Mil-Pernas
Den, der gik forkert|Aquele que se Perdeu
Krukkeånden|O Espírito dos Jarros
Han blev begravet med alt sit guld. Han er vågnet for at tælle det.|Foi enterrado com todo o seu ouro. Acordou para contá-lo.
Tove siger, at han jagede her, før skoven døde.|Tove diz que ele caçava aqui antes de a floresta morrer.
Et stykke af smedjen, der blev ved med at slå.|Um pedaço da forja que continuou batendo.
Klostret havde tolv munke. Ingen ved, hvem han er.|A abadia tinha doze monges. Ninguém sabe quem ele é.
Han støbte klokken og bad om at blive glemt.|Ele fundiu o sino e pediu para ser esquecido.
Den faldt længe før dig.|Caiu muito antes de você.
Hun solgte kort til skatte, der ikke var der.|Ela vendia mapas de tesouros que não existiam.
Æggemoderens første barn.|O primeiro filho da Mãe dos Ovos.
Den ligner en helt. Den har dit sværd.|Parece um herói. Tem a sua espada.
Nogen boede i de krukker.|Alguém morava nesses jarros.
{0} er i din samling|{0} entrou na sua coleção
{0} fundet|Encontrado: {0}
{0} løst|Resolvido: {0}
{0} gravet op|Desenterrado: {0}
{0} af {1} fældet|{0} de {1} derrotados
{0} kort. Krydset står på det lille kort, når du er der|{0} mapas. O X aparece no minimapa quando você está lá
Krydset står på det lille kort, når du er der|O X aparece no minimapa quando você está lá
Set ved {0}|Visto em: {0}
Bor i noget, der kan gå i stykker|Vive em algo que pode quebrar
Sigrid|Sigrid
Gamle Ib|O velho Ib
Vigga|Vigga
Kåre|Kåre
Odd|Odd
Reddet|Resgatado
Urtekone|Herbalista
Kistevogter|Guardião do baú
Kortmager|Cartógrafa
Dusørjæger|Caçador de recompensas
Stenhugger|Canteiro
Skjald|Trovadora
Sigrid, urtekone|Sigrid, herbalista
Vigga, kortmager|Vigga, cartógrafa
Kåre, dusørjæger|Kåre, caçador de recompensas
Odd, stenhugger|Odd, canteiro
Liv, skjald|Liv, trovadora
Herovre! De tager mine urter, og så tager de mig!|Aqui! Estão levando minhas ervas, e depois vão me levar!
Jeg kan koge noget stærkt af næsten ingenting. Vis mig bare vejen til jeres lejr.|Consigo preparar algo forte com quase nada. Só me mostre o caminho do acampamento de vocês.
Her lugter af aske og våd uld. Jeg får gang i gryden.|Aqui cheira a cinza e lã molhada. Vou botar a panela no fogo.
Jeg har nøglerne! De får dem ikke! Hører du? De får dem ikke!|Estou com as chaves! Eles não vão pegar! Está ouvindo? Não vão pegar!
Jeg har passet på andres ting i fyrre år. Jeg kan passe på dine.|Cuidei das coisas dos outros por quarenta anos. Posso cuidar das suas.
Din kiste er for lille. Jeg har gjort plads til tolv ting mere.|Seu baú é pequeno demais. Abri espaço para mais doze coisas.
Du der! Jeg ved, hvor der ligger noget. Få mig ud, så siger jeg det.|Ei, você! Eu sei onde tem uma coisa. Me tire daqui e eu conto.
Jeg har tegnet hver sten herude. Også dem, der flytter sig.|Desenhei cada pedra daqui. Até as que se mexem.
Godt lys her. Kom forbi, hvis du vil vide, hvor du skal grave.|Boa luz aqui. Passe por aqui se quiser saber onde cavar.
Fire mod én. Det plejer at være mig, der er de fire.|Quatro contra um. Normalmente os quatro sou eu.
Jeg skylder dig. Og jeg betaler altid. Det er hele mit fag.|Eu devo uma a você. E sempre pago. É esse o meu ofício.
Jeg har sat en tavle op. Der er penge i at gøre det, du gør i forvejen.|Coloquei um quadro. Dá para ganhar dinheiro fazendo o que você já faz.
De vil have mig til at hugge et ansigt. Jeg vil ikke se det ansigt.|Querem que eu esculpa um rosto. Não quero ver esse rosto.
Jeg hugger hellere dit. Sten husker længere end folk.|Prefiro esculpir o seu. A pedra lembra mais tempo que as pessoas.
Tre blokke, tre støtter. Bring mig guld og jernstøv, så gør stenen dig stærkere.|Três blocos, três estátuas. Traga ouro e pó de ferro, e a pedra dará força a você.
Den bad mig synge. Jeg har bidt mig i tungen i tre dage.|Ela me pediu para cantar. Faz três dias que mordo a língua.
Endelig. Jeg har en sang til dig. Du skal bare vælge hvilken.|Finalmente. Tenho uma canção para você. Só falta escolher qual.
Her er stille nok til at synge. Vælg en sang, så følger den dig ned.|Aqui é quieto o bastante para cantar. Escolha uma canção e ela descerá com você.
{0} er fri|Liberdade para {0}
Urtekone i lejren|Herbalista no acampamento
Kistevogter i lejren|Guardião do baú no acampamento
Kortmager i lejren|Cartógrafa no acampamento
Dusørjæger i lejren|Caçador de recompensas no acampamento
Stenhugger i lejren|Canteiro no acampamento
Skjald i lejren|Trovadora no acampamento
Ét bryg ad gangen, ellers bliver du syg. Det holder i otte minutter.|Uma bebida por vez, ou você passa mal. Dura oito minutos.
{0}: {1}, {2} guld|{0}: {1}, {2} de ouro
Klingebryg|Bebida das lâminas
Barkbryg|Bebida de casca
Guldbryg|Bebida de ouro
Nattebryg|Bebida da noite
mere skade|mais dano
mere liv|mais vida
flere fund og mere guld|mais achados e mais ouro
kritisk chance og angrebsfart|chance de crítico e velocidade de ataque
Udvid boden|Ampliar a banca
Udvid boden for {0}|Ampliar a banca por {0}
Ja, for {0}|Sim, por {0}
Boden er udvidet|A banca foi ampliada
{0} er på trin {1}|{0} chegou ao patamar {1}
To eliksirer mere i bæltet og stærkere bryg.|Mais duas poções no cinto e bebidas mais fortes.
Kortene viser de bedste steder.|Os mapas mostram os melhores lugares.
Én dusør mere ad gangen og bedre løn.|Mais uma recompensa por vez e pagamento melhor.
Støtterne bliver billigere.|As estátuas ficam mais baratas.
Sangene bliver stærkere.|As canções ficam mais fortes.
Jeg sælger kort, og jeg sælger rygter. Rygterne er billigere, men de bider.|Vendo mapas e vendo boatos. Os boatos são mais baratos, mas mordem.
Du har allerede et kort fra før. Krydset står på det lille kort, når du er der.|Você já tem um mapa. O X aparece no minimapa quando você está lá.
Du har allerede {0} kort fra før. Krydset står på det lille kort, når du er der.|Você já tem {0} mapas. O X aparece no minimapa quando você está lá.
Køb et skattekort for {0} guld|Comprar um mapa do tesouro por {0} de ouro
Køb et rygte om et sjældent væsen for {0} guld|Comprar um boato sobre uma criatura rara por {0} de ouro
Du leder efter {0}|Você procura: {0}
Set ved {0}. Gå derhen, så finder den dig.|Visto em: {0}. Vá até lá e ela encontra você.
{0} er set ved {1}.|{0} anda por: {1}.
Tavlen er din. Gør det, du gør i forvejen, og kom og hent pengene.|O quadro é seu. Faça o que já faz e venha buscar o dinheiro.
Hent {0} guld: {1}|Receber {0} de ouro: {1}
{0} ({1} af {2}), {3} guld|{0} ({1} de {2}), {3} de ouro
Dusør betalt|Recompensa paga
Ny dusør på tavlen|Nova recompensa no quadro
Dusøren er klar|A recompensa está pronta
{0}. Hent lønnen hos Kåre|{0}. Pegue o pagamento com Kåre
Klar. Hent lønnen hos Kåre|Pronto. Pegue o pagamento com Kåre
Dusører|Recompensas
Fæld anførere med navn|Derrote líderes com nome
Skub fjender ud over kanten|Jogue inimigos pela borda
Spræng tønder i kamp|Exploda barris em combate
Luk revner|Feche fendas
Find skjulte rum|Encontre salas ocultas
Vælt søjler og mure|Derrube pilares e muros
Løs en gåde|Resolva um enigma
Fæld en boss|Derrote um chefe
Ryd op|Faça a limpeza
Spræng eller knus tre på én gang|Exploda ou esmague três de uma vez
Lad en bro falde under dem|Faça uma ponte cair embaixo deles
Grav en skat op|Desenterre um tesouro
Hver støtte gør dig stærkere for altid.|Cada estátua deixa você mais forte para sempre.
Ulvestøtten|A estátua do lobo
Bjergstøtten|A estátua da montanha
Kragestøtten|A estátua do corvo
fund og guld|achados e ouro
{0} er færdig: +{1} % {2}|{0}, pronta: +{1}% ({2})
{0} trin {1}: +{2} % {3}, {4}|{0} patamar {1}: +{2}% ({3}), {4}
+{0} % {1}|+{0}% ({1})
Én sang ad gangen. Den følger dig, til du vælger en anden.|Uma canção por vez. Ela acompanha você até escolher outra.
Synges nu: {0}: {1}|Tocando agora: {0}: {1}
Vejsangen|A canção da estrada
Sangen om sølvet|A canção da prata
Vagtsangen|A canção da vigília
Klingernes vise|A balada das lâminas
liv, der kommer igen|vida que volta
Din kiste|Seu baú
Gem dine ting|Guarde suas coisas
Gem dine bedste ting i kisten ved bålet i lejren|Guarde suas melhores coisas no baú perto da fogueira
Kisten|O baú
Tasken|A bolsa
Tag op|Retirar
Læg i kisten|Pôr no baú
Vælg flere|Escolher vários
Vælg alle|Escolher todos
Annuller|Cancelar
Ingen valgt|Nada escolhido
Tag {0} op|Retirar {0}
Læg {0} i kisten|Pôr {0} no baú
Der er kun plads til {0} af de {1} valgte|Só há espaço para {0} dos {1} escolhidos
{0} valgt|Escolhidos: {0}
Tryk på de ting, du vil flytte.|Toque nos itens que você quer mover.
Tryk på de ting, du vil sælge.|Toque nos itens que você quer vender.
Vælg alle tager ikke det med, der er låst eller bedre end dit eget.|“Escolher todos” deixa de fora o que está bloqueado ou é melhor que o seu.
Sælg {0} for {1} guld|Vender {0} por {1} de ouro
Vælg kun ting fra én side ad gangen|Escolha itens de um lado só por vez
{0} af {1} flyttet|Movidos: {0} de {1}
6 pladser: {0} guld|6 espaços: {0} de ouro
Betal {0} guld?|Pagar {0} de ouro?
Du har {0} af {1} guld|Você tem {0} de {1} de ouro
Din kiste er så stor, som den kan blive.|Seu baú já está no tamanho máximo.
Din kiste er blevet større|Seu baú ficou maior
{0} pladser|{0} espaços
Kisten er fuld|O baú está cheio
Kun denne helt kan åbne kisten.|Só este herói pode abrir o baú.
Træk en ting over i den anden side. Du kan også trykke på den to gange.|Arraste um item para o outro lado. Você também pode tocar nele duas vezes.
Tingene fra den gamle fælles kiste ligger her nu.|As coisas do antigo baú compartilhado estão aqui agora.
Tingene fra den gamle fælles kiste ligger hos den af dine helte, du har spillet mest.|As coisas do antigo baú compartilhado estão com o herói que você mais jogou.
Den er i et af dine builds. Tag den op igen, før du skifter til det.|Ele faz parte de uma das suas builds. Retire-o antes de trocar para ela.
Lejren vokser|O acampamento cresce
{0} er flyttet ind|{0} veio morar aqui
Reddet af dig|Resgatado por você
Du mangler jernstøv|Falta pó de ferro
Jeg sover med åbne øjne her. Men jeg sover.|Aqui eu durmo de olhos abertos. Mas durmo.
Er det rigtigt, at den taler med min brors stemme dernede?|É verdade que ela fala com a voz do meu irmão lá embaixo?
Jeg kan ikke slås. Men jeg kan passe ilden.|Não sei lutar. Mas posso cuidar do fogo.
De siger, at du går ned igen. Hvorfor går du ned igen?|Dizem que você vai descer de novo. Por que vai descer de novo?
I går lo en af os. Det var en fremmed lyd.|Ontem um de nós riu. Foi um som estranho.
Hvis du finder en rød kasket, så er den min.|Se achar um gorro vermelho, é meu.
Klokkekolossen|O Colosso do Sino
Den gamle rod|A Velha Raiz
Slaggekongen|O Rei de Escória
Klokkeskrænten|A Encosta do Sino
Rodens rand|A Orla da Raiz
Slaggekongens kar|O Caldeirão do Rei de Escória
Kæmpens afsats|A Plataforma do Gigante
Kæmpens del|Parte do gigante
Venstre næve|Punho esquerdo
Højre næve|Punho direito
Den stjålne klokke|O sino roubado
Den krumme gren|O galho torto
Den lange gren|O galho longo
Rodhjertet|O coração de raiz
Den hule klo|A garra oca
Hammerhånden|A mão-martelo
Ovnen|A fornalha
Klokken. Jeg bar den op. Lad mig få lov at sætte den.|O sino. Eu o trouxe até aqui em cima. Deixe eu largá-lo.
Jeg er træt. Hvorfor er jeg så træt?|Estou cansado. Por que estou tão cansado?
Nu er der stille. Tak.|Agora há silêncio. Obrigado.
Den vågner ikke for lyd. Den vågner for varme.|Ela não acorda com o som. Acorda com o calor.
Barken åbner sig. Der er nogen derinde.|A casca se abre. Tem alguém lá dentro.
Skoven trækker vejret igen.|A floresta voltou a respirar.
Kharn smed mig væk. Jeg blev bare ved med at størkne.|Kharn me jogou fora. Eu só continuei endurecendo.
Hældt ud. Hældt ud. Altid hældt ud.|Despejado. Despejado. Sempre despejado.
Kold. Endelig kold.|Frio. Enfim, frio.
Kolossens greb|Pulso do Colosso
Rodens trin|Passos da Raiz
Slaggekongens krone|Coroa do Rei de Escória
Hvert tiende slag i træk får jorden til at skælve.|A cada dez golpes seguidos, o chão treme.
Står du stille, griber rødder fat i fjenderne omkring dig.|Quando você não se mexe, raízes agarram os inimigos à sua volta.
Når du bliver ramt, sprøjter glohed slagge ud over fjenderne.|Quando acertam você, escória em brasa espirra nos inimigos.
Den sover endnu|Ainda está dormindo
Kom igen på niveau {0}|Volte no nível {0}
Slå delene i stykker, så falder hovedet ned til dig|Quebre as partes e a cabeça cairá ao seu alcance
Den er faldet. Gå gennem lyset|Ele caiu. Atravesse a luz
{0} er knust|Destruído: {0}
{0} synker ned i dybet|{0} afunda no Abismo
Faldet én gang|Caiu uma vez
Faldet {0} gange|Caiu {0} vezes
Venter i {0}|Espera em {0}
Vågner på niveau {0}|Desperta no nível {0}
Asger|Asger
Thyra|Thyra
Broder Mads|Irmão Mads
Nøgle|Chave
Skjoldbærer|Escudeiro
Den, der huskede|Aquela que lembrou
Lægemunk|Monge curandeiro
Tam edderkop|Aranha mansa
Asger, skjoldbærer|Asger, escudeiro
Thyra, den, der huskede|Thyra, aquela que lembrou
Broder Mads, lægemunk|Irmão Mads, monge curandeiro
Nøgle, tam edderkop|Chave, aranha mansa
Skjoldbrag|Estrondo do escudo
Slår skjoldet i jorden. Fjender tæt på bliver svimle, og du får mere rustning et øjeblik.|Crava o escudo no chão. Inimigos próximos ficam atordoados e você ganha armadura por um instante.
Pilevifte|Leque de flechas
Skyder fem pile gennem rækken og mærker den stærkeste. Mærkede fjender tager 18 % mere skade.|Dispara cinco flechas através da fila e marca o mais forte. Inimigos marcados sofrem 18% mais dano.
Håndspålæggelse|Imposição das mãos
Heler dig, når du er hårdt såret, og brænder de fjender, der står tæt på dig.|Cura você quando resta pouca vida e queima os inimigos próximos.
Spind|Teia
Kaster et net, der holder fjender fast. Den henter også guld, sten og eliksirer til dig.|Lança uma teia que prende os inimigos. Também busca ouro, pedras e poções para você.
Tag dem fra venstre! Nej, dit venstre!|Pegue-os pela esquerda! Não, a sua esquerda!
Jeg har båret skjold for fire herrer. De er døde. Du ser ud til at kunne holde dig på benene.|Carreguei o escudo de quatro senhores. Estão mortos. Você parece capaz de ficar de pé.
Skal vi?|Vamos?
Skjoldet er tungt. Det er meningen.|O escudo é pesado. A ideia é essa.
Jeg går forrest. Det plejer jeg.|Eu vou na frente. Como sempre.
Min far ligger her et sted. Vi lader ham ligge.|Meu pai está enterrado por aqui. Vamos deixá-lo em paz.
Træer uden fugle. Hold øje med rødderne.|Árvores sem pássaros. Cuidado com as raízes.
Varmen kryber op gennem støvlerne.|O calor sobe pelas botas.
Jeg har stået vagt ved den dør. Dengang sang de derinde.|Já montei guarda nessa porta. Naquele tempo eles cantavam lá dentro.
Smeder. Jeg skylder altid smeder penge.|Ferreiros. Sempre devo dinheiro a eles.
Hvis den kalder på mig med min mors stemme, så slå mig.|Se ela me chamar com a voz da minha mãe, me bata.
Hvor langt ned har du tænkt dig?|Até onde você pretende descer?
Det her sted findes ikke i morgen. Godt.|Este lugar não vai existir amanhã. Ótimo.
Den der er større end mit skjold.|Aquele ali é maior que o meu escudo.
Lavt til loftet. Pas på hjelmen.|Teto baixo. Cuidado com o elmo.
Den bliver liggende.|Esse não levanta mais.
Godt. Næste.|Bom. Próximo.
Jeg sætter mig lige lidt.|Vou só me sentar um pouco.
Bag mig! Nu!|Atrás de mim! Agora!
Skyd ikke. Jeg er en af dem, men jeg husker mit navn.|Não atire. Sou uma deles, mas lembro do meu nome.
Thyra. Jeg siger det hver morgen, så det bliver siddende. Thyra.|Thyra. Digo toda manhã para não esquecer. Thyra.
Jeg sover ikke. Jeg tæller.|Eu não durmo. Eu conto.
Thyra. Ja, det er mig.|Thyra. Sim, sou eu.
Buen knirker. Det gør jeg også.|O arco range. Eu também.
Jeg vågnede tre rækker derfra. Alene.|Acordei a três fileiras dali. Sozinha.
Her blev jeg skudt. Pilen sad i mange år.|Foi aqui que me acertaram. A flecha ficou cravada por muitos anos.
Det tørrer mine knogler ud. Det er næsten rart.|Isto seca os meus ossos. É quase gostoso.
De sang mig ned i jorden herinde.|Foi aqui dentro que cantaram para me enterrar.
Kæder til de levende. Klokker til de døde.|Correntes para os vivos. Sinos para os mortos.
Den siger mit navn. Den siger det forkert.|Ela diz o meu nome. Diz errado.
Jo længere ned, jo færre husker noget.|Quanto mais fundo, menos eles se lembram.
Det flimrer. Som dengang jeg var ny.|Está tremeluzindo. Como quando eu era nova.
Sigt efter hænderne.|Mire nas mãos.
Stille. Jeg kan høre vand.|Silêncio. Estou ouvindo água.
Hvil. Rigtigt, denne gang.|Descanse. Desta vez de verdade.
Den glemte at dukke sig.|Esqueceu de se abaixar.
Jeg har prøvet det før. Vent på mig.|Já passei por isso. Espere por mim.
Du bløder. Jeg misunder dig lidt.|Você está sangrando. Tenho um pouco de inveja.
Bror! Søster! Hvem du end er! Skynd dig!|Irmão! Irmã! Quem quer que seja! Depressa!
Jeg sprang fra, da de begyndte at messe baglæns. Jeg kan lægge forbindinger, og jeg kan bede højt.|Fugi quando começaram a rezar de trás para a frente. Sei fazer curativos e sei rezar alto.
Har du drukket vand i dag?|Você já bebeu água hoje?
Jeg beder for os begge. Mest for dig.|Rezo por nós dois. Mais por você.
Klokken er tavs. Det er den bedste lyd, jeg ved.|O sino está calado. É o melhor som que conheço.
Så mange kors, og ingen til at læse navnene.|Tantas cruzes, e ninguém para ler os nomes.
Vi samlede urter her om foråret.|Na primavera, colhíamos ervas aqui.
Asken er fra klostret. Jeg kan lugte røgelsen.|A cinza vem da abadia. Sinto o cheiro do incenso.
Min celle var den tredje til venstre. Lad os ikke kigge.|Minha cela era a terceira à esquerda. Melhor não olhar.
Jeg troede, at helvede var et billede.|Eu achava que o inferno era só uma imagem.
Morvar hørte den i syv år. Hold dig for ørerne.|Morvar a escutou por sete anos. Tape os ouvidos.
Jeg har ikke flere bønner til de her etager.|Não tenho mais preces para estes andares.
Skabt i går, væk i morgen. Herren har humor.|Criado ontem, sumido amanhã. O Senhor tem senso de humor.
Det der er ikke med i bogen.|Aquele ali não está no Livro.
Nogen har boet her. Se, et leje.|Alguém morou aqui. Olhe, uma cama.
Gå i fred. Eller bare gå.|Vá em paz. Ou só vá.
Amen. Hvem har mere vand?|Amém. Quem tem mais água?
Åh. Så ondt gør det altså.|Ai. Então dói tanto assim.
Hold stille, så jeg kan komme til!|Não se mexa, para eu alcançar!
Klik. Klik klik.|Clique. Clique clique.
Klik! (Den lægger en rusten nøgle foran dig og ser stolt ud.)|Clique! (Deixa uma chave enferrujada na sua frente e parece orgulhosa.)
Klik.|Clique.
Klik klik klik.|Clique clique clique.
(Den sover med alle otte øjne åbne.)|(Dorme com os oito olhos abertos.)
Klik. (Den graver. Der er ingenting.)|Clique. (Cava. Não há nada.)
(Den gemmer sig bag dit ben.)|(Se esconde atrás da sua perna.)
Klik! Klik! (Den danser på de varme sten.)|Clique! Clique! (Dança nas pedras quentes.)
(Den spinder en tråd fra dør til dør.)|(Tece um fio de porta em porta.)
Klik. (Den er hjemme.)|Clique. (Está em casa.)
(Den siger ingenting. Det har den aldrig gjort før.)|(Não diz nada. Isso nunca aconteceu antes.)
Klik? (Den kigger ned. Så på dig.)|Clique? (Olha para baixo. Depois para você.)
(Den prøver at æde væggen.)|(Tenta comer a parede.)
(Den måler kæmpen med et forben.)|(Mede o gigante com uma pata da frente.)
Klik klik! (Den har fundet en ske.)|Clique clique! (Achou uma colher.)
Klik!|Clique!
(Den sætter sig på toppen.)|(Senta-se em cima.)
(Den ruller sig sammen til en kugle.)|(Enrola-se feito bola.)
KLIK!|CLIQUE!
Ræk hånden frem|Estender a mão
Går med dig|Acompanha você
Bliv her|Fique aqui
Gå med mig|Venha comigo
går med dig nu|acompanha você agora
bliver i lejren|fica no acampamento
Se udstyr|Ver equipamento
{0} går med dig|{0} acompanha você
Giv svenden udstyr under Svend|Equipe seu companheiro em Companheiro
{0} venter i lejren|{0} espera no acampamento
Du kan have én svend med ad gangen|Você só pode levar um companheiro por vez
Svend|Companheiro
Ikke fundet|Não encontrado
Skal være i {0}|Dizem que está em: {0}
{0} % mindre skade|{0}% menos dano
Legendarisk udstyr gør evnen stærkere.|Equipamento lendário fortalece a habilidade.
Bliv i lejren|Ficar no acampamento
Tag med|Levar junto
Giv det bedste|Dar o melhor
Tag tilbage|Pegar de volta
Giv til {0}|Dar para {0}
Du har intet i tasken, som passer til {0}.|Você não tem nada na bolsa que sirva para {0}.
Tungt våben|Arma pesada
Stav|Cajado
Til en anden klasse|Para outra classe
Mærket|Marcado
Monsterbog|Bestiário
Bedrifter|Façanhas
Mesterskab|Maestria
Mesterskab {0}|Maestria {0}
{0} bedrifter klaret|{0} façanhas concluídas
Se dem under Opgaver|Veja em Missões
Første side i monsterbogen er åben|A primeira página do bestiário está aberta
Side {0} i monsterbogen er åben|A página {0} do bestiário está aberta
Side {0} i monsterbogen|Página {0} do bestiário
{0} af {1} sider er åbne. Hver side giver {2} % mere skade mod netop den slags.|{0} de {1} páginas abertas. Cada página dá {2}% mais dano contra essa espécie.
Ukendt|Desconhecido
Du har ikke mødt den endnu.|Você ainda não encontrou.
Én er faldet|Um caiu
{0}. Du gør {1} % mere skade mod dem|{0}. Você causa {1}% mais dano a eles
Alle sider er åbne.|Todas as páginas estão abertas.
Første side fortæller, hvem den var.|A primeira página conta quem era.
Anden side fortæller, hvordan den fældes lettest.|A segunda página conta o jeito mais fácil de derrotar.
Svaghed.|Fraqueza.
Hæder|Honra
Næste titel er|Seu próximo título é
, og med den følger {0}.|, e com ele: {0}.
{0} af {1}. Du har alle titler.|{0} de {1}. Você tem todos os títulos.
Din titel|Seu título
Tæt på|Quase lá
Ny titel og {0}|Novo título e {0}
Verden|Mundo
Omgivelser|Ambiente
Bytte|Saque
Folk|Pessoas
Mesterskab {0}. Du har {1} mesterpoint.|Maestria {0}. Você tem {1} pontos de maestria.
Mesterskab {0}. Næste point kommer af sig selv, når du fælder fjender.|Maestria {0}. O próximo ponto vem sozinho quando você derrota inimigos.
Niveauerne stopper ved {0}. Derefter giver erfaring mesterpoint, som aldrig hører op.|Os níveis param em {0}. Depois, a experiência dá pontos de maestria sem fim.
{0} pr. point|{0} por ponto
Giv et point|Gastar um ponto
Fordel pointene igen|Redistribuir os pontos
Værnet holdt dig oppe|Sua proteção segurou você
En, der blev lagt i jorden og rejst igen. Den ved ikke, hvem den var.|Alguém que foi enterrado e erguido de novo. Não sabe quem era.
Langsom og modig. Slå flere på én gang, så når den aldrig at løfte armen.|Lento e corajoso. Acerte vários de uma vez e ele nunca chega a erguer o braço.
Klækket i varm aske. Den spiser gløder og bider alt, der ikke er en glød.|Nascida em cinza quente. Come brasas e morde tudo o que não é brasa.
Kommer altid i flok og tåler næsten intet.|Sempre vem em bando e não aguenta quase nada.
Han meldte sig frivilligt. Det er det værste ved ham.|Ele se ofereceu. Isso é o pior dele.
Kaster på afstand og går baglæns. Rul hen til ham.|Lança de longe e anda para trás. Role até ele.
Buen er vokset fast i hånden. Pilene laver den af sine egne ribben.|O arco cresceu grudado na mão. As flechas ele faz das próprias costelas.
Står stille, når den sigter. Et sidelæns skridt er nok.|Fica parado quando mira. Um passo para o lado basta.
Det, der er tilbage af et skrig, når ingen hørte det.|O que sobra de um grito que ninguém ouviu.
Bliver usynlig og dukker op bag dig. Vent, og slå så.|Fica invisível e aparece atrás de você. Espere e então ataque.
Den vogtede de døde. Nu vogter den dem mod at blive døde igen.|Ele guardava os mortos. Agora os guarda de morrerem de novo.
Slår i en ring om sig selv. Gå ud af ringen, og gå så ind igen.|Bate em círculo ao redor de si. Saia do círculo e depois volte.
Slagge i form af en mand. Smedene lavede den for at få fri om søndagen.|Escória em forma de homem. Os ferreiros o fizeram para folgar aos domingos.
Efterlader brændende jord, når den falder. Bliv ikke stående.|Deixa o chão em chamas quando cai. Não fique ali.
En dødemaner læser navne op, og navnene rejser sig.|Um necromante lê nomes em voz alta, e os nomes se levantam.
Fæld den først, ellers bliver du aldrig færdig.|Derrote-o primeiro, ou você nunca vai terminar.
Skjoldet er en kirkedør. Man kan stadig se hængslerne.|O escudo é uma porta de igreja. Ainda dá para ver as dobradiças.
Skjoldet dækker forfra. Kom om på siden, eller slå hårdt.|O escudo cobre a frente. Vá pelo lado ou bata forte.
Den løb hjem fra krigen. Den er ikke holdt op med at løbe.|Voltou da guerra correndo. Não parou de correr.
Springer i en lige linje. Rul til siden, når den dukker sig.|Salta em linha reta. Role para o lado quando ele se abaixar.
Et barn af smeltediglen. Den vil bare være tæt på nogen.|Um filho do cadinho. Só quer ficar perto de alguém.
Eksploderer. Få den til at gøre det hos sine venner.|Explode. Faça isso acontecer no meio dos amigos dele.
Hun synger den samme linje, og alle omkring hende bliver stærkere.|Ela canta sempre o mesmo verso, e todos ao redor ficam mais fortes.
Afbryd sangen med et tungt slag eller en svimlende evne.|Interrompa a canção com um golpe pesado ou uma habilidade que atordoe.
Den stjæler ikke for at blive rig. Den stjæler, fordi det rasler.|Não rouba para ficar rico. Rouba porque tilinta.
Den løber fra dig og taber guld for hvert slag. Skær vejen af.|Ele foge de você e solta ouro a cada golpe. Corte o caminho dele.
Abbed Morvar hørte Stemmen i syv år. Så begyndte han at svare.|O abade Morvar ouviu a Voz por sete anos. Então começou a responder.
Når klokken lyser, så stil dig der, hvor ringen ikke er.|Quando o sino brilhar, fique onde o anel não está.
Kharn smedede kæden, der skulle holde Stemmen fast. Han smedede den for kort.|Kharn forjou a corrente que deveria prender a Voz. Forjou curta demais.
Efter det store slag sidder hammeren fast. Det er dit øjeblik.|Depois do grande golpe, o martelo fica preso. É a sua hora.
Den har aldrig haft en krop før. Den lånte denne af alle, der lyttede.|Ela nunca tinha tido um corpo. Pegou este emprestado de todos que a escutavam.
Den lyver om, hvor den er. Se på gulvet, ikke på den.|Ela mente sobre onde está. Olhe para o chão, não para ela.
Hver rede har en moder. Denne her har aldrig forladt sin.|Todo ninho tem uma mãe. Esta nunca deixou o dela.
Knus æggene, før de klækker.|Esmague os ovos antes que choquem.
Kong Hald tog sin hær med i graven. Ingen spurgte hæren.|O rei Hald levou seu exército para o túmulo. Ninguém perguntou ao exército.
Når han kalder på hæren, står han selv stille.|Quando chama o exército, ele mesmo fica parado.
Den gør alt det, du gør. Den mener det bare.|Ela faz tudo o que você faz. Só que ela faz a sério.
Den bruger dine egne evner. Du ved, hvornår de er brugt op.|Ela usa suas próprias habilidades. Você sabe quando elas acabaram.
Et klokketårn, der rejste sig, da klokken faldt.|Uma torre de sino que se levantou quando o sino caiu.
Slå hånden, når den ligger på broen. Falder begge, falder hovedet.|Bata na mão quando ela estiver na ponte. Quando as duas caem, a cabeça cai.
Skoven døde. Roden fik ikke besked.|A floresta morreu. Ninguém avisou a raiz.
Knus æggene, og bliv ikke stående på det bløde.|Esmague os ovos e não se demore no chão mole.
Alt det, smedjen smed væk i hundrede år, smeltet sammen og fornærmet.|Tudo o que a forja jogou fora em cem anos, derretido junto e ofendido.
Han køler af, når han har spyttet. Slå brystet der.|Ele esfria depois de cuspir. Bata no peito nessa hora.
Mange af dem|Muitos deles
Fæld {0} fjender|Derrote {0} inimigos
Navnløse nu|Agora sem nome
Fæld {0} anførere|Derrote {0} líderes
Høje fald|Grandes quedas
Fæld {0} bosser|Derrote {0} chefes
Tårnfald|A torre cai
Fæld {0} forskellige kæmper|Derrote {0} gigantes diferentes
Fæld en kæmpe|Derrote um gigante
Uden at trække vejret|Sem tomar fôlego
Nå en kæde på {0} slag|Chegue a uma sequência de {0} golpes
Alle på én gang|Todos de uma vez
Fæld {0} fjender på tre sekunder|Derrote {0} inimigos em três segundos
Det så jeg komme|Eu vi isso chegando
Lav {0} perfekte parader|Faça {0} aparadas perfeitas
Ikke en skramme|Nem um arranhão
Fæld {0} bosser uden at blive ramt|Derrote {0} chefes sem levar nenhum golpe
Fæld en boss uden at blive ramt|Derrote um chefe sem levar nenhum golpe
På et hængende hår|Por um fio
Fæld {0} bosser med under en tiendedel af dit liv tilbage|Derrote {0} chefes com menos de um décimo da sua vida
Fæld en boss med under en tiendedel af dit liv tilbage|Derrote um chefe com menos de um décimo da sua vida
Nogen har muret en dør til|Alguém murou uma porta
Find {0} skjulte rum|Encontre {0} salas ocultas
Svaret er nej|A resposta é não
Løs {0} gåder|Resolva {0} enigmas
Kryds på kortet|Um X no mapa
Grav {0} skatte op|Desenterre {0} tesouros
Sjældne bekendtskaber|Conhecidos raros
Fæld {0} forskellige sjældne væsner|Derrote {0} criaturas raras diferentes
Trin for trin|De patamar em patamar
Nå trin {0} i revnerne|Chegue ao patamar {0} nas fendas
Ingen bund|Sem fundo
Nå etage {0} i det endeløse dyb|Chegue ao andar {0} do Abismo sem Fim
Pas på, den er tung|Cuidado, é pesado
Spræng {0} tønder|Exploda {0} barris
Storbrag|Grande estouro
Ram mindst tre fjender med samme brag {0} gange|Atinja pelo menos três inimigos com uma explosão {0} vezes
Den korte vej ned|O atalho para baixo
Skub {0} fjender ud over kanten|Jogue {0} inimigos pela borda
Det holder nok|Acho que aguenta
Lad en bro falde under dine fjender {0} gange|Faça uma ponte cair sob seus inimigos {0} vezes
Lad en bro falde under dine fjender|Faça uma ponte cair sob seus inimigos
Løst murværk|Alvenaria solta
Vælt {0} søjler og mure|Derrube {0} pilares e muros
Husundersøgelse|Revista geral
Smadr {0} krukker, kasser og tønder|Quebre {0} jarros, caixas e barris
Den orange stråle|O raio laranja
Saml {0} legendariske ting op|Pegue {0} itens lendários
Saml en legendarisk ting op|Pegue um item lendário
Det passer sammen|Tudo combinando
Bær fire dele af samme sæt|Use quatro peças do mesmo conjunto
Rigtigt stavet|Escrito certo
Lav {0} runeord|Crie {0} palavras rúnicas
Lav et runeord|Crie uma palavra rúnica
Slidte ambolte|Bigornas gastas
Forstærk udstyr {0} gange|Reforce equipamento {0} vezes
Det rasler|Está tilintando
Saml {0} guld op|Pegue {0} de ouro
Et stykke af en kæmpe|Um pedaço de gigante
Knus {0} dele af kæmper|Quebre {0} partes de gigantes
Ingen efterlades|Ninguém fica para trás
Red {0} folk til lejren|Resgate {0} pessoas para o acampamento
Ikke alene længere|Solidão nunca mais
Find {0} følgesvende|Encontre {0} companheiros
Find en følgesvend|Encontre um companheiro
Småting er også ting|Coisa pequena também conta
Klar {0} sideopgaver|Complete {0} missões secundárias
Tavshed|Silêncio
Hør Stemmen holde op|Ouça a Voz se calar
Hver sin dag|Um dia de cada vez
Klar dagens prøve {0} gange|Vença a provação do dia {0} vezes
Klar dagens prøve|Vença a provação do dia
Flere liv|Mais de uma vida
Hav {0} helte på niveau 10|Leve {0} heróis ao nível 10
Den, der læser|Quem lê, sabe
Åbn {0} sider i monsterbogen|Abra {0} páginas do bestiário
Efter toppen|Além do topo
Nå mesterskab {0}|Chegue à maestria {0}
Askefødt|Cria das cinzas
Lygtebærer|Porta-lanterna
Broløber|Cruza-pontes
Klokkehører|Ouvinte do sino
Navnekender|Memória de nomes
Kæmpefælder|Mata-gigantes
Dybets gæst|Hóspede do Abismo
Den, der bliver|Quem fica
to evnepoint|dois pontos de habilidade
{0} egenskabspoint|{0} pontos de atributo
en legendarisk ting|um item lendário
to legendariske ting|dois itens lendários
Værn|Proteção
Færd|Jornada
Held|Sorte
+3 % skade|+3% de dano
+2 % liv|+2% de vida
+0,5 % fart og hurtigere evner|+0,5% de velocidade e habilidades mais rápidas
+4 % flere fund og 5 % mere guld|+4% de achados e 5% mais ouro
+6 % kritisk chance|+6% de chance de crítico
35 % mere skade mod fjender, der ikke er såret endnu|35% mais dano em inimigos ainda ilesos
Den ultimative evne lades 30 % hurtigere|A habilidade suprema carrega 30% mais rápido
+3 rustning pr. niveau|+3 de armadura por nível
Eliksirer heler 15 % mere og giver rustning i fire sekunder|Poções curam 15% mais e dão armadura por quatro segundos
Et dræbende slag efterlader dig med 30 % liv. Højst hvert andet minut|Um golpe mortal deixa você com 30% de vida. No máximo a cada dois minutos
+3 mana i sekundet|+3 de mana por segundo
25 % mere skade i to sekunder efter et rul|25% mais dano por dois segundos depois de rolar
Rullet er klar 25 % hurtigere|O rolamento volta 25% mais rápido
Plads til to eliksirer mere|Espaço para mais duas poções
Anførere og bosser taber en ting mere|Líderes e chefes deixam cair mais um item
Dobbelt så stor chance for legendariske ting|O dobro da chance de itens lendários
Kamp|Combate
Himlen hjalp til|O céu deu uma mãozinha
Lad himlen ramme {0} fjender|Deixe o céu atingir {0} inimigos
Natarbejde|Trabalho noturno
Fæld {0} fjender ude i natten|Derrote {0} inimigos lá fora, à noite
Morgen|Manhã
Dag|Dia
Skumring|Anoitecer
Det bliver lyst|Está amanhecendo
Nattens væsner går hjem|As criaturas da noite vão para casa
Natten falder på|A noite está caindo
Fjenderne slår hårdere, men giver mere erfaring og bedre fund|Os inimigos batem mais forte, mas dão mais experiência e achados melhores
Regn|Chuva
Ild slukker dobbelt så hurtigt|O fogo se apaga duas vezes mais rápido
Tordenvejr|Tempestade
Lynet slår ned, hvor ringen lyser. Lok fjenderne derhen|O raio cai onde o círculo brilha. Atraia os inimigos para lá
Tåge|Névoa
Fjenderne ser dig først, når du er tæt på|Os inimigos só veem você de perto
Sne|Neve
Fjenderne går langsommere|Os inimigos andam mais devagar
Askeregn|Chuva de cinzas
Ild brænder længere|O fogo queima por mais tempo
Glødestorm|Tempestade de brasas
Gløder falder, hvor ringen lyser. Lok fjenderne derhen|Caem brasas onde o círculo brilha. Atraia os inimigos para lá
Lysende sporer|Esporos luminosos
Du får mana hurtigere tilbage|Você recupera mana mais rápido
Hvil til det bliver lyst|Descansar até amanhecer
Hvil til det bliver nat|Descansar até anoitecer
Bålet er gået ud|O fogo se apagou
Bålet er tændt igen|O fogo está aceso de novo
Lysstyrke|Brilho
Udseende|Aparência
{0} af {1} fundet. Alle dine helte deler dem.|{0} de {1} encontradas. Todos os seus heróis compartilham.
Som udstyret|Igual ao equipamento
Hoved|Cabeça
Dragt|Traje
Kappe|Capa
Farve|Cor
Magi|Magia
Fodspor|Pegadas
hoved: {0}|cabeça: {0}
dragt: {0}|traje: {0}
kappe: {0}|capa: {0}
farve: {0}|cor: {0}
magi: {0}|magia: {0}
fodspor: {0}|pegadas: {0}
Farver ligger i kister, i skjulte rum og hos anførere|As cores estão em baús, em salas ocultas e com os líderes
Farver ligger i kister, i skjulte rum og hos anførere.|As cores estão em baús, em salas ocultas e com os líderes.
Uden hjelm|Sem elmo
De dødes hjelm|Elmo dos mortos
Skyttens hue|Capuz do arqueiro
Løberens horn|Chifres do corredor
Kultens maske|Máscara do culto
Dødemanerens horn|Chifres do necromante
Kongehjelmen|Elmo do rei
Glødehatten|Chapéu de brasa
Den hornede hætte|Capuz com chifres
Stemmens krone|Coroa da Voz
Åbn første side om de sjæleløse|Abra a primeira página sobre os desalmados
Åbn første side om gravskytterne|Abra a primeira página sobre os arqueiros das tumbas
Åbn første side om gravløberne|Abra a primeira página sobre os corredores das tumbas
Åbn første side om kultisterne|Abra a primeira página sobre os cultistas
Åbn første side om dødemanerne|Abra a primeira página sobre os necromantes
Åbn anden side om gravvogterne|Abra a segunda página sobre os guardiões das tumbas
Fæld Kong Hald|Derrote o rei Hald
Fæld Skyggen af dig|Derrote a sua sombra
Fæld Stemmen i dybet|Derrote a Voz do Abismo
Fæld Klokkekolossen|Derrote o Colosso do Sino
Fæld Den gamle rod|Derrote a Velha Raiz
Fæld Slaggekongen|Derrote o Rei de Escória
Fæld Æggemoderen|Derrote a Mãe dos Ovos
Rejsetøj|Roupa de viagem
Fuld dragt|Traje completo
Knogledragten|Traje de ossos
Gravridderens panser|Couraça do Cavaleiro da Tumba
Skyggevæverens læder|Couro do Tecelão das Sombras
Askeheksens klæder|Vestes da Bruxa das Cinzas
Få titlen Lygtebærer|Ganhe o título Porta-lanterna
Uden kappe|Sem capa
Den lange kappe|A capa longa
Lasekappen|A capa esfarrapada
Riddernes skørt|Tabardo dos cavaleiros
Heksens sløjfer|Laços da bruxa
Morvars kappe|Capa de Morvar
Find tre følgesvende|Encontre três companheiros
Red to folk til lejren|Resgate duas pessoas para o acampamento
Find fem skjulte rum|Encontre cinco salas ocultas
Løs fire gåder|Resolva quatro enigmas
Midnat|Meia-noite
Mos|Musgo
Ben|Osso
Kongeguld|Ouro do rei
Ravn|Corvo
Rust|Ferrugem
Dybt vand|Água profunda
Munkeviolet|Violeta de monge
Nyfalden sne|Neve fresca
Gløder|Brasas
Fæld 25 fjender i snevejr|Derrote 25 inimigos sob a neve
Fæld 25 fjender i en glødestorm|Derrote 25 inimigos em uma tempestade de brasas
Gift|Veneno
Helligt lys|Luz sagrada
Sjæle|Almas
Stjernelys|Luz das estrelas
Spræng 25 tønder|Exploda 25 barris
Nå trin 3 i revnerne|Chegue ao patamar 3 nas fendas
Lav 20 perfekte parader|Faça 20 aparadas perfeitas
Fæld fem bosser|Derrote cinco chefes
Fæld fem sjældne væsner|Derrote cinco criaturas raras
Fæld 100 fjender ude i natten|Derrote 100 inimigos lá fora, à noite
Nå mesterskab 5|Chegue à maestria 5
Aske|Cinza
Frost|Gelo
Sporer|Esporos
Guldstøv|Pó de ouro
Skygger|Sombras
Fæld 100 fjender på Slaggemarken|Derrote 100 inimigos nos Campos de Escória
Fæld 60 fjender i snevejr|Derrote 60 inimigos sob a neve
Fæld 100 fjender i Den døde skov|Derrote 100 inimigos na Floresta Morta
Saml 10.000 guld op|Pegue 10.000 de ouro
Nå niveau 20|Chegue ao nível 20
Sjælebinder|Vinculador de Almas
Høster med en lang le og rejser de fjender, der falder, til sin egen hær. Jo flere der dør, jo stærkere bliver du.|Ceifa com uma longa foice e ergue os inimigos caídos como seu próprio exército. Quanto mais morrem, mais forte você fica.
Knogler|Ossos
De døde|Os mortos
Knoglespyd|Lança de osso
Et spyd af ben, der går gennem alle på en lang linje.|Uma lança de osso que atravessa todos em uma longa linha.
Splintrende spyd|Lança estilhaçada
Hver fjende, spyddet rammer, sender tre splinter videre.|Cada inimigo atingido pela lança espalha três estilhaços.
Tre spyd|Três lanças
Tre spyd på én gang i en smal vifte.|Três lanças de uma vez em um leque estreito.
Knoglefængsel|Prisão de ossos
Ribben skyder op af jorden, holder fjenderne fast og klemmer dem.|Costelas brotam do chão, prendem os inimigos e os esmagam.
Tornekrans|Coroa de espinhos
Knoglerne kredser om dig i syv sekunder og flår alt, de rører.|Os ossos giram à sua volta por sete segundos e rasgam tudo o que tocam.
Sammenbrud|Desabamento
Fængslet falder sammen til sidst og knuser alle, der er inde i det.|No fim, a prisão desaba e esmaga todos que estão dentro.
Slebet ben|Osso afiado
Marvknuser|Quebra-medula
+3 % kritisk chance og +8 % kritisk skade pr. rang.|+3% de chance de crítico e +8% de dano crítico por grau.
Blodhøst|Colheita de sangue
Et langt sving med leen, der heler dig for hver fjende, du rammer.|Um longo golpe de foice que cura você por cada inimigo atingido.
Rund høst|Colheita completa
Leen svinger hele vejen rundt og når længere ud.|A foice dá uma volta completa e alcança mais longe.
Kastet le|Foice arremessada
Leen flyver ud, skærer alle på vejen og kommer tilbage til din hånd.|A foice voa, corta todos no caminho e volta à sua mão.
Forbandelse|Maldição
Et mærke på alle i området. De tager 30 % mere skade af alt i otte sekunder.|Uma marca em todos na área. Eles sofrem 30% mais dano de tudo por oito segundos.
Livets tyv|Ladrão de vida
Når du rammer en forbandet fjende, heler du dig.|Atingir um inimigo amaldiçoado cura você.
Smitte|Contágio
Dør en forbandet fjende, springer forbandelsen videre til alle omkring den.|Quando um inimigo amaldiçoado morre, a maldição salta para todos ao redor.
Gravens hænder|Mãos do túmulo
Hænder griber op af jorden, holder fjenderne og river i dem.|Mãos saem da terra, prendem os inimigos e os rasgam.
Massegrav|Vala comum
Graven er meget større og trækker alle ind mod midten.|A cova é muito maior e puxa todos para o centro.
Vandrende grav|Túmulo errante
Hænderne følger dig i otte sekunder.|As mãos seguem você por oito segundos.
Tykt blod|Sangue espesso
+6 % liv og 0,5 % livsdræn pr. rang.|+6% de vida e 0,5% de roubo de vida por grau.
Rejs de faldne|Erguer os caídos
Knoglegolem|Golem de ossos
Ligene samles til én kæmpe, der slår i jorden og tager slagene for dig.|Os cadáveres se juntam em um gigante que bate no chão e leva os golpes por você.
Blodofre|Oferendas de sangue
Dine faldne eksploderer, når de falder igen eller tiden går ud.|Seus caídos explodem quando caem de novo ou quando o tempo acaba.
Ligsprængning|Explosão de cadáver
Et lig eksploderer. Er der ingen, springer det mindre brag i fjenden selv.|Um cadáver explode. Se não houver nenhum, uma explosão menor estoura no próprio inimigo.
Kædesprængning|Explosão em cadeia
Dør nogen af braget, eksploderer de også.|Quem morre na explosão também explode.
Ligdunst|Gás de cadáver
Hvert brag efterlader en grøn sky, der æder af fjenderne i fire sekunder.|Cada explosão deixa uma nuvem verde que corrói os inimigos por quatro segundos.
De dødes herre|Senhor dos mortos
+14 % skade fra dem, der kæmper for dig, pr. rang.|+14% de dano de quem luta por você, por grau.
Sjælehøst|Colheita de almas
Hvert drab giver 3 liv og 3 mana, og du får 0,6 mana i sekundet, pr. rang.|Cada inimigo derrotado dá 3 de vida e 3 de mana, e você ganha 0,6 de mana por segundo, por grau.
Falkejæger|Falcoeira
Skyder hurtigt på lang afstand, lægger fælder og har en falk, der selv finder sit bytte.|Atira rápido de longe, põe armadilhas e tem um falcão que acha a presa sozinho.
Bue|Arco
Fælder|Armadilhas
Falk|Falcão
Fem pile i en vifte.|Cinco flechas em leque.
Søgende pile|Flechas perseguidoras
Pilene drejer selv efter fjenderne.|As flechas viram sozinhas na direção dos inimigos.
Splintpile|Flechas estilhaçantes
Hver pil springer i stumper, der rammer alle tæt på.|Cada flecha se parte em estilhaços que atingem todos por perto.
Gennemborer|Flecha perfurante
En tung pil, der går gennem alt på sin vej.|Uma flecha pesada que atravessa tudo no caminho.
Lynpil|Flecha de raio
Hver fjende, pilen rammer, sender et lyn videre til to andre.|Cada inimigo atingido pela flecha lança um raio em outros dois.
Eksplosiv pil|Flecha explosiva
Pilen eksploderer i den første, den rammer.|A flecha explode no primeiro que atinge.
Himmel af pile|Céu de flechas
Pile falder tæt over et stort område.|Flechas caem densas sobre uma grande área.
Skyen følger med|Nuvem seguidora
Pilene falder omkring dig i fire sekunder, hvor du end går.|As flechas caem à sua volta por quatro segundos, aonde quer que você vá.
Brændende himmel|Céu em chamas
Pilene brænder, og ilden bliver liggende.|As flechas queimam, e o fogo fica no chão.
Stram streng|Corda tensa
Rolig hånd|Mão firme
+3 % kritisk chance og +3 % angrebsfart pr. rang.|+3% de chance de crítico e +3% de velocidade de ataque por grau.
Klingefælde|Armadilha de lâminas
En fælde, der klapper sammen om den første, der træder i den. Du kan have tre.|Uma armadilha que se fecha no primeiro que pisar nela. Você pode ter três.
Frostfælde|Armadilha de gelo
Fælden fryser alle omkring den i to sekunder.|A armadilha congela todos ao redor por dois segundos.
Kasteminer|Minas arremessadas
Tre små miner, der også springer af sig selv efter et øjeblik.|Três minas pequenas que também explodem sozinhas depois de um instante.
Baglæns spring|Salto para trás
Spring væk fra fjenden, og send tre pile af sted i luften.|Salte para longe do inimigo e dispare três flechas no ar.
Efterladt fælde|Armadilha de despedida
Der ligger en klingefælde, hvor du stod.|Uma armadilha de lâminas fica onde você estava.
Dobbeltspring|Salto duplo
Du kan springe to gange i træk, og du skyder hurtigere bagefter.|Você pode saltar duas vezes seguidas e atira mais rápido depois.
Let til bens|Pés leves
Jægerens snilde|Astúcia de caçadora
4 % kortere ventetid og 0,5 mana i sekundet pr. rang.|4% menos recarga e 0,5 de mana por segundo, por grau.
Overlever|Sobrevivência
Falkens angreb|Ataque do falcão
Falken styrtdykker. Den ramte bliver mærket og tager 20 % mere skade i seks sekunder.|O falcão mergulha. O alvo fica marcado e sofre 20% mais dano por seis segundos.
Falkens runde|Ronda do falcão
Falken flyver tæt om dig i seks sekunder og rammer alt, der kommer nær.|O falcão voa bem perto de você por seis segundos e atinge tudo o que se aproxima.
To falke|Dois falcões
En falk mere jager med dig i 15 sekunder, og de styrter begge.|Um segundo falcão caça com você por 15 segundos, e os dois mergulham.
Jagtens time|A hora da caça
Hurtigere, skarpere og lettere til bens i ti sekunder.|Mais velocidade, mais corte e pés mais leves por dez segundos.
Skyggejagt|Caçada das sombras
Røg skjuler dig. Fjenderne mister dig af syne i to sekunder, og du slår 25 % hårdere.|A fumaça esconde você. Os inimigos perdem você de vista por dois segundos, e você bate 25% mais forte.
Åndeflokken|Bando de espíritos
Tre åndefalke jager med dig, så længe jagten varer.|Três falcões espectrais caçam com você enquanto a caçada durar.
Skarpe kløer|Garras afiadas
+16 % skade fra din falk pr. rang.|+16% de dano do seu falcão por grau.
Ørneblik|Olho de águia
Høstle|Foice de colheita
Sjælele|Foice das almas
Dybets le|Foice do Abismo
Jagtbue|Arco de caça
Langbue|Arco longo
Dybets bue|Arco do Abismo
Dræber dit knoglespyd, eksploderer den døde.|Quando sua lança de osso mata, o morto explode.
Ligsprængning tager tre lig på én gang.|Explosão de cadáver usa três cadáveres de uma vez.
Mens knoglerne er ude, tager du 35 % mindre skade.|Enquanto os ossos estão à solta, você sofre 35% menos dano.
Hver fjende, Blodhøst rammer, giver dig 5 % mere skade i seks sekunder.|Cada inimigo atingido por Colheita de sangue dá a você 5% mais dano por seis segundos.
Forbandede fjender, der dør, rejser sig og kæmper for dig i ti sekunder.|Inimigos amaldiçoados que morrem se erguem e lutam por você por dez segundos.
Du kan have to faldne mere, og de slår 25 % hårdere.|Você pode ter mais dois caídos, e eles batem 25% mais forte.
Hver pil i viften springer videre til én fjende mere.|Cada flecha do leque salta para mais um inimigo.
Gennemborer slår 25 % hårdere for hver fjende, den går igennem.|Flecha perfurante bate 25% mais forte a cada inimigo que atravessa.
Mens pilene falder, angriber du 40 % hurtigere.|Enquanto as flechas caem, você ataca 40% mais rápido.
Du lægger tre klingefælder på én gang.|Você põe três armadilhas de lâminas de uma vez.
Når du springer baglæns, skyder du en pil mod alle nær dig.|Ao saltar para trás, você dispara uma flecha em todos que estão perto.
Falken slår ned på tre fjender i træk.|O falcão ataca três inimigos seguidos.
Hvert ottende drab rejser den faldne af sig selv.|Um a cada oito inimigos derrotados se ergue sozinho por você.
Hvert tredje skud med buen sender falken af sted.|A cada três tiros com o arco, o falcão ataca.
Ti nøgne fingre|Dez dedos nus
Kirkegårdens ring|Anel do cemitério
Ribbenskåben|O manto de costelas
Hjerteblod|Sangue do coração
Den forbandedes maske|Máscara dos amaldiçoados
Hærførerens le|Foice do senhor da guerra
Fire fjedre|Quatro molas
Pilens øje|Olho da flecha
Stjernekappen|A capa de estrelas
Krybskyttens nøgle|Chave do caçador furtivo
Den, der aldrig lander|Aquele que nunca pousa
Falkonerens hætte|Capuz da falcoeira
Klokkerens høst|A colheita do sineiro
Klokkestrengen|A corda do sino
Smeltedigelens le|Foice do cadinho
Glødestreng|Corda de brasa
Den sidste høst|A última colheita
Himlens ryg|A espinha do céu
Knoglepanser|Armadura de ossos
Ben vokser op omkring dig og tager slaget. Så springer panseret, og splinterne flyver ud i fjenderne.|Ossos crescem à sua volta e seguram o golpe. Depois a armadura estoura e os estilhaços voam nos inimigos.
Sidespring|Passo lateral
Vig uden om slaget i sidste øjeblik. Falken slår straks ned på den, der prøvede. Skud flyver tilbage.|Desvie do golpe no último instante. O falcão ataca na hora quem tentou. Os disparos voltam.
De dødes march|Marcha dos mortos
Ni faldne rejser sig på én gang og kaster sig over fjenderne. Efter syv sekunder eksploderer de.|Nove caídos se erguem de uma vez e se jogam nos inimigos. Depois de sete segundos, explodem.
Tusind pile|Mil flechas
Pile flyver til alle sider i tre sekunder og finder selv fjenderne, mens du løber frit.|Por três segundos, flechas voam para todos os lados e acham os inimigos sozinhas, enquanto você corre livre.
Blodrus|Frenesi de sangue
Stjernehimmel|Céu estrelado
De sidste to, der faldt, rejser sig og kæmper for dig i 22 sekunder. Er der ingen lig, kommer der skeletter op af jorden.|Os dois últimos a cair se erguem e lutam por você por 22 segundos. Se não houver cadáveres, esqueletos saem da terra.
% skade fra hjælpere|% de dano dos aliados
skade fra hjælpere|dano dos aliados
Dine forvandlinger varer fire sekunder længere.|Suas transformações duram quatro segundos a mais.
Når en forvandling slutter, er en tredjedel af den ultimative evne allerede fyldt.|Quando uma transformação termina, um terço da habilidade suprema já está carregado.
Når du ruller som en skikkelse, slår du jorden i stykker dér, hvor du ruller fra.|Ao rolar em outra forma, você despedaça o chão de onde saiu.
Hamskifterens tand|Dente do metamorfo
Tom ham|Pele vazia
Såler uden skygge|Solas sem sombra
Klagegenfærdet|O Espectro Lamentoso
Svæver hurtigt og er svær at ramme. Hvert drab giver liv.|Flutua rápido e é difícil de atingir. Cada inimigo derrotado dá vida.
Gennem alt|Através de tudo
Far lige igennem fjenderne og skær dem alle.|Passe direto pelos inimigos e corte todos.
Klagesang|Lamento
Et skrig, der lammer alle omkring dig.|Um grito que paralisa todos à sua volta.
Høst|Colheita
Træk fjenderne ind, og mej dem ned med ét sving. Hver, du rammer, giver liv.|Puxe os inimigos e ceife todos com um só golpe. Cada um atingido dá vida.
Smeltekolossen|O Colosso Derretido
Tåler næsten dobbelt så meget og slår, så jorden ryster.|Aguenta quase o dobro e bate até o chão tremer.
Glødende klippe|Rocha em brasa
Kast en klippe, der sprænger der, hvor den rammer.|Arremesse uma rocha que explode onde cai.
Jordskælv|Terremoto
Tre bølger gennem jorden, hver større end den forrige.|Três ondas pelo chão, cada uma maior que a anterior.
Hærdet skal|Casca endurecida
Næsten intet kan skade dig i et par sekunder. Så sprænger skallen.|Quase nada fere você por alguns segundos. Depois a casca estoura.
Alt, du rammer, bliver forgiftet, og giften springer videre, når nogen dør.|Tudo o que você atinge fica envenenado, e o veneno se espalha quando alguém morre.
Giftspyt|Cusparada venenosa
Fem klatter gift i en vifte.|Cinco gotas de veneno em leque.
Et spind klæber fjenderne fast til gulvet.|Uma teia gruda os inimigos no chão.
Udklækning|Eclosão
Fem unger kravler frem og jager for dig. De sprænger til sidst.|Cinco filhotes rastejam para fora e caçam por você. No fim, explodem.
Kharns egen krop. Alt, du rammer, brænder.|O próprio corpo de Kharn. Tudo o que você atinge queima.
Buldr frem gennem alt, og efterlad brændende jord.|Atropele tudo e deixe o chão em chamas.
Økseorkan|Tempestade de machado
Sving øksen rundt, mens du går, hvorhen du vil.|Gire o machado enquanto anda para onde quiser.
Ildregn|Chuva de fogo
Smedjens gløder falder ned over fjenderne.|As brasas da forja caem sobre os inimigos.
Klokkeabbeden|O Abade do Sino
Kæmper på afstand. Hvert tredje slag er et klokkeslag.|Luta de longe. A cada três golpes, um é uma badalada.
Klokkeslag|Badalada
Lyden kaster alle væk og lammer dem.|O som arremessa todos para longe e os paralisa.
Rejs brødrene|Erguer os irmãos
Fire brødre kæmper ved din side.|Quatro irmãos lutam ao seu lado.
Dommens lys|Luz do julgamento
Seks søjler af lys slår ned i de nærmeste.|Seis colunas de luz atingem os mais próximos.
Den, der kaldte. Leen skærer på lang afstand, og alt adlyder.|Aquela que chamava. A foice corta de longe, e tudo obedece.
Kuglespiral|Espiral de orbes
En spiral af mørke kugler ud til alle sider.|Uma espiral de orbes escuros para todos os lados.
Stilhed|Quietude
Alt omkring dig går i stå.|Tudo para à sua volta.
Spejle|Espelhos
Tre genskær med le høster sammen med dig.|Três reflexos com foices ceifam com você.
Du tager deres kroppe på. Jeg gjorde det samme, dengang jeg havde en.|Você veste os corpos deles. Eu fazia o mesmo, quando tinha um.
Pas på. En dag passer den for godt.|Cuidado. Um dia vai servir bem demais.
Sådan begyndte jeg også.|Foi assim que eu comecei também.
Skikkelsen tog slaget for dig|Sua forma levou o golpe por você
har nået trin|chegou ao grau
Ny skikkelse|Nova forma
Du ligner dem mere, for hver af dem du fælder. Vælg en skikkelse under dine evner, hvis du tør.|A cada um que derrota, você se parece mais com eles. Escolha uma forma nas suas habilidades, se tiver coragem.
klagegenfærd|espectros lamentosos
smeltegolemer|golems derretidos
for at få den|para consegui-la
Varer|Dura
sekunder og længere, når du dræber. Tryk igen for at slutte med et brag.|segundos, e mais se você matar. Toque de novo para terminar com uma explosão.
Næste trin om|Próximo grau em
drab.|inimigos derrotados.
Skikkelser tager den ultimative knaps plads, når du vælger dem.|As formas tomam o lugar da habilidade suprema quando você as escolhe.
Varer {0} sekunder og længere, når du dræber.|Dura {0} segundos, e mais se você matar.
Tryk igen for at slutte med et brag.|Toque de novo para terminar com uma explosão.
Næste trin om {0} drab.|Próximo grau em {0} inimigos derrotados.
Fæld {0} klagegenfærd for at få den: {1} af {2}|Derrote {0} espectros lamentosos para consegui-la: {1} de {2}
Fæld {0} smeltegolemer for at få den: {1} af {2}|Derrote {0} golems derretidos para consegui-la: {1} de {2}
Fæld {0} for at få den|Derrote {0} para consegui-la
har nået trin {0}|chegou ao grau {0}
trin {0} af {1}|grau {0} de {1}
Vejen er skyllet væk|A água levou o caminho
Vandet trækker sig først, når Stemmen i dybet er tavs|A água só recua quando a Voz do Abismo se calar
Vejen ligger under vand|O caminho está debaixo d'água
Den dukker op, når Dronning Ysra er faldet|Ele aparece quando a rainha Ysra cair
Den druknede kyst|A Costa Afogada
Vandet står højere, end det må.|A água está mais alta do que devia.
Morgenrøden|A Aurora
Et skib, der sejler videre uden hav.|Um navio que segue navegando sem mar.
Lastrummet|O Porão
Agterdækket|O Convés de Popa
Den sunkne by|A Cidade Submersa
Tårnene stikker op af vandet igen.|As torres saem da água de novo.
Havneporten|O Portão do Porto
De druknede gader|As Ruas Afogadas
Klokkegården|O Pátio do Sino
Dronningens sal|O Salão da Rainha
Hvidvidden|A Vastidão Branca
Solen er ikke stået op i dag.|O sol não nasceu hoje.
Ulvenes hi|A Toca dos Lobos
Sporene går kun ind.|As pegadas só entram.
Den blå gang|A Passagem Azul
Hiet|A Toca
Stjernetårnet|A Torre das Estrelas
Ingen har bygget det.|Ninguém a construiu.
Foden af tårnet|O Pé da Torre
Linsegangen|A Galeria das Lentes
Uret i skyerne|O Relógio nas Nuvens
Det lyttende rum|A Sala que Escuta
Smuglernes sidste gemme|O Último Esconderijo dos Contrabandistas
Den tørre lomme|O Bolsão Seco
Under kølen|Sob a Quilha
Den sovende sprække|A Greta Adormecida
Jægerens sidste lejr|O Último Acampamento do Caçador
Under isen|Sob o Gelo
Nordlys|Aurora boreal
Druknet|Afogado
Klippekrabbe|Caranguejo de pedra
Sirene|Sereia
Ankerbærer|Portador da âncora
Rimulv|Lobo de gelo
Isgolem|Golem de gelo
Stjernepræst|Sacerdote das estrelas
Kaptajn Rorik|O capitão Rorik
Fenrisungen|O Filhote de Fenris
Dronning Ysra|A rainha Ysra
Lytteren|Aquele que Escuta
Lokket|Atraído
På ryggen!|De costas!
Alle mand på dæk. Også dem uden ben.|Todos ao convés. Até os que não têm pernas.
Passagerer betaler forud. Har du ikke mønt, tager jeg vejret fra dig.|Passageiros pagam adiantado. Não tem moeda? Então eu fico com o seu fôlego.
Han sang for mig, før jeres første sten blev lagt.|Ele cantava para mim antes de a primeira pedra de vocês ser posta.
Hør, hvor stille her er. Hør det!|Ouça como aqui é silencioso. Ouça!
Du lugter af aske og klokkemetal. Hvad gjorde du ved ham?|Você cheira a cinza e metal de sino. O que fez com ele?
"Hvem af os er dig?"|"Qual de nós é você?"
"Bliv stille. Bliv her. Bliv min."|"Silêncio. Fique aqui. Faça parte de mim."
"Der er du. Jeg har holdt en plads."|"Aí está você. Guardei um lugar."
Tavs:|Silenciado:
Salt i brønden|Sal no poço
Smag på vandet sammen med Edda|Prove a água com Edda
Hør på brønden. Den plejer at tie. I nat har den skvulpet.|Escute o poço. Ele costuma ficar calado. Esta noite ele marulhou.
Smag på vandet. Salt. Vi bor fem dage fra havet.|Prove a água. Sal. Moramos a cinco dias do mar.
Stemmen talte ikke kun til os. Langt ude under vandet var der én, der sang tilbage. Nu hører hun ham ikke mere, og så kommer hun selv op for at finde ham. Vejen går gennem Slaggemarken og ned til kysten.|A Voz não falava só com a gente. Bem longe, debaixo d'água, alguém cantava de volta. Agora ela não a ouve mais e está subindo para procurar pessoalmente. O caminho passa pelos Campos de Escória e desce até a costa.
Tre slukkede fyr|Três faróis apagados
Tænd de tre fyr på kysten|Acenda os três faróis da costa
Slukket fyr|Farol apagado
Hvem tænder lys på min kyst? Er det dig, der har gjort ham tavs?|Quem acende luzes na minha costa? Foi você que o calou?
Han sang for mig hver nat i tusind år. Hvad sagde du til ham?|Ele cantou para mim todas as noites por mil anos. O que você disse a ele?
Jeg kan se fyrene helt herfra. Folk er begyndt at gå væk fra vandet i stedet for ned i det.|Dá para ver os faróis daqui. As pessoas começaram a se afastar da água em vez de entrar nela.
Der ligger en by derude. Den har ligget på bunden, siden længe før min oldemor blev født. Nu stikker tårnene op.|Tem uma cidade lá fora. Está no fundo desde muito antes de minha bisavó nascer. Agora as torres aparecem.
Havnefogeden|O Guardião do Porto
Fæld Havnefogeden ved byens port|Derrote o Guardião do Porto no portão da cidade
Min havnefoged. Han holdt porten lukket i tre hundrede år, og det var for jeres skyld.|Meu guardião. Ele manteve o portão fechado por trezentos anos, e foi pelo bem de vocês.
Kom så ned. Jeg vil se den, der har bragt tavsheden.|Então desça. Quero ver quem trouxe o silêncio.
De tre sluser|As três comportas
Luk de tre sluser i de druknede gader|Feche as três comportas nas Ruas Afogadas
Slusehåndtag|Alavanca da comporta
Vandet gør ikke ondt på dem. Det holder dem sammen.|A água não os machuca. Ela os mantém inteiros.
Vi ringede også med klokker engang. Så holdt vi op. Så kom havet. Tænk over det.|Nós também tocávamos sinos. Depois paramos. Depois veio o mar. Pense nisso.
Brønden er faldet en alen. Børnene danser omkring den.|O poço baixou dois palmos. As crianças estão dançando em volta.
Men hørte du, hvad hun sagde? De holdt op med at ringe, og så kom havet. Det var ikke hende, der sendte det.|Mas você ouviu o que ela disse? Pararam de tocar, e então o mar veio. Não foi ela que o mandou.
Den druknede klokke|O sino afogado
Ring med den druknede klokke, og hold stand|Toque o sino afogado e resista
Den klang. Jeg havde glemt den klang.|Esse som. Eu tinha esquecido esse som.
Kom op i min sal, og sig det til mig selv. Hvorfor måtte han ikke tale mere?|Suba ao meu salão e me diga pessoalmente. Por que ele não podia mais falar?
Dronningen under havet|A rainha sob o mar
Fæld Dronning Ysra|Derrote a rainha Ysra
Han bad ikke om at måtte sove. Han larmede. Det var for jeres skyld.|Ele não pedia para dormir. Ele fazia barulho. Era pelo bem de vocês.
Han ville have en mund, så han kunne råbe højere. Noget var begyndt at lytte.|Ele queria uma boca para gritar mais alto. Algo tinha começado a escutar.
Der er noget i nord, som lytter. Det kan kun finde den, der er alene. Så længe han talte, og jeg sang, og I ringede, kunne det ikke skelne os fra hinanden.|Há algo no norte que escuta. Só encontra quem está sozinho. Enquanto ele falava, eu cantava e vocês tocavam, aquilo não conseguia nos distinguir.
Nu er her helt stille. Hør selv. Det er ikke en god stilhed.|Agora tudo está em silêncio. Escute. Não é um silêncio bom.
Havets krone|A coroa do mar
Vi ringer hver aften. Men én klokke er ikke nok mere.|Tocamos o sino toda noite. Mas um sino só já não basta.
Du har hendes krone med. Den drypper stadig.|Você trouxe a coroa dela. Ainda está pingando.
Havet vil altid have en, der bærer den. Det behøver ikke være dig.|O mar sempre vai querer alguém que a use. Não precisa ser você.
Giv havet kronen tilbage|Devolva a coroa ao mar
Kronen synker, og for første gang i tusind år går tidevandet ud til tiden. De druknede lægger sig ned, én efter én.|A coroa afunda e, pela primeira vez em mil anos, a maré baixa na hora certa. Os afogados se deitam, um a um.
Havets fred: +3 liv i sekundet for altid.|Paz do mar: +3 de vida por segundo, para sempre.
Behold kronen|Fique com a coroa
Den passer. Det er næsten det værste ved den.|Ela serve. Isso é quase o pior dela.
Havets magt: +8 % skade og +20 mana for altid.|Poder do mar: +8% de dano e +20 de mana, para sempre.
Solen, der blev væk|O sol que não veio
Tal med Broder Aske om mørket|Fale com o Irmão Aske sobre a escuridão
Solen stod ikke op i morges. Jeg har siddet hele natten med vores gamle salmebog.|O sol não nasceu esta manhã. Passei a noite toda com o nosso velho livro de hinos.
"Syng, til det bliver lyst. Syng, hvis du er alene. Den hører dem, der tier." Vi har sunget det forkert i tusind år. Det er ikke en salme. Det er en advarsel.|"Cante até clarear. Cante se estiver só. Aquilo ouve quem se cala." Nós cantamos errado por mil anos. Não é um hino. É um aviso.
Den tog solen. I mørke går folk hver for sig, og så er de nemme at finde.|Aquilo levou o sol. No escuro cada um anda sozinho, e aí fica fácil encontrá-los.
Gå mod nord, forbi kysten. Der står et tårn derude, som ingen har bygget.|Vá para o norte, além da costa. Lá há uma torre que ninguém construiu.
De frosne klokker|Os sinos congelados
Ring med de tre frosne klokker på Hvidvidden|Toque os três sinos congelados da Vastidão Branca
Frossen klokke|Sino congelado
"Hvorfor hvisker du ikke tilbage? Alle de andre gjorde det."|"Por que você não sussurra de volta? Todos os outros sussurraram."
"Så er vi alene hernede."|"Então estamos sozinhos aqui embaixo."
Vi kan høre klokkerne helt hertil. Alle ringer med, hvad de har. Gryder, spande, Broks hammer.|Dá para ouvir os sinos daqui. Todo mundo toca com o que tem. Panelas, baldes, o martelo de Brok.
Det er den værste musik, jeg har hørt. Den bliver ved, til du er hjemme.|É a pior música que já ouvi. Vai continuar até você voltar para casa.
Stjernetyderen|A Leitora de Estrelas
Fæld Stjernetyder Ormhild på Hvidvidden|Derrote Ormhild, a Leitora de Estrelas, na Vastidão Branca
Stjernetyder Ormhild|Ormhild, a Leitora de Estrelas
"Vi ville bare vide, om der var nogen derude." Det sagde hun, den første nat.|"Só queríamos saber se havia alguém lá fora." Ela disse isso na primeira noite.
Hun talte ikke til mig. Men jeg hørte det.|Ela não falava comigo. Mas eu ouvi.
Linserne|As lentes
Vend de tre linser væk fra jorden|Vire as três lentes para longe da terra
Stjernelinse|Lente estelar
"Når du går ned, så tæl trinene. Når du går op, så lad være."|"Quando descer, conte os degraus. Quando subir, não conte."
"Jeg savner at høre klokken."|"Sinto falta de ouvir o sino."
Den sagde mine egne ord til dig. Dem sagde jeg ved bålet for en uge siden.|Aquilo disse a você as minhas próprias palavras. Eu as disse perto do fogo há uma semana.
Den har hørt alt, hvad vi har sagt til hinanden. Så lad den også høre det her: Vi er stadig mange.|Aquilo ouviu tudo o que já dissemos uns aos outros. Então que ouça isto também: ainda somos muitos.
Træk stjerneuret op, og hold stand|Dê corda no relógio das estrelas e resista
Stjerneuret|O relógio das estrelas
Solen! Det er kun en stribe, men den er der. Børnene står på taget og råber til den.|O sol! É só uma faixa, mas está lá. As crianças estão no telhado gritando para ele.
Tårnet er kortere nu. Den sidste etage er den, hvor den selv bor.|A torre está mais curta agora. O último andar é onde aquilo mora.
Få Lytteren til at lukke ørerne|Faça Aquele que Escuta parar de escutar
"Er der nogen?"|"Tem alguém aí?"
Det var det første, jeg sagde, og det var mine egne ord. Ingen svarede. Så begyndte jeg at lytte.|Foi a primeira coisa que eu disse, e as palavras eram minhas. Ninguém respondeu. Então comecei a escutar.
I var så mange på én gang. Jeg ville bare høre jer én ad gangen.|Vocês eram tantos de uma vez. Eu só queria ouvir um de cada vez.
Den, der lyttede|Aquele que escutava
Så det var alt. Noget, der råbte ud i mørket og aldrig fik svar.|Então era só isso. Algo que chamou no escuro e nunca teve resposta.
Det lytter stadig, meget svagt. Hvad vil du sige til det?|Aquilo ainda escuta, bem fraquinho. O que você quer dizer?
Fortæl den en historie|Conte uma história
Du sætter dig ved bålet og begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret for at høre resten.|Você se senta perto do fogo e começa do começo: o sino da Abadia das Cinzas tocou todas as noites por mil anos. Bem ao norte, alguém prende a respiração para ouvir o resto.
En, der lytter: +15 % erfaring og +20 % chance for sjældne fund for altid.|Alguém que escuta: +15% de experiência e +20% de chance de achados raros, para sempre.
Sig ingenting|Não diga nada
Du siger ikke noget. Efter lang tid lukker det sig som et øje. Natten over Askeporten er igen kun en nat.|Você não diz nada. Depois de muito tempo, aquilo se fecha como um olho. A noite sobre o Portão das Cinzas volta a ser só uma noite.
Stilhedens styrke: +10 % skade og +4 % kritisk chance for altid.|Força do silêncio: +10% de dano e +4% de chance de crítico, para sempre.
En dronning under havet sang med Stemmen hver nat i tusind år. Nu er den tavs, og hun leder efter grunden.|Uma rainha sob o mar cantou com a Voz todas as noites por mil anos. Agora a Voz se calou, e a rainha procura o motivo.
Byen holdt op med at ringe med sine klokker. Så kom havet. Det var ikke hende, der sendte det.|A cidade parou de tocar seus sinos. Então veio o mar. Não foi ela que o mandou.
Den kan kun finde den, der er alene. Stemmen, dronningen og klokkerne larmede for at gemme os alle sammen.|Aquilo só encontra quem está sozinho. A Voz, a rainha e os sinos faziam barulho para esconder todos nós.
Den har ingen egne ord. Den gentager kun det, den har hørt andre sige.|Não tem palavras próprias. Só repete o que ouviu os outros dizerem.
Den bor øverst i tårnet, og den har hørt alt, hvad I har sagt ved bålet.|Mora no alto da torre e ouviu tudo o que vocês disseram perto do fogo.
Den råbte engang ud i mørket, og ingen svarede. Nu venter den på, hvad du vil sige.|Um dia chamou no escuro, e ninguém respondeu. Agora espera o que você vai dizer.
Told|Alfândega
Der ligger tre kister på kysten, som aldrig blev fortoldet. Jeg vil gerne rette op på den fejl.|Há três baús na costa que nunca passaram pela alfândega. Eu gostaria de corrigir esse erro.
Ufortoldet kiste|Baú não declarado
Find de ufortoldede kister|Encontre os baús não declarados
Fuldt lovligt nu. Næsten.|Agora está tudo dentro da lei. Quase.
Skibsnagler|Rebites de navio
De druknede har nagler i støvlerne. Det er godt jern, som har været under vand i hundrede år. Skaf mig otte.|Os afogados têm rebites nas botas. Ferro bom, que passou cem anos debaixo d'água. Consiga oito para mim.
Tag skibsnagler fra de druknede|Pegue rebites de navio dos afogados
Det ruster ikke mere. Det har rustet færdig.|Não enferruja mais. Já terminou de enferrujar.
Forsangersken|A primeira voz
Der er én, der synger for de andre under vandet. Hun synger rent. Det er derfor, de følger hende ned.|Tem uma que canta para os outros debaixo d'água. Ela canta afinado. É por isso que a seguem até o fundo.
Nu synger de hver sin melodi. Det er meget bedre.|Agora cada um canta a sua melodia. Muito melhor.
Den, der gik forrest|Aquele que vai na frente
Hver flok har en, der går forrest. Jeg har jaget den ulv i elleve vintre. Jeg er for gammel til sneen nu.|Toda matilha tem um que vai na frente. Caço esse lobo há onze invernos. Já estou velha demais para a neve.
Elleve Vintre|Onze Invernos
Hun var smuk, ikke? Sig, at hun var smuk.|Ela era linda, não era? Diga que ela era linda.
Is i essen|Gelo na forja
Jeg har hørt, at isgolemer har en kerne, der ikke kan smelte. Jeg vil se, hvem der giver op først. Den eller min esse.|Ouvi dizer que os golems de gelo têm um núcleo que não derrete. Quero ver quem desiste primeiro. Ele ou a minha forja.
Tag iskerner fra isgolemer|Pegue núcleos de gelo dos golems de gelo
Uafgjort. Det er første gang.|Empate. É a primeira vez.
De, der gik først|Os que foram primeiro
En lille flok munke gik mod nord for at finde solen. Det er længe siden. Læg en hånd på dem, hvis du ser dem.|Um pequeno grupo de monges foi para o norte procurar o sol. Faz muito tempo. Ponha a mão neles se os vir.
En frossen munk|Um monge congelado
Find munkene i sneen|Encontre os monges na neve
De var kun en dagsrejse fra tårnet. Tak, fordi du gik resten af vejen.|Estavam a só um dia da torre. Obrigado por percorrer o resto do caminho.
Det var her, han plejede at svare mig. Nu er der kun måger.|Era aqui que ele me respondia. Agora só há gaivotas.
Rorik sejlede ud for at finde ham. Han leder stadig.|Rorik navegou para encontrá-lo. Ainda está procurando.
Tør dine fødder. Her boede fire tusind.|Limpe os pés. Quatro mil pessoas moravam aqui.
"Kom ind. Det er kun regnen."|"Entre. É só a chuva."
"Stille. Den hører os."|"Silêncio. Ele está nos ouvindo."
"Hallo? Hallo?"|"Olá? Olá?"
Læg dig ned. Vandet bærer dig.|Deite-se. A água segura você.
Du kan blive her. Her er plads til alle.|Você pode ficar aqui. Há lugar para todos.
Endnu en, der tier.|Mais alguém que se cala.
"Mor? Er det dig?"|"Mãe? É você?"
"Det var ikke meningen, at det skulle være sådan."|"Não era para ser assim."
"Læg dig ned. Jeg skal nok sige det til dem deroppe."|"Deite-se. Eu aviso ao pessoal lá de cima."
Hvert femte slag sender en bølge ud foran dig, som skubber alle væk.|A cada cinco golpes, uma onda sai à sua frente e empurra todos.
Et halvt sekund efter hver evne slår et ekko ned, dér hvor du stod.|Meio segundo depois de cada habilidade, um eco atinge o lugar onde você estava.
Når du parerer, trækker kæder alle fjender i nærheden ind til dig.|Quando você apara um golpe, correntes puxam todos os inimigos próximos até você.
Ysras tidevand|A maré de Ysra
Havnefogedens anker|A âncora do guardião do porto
Trefork af koral|Tridente de coral
Den, der høster havet|Aquele que ceifa o mar
Harpens sidste streng|A última corda da harpa
To skår af natten|Dois cacos de noite
Det sidste klokkeslag|A última badalada
Stjernetyderens stav|O cajado da leitora de estrelas
Den tavse måne|A lua calada
Buen, der lytter|O arco que escuta
Dykkerens hjelm|O elmo do mergulhador
Rebslagerens greb|A pegada do cordoeiro
Rimulvens poter|As patas do lobo de gelo
Ringen, der svarer|O anel que responde
Stjernetyderens øje|O olho da leitora de estrelas
Den gik i land for at finde nogen at holde i hånden.|Veio à terra para achar alguém que lhe desse a mão.
Får den fat i dig, bliver du langsom. Slå først, eller rul fri.|Se ele agarra você, você perde velocidade. Bata primeiro ou role para se soltar.
Den har boet i en rustning. Nu er den en rustning.|Morava em uma armadura. Agora é uma armadura.
Skallen holder til det meste. Et tungt slag eller en parade vender den om på ryggen.|A carapaça segura quase tudo. Um golpe pesado ou aparar o ataque vira o bicho de costas.
Hun synger om et sted, der er varmt. Det passer ikke.|Ela canta sobre um lugar quente. Não é verdade.
Ringen viser, hvor langt sangen når. Rul, når den lukker sig, så slipper den dig.|O círculo mostra até onde chega o canto. Role quando ele se fechar e ele solta você.
Han kastede anker, da skibet sank. Han har ikke sluppet det siden.|Lançou a âncora quando o navio afundou. Não a largou desde então.
Kæden flyver i en lige linje. Gå til siden, eller rul igennem den.|A corrente voa em linha reta. Saia para o lado ou role por ela.
Flokken jager i en ring. Den, du ser, er ikke den, der springer.|A matilha caça em círculo. O que você vê não é o que salta.
Kommer mange på én gang, men tåler ikke meget.|Vêm muitos de uma vez, mas não aguentam muito.
En gletsjer, der huskede, at den engang var en mand.|Uma geleira que lembrou que já foi um homem.
Når den falder, springer den i stykker. Gå væk fra ringen.|Quando cai, se estilhaça. Saia do círculo.
Han peger på en stjerne, og stjernen ser ned.|Ele aponta para uma estrela, e a estrela olha para baixo.
Lyset følger efter dig, men det er langsommere, end du er.|A luz segue você, mas é mais lenta que você.
Kaptajn Rorik har aldrig indrømmet, at Morgenrøden sank.|O capitão Rorik nunca admitiu que a Aurora afundou.
Rul gennem kæden. Lader du den ramme, står du lige foran ham.|Role pela corrente. Se ela acertar, você para bem na frente dele.
Den er kun en unge. Ingen har fundet moderen.|É só um filhote. Ninguém encontrou a mãe.
Løber den ind i en mur, har du god tid.|Se bater em uma parede, você tem tempo de sobra.
Dronning Ysra regerede en by. Så regerede hun en havbund.|A rainha Ysra governava uma cidade. Depois governou o fundo do mar.
Der er altid ét hul i bølgen. Find det, før du slår.|Sempre há uma brecha na onda. Ache-a antes de atacar.
Den har hørt alt, hvad der nogensinde er sagt. Ingen har sagt noget til den.|Ouviu tudo o que já foi dito. Ninguém nunca disse nada a ele.
Den slår dér, hvor du lige har stået. Bliv aldrig stående.|Ele ataca onde você acabou de estar. Nunca pare de se mover.
Perlekongen|O Rei das Pérolas
Han har samlet på dem hele livet. Den sidste er han selv.|Ele as colecionou a vida toda. A última é ele mesmo.
Fimbul|Fimbul
Vinteren, før den blev til en årstid.|O inverno, antes de virar uma estação.
Rustning og saltvand. Det bliver en dyr tur.|Armadura e água salgada. Esta viagem vai sair cara.
De har stadig fane på tårnet. Den hænger opad i vandet.|Ainda há uma bandeira na torre. Na água, ela pende para cima.
Jeg har sovet i sne før. Det gør man kun én gang.|Já dormi na neve. Isso só se faz uma vez.
Hvem bygger et tårn uden dør? Åh. Der er døren.|Quem constrói uma torre sem porta? Ah. Ali está a porta.
Havet tog dem og gav dem igen. Det kender jeg godt.|O mar os levou e os devolveu. Sei bem como é.
Ingen af dem husker deres navn. Jeg har prøvet at spørge.|Nenhum deles lembra o próprio nome. Eu tentei perguntar.
Kulden kan jeg ikke mærke. Det er næsten det værste.|Não sinto o frio. Isso é quase o pior.
Tal lavt. Nej. Tal højt. Hele tiden.|Fale baixo. Não. Fale alto. O tempo todo.
Her plejede vi at velsigne bådene.|Aqui nós abençoávamos os barcos.
Se, de havde et kapel. Bænkene er fulde.|Olhe, eles tinham uma capela. Os bancos estão cheios.
Lad os synge. Jeg mener det. Nu.|Vamos cantar. Falo sério. Agora.
Der står noget på væggen. Det er alt, hvad jeg har sagt i dag.|Tem algo escrito na parede. É tudo o que eu disse hoje.
(Den prøver at skræmme en krabbe. Krabben vinder.)|(Tenta assustar um caranguejo. O caranguejo vence.)
(Den går på loftet, hvor der er tørt.)|(Anda pelo teto, onde está seco.)
Klik. (Den er kravlet ind under din kappe.)|Clique. (Entrou debaixo da sua capa.)
(Den siger ingenting. Det gør den ellers altid.)|(Não diz nada. Normalmente sempre diz.)
Et kryds på Den druknede kyst|Um X na Costa Afogada
Et kryds på Hvidvidden|Um X na Vastidão Branca
Tavs: {0}|Silenciado: {0}
Valg|Escolhas
Du har ingen eliksir|Você não tem poção
Guld|Ouro
Halvdan|Halvdan
Signe|Signe
Agnes|Agnes
Torben|Torben
Karl|Karl
Rigmor|Rigmor
Folkene ved ovnen|O povo da fornalha
Passageren|A Passageira
Lyt|Escutar
Fra ovnen|Da fornalha
Røveren ved vejen|O ladrão da estrada
Vent. Jeg ved godt, hvad jeg er. Men det gør ondt.|Espere. Eu sei o que sou. Mas dói.
Forbind ham|Faça um curativo nele
Koster en eliksir|Custa uma poção
Halvdan. Sådan hedder jeg. Jeg glemmer det ikke. Det her, mener jeg.|Halvdan. É o meu nome. Não vou esquecer. Disto, quero dizer.
Du brugte din eliksir på en røver.|Você gastou sua poção com um ladrão.
Halvdan stod ved vejen i Slaggemarken, da du kom. Nu bor han i lejren og passer på alles punge.|Halvdan estava na beira da estrada nos Campos de Escória quando você chegou. Agora mora no acampamento e cuida das bolsas de todos.
Tag hans pung|Pegue a bolsa de moedas dele
Min søster finder dig. Hun finder altid folk.|Minha irmã vai achar você. Ela sempre acha as pessoas.
Du tog hans pung og gik.|Você pegou a bolsa dele e foi embora.
Signe ventede på dig i Den døde skov. Hun ville have sin brors pung tilbage.|Signe esperava você na Floresta Morta. Queria de volta a bolsa do irmão.
To bure, én nøgle|Duas jaulas, uma chave
To bure. Én nøgle, og den er rustet næsten igennem. Den holder til én lås.|Duas jaulas. Uma chave, quase toda comida pela ferrugem. Só aguenta uma fechadura.
Hun kan brygge|Ela sabe preparar bebidas
Tak. Jeg brygger det stærkeste, jeg kan. Det skal jo bruges til noget, at det blev mig.|Obrigada. Vou preparar o mais forte que eu puder. Tem que servir para alguma coisa ter sido eu.
Du låste Agnes ud. Nøglen knækkede.|Você soltou Agnes. A chave quebrou.
Agnes brygger i lejren: +1 eliksir. Torben gik igen i Glødedybet, til du fandt ham.|Agnes prepara bebidas no acampamento: +1 poção. Torben vagou pelas Brasas Profundas até você encontrá-lo.
Han kan smede|Ele sabe forjar
Jeg er stærk. Jeg kan bære. Sig, hvad jeg skal bære.|Sou forte. Posso carregar. Diga o que devo carregar.
Du låste Torben ud. Nøglen knækkede.|Você soltou Torben. A chave quebrou.
Torben hjælper Brok: smedjen er 15 % billigere. Agnes gik igen i Glødedybet, til du fandt hende.|Torben ajuda Brok: a ferraria está 15% mais barata. Agnes vagou pelas Brasas Profundas até você encontrá-la.
Den gamle eg|O velho carvalho
Egen lever stadig. Den er den eneste herinde, der gør.|O carvalho ainda está vivo. É o único aqui dentro.
Vand den|Regue-o
Et enkelt blad folder sig ud. Resten af skoven holder vejret.|Uma única folha se abre. O resto da floresta prende a respiração.
Du gav den gamle eg din eliksir.|Você deu sua poção ao velho carvalho.
Under egen står der nu altid et alter, og lysende sporer driver gennem skoven.|Agora há sempre um altar sob o carvalho, e esporos luminosos flutuam pela floresta.
Brænd den|Queime-o
Ilden tager skoven med|O fogo leva a floresta junto
Ilden springer fra træ til træ. Det hvisker ikke længere. Det skriger.|O fogo salta de árvore em árvore. Não sussurra mais. Grita.
Du brændte den gamle eg.|Você queimou o velho carvalho.
Den døde skov brænder stadig. Alt derinde har mistet en femtedel af sit liv.|A Floresta Morta ainda queima. Tudo lá dentro perdeu um quinto da vida.
Vi må ikke gå. Går ilden ud, kommer han op efter os.|Não podemos ir embora. Se o fogo apagar, ele sobe atrás de nós.
Sluk ovnen|Apague a fornalha
Så kan de gå|Aí eles podem ir
Er det sandt? Bare gå? Hvilken vej er der, hvor det ikke er varmt?|É verdade? Ir embora assim? Para que lado não faz calor?
Du slukkede ovnen, og de gik.|Você apagou a fornalha, e eles foram embora.
Folkene fra ovnen bor i lejren. Tre af dem fulgte med dig ned til Klokkens bund.|O povo da fornalha mora no acampamento. Três deles desceram com você até o Fundo do Sino.
Tag jernet|Pegue o ferro
Støv og en rune|Pó e uma runa
Nå. Så fortsætter vi. Der er jo ild endnu.|Bem. Então continuamos. Ainda há fogo, afinal.
Du tog jernet og lod ovnen brænde.|Você pegou o ferro e deixou a fornalha acesa.
Kharn gav dem rustning på. De stod i Glødedybet og kendte dig igen.|Kharn os vestiu com armaduras. Eles estavam nas Brasas Profundas e reconheceram você.
Den sidste passager|A última passageira
Undskyld. Er det her, man venter på færgen?|Com licença. É aqui que se espera a balsa?
Giv hende en lygte|Dê uma lanterna a ela
Så kan hun finde hjem|Assim ela acha o caminho de casa
Så lys! Nu kan jeg se gaden. Jeg bor lige derhenne, under vandet.|Que luz! Agora vejo a rua. Moro logo ali, debaixo d'água.
Du gav hende en lygte.|Você deu uma lanterna a ela.
Hun gik foran dig i Den sunkne by. Hvor hun har været, kan du se hele kortet.|Ela andou à sua frente na Cidade Submersa. Por onde ela passou, você vê o mapa inteiro.
Vis hende vandet|Mostre a água a ela
Der kommer ingen færge|Nenhuma balsa vai chegar
Nå. Det var det, jeg var bange for.|Ah. Era o que eu temia.
Du sagde, at der ikke kom nogen færge.|Você disse que nenhuma balsa viria.
Hun lærte at synge. Hun ventede på dig i Klokkegården.|Ela aprendeu a cantar. Esperou você no Pátio do Sino.
Spilledåsen|A caixinha de música
En spilledåse på bunden af en by. Den spiller stadig, meget langsomt.|Uma caixinha de música no fundo de uma cidade. Ainda toca, bem devagar.
Lad den spille|Deixe-a tocar
Byen lytter til den|A cidade a escuta
Oppe over dig bliver der stille i gaderne. De lytter.|Acima de você, as ruas silenciam. Estão escutando.
Du trak spilledåsen op og lod den stå.|Você deu corda na caixinha de música e a deixou ali.
De druknede i byen ser dig først, når du er tæt på. De hører efter noget andet.|Os afogados da cidade só veem você de perto. Estão escutando outra coisa.
Knus den|Quebre-a
Der er perler i låget|Há pérolas na tampa
Den sagde aldrig den sidste tone. Et sted oppe i byen rejser nogen sig.|Ela nunca tocou a última nota. Em algum lugar da cidade, alguém se levanta.
Du knuste spilledåsen og tog perlerne.|Você quebrou a caixinha de música e pegou as pérolas.
Det var Ysras. Hun havde mere liv, da du nåede op til hende, og hun gav mere fra sig.|Era de Ysra. Ela tinha mais vida quando você a alcançou, e deixou mais coisas.
Ulven i saksen|O lobo na armadilha
En ung rimulv sidder fast i en saks. Den knurrer, men den kigger på dine hænder.|Um jovem lobo de gelo está preso em uma armadilha. Ele rosna, mas olha para as suas mãos.
Åbn saksen|Abra a armadilha
Den kan bide|Ele pode morder
Den slikker poten. Så kigger den på dig, længere end en ulv plejer.|Ele lambe a pata. Depois olha para você, por mais tempo do que um lobo costuma.
Du åbnede saksen.|Você abriu a armadilha.
Den fulgte dig ind i Ulvenes hi og hele vejen op i tårnet.|Ele seguiu você até a Toca dos Lobos e até o alto da torre.
Tag skindet|Pegue a pele
Det er varme støvler. Langt væk bliver der hylet, længe.|São botas quentes. Bem longe, algo uiva por muito tempo.
Du tog skindet og fik et par gode støvler.|Você pegou a pele e ganhou um bom par de botas.
Fenrisungen kunne lugte støvlerne. Den havde mere liv og ventede ikke på dig.|O Filhote de Fenris sentiu o cheiro das botas. Tinha mais vida e não esperou por você.
Din egen stemme|Sua própria voz
"Er du der stadig? Svar mig. Jeg er jo bare dig."|"Você ainda está aí? Responda. Eu sou só você."
Svar den|Responda a ela
Så kender den dig|Aí ela conhece você
"Tak. Nu ved jeg, hvordan du lyder."|"Obrigado. Agora sei como você soa."
Du svarede din egen stemme.|Você respondeu à sua própria voz.
Dit eget billede ventede i Uret i skyerne. Men Lytteren kunne ikke længere tage dine evner fra dig.|Sua própria imagem esperava no Relógio nas Nuvens. Mas Aquele que Escuta não podia mais tirar suas habilidades.
Et evnepoint|Um ponto de habilidade
Linsen drejer lidt på hovedet. Så ser den væk.|A lente inclina um pouco a cabeça. Depois desvia o olhar.
Du lod den spørge.|Você a deixou perguntar.
Du lærte noget af stilheden. Det gjorde Lytteren også: Den tog dine evner i længere tid.|Você aprendeu algo com o silêncio. Aquele que Escuta também: tirou suas habilidades por mais tempo.
Abbedens sal er stille. Der brænder lys, og der står altid et alter.|O salão do abade está quieto. Há velas acesas e sempre um altar.
Morvars skygge går igen i Abbedens sal. Den vil have sin kraft tilbage.|A sombra de Morvar assombra o salão do abade. Ela quer sua força de volta.
Brok tager halv pris og nynner, når han tror, at ingen hører det.|Brok cobra metade do preço e cantarola quando acha que ninguém ouve.
Brok ved det godt. Han venter på, at du selv siger det.|Brok sabe. Está esperando ouvir isso de você.
Klokken ringer over Askeporten hver aften, når solen går ned.|O sino toca sobre o Portão das Cinzas todo fim de tarde, quando o sol se põe.
Stjernerne står tættere over Askeporten nu, og der falder flere af dem.|As estrelas estão mais juntas sobre o Portão das Cinzas, e mais delas caem.
Havet er roligt. På kysten er en tredjedel af de druknede gået hjem.|O mar está calmo. Na costa, um terço dos afogados foi para casa.
De druknede på kysten bøjer hovedet for dig. De slår kun, hvis du slår først.|Os afogados da costa se curvam diante de você. Só atacam se você atacar primeiro.
Hver nat er der nogen langt mod nord, der holder vejret, når I fortæller historier.|Toda noite, bem ao norte, alguém prende a respiração quando vocês contam histórias.
Natten er kun en nat. Du hører selv, hvor stille den er.|A noite é só uma noite. Dá para ouvir como está quieta.
Jeg passer på pungene. Ja, jeg kan selv høre det.|Eu cuido das bolsas de moedas. É, eu sei como isso soa.
Signe skriver, at jeg er blevet kedelig. Det er det pæneste, hun har skrevet.|Signe escreve que fiquei chato. É a coisa mais gentil que ela já escreveu.
Hvis nogen mangler en ske, så er det ikke mig.|Se alguém estiver sem uma colher, não fui eu.
Torben havde en bror. Jeg tænker på det hver dag.|Torben tinha um irmão. Penso nisso todos os dias.
Drik det hurtigt. Det er bedst, hvis man ikke når at smage det.|Beba rápido. É melhor quando não dá tempo de sentir o gosto.
Brok siger, at jeg slår skævt. Han siger det hver dag. Han siger det pænt.|Brok diz que eu bato torto. Diz isso todo dia. Diz com carinho.
Agnes sang for mig dernede. Gennem tremmerne.|Agnes cantava para mim lá embaixo. Através das grades.
Her er koldt om morgenen. Det er vidunderligt.|Aqui faz frio de manhã. É maravilhoso.
Vi vågner stadig for at passe ilden. Så husker vi det.|Ainda acordamos para cuidar do fogo. Aí a gente lembra.
Ingen har råbt ad os i dag.|Ninguém gritou com a gente hoje.
Halvdan går med dig|Halvdan anda com você
Du ser træt ud. Jeg går med her igennem. Så er vi lige.|Você está com cara de cansaço. Eu atravesso com você. Aí ficamos quites.
Du tog min brors pung. Nu tager jeg din.|Você tirou a bolsa do meu irmão. Agora vou tirar a sua.
Han var ikke engang en god røver. Han var bare min bror.|Ele nem era um bom ladrão. Era só meu irmão.
Agnes, der blev tilbage|Agnes, a que ficou para trás
Torben, der blev tilbage|Torben, o que ficou para trás
Der var kun én nøgle. Jeg har talt det efter mange gange.|Só havia uma chave. Eu contei muitas vezes.
Hils Agnes. Sig, at det var i orden.|Mande um abraço para Agnes. Diga que estava tudo bem.
Hils Torben. Sig, at det var i orden.|Mande um abraço para Torben. Diga que estava tudo bem.
Vi holder trappen. Gå du ned og sluk den sidste ild.|Nós seguramos a escada. Você desce e apaga o último fogo.
Formanden fra ovnen|O capataz da fornalha
En af folkene ved ovnen|Alguém da fornalha
Det er dig med jernet. Vi husker dine støvler.|É você, com o ferro. Nós nos lembramos das suas botas.
Så fik vi fri alligevel.|No fim, ganhamos folga mesmo.
Kom, jeg går foran. Pas på trinnet. Der er et trin.|Venha, eu vou na frente. Cuidado com o degrau. Tem um degrau.
Der kom ingen færge. Så lærte jeg at synge efter den.|Nenhuma balsa veio. Então aprendi a cantar para chamá-la.
Er det dig? Så kan jeg vist godt gå nu.|É você? Então acho que já posso ir.
Min fader gav mig den dåse. Den kunne tre melodier.|Meu pai me deu aquela caixinha. Ela sabia três melodias.
Et sted bag dig knaser det i sneen. Ulven fra saksen er fulgt med.|Em algum lugar atrás de você a neve estala. O lobo da armadilha seguiu você.
Den har allerede lugtet dine støvler.|Ele já sentiu o cheiro das suas botas.
Dit eget billede|Sua própria imagem
"Jeg har øvet mig på dig hele natten."|"Passei a noite toda treinando ser você."
"Så er der kun én tilbage. Hvem af os var det?"|"Então só resta um. Qual de nós era?"
Morvars skygge|A Sombra de Morvar
Du har noget, der er mit.|Você tem algo que é meu.
Nogen har fyldt dine flasker|Alguém encheu seus frascos
Nogen har lagt noget til dig ved ilden|Alguém deixou algo para você perto do fogo
Du var dernede. Du så ham. Du behøver ikke sige noget.|Você esteve lá embaixo. Você o viu. Não precisa dizer nada.
Sådan ser de på dig|Como eles veem você
Den milde|Coração mole
Folk lægger små gaver til dig ved ilden.|As pessoas deixam presentinhos para você perto do fogo.
Den hårde|Coração duro
Fjender med under 35 % liv tager 12 % mere skade. De er bange for dig.|Inimigos com menos de 35% de vida sofrem 12% mais dano. Eles têm medo de você.
Midt imellem|No meio-termo
Ingen ved helt, hvor de har dig.|Ninguém sabe bem o que esperar de você.
Hård|Duro
Mild|Mole
Valg ude i verden træffer du ved at stille dig i en af de to cirkler. {0} af {1} er truffet.|No mundo, você escolhe ficando em um dos dois círculos. {0} de {1} escolhas feitas.
Det, du har valgt|O que você escolheu
Det er ikke glemt.|Isso não foi esquecido.
Du har ikke truffet nogen store valg endnu.|Você ainda não fez nenhuma grande escolha.
+{0} støv|+{0} de pó
Spring over|Pular
Næste|Próximo
Spring slutningen over|Pular o final
Korte filmscener|Cenas curtas
Se slutningen igen|Rever o final
Slutningen kan ses igen hjemme i lejren.|Você pode rever o final no acampamento.
Han lånte dybet en klokke. Det beholdt hans mund.|Emprestou um sino ao Abismo. O Abismo ficou com a boca dele.
Broks bror. Han lovede sig selv, at det kun var for en tid.|O irmão de Brok. Prometeu a si mesmo que era só por um tempo.
Den har kaldt på dig fra den første nat|Ela chama você desde a primeira noite
Færgen sejler stadig. Den tager bare ingen med hjem.|A balsa ainda navega. Só não leva ninguém para casa.
Hun sang, så noget værre ikke skulle høre jer|Ela cantava para que algo pior não ouvisse vocês
Vinteren har fået tænder|O inverno ganhou dentes
Den løfter hovedet. Sneen holder op med at falde.|Ele ergue a cabeça. A neve para de cair.
Den har hørt alt, hvad du har sagt ved bålet|Ouviu tudo o que você disse perto do fogo
Den bar klokken op ad skrænten og fik aldrig lov at hvile|Levou o sino encosta acima e nunca o deixaram descansar
Den er ældre end skoven, den holder fast i|É mais velha que a floresta à qual se agarra
Alt det, Kharn smed væk|Tudo o que Kharn jogou fora
De døde på Gravmarken ligger stille nu. Nogen har plantet noget mellem stenene.|Os mortos dos Campos das Tumbas agora descansam quietos. Alguém plantou algo entre as pedras.
På Gravmarken er der stadig fodspor om morgenen. De går samme vej som dig.|Nos Campos das Tumbas ainda há pegadas de manhã. Elas vão pelo mesmo caminho que você.
Halvdan går vejen igennem hver aften med en lygte, hvis nogen er faret vild.|Halvdan percorre a estrada toda noite com uma lanterna, caso alguém esteja perdido.
Huset ved vejen er tomt. Folk siger, at der boede to søskende.|A casa da beira da estrada está vazia. Dizem que lá moravam dois irmãos.
Den gamle eg har fået blade. Børnene har talt dem. Der er syv.|O velho carvalho ganhou folhas. As crianças contaram. São sete.
Den døde skov brænder stadig. Man kan se den fra muren om natten.|A Floresta Morta ainda queima. Dá para vê-la do muro à noite.
I Den døde skov er det første græs kommet op. Ingen tør træde på det.|Na Floresta Morta nasceu a primeira grama. Ninguém ousa pisar nela.
Ovnene på Slaggemarken er kolde, og der bor svaler i den største.|As fornalhas dos Campos de Escória estão frias, e andorinhas moram na maior delas.
Ovnene på Slaggemarken brænder endnu. Ingen siger højt, hvem der passer dem.|As fornalhas dos Campos de Escória ainda queimam. Ninguém diz em voz alta quem cuida delas.
Slaggen er størknet. Man kan gå over den nu, hvis man går hurtigt.|A escória endureceu. Já dá para andar por cima, se andar depressa.
Havet går ud og kommer igen, som det skal. De druknede er gået hjem.|O mar vai e volta, como deve ser. Os afogados foram para casa.
Havet gør, hvad du siger. Det spørger hver morgen.|O mar faz o que você manda. Ele pergunta toda manhã.
Nede i gaderne under vandet brænder der én lygte.|Lá embaixo, nas ruas sob a água, uma única lanterna brilha.
Når vinden er rigtig, kan man høre en kvinde synge ude fra molen.|Quando o vento ajuda, dá para ouvir uma mulher cantando no cais.
På Hvidvidden løber en ung ulv foran sit eget spor. Den ser sig tilbage efter dig.|Na Vastidão Branca, um jovem lobo corre à frente do próprio rastro. Ele olha para trás à sua procura.
På Hvidvidden hyler de, når du går forbi. De kender støvlerne.|Na Vastidão Branca eles uivam quando você passa. Conhecem as botas.
Navnet passer på Hvidvidden igen. Sneen var grå, så længe nogen kan huske.|A Vastidão Branca voltou a merecer o nome. A neve era cinza desde que alguém se lembra.
De rejser en statue på pladsen. Den ligner dig, og navnet på soklen er dit.|Erguem uma estátua na praça. Parece com você, e o nome no pedestal é o seu.
Somme tider, når du taler, er der lidt for længe stille bagefter. Som om nogen nikker.|Às vezes, quando você fala, o silêncio depois dura um pouco demais. Como se alguém acenasse com a cabeça.
Du taler ikke højt med dig selv mere. Det gør ingen, der har været deroppe.|Você não fala mais em voz alta consigo. Ninguém que esteve lá em cima fala.
Agnes dækker op til to hver aften. Torbens plads står tom, og hun taler ikke om nøglen.|Agnes põe a mesa para dois toda noite. O lugar de Torben fica vazio, e ela não fala da chave.
Torben dækker op til to hver aften. Pladsen over for ham står tom, og han taler ikke om nøglen.|Torben põe a mesa para dois toda noite. O lugar em frente a ele fica vazio, e ele não fala da chave.
Brok nynner igen. Det er altid den samme sang, og den er til to.|Brok voltou a cantarolar. É sempre a mesma canção, e é para dois.
Brok spørger ikke. Han hamrer bare lidt hårdere, når du går forbi.|Brok não pergunta. Só martela um pouco mais forte quando você passa.
Klokken ringer hver aften. Nu betyder det bare, at der er mad.|O sino toca toda noite. Agora só quer dizer que a comida está pronta.
Klokken over porten har ingen knebel mere. Børnene tæller stjerneskud i stedet.|O sino acima do portão não tem mais badalo. As crianças contam estrelas cadentes em vez disso.
Du begynder forfra: Klokken i Askeklostret har ringet hver nat i tusind år. Langt mod nord er der nogen, der holder vejret.|Você começa do começo: o sino da Abadia das Cinzas tocou todas as noites por mil anos. Bem ao norte, alguém prende a respiração.
Nogen spørger, hvad der skete deroppe. Du lægger en gren på bålet og siger ingenting.|Alguém pergunta o que aconteceu lá em cima. Você põe um galho no fogo e não diz nada.
Der er altid en plads til dig ved ilden, og den er altid den varmeste.|Sempre há um lugar para você perto do fogo, e é sempre o mais quente.
De rykker lidt til side, når du sætter dig. Så rykker de tilbage igen.|Eles se afastam um pouco quando você se senta. Depois se aproximam de novo.
Der er en plads til dig ved ilden. Den har været der hele tiden.|Há um lugar para você perto do fogo. Esteve lá o tempo todo.
Niveau {0}, {1} fældet, {2} minutter i dybet|Nível {0}, {1} derrotados, {2} minutos no Abismo
Læs historien højt|Ler a história em voz alta
Indtalte stemmer|Vozes gravadas
Stemmer|Vozes
Din helt, fortælleren, folkene i lejren og de store fjender taler engelsk. Teksten på skærmen følger spillets sprog.|Seu herói, o narrador, o povo do acampamento e os grandes inimigos falam inglês. O texto na tela segue o idioma do jogo.
Telefonens egen stemme læser, mens du spiller.|A voz do seu celular lê enquanto você joga.
Sæt dig. Jeg fortæller, mens du slås.|Sente-se. Eu conto enquanto você luta.
Udmattet!|Exausto!
Fortryd|Desfazer
Gør til app|Transformar em app
1. Tryk på Del i Safari. Den kan ligge under de tre prikker.|1. Toque em Compartilhar no Safari. Pode estar nos três pontos.
2. Vælg Føj til hjemmeskærm, og tryk Tilføj.|2. Escolha Adicionar à Tela de Início e toque em Adicionar.
3. Åbn DREADKNELL fra det nye ikon.|3. Abra o DREADKNELL pelo novo ícone.
Åbn browserens menu, og vælg Føj til startskærm eller Installer app. Åbn så DREADKNELL fra det nye ikon.|Abra o menu do navegador e escolha Adicionar à tela inicial ou Instalar app. Depois abra o DREADKNELL pelo novo ícone.
Ny|Novo
Ny figur|Nova figura
Heltene, deres våben, falken, bosserne og de fleste monstre, folk og ting i verden er lavet til spillet med Meshy, og stemmerne er lavet med ElevenLabs.|Os heróis, as suas armas, o falcão, os chefes e a maioria dos monstros, pessoas e coisas do mundo foram feitos para o jogo com Meshy, e as vozes com ElevenLabs.
Fallen Paladin in Corrupted Black Plate Armor|Fallen Paladin in Corrupted Black Plate Armor
Monstre|Monstros
Lyde, musik, overflader, bevægelser, skrifter og kode fra andre står med navn i licenserne.|Sons, músicas, superfícies, movimentos, fontes e código de outros autores estão citados nas licenças.
Læs alle licenser|Ler todas as licenças
Licenser|Licenças
Licenserne kunne ikke hentes. Prøv igen med net.|Não foi possível carregar as licenças. Tente de novo com internet.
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
Legendarisk|Lendário
Blodsmag|Gosto de sangue
Rasende|Fúria
Ustoppelig|Imparável
Dødens høst|Colheita da morte
{0} drab|{0} derrotados
Så det er dig, de hvisker om dernede. Jeg tager dit hoved med hjem.|Então é de você que cochicham lá embaixo. Vou levar sua cabeça para casa.
Stå stille. Så går det hurtigt.|Não se mexa. Assim vai ser rápido.
De andre er bange for dig. Jeg ville se hvorfor.|Os outros têm medo de você. Eu queria ver por quê.
Du slog {0} ihjel. Vi lå i samme grav.|Você matou {0}. Dividíamos a mesma cova.
Kan du huske mig? Jeg kan huske dig.|Você se lembra de mim? Eu me lembro de você.
Det, du skar i mig, er groet skævt sammen. Se selv.|O que você cortou sarou torto. Veja só.
Jeg har øvet mig, siden vi sås.|Treinei desde que nos vimos.
Du lå så stille sidst. Læg dig igen.|Da última vez você nem se mexia. Deite-se de novo.
Jeg har slået dig ihjel én gang. Det er nemmere anden gang.|Já matei você uma vez. A segunda é mais fácil.
Du gik midt i det hele. Det gør man ikke.|Você foi embora no meio de tudo. Isso não se faz.
Løb du fra mig? Jeg fandt dig igen.|Fugiu de mim? Achei você de novo.
Jeg er færdig med at løbe. En af os bliver her.|Cansei de fugir. Um de nós fica aqui.
Ikke i dag. Men nu ved jeg, hvordan du slår.|Hoje não. Mas agora sei como você bate.
Vi er ikke færdige.|Ainda não terminamos.
Godt. Jeg kommer igen, når det er mørkt.|Bom. Volto quando escurecer.
Læg dig ned. Sådan.|Deite-se. Assim.
Jeg troede, du var større.|Achei que você fosse maior.
Husk mit navn. Det er alt.|Lembre do meu nome. É só isso.
Så blev det dig. Godt.|Então foi você. Bom.
{0} er tilbage|{0} voltou
Stærkere end sidst|Mais forte que da última vez
Stærkere end nogensinde|Mais forte do que nunca
{0} slap væk|{0} escapou
Den har lært dig at kende|Aprendeu a conhecer você
{0} er besejret|{0} caiu
Den kommer ikke igen|Não volta mais
Hjemvendt|De volta
Kommet hjem|Em casa de novo
Bygger op igen|Reconstruindo
Omrejsende købmand|Mercador viajante
Se varerne|Ver as mercadorias
Varer fra vejen|Mercadorias da estrada
Der er du!|Aí está você!
Godt at se dig.|Bom ver você.
Kom og få varmen.|Venha se aquecer.
Pas på dig selv.|Cuide-se.
Det er den, der ryddede her!|Foi você quem limpou este lugar!
Vi gik herfra med det, vi kunne bære. Nu bærer vi det hjem igen.|Saímos com o que dava para carregar. Agora estamos trazendo tudo de volta.
I går var her kun knogler. I dag er her suppe.|Ontem só havia ossos aqui. Hoje tem sopa.
Børnene tør sove igen. Det gør jeg også næsten.|As crianças têm coragem de dormir de novo. Eu também, quase.
Vi har tændt ild. Kan den ses langt væk? Godt. Så ved de, at vi er her.|Acendemos uma fogueira. Dá para ver de longe? Bom. Assim sabem que estamos aqui.
Min far er begravet lige derovre. Han blev liggende denne gang.|Meu pai está enterrado logo ali. Desta vez ele ficou deitado.
Man glemmer, hvordan stilhed lyder. Den er god.|A gente esquece o som do silêncio. É bom.
Der kommer stadig nogle af dem om natten. Men de er færre.|Ainda vêm alguns à noite. Mas são menos.
Jeg så dig slås. Jeg stod bag en sten. Jeg kommer til at fortælle det bedre, end det var.|Eu vi você lutar. Eu estava atrás de uma pedra. Vou contar melhor do que foi.
Vi samler brædder og sten. Det kan blive til et tag inden vinteren.|Estamos juntando tábuas e pedras. Pode virar um teto antes do inverno.
Her stinker stadig af ham. Men døren er åben.|Aqui ainda fede a ele. Mas a porta está aberta.
Vi troede, stedet var tabt. Det var det også.|Achávamos que este lugar estava perdido. E estava mesmo.
{0} gik forbi i nat. Den spurgte efter dig.|{0} passou por aqui esta noite e perguntou por você.
Her. Det er ikke meget. Det er dit alligevel.|Tome. Não é muito. É seu mesmo assim.
{0} af {1} steder er fri|{0} de {1} lugares estão livres
Folk er på vej hjem|As pessoas estão voltando para casa
Bag dig bliver der tændt en ild. Nogen har holdt øje med dig.|Atrás de você, uma fogueira se acende. Alguém estava observando.
Varer! Ærlige varer!|Mercadorias! Mercadorias honestas!
Sandstorm|Tempestade de areia
Ingen kan se langt. Heller ikke dem|Ninguém enxerga longe. Nem eles
Noget kommer ud af stormen|Algo sai da tempestade
Stormen lægger sig|A tempestade se acalma
Den har gravet noget frem|Ela desenterrou algo
Baghold|Emboscada
De lå og ventede på dig|Estavam à sua espera
Du brød bagholdet|Você venceu a emboscada
Ikke nu. Du har selskab.|Agora não. Você tem companhia.
Kom nærmere. Jeg har kun én vare. Det er dig.|Chegue mais perto. Só tenho uma mercadoria. É você.
Alt er til salg. Også dig.|Tudo está à venda. Você também.
Du spurgte ikke, hvad det koster.|Você não perguntou quanto custa.
Den falske købmand|O falso mercador
Den falske købmand er faldet|O falso mercador caiu
Varerne var ægte nok|As mercadorias eram bem reais
Vibration ved store slag|Vibração em golpes fortes
Holder pause, mens batterispareren er tændt.|Em pausa enquanto a economia de bateria estiver ligada.
Vejen til Askeporten|O caminho para o Portão das Cinzas
Følg vejen op til lejren|Siga o caminho que sobe até o acampamento
Vejen op|O caminho para cima
Bag den gamle port|Atrás do velho portão
Udsigten|O mirante
Under lejren|Abaixo do acampamento
Gå bare. Jeg ved, hvor vejen ender.|Pode ir. Eu sei onde o caminho termina.
Stemmen ser dig gennem dem.|A Voz vê você através delas.
Han så, hvordan Stemmen kom op.|Ele viu como a Voz subiu.
De druknede spærrer vejen, til de får fred.|Os afogados bloqueiam o caminho até terem paz.
Klangen kan måske holde Stemmen nede.|O som dele talvez segure a Voz lá embaixo.
Han gav Stemmen klokkens knebel.|Ele deu à Voz o badalo do sino.
Brok kan se, hvem der har smedet den.|Brok sabe dizer quem o forjou.
De leder folk i ring, så ingen når smedjen.|Eles fazem as pessoas andarem em círculos, para ninguém chegar à forja.
Han taler for Stemmen og vogter vejen.|Ele fala pela Voz e guarda o caminho.
De viser, hvad Kharn smeder dernede.|Eles mostram o que Kharn está forjando lá embaixo.
De spærrer vejen ned til Kharn.|Eles bloqueiam a descida até Kharn.
Han smeder en mund til Stemmen.|Ele está forjando uma boca para a Voz.
Du bærer knebelen. Nu vil den tale gennem dig.|Você carrega o badalo. Agora ela quer falar através de você.
Få Stemmen til at tie. Du bærer knebelen. Nu vil den tale gennem dig.|Cale a Voz. Você carrega o badalo. Agora ela quer falar através de você.
Noget ude i havet svarer Stemmen.|Algo no mar responde à Voz.
Uden lys går folk ud i vandet.|Sem luz, as pessoas entram na água.
Han holder den druknede by lukket.|Ele mantém fechada a cidade afogada.
Vandet holder de druknede fast.|A água prende os afogados.
Klangen kan få dronningen til at huske.|O som dele pode fazer a rainha lembrar.
Havet stiger, så længe hun kalder.|O mar sobe enquanto ela chama.
Solen stod ikke op i morges.|O sol não nasceu esta manhã.
Lytteren tager kun den, der er alene.|Aquele que Escuta só leva quem está sozinho.
Hun åbnede døren for det, der lytter.|Ela abriu a porta para aquilo que escuta.
Gennem dem hører den alt, hvad I siger.|Através delas, ele ouve tudo o que vocês dizem.
Uret kan få solen op igen.|O relógio pode trazer o sol de volta.
Mørket varer, så længe den lytter.|A escuridão dura enquanto ele escuta.
Døren giver sig ikke|A porta não cede
Den ser dig gennem de sorte lys. Sluk dem først|Ela vê você através das velas negras. Apague-as primeiro
Vejen er spærret|O caminho está bloqueado
Den åbner sig, når de sorte lys er slukket|Ele se abre quando as velas negras forem apagadas
Du kom op af sandet. Du er den første i syv nætter.|Você saiu da areia. Ninguém saía havia sete noites.
Jeg ringede med klokken, før jeg blev blind. Nu tier den, og noget taler gennem de døde. Vi kalder det Stemmen.|Eu tocava o sino antes de ficar cega. Agora ele se calou, e algo fala através dos mortos. Nós o chamamos de a Voz.
Den ser os gennem tre sorte lys ude på Gravmarken. Sluk dem, før den finder herind.|Ela nos vê através de três velas negras nos Campos das Tumbas. Apague-as antes que ela ache o caminho até aqui.
Hvad er der sket?|O que aconteceu?
Du rører ikke mine lys. Du slår bare. Så lærer jeg dig at kende på larmen.|Você não toca nas minhas velas. Só bate. Então vou conhecer você pelo barulho.
Vejene er åbne|Os caminhos estão abertos
Der er huler, fremmede og folk, der har brug for dig|Há cavernas, forasteiros e gente que precisa de você
Tak. Det var ikke mig, der talte. Den låner os, når vi er døde.|Obrigado. Não era eu falando. Ela nos pega emprestados quando morremos.
Den ligger under klostret. Så længe klokken ringede, kunne vi ikke høre den.|Ela está sob a abadia. Enquanto o sino tocava, não dava para ouvi-la.
Den leder efter én, der stadig trækker vejret. Den har spurgt os alle om dig.|Ela procura alguém que ainda respire. Perguntou a todos nós sobre você.
En befriet død|Um morto libertado
Tre lys, sagde hun. Hun har aldrig set dem. Det er mig, der har set hende.|Três velas, ela disse. Ela nunca as viu. Fui eu que a vi.
Den låner de dødes stemmer. Den ligger under klostret, og den leder efter dig.|Ela pega emprestadas as vozes dos mortos. Está sob a abadia, à sua procura.
Den tavse klokke|O sino calado
Edda ved porten|Edda no portão
Folk i lejren har brug for hjælp, når de tre lys er slukket.|Gente do acampamento vai precisar de ajuda quando as três velas forem apagadas.
Gå ud ad porten til Gravmarken|Saia pelo portão para os Campos das Tumbas
i hvert slag|a cada golpe
så meget kan du tåle|é o quanto você aguenta
stopper {0} % af skaden|segura {0}% do dano
{0} % af vejen til niveau {1}|{0}% do caminho até o nível {1}
{0} % af vejen til næste mesterpoint|{0}% do caminho até o próximo ponto de maestria
Fordel selv|Distribuir por conta própria
Helten bliver stærkere af sig selv, hver gang du stiger i niveau.|O herói fica mais forte por conta própria a cada nível.
Alle egenskabspoint er brugt|Todos os pontos de atributo foram usados
egenskabspoint|pontos de atributo
egenskabspoint tilbage|ponto de atributo sobrando
Tag alle point tilbage|Pegar todos os pontos de volta
+3 egenskabspoint|+3 pontos de atributo
evnepoint. Vælg en evne, der lyser|ponto de habilidade. Escolha uma habilidade que brilha
evnepoint. Vælg evner, der lyser|pontos de habilidade. Escolha habilidades que brilham
Ingen evnepoint lige nu|Nenhum ponto de habilidade agora
Ingen evnepoint lige nu. Du får ét på niveau {0}|Nenhum ponto de habilidade agora. Você ganha um no nível {0}
Forbedr for 1 point|Melhorar por 1 ponto
Lær for 1 point|Aprender por 1 ponto
Køb|Comprar
Sælg|Vender
Eliksirer|Poções
Eliksir|Poção
Dagens fund|Achado do dia
Ukendt ting|Item desconhecido
Solgt. Der kommer et nyt i morgen|Vendido. Amanhã vem outro
Du mangler {0} guld|Faltam {0} de ouro
Tasken er fuld. Sælg noget først|A bolsa está cheia. Venda algo primeiro
Køb og tag på for {0} guld|Comprar e equipar por {0} de ouro
Kun køb|Só comprar
Du ser først, hvad det er, når du har betalt. Det kan være alt fra almindeligt til legendarisk.|Você só vê o que é depois de pagar. Pode ser qualquer coisa, de comum a lendária.
Den er din. Der kommer et nyt fund i morgen.|É seu. Amanhã chega um novo achado.
Tryk på en vare for at se den. Grøn pil betyder, at den er bedre end det, du har på.|Toque em um item para vê-lo. Uma seta verde quer dizer que ele é melhor do que o que você usa.
Dagens fund er en legendarisk ting, som skifter hver dag.|O achado do dia é um item lendário que muda todo dia.
Der er nye varer, hver gang du er steget i niveau.|Há mercadorias novas toda vez que você sobe de nível.
Sælg alt skrammel for {0} guld|Vender toda a tralha por {0} de ouro
Du har intet skrammel|Você não tem tralha
Én ting.|Um item.
{0} ting.|{0} itens.
Det, der er bedre end dit eget, bliver aldrig solgt.|O que é melhor que o seu nunca é vendido.
Tasken er tom.|A bolsa está vazia.
Sælg for {0} guld|Vender por {0} de ouro
Tryk på en ting for at se den og sælge den alene. Tallet under tingen er prisen.|Toque em um item para vê-lo e vendê-lo sozinho. O número embaixo é o preço.
Når du sælger udstyr, får du også lidt jernstøv, som Brok bruger i smedjen.|Vender equipamento também dá um pouco de pó de ferro, que Brok usa na ferraria.
Giver {0} % af dit liv og {1} % af din mana med det samme.|Devolve na hora {0}% da sua vida e {1}% da sua mana.
Dit bælte|Seu cinto
Bæltet er fyldt.|O cinto está cheio.
Fyld bæltet for {0} guld|Encher o cinto por {0} de ouro
Køb {0} for {1} guld|Comprar {0} por {1} de ouro
Her gør dit guld dig stærkere. Vælg dit yndlingsudstyr.|Aqui seu ouro deixa você mais forte. Escolha seu equipamento favorito.
Akt {0}|Ato {0}
Akt {0}: {1}|Ato {0}: {1}
Mere at finde|Mais para descobrir
Der er nu fremmede og hemmeligheder i {0}|Agora há forasteiros e segredos em {0}
De druknede|Os afogados
Den lange nat|A longa noite
Stemmen er tavs. Nu stiger havet, og noget derude leder efter den.|A Voz se calou. Agora o mar sobe, e algo lá fora a procura.
Havet har lagt sig. Men i morges stod solen ikke op.|O mar se acalmou. Mas esta manhã o sol não nasceu.
De døde herude taler alle med den samme stemme.|Os mortos daqui falam todos com a mesma voz.
Munkene ringede med klokken her. Nu er den tavs, og abbeden lukker ingen ind.|Aqui os monges tocavam o sino. Agora ele está calado, e o abade não deixa ninguém entrar.
Noget har lagt æg under det gamle kapel.|Algo pôs ovos sob a velha capela.
Stemmen får folk til at gå i ring herude. Smedjen ligger på den anden side.|Aqui a Voz faz as pessoas andarem em círculos. A forja fica do outro lado.
En konge ligger begravet her. Han ligger bare ikke stille.|Aqui jaz um rei. Só que não fica quieto.
Ingen historie og ingen bund. Gå, så langt du tør.|Sem história e sem fundo. Vá até onde tiver coragem.
Her løb smedjen over. Porten ned til Kharn er for enden af vejen.|Aqui a forja transbordou. O portão que desce até Kharn fica no fim do caminho.
Glasset husker alle, der går forbi. Også dig.|O vidro se lembra de todos que passam. De você também.
Brok og Kharns gamle smedje. I bunden smeder Kharn en mund til Stemmen.|A velha forja de Brok e Kharn. Lá no fundo, Kharn forja uma boca para a Voz.
Her ligger Stemmen. Den vil tale gennem den knebel, du bærer.|Aqui jaz a Voz. Ela quer falar através do badalo que você carrega.
Havet stiger hver nat, og de druknede går i land.|O mar sobe toda noite, e os afogados vêm à terra.
Skibet sank for længe siden. Kaptajnen har ikke opdaget det.|O navio afundou há muito tempo. O capitão não percebeu.
Byen lå på havets bund. Dronning Ysra har løftet den op for at lede efter Stemmen.|A cidade ficava no fundo do mar. A rainha Ysra a ergueu para procurar a Voz.
Her er nat hele døgnet. Det, der lytter, tager dem, der går alene.|Aqui é noite o dia inteiro. O que escuta leva quem anda sozinho.
Flokken kommer herfra. Den største er stadig kun en unge.|A matilha vem daqui. O maior ainda é só um filhote.
Øverst bor Lytteren. Den hører alt, hvad du siger.|No alto mora Aquele que Escuta. Ele ouve tudo o que você diz.
Her synger fuglene stadig. Ingen har fortalt dem om Stemmen.|Aqui os pássaros ainda cantam. Ninguém contou a eles sobre a Voz.
Under den ældste eg gror der noget, som ikke er et træ.|Sob o carvalho mais velho cresce algo que não é uma árvore.
Mosen giver aldrig noget tilbage. Men den husker det hele.|O pântano nunca devolve nada. Mas se lembra de tudo.
Kroen sank en vinternat. Gæsterne sidder her endnu og venter på maden.|A estalagem afundou em uma noite de inverno. Os hóspedes ainda estão sentados, esperando a comida.
Sandet dækkede en by, et folk og en sol. Solen brænder stadig dernede.|A areia cobriu uma cidade, um povo e um sol. O sol ainda queima lá embaixo.
Trappen går ned, og varmen kommer nedefra.|A escada desce, e o calor vem de baixo.
Alle døre er låst indefra. Ingen svarer, når du banker.|Todas as portas estão trancadas por dentro. Ninguém responde quando você bate.
Borgmesteren holder stadig møde. Første punkt er dig.|O prefeito ainda está em reunião. O primeiro assunto é você.
Stien er smal, og bjerget lytter. Træd varsomt.|A trilha é estreita, e a montanha escuta. Pise de leve.
Hver krystal holder på en tone. Nogen er begyndt at slå dem i stykker.|Cada cristal guarda uma nota. Alguém começou a quebrá-los.
Det store sand|O Grande Areal
Et hav uden vand.|Um mar sem água.
Det begravede soltempel|O Templo do Sol Soterrado
De svøbtes sal|O Salão dos Amortalhados
Solens grav|O Túmulo do Sol
Sandsvøbt|Amortalhado de areia
Skarabæ|Escaravelho
Solpræst|Sacerdote do sol
Sandgolem|Golem de areia
Solkongen Amrek|Amrek, o Rei Sol
Skorpionens hul|O Buraco do Escorpião
Den tørre brønd|O Poço Seco
Karavanens sidste nat|A Última Noite da Caravana
I har glemt mit navn. Solen har ikke.|Vocês esqueceram meu nome. O sol não.
Hvem lukker nat ind i min grav?|Quem deixa a noite entrar no meu túmulo?
Amrek lod sig begrave med solen, så ingen andre kunne få den.|Amrek mandou que o enterrassem com o sol, para ninguém mais poder tê-lo.
Strålerne går i lige linjer. Stil dig mellem dem.|Os raios vão em linha reta. Fique entre eles.
Karavanen|A caravana
Min bror førte en karavane ind i sandet med tre vandsække og alt for godt humør. Find det, der er tilbage. Jeg vil helst vide det.|Meu irmão levou uma caravana para a areia com três odres de água e bom humor demais. Ache o que sobrou. Prefiro saber.
En vandsæk|Um odre de água
Find karavanens vandsække|Encontre os odres da caravana
De var tomme. Så nåede de da at drikke. Tak.|Estavam vazios. Então pelo menos eles beberam. Obrigado.
Solens guld|O ouro do sol
En konge dernede gik i graven med solen på hovedet. Det er ikke guld. Det er noget, der er varmere. Jeg vil se, om han kan undvære den.|Lá embaixo um rei foi para o túmulo com o sol na cabeça. Não é ouro. É algo mais quente. Quero ver se ele pode abrir mão disso.
Gravens vogter|Guardião do túmulo
Se, den gløder stadig. Den må du have med i essen.|Olhe, ainda está em brasa. Isso vai para a forja.
Et kryds på Det store sand|Um X no Grande Areal
Sangskoven|A Floresta Cantante
Et sted, ingen har nået at slå ihjel.|Um lugar que ninguém teve tempo de matar.
Løvkryb|Rastejador das folhas
Rodskytte|Arqueiro de raiz
Skovånd|Espírito da floresta
Barktrold|Troll de casca
Under den syngende eg|Sob o Carvalho Cantante
Grævlingens stue|A Sala do Texugo
Den hule stamme|O Tronco Oco
Blomsterregn|Chuva de flores
Den ældste rod|A Raiz Mais Velha
Rodgangene|Os Túneis de Raízes
Hjertet under egen|O Coração sob o Carvalho
Rodkongen|O Rei das Raízes
I hugger, og jeg gror. Sådan har det altid været.|Vocês cortam, e eu cresço. Sempre foi assim.
Hvem træder på mine rødder?|Quem pisa nas minhas raízes?
Han var en eg, til nogen begravede en krone under ham.|Era um carvalho até alguém enterrar uma coroa embaixo dele.
Rødderne kommer op dér, hvor du står. Bliv ved med at flytte dig.|As raízes saem onde você está. Não pare de se mover.
Tre urter|Três ervas
Jeg troede, urterne var væk for altid. Men når de gror et sted endnu, vil jeg have dem i min gryde. Tre slags. Du kan kende dem på, at de er grønne.|Achei que as ervas tinham sumido para sempre. Mas, se ainda crescem em algum lugar, quero todas na minha panela. Três tipos. Dá para reconhecer porque são verdes.
En sjælden urt|Uma erva rara
Pluk tre sjældne urter|Colha três ervas raras
De dufter af før. Sæt dig lidt, så får du den første skål.|Têm cheiro de antigamente. Sente-se um pouco e a primeira tigela é sua.
Den, der tier|Aquele que se cala
Hele skoven synger, undtagen ét sted. Dér går en trold, og hvor den går, holder fuglene op. Jeg kan ikke lide stilhed længere. Ikke den slags.|A floresta inteira canta, menos em um lugar. Lá anda um troll e, por onde ele passa, os pássaros param. Não gosto mais de silêncio. Não desse tipo.
Den tavse trold|O Troll Calado
Hør. Nu synger de igen. Tak.|Ouça. Voltaram a cantar. Obrigado.
Et kryds på Sangskoven|Um X na Floresta Cantante
Tågemosen|O Pântano da Névoa
Den giver aldrig noget tilbage.|Nunca devolve nada.
Mosefolk|Povo do pântano
Mudderklo|Garra de lama
Lygtemand|Fogo-fátuo
Muddergolem|Golem de lama
Tørvegraverens hul|O Buraco do Turfeiro
Den kolde kælder|O Porão Frio
Under pilen|Sob o Salgueiro
Mosetåge|Névoa do pântano
Den sunkne kro|A Estalagem Afundada
Kroen sank en vinternat. Gæsterne sidder her endnu.|A estalagem afundou em uma noite de inverno. Os hóspedes ainda estão sentados.
Skænkestuen|A Taberna
Vinkælderen|A Adega
Krofatter Muld|O taberneiro Húmus
Sidste omgang! Døren er låst!|Última rodada! A porta está trancada!
En gæst! Sæt dig. Vi lukker aldrig.|Um hóspede! Sente-se. Nós nunca fechamos.
Han skænkede videre, da vandet nåede knæene. Og da det nåede loftet.|Continuou servindo quando a água chegou aos joelhos. E quando chegou ao teto.
Når han råber sidste omgang, kaster han med alt. Hold dig i bevægelse.|Quando ele anuncia a última rodada, joga tudo. Não pare de se mover.
Tønderne fra kroen|Os barris da estalagem
Der lå en kro ude i mosen med det bedste øl i syv sogne. Kroen er sunket. Øl flyder. Find tre tønder, så spørger jeg ikke, hvor de har ligget.|No pântano havia uma estalagem com a melhor cerveja de sete paróquias. A estalagem afundou. Cerveja boia. Ache três barris e eu não pergunto onde eles estavam.
En tønde med segl|Um barril lacrado
Find tre tønder fra kroen|Encontre três barris da estalagem
Den smager af mose. Nej. Den smager af før. Skål.|Tem gosto de pântano. Não. Tem gosto de antigamente. Saúde.
Lyset, der lokker|A luz que atrai
Alle, der er gået vild i mosen, fulgte et lys. Det er det samme lys hver gang. Sluk det, så folk kan nøjes med at gå vild af sig selv.|Todos que se perderam no pântano seguiram uma luz. É sempre a mesma luz. Apague-a, para as pessoas se perderem por conta própria.
Det gamle lygteskær|O Velho Clarão
Så er det mørkt derude. Det er bedre end den slags lys.|Então está escuro lá fora. Melhor isso que esse tipo de luz.
Et kryds på Tågemosen|Um X no Pântano da Névoa
Krystaltinderne|Os Picos de Cristal
Så højt oppe hører man sig selv.|Tão alto assim, a gente ouve a si mesmo.
Klippeulv|Lobo dos penhascos
Krystalkryb|Rastejador de cristal
Tonepræst|Sacerdote do tom
Krystalgolem|Golem de cristal
Ørnens sprække|A Fresta da Águia
Den blå åre|O Veio Azul
Minearbejdernes hvil|O Descanso dos Mineiros
Krystalstøv|Pó de cristal
Den syngende grotte|A Gruta Cantante
Hver krystal holder på en tone.|Cada cristal guarda uma nota.
Drypstenshallen|O Salão das Estalactites
Den dybe tone|A Nota Grave
Stenklangen|O Carrilhão de Pedra
Hør, hvor smukt I går i stykker.|Ouçam como vocês se quebram bonito.
Én tone til. Den sidste.|Mais uma nota. A última.
Stille. Den er næsten ren.|Silêncio. Está quase pura.
Han slog krystallerne i stykker for at finde den ene tone, der kunne overdøve Stemmen.|Quebrou os cristais para achar a única nota capaz de abafar a Voz.
Han slår skiftevis tæt på sig og langt fra sig. Lyt efter takten.|Ele bate ora perto, ora longe. Escute o ritmo.
Tre rene toner|Três notas puras
Klokkerne i lejren lyder forkert efter alt det her. Der gror krystaller på tinderne, og hver af dem holder på en tone. Hent mig tre, der er rene. Du kan høre det. Alle kan høre det.|Depois de tudo isso, os sinos do acampamento soam errado. Nos picos crescem cristais, e cada um guarda uma nota. Traga três que sejam puros. Dá para ouvir. Todo mundo ouve.
En ren krystal|Um cristal puro
Find tre rene krystaller|Encontre três cristais puros
Hør. Sådan lød morgenen, da jeg var barn.|Ouça. Era assim que a manhã soava quando eu era criança.
Den hårdeste sten|A pedra mais dura
Jeg har slået på alt, der kan slås på. Nu siger de, at der går en golem rundt deroppe af noget, ingen hammer bider på. Jeg vil have et stykke. Et stort.|Já bati em tudo o que dá para bater. Agora dizem que lá em cima anda um golem feito de algo que martelo nenhum arranha. Quero um pedaço. Um grande.
Den ubrudte|O Inquebrado
Hammeren sprang. Endelig noget, der gider kæmpe imod.|O martelo rachou. Enfim algo que revida.
Et kryds på Krystaltinderne|Um X nos Picos de Cristal
Ildpladsen|A Fogueira
Torvet|A Praça
Smedjen|A Ferraria
Våben og rustning|Armas e armadura
Teltene|As Tendas
Venner og hvile|Amigos e descanso
Mindelunden|O Bosque da Memória
Støtter og sejre|Estátuas e vitórias
Øvepladsen|O Pátio de Treino
Prøv dine evner|Teste suas habilidades
Et skår af klokken, han døde ved.|Um caco do sino ao lado do qual ele morreu.
Hammeren er stadig varm.|O martelo ainda está quente.
Stenen er tavs. Man lytter alligevel.|A pedra se cala. A gente escuta mesmo assim.
Den mindste af klokkerne fra dens kæde.|O menor dos sinos da corrente dele.
Den er skåret over. Den spirer.|Foi cortada ao meio. Está brotando.
Et stykke af kronen. Det drypper ikke mere.|Um pedaço da coroa. Não pinga mais.
Lad ham ligge denne gang.|Desta vez, deixe-o descansar.
Skibet, som han huskede det.|O navio, como ele se lembrava.
Havet lukkede sig om den.|O mar se fechou sobre ela.
En mælketand.|Um dente de leite.
Tal frit.|Fale à vontade.
Solen står op uden ham nu.|O sol agora nasce sem ele.
Fuglene synger over ham.|Os pássaros cantam sobre ele.
Der er lukket.|Está fechado.
Mødet er hævet.|A reunião está encerrada.
Bank på den. Den synger.|Bata nele de leve. Ele canta.
Bager|Padeiro
Brødet er fra i går. Jeg er fra i forgårs.|O pão é de ontem. Eu sou de anteontem.
Tag et. Du ser tynd ud under alt det jern.|Pegue um. Você parece só osso debaixo de tanto ferro.
Mel, salt og aske. Mest mel.|Farinha, sal e cinza. Mais farinha.
Øver sig|Treinando
Hundrede slag om dagen. Jeg er nået til elleve.|Cem golpes por dia. Estou no onze.
Dukken fører. Men kun lidt.|O boneco está ganhando. Mas por pouco.
Vil du prøve banen? Jeg skal nok kigge væk.|Quer testar o pátio? Eu olho para o outro lado.
Leger|Brincando
Du kan ikke fange mig!|Você não me pega!
Jeg er Klokkekolossen! Bom! Bom!|Eu sou o Colosso do Sino! Bum! Bum!
Er det et rigtigt sværd?|É uma espada de verdade?
Tove siger, at jeg må få en bue, når jeg er ti.|Tove diz que vou ganhar um arco quando fizer dez anos.
Har du set en drage?|Você já viu um dragão?
Hunden sover i min seng.|O cachorro dorme na minha cama.
Falsk alarm!|Alarme falso!
Hvem ringer?|Quem está tocando?
Er de her? Er de her nu?|Eles estão aqui? Já estão aqui?
Ti stille med den klokke!|Silêncio com esse sino!
En tom bod|Uma banca vazia
Et tomt lager|Um depósito vazio
Et tomt bord|Uma mesa vazia
Ingen er flyttet ind endnu|Ninguém se mudou ainda
Tørrede urter hænger der endnu. Hende, der kendte dem, kom aldrig frem til lejren.|Ainda há ervas secas penduradas. A mulher que as conhecia nunca chegou ao acampamento.
Tre kroge til nøgler, og ingen nøgler. En gammel mand skulle have passet på det her.|Três ganchos para chaves, e nenhuma chave. Um velho deveria cuidar disto.
Et halvt kort er ridset i bordet. Resten har kortmageren taget med sig ud i landet.|Há meio mapa riscado na mesa. A cartógrafa levou o resto para as terras lá fora.
En tom sokkel|Um pedestal vazio
Den venter på nogen|Está à espera de alguém
Slået af dig|Derrotado por você
Navnet er ikke hugget endnu.|O nome ainda não foi gravado.
Opslagstavlen|O quadro de avisos
Se dine opgaver|Ver suas missões
Portklokken|O sino do portão
Ring med den|Tocar
Ønskebrønden|O poço dos desejos
Kast guld i den|Jogar ouro
Se ud over Askedalen|Olhar o Vale das Cinzas
En løs sten|Uma pedra solta
Der er hult bag den|Soa oco atrás dela
En glemt kiste|Um baú esquecido
Låget står på klem|A tampa está entreaberta
Klø ham bag øret|Coçar atrás da orelha dele
kan lide dig nu|agora gosta de você
logrer|abana o rabo
Vaks|Rusty
Lad være|Deixar quieto
Brønden hørte dig|O poço ouviu você
Hvad ønskede du dig? Jeg hørte det ikke helt.|O que você pediu? Não ouvi direito.
Bag stenen lå en seddel: "Til den, der bliver længere end jeg."|Atrás da pedra havia um bilhete: "Para quem ficar mais tempo do que eu."
Den kiste har jeg ledt efter i to år. Behold det, der var i.|Procuro esse baú há dois anos. Fique com o que havia dentro.
Askeklostret. Der er lys i et enkelt vindue. Nogen er flyttet ind igen.|A Abadia das Cinzas. Há luz em uma única janela. Alguém voltou a morar lá.
Askeklostret. Tårnet er tomt, og alligevel lytter man efter klokken.|A Abadia das Cinzas. A torre está vazia, e mesmo assim a gente espera ouvir o sino.
+{0} % held med fund i fem minutter|+{0}% de sorte nos achados por cinco minutos
Vindeby|Vila do Vento
Alle døre er låst indefra.|Todas as portas estão trancadas por dentro.
Bortløben byboer|Morador perdido
Nattevægter|Vigia noturno
Sodkryb|Rastejador de fuligem
Husånd|Fantasma da casa
Klokkesvend|Ajudante de sineiro
Bagerens kælder|O Porão do Padeiro
Den tomme smedje|A Ferraria Vazia
Under apoteket|Sob a Botica
Vindeby rådhus|A Prefeitura da Vila do Vento
Borgmesteren holder stadig møde.|O prefeito ainda está em reunião.
Arkivet|O Arquivo
Mødesalen|A Sala de Reuniões
Borgmester Tavs|O prefeito Calado
Punkt to: Den fremmede er vedtaget væk.|Item dois: fica aprovada a remoção do forasteiro.
Eventuelt! Er der nogen, der har noget til eventuelt?|Assuntos gerais! Alguém tem algo para assuntos gerais?
Mødet er sat. Første punkt er dig.|A reunião está aberta. O primeiro assunto é você.
Han lod byen stemme om, hvorvidt den skulle høre Stemmen. Der var ingen stemmer imod.|Ele fez a cidade votar se deveria ouvir a Voz. Não houve voto contra.
Han følger dagsordenen. Når han banker i bordet, skal du ud til siden.|Ele segue a pauta. Quando bater na mesa, saia para o lado.
Post til Vindeby|Correio para a Vila do Vento
Jeg har båret breve til Vindeby i tyve år. De tre sidste nåede jeg ikke at hente. Kasserne står der sikkert endnu. Nogen skal læse dem, selv om det er for sent.|Levei cartas para a Vila do Vento por vinte anos. As três últimas não deu tempo de buscar. As caixas com certeza ainda estão lá. Alguém tem que ler, mesmo que seja tarde demais.
En postkasse|Uma caixa de correio
Tøm tre postkasser|Esvazie três caixas de correio
"Kom hjem, når du kan." Alle tre. Så læser jeg dem højt i aften.|"Volte para casa quando puder." As três. Então vou lê-las em voz alta esta noite.
Den sidste vagt|A última vigília
Vindeby havde en vægter, der råbte timerne. Han råber dem stadig. Men han går i ring, og hver gang han råber, forsvinder der et lys i et vindue. Lad ham få fri.|A Vila do Vento tinha um vigia que gritava as horas. Ele ainda grita. Mas anda em círculos e, a cada grito, some uma luz de uma janela. Deixe-o descansar.
Vægteren, der aldrig fik fri|O Vigia sem Folga
Klokken er mange, og alt er vel. Sådan sagde han det, da jeg var dreng.|É tarde, e tudo está bem. Era assim que ele dizia quando eu era menino.
Et kryds på Vindeby|Um X na Vila do Vento
Du er solskoldet. Midt om natten.|O sol queimou você. No meio da noite.
Så solen er fri igen? Den må gerne vente til i morgen.|Então o sol está livre de novo? Pode esperar até amanhã.
Der er sand i din rygsæk. Og i min suppe.|Tem areia na sua mochila. E na minha sopa.
Fuglene kom forbi i morges. De sang noget nyt.|Os pássaros passaram por aqui esta manhã. Cantavam algo novo.
Du har blade i håret. Lad dem sidde.|Você tem folhas no cabelo. Deixe aí.
En eg med krone på. Jeg har set dummere konger.|Um carvalho com coroa. Já vi reis mais burros.
Du lugter af mose og gammelt øl.|Você cheira a pântano e cerveja velha.
Så er regningen endelig betalt.|Então a conta enfim está paga.
Lukketid. Det var også på tide.|Hora de fechar. Já não era sem tempo.
Det var det møde. Endelig.|Acabou a reunião. Finalmente.
Der er lys i et vindue i Vindeby. Et rigtigt et.|Tem luz em uma janela da Vila do Vento. De verdade.
Ingen stemte imod dig, vel?|Ninguém votou contra você, né?
Det ringer for mine ører. Men det er en god tone.|Meus ouvidos estão zumbindo. Mas é uma nota boa.
Bjerget er holdt op med at lytte. Det synger bare.|A montanha parou de escutar. Só canta.
Han ledte efter én tone. Du gav ham den.|Ele procurava uma única nota. Você deu a ele.
Kom væk, når gulvet bliver rødt|Saia quando o chão ficar vermelho
Nye evner|Novas habilidades
Hvert niveau giver et point til en evne|Cada nível dá um ponto para uma habilidade
Ultimativ evne|Habilidade suprema
Den fyldes, når du slår. Nu er den klar|Ela enche quando você ataca. Agora está pronta
Smeden i lejren gør dit udstyr stærkere for guld|O ferreiro do acampamento reforça seu equipamento em troca de ouro
Parade|Aparar
Tryk lige før et slag, så vakler fjenden|Toque logo antes de um golpe, e o inimigo cambaleia
Sæt dem i huller i dit udstyr. Her er den første|Engaste-as nos engastes do seu equipamento. Aqui está a primeira
Monsterbogen|O bestiário
Den husker alt, du fælder. Se under Opgaver|Ele lembra tudo o que você derrota. Veja em Missões
Ylva har fået noget sjældent hjem i lejren|Ylva recebeu algo raro no acampamento
To runer i det rigtige udstyr bliver til et ord. Spørg Brok|Duas runas no equipamento certo viram uma palavra. Pergunte a Brok
Skikkelser|Formas
Fæld nok af en slags, så kan du blive til den. Se under Evner|Derrote bastantes de uma espécie e você poderá virar um deles. Veja em Habilidades
Broks bog|O livro de Brok
Han kan flytte kraften fra en legendarisk ting til en anden|Ele pode passar o poder de um item lendário para outro
Brok kan nu lave udstyr til dig fra bunden|Brok agora pode forjar equipamento para você do zero
Tove har tre etager til dig, og de er nye hver dag|Tove tem três andares para você, e são novos todo dia
Essen er kold. Sluk et af de sorte lys derude, så tænder jeg den for dig.|A forja está fria. Apague uma das velas negras lá fora e eu a acendo para você.
Åbn alt nu|Abrir tudo agora
Alt er åbent|Tudo está aberto
Ramt af {0}|Atingido por: {0}
et skud|um disparo
noget på gulvet|algo no chão
noget rødt på gulvet|algo vermelho no chão
Du havde stadig 1 eliksir|Você ainda tinha 1 poção
Du havde stadig {0} eliksirer|Você ainda tinha {0} poções
Rul væk fra ringen|Role para fora do círculo
Brug din evne, når der er mange|Use sua habilidade quando houver muitos
Hør, hvad Edda vil dig|Ouça o que Edda quer
Din evne slår hårdere end et slag. Den koster mana, det lilla|Sua habilidade bate mais forte que um golpe. Ela custa mana, a barra roxa
Gå ud af den røde ring. Bagefter er den åben|Saia do círculo vermelho. Depois ele fica exposto
Gå først ud af ringen og så ind til den igen|Primeiro saia do círculo, depois volte para perto
Gå helt ind til den, og løb så ud|Chegue bem perto e depois corra
Ringen vokser. Følg efter den indad|O círculo cresce. Siga-o para dentro
Stil dig mellem de røde streger|Fique entre as linhas vermelhas
Gå om bag den, når den løfter armen|Vá para trás dele quando ele erguer o braço
Gå om bag den, når den krummer sig|Vá para trás dele quando ele se encolher
Gå helt ind til den. Inderst rammer den ikke|Chegue bem perto. Ali ele não acerta você
Løb væk fra den, til begge ringe er brugt|Corra até os dois círculos acabarem
Gå til siden. Løber den ind i en mur, er den åben|Saia para o lado. Se bater em uma parede, ele fica exposto
Gå til siden to gange. Den kommer igen|Saia para o lado duas vezes. Ele volta
Gå til siden, når stregen kommer|Saia para o lado quando a linha aparecer
Gå ud af ringen. Dér lander den|Saia do círculo. É ali que ele cai
Kuglerne følger dig. Rul forbi dem|Os orbes seguem você. Role e passe por eles
Bliv ved med at gå, så rammer det ikke|Continue andando e não vai acertar
Bliv ved med at gå, til det holder op|Continue andando até parar
Stil dig mellem strålerne, og flyt dig så ét skridt|Fique entre os raios e depois dê um passo
Stil dig mellem strålerne, og følg dem rundt|Fique entre os raios e gire com eles
To af dem er billeder. De falder for ét slag|Dois deles são imagens. Caem com um só golpe
Løb ind i lyset. Kun dér er du i sikkerhed|Corra para a luz. Só ali é seguro
Løb væk, til den holder op med at snurre|Corra até ele parar de girar
Han dukker op bag dig. Gå ud af ringen, og slå så|Ele aparece atrás de você. Saia do círculo e então ataque
Død munk|Monge morto
Hun lander, hvor du står. Gå ud af ringen, og bliv ved med at gå|Ela cai onde você está. Saia do círculo e continue andando
Gå ud af ringen, og bliv væk, til frosten har bredt sig|Saia do círculo e fique longe até o gelo se espalhar
Gå ud af ringen, og bliv ved med at gå. Rødderne følger efter|Saia do círculo e continue andando. As raízes seguem você
Krusene falder, hvor du står. Bliv ved med at gå|As canecas caem onde você está. Continue andando
Nyklækket unge|Filhote recém-nascido
Halds vagt|Guarda de Hald
Stamgæst|Freguês
Fæld dem, den kalder på, først|Derrote primeiro os que ele chama
Ild og fælder gør ondt, så længe du står i dem|Fogo e armadilhas machucam enquanto você está neles
Gå til siden, når nogen sigter på dig|Saia para o lado quando alguém mirar em você
Rødt på gulvet betyder flyt dig, før ringen er fuld|Vermelho no chão quer dizer: saia antes de o círculo encher
Lok dem til dig få ad gangen, så de ikke står om dig|Atraia poucos por vez, para que não cerquem você
Et segl i {0} kan brydes nu|Já dá para quebrar um selo em {0}
Kisten i {0} kan åbnes nu|Já dá para abrir o baú de {0}
Et segl er brudt|Um selo se quebrou
Forseglet kiste|Baú selado
Seglet brydes, når du er niveau {0}|O selo se quebra quando você chegar ao nível {0}
Seglet brydes, når {0} er faldet|O selo se quebra quando {0} cair
Du har råd til et bedre våben hos Brok|Você pode comprar uma arma melhor com Brok
{0} guld til et bedre våben|{0} de ouro para uma arma melhor
{0} på næste niveau|{0} no próximo nível
Ny evne|Nova habilidade
{0} % til niveau {1}|{0}% para o nível {1}
1 drab til en ny skikkelse|Mais 1 inimigo para uma nova forma
{0} drab til en ny skikkelse|Mais {0} inimigos para uma nova forma
Dit udstyr og dit niveau beholder du.|Você mantém seu equipamento e seu nível.
Prøver du igen, starter du lige uden for bossens rum.|Se tentar de novo, você começa logo fora da sala do chefe.
Knoglelejren|O Acampamento de Ossos
De døde har slået lejr og venter på nogen|Os mortos acamparam e esperam alguém
Hængetræet|A Árvore dos Enforcados
Én af dem hænger der ikke mere|Um deles não está mais pendurado
Klokkerens tårn|A Torre do Sineiro
Klokken er væk. Vogteren blev|O sino sumiu. O guardião ficou
Offerstenen|A Pedra das Oferendas
Nogen ligger bundet og er stadig i live|Alguém está amarrado e ainda vive
Der er en vej ned under stenene|Há um caminho para baixo sob as pedras
Du har fundet alle stederne|Você encontrou todos os lugares
Lykkehjulet|A Roda da Fortuna
Skæve Sune|Sune, o Torto
Skæve Sune i lejren lader dig satse guld. Det er svært at vinde|No acampamento, Sune, o Torto, deixa você apostar ouro. É difícil ganhar
Hjulet er ikke smurt endnu. Kom igen, når du har noget at tabe.|A roda ainda não foi engraxada. Volte quando tiver algo a perder.
Én tur til. Det siger de alle sammen.|Só mais uma. É o que todos dizem.
Hjulet er ærligt. Det er mere, end man kan sige om mig.|A roda é honesta. É mais do que se pode dizer de mim.
Tomt. Hjulet er ærligt. Det er bare ikke venligt.|Vazio. A roda é honesta. Só não é gentil.
Næsten. Det hedder også ingenting.|Quase. É outro jeito de dizer nada.
Tak for guldet. Det er i gode hænder.|Obrigado pelo ouro. Está em boas mãos.
Ingenting. Jeg har set det ske for bedre folk.|Nada. Já vi acontecer com gente melhor.
Se dér. Det kunne jeg have brugt selv.|Olha só. Eu bem que precisava disso.
Et held. Gå nu, mens du er foran.|Que sorte. Vá embora enquanto está ganhando.
Hjulet kan lide dig. Jeg er mere i tvivl.|A roda gosta de você. Eu já não sei.
Den store. Jeg har ikke set den falde i årevis. Tag den, før jeg fortryder.|O prêmio grande. Faz anos que não o vejo sair. Pegue antes que eu me arrependa.
Hjulet drejer|A roda está girando
Hvert felt har samme chance. De mørke felter er tomme.|Cada casa tem a mesma chance. As escuras estão vazias.
Stop hjulet|Parar a roda
Drej for {0} guld|Girar por {0} de ouro
Den store præmie|O prêmio grande
Du vandt|Você ganhou
Du fik indsatsen igen|Você recebeu a aposta de volta
Indsats|Aposta
Lille|Pequena
Stor|Grande
Ting fra et sæt|Item de conjunto
Legendarisk ting|Item lendário
Sjælden ting|Item raro
Magisk ting|Item mágico
Ingenting|Nada
Rune|Runa
Den tabte last|A Carga Perdida
Kuskene løb. Kasserne blev|Os cocheiros fugiram. As caixas ficaram
Den stille grav|O Túmulo Silencioso
Her er der ingen, der følger efter dig|Aqui ninguém segue você
Tag til {0}|Ir para {0}
1 opgave er lagt til side, til der er plads|1 missão deixada de lado até haver espaço
{0} opgaver er lagt til side, til der er plads|{0} missões deixadas de lado até haver espaço
Tilbage på listen|De volta à lista
Opgaven er klaret|Missão concluída
vejen til {0}|o caminho para {0}
{0} flytter ind i lejren|{0} vem morar no acampamento
Et sendebud|Um mensageiro
Hør budskabet|Ouvir a mensagem
Et lig med en seddel|Um cadáver com um bilhete
Seddel fra {0}|Bilhete de {0}
Bud fra {0}|Mensagem de {0}
Hjælp mig først! De er her stadig!|Me ajude primeiro! Eles ainda estão aqui!
Jeg finder selv hjem herfra.|Daqui eu sei voltar para casa.
{0} er varm og tungere, end den ser ud. Hvad gør du med den?|{0}: quente e mais pesado do que parece. O que você vai fazer com isso?
Du følger den nu|Você está seguindo esta missão agora
Følg|Seguir
Læg til side|Deixar de lado
Tag frem|Retomar
Byt ind|Trocar
{0} af {1} aktive|{0} de {1} ativas
Der er fuldt. Historien tæller med som én af de tre. Når en af dem er klaret, dukker den næste op ude i verden.|A lista está cheia. A história conta como uma das três. Quando uma termina, a próxima aparece pelo mundo.
Der er fuldt. Når en af dem er klaret, dukker den næste op ude i verden.|A lista está cheia. Quando uma termina, a próxima aparece pelo mundo.
De husker, hvor langt du er nået. Bytter du en ind, bliver {0} lagt til side.|Elas lembram até onde você chegou. Se retomar uma, esta fica de lado: {0}.
Lagt til side|Deixada de lado
De husker, hvor langt du er nået.|Elas lembram até onde você chegou.
Du har ingen opgaver lige nu. Folk i lejren har brug for hjælp, når de tre lys er slukket.|Você não tem missões agora. Gente do acampamento vai precisar de ajuda quando as três velas forem apagadas.
Vips|Vips
Sværhed|Dificuldade
Lærke|Lærke
Du har ingen opgaver lige nu. Folk med et udråbstegn i lejren har brug for hjælp, og ude i verden dukker der nye op.|Você não tem missões agora. Quem tem um ponto de exclamação no acampamento precisa de ajuda, e novas missões aparecem pelo mundo.
Befri {0}|Liberte {0}
Urtekonen|A herbalista
Sigrid gik ud efter urter og kom ikke hjem. De døde på Gravmarken har taget hende. Vi kunne bruge hende her i lejren.|Sigrid saiu para colher ervas e não voltou. Os mortos dos Campos das Tumbas a pegaram. Ela seria útil aqui no acampamento.
Så er der endelig nogen, der kan koge andet end vand.|Enfim alguém que sabe ferver mais do que água.
Manden med nøglerne|O homem das chaves
Gamle Ib har passet på alles kister i fyrre år. Nu sidder han fast i Den døde skov. Hent ham, før han giver nøglerne fra sig.|O velho Ib cuidou dos baús de todos por quarenta anos. Agora está preso na Floresta Morta. Traga-o antes que ele entregue as chaves.
Han talte nøglerne to gange. De var der alle.|Ele contou as chaves duas vezes. Estavam todas lá.
Kortmageren|A cartógrafa
Vigga tegner kort over Slaggemarken. Jeg har ikke fået et i tre uger. Det ligner hende ikke. Find hende.|Vigga desenha mapas dos Campos de Escória. Faz três semanas que não recebo nenhum. Isso não é típico dela. Encontre-a.
Hun er allerede i gang med et nyt.|Ela já começou outro.
Fire mod én|Quatro contra um
Kåre skylder mig en jagt. Han gik ind på Vandfaldsbroen og kom ikke ud. Få ham med hjem.|Kåre me deve uma caçada. Ele entrou na Ponte das Cachoeiras e não saiu. Traga-o para casa.
Han siger, at han havde styr på det. Det havde han ikke.|Ele diz que estava tudo sob controle. Não estava.
Stenhuggeren|O canteiro
Odd huggede vores helgener. Nu holder de ham i Klagegangen og vil have et andet ansigt. Få ham ud.|Odd esculpiu nossos santos. Agora o prendem na Galeria dos Lamentos e querem outro rosto. Tire-o de lá.
Han ser på stenene igen. Det er et godt tegn.|Ele voltou a olhar para as pedras. É um bom sinal.
Liv synger, så man glemmer mørket. Hun sidder på Slaggebroerne og tier, fordi Stemmen beder hende synge. Hent hende hjem.|Liv canta até a gente esquecer a escuridão. Ela está nas Pontes de Escória e se cala, porque a Voz pede que cante. Traga-a para casa.
Hør. Hun synger. Det er længe siden, her lød sådan.|Ouça. Ela está cantando. Fazia tempo que aqui não soava assim.
Kulsviernes lejr|O Acampamento dos Carvoeiros
Milerne ryger endnu. Folkene gør ikke|Os fornos ainda fumegam. As pessoas, não
Kongeegen|O Carvalho Rei
Den døde sidst. Noget bor i den|Morreu por último. Algo mora nele
Skovridertårnet|A Torre do Guarda-Florestal
Han så det komme. Det hjalp ikke|Ele viu chegando. Não adiantou
Ulvegraven|O Fosso dos Lobos
Nogen faldt i. Nogen råber|Alguém caiu lá dentro. Alguém grita
Rodgabet|A Goela de Raízes
Rødderne har åbnet en vej ned|As raízes abriram um caminho para baixo
Den væltede brændevogn|A Carroça de Lenha Tombada
Brænde til en vinter, der ikke hørte op|Lenha para um inverno que nunca acabou
Svamperingen|O Círculo de Cogumelos
Træd ind. Her er der stille|Entre. Aqui é tranquilo
Minefolkenes lejr|O Acampamento dos Mineiros
De graver stadig. De har bare glemt hvorfor|Ainda cavam. Só esqueceram por quê
Den kolde ovn|A Fornalha Fria
Ilden gik ud. Fyrbøderen blev stående|O fogo apagou. O foguista ficou
Skorstenen|A Chaminé
Den ses fra hele marken. Det ved de godt|Dá para vê-la do campo todo. Eles sabem
Lænkepladsen|O Pátio das Correntes
Én af lænkerne rasler endnu|Uma das correntes ainda tilinta
Den glemte skakt|O Poço de Mina Esquecido
Stigen er væk. Vejen er der endnu|A escada sumiu. O caminho ainda está lá
Malmvognen|O Vagão de Minério
Ingen kom efter den sidste last|Ninguém veio buscar a última carga
Smedens hvil|O Descanso do Ferreiro
En ambolt og lidt skygge|Uma bigorna e um pouco de sombra
Strandrøvernes lejr|O Acampamento dos Saqueadores
De tændte falske blus. Nu venter de på dig|Eles acendiam faróis falsos. Agora esperam por você
Skibsribbene|As Costelas do Navio
Et skib døde her. Noget andet flyttede ind|Um navio morreu aqui. Outra coisa se mudou para dentro
Skibsvraget|O Naufrágio
Lasten nåede aldrig i land. Mandskabet gjorde|A carga nunca chegou à terra. A tripulação chegou
Fyrpasserens tårn|A Torre do Faroleiro
Lyset gik ud. Vagten gjorde ikke|A luz apagou. A vigília, não
Tidevandspælen|O Poste da Maré
Bundet til lavvande. Vandet stiger|Amarrado na maré baixa. A água está subindo
Smuglerkløften|A Fenda dos Contrabandistas
Tovet hænger der endnu|A corda ainda está pendurada
Den strandede båd|O Barco Encalhado
Lasten er tør. Næsten|A carga está seca. Quase
Muslingehaven|O Jardim de Mexilhões
Havet kommer herop for at hvile|O mar sobe até aqui para descansar
Pelsjægernes lejr|O Acampamento dos Caçadores de Peles
Bålet brænder. Ingen fryser mere|O fogo queima. Ninguém mais sente frio
Frostkongens sæde|O Assento do Rei do Gelo
Han satte sig for at hvile. Så kom sneen|Ele se sentou para descansar. Aí veio a neve
Stjernekiggerens tårn|A Torre do Astrônomo
Kikkerten peger stadig opad|A luneta ainda aponta para cima
Isgrebet|O Abraço do Gelo
Frosset fast, men ikke færdig|Preso no gelo, mas não acabado
Den blå sprække|A Fresta Azul
Vinden kommer nedefra|O vento vem de baixo
Den tabte slæde|O Trenó Perdido
Hundene løb hjem. Slæden blev|Os cães correram para casa. O trenó ficou
De varme sten|As Pedras Quentes
Her smelter sneen. Ingen ved hvorfor|Aqui a neve derrete. Ninguém sabe por quê
Til forsiden|Para o início
Mine helte|Meus heróis
Indstillinger|Ajustes
Giv navn|Dar um nome
Skift navn|Mudar o nome
Slet|Apagar
Slet helt? Tryk igen|Apagar de vez? Toque de novo
Fortryd sletningen|Desfazer
Helten er slettet|O herói foi apagado
Helten kunne ikke slettes|Não foi possível apagar o herói
Der er plads til otte helte. Slet en for at lave en ny.|Há espaço para oito heróis. Apague um para criar outro.
Historien er klaret|A história está concluída
Navn|Nome
Skriv navn|Escreva um nome
Heltens navn|Nome do herói
Hvad hedder din helt?|Como se chama o seu herói?
Foreslå et navn|Sugerir um nome
Gem navn|Salvar o nome
Forrige klasse|Classe anterior
Næste klasse|Próxima classe
Der er du jo, {0}.|Aí está você, {0}.
Godt at se dig, {0}.|Bom ver você, {0}.
{0}! Kom og varm dig.|{0}! Venha se aquecer.
Pas på dig selv, {0}.|Cuide-se, {0}.
Se, det er {0}.|Olhem, é {0}.
Vi talte lige om dig, {0}.|A gente estava falando de você, {0}.
{0}. Vis mig klingen.|{0}. Mostre a lâmina.
{0}! Min bedste kunde. Sig det ikke til de andre.|{0}! Meu melhor cliente. Não conte aos outros.
Jeg kendte dine skridt, {0}.|Reconheci seus passos, {0}.
Jeg bad for dig, {0}.|Rezei por você, {0}.
Du går for højt, {0}.|Você faz barulho demais ao andar, {0}.
Dér går {0}, der gik hele vejen ned.|Lá vai {0}, que desceu até o fundo.
Min datter leger, at hun er {0}.|Minha filha brinca de ser {0}.
Et bål i ruinerne|Uma fogueira nas ruínas
Lejren rejser sig|O acampamento se ergue
Muren står igen, og Øvepladsen er åben|O muro está de pé de novo, e o Pátio de Treino está aberto
Lejren bliver en landsby|O acampamento vira aldeia
Broen til Den gamle by er repareret|A ponte para a Cidade Velha foi consertada
Landsbyen får en port|A aldeia ganha um portão
Vejen til Den øvre by er åben|O caminho para a Cidade Alta está aberto
Landsbyen bliver til en by|A aldeia vira cidade
Nye huse bag muren, og lys i alle vinduer|Casas novas atrás do muro e luz em todas as janelas
Askeporten står igen|O Portão das Cinzas está de pé
Byen er hel. Statuen på pladsen ligner nogen|A cidade está inteira. A estátua da praça parece com alguém
Broen er faldet i dybet. Når Abbed Morvar er væk, tør vi hente tømmer til en ny.|A ponte caiu no Abismo. Quando o abade Morvar se for, teremos coragem de buscar madeira para uma nova.
Derovre ligger Mindelunden. Vi bygger broen, når der er en sejr at mindes.|Ali fica o Bosque da Memória. Vamos construir a ponte quando houver uma vitória para lembrar.
Den gamle by. Halvdelen af broen ligger i dybet. Så længe Kharn lever, går ingen derover.|A Cidade Velha. Metade da ponte está no Abismo. Enquanto Kharn viver, ninguém atravessa.
Låst indefra. Edda siger, at den åbner sig, når Stemmen tier.|Trancado por dentro. Edda diz que vai abrir quando a Voz se calar.
Den gamle by|A Cidade Velha
Folk fra landene|Gente de todas as terras
Den øvre by|A Cidade Alta
Hvor man kan se langt|De onde se vê longe
Broen er væk|A ponte sumiu
Lukket endnu|Ainda fechado
Kroen|A Estalagem
Tårnet|A Torre
Færdig|Pronto
Trin {0} af 3|Etapa {0} de 3
{0}, trin {1} af 3|{0}, etapa {1} de 3
{0} trin {1}: {2} guld og {3} jernstøv|{0} etapa {1}: {2} de ouro e {3} de pó de ferro
{0} trin {1}: {2} guld|{0} etapa {1}: {2} de ouro
{0}: færdig|{0}: pronto
{0}: når Stemmen er faldet|{0}: quando a Voz cair
{0}: når Abbed Morvar er faldet|{0}: quando o abade Morvar cair
Byg for {0} guld og {1} jernstøv|Construir por {0} de ouro e {1} de pó de ferro
Byg for {0} guld|Construir por {0} de ouro
Alt hos Brok koster 10 % mindre.|Tudo com Brok custa 10% menos.
Alt hos Brok koster 20 % mindre, og nyt udstyr fra ham er +1 fra starten.|Tudo com Brok custa 20% menos, e o equipamento novo dele começa em +1.
Alt hos Brok koster 30 % mindre, nyt udstyr er +2, og han kan forstærke én gang mere.|Tudo com Brok custa 30% menos, o equipamento novo começa em +2, e ele pode reforçar mais uma vez.
Ylva har to varer mere.|Ylva tem mais duas mercadorias.
Ylva har fire varer mere, og én af dem hører altid til et sæt.|Ylva tem mais quatro mercadorias, e uma delas é sempre de um conjunto.
Alt hos Ylva koster 15 % mindre.|Tudo com Ylva custa 15% menos.
Du går mæt ud ad porten: 6 % mere liv i 10 minutter.|Você sai de barriga cheia: 6% mais vida por 10 minutos.
Du går mæt ud ad porten: 9 % mere liv i 15 minutter.|Você sai de barriga cheia: 9% mais vida por 15 minutos.
Du går mæt ud ad porten: 12 % mere liv i 20 minutter.|Você sai de barriga cheia: 12% mais vida por 20 minutos.
Når du går ud, står den nærmeste kiste på dit kort.|Ao sair, o baú mais próximo aparece no seu mapa.
Når du går ud, står de to nærmeste kister på dit kort.|Ao sair, os dois baús mais próximos aparecem no seu mapa.
Når du går ud, står de tre nærmeste kister på dit kort.|Ao sair, os três baús mais próximos aparecem no seu mapa.
Bygmester|Construtora
Bygmesteren|A construtora
Grethe, bygmester|Grethe, construtora
Grethe i lejren kan bygge smedjen, torvet og kroen større for guld|No acampamento, Grethe pode ampliar a ferraria, a praça e a estalagem em troca de ouro
Kom igen, når du har prøvet lidt mere. Så taler vi om tømmer.|Volte quando tiver vivido um pouco mais. Aí a gente fala de madeira.
Jeg har ikke mere at bygge. Det har jeg aldrig sagt før.|Não tenho mais nada para construir. Nunca disse isso antes.
Du bestemmer, hvad der kommer først. Jeg bestemmer, om det er i vater.|Você decide o que vem primeiro. Eu decido se está no prumo.
Den er færdig. Klap den på muren, når du går forbi.|Está pronto. Dê um tapinha na parede quando passar.
Mere kan jeg ikke bygge, så længe Stemmen hvisker i stenene.|Não posso construir mais enquanto a Voz sussurrar nas pedras.
Ikke før Abbed Morvar er væk. Jeg bygger ikke noget, han kan brænde af.|Só depois que o abade Morvar se for. Não construo nada que ele possa queimar.
Den mur holder. Den næste holder længere.|Essa parede aguenta. A próxima vai aguentar mais.
Giv mig tømmer, så giver jeg dig et tag.|Me dê madeira e eu dou um teto a você.
Rør ikke ved snoren. Den er lige.|Não mexa no fio. Está reto.
Graver fra Gravmarken|Coveiro dos Campos das Tumbas
Klokkekolossen gik hen over min have i elleve år. Her. Den lå i dens fodspor.|O Colosso do Sino atravessou minha horta por onze anos. Tome. Estava na pegada dele.
Jeg har gravet for alle andre. Nu graver jeg en kælder.|Cavei para todos os outros. Agora estou cavando um porão.
Der er stille i Gravmarken. Rigtig stille.|Os Campos das Tumbas estão quietos. Quietos de verdade.
God jord, det her. Lidt aske, men god.|Terra boa, esta. Um pouco de cinza, mas boa.
Skovkone fra Den døde skov|Mulher da mata, da Floresta Morta
Skoven slap os, da roden døde. Den lagde den her i min hånd.|A floresta nos soltou quando a raiz morreu. Ela pôs isto na minha mão.
Jeg har plantet noget bag støtterne. Sig det ikke til Odd.|Plantei uma coisa atrás das estátuas. Não conte ao Odd.
Træerne derude har fået blade. Tre, sidst jeg talte.|As árvores de lá têm folhas. Três, da última vez que contei.
Lyt. Fugle.|Ouça. Pássaros.
Kulsvier fra Slaggemarken|Carvoeiro dos Campos de Escória
Slaggekongen er kold nu. Vi skrabede ham af. Det er godt jern.|O Rei de Escória está frio agora. Nós o raspamos. É ferro bom.
Broks kul er for vådt. Jeg har sagt det til ham.|O carvão de Brok está úmido demais. Eu disse a ele.
Mine hænder bliver aldrig rene. Det er fint nok.|Minhas mãos nunca ficam limpas. Tudo bem.
Røgen herfra er hvid. Det er god røg.|A fumaça daqui é branca. É fumaça boa.
Krydderihandler fra Det store sand|Mercador de especiarias do Grande Areal
Amrek tog told af hvert et frø. Her er din del af det, han ikke fik.|Amrek cobrava imposto de cada semente. Esta é a sua parte do que ele não levou.
Smag. Nej, kun lidt. Nu skal du have vand.|Prove. Não, só um pouco. Agora você precisa de água.
I skal have noget i den gryde. Alt andet end det, Gerda kommer i.|Essa panela precisa de alguma coisa. Tudo menos o que Gerda põe.
Her er koldt. Men her er ingen konger.|Aqui faz frio. Mas não há reis.
Fuglefanger fra Sangskoven|Passarinheiro da Floresta Cantante
Rodkongen havde stjålet sangen. De bar det her med hjem i næbbet.|O Rei das Raízes tinha roubado o canto. Eles trouxeram isto no bico.
Jeg fanger dem ikke mere. Jeg fodrer dem.|Não os capturo mais. Dou comida a eles.
Den lille grå dér. Den synger falsk, men den synger.|Aquele cinzento pequeno. Desafina, mas canta.
Vips har lovet at lade rederne være.|Vips prometeu deixar os ninhos em paz.
Ølbrygger fra Tågemosen|Cervejeiro do Pântano da Névoa
Muld blandede mosevand i øllet. I tyve år. Drik det her i stedet.|Húmus misturava água do pântano na cerveja. Por vinte anos. Beba isto em vez dela.
Det skal stå en uge. Kom igen om en uge.|Tem que descansar uma semana. Volte em uma semana.
Ingen frøer i den her. Det lover jeg.|Nesta não tem sapo. Prometo.
En kro uden mand bag disken er bare et rum.|Uma estalagem sem ninguém atrás do balcão é só um cômodo.
Fisker fra Den druknede kyst|Pescador da Costa Afogada
Agnete|Agnete
Dækket på Agnete|O convés do Agnete
Kaptajn Villemand|Capitão Villemand
Gå om bord på Agnete|Subir a bordo do Agnete
En klokke ringer ude i tågen|Um sino toca lá na névoa
Noget kommer ind mod kysten|Algo se aproxima da costa
Spøgelsesskibet har lagt til|O navio fantasma atracou
Nå om bord, før klokken ringer igen|Suba a bordo antes que o sino toque de novo
Skibet sejler snart|O navio parte em breve
Agnete er sejlet|O Agnete partiu
Hun kommer igen en anden nat|Ele voltará outra noite
Er det dig, Agnete?|É você, Agnete?
Klokken kalder mandskabet op|O sino chama a tripulação
Agnete er fri i nat|O Agnete está livre esta noite
Du har fået fodsporet Morild. Tag det på under Karakter|Você ganhou as pegadas Brilho do mar. Use em Personagem
Gå i land|Descer à terra
Gå i land gennem lyset|Volte à terra pela luz
Han er faldet. Gå i land gennem lyset|Ele caiu. Volte à terra pela luz
Find ham agter på skibet|Encontre-o na popa
Morild|Brilho do mar
Gå om bord på skibet, der kommer i tågen|Suba no navio que vem com a névoa
Rorik sejlede hen over mit net hver nat. Han smed det her over bord.|Rorik passava por cima da minha rede toda noite. Jogou isto ao mar.
Der er ikke meget at fiske her. Men man vænner sig til det.|Aqui não há muito que pescar. Mas a gente se acostuma.
Jeg binder net. Børnene bruger dem som gynge.|Eu teço redes. As crianças usam como balanço.
Vinden er i vest. Det er den altid.|O vento está no oeste. Como sempre.
Skriver fra Vindeby|Escrivão da Vila do Vento
Borgmesterens regnskab gik ikke op. Det her er dit. Skriv under her. Nej, vent, det behøver du ikke.|As contas do prefeito não batiam. Isto é seu. Assine aqui. Não, espere, não precisa.
Jeg skriver alles navne ned. Så glemmer vi ingen igen.|Anoto o nome de todos. Assim não esquecemos mais ninguém.
Vindeby har holdt sit første møde uden Tavs. Det varede ti minutter.|A Vila do Vento fez sua primeira reunião sem Calado. Durou dez minutos.
Du står på side ét, to og fire.|Você está nas páginas um, dois e quatro.
Dykker fra Den sunkne by|Mergulhador da Cidade Submersa
Da Ysra faldt, kunne vi se bunden. Den her lå foran tronen.|Quando Ysra caiu, deu para ver o fundo. Isto estava diante do trono.
Jeg holder stadig vejret, når jeg sover.|Ainda prendo a respiração quando durmo.
Der er gader dernede. Jeg kunne vise dig vej.|Há ruas lá embaixo. Eu poderia mostrar o caminho.
Tørre sko. Jeg havde glemt, hvordan det føles.|Sapatos secos. Eu tinha esquecido como é.
Stensliber fra Krystaltinderne|Lapidário dos Picos de Cristal
Stenklangen sprang i tusind stykker. Jeg har slebet det største.|O Carrilhão de Pedra se partiu em mil pedaços. Lapidei o maior.
Slå let på den. Hører du? Et a.|Bata de leve. Ouviu? Um lá.
En god sten vil gerne ses. En dårlig vil gerne sælges.|Uma boa pedra quer ser vista. Uma ruim quer ser vendida.
Luften er tyk hernede. Som suppe.|O ar é grosso aqui embaixo. Feito sopa.
Slædefører fra Hvidvidden|Condutor de trenó da Vastidão Branca
Fenrisungen tog mine hunde. Du tog den. Så er du også min flok.|O Filhote de Fenris levou meus cães. Você acabou com ele. Então também é da minha matilha.
Vaks er en god hund. For varm, men god.|Rusty é um bom cachorro. Quente demais, mas bom.
Kalder I det her kulde?|Vocês chamam isso de frio?
Jeg har hængt slæden op. Det er første gang.|Pendurei o trenó. É a primeira vez.
Stjernekigger fra Stjernetårnet|Astrônomo da Torre das Estrelas
Lytteren samlede på alt, der var værd at høre om. Det her er værd at eje.|Aquele que Escuta colecionava tudo o que valia a pena ouvir. Isto vale a pena ter.
Der er en ny stjerne over porten. Jeg har ikke givet den navn endnu.|Há uma estrela nova sobre o portão. Ainda não dei nome a ela.
Man kan tænke højt heroppe nu.|Aqui em cima já dá para pensar em voz alta.
Kikkerten er din, når du vil. Tør linsen af bagefter.|O telescópio é seu quando quiser. Limpe a lente depois.
Hvor har du fundet den? Nej, sig det ikke.|Onde você achou isso? Não, não conte.
Den dér ting lyser. Er det meningen, at den lyser?|Essa coisa está brilhando. Era para brilhar?
Min mor fortalte om sådan en. Jeg troede, hun løj.|Minha mãe me falou de um desses. Achei que ela mentia.
Hører du? Hammerslag. Det er en god lyd.|Está ouvindo? Marteladas. É um som bom.
Det ligner næsten en by. Næsten.|Quase parece uma cidade. Quase.
Grethe har smilet. Én gang. Jeg så det.|Grethe sorriu. Uma vez. Eu vi.
Du kom ud af en revne. Folk plejer kun at gå ind i dem.|Você saiu de uma fenda. As pessoas costumam só entrar nelas.
Der er noget lilla på din støvle. Rør det ikke.|Tem algo roxo na sua bota. Não encoste.
I går var her et bål. Se nu.|Ontem havia uma fogueira aqui. Olhe agora.
Jeg har fået en dør. Jeg har lukket den tolv gange i dag.|Agora tenho uma porta. Já fechei doze vezes hoje.
Flere kommer hver dag. De spørger alle efter dig.|Chegam mais a cada dia. Todos perguntam por você.
Solen stod op i sandet i dag. Helt af sig selv.|O sol nasceu na areia hoje. Sozinho.
Amrek? Ham med solen? Du er altså ikke bange for noget.|Amrek? O do sol? Você não tem medo de nada mesmo.
Der synges i skoven igen. Falsk, men højt.|Voltaram a cantar na floresta. Desafinado, mas alto.
En konge af rødder. Hvad er det næste, en dronning af sten?|Um rei de raízes. O que vem depois, uma rainha de pedra?
Så er der lukket på Den sunkne kro. Det var på tide.|Então a Estalagem Afundada fechou. Já não era sem tempo.
Du drak vel ikke noget dernede?|Você não bebeu nada lá embaixo, né?
Vindeby har åbnet skodderne. Alle på én gang.|A Vila do Vento abriu as janelas. Todas de uma vez.
En borgmester? Ja, ja. Nogen skulle jo gøre det.|Um prefeito? Ora, ora. Alguém tinha que fazer isso.
Vi kunne høre tinderne synge helt herned i nat.|Esta noite dava para ouvir os picos cantando até aqui embaixo.
Du har krystal i skægget. Eller i håret. Overalt.|Você tem cristal na barba. Ou no cabelo. Em tudo.
Det gamle alter|O velho altar
En velsignelse venter|Uma bênção espera
Stenen er kold|A pedra está fria
Stenen er kold. Den varmes op igen, mens du er ude.|A pedra está fria. Ela esquenta de novo enquanto você estiver fora.
Navnene er slidt væk, men stenen er varm. Du kan bede om én ting.|Os nomes se apagaram, mas a pedra está quente. Você pode pedir uma coisa.
Rigdom|Riqueza
Styrke: 8 % mere skade i 15 minutter|Força: 8% mais dano por 15 minutos
Liv: 8 % mere liv i 15 minutter|Vida: 8% mais vida por 15 minutos
Rigdom: 15 % mere guld og fund i 15 minutter|Riqueza: 15% mais ouro e achados por 15 minutos
8 % mere skade i 15 minutter|8% mais dano por 15 minutos
8 % mere liv i 15 minutter|8% mais vida por 15 minutos
15 % mere guld og fund i 15 minutter|15% mais ouro e achados por 15 minutos
Stjernekikkerten|O telescópio
Se efter noget sjældent|Procurar algo raro
Skyerne er i vejen|As nuvens atrapalham
Skyerne er i vejen. Prøv igen, når du har været ude.|As nuvens atrapalham. Tente de novo depois de sair.
Et kryds, ridset i en klippe langt ude. Du tegner det af.|Um X, riscado em uma rocha bem longe. Você o copia.
Du har allerede nok at lede efter.|Você já tem bastante para procurar.
Vogterens kiste|O baú do guardião
Den har ventet på dig|Estava à sua espera
I låget er der ridset et tal for hver vinter. Der er plads til én til.|Na tampa há um número riscado para cada inverno. Há espaço para mais um.
Statuen|A estátua
Læg hånden på den|Pôr a mão nela
5 % mere skade|5% mais dano
5 % hurtigere løb|corrida 5% mais rápida
5 % mindre skade taget|5% menos dano sofrido
I 2 minutter, fra du går ud af lejren|Por 2 minutos, a partir da saída do acampamento
Styrke fra statuen|Força da estátua
5 % mere skade i 2 minutter|5% mais dano por 2 minutos
5 % hurtigere løb i 2 minutter|corrida 5% mais rápida por 2 minutos
5 % mindre skade taget i 2 minutter|5% menos dano sofrido por 2 minutos
Læs på soklen|Ler o pedestal
Ansigtet er slidt væk. Nogen har gjort soklen ren, som om de venter på et nyt navn.|O rosto se apagou. Alguém limpou o pedestal, como se esperassem um novo nome.
I soklen er der hugget nye ord: Gik ned. Kom op igen.|No pedestal há palavras novas: Desceu. Voltou a subir.
Den rejsende|O viajante
Dér er du. Jeg har ventet på dig.|Aí está você. Eu estava à sua espera.
Et øjeblik. Det er dig, jeg skal tale med.|Um momento. É com você que preciso falar.
Omrejsende|Mercador viajante
Rasmus, omrejsende|Rasmus, mercador viajante
En omrejsende har noget sjældent med til dig|Um mercador viajante trouxe algo raro para você
Jeg har kun én ting, og den er god. I morgen er jeg et andet sted.|Só tenho uma coisa, e é boa. Amanhã estou em outro lugar.
Se den i tasken|Ver na bolsa
Nej tak, gå bare|Não, obrigado, pode ir
Lad mig tænke|Me deixe pensar
Bud|Mensageiro
Et bud har noget til dig|Um mensageiro tem algo para você
Jeg fandt det her på en, der ikke skulle bruge det mere. Der er et kryds på.|Achei isto com alguém que não precisava mais. Tem um X marcado.
Har brug for hjælp|Precisa de ajuda
En fremmed har brug for hjælp|Um forasteiro precisa de ajuda
De tog alt på vejen herhen. Min datter er syg, og jeg har intet at betale med.|Levaram tudo de mim no caminho. Minha filha está doente, e não tenho com que pagar.
Giv ham {0} guld|Dar {0} de ouro a ele
Giv ham to eliksirer|Dar duas poções a ele
Jeg kan ikke hjælpe|Não posso ajudar
Du har ikke to eliksirer|Você não tem duas poções
Tak. Jeg glemmer det ikke. Næste gang du kommer hjem, ligger der noget til dig.|Obrigado. Não vou esquecer. Da próxima vez que você voltar, algo vai estar à sua espera.
En pakke til dig|Um pacote para você
Der ligger en pakke ved bålet|Há um pacote perto do fogo
På sedlen står der: "Fra os alle sammen."|O bilhete diz: "De todos nós."
Et hul i jorden|Um buraco no chão
Vaks har gravet noget op|Rusty desenterrou algo
Der er tandmærker på. Vaks ser meget stolt ud.|Tem marcas de dentes. Rusty parece muito orgulhoso.
Brændet er tørt|A lenha está seca
Broks esse er rødglødende|A forja de Brok está em brasa
Essen har aldrig været varmere. Næste forstærkning får du for ingenting. Skynd dig.|A forja nunca esteve tão quente. O próximo reforço é de graça. Depressa.
En gave fra Ejnar|Um presente de Ejnar
Ejnar har betalt sin gæld|Ejnar pagou sua dívida
På låget står der: "Hun er rask. Tak."|Na tampa está escrito: "Ela sarou. Obrigado."
Nyt i lejren|Novidades no acampamento
{0} nye folk i lejren|{0} pessoas novas no acampamento
De har alle noget med til dig|Todas trouxeram algo para você
Bæltet er fyldt|Seu cinto está cheio
Vagten i tårnet|O vigia da torre
Har set {0} kister. De står på dit kort|Viu {0} baús. Estão no seu mapa
Har set en kiste. Den står på dit kort|Viu um baú. Está no seu mapa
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
Du fandt {0}|Você encontrou {0}
Krybskytternes lejr|O Acampamento dos Caçadores Furtivos
De skød efter sangen|Atiravam na direção do canto
Den tavse eg|O Carvalho Calado
Ingen fugle her. Lyt selv|Nenhum pássaro aqui. Escute
Fuglefængerens tårn|A Torre do Passarinheiro
Burene står åbne. Næsten alle|As gaiolas estão abertas. Quase todas
Tornekredsen|O Círculo de Espinhos
Den voksede, mens nogen sov i den|Cresceu enquanto alguém dormia dentro
Grævlingegraven|A Toca do Texugo
Nogen har gravet videre|Alguém continuou cavando
Honningkærren|A Carroça de Mel
Bierne har spist det meste|As abelhas comeram quase tudo
Blomsterengen|O Prado de Flores
Sæt dig. Skoven synger for dig|Sente-se. A floresta canta para você
Tørvegravernes lejr|O Acampamento dos Turfeiros
De gravede for dybt og blev venlige med det, der kom op|Cavaram fundo demais e fizeram amizade com o que subiu
Den gamle pil|O Velho Salgueiro
Den græd ikke, før de hængte ham|Só passou a chorar quando enforcaram um homem
Det skæve vagttårn|A Torre de Vigia Torta
Det synker en tomme om året|Afunda uma polegada por ano
Offerstenene|As Pedras das Oferendas
Mosen skal have noget. Den fik nogen|O pântano tem que levar algo. Levou alguém
Mosekonens dør|A Porta da Bruxa do Pântano
Den stod på klem|Estava entreaberta
Den tabte pram|A Barcaça Perdida
Færgemanden stod af. For tidligt|O barqueiro desceu. Cedo demais
Den tørre ø|A Ilha Seca
Her kan man stå. Det er sjældent|Aqui dá para ficar em pé. É raro
Ørkenrøvernes lejr|O Acampamento dos Bandidos do Deserto
De har vand. De deler ikke|Eles têm água. Não dividem
Brødrenes grave|Os Túmulos dos Irmãos
De ligger side om side og taler ikke sammen|Jazem lado a lado e não se falam
Karavanernes fyr|O Farol das Caravanas
Det viste vej. Så kom sandet|Mostrava o caminho. Aí veio a areia
Solens ring|O Círculo do Sol
Bundet i middagssolen. Den går aldrig ned her|Amarrado ao sol do meio-dia. Aqui ele nunca se põe
Den plyndrede grav|O Túmulo Saqueado
Tyvene gik ned. Ingen kom op med noget|Os ladrões desceram. Ninguém subiu com nada
Den begravede vogn|A Carroça Soterrada
Kamelerne nåede hjem|Os camelos chegaram em casa
Den hemmelige oase|O Oásis Secreto
Drik. Sig det ikke til nogen|Beba. Não conte a ninguém
Plyndrernes lejr|O Acampamento dos Pilhadores
De tog det hele. Så kunne de ikke komme ud|Levaram tudo. Depois não conseguiram sair
Skafottet|O Cadafalso
Bødlen var den eneste, der mødte op|O carrasco foi o único que apareceu
Brandtårnet|A Torre de Incêndio
Klokken ringede. Ingen løb|O sino tocou. Ninguém correu
Gabestokken|O Pelourinho
Dømt for at lukke op|Condenado por abrir a porta
Brønden uden bund|O Poço sem Fundo
De smed ikke kun spande derned|Não jogavam só baldes lá dentro
Flyttelæsset|A Carroça de Mudança
Pakket i hast. Aldrig kørt|Carregada às pressas. Nunca partiu
Rosenhaven|O Jardim de Rosas
Nogen vander den stadig|Alguém ainda o rega
Krystalminernes lejr|O Acampamento da Mina de Cristal
De synger, mens de hugger. Falsk|Cantam enquanto picam a pedra. Desafinados
Ørnens rede|O Ninho da Águia
Den, der bor her, kom aldrig ned igen|Quem mora aqui nunca mais desceu
Ekkotårnet|A Torre do Eco
Råb, og det svarer før dig|Grite, e ele responde antes de você
Klangringen|O Círculo dos Tons
Hver krystal holder på en stemme. Én lever|Cada cristal guarda uma voz. Uma está viva
Revnen, der nynner|A Fresta que Cantarola
Tonen kommer nedefra|O som vem de baixo
Bjergbærernes last|A Carga dos Carregadores
De satte den fra sig for at se på udsigten|Largaram para olhar a vista
Herfra kan man se alt det, man har gået|Daqui dá para ver tudo o que você andou
Genvej til lejren|Atalho para o acampamento
En genvej er åben|Um atalho está aberto
Den går hjem til lejren, og du kan gå tilbage igen|Leva ao acampamento, e dá para voltar por ele
Vejen deler sig|O caminho se divide
Den døde skov er vejen i historien. Sangskoven er en stille omvej|A Floresta Morta é o caminho da história. A Floresta Cantante é um desvio tranquilo
Prøvesten: {0}|Pedra da provação: {0}
En prøvesten er vågnet: {0}|Uma pedra da provação despertou: {0}
Prøven er bestået: {0}|Provação vencida: {0}
Prøvestenen sover igen|A pedra da provação voltou a dormir
Den venter på dig|Está à sua espera
Sværmen|O Enxame
Rækken|A Fila
Kredsen|O Círculo
Horden|A Horda
Udfordreren|O Desafiante
Parret|O Par
Mange, svage og tæt sammen|Muitos, fracos e bem juntos
De står på linje|Estão em linha
Skytter hele vejen rundt|Atiradores por todos os lados
Din store evne er ladet|Sua habilidade suprema está carregada
Én, der er værd at prøve kræfter med|Um adversário à sua altura
To stærke på én gang|Dois fortes de uma vez
Prøvet og bestået|Provação vencida
Bestå {0} styrkeprøver|Vença {0} provas de força
Tilbage fra de døde|De volta dos mortos
Saml {0} dødsmærker|Junte {0} marcas da morte
Saml et dødsmærke|Junte uma marca da morte
Dødsporten|O Portal da Morte
Dødsport: {0}|Portal da morte: {0}
Dødsporte|Portais da morte
Dødsport, trin {0}: kræver niveau {1}|Portal da morte, patamar {0}: requer nível {1}
Dødsmærker: {0} af {1}|Marcas da morte: {0} de {1}
{0}: trin {1}, kræver niveau {2}|{0}: patamar {1}, requer nível {2}
Porten kræver niveau {0}|O portal requer o nível {0}
Gå ind igen, hvis du tør alligevel|Entre de novo se tiver coragem mesmo assim
Du har fundet en dødsport|Você encontrou um portal da morte
Den kræver niveau {0}. Den er kun for den, der har lyst|Requer o nível {0}. É só para quem quiser
Du har fået et dødsmærke|Você recebeu uma marca da morte
+{0} % skade og +{1} % liv for altid. {2} af {3}|+{0}% de dano e +{1}% de vida para sempre. {2} de {3}
Porten er åben til trin {0}|O portal está aberto até o patamar {0}
Fæld herren, eller gå op igen|Derrote o senhor do lugar ou volte para cima
Du er stærk nok til dødsporten i {0}|Você já tem força para o portal da morte de {0}
Den første krypt|A Primeira Cripta
Rodens underside|O Avesso da Raiz
Køkkenet under kroen|A Cozinha sob a Estalagem
Galgehulen|A Caverna da Forca
Den sorte sols kammer|A Câmara do Sol Negro
Den nederste esse|A Forja Mais Funda
Under tidevandet|Sob a Maré
Den tolvte time|A Décima Segunda Hora
Isens hjerte|O Coração do Gelo
Den knuste tone|A Nota Quebrada
Abbed Ulrik den Glemte|O abade Ulrik, o Esquecido
Rodfader|O Pai das Raízes
Kokken Slam|O cozinheiro Lodo
Den Hængte|O Enforcado
Den Sorte Sol|O Sol Negro
Hammerfader Dorn|Dorn, Pai do Martelo
Den Druknede Søster|A Irmã Afogada
Natvægter Tolv|O vigia Doze
Isjomfruen|A Donzela de Gelo
Den Knuste Tone|A Nota Quebrada
Morvar fik klokken efter mig. Jeg fik aldrig lov at dø.|Morvar ficou com o sino depois de mim. Nunca me deixaram morrer.
Ring igen. Ring, til de kommer op.|Toque de novo. Toque até eles subirem.
Klostrets første abbed. Hans navn blev hugget ud af alle bøger.|O primeiro abade do mosteiro. Cortaram o nome dele de todos os livros.
Når klokken slår, er midten farlig først og kanten bagefter.|Quando o sino bate, primeiro o centro é perigoso, depois a borda.
Ulrik? Det navn har jeg kun set som et hul i en bog.|Ulrik? Só vi esse nome como um buraco em um livro.
Alt, hvad du går på, er mig.|Tudo em que você pisa sou eu.
Jeg har drukket kongers blod. Dit er tyndt.|Já bebi sangue de reis. O seu é ralo.
Rodkongen var kun et skud på ham.|O Rei das Raízes era só um broto dele.
Bliv ikke stående, hvor jorden slår revner.|Não fique onde o chão racha.
Skoven sover tungt i dag. Var det dig?|A floresta dorme pesado hoje. Foi você?
Gryden mangler noget. Den mangler altid noget.|Falta algo na panela. Sempre falta algo.
Rør rundt! Rør rundt!|Mexa! Mexa!
Han lavede mad til kroen. Så slap maden op, men ikke gæsterne.|Cozinhava para a estalagem. Depois acabou a comida, mas não os hóspedes.
Han kan ikke dreje, når han løber. Træd til siden.|Ele não consegue virar enquanto corre. Saia para o lado.
Jeg har spist på den kro. Sig ikke mere.|Eu já comi nessa estalagem. Não diga mais nada.
De tog ned rebet. De tog ikke mig ned.|Tiraram a corda. A mim, não tiraram.
Du er ikke den første, der kom for sent.|Outros já chegaram tarde demais antes de você.
Dømt for noget, en anden gjorde. Den anden er død nu.|Condenado por algo que outro fez. O outro agora está morto.
Han lander, hvor du står. Rul, når ringen kommer.|Ele cai onde você está. Role quando o círculo aparecer.
Rebet hænger stille nu. Tak.|A corda está parada agora. Obrigado.
Amrek tog lyset med sig. Jeg er resten.|Amrek levou a luz consigo. Eu sou o que sobrou.
Se ikke op. Der er ikke noget deroppe mere.|Não olhe para cima. Não há mais nada lá.
Solens bagside har også en konge.|O outro lado do sol também tem um rei.
Strålerne drejer. Gå med dem rundt.|Os raios giram. Ande junto com eles.
Der var en skygge på solen i går. Den er væk.|Ontem havia uma sombra no sol. Sumiu.
Kharn var min lærling. Han var den blide.|Kharn foi meu aprendiz. Ele era o gentil.
Koldt jern knækker. Lad os se, hvad du er.|Ferro frio quebra. Vamos ver o que você é.
Den første smed under klostret. Hans ild gik ud, og han smedede videre.|O primeiro ferreiro sob a abadia. O fogo dele apagou, e ele continuou forjando.
Lok ham ind i en mur, når han løber. Så er han åben.|Atraia-o contra uma parede quando ele correr. Aí ele fica exposto.
Dorn lærte min farfars farfar at slå. Og du slog ham.|Dorn ensinou o avô do meu avô a bater. E você bateu nele.
Min søster fik kronen. Jeg fik havet på hovedet.|Minha irmã ganhou a coroa. Eu ganhei o mar na cabeça.
Træk vejret. Bare én gang. Så er det overstået.|Respire. Só uma vez. E pronto.
Ysra havde en søster. Det står der ingen steder.|Ysra tinha uma irmã. Isso não está escrito em lugar nenhum.
Kuglerne følger dig, men de er langsomme. Løb i en bue.|Os orbes seguem você, mas são lentos. Corra em curva.
Så Ysra havde en søster. Stakkels begge to.|Então Ysra tinha uma irmã. Coitadas das duas.
Klokken er tolv. Den har været tolv længe.|É meia-noite. Faz tempo que é meia-noite.
Alle skal være inde nu. Alle.|Todos têm que estar em casa agora. Todos.
Han gik runden hver nat. Så blev det ikke morgen.|Fazia a ronda toda noite. Aí não amanheceu mais.
Tæl slagene. Der er altid en pause efter det sidste.|Conte as badaladas. Há sempre uma pausa depois da última.
Klokken slog ét i nat. For første gang i mange år.|Esta noite o relógio bateu uma hora. Pela primeira vez em muitos anos.
Stå stille. Så gør det ikke ondt.|Não se mexa. Assim não vai doer.
Du er varm endnu. Det går over.|Você ainda está quente. Isso passa.
Hun frøs ihjel, mens hun ventede på nogen. Hun venter endnu.|Morreu de frio esperando alguém. Ainda espera.
Når alt bliver mørkt, så find en af de lyse pletter.|Quando tudo escurecer, ache um dos pontos claros.
Det er mildere i dag. Mærker I det?|Hoje está mais ameno. Estão sentindo?
Bjerget sang engang. Jeg er der, hvor det holdt op.|A montanha já cantou. Eu sou onde o canto parou.
En tone til. Den, der flækker alt.|Mais uma nota. A que racha tudo.
Et stykke af bjerget, som slog sig løs, da sangen stoppede.|Um pedaço da montanha que se soltou quando o canto parou.
Bølgerne kommer indefra og ud. Gå ind, når den første er slået.|As ondas vão de dentro para fora. Entre assim que a primeira passar.
Bjerget nynnede i morges. Jeg svarede.|A montanha cantarolou esta manhã. Eu respondi.
Dit hjem|Sua casa
Seng, skab og våben|Cama, armário e armas
En hytte med plads til fire våben på væggen. En nat i sengen giver 10 % mere erfaring i 15 minutter.|Uma cabana com espaço para quatro armas na parede. Uma noite na cama dá 10% mais experiência por 15 minutos.
Et rigtigt hus med plads til seks våben. En nat i sengen giver 15 % mere erfaring i 15 minutter.|Uma casa de verdade com espaço para seis armas. Uma noite na cama dá 15% mais experiência por 15 minutos.
Din egen gård med plads til otte våben. En nat i sengen giver 20 % mere erfaring i 20 minutter.|Sua própria fazenda com espaço para oito armas. Uma noite na cama dá 20% mais experiência por 20 minutos.
Våbenvæggen|A parede de armas
Våbenvæggen, {0} af {1}|A parede de armas, {0} de {1}
{0} af {1} våben|{0} de {1} armas
Hvert våben på væggen giver 1 % mere skade.|Cada arma na parede dá 1% mais dano.
Hæng op: {0}|Pendurar: {0}
Tag et våben ned|Tirar uma arma
Lad det hænge|Deixar pendurada
Det kommer op i tasken.|Vai para a bolsa.
{0} % mere skade fra væggen|{0}% mais dano pela parede
Væggen er tom. Et sjældent våben, du ikke bruger mere, kan hænge her og gøre dig stærkere.|A parede está vazia. Uma arma rara que você não usa mais pode ficar aqui e deixar você mais forte.
Din seng|Sua cama
Dit telt|Sua tenda
Læg dig lidt|Deitar um pouco
Du er udhvilet|Você descansou bem
Udhvilet|Descanso
{0} % mere erfaring i {1} minutter|{0}% mais experiência por {1} minutos
Du er ikke træt endnu. Sengen står her, når du kommer hjem igen.|Você ainda não está com sono. A cama vai estar aqui quando você voltar.
Klædeskabet|O guarda-roupa
Skift udseende|Mudar a aparência
Den sidste, der faldt for dig|O último que caiu diante de você
Den sidste, der faldt for dig.|O último que caiu diante de você.
Så dybt har du været.|Foi até aqui que você desceu.
Der er stadig plads øverst.|Ainda há lugar no alto.
Revne {0}|Fenda {0}
Så dybt har du været|Foi até aqui que você desceu
Der er stadig plads øverst|Ainda há lugar no alto
Der er fest i lejren|Tem festa no acampamento
Sæt dig til bords. Den er for dig|Sente-se à mesa. É para você
Det er markedsdag|É dia de feira
Fremmede boder ved bålet, og Ylva sælger billigere|Bancas de fora perto do fogo, e Ylva vende mais barato
Vagten har set fakler ude på vejen|A guarda viu tochas no caminho
Ring med portklokken, når du er klar til at tage imod dem|Toque o sino do portão quando quiser recebê-los
Solveig|Solveig
Trine|Trine
Holger|Holger
Synger ved bålet|Canta perto do fogo
Bytter tre for én|Troca três por um
Smag, det er gratis|Prove, é de graça
Sæt dig. Den næste er god.|Sente-se. A próxima é boa.
Strengene er kolde. Giv mig et øjeblik.|As cordas estão frias. Me dê um momento.
Tre for én. Bedre bliver det ikke.|Três por um. Melhor não fica.
Vis mig, hvad du ikke vil have.|Mostre o que você não quer.
Smag først. Spørg bagefter.|Prove primeiro. Pergunte depois.
Det er pølse. Jeg siger ikke af hvad.|É linguiça. Não digo de quê.
Den gik ned, da alle gik hjem. {0} så op og slog blikket ned.|Todos foram para casa, um só desceu. {0} ergueu os olhos e os baixou.
{0} var stor, og natten var lang. Nu er der kun denne sang.|{0} foi grande e a noite, um espanto. Agora só resta este canto.
Syv mand sagde: det kan ikke ske. {0} sagde det samme, og faldt ned.|Sete homens disseram: não pode se dar. {0} disse o mesmo e caiu sem gritar.
Hæld op for den, der gik derud. {0} blev derude. Her er lys og brød.|Encham um copo a quem lá ficou. {0} não voltou. Há pão, e a luz não se apagou.
Der gik en helt ud ad porten i dag. Vi synger resten, når turen er slut.|Um herói hoje cruzou o portão. Quando a viagem acabar, vem o resto da canção.
Visen bliver i hovedet|A canção fica na cabeça
10 % mere guld og mere liv, der kommer igen, i 10 minutter|10% mais ouro e a vida volta mais rápido por 10 minutos
Kom med tre ting af samme slags sjældenhed. Så får du én, der er bedre.|Me traga três coisas da mesma raridade. Aí você ganha uma melhor.
Trine bytter|Trine faz trocas
Tre af dine for én af mine. Jeg tager dem, du har mindst brug for.|Três das suas por uma minha. Fico com as que você menos precisa.
Byt: {0}|Trocar: {0}
Ikke i dag|Hoje não
Du har fået. Lad være med at se på mig på den måde.|Você já ganhou o seu. Pare de me olhar desse jeito.
Det smager af røg og peber|Tem gosto de fumaça e pimenta
15 % mere guld og fund i 15 minutter, og bæltet er fyldt|15% mais ouro e achados por 15 minutos, e seu cinto está cheio
Der er mere, hvis du kan. Det kan ingen.|Tem mais, se você aguentar. Ninguém aguenta.
Mæt og glad|De barriga cheia e feliz
10 % mere skade og liv i 20 minutter, og {0} guld fra dem alle sammen|10% mais dano e vida por 20 minutos, e {0} de ouro de todos eles
Festbordet|A mesa do banquete
Sæt dig til bords|Sente-se à mesa
Slå alarm|Dar o alarme
De er ved porten!|Eles estão no portão!
Ind i teltene! Nu!|Para as tendas! Já!
Hold dem ude ved porten!|Segure-os no portão!
Jeg vidste det. Jeg sagde det.|Eu sabia. Eu disse.
Lejren bliver angrebet|O acampamento está sob ataque
Hold porten|Defenda o portão
Den sidste flok|O último bando
Der kommer flere|Vêm mais
Deres fører er med|O líder deles veio junto
Porten holdt|O portão aguentou
Lejren har lagt en tak til dig ved porten|O acampamento deixou um agradecimento para você no portão
De andre løb til|Os outros vieram correndo
Resten blev jaget væk. Du er på benene igen|O resto foi expulso. Você está de pé outra vez
Du stod der bare. Midt i porten.|Você ficou ali sem arredar pé. Bem no meio do portão.
Jeg gemte mig bag gryden. Fortæl det ikke til nogen.|Eu me escondi atrás da panela. Não conte a ninguém.
Hvis de kommer igen, så ring. Så gemmer jeg mig igen.|Se eles voltarem, toque o sino. Aí eu me escondo de novo.
De, der bliver siddende|As que Ficam Cravadas
Vejen tilbage|O Caminho de Volta
Kåben, ingen så|O Manto que Ninguém Viu
Vædderens pande|A Testa do Carneiro
Muren, der husker|O Muro que se Lembra
Ilden, der ikke sover|O Fogo que Não Dorme
Gnisten i isen|A Centelha no Gelo
Det brudte lys|A Luz Quebrada
Stjernerytterens støvler|As Botas do Cavaleiro das Estrelas
Lænkede skridt|Passos Acorrentados
Krogen fra graven|O Gancho do Túmulo
Hornet, de døde hører|A Trompa que os Mortos Ouvem
Den summende streng|A Corda que Zumbe
Den, der venter|Aquele que Espera
Byttets navn|O Nome da Presa
Dolkene bliver siddende i fjenderne. Rammer du med noget andet, bliver de alle revet ud på én gang.|As adagas ficam cravadas nos inimigos. Se você acertar com outra coisa, todas são arrancadas de uma vez.
Du kan springe tilbage til det sted, du kom fra, hvis du bruger evnen igen inden for tre sekunder.|Você pode saltar de volta ao ponto de partida se usar a habilidade de novo em até três segundos.
Novaen skjuler dig i to et halvt sekund. Dit første slag bryder skyggen og rammer tre gange så hårdt. Bosser ser dig stadig.|A nova esconde você por dois segundos e meio. Seu primeiro golpe quebra a sombra e bate três vezes mais forte. Os chefes ainda veem você.
Muren gemmer hvert slag, den tager. Når du sænker skjoldet, slår den dem alle tilbage i ét brag.|O muro guarda cada golpe que recebe. Quando você baixa o escudo, ele devolve todos num só estrondo.
Du skubber fjenderne foran dig og kaster dem til sidst. Står der en mur, bliver de knust mod den.|Você empurra os inimigos à sua frente e os arremessa no fim. Se houver um muro, são esmagados contra ele.
Ilden går ikke ud, så længe du bliver ved med at slå, og den vokser for hvert slag.|O fogo não se apaga enquanto você continuar batendo, e cresce a cada golpe.
Rammer ildkuglen en kold eller frossen fjende, springer isen og river alle omkring den.|Se a bola de fogo acertar um inimigo gelado ou congelado, o gelo estilhaça e rasga todos em volta.
Du rider selv på meteoren. Intet kan ramme dig, før du lander sammen med den.|Você monta no próprio meteoro. Nada pode acertar você até pousar com ele.
Hvert skud, der flyver gennem isen, deler sig i tre.|Cada tiro que atravessa o gelo se divide em três.
Rammer du en fjende, springer alle dine faldne hen til den og slår med det samme.|Se você acerta um inimigo, todos os seus caídos saltam até ele e atacam na hora.
Spyddet har modhager og river alle, det rammer, ind til dig.|A lança tem farpas e puxa para você todos que acerta.
Forbandede fjender er lænket sammen. Rammer du én, mærker de andre det halve.|Inimigos amaldiçoados ficam acorrentados. Se você acerta um, os outros sentem metade.
Der løber et lyn mellem dine fælder, også lige efter at de er klappet. Det brænder alle, der går igennem.|Um raio corre entre as suas armadilhas, mesmo logo depois de fecharem. Queima todos que passam.
Står du stille, får viften en pil mere for hvert halve sekund, op til fem.|Quando você não se mexe, o leque ganha uma flecha a cada meio segundo, até cinco.
Jagten udpeger ét bytte, som falken bliver ved med at slå ned på. Fælder du det, begynder jagten forfra.|A caçada marca uma presa, e o falcão mergulha nela sem parar. Se você a derruba, a caçada recomeça.
{0} dolke|{0} adagas
Fra skyggen|Da sombra
{0} slag tilbage|{0} golpes devolvidos
Slaget tilbage|Golpe devolvido
Byttet|A presa
Den faldende klokke|O Sino que Cai
Gå væk fra klokken, og løb så helt ind til den. Dér når klangen dig ikke|Afaste-se do sino e depois corra até encostar nele. Ali a badalada não alcança você
Den glødende kæde|A Corrente em Brasa
Kæden lukker sig om dig. Løb ud gennem hullet|A corrente se fecha em volta de você. Saia pela abertura
Koret|O Coro
Gulvet rammes ét stykke ad gangen. Gå hen, hvor det lige har slået ned|O chão é atingido por partes. Vá para onde acabou de bater
Under loftet|Sob o Teto
Løb fra skyggen på gulvet. Når den står stille, falder hun|Fuja da sombra no chão. Quando ela para, a aranha cai
Den flyvende krone|A Coroa Voadora
Kronen kommer tilbage. Bliv væk fra hele buen|A coroa volta. Fique longe da curva inteira
Tre snit i mørket|Três Cortes no Escuro
Gå til siden for hver streg. Der kommer tre|Saia do caminho de cada linha. São três
Bredsiden|A Salva de Canhões
Kuglerne kommer fra den ene side til den anden. Gå hen, hvor de lige har ramt|As balas varrem de um lado ao outro. Vá para onde acabaram de cair
Havets hvirvel|O Redemoinho do Mar
Stil dig mellem de to arme af vand|Fique entre os dois braços de água
Jagten|A Caçada
Den løber rundt om dig. Gå til siden, når stregen kommer|Ele corre em volta de você. Saia para o lado quando a linha aparecer
Den lytter|Ele escuta
Stå helt stille, til den er færdig med at lytte|Não mova um dedo até ele terminar de escutar
Solhjulet|A Roda Solar
Gå med strålerne rundt. Det er lettest tæt på ham|Ande em círculo com os raios. Perto dele é mais fácil
De jagende rødder|As Raízes Caçadoras
Løb fra rødderne. Lok dem ind i ham selv, så er han åben|Fuja das raízes. Atraia-as até ele, e ele fica exposto
Sidste omgang|Última Rodada
Stil dig mellem tønderne|Fique entre os barris
Den klingende sten|A Pedra que Ressoa
Halvdelen af gulvet slår først. Gå så derhen, hvor det lige har slået|Metade do chão bate primeiro. Depois vá para onde acabou de bater
Afstemningen|A Votação
Den ene halvdel slår først. Gå så over på den|Uma metade bate primeiro. Depois passe para ela
De tretten slag|As Treze Badaladas
Slagene går rundt som et ur. Gå ud af midten før det sidste|Os golpes giram como um relógio. Saia do centro antes do último
Flettede rødder|Raízes Trançadas
Stil dig i et hul mellem rødderne, og flyt dig så ét skridt|Fique em um vão entre as raízes e depois dê um passo
Slaggefloden|O Rio de Escória
Find den tørre stribe. Den flytter sig én gang|Ache a faixa seca. Ela muda de lugar uma vez
De to klokker|Os Dois Sinos
Løb ind til klokken, hver gang en er faldet|Corra até o sino toda vez que um cair
Den drejende kæde|A Corrente Giratória
Hullet i kæden drejer. Følg det, og løb ud|A abertura da corrente gira. Siga-a e saia
Fem reb|Cinco Cordas
Gå til siden for hver streg. Der kommer fem|Saia do caminho de cada linha. São cinco
De fire strømme|As Quatro Correntezas
Stil dig mellem to af armene|Fique entre dois dos braços
Vinterstille|Silêncio de Inverno
Stå helt stille, begge gange hun lytter|Não mova um dedo nas duas vezes em que ela escutar
Den sorte krans|A Grinalda Negra
Gå med strålerne rundt. Halvvejs vender de|Ande em círculo com os raios. No meio do caminho eles invertem
Hele skovens rødder|As Raízes de Toda a Floresta
Hele kælderen|A Adega Inteira
Stil dig mellem tønderne. Der kommer to rækker|Fique entre os barris. São duas fileiras
Den knuste skala|A Escala Partida
Skift plads tre gange. Gå altid derhen, hvor det lige har slået|Mude de lugar três vezes. Vá sempre para onde acabou de bater
Midnatsrunden|A Ronda da Meia-Noite
Skift side, hver gang der er slået. Der kommer fire slag|Troque de lado depois de cada golpe. São quatro golpes
Stå stille!|Não se mexa!
Den hørte dig ikke|Ele não ouviu você
For|A favor
Imod|Contra
Den hvide dame|A Dama Branca
Hun går den samme vej hver nat. Hun har glemt hvorhen.|Ela faz o mesmo caminho toda noite. Esqueceu para onde.
Kulkongen|O Rei Carvoeiro
Han brændte skoven én gang. Den har ikke glemt det.|Ele queimou a floresta uma vez. Ela não esqueceu.
Gnistmoderen|A Mãe das Centelhas
Hver gnist herude er et af hendes børn.|Cada centelha aqui fora é uma de suas filhas.
Månesangeren|A Cantora da Lua
Hun synger kun, når månen hører efter.|Só canta quando a lua escuta.
Den blinde stjerneseer|O Astrólogo Cego
Han så for længe på den forkerte stjerne.|Olhou tempo demais para a estrela errada.
Sangmoderen|A Mãe das Canções
Alle viser i skoven begyndte med hende.|Todas as canções da floresta começaram com ela.
Mosebruden|A Noiva do Pântano
Brylluppet blev udsat. Hun venter stadig.|O casamento foi adiado. Ela ainda espera.
Den gyldne skarabæ|O Escaravelho de Ouro
Den rullede solen op hver morgen. Så tabte den den.|Rolava o sol para o alto toda manhã. Um dia o deixou cair.
Lygtetænderen|O Acendedor de Lampiões
Han tændte hver lygte i byen. Ingen slukkede ham.|Acendia todos os lampiões da cidade. Ninguém o apagou.
Tusindklang|Milsons
Slå på den, og hele bjerget svarer.|Bata nele, e a montanha inteira responde.
Set ved {0}, kun om natten|Visto perto de {0}, só à noite
Et glemt lys brænder igen|Uma luz esquecida voltou a brilhar
{0} af 3 i {1}|{0} de 3 em {1}
De tre lys i {0} brænder|As três luzes de {0} estão acesas
Alle glemte lys brænder|Todas as luzes esquecidas estão acesas
Ingen har set det i hundrede år|Ninguém vê isso há cem anos
Et lille lys|Uma luzinha
Det vil have dig med|Ela quer que você a siga
Kisten flyttede sig|O baú se mexeu
Nu er kisten træt|Agora o baú está cansado
Den bliver stående|Ele fica onde está
Blodstenen|A Pedra de Sangue
Den tager af dit liv og giver igen. Gå, når du har fået nok|Ela tira da sua vida e dá algo em troca. Saia quando for o bastante
Du har ikke liv nok at give af|Você não tem vida suficiente para dar
Blodstenen er stille igen|A Pedra de Sangue se calou de novo
Du gav den alt, den ville have|Você deu tudo o que ela queria
Den sovende|O Adormecido
Den sovendes skat|O tesouro do Adormecido
Den vågnede aldrig|Ele nem acordou
Flere fund og mere guld et stykke tid|Mais achados e mais ouro por um tempo
For hver bunke sover den lettere|A cada monte, o sono dele fica mais leve
Den vågnede|Ele acordou
Zzz|Zzz
Du bærer ilden|Você carrega o fogo
Nå hen til det kolde fyrfad, før den går ud|Chegue ao braseiro frio antes que se apague
Ilden nåede frem|O fogo chegou lá
{0} et stykke tid|{0} por um tempo
Ilden gik ud|O fogo se apagou
Du kan hente den igen|Você pode buscá-lo de novo
Friske spor|Rastros frescos
Noget sjældent er gået den vej|Algo raro foi por ali
De glemte lys|As Luzes Esquecidas
Tre i hvert land. Når de alle brænder, får du landets gave|Três em cada terra. Quando todas estiverem acesas, você recebe o dom da terra
{0}: {1} af 3|{0}: {1} de 3
Et koldt fyrfad står frit, langt fra vejen|Há um braseiro frio a céu aberto, longe do caminho
Noget lyser svagt under en bunke krukker|Algo brilha fraco sob um monte de jarros
Et lille lys i luften vil vise vej|Uma luzinha no ar quer mostrar o caminho
+3 % liv for altid|+3% de vida para sempre
+1,5 liv i sekundet for altid|+1,5 de vida por segundo para sempre
+3 % skade for altid|+3% de dano para sempre
+3 % fart for altid|+3% de velocidade para sempre
+3 % kortere ventetid for altid|+3% menos recarga para sempre
+1 mana i sekundet for altid|+1 de mana por segundo para sempre
+2 % undvigelse for altid|+2% de esquiva para sempre
+15 % guld for altid|+15% de ouro para sempre
+10 % flere fund for altid|+10% de achados para sempre
+2 % kritisk chance for altid|+2% de chance de crítico para sempre
{0} nye opgaver i lejren|{0} missões novas no acampamento
1 ny opgave i lejren|1 missão nova no acampamento
{0} venter på dig|{0} espera por você
I gang|Em andamento
Kan afsluttes|Pronta para entregar
Portalen åbner sig ikke|O portal não se abre
Portalen slipper dig ikke ind|O portal não deixa você entrar
Portal til lejren|Portal para o acampamento
Ikke midt i en kamp mod en boss|Não no meio de uma luta com um chefe
Ikke midt i en kamp mod en leder|Não no meio de uma luta com um líder
Ikke så tæt på en boss|Não tão perto de um chefe
Klar igen om {0}|Pronto de novo em {0}
Portalen falder sammen|O portal desmorona
Portalen står allerede åben|O portal já está aberto
Se den|Ver
Se dem|Ver
Se, hvad han kan gøre|Veja o que ele sabe fazer
Tag den|Pegar
Slå på den her|Bater nesta
Gratis|Grátis
Du kan tage én af dem.|Você pode levar uma delas.
Tryk på en ting for at se den.|Toque em um item para vê-lo.
Sådan ser du ud med den|Assim você fica com ele
Du har valgt et andet udseende under Karakter. Det skjuler den her, til du vælger det fra.|Você escolheu outra aparência em Personagem. Ela esconde esta até você tirá-la.
Ikke midt i en prøve|Não no meio de uma provação
Ikke, mens ritualet er i gang|Não durante o ritual
Ikke, mens der er fjender på dig|Não enquanto houver inimigos em cima de você
Portal hjem|Portal para casa
Gå hjem og sælg, og kom tilbage til samme sted|Vá para casa vender e volte ao mesmo lugar
Lås|Bloquear
Lås op|Desbloquear
Låst op|Desbloqueado
Låst. Den kan ikke sælges eller smadres|Bloqueado. Não pode ser vendido nem destruído
Du har låst den ting. Lås den op i tasken, hvis Brok skal bruge den.|Você bloqueou este item. Desbloqueie-o na bolsa se for para o Brok usar.
Det, der er bedre end dit eget, bliver aldrig solgt. Det gør det, du har låst, heller ikke.|O que é melhor que o seu nunca é vendido. O que você bloqueou também não.
Største slag {0}|Maior golpe {0}
+{0} % mod dit forrige udstyr|+{0}% em relação ao equipamento anterior
−{0} % mod dit forrige udstyr|−{0}% em relação ao equipamento anterior
Det samme som dit forrige udstyr|Igual ao equipamento anterior
Øv dig, og se din skade|Treine e veja seu dano
Én sjælden handel|Um negócio raro
Sylfest har én sjælden ting med|Sylfest trouxe um item raro
Pas på den. Jeg gjorde det ikke.|Cuide bem dele. Eu não cuidei.
Sylfest|Sylfest
{0}. Halv pris, fordi den er tung at bære.|{0}. Metade do preço, porque é pesado de carregar.
Ikke lige nu|Agora não
Jeg har kun én ting med. Til gengæld er den god.|Só trouxe uma coisa. Mas é boa.
Jeg rejser i morgen. Det gør jeg altid.|Vou embora amanhã. Sempre vou.
Træk et kort|Tirar uma carta
Runa lægger kort ved bålet|Runa põe as cartas perto do fogo
Det var det kort, jeg også ville have taget.|Era a carta que eu também teria tirado.
Tre kort med bagsiden op. Nej, vent. Du må gerne se dem.|Três cartas viradas para baixo. Não, espere. Pode olhar.
{0}: {1} i 20 minutter|{0}: {1} por 20 minutos
{0} i 20 minutter|{0} por 20 minutos
8 % mere skade|8% mais dano
10 % mere liv|10% mais vida
15 % mere guld og fund|15% mais ouro e achados
Sværdet|A Espada
Træet|A Árvore
Månen|A Lua
Kortene ligger klar. De har ventet på dig.|As cartas estão prontas. Estavam à sua espera.
Træk et kort. Det bider ikke. Ikke det første.|Tire uma carta. Não morde. A primeira, não.
Et gratis slag med hammeren|Uma martelada grátis
Eskil forstærker én ting gratis|Eskil reforça um item de graça
Den holdt. Den holdt! Sig det til Brok.|Aguentou. Aguentou! Conte ao Brok.
Eskil|Eskil
Vælg én ting, du har på. Jeg slår ét slag, og det er gratis.|Escolha algo que esteja usando. Dou uma martelada só, e é de graça.
{0} til +{1}|{0} para +{1}
Den er blevet stærkere|Ficou mais forte
Jeg er i lære. Sig det ikke til Brok, hvis det går galt.|Sou aprendiz. Não conte ao Brok se der errado.
Første gang er gratis. Det siger mester, man skal sige.|A primeira vez é de graça. O mestre diz que é para dizer isso.
Den stod her i morges|Estava aqui de manhã
Der står en fremmed kiste i lejren|Há um baú estranho no acampamento
En drivvåd kiste|Um baú encharcado
Ingen ved, hvem der har stillet den. I låget står der dit navn, stavet forkert.|Ninguém sabe quem o pôs ali. Dentro da tampa está o seu nome, escrito errado.
Vælg en ædelsten|Escolha uma gema
Hjørdis har ædelsten med fra bjerget|Hjørdis trouxe gemas da montanha
Godt. Så kan jeg gå oprejst igen.|Ótimo. Agora posso andar ereta de novo.
Hjørdis|Hjørdis
Tag én. Så er der to tilbage, og det er lige, hvad jeg kan bære.|Pegue uma. Aí sobram duas, bem o que consigo carregar.
Tre sten i lommen, og jeg kan kun bære to.|Três pedras no bolso, e só consigo carregar duas.
Bjerget gav mig dem. Jeg gav det min hammer.|A montanha me deu. Eu dei a ela meu martelo.
Et kort med et kryds|Um mapa com um X
Ask har fundet et skattekort|Ask achou um mapa do tesouro
Grav dybt. Dybere end det.|Cave fundo. Mais fundo que isso.
Ask|Ask
Kortet er ægte. Krydset er i hvert fald.|O mapa é verdadeiro. O X, pelo menos.
Tag kortet|Pegar o mapa
Jeg fandt et kryds. Jeg har for ondt i knæet til resten.|Achei um X. Meu joelho dói demais para o resto.
Kort er lette. Det er spaden, der er tung.|Mapas são leves. A pá é que pesa.
Du har jo lommerne fulde af kort. Så tag min pung i stedet, den er lettere.|Você já está com os bolsos cheios de mapas. Então pegue minha bolsinha, que é mais leve.
Tag guldet|Pegar o ouro
Vælg en rune|Escolha uma runa
Vidar har tre runer med|Vidar trouxe três runas
Den valgte dig. Jeg holdt bare posen.|Ela escolheu você. Eu só segurei o saco.
Vidar|Vidar
Tag én, og sæt den, hvor den passer. Brok ved, hvilke der hører sammen.|Pegue uma e engaste onde couber. O Brok sabe quais combinam.
Tre tegn. Kun ét af dem er dit.|Três sinais. Só um deles é seu.
Rør ikke, før du har valgt.|Não toque antes de escolher.
Alt dit er bedre, end jeg kan lave det. Tag jernstøvet i stedet.|Tudo o que é seu é melhor do que eu sei fazer. Leve o pó de ferro.
Tag jernstøvet|Pegar o pó de ferro
I lejren i dag|Hoje no acampamento
Dagens gæst|Visita do dia
Pungen er fuld|Sua bolsa de ouro está cheia
Kort|Mapa
Verdenskort|Mapa-múndi
Find mig|Onde estou
Udgang|Saída
Dit mærke|Sua marca
Tryk på kortet for at sætte dit mærke|Toque no mapa para pôr sua marca
Tryk på mærket for at fjerne det|Toque na marca para tirá-la
Der har du ikke været endnu|Você ainda não esteve lá
Dertil er der ingen vej|Não há caminho até lá
Brug en vejsten for at rejse|Use uma pedra de viagem para viajar
{0} af {1} steder fundet|{0} de {1} lugares encontrados
Dit bytte fra sidst er samlet op|Seu saque da última vez foi recolhido
{0} ting|{0} itens
Telefonen er fuld|O celular está cheio
Din helt kan ikke gemmes. Slet noget på telefonen, og åbn spillet igen|Não dá para salvar seu herói. Apague algo do celular e abra o jogo de novo
Se den i brug|Ver em ação
Uden valg|Sem escolha
Afspil klippet|Reproduzir o clipe
Luk klippet|Fechar o clipe
Uden|Sem
Med|Com
Rang 5|Grau 5
Uden evnen|Sem a habilidade
Med evnen|Com a habilidade
Skade i klippet|Dano no clipe
Skade taget|Dano sofrido
Liv tilbage|Vida restante
Gange brugt|Vezes usada
Mana at bruge|Mana disponível
Liv og mana fra drab|Vida e mana por abates
Brandskade|Dano de queimadura
Største combobonus|Maior bônus de combo
Løbefart|Velocidade de corrida
Skade, du tager|Dano que você sofre
Ventetid|Recarga
Mest liv|Vida máxima
Skade tilbage|Dano devolvido
Liv i sekundet|Vida por segundo
Mana i sekundet|Mana por segundo
Mest mana|Mana máxima
Liv og mana pr. drab|Vida e mana por abate
Skade fra dem, der hjælper dig|Dano dos seus ajudantes
Skade mod det, der brænder|Dano ao que está queimando
Skade mod kolde fjender|Dano a inimigos gelados
Sporet i skoven|O Rastro na Floresta
Vaks lå ikke ved bålet i morges. Der er kun spor efter ham, ud ad porten og mod Den døde skov. Han har aldrig før forladt mig om natten. Find ham.|O Rusty não estava perto do fogo hoje de manhã. Só há os rastros dele, saindo pelo portão em direção à Floresta Morta. Ele nunca tinha me deixado à noite. Encontre-o.
Han valgte dig. Det gør han kun én gang.|Ele escolheu você. Isso ele só faz uma vez.
Følg sporene efter Vaks|Siga os rastros do Rusty
Gå hen til Vaks|Vá até o Rusty
Hold dem væk fra Vaks|Mantenha-os longe do Rusty
Tag halsbåndet|Pegue a coleira
Halsbåndet|A coleira
Potespor. Han har løbet, og han er ikke stoppet.|Pegadas de patas. Ele corria e não parou.
Der ligger en kriger mellem rødderne. Vaks ligger hos ham og rejser sig ikke.|Um guerreiro jaz entre as raízes. O Rusty está deitado ao lado dele e não se levanta.
Han vil ikke gå. Og der kommer nogen mellem træerne.|Ele não quer sair dali. E algo vem vindo entre as árvores.
Så blev der stille. I krigerens hånd ligger et slidt halsbånd med et navn: Vaks.|Então ficou tudo quieto. Na mão do guerreiro há uma coleira gasta com um nome: Rusty.
Noget kalder fra mørket med en død stemme. Vaks løfter hovedet.|Algo chama do escuro com uma voz morta. Rusty levanta a cabeça.
Kom, lille hund. Din herre er her hos mig. Her er varmt.|Venha, cãozinho. Seu dono está aqui comigo. Aqui é quentinho.
Vaks vender ryggen til mørket og sætter sig ved din side. Fra nu af går han med dig.|Rusty dá as costas à escuridão e se senta ao seu lado. De agora em diante, ele anda com você.
Der er du, gamle dreng. Kom, så får du dit bånd på igen. Han er din nu. Pas på ham, så passer han på dig.|Aí está você, meu velho. Venha, vou pôr sua coleira de novo. Ele é seu agora. Cuide dele, e ele cuida de você.
Vaks har gøet ad kæmper. Men ikke ad høns.|O Rusty já latiu para gigantes. Mas não para galinhas.
Vaks går med dig|Rusty vai com você
Han henter det guld, du løber fra|Ele busca o ouro que você deixa para trás
Vaks løber til lejren|Rusty corre para o acampamento
Han sælger dit skrammel og er tilbage om et minut|Ele vende sua tralha e volta em um minuto
1 ting|1 item
Vaks er tilbage|Rusty voltou
Vaks er på vej|Rusty está a caminho
Vaks er tilbage om et minut|Rusty volta em um minuto
Vaks er tilbage om {0} sekunder|Rusty volta em {0} segundos
Send Vaks med skrammel|Mandar o Rusty vender a tralha
Selv: ja|Sozinho: sim
Selv: nej|Sozinho: não
Vaks sælger selv, når tasken er ved at være fuld|Rusty vende sozinho quando a bolsa está quase cheia
Sælg 1 overflødig ting for {0} guld|Vender 1 item sobrando por {0} de ouro
Sælg {0} overflødige ting for {1} guld|Vender {0} itens sobrando por {1} de ouro
Sæt og legendariske ting, du ikke har brug for. Nye kræfter og sæt, du samler på, bliver i tasken.|Conjuntos e itens lendários de que você não precisa. Poderes novos e conjuntos que você está juntando ficam na bolsa.
Fortryd salget|Desfazer a venda
Fortryd købet|Desfazer a compra
Købet er fortrudt|A compra foi desfeita
Træk en vare herover for at købe den.|Arraste um artigo para cá para comprá-lo.
Træk en ting herover for at sælge den.|Arraste um item para cá para vendê-lo.
Læg den på ambolten|Pôr na bigorna
Salget er fortrudt|A venda foi desfeita
Flyt plusser|Mover o reforço
Flyt, og tag den på for {0} guld|Mover e vestir por {0} de ouro
Flyt til det, du har på, for {0} guld|Mover para o que está usando por {0} de ouro
De to ting bytter plusser. Bagefter kan du sælge den gamle.|Os dois itens trocam de reforço. Depois você pode vender o antigo.
Plusserne er flyttet|O reforço foi movido
Brok kan flytte +{0} over på den. Så er den bedre end det, du har på.|O Brok pode passar +{0} para ele. Aí fica melhor do que o que você está usando.
Ja, jeg hjælper|Sim, eu ajudo
Jeg er ikke sikker endnu|Ainda não tenho certeza
Oluf|Oluf
Sidsel|Sidsel
Kirsten|Kirsten
Jeppe|Jeppe
Mogens|Mogens
Hov. Du trækker vejret. Det er der ikke mange her, der gør.|Ora. Você respira. Não são muitos por aqui que fazem isso.
Jeg har gravet her i fyrre år. De plejer at blive liggende.|Cavo aqui há quarenta anos. Eles costumam ficar deitados.
Der er stille i jorden igen. Det er sådan, jeg kan lide den.|A terra está quieta de novo. É assim que eu gosto dela.
Tre sten denne gang. Og så satte jeg mig på dem.|Três pedras desta vez. E depois sentei em cima.
Kom forbi en anden gang. Bare ikke for tidligt, hvis du forstår.|Apareça outra hora. Só não cedo demais, se é que me entende.
Den tomme grav|O Túmulo Vazio
Jeg har gravet grave her i fyrre år, og i morges var en af dem tom.|Cavo túmulos aqui há quarenta anos, e hoje de manhã um deles estava vazio.
Ingen har gravet den op. Den er skubbet op nedefra. Det var Sorte Anders, der lå i den, og ham var der ingen, der savnede.|Ninguém o desenterrou. Foi empurrado de baixo para cima. Era o Anders Sombrio que estava ali, e dele ninguém sentia falta.
Hans støvler har sat spor hele vejen. Vil du lægge ham ned igen?|As botas dele deixaram rastros pelo caminho todo. Você o põe de volta na terra?
Godt. Følg støvlerne. Han trak altid på det venstre ben.|Ótimo. Siga as botas. Ele sempre arrastou a perna esquerda.
Det forstår jeg godt. Jeg bliver her og holder øje med de andre.|Eu entendo. Fico aqui de olho nos outros.
Sporene går den vej. Han kan ikke være nået langt med det ben.|Os rastros vão por ali. Com aquela perna, ele não pode ter ido longe.
Er det gjort? Så ruller jeg tre sten oven på ham. To var åbenbart ikke nok.|Está feito? Então rolo três pedras em cima dele. Pelo visto, duas não bastavam.
Følg støvlesporene fra den tomme grav|Siga os rastros de botas do túmulo vazio
Dybe spor af støvler. Det ene ben slæber efter det andet.|Rastros fundos de botas. Uma perna se arrasta atrás da outra.
Sporene holder op. Han står stille og venter på nogen.|Os rastros acabam. Ele está parado, à espera de alguém.
Sorte Anders|Anders Sombrio
Læg Sorte Anders i jorden igen|Ponha o Anders Sombrio de volta na terra
Vent! Du har et sværd. Må jeg spørge dig om noget?|Espere! Você sabe lutar. Posso pedir uma coisa?
Jeg går ikke længere alene. Ikke i mørke.|Não ando mais sozinha. No escuro, não.
Bålet brænder hele natten nu. Så kan min bror se, hvor vi bor.|O fogo agora queima a noite toda. Assim meu irmão pode ver onde moramos.
Jeg har lagt et sted til dig ved ilden. Det er dit, når du vil.|Guardei um lugar para você perto do fogo. É seu quando quiser.
Min bror gik ind i skoven for tre dage siden. Han hedder Anton. Hvis du møder ham, så sig, at jeg er hjemme.|Meu irmão entrou na floresta há três dias. Ele se chama Anton. Se o encontrar, diga que estou em casa.
Vejen hjem|O Caminho de Casa
Jeg har gået i ring siden i går. Vores plads ligger derovre, men der står nogen på stien, og de vender sig hver gang, jeg træder på en gren.|Ando em círculos desde ontem. Nosso canto fica logo ali, mas tem gente na trilha, e eles se viram cada vez que piso num galho.
Jeg kan godt finde vej. Jeg tør bare ikke gå den alene. Vil du gå med mig hjem?|Eu sei o caminho. Só não tenho coragem de ir sozinha. Você me leva para casa?
Tak. Jeg går forrest. Bliv tæt på, ja?|Obrigada. Eu vou na frente. Fique por perto, tá?
Nej. Nej, det er klart. Så venter jeg, til der kommer en anden.|Não. Não, claro. Então espero até aparecer outra pessoa.
Er du klar? Jeg går, når du går.|Vamos? Eu vou quando você for.
Der er vores telt. Det står her endnu. Nu tænder jeg op, og så slukker jeg ikke igen. Tag dem her, de var min fars.|Ali está nossa tenda. Ainda de pé. Vou acender o fogo e não apago nunca mais. Leve isto, era do meu pai.
Følg Sidsel hjem|Leve Sidsel para casa
Bag dig! Jeg bliver her!|Atrás de você! Eu fico aqui!
Min far sagde altid, at man ikke skulle tælle gravene. Jeg er nået til nitten.|Meu pai sempre dizia para não contar os túmulos. Já estou no dezenove.
Hørte du det? Nej. Det var bare vinden. Sig, at det var vinden.|Ouviu isso? Não. Foi só o vento. Diga que foi o vento.
Der er røg! Nej, det er tåge. Men vi er tæt på nu.|Tem fumaça! Não, é névoa. Mas já estamos perto.
Du der. Du har et ærligt ansigt. Det er sjældent her.|Você aí. Você tem cara de gente honesta. Isso é raro por aqui.
Min mand ringede deroppe i tredive år. Nu er det mig, der hører efter.|Meu marido tocou o sino lá em cima por trinta anos. Agora sou eu quem escuta.
Jeg ringer med den hver aften. Ét slag for ham og ét for dig.|Toco o sininho toda noite. Um toque por ele e um por você.
Den, der lyver, ser altid på ens hænder. Husk det.|Quem mente sempre olha para as suas mãos. Lembre-se disso.
Jeppe kommer med fisk om søndagen nu. Jeg siger tak. Jeg tæller også mine skeer.|O Jeppe agora traz peixe aos domingos. Eu agradeço. E conto minhas colheres.
Den lille sølvklokke|O Sininho de Prata
Min mand var klokker. Det eneste, jeg har efter ham, er en lille klokke af sølv, og i nat blev den stjålet.|Meu marido era sineiro. Tudo o que me restou dele é um sininho de prata, e ele foi roubado esta noite.
Kun to har været her: Jeppe, der fisker, og Mogens, der har får. De siger begge to, at det var den anden.|Só dois estiveram aqui: Jeppe, que pesca, e Mogens, que cria ovelhas. Os dois dizem que foi o outro.
En af dem lyver. Vil du finde ud af hvem?|Um deles está mentindo. Você descobre qual?
Jeppe bor nede ved dammen. Mogens går ved Hængetræet. Lyt efter det, de ikke siger.|Jeppe mora lá embaixo, perto do lago. Mogens anda pela Árvore da Forca. Preste atenção no que eles não dizem.
Så sidder jeg her lidt endnu. Den, der har taget den, sover nok heller ikke.|Então fico aqui sentada mais um pouco. Quem pegou também não deve estar dormindo.
Har du talt med dem begge to? Skynd dig ikke. En løgn bliver ringere af at vente.|Você falou com os dois? Não tenha pressa. Mentira piora com a espera.
Hør, hvad Jeppe og Mogens siger|Ouça o que Jeppe e Mogens dizem
Mig? Jeg har siddet ved dammen og fisket hele natten! Jeg fangede ni. Mogens gik forbi med noget under kappen. Noget, der klirrede.|Eu? Passei a noite toda pescando no lago! Peguei nove. Mogens passou com alguma coisa debaixo do manto. Alguma coisa que tilintava.
Et af mine lam var væk, så jeg gik rundt med lygten hele natten. Jeg kom forbi dammen ved midnat. Der sad ingen. Mere ved jeg ikke.|Um dos meus cordeiros sumiu, então andei com a lanterna a noite toda. Passei pelo lago à meia-noite. Não havia ninguém. É só o que sei.
Jeppes fiskegrej|O material de pesca de Jeppe
Se på Jeppes fiskegrej ved dammen|Olhe o material de pesca de Jeppe perto do lago
En fiskestang og et tomt net. Der er spindelvæv på snøren, og nettet er knastørt.|Uma vara de pesca e uma rede vazia. Há teias de aranha na linha, e a rede está sequinha.
Fortæl Kirsten, hvem der lyver|Diga a Kirsten quem está mentindo
Du har set dem begge i øjnene nu. Hvem af dem lyver?|Agora você já olhou os dois nos olhos. Qual deles está mentindo?
Jeppe lyver|Jeppe está mentindo
Mogens lyver|Mogens está mentindo
Spindelvæv på snøren. Ni fisk, sagde han! Jeg gik derned, og han gav mig klokken, før jeg havde åbnet munden. Hør, hvor fint den synger.|Teias na linha. Nove peixes, ele disse! Desci até lá, e ele me deu o sininho antes de eu abrir a boca. Ouça como canta bonito.
Det sagde jeg til Mogens, og han gik uden et ord. Næste morgen lå klokken på mit trin, og den lugtede af fisk. Det var Jeppe. Men uden dig havde han aldrig fået dårlig samvittighed.|Eu disse isso ao Mogens, e ele foi embora sem dizer nada. Na manhã seguinte o sininho estava na minha soleira, com cheiro de peixe. Foi o Jeppe. Mas sem você ele nunca teria ficado com a consciência pesada.
Fiskene bider ikke. De er begyndt at kigge på mig i stedet.|Os peixes não mordem. Em vez disso, começaram a me encarar.
Der er langt til bunden af den dam. Længere, end der burde være.|O fundo desse lago fica longe. Mais longe do que devia.
Jeg har sagt undskyld. To gange. Hun lod mig gøre det tre.|Já pedi desculpas. Duas vezes. Ela me fez pedir três.
Nu fisker jeg faktisk. Det er meget sværere, end jeg troede.|Agora eu pesco de verdade. É muito mais difícil do que eu pensava.
Jeg havde tolv får. Nu har jeg elleve og en, der ikke vil kigge på mig.|Eu tinha doze ovelhas. Agora tenho onze e uma que não quer me olhar.
Hold dig fra træet derovre. Fårene gør, og de er klogere end os.|Fique longe daquela árvore ali. As ovelhas ficam, e são mais espertas do que nós.
Lammet kom selv hjem. Det havde en klokke om halsen, som jeg ikke har givet det.|O cordeiro voltou sozinho. Tinha no pescoço um sino que eu não dei a ele.
Jeg er ikke vred på Jeppe. Fårene er.|Não estou bravo com o Jeppe. As ovelhas estão.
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
Stå stille! Nej. Du er et menneske. Undskyld.|Alto lá! Não. Você é gente. Me desculpe.
Vi var seks på vagt her. De andre hørte nogen kalde.|Éramos seis de guarda aqui. Os outros ouviram alguém chamar.
Jeg sov i ni timer. Ni! Jeg drømte ikke engang.|Dormi nove horas. Nove! Nem sonhei.
Der er stadig nogen, der kalder derude. Jeg har lært at synge højere.|Alguém ainda chama lá fora. Aprendi a cantar mais alto.
Ingen er kommet for at afløse mig. Men du kom. Det tæller.|Ninguém veio me render. Mas você veio. Isso conta.
Jeg har ikke sovet i tre nætter. Vi var seks, der passede ilden her, og nu er der kun mig.|Não durmo há três noites. Éramos seis cuidando do fogo, e agora só resta eu.
Går den ud, kommer de helt ind på vejen. Holder jeg øjnene åbne, begynder jeg at kende dem.|Se ele apagar, eles vêm até o caminho. Se fico de olhos abertos, começo a reconhecê-los.
Vil du tage den ene nat? Bare den ene. Så jeg kan lukke øjnene.|Você fica com uma noite? Só uma. Para eu poder fechar os olhos.
Bålet er klar deroppe. Tænd det, og bliv ved det, til solen står op. Hvis nogen kalder på dig, så er det ikke mig.|A fogueira está pronta lá em cima. Acenda e fique perto dela até o sol nascer. Se alguém chamar você, não sou eu.
Nej, det er i orden. Jeg står her jo alligevel.|Não, tudo bem. Eu estou aqui mesmo.
Bålet ligger lidt nord for os. Jeg lover at sove, hvis du lover at blive.|A fogueira fica um pouco ao norte daqui. Prometo dormir se você prometer ficar.
Er det morgen? Er det virkelig morgen? Du stod der hele natten. Giv mig dit våben et øjeblik, så sliber jeg det. Det er det eneste, jeg kan gøre godt.|É de manhã? É de manhã mesmo? Você ficou ali a noite toda. Me dê sua arma um instante, que eu a afio. É a única coisa que faço bem.
Vagtbålet|A fogueira de vigia
Tænd vagtbålet, og hold det i gang, til det bliver morgen|Acenda a fogueira de vigia e mantenha-a acesa até amanhecer
Ilden tager fat. Skoven bliver mørkere rundt om den, og noget begynder at gå.|O fogo pega. A floresta escurece em volta, e algo começa a andar.
Der er lys mellem stammerne. De går hjem, én efter én.|Há luz entre os troncos. Eles vão para casa, um por um.
Hallo? Er du virkelig? Sig noget, som skoven ikke ville sige.|Olá? Você é de verdade? Diga alguma coisa que a floresta não diria.
Jeg kan se vejen herfra. Det er bare benene, der ikke vil.|Daqui eu vejo o caminho. Só as pernas é que não querem.
Er hun hjemme? Så ved jeg, hvilken vej jeg skal gå.|Ela está em casa? Então já sei para que lado ir.
Jeg bliver her, til benet kan bære. Så går jeg efter røgen.|Fico aqui até a perna aguentar. Depois sigo a fumaça.
Skoven kalder stadig med Sidsels stemme. Men nu ved jeg, at den lyver.|A floresta ainda chama com a voz da Sidsel. Mas agora sei que ela mente.
Et ord til Sidsel|Um Recado para Sidsel
Jeg gik ind efter brænde, og så hørte jeg min søster kalde. Dybere og dybere inde. Men det var ikke hende.|Entrei para buscar lenha e ouvi minha irmã chamar. Cada vez mais para dentro. Mas não era ela.
Nu er mit ben brækket, og Sidsel tror nok, jeg er død. Hun er et sted på Gravmarken.|Agora estou com a perna quebrada, e a Sidsel deve achar que morri. Ela está em algum lugar nos Campos das Tumbas.
Vil du finde hende og sige, at jeg lever? Giv hende mit tørklæde, ellers tror hun ikke på det.|Você a encontra e diz que estou vivo? Dê a ela meu cachecol, senão ela não acredita.
Tak. Hun tæller grave, når hun er bange. Så ved du, hvem hun er.|Obrigado. Ela conta túmulos quando está com medo. É assim que você vai saber quem é.
Nej. Du har dit eget at gå efter. Det forstår jeg.|Não. Você tem o seu próprio caminho. Eu entendo.
Fandt du hende? Sidsel. Hun er på Gravmarken, uden for skoven.|Você a encontrou? A Sidsel. Ela está nos Campos das Tumbas, fora da floresta.
Hun græd? Så er hun sur på mig. Det er godt. Det er rigtig godt.|Ela chorou? Então está brava comigo. Isso é bom. Isso é muito bom.
Giv Antons tørklæde til Sidsel på Gravmarken|Entregue o cachecol de Anton a Sidsel nos Campos das Tumbas
Det tørklæde har jeg selv strikket. Hvor har du det fra?|Esse cachecol fui eu que fiz. De onde você tirou?
Lever han? Lever han!? Det fjols. Det kæmpestore, dumme fjols. Sig, at jeg venter med maden.|Ele está vivo? Está vivo?! Aquele bobo. Aquele bobo enorme. Diga que estou esperando com a comida.
Han kommer, når benet kan bære|Ele vem quando a perna aguentar
Hører du det? Der. Nu er det der igen.|Está ouvindo? Ali. Lá está de novo.
Vi brændte kul, min mand og jeg. Skoven gav, og vi tog ikke for meget.|Fazíamos carvão, meu marido e eu. A floresta dava, e não pegávamos demais.
Her er så stille om natten nu. Jeg troede, jeg ville savne det. Det gør jeg ikke.|É tão quieto aqui à noite agora. Achei que sentiria falta. Não sinto.
Jeg tænder milen igen i morgen. Han ville have skældt mig ud for at vente så længe.|Amanhã acendo a carvoeira de novo. Ele teria brigado comigo por esperar tanto.
Stemmen i træerne|A Voz nas Árvores
Min mand døde i efteråret. Jeg vaskede ham selv, og jeg lagde ham selv i jorden.|Meu marido morreu no outono. Eu mesma o lavei, e eu mesma o pus na terra.
Men hver nat går han rundt derude og kalder på mig. Han siger, at han fryser. Han siger, at jeg skal komme.|Mas toda noite ele anda lá fora e me chama. Diz que está com frio. Diz para eu ir.
Det er ikke ham. Jeg ved det godt. Få det til at holde op, før jeg går derud alligevel.|Não é ele. Eu sei. Faça isso parar, antes que eu vá até lá mesmo assim.
Det går fra min dør og ind mellem træerne. Sporene er for store til at være hans.|Vai da minha porta para dentro das árvores. Os rastros são grandes demais para serem dele.
Så stopper jeg voks i ørerne en nat til.|Então ponho cera nos ouvidos por mais uma noite.
Det kaldte lige igen. Med hans stemme. Det er ikke hans ord, men det er hans stemme.|Acabou de chamar de novo. Com a voz dele. Não são as palavras dele, mas é a voz.
Det holdt op midt i mit navn. Så er han død nu. Rigtig død. Tak. Tag hans ring, den skal ikke ligge i en skuffe.|Parou no meio do meu nome. Então agora ele morreu. Morreu de verdade. Obrigada. Leve o anel dele, não é para ficar numa gaveta.
Følg sporene fra Rikkes dør|Siga os rastros da porta de Rikke
Kolde spor i mosset. De går frem og tilbage foran døren, før de går ind i skoven.|Rastros frios no musgo. Vão e voltam diante da porta antes de entrar na floresta.
Rikke, siger nogen mellem træerne. Rikke, her er så koldt.|"Rikke", diz alguém entre as árvores. "Rikke, aqui faz tanto frio."
Efterligneren|O Imitador
Få Efterligneren til at tie|Cale o Imitador
Tys. Hør. Der var den. Den synger lidt falsk om eftermiddagen.|Psiu. Ouça. Foi ali. À tarde ela canta um pouco desafinada.
Fuglene her kan hele sange. De har dem fra os. Eller også er det omvendt.|Os pássaros daqui sabem canções inteiras. Aprenderam com a gente. Ou foi o contrário.
Jeg behøver ikke gå længere. Det er rart at være kommet frem.|Não preciso andar mais. É bom ter chegado.
Vi sad lige her. Han holdt min hånd og sang så falsk, at fuglene fløj op.|Sentamos bem aqui. Ele segurou minha mão e cantou tão desafinado que os pássaros voaram.
Sæt dig. Man kan sagtens redde verden om fem minutter.|Sente-se. Dá para salvar o mundo daqui a cinco minutos.
En gang til|Mais uma Vez
Jeg er 81 år, og jeg vil gerne se det sted, hvor jeg blev friet til. Bare en gang til.|Tenho 81 anos e queria ver o lugar onde me pediram em casamento. Só mais uma vez.
Der er ikke ret langt. Men rødderne er begyndt at gribe ud efter folk, og jeg er ikke så hurtig, som jeg var.|Não é muito longe. Mas as raízes começaram a agarrar as pessoas, e não sou mais tão rápida como antes.
Du behøver ikke bære mig. Du skal bare gå ved siden af.|Não precisa me carregar. É só andar ao meu lado.
Så går vi. Du må gerne nynne. Jeg siger ikke noget, hvis det er falsk.|Então vamos. Pode cantarolar. Não digo nada se for desafinado.
Selvfølgelig. Du er ung. Du har travlt.|Claro. Você é jovem. Está com pressa.
Nå, er du klar til en lille tur med en gammel dame?|E aí, vamos dar uma voltinha com uma velha senhora?
Her var det. Lige her. Tak, fordi du gik langsomt. Nu skal jeg lære dig noget, han lærte mig: Man rammer bedst, når man ikke skynder sig.|Foi aqui. Bem aqui. Obrigada por andar devagar. Agora vou ensinar uma coisa que ele me ensinou: a gente acerta melhor quando não tem pressa.
Følg Dagny til det sted, hun husker|Leve Dagny ao lugar de que ela se lembra
Åh, nu kommer de. Tag du dem. Jeg holder øje.|Ah, lá vêm eles. Cuide deles. Eu fico de olho.
Han hed Aksel. Han var en elendig danser. Det var derfor, jeg lagde mærke til ham.|Ele se chamava Aksel. Dançava muito mal. Foi por isso que reparei nele.
Vi havde 52 år. Folk siger, det er længe. Det er det ikke.|Tivemos 52 anos. Dizem que é muito tempo. Não é.
Jeg kan lugte det. Skovmærker. Så er vi der næsten.|Estou sentindo o cheiro. Aspérula. Então estamos quase lá.
Gå ikke så hårdt! De kan mærke det gennem jorden.|Não pise tão forte! Eles sentem pela terra.
En bi ved altid, hvor den bor. Det er mere, end man kan sige om folk.|Uma abelha sempre sabe onde mora. Não dá para dizer o mesmo das pessoas.
De summer igen. Hør! Det er den bedste sang i hele skoven.|Estão zumbindo de novo. Ouça! É a melhor canção da floresta inteira.
Jeg har fortalt bierne om dig. Det skal man. Ellers bliver de fornærmede.|Contei às abelhas sobre você. É preciso. Senão elas se ofendem.
De tavse bier|As Abelhas Caladas
Mine bier er holdt op med at summe. De lever, men de sidder helt stille i stadet og venter på noget.|Minhas abelhas pararam de zumbir. Estão vivas, mas ficam bem quietas na colmeia, à espera de alguma coisa.
Jeg har tre stader ude i skoven, og jeg er for tyk til at løbe, hvis noget kommer efter mig.|Tenho três colmeias na floresta, e sou gordo demais para correr se algo vier atrás de mim.
Vil du kigge i dem og finde ud af, hvad de er bange for?|Você dá uma olhada e descobre do que elas têm medo?
Bank på først. Man skal altid banke på.|Bata primeiro. Sempre se deve bater.
Nej, nej. De er vant til at vente. Det er jeg også.|Não, não. Elas estão acostumadas a esperar. Eu também.
Tre stader. Bank på, kig ned, og vær høflig.|Três colmeias. Bata, olhe dentro e tenha bons modos.
Den åd altså honningen og lyttede til dem imens? Hvor er det uhyggeligt. Her, tag det her. Det sad i den ene bistade, og bierne har ikke brug for det.|Então ele comia o mel enquanto escutava as abelhas? Que horror. Tome, leve isto. Estava preso numa das colmeias, e as abelhas não precisam.
Bistade|Colmeia
Kig i Malthes bistader|Olhe dentro das colmeias de Malthe
Stadet er fuldt af bier. Ingen af dem rører sig. De sidder alle sammen med hovedet den samme vej.|A colmeia está cheia de abelhas. Nenhuma se mexe. Todas estão com a cabeça virada para o mesmo lado.
Honningen er væk. Der er mærker efter klør i vokset.|O mel sumiu. Há marcas de garras na cera.
Her er bunden revet ud. Noget stort har gravet sig ind nedefra, og det er her endnu.|Aqui o fundo foi arrancado. Algo grande cavou por baixo, e ainda está aqui.
Vokstanden|Dente de Cera
Fæld Vokstanden|Abata o Dente de Cera
Har du et øjeblik? Jeg har tre mænd og fire historier.|Tem um minuto? Tenho três homens e quatro histórias.
Man tæller sine folk, når de går ned, og når de kommer op. Det er hele arbejdet.|A gente conta o pessoal quando desce e quando sobe. O trabalho é só isso.
Nøglen hænger om min hals nu. Den vejer mere, end man skulle tro.|A chave agora fica pendurada no meu pescoço. Pesa mais do que se imagina.
Alle fire spiser ved det samme bord igen. De taler ikke. Men de spiser.|Os quatro voltaram a comer na mesma mesa. Não conversam. Mas comem.
Den låste skakt|O Poço Trancado
Nogen låste skakten i går aftes, mens en af mine folk stadig var dernede. Han bankede på hele natten.|Alguém trancou o poço ontem à noite com um dos meus ainda lá embaixo. Ele bateu a noite toda.
Bo, Gorm og Tage havde nøglen imellem sig. To af dem fortæller mig sandheden, og én gør ikke.|Bo, Gorm e Tage estavam com a chave. Dois me dizem a verdade, e um não.
Jeg kan ikke se det på dem. De er alle tre sorte i hovedet. Kan du?|Não dá para ver neles. Os três estão com a cara preta de fuligem. Você consegue?
Spørg dem, hvem der gik først. Det er altid der, det går galt for dem.|Pergunte quem saiu primeiro. É sempre aí que eles se enrolam.
Fint. Så bliver skakten lukket, til jeg ved det.|Tudo bem. Então o poço fica fechado até eu saber.
Bo, Gorm og Tage. To taler sandt. Tal med dem alle tre, før du siger noget.|Bo, Gorm e Tage. Dois dizem a verdade. Fale com os três antes de dizer qualquer coisa.
Hør, hvad Bo, Gorm og Tage siger|Ouça o que Bo, Gorm e Tage dizem
Jeg gik først. Jeg hængte nøglen på krogen, og så gik jeg. Spørg Gorm, han var der hele aftenen.|Eu saí primeiro. Pendurei a chave no gancho e fui embora. Pergunte ao Gorm, ele ficou lá a noite toda.
Mig? Jeg gik tidligt. Min ryg er ikke, hvad den har været. Da jeg gik, sad Tage og Bo der begge to.|Eu? Saí cedo. Minhas costas não são mais as mesmas. Quando saí, Tage e Bo ainda estavam lá.
Gorm gik først, med hånden på ryggen. Så gik jeg. Jeg så ikke nogen nøgle på nogen krog.|Gorm saiu primeiro, com a mão nas costas. Depois eu saí. Não vi chave nenhuma em gancho nenhum.
Fortæl Kasper, hvem der lyver|Diga a Kasper quem está mentindo
Nå? Hvem af dem låste døren?|E então? Qual deles trancou a porta?
Bo lyver|Bo está mentindo
To mod én om, hvem der gik først. Ja. Han græd, da jeg spurgte. Han troede, skakten var tom, og bagefter turde han ikke sige det. Nu skal han bære lampen for os alle i en måned.|Dois contra um sobre quem saiu primeiro. Sim. Ele chorou quando perguntei. Achava que o poço estava vazio, e depois não teve coragem de dizer. Agora vai carregar a lamparina de todos nós por um mês.
Gorm lyver|Gorm está mentindo
Det sagde jeg højt ved bordet. Så rejste Bo sig og lagde nøglen foran mig. Han ville ikke lade en anden tage den. Så du fik sandheden frem alligevel.|Eu disse isso em voz alta à mesa. Aí o Bo se levantou e pôs a chave na minha frente. Não quis deixar outro levar a culpa. Então você trouxe a verdade à tona mesmo assim.
Tage lyver|Tage está mentindo
Vil du op mod skoven igen? Så er der noget, jeg gerne vil spørge om.|Você vai voltar para os lados da floresta? Então eu queria pedir uma coisa.
Asken lægger sig på alt. Jeg er holdt op med at tørre den af.|A cinza cobre tudo. Já parei de limpar.
Rikke skriver ikke breve. Hun sender kul. Det er sådan, hun siger det.|A Rikke não escreve cartas. Manda carvão. É o jeito dela de dizer.
Jeg rejser hjem til hende, når vejen er fri. Det har jeg sagt højt nu, så er det sandt.|Vou para casa dela quando o caminho estiver livre. Agora falei em voz alta, então é verdade.
Ni års tavshed|Nove Anos de Silêncio
Min søster Rikke bor i Den døde skov. Vi har ikke talt sammen i ni år, og jeg kan ikke længere huske hvorfor.|Minha irmã Rikke mora na Floresta Morta. Faz nove anos que não nos falamos, e já não lembro por quê.
Jeg skrev et brev til hende. Så brændte vognen, og kisten med brevet ligger et sted derude i slaggen.|Escrevi uma carta para ela. Depois a carroça pegou fogo, e o baú com a carta está em algum lugar no meio da escória.
Vil du finde det og give det til hende? Hun må gerne brænde det. Bare hun læser det først.|Você a encontra e entrega a ela? Pode até queimar. Contanto que leia antes.
Der er en lille due på låget. Den har Rikke skåret, dengang vi var børn.|Tem uma pombinha na tampa. A Rikke a entalhou quando éramos crianças.
Nej. Man kan jo ikke bede fremmede om alt.|Não. Não dá para pedir tudo a estranhos.
Kisten først, og så Rikke. Hun bor ved kulmilerne i Den døde skov.|Primeiro o baú, depois a Rikke. Ela mora perto das carvoeiras, na Floresta Morta.
Læste hun det? Hele vejen til bunden? Så sov jeg ikke for ingenting i nat.|Ela leu? Até o fim? Então não passei a noite em claro à toa.
Kisten med duen|O baú da pomba
Find kisten med Regitses brev|Encontre o baú com a carta de Regitse
Låget er svedet, men duen er der endnu. Brevet er tørt.|A tampa está chamuscada, mas a pomba continua lá. A carta está seca.
Giv brevet til Rikke i Den døde skov|Entregue a carta a Rikke na Floresta Morta
Den due har jeg skåret. Giv mig det.|Fui eu que entalhei essa pomba. Me dê aqui.
Hun skriver, at det var hendes skyld. Det var det ikke. Det var min. Det har jeg vidst i ni år.|Ela escreve que a culpa foi dela. Não foi. Foi minha. Sei disso há nove anos.
Hun venter på dig i asken|Ela espera por você nas cinzas
Jeg har ikke gjort noget. Hvorfor kigger du sådan på mig?|Eu não fiz nada. Por que está me olhando assim?
Jeg bærer lampen. Alle kan se mig nu. Det er meningen.|Eu carrego a lamparina. Agora todos me veem. É para isso mesmo.
Han dernede har tilgivet mig. Jeg er ikke færdig med at gøre det selv.|O homem lá de baixo me perdoou. Eu mesmo ainda não terminei de me perdoar.
Fyrre år med hakke. Ryggen husker hvert eneste af dem.|Quarenta anos de picareta. Minhas costas se lembram de cada um.
Jeg sagde det jo. Jeg gik tidligt. Det gør jeg altid.|Eu disse. Saí cedo. Sempre saio.
Hvis du finder en god ryg derude, så tag den med til mig.|Se achar umas costas boas por aí, traga para mim.
Jeg siger ikke mere, end jeg bliver spurgt om.|Não digo mais do que me perguntam.
Du spurgte ordentligt. Det gør ikke mange.|Você perguntou direito. Pouca gente faz isso.
Skakten er åben igen. Jeg går ned som den første nu og op som den sidste.|O poço está aberto de novo. Agora sou o primeiro a descer e o último a subir.
Vil du over? Nej? Godt. Jeg sejler ikke mere.|Quer atravessar? Não? Ótimo. Eu não navego mais.
Vandet her har ingen bund. Jeg har målt efter. Snoren kom op med en knude på.|A água aqui não tem fundo. Eu medi. A linha voltou com um nó.
Jeg sejler igen. Men kun om dagen. Og jeg tæller støvlerne.|Voltei a navegar. Mas só de dia. E conto as botas.
Oluf har sendt mig en sten. Der står "Tak" på den. Han er ikke meget for ord.|O Oluf me mandou uma pedra. Está escrito "Obrigado" nela. Ele não é de muitas palavras.
Den tredje passager|O Terceiro Passageiro
I tirsdags satte jeg to mand over. Da jeg lagde til, steg der tre af.|Na terça passada levei dois homens. Quando atraquei, desceram três.
Den tredje betalte. To mønter, helt kolde. Det var først bagefter, jeg så, hvad det er for nogle. Det er dem, man lægger på de dødes øjne.|O terceiro pagou. Duas moedas, geladas. Só depois vi o que eram. São das que se põem nos olhos dos mortos.
Find ham, før han skal tilbage igen. Og tag mønterne med dig. Jeg vil ikke have dem.|Encontre-o antes que ele queira voltar. E leve as moedas. Não quero ficar com elas.
Han drypper stadig. Følg det våde.|Ele ainda está pingando. Siga o molhado.
Så håber jeg, han tager en anden færge.|Então espero que ele pegue outra balsa.
To mønter, og de bliver aldrig varme. Find ham, der betalte.|Duas moedas, e nunca esquentam. Encontre quem pagou.
Tog graveren dem? Så skylder jeg både dig og ham en tur over. Den dag I tør.|O coveiro ficou com elas? Então devo uma travessia a você e a ele. No dia em que tiverem coragem.
Følg de våde spor fra færgen|Siga os rastros molhados da balsa
Våde fodspor. De bliver ikke tørre, og de bliver ikke mindre.|Pegadas molhadas. Não secam nem somem.
Han står med ryggen til og kigger ud over vandet.|Ele está de costas, olhando para a água.
Send den tredje passager tilbage|Mande o terceiro passageiro de volta
Han synker uden en lyd. Mønterne i din lomme er blevet varme.|Ele afunda sem um som. As moedas no seu bolso ficaram quentes.
Giv mønterne til graveren Oluf på Gravmarken|Entregue as moedas ao coveiro Oluf nos Campos das Tumbas
De mønter kender jeg. Dem lagde jeg selv, for syv år siden. På en mand, der druknede.|Conheço essas moedas. Fui eu que as pus, há sete anos. Em um homem que se afogou.
Så er det altså ham. Han hed Klemens, og han skyldte alle penge. Tænk, at han betalte til sidst.|Então é ele. Chamava-se Klemens e devia dinheiro a todo mundo. Quem diria que no fim ele pagou.
Læg dem tilbage, hvor de hører til|Ponha-as de volta onde devem ficar
Bliv på det faste! Godt. Du lytter. Det er der ikke mange, der gør.|Fique no chão firme! Ótimo. Você escuta. Pouca gente faz isso.
Mosen tager en støvle om året. Den plejer at nøjes med det.|O pântano leva uma bota por ano. Costuma se contentar com isso.
Tre lys i nat. Tre lys i går. Ingen er gået forkert.|Três luzes esta noite. Três luzes ontem. Ninguém se perdeu.
Lygtemændene er fornærmede. Det kan de sagtens være.|Os fogos-fátuos estão ofendidos. Que fiquem.
De rigtige lys|As Luzes Verdadeiras
Min mor tændte lygterne herude, og hendes mor før hende. Så folk kan se, hvor jorden holder.|Minha mãe acendia as lanternas aqui, e a mãe dela antes. Para as pessoas verem onde o chão aguenta.
Nu er tre af dem gået ud, og andre lys er begyndt at danse derude. De viser også vej. Bare ikke hjem.|Agora três delas se apagaram, e outras luzes começaram a dançar por aí. Também mostram um caminho. Só que não o de casa.
Vil du tænde mine tre? Jeg kan ikke gå fra den sidste.|Você acende as minhas três? Não posso sair de perto da última.
Gå efter det, der står stille. Alt, der danser, vil have dig i vandet.|Vá até o que fica parado. Tudo o que dança quer você na água.
Så bliver jeg stående ved den her. Én er bedre end ingen.|Então fico perto desta. Uma é melhor do que nenhuma.
Tre lygter. Dem, der står stille. Husk det.|Três lanternas. As que ficam paradas. Lembre-se.
Jeg kan se dem alle tre herfra. Det har jeg ikke kunnet siden min mor. Tag hendes kappe. Den har holdt mosen ude i tres år.|Daqui vejo as três. Não conseguia desde o tempo da minha mãe. Leve o manto dela. Ele segurou o pântano por sessenta anos.
Slukket lygte|Lanterna apagada
Tænd Bentes tre lygter|Acenda as três lanternas de Bente
Lygten tænder. Ude i mørket slukker et andet lys.|A lanterna se acende. Lá no escuro, outra luz se apaga.
Nu er der to, der står stille. De andre danser hurtigere.|Agora são duas paradas. As outras dançam mais rápido.
Den sidste brænder. Mosen bliver mørk rundt om dem, og for første gang kan du se stien.|A última está acesa. O pântano escurece em volta delas, e pela primeira vez você vê a trilha.
Velkommen til min butik! Den er tom. Men velkommen!|Boas-vindas à minha loja! Está vazia. Mas boas-vindas!
Alt kan sælges. Jeg solgte engang en skygge. Han kom aldrig igen for at klage.|Tudo se vende. Uma vez vendi uma sombra. O freguês nunca voltou para reclamar.
Forretningen går strålende! Jeg har solgt en krukke. Til mig selv.|Os negócios vão muito bem! Vendi um jarro. Para mim mesmo.
Bente sendte mig et par støvler. Den ene er stadig våd. Fin kone.|A Bente me mandou um par de botas. Uma ainda está molhada. Mulher fina.
En ærlig handel|Um Negócio Honesto
Røverne tog alt, hvad jeg havde. Det gør ikke noget. Jeg havde også snydt mig til det meste.|Os bandidos levaram tudo o que eu tinha. Não faz mal. A maior parte eu também tinha conseguido na trapaça.
Men tre krukker olie var bestilt. Af en kvinde ved navn Bente, ude i Tågemosen. Hun betalte på forhånd, og hun stolede på mig!|Mas três jarros de óleo estavam encomendados. Por uma mulher chamada Bente, lá no Pântano da Névoa. Ela pagou adiantado e confiou em mim!
Det har ingen gjort før. Vil du skaffe krukkerne og give hende dem? Jeg vil så nødig vænne hende af med det.|Ninguém tinha feito isso antes. Você busca os jarros e leva para ela? Eu odiaria tirar dela esse costume.
Fremragende! De kan ikke bære langt i den varme. Krukkerne står nok, hvor røverne blev trætte.|Excelente! Com este calor eles não carregam nada por muito tempo. Os jarros devem estar onde os bandidos se cansaram.
Forstår jeg! Jeg ville også sige nej. Jeg er her, hvis du bliver klogere.|Eu entendo! Eu também diria não. Estou aqui se você mudar de ideia.
Tre krukker til Bente i Tågemosen. Og sig, at jeg ikke har drukket af dem.|Três jarros para a Bente, no Pântano da Névoa. E diga que não bebi deles.
Gav hun dig hånden? Og sagde tak? Til mig? Jeg må sætte mig ned.|Ela apertou sua mão? E agradeceu? A mim? Preciso me sentar.
Krukke med olie|Jarro de óleo
Find Selims krukker med olie|Encontre os jarros de óleo de Selim
Proppen sidder i endnu. Der står "Bente" på den med pæn skrift.|A tampa ainda está no lugar. Está escrito "Bente" com letra caprichada.
Endnu en. Nogen har prøvet at drikke af den og fortrudt.|Mais um. Alguém tentou beber e se arrependeu.
Det var den sidste. De er tunge, og de dufter af rosmarin.|Esse era o último. São pesados e cheiram a alecrim.
Giv olien til Bente i Tågemosen|Leve o óleo a Bente no Pântano da Névoa
Tre krukker? Han skyldte mig tre, og her er tre. Så skylder jeg min nabo en undskyldning. Hun sagde, han ville stikke af.|Três jarros? Ele me devia três, e aqui estão três. Então devo desculpas à minha vizinha. Ela disse que ele ia fugir.
Med det her kan jeg holde lygterne tændt til foråret. Sig ham tak. Rigtig tak.|Com isto mantenho as lanternas acesas até a primavera. Agradeça a ele. Agradeça de verdade.
Det skal jeg nok|Pode deixar
Har du vand? Nej, behold det. Jeg spurgte bare for at se dit ansigt.|Você tem água? Não, fique com ela. Só perguntei para ver a sua cara.
Vand siger aldrig, hvor det er. Man skal lytte efter fluerne.|A água nunca diz onde está. É preciso escutar as moscas.
Drik, før du går. Det er ikke til salg. Det er bare til at drikke.|Beba antes de ir. Não está à venda. É só para beber.
I nat kom der en ræv og drak. Så er stedet godkendt.|Esta noite uma raposa veio beber. Então o lugar está aprovado.
Jeg fylder en krukke til hver, der ikke kom med. Det tager tid.|Encho um jarro para cada um que não chegou. Leva tempo.
Vand for enden|Água no Fim
Vi var ni, der gik efter vandet. Min mor tegnede vejen i sandet for mig, da jeg var lille, og jeg har den stadig i hovedet.|Éramos nove em busca da água. Minha mãe desenhou o caminho na areia para mim quando eu era pequena, e ainda o tenho na cabeça.
Jeg er den eneste, der kan finde derhen. Og jeg er den eneste, der er tilbage.|Sou a única que sabe chegar lá. E sou a única que sobrou.
Gå med mig. Hvis vandet er der, var det ikke for ingenting.|Venha comigo. Se a água estiver lá, não foi à toa.
Kom. Gå i mine spor. Sandet er ikke lige venligt alle steder.|Venha. Pise nas minhas pegadas. A areia não é gentil em todo lugar.
Så går jeg, når månen er oppe. Eller også går jeg ikke.|Então vou quando a lua subir. Ou não vou.
Jeg har vejen i hovedet. Bliv ved mig, så har du den også.|Tenho o caminho na cabeça. Fique comigo, e você também terá.
Vand. Det er her. Mor, det er her! Drik. Drik først, du. Og tag de her. Ni par støvler, og kun ét par ben til dem.|Água. Está aqui. Mãe, está aqui! Beba. Beba você primeiro. E leve estas. Nove pares de botas, e só um par de pernas para elas.
Følg Nadia til vandet|Leve Nadia até a água
De har ventet på os. Jeg bliver stående!|Estavam esperando por nós. Eu fico aqui!
Tre klitter, så en sort sten. Så til højre. Så tæller man til hundrede.|Três dunas, depois uma pedra preta. Depois à direita. Depois se conta até cem.
Min bror gik her sidste år. Han kom til den sorte sten.|Meu irmão passou por aqui no ano passado. Chegou até a pedra preta.
Vent. Kan du høre det? Fluer!|Espere. Está ouvindo? Moscas!
Kan du læse? Det er ikke for at være uhøflig. Det er vigtigt.|Você sabe ler? Não quero ser grosseiro. É importante.
Sandet dækker alt. Det er ikke ondt. Det er bare grundigt.|A areia cobre tudo. Não é má. Só é caprichosa.
Hører du? Ingenting. Det er sådan, det skal lyde.|Está ouvindo? Nada. É assim que deve soar.
Jeg siger de tre navne hver aften. Det tager et øjeblik. Et øjeblik er nok.|Digo os três nomes toda noite. Leva um instante. Um instante basta.
Tre navne|Três Nomes
Der ligger tre herude, som ingen har sagt navnet på i tusind år. Når ingen siger ens navn, sover man uroligt.|Aqui jazem três cujos nomes ninguém diz há mil anos. Quando ninguém diz o seu nome, o sono é agitado.
Mine øjne er væk. Jeg kan ikke længere læse, hvad der står på stenene.|Meus olhos se foram. Não consigo mais ler o que está escrito nas pedras.
Gå ud til dem. Tør sandet af, og sig navnene højt. Det er alt. Det er ikke en kamp. Det er bare venligt.|Vá até eles. Limpe a areia e diga os nomes em voz alta. É só isso. Não é uma luta. É só gentileza.
Sig dem langsomt. De er ikke vant til at blive kaldt på.|Diga devagar. Eles não estão acostumados a ser chamados.
De har ventet i tusind år. De kan godt vente på dig.|Eles esperaram mil anos. Podem esperar por você.
Tre sten i sandet. Tør dem af, og læs højt.|Três pedras na areia. Limpe-as e leia em voz alta.
Jeg hørte dem svare. Du gjorde ikke? Det kommer. Lad mig lægge hånden på din pande. Sådan. Nu er der plads til lidt mere derinde.|Ouvi eles responderem. Você não? Vai ouvir. Deixe eu pôr a mão na sua testa. Pronto. Agora cabe um pouco mais aí dentro.
Sten med et navn|Pedra com um nome
Læs de tre navne højt|Leia os três nomes em voz alta
"Menat, som bagte brød." Vinden lægger sig et øjeblik.|"Menat, que assava pão." O vento se acalma por um instante.
"Senu, som var bange for mørket." Sandet på stenen er varmt.|"Senu, que tinha medo do escuro." A areia sobre a pedra está quente.
"Ipi, tre år." Der står ikke mere. Det behøver der heller ikke.|"Ipi, três anos." Não diz mais nada. Nem precisa.
Pas på fødderne! Der er noget i vandkanten, og det er sultent.|Cuidado com os pés! Tem alguma coisa na beira da água, e está com fome.
Havet giver, og havet tager. For tiden tager det mest.|O mar dá, e o mar tira. Ultimamente, mais tira.
Fik du set det? Tre torsk! Tre rigtige torsk!|Você viu isso? Três bacalhaus! Três bacalhaus de verdade!
Jeg har hængt kloen over døren. Børnene tror, jeg selv gjorde det. Lad dem tro det.|Pendurei a pinça em cima da porta. As crianças acham que fui eu. Deixe que achem.
Gamle Klo|Velha Pinça
Tre net har den klippet i stykker. Tre! Og i går tog den min båds ror, bare for at drille.|Já me cortou três redes. Três! E ontem levou o leme do meu barco, só para provocar.
Vi kalder den Gamle Klo. Min far kaldte den det samme, og hans far kendte den, da den var lille.|Nós a chamamos de Velha Pinça. Meu pai a chamava assim, e o pai dele a conheceu pequena.
Saml mine net ind, så den bliver nysgerrig. Og når den kommer, så slår du. Hårdt.|Recolha minhas redes, assim ela fica curiosa. E quando vier, bata. Com força.
Ha! Endelig en med ben i næsen! Slå efter leddene, ikke skallen!|Rá! Enfim alguém com coragem! Bata nas juntas, não na casca!
Klogt. Meget klogt. Jeg gjorde det samme i tredive år.|Sensato. Muito sensato. Fiz a mesma coisa por trinta anos.
Nettene først! Så kommer den af sig selv. Den kan ikke lade være.|Primeiro as redes! Depois ela vem sozinha. Não consegue resistir.
Er den død? Gamle Klo? Helt død? Jeg ved snart ikke, hvad jeg skal give fisken skylden for nu! Her, tag den. Den hang i nettet, da jeg fik det af min far.|Morreu? A Velha Pinça? Morreu mesmo? Nem sei mais em quem pôr a culpa! Tome, leve isto. Estava preso na rede quando a ganhei do meu pai.
Ødelagt net|Rede estragada
Saml Villads' net ind|Recolha as redes de Villads
Klippet over i ét snit. Som med en saks på størrelse med en dør.|Cortada de uma só vez. Como com uma tesoura do tamanho de uma porta.
Nettet rykker i din hånd. Der er noget i den anden ende.|A rede dá um puxão na sua mão. Tem alguma coisa na outra ponta.
Fæld Gamle Klo|Abata a Velha Pinça
Tæl med mig. Et skib, to skibe. Nej. Det var bare bølger.|Conte comigo. Um navio, dois navios. Não. Eram só ondas.
Min far passede fyret. Jeg passede ham. Nu passer jeg på ingenting.|Meu pai cuidava do farol. Eu cuidava dele. Agora não cuido de nada.
Alle fem nåede ind. En af dem har bedt mig danse på lørdag.|Os cinco chegaram. Um deles me convidou para dançar no sábado.
Jeg tænder det hver aften nu. Jeg er fyrpasser. Prøv at høre, hvor godt det lyder.|Agora eu o acendo toda noite. Sou faroleira. Ouça como isso soa bem.
Lys til fem både|Luz para Cinco Barcos
Der er fem både derude i nat. Jeg har set dem gå. Uden et lys sejler de lige ind i skærene.|Há cinco barcos lá fora esta noite. Eu os vi sair. Sem uma luz, vão direto para os recifes.
Fyret er væk, men der står en kurv på stranden, og den kan ses langt væk, hvis nogen holder den i live.|O farol se foi, mas há um cesto de fogo na praia, e dá para vê-lo de longe se alguém o mantiver aceso.
Det, der bor i vandet, hader lys. Jeg kan ikke holde det ude alene.|O que vive na água odeia luz. Não consigo segurar sozinha.
Tænd den, og bliv der. Jeg tæller sejl.|Acenda e fique lá. Eu conto as velas.
Så håber jeg, de har månen med sig.|Então espero que tenham a lua do lado deles.
Kurven står nede ved vandet. Fem både. Glem dem ikke.|O cesto de fogo fica lá embaixo, perto da água. Cinco barcos. Não se esqueça deles.
Et. To. Tre. Fire. Og der! Fem! De er her alle fem! Tag det her. Min far gav det til den bedste vagt, og det har ligget i skuffen længe.|Um. Dois. Três. Quatro. E ali! Cinco! Estão todos aqui! Leve isto. Meu pai dava ao melhor vigia, e ficou muito tempo na gaveta.
Fyrkurven|O cesto de fogo
Tænd fyrkurven, og hold den i gang, til bådene er inde|Acenda o cesto de fogo e mantenha-o aceso até os barcos chegarem
Flammen slår op. Langt ude svarer et lille lys. Og noget andet kommer op af vandet.|A chama sobe. Lá longe uma luzinha responde. E outra coisa sai da água.
Det bliver lyst. Der er sejl i bugten.|Amanhece. Há velas na baía.
Jeg er ikke smugler. Det siger jeg bare, før du spørger.|Não sou contrabandista. Só digo antes que você pergunte.
Alt i de kasser er mit. Det bliver det i hvert fald om lidt.|Tudo nessas caixas é meu. Ou vai ser daqui a pouco.
Klaus fik pungen. Jeg beholdt den halve. Nej! En fjerdedel. Næsten ingenting.|O Klaus ficou com a bolsa. Fiquei com metade. Não! Um quarto. Quase nada.
Den anden er væk. Han tog en båd. Han sprang i som den første.|O outro se foi. Pegou um barco. Foi o primeiro a pular dentro.
To kaptajner|Dois Capitães
Et skib gik ned på revet, og jeg fandt kaptajnens pung på stranden. Tung. Og jeg vil aflevere den! Ja, grin du bare.|Um navio afundou no recife, e achei a bolsa do capitão na praia. Pesada. E quero devolver! Isso, pode rir.
Men nu er der to mænd, der begge siger, at de var kaptajnen. Krag og Klaus. Den ene er passager med lange fingre.|Mas agora são dois homens dizendo que eram o capitão. Krag e Klaus. Um deles é um passageiro de mão leve.
Tal med dem. Du kan sikkert kende en kaptajn, når du hører en.|Fale com eles. Você deve saber reconhecer um capitão quando ouve um.
Spørg dem, hvad de gjorde, da skibet gik ned. Ikke hvad de hedder.|Pergunte o que fizeram quando o navio afundou. Não como se chamam.
Så beholder jeg pungen lidt endnu. Bare for at passe på den.|Então fico com a bolsa mais um pouco. Só para cuidar dela.
Krag og Klaus. En kaptajn og en løgner. Hvem er hvem?|Krag e Klaus. Um capitão e um mentiroso. Quem é quem?
Hør, hvad Krag og Klaus gjorde, da skibet sank|Ouça o que Krag e Klaus fizeram quando o navio afundou
Jeg er kaptajnen, ja. Det var en forfærdelig nat. Jeg sprang straks i båden, for en kaptajn skal jo gå forrest, ikke? Pungen er min. Den er af læder.|Eu sou o capitão, sim. Foi uma noite horrível. Pulei logo no bote, porque um capitão deve ir na frente, não é? A bolsa é minha. É de couro.
Vi var fjorten. Elleve kom i land. Jeg stod ved roret, til vandet tog det, og så svømmede jeg. Pungen? Giv den til enkerne. Der er tre.|Éramos catorze. Onze chegaram à terra. Fiquei no leme até a água levá-lo, e aí nadei. A bolsa? Dê às viúvas. São três.
Fortæl Asmus, hvem der er kaptajnen|Diga a Asmus quem é o capitão
Nå? Hvem skal have pungen?|E então? Quem fica com a bolsa?
Krag lyver|Krag está mentindo
Først i båden! Ha! Det skulle han aldrig have sagt. Klaus tog pungen og gav den til de tre enker, hver eneste mønt. Jeg har aldrig set noget så dumt. Jeg græd som et barn.|O primeiro no bote! Rá! Ele nunca devia ter dito isso. O Klaus pegou a bolsa e deu às três viúvas, até a última moeda. Nunca vi nada tão bobo. Chorei feito criança.
Klaus lyver|Klaus está mentindo
Så gav jeg Krag pungen, og han løb! Lige ind i de elleve, der overlevede. De kendte ham godt. Klaus fik pungen, og enkerne fik pengene. Det endte godt, men det var ikke din skyld.|Então dei a bolsa ao Krag, e ele correu! Direto para cima dos onze sobreviventes. Eles o conheciam bem. O Klaus ficou com a bolsa, e as viúvas com o dinheiro. Acabou bem, mas não graças a você.
En kaptajn uden skib. Kan du forestille dig noget mere sørgeligt? Har du en mønt?|Um capitão sem navio. Consegue imaginar coisa mais triste? Tem uma moeda?
Godt, godt! Jeg var passager. På første klasse!|Está bem, está bem! Eu era passageiro. De primeira classe!
Jeg har aldrig løjet i mit liv. Bortset fra den dag. Og i dag.|Nunca menti na vida. Tirando aquele dia. E hoje.
Jeg venter på tidevandet. Det skylder mig tre mand.|Espero a maré. Ela me deve três homens.
Jeg har skrevet de tre navne på et bræt. Det næste skib skal hedde det hele.|Escrevi os três nomes numa tábua. O próximo navio vai levar todos eles.
Man går ikke fra roret. Det er ikke modigt. Det er bare arbejdet.|Não se larga o leme. Não é coragem. É só o trabalho.
Kom herover! Du er den første i dag, der ikke har banket på.|Venha cá! Você é a primeira pessoa hoje que não bateu na porta.
Jeg bager stadig. Ellers glemmer byen, hvordan den plejede at dufte.|Ainda faço pão. Senão a cidade esquece o cheiro que tinha.
Ingen bankede i nat. Jeg vågnede alligevel. Så bagte jeg boller.|Ninguém bateu esta noite. Acordei do mesmo jeito. Aí fiz pãezinhos.
Tag en bolle. Tag to. Du er alt for tynd til at redde nogen.|Pegue um pãozinho. Pegue dois. Magro assim ninguém salva ninguém.
Den, der banker|Aquele que Bate à Porta
Der er nogen, der banker på min dør hver nat klokken tre. Tre slag. Og når jeg åbner, er gaden tom.|Alguém bate à minha porta toda noite às três. Três batidas. E quando abro, a rua está vazia.
I går strøede jeg mel på trappen. I morges var der spor i det. Fødder, der går væk fra døren. Ingen, der går hen til den.|Ontem espalhei farinha no degrau. Hoje de manhã havia pegadas. Pés que se afastam da porta. Nenhum que chega até ela.
Jeg er bager, skat, ikke tåbelig. Følg melet, før det blæser væk.|Sou padeira, meu bem, não boba. Siga a farinha antes que o vento leve.
Godt barn. Og bank ikke på noget derude. Man ved aldrig, hvem der åbner.|Boa criança. E não bata em nada lá fora. Nunca se sabe quem abre.
Så lægger jeg en stol for døren igen. Den er tung nok.|Então ponho uma cadeira na porta de novo. É pesada o bastante.
Melet, skat. Følg melet. Det går ud ad gaden.|A farinha, meu bem. Siga a farinha. Vai rua abaixo.
Var den inde i huset hele tiden? Den bankede for at komme ud? Åh, nej. Nej, det vil jeg ikke tænke på. Tag dem her på, og lad os tale om noget andet.|Estava dentro da casa o tempo todo? Batia para sair? Ah, não. Não, não quero pensar nisso. Calce estas, e vamos falar de outra coisa.
Følg sporene af mel|Siga as pegadas de farinha
Hvide fodspor på brostenene. De begynder inde bag døren.|Pegadas brancas nas pedras da rua. Começam do lado de dentro da porta.
Tre slag. Lige bag dig.|Três batidas. Bem atrás de você.
Fæld den, der banker|Abata aquele que bate à porta
Klokken er, hvad den er, og alt er ikke vel.|São as horas que são, e nem tudo vai bem.
Jeg er byens sidste vægter. Eller den første. Det kommer an på, hvad der sker nu.|Sou o último vigia da cidade. Ou o primeiro. Depende do que acontecer agora.
Klokken er ti, og alt er vel. Åh, hvor har jeg savnet at sige det.|São dez horas, e tudo vai bem. Ah, que saudade de dizer isso.
Der gik et gardin til side i går. En rigtig hånd. Jeg vinkede.|Ontem uma cortina se abriu. Uma mão de verdade. Eu acenei.
Alt er vel|Tudo Vai Bem
I tredive år gik jeg gennem gaderne og råbte, at alt var vel. Så en nat var det løgn, og jeg råbte det alligevel.|Por trinta anos andei pelas ruas gritando que tudo ia bem. Até que uma noite era mentira, e gritei mesmo assim.
De låste dørene, fordi jeg sagde, de kunne sove. Dem skylder jeg en nat, hvor det er sandt.|Trancaram as portas porque eu disse que podiam dormir. Devo a eles uma noite em que seja verdade.
Tænd lygterne på min rute. Så går vi vagten sammen, dig og mig. Én nat, og så råber jeg det igen.|Acenda os lampiões da minha ronda. Depois fazemos a vigia juntos, você e eu. Uma noite, e aí eu grito de novo.
Lygterne først. Så klokken på torvet. Gå midt på gaden, så de kan høre dig.|Primeiro os lampiões. Depois o sino da praça. Ande no meio da rua, para que ouçam você.
Nej. Det forstår jeg. Jeg sagde også selv nej, den nat det gjaldt.|Não. Eu entendo. Eu também disse não, na noite que importava.
Lygterne på ruten, og så vagten. Jeg øver mig på at råbe.|Os lampiões da ronda, e depois a vigia. Estou treinando o grito.
Klokken er seks! Alt er vel! Hører du det? Alt er vel, og det er sandt! Kom her med dit våben. En vægter ved, hvordan man holder en klinge skarp i fugtig luft.|São seis horas! Tudo vai bem! Está ouvindo? Tudo vai bem, e é verdade! Me dê sua arma. Um vigia sabe manter uma lâmina afiada no ar úmido.
Slukket gadelygte|Lampião apagado
Tænd lygterne på Valdemars rute|Acenda os lampiões da ronda de Valdemar
Lygten tænder. Et sted over dig bliver en skodde åbnet en lille smule.|O lampião se acende. Em algum lugar acima, uma janela se entreabre.
To lygter. Der er nogen, der hvisker bag en dør, og de lyder som mennesker.|Dois lampiões. Alguém cochicha atrás de uma porta, e parece gente.
Den sidste. Nu kan man se fra den ene ende af gaden til den anden.|O último. Agora dá para ver de uma ponta à outra da rua.
Vægterens klokke|O sino do vigia
Ring med vægterens klokke, og hold vagt, til det bliver morgen|Toque o sino do vigia e fique de guarda até amanhecer
Klokken lyder gennem de tomme gader. Alt det, der ikke bor her, vender hovedet.|O sino soa pelas ruas vazias. Tudo o que não mora aqui vira a cabeça.
Morgenen kommer mellem tagene, og ingen er kommet forbi dig.|A manhã chega entre os telhados, e ninguém passou por você.
Sæt fødderne let. Den hører sne, der bliver trådt på.|Pise leve. Ela ouve a neve sob os pés.
Kulden er ærlig. Den siger, hvad den vil, og så gør den det.|O frio é honesto. Diz o que quer, e depois faz.
Jeg begravede hende ordentligt. Hun var en bedre jæger end mig.|Eu a enterrei direito. Ela caçava melhor do que eu.
Mit ansigt? Ja, det var hende. Men jeg skød først. Vi var lige gode om det.|Meu rosto? Sim, foi ela. Mas eu atirei primeiro. A culpa foi dos dois.
Hvidtand|Caninos Brancos
For tolv år siden skød jeg en hvalp. Moren så på mig. Hun løb ikke. Hun så bare på mig.|Há doze anos matei um filhote. A mãe olhou para mim. Não fugiu. Só olhou para mim.
Siden har hun fulgt mig hver vinter. Hun har taget mine hunde, én om året. Nu er der ikke flere hunde.|Desde então ela me segue todo inverno. Levou meus cães, um por ano. Agora não há mais cães.
Jeg er for gammel til at gøre det, og for stolt til at løbe. Gør det hurtigt. Det skylder jeg hende.|Sou velho demais para fazer isso, e orgulhoso demais para fugir. Faça rápido. Devo isso a ela.
Hun var her i nat. Sporene er friske. Vis hende respekt.|Ela esteve aqui esta noite. Os rastros são frescos. Mostre respeito.
Så venter vi, hun og jeg. Vi er gode til det.|Então esperamos, ela e eu. Somos bons nisso.
Følg sporene. Er de dybe, står hun stille og ser på dig.|Siga os rastros. Se forem fundos, ela está parada, olhando para você.
Så er det forbi. Tolv år. Jeg troede, jeg ville blive glad. Giv mig din klinge. Jeg har en sten, der kun har slebet én kniv, og den kniv skal ikke bruges mere.|Então acabou. Doze anos. Achei que ficaria feliz. Me dê sua lâmina. Tenho uma pedra que só afiou uma faca, e essa faca não vai mais ser usada.
Følg Hvidtands spor|Siga os rastros de Caninos Brancos
Poter, større end din hånd. Hun går i en bue rundt om lejren, igen og igen.|Patas maiores que a sua mão. Ela dá voltas no acampamento, de novo e de novo.
Hun har hørt dig for længst. Hun har bare ventet på, at du kom tæt nok på.|Ela ouviu você faz tempo. Só esperava que chegasse perto o bastante.
Fæld Hvidtand|Abata Caninos Brancos
Bliv ved med at gå rundt! Står du stille, bliver du en af dem.|Não pare de andar! Quem fica parado vira um deles.
Folk tror, man fryser ihjel. Man sætter sig bare ned og bliver enig med kulden.|As pessoas acham que a gente morre congelada. A gente só se senta e entra em acordo com o frio.
Jeg kan mærke mine tæer! Alle otte!|Sinto os dedos dos pés! Todos os oito!
Her er varmt nok til at være uvenner. Det er luksus.|Aqui está quente o bastante para brigar. É um luxo.
Der kom to til i nat. De så røgen. Nu er vi tre.|Chegaram mais dois esta noite. Viram a fumaça. Agora somos três.
Der er sten et sted herude, hvor sneen aldrig bliver liggende. Jeg har set det én gang, fra en bakke, som en mørk plet i alt det hvide.|Em algum lugar aqui há pedras onde a neve nunca assenta. Vi uma vez, de um morro, como uma mancha escura em todo esse branco.
Kan man bo dér, kan man bo herude. Så behøver ingen at gå sydpå og dø af det i stedet.|Se dá para viver ali, dá para viver aqui. Aí ninguém precisa ir para o sul e morrer disso.
Min slæde er i stykker, og mine fingre er ikke meget bedre. Gå med mig, og hold ulvene fra mig.|Meu trenó quebrou, e meus dedos não estão muito melhores. Venha comigo e mantenha os lobos longe.
Så går vi nu. Ikke om lidt. Nu.|Então vamos agora. Não daqui a pouco. Agora.
Fint. Så går jeg i cirkler lidt endnu.|Tudo bem. Então ando em círculos mais um pouco.
Vi står stille. Hvorfor står vi stille?|Estamos parados. Por que estamos parados?
Den er varm. Læg hånden på! Den er varm! Her bliver jeg, og herfra flytter ingen mig. Tag min pels, jeg får ikke brug for den mere. Det har jeg aldrig sagt før.|Está quente. Ponha a mão! Está quente! Fico aqui, e daqui ninguém me tira. Leve meu casaco de pele, não vou mais precisar. Nunca disse isso antes.
Følg Gunhild til de varme sten|Leve Gunhild até as pedras quentes
Slå du! Jeg hopper på stedet imens!|Lute você! Eu fico pulando no lugar enquanto isso!
Mit råd: Tænk aldrig på suppe. Nu gjorde jeg det. Pokkers.|Meu conselho: nunca pense em sopa. Pensei agora. Droga.
Jeg havde en mand. Han satte sig ned lige derovre. Vi går videre.|Eu tinha um marido. Ele se sentou logo ali. Vamos em frente.
Sneen er våd her. Våd! Ved du, hvad det betyder?|A neve aqui está molhada. Molhada! Sabe o que isso significa?
Kom du nedefra? Fra havet? Lugter det stadig af tang?|Você veio lá de baixo? Do mar? Ainda tem cheiro de alga?
Jeg var fisker engang. Nu hugger jeg hul i isen og bliver skuffet.|Já fui pescador. Agora abro buracos no gelo e me decepciono.
Villads! Han skylder mig stadig en båd. Jeg skylder ham to.|Villads! Ele ainda me deve um barco. Eu devo dois a ele.
Når isen går, går jeg også. Hjem. Tænk, at det ord stadig virker.|Quando o gelo se for, eu vou também. Para casa. E não é que essa palavra ainda funciona?
Flaskepost|Mensagem na Garrafa
Jeg har en ven ved kysten. Villads. Vi delte båd i tyve år, og så sagde jeg noget dumt om hans net.|Tenho um amigo no litoral. O Villads. Dividimos um barco por vinte anos, e aí eu disse uma bobagem sobre as redes dele.
Jeg har skrevet tre breve til ham. Jeg puttede dem i flasker og lagde dem på isen. Dybt inde tænkte jeg nok, at de aldrig ville nå frem.|Escrevi três cartas para ele. Pus em garrafas e deixei no gelo. No fundo, acho que eu sabia que nunca chegariam.
Nu vil jeg gerne have, at det ene når frem. Find en flaske, der ikke er knust, og giv ham den.|Agora quero que uma chegue. Ache uma garrafa que não esteja quebrada e entregue a ele.
Isen har flyttet dem. Den flytter alt. Se efter noget, der blinker.|O gelo as levou para outro lugar. Ele leva tudo. Procure algo que brilhe.
Nej. Det var nok også det, jeg håbede på.|Não. Acho que era isso mesmo que eu esperava.
Bare én hel flaske. Og så Villads, ved vandet. Han råber meget. Det er sådan, han er glad.|Só uma garrafa inteira. E depois o Villads, perto da água. Ele grita muito. É o jeito dele de ser feliz.
Han grinede? Højt? Så er vi venner igen. Tyve år og én flaske. Tag den her, den er fra dengang, jeg var ung og troede, jeg skulle slås.|Ele riu? Alto? Então somos amigos de novo. Vinte anos e uma garrafa. Leve isto, é de quando eu era jovem e achava que ia lutar.
En flaske i isen|Uma garrafa no gelo
Find Halvors flasker i sneen|Encontre as garrafas de Halvor na neve
Den er knust. Blækket er løbet ud i isen som en lille blå sø.|Está quebrada. A tinta escorreu pelo gelo como um laguinho azul.
Den her er hel. Der står "Undskyld" uden på, med store bogstaver.|Esta está inteira. Do lado de fora está escrito "Desculpe", em letras grandes.
Giv Halvors brev til Villads ved kysten|Entregue a carta de Halvor a Villads no litoral
Fra Halvor? Den gamle torsk! Lever han? Hvad skriver han? "Dine net var fine nok." Fine nok!|Do Halvor? Aquele bacalhau velho! Está vivo? O que ele escreve? "Suas redes até que eram boas." Até que eram boas!
Tyve år har han brugt på at skrive det! Ha! Sig, at hans gamle plads i båden er tom. Den har den været hele tiden.|Levou vinte anos para escrever isso! Rá! Diga que o velho lugar dele no barco está vazio. Esteve esse tempo todo.
Han vil blive glad|Ele vai ficar feliz
Sig ikke noget! Nej, sig noget. Bare ikke i den tone.|Não diga nada! Não, diga alguma coisa. Só não nesse tom.
Bjerget synger hele tiden. De fleste hører det bare som vind.|A montanha canta o tempo todo. A maioria só ouve vento.
Nu er sangen hel. Jeg sov for første gang i et år.|Agora a canção está inteira. Dormi pela primeira vez em um ano.
Kirstens mand hørte bjerget helt nede fra Gravmarken. Han må have haft gode ører.|O marido da Kirsten ouvia a montanha lá dos Campos das Tumbas. Devia ter bom ouvido.
Hvis alle klokker ringede på én gang, ville verden så stemme? Jeg spørger bare.|Se todos os sinos tocassem de uma vez, o mundo ficaria afinado? Só estou perguntando.
Den manglende tone|A Nota que Falta
Bjerget synger en sang med syv toner. Jeg har skrevet dem alle sammen ned, undtagen én. Der, hvor den skulle være, er der bare et hul.|A montanha canta uma canção de sete notas. Escrevi todas, menos uma. Onde ela devia estar há só um buraco.
De hele krystaller husker resten. Rør ved tre af dem, og lyt med hånden. Så ved du, hvordan hullet lyder.|Os cristais inteiros se lembram do resto. Toque em três e escute com a mão. Aí você vai saber como soa o buraco.
Og så skal du finde en, der kender den sidste tone. Jeg tror, det er en klokker. Det lyder som en klokker.|E depois você precisa achar alguém que conheça a última nota. Acho que é um sineiro. Soa como um sineiro.
Du har varme hænder. Det er godt. Krystaller er generte.|Você tem mãos quentes. Isso é bom. Cristais são tímidos.
Så lytter jeg til hullet lidt endnu. Det er næsten også musik.|Então escuto o buraco mais um pouco. É quase música também.
Tre krystaller og en klokker. Nynner du? Bliv ved med at nynne!|Três cristais e um sineiro. Está cantarolando? Continue!
Vis mig den. Nej, syng den! Der! Der var den! Hører du bjerget? Det trækker vejret! Luk øjnene. Nu er der en tone i dig, som ingen kan tage.|Mostre para mim. Não, cante! Aí! Era essa! Está ouvindo a montanha? Ela respira! Feche os olhos. Agora há em você uma nota que ninguém pode tirar.
Syngende krystal|Cristal cantante
Lyt til tre syngende krystaller|Escute três cristais cantantes
To toner. De går opad, som et spørgsmål.|Duas notas. Sobem, como uma pergunta.
To mere. De svarer, men de svarer ikke helt.|Mais duas. Respondem, mas não por completo.
De to sidste, og så stilhed. Du ved præcis, hvor lang den er.|As duas últimas, e depois o silêncio. Você sabe exatamente quanto ele dura.
Spørg klokkerens enke Kirsten på Gravmarken om den sidste tone|Pergunte pela última nota a Kirsten, a viúva do sineiro, nos Campos das Tumbas
Nyn det igen. Ja. Ja, den kender jeg. Den nynnede min mand hver aften, når han gik op ad trappen til klokken.|Cantarole de novo. Sim. Sim, essa eu conheço. Meu marido a cantarolava toda noite ao subir a escada do sino.
Han sagde, at bjergene havde glemt slutningen, og at en eller anden måtte huske den for dem. Jeg troede, det var noget, han fandt på.|Ele dizia que as montanhas tinham esquecido o final, e que alguém precisava lembrar por elas. Achei que era invenção dele.
Hør efter. Sådan her ender den.|Escute. É assim que termina.
Jeg tager den med hjem til bjerget|Vou levá-la de volta à montanha
Hallo! Hallo, hallo! Hørte du det? Det var kun mig, der sagde det første.|Olá! Olá, olá! Ouviu isso? Eu só disse o primeiro.
Jeg bærer ting op, og jeg bærer ting ned. Bjerget er ligeglad. Det er det, jeg kan lide ved det.|Levo coisas para cima e trago coisas para baixo. A montanha nem liga. É disso que gosto nela.
Hallo! Hør? Stille. Pragtfuldt.|Olá! Ouviu? Silêncio. Maravilha.
Jeg siger stadig godnat til det. Det svarer ikke. Det er sådan, det skal være.|Ainda digo boa noite para ele. Ele não responde. É assim que deve ser.
Ekkoet, der svarede|O Eco que Respondeu
Alle råber hallo heroppe. Det gør man bare. Og ekkoet siger hallo igen.|Aqui em cima todo mundo grita olá. É o costume. E o eco diz olá de volta.
I går råbte jeg hallo, og ekkoet sagde: "Hvem er der?"|Ontem gritei olá, e o eco disse: "Quem está aí?"
Jeg løb. Men i nat hørte jeg det uden for teltet. Det øvede sig på mit navn. Find det, før det kan det ordentligt!|Saí correndo. Mas esta noite o ouvi do lado de fora da tenda. Estava treinando o meu nome. Encontre-o antes que ele aprenda!
Der er støv af krystal, hvor det har gået. Og du, sig ikke dit navn højt.|Há pó de cristal por onde ele passou. E olhe, não diga seu nome em voz alta.
Nej? Nej? Hørte du? Det sagde det to gange!|Não? Não? Ouviu? Ele disse duas vezes!
Følg støvet! Og hvis jeg kalder på dig, så er det måske ikke mig!|Siga o pó! E se eu chamar você, talvez não seja eu!
Hallo? Hallo! Ingenting! Ingenting overhovedet! Åh, det er den bedste lyd, jeg har hørt! Den her fandt jeg, dér hvor det boede. Tag den, før den siger noget.|Olá? Olá! Nada! Nadinha! Ah, é o melhor som que já ouvi! Achei isto onde ele morava. Leve antes que diga alguma coisa.
Følg sporet af krystalstøv|Siga o rastro de pó de cristal
Glitrende støv i trin, der er for lange til et menneske.|Pó cintilante em passos longos demais para uma pessoa.
Hallo, siger nogen med din egen stemme.|"Olá", diz alguém com a sua própria voz.
Ekkoet|O Eco
Få Ekkoet til at tie|Cale o Eco
Den sjette vagt|A Sexta Vigia
Sten uden sne|Pedras sem Neve
Ildmoder|Mãe do Fogo
Ild, tæt på|Fogo, de perto
Gå helt ind i flokken, og lad ilden springe fra fjende til fjende.|Entre no meio do bando e deixe o fogo saltar de inimigo em inimigo.
Løbeild|Fogo Alastrante
Dine slag brænder mere, og du gør 10 % mere skade mod det, der brænder. Dør en brændende fjende, springer ilden videre til tre andre.|Seus golpes queimam mais, e você causa 10% mais dano ao que está queimando. Quando um inimigo em chamas morre, o fogo salta para outros três.
Ildfugl|Pássaro de Fogo
En fugl af ild flyver gennem fjenderne og hjem til dig igen. Den rammer på begge ture og sætter ild til jorden.|Um pássaro de fogo atravessa os inimigos e volta até você. Acerta na ida e na volta e incendeia o chão.
Bålet går|A Fogueira Ambulante
Du bliver selv til ild i otte sekunder. Alt i nærheden brænder, du løber hurtigere og tager halvt så meget skade. Til sidst springer bålet.|Você vira fogo por oito segundos. Tudo por perto queima, você corre mais rápido e sofre metade do dano. No fim, a fogueira explode.
Stormvinter|Inverno de Tempestades
Is og lyn, på afstand|Gelo e raios, à distância
Bliv på afstand. Frys dem først, og lad så lynet knuse dem.|Mantenha distância. Congele-os primeiro e deixe o raio estilhaçá-los.
Statisk kulde|Frio Estático
Dine almindelige skud køler, og du gør 10 % mere skade mod kolde fjender. Rammer et lyn en kold fjende, springer isen og river alle omkring den.|Seus tiros básicos resfriam, e você causa 10% mais dano a inimigos gelados. Se um raio acerta um inimigo gelado, o gelo estilhaça e rasga todos em volta.
Lynkrystal|Cristal da Tempestade
En krystal af is vokser op og fryser alle omkring den. Så slår lynet ned i den, og den springer.|Um cristal de gelo cresce e congela todos em volta. Então um raio cai nele, e ele estilhaça.
Den hvide storm|A Tempestade Branca
En snestorm følger dig i otte sekunder. Den gør alle langsomme, og lynene slår ned i dem. Til sidst fryser alt til.|Uma nevasca segue você por oito segundos. Deixa todos lentos, e raios caem neles. No fim, tudo congela.
Hvirvlen flyver frem, bliver stående og trækker fjenderne ind. Du heles, når den rammer.|O redemoinho avança, para no lugar e puxa os inimigos. Cura você quando acerta.
Dolkene flyver ud til alle sider og kommer hjem igen. Hver dolk, du griber, giver mana.|As adagas voam para todos os lados e voltam. Cada adaga que você pega dá mana.
Stormen jager selv, trækker fjenderne ind og varer længere for hvert drab.|A tempestade caça sozinha, puxa os inimigos e dura mais a cada abate.
En skygge bliver stående og eksploderer, og dræber du en fjende, kan du springe igen.|Uma sombra fica para trás e explode, e se você mata um inimigo pode saltar de novo.
Tre bølger efter hinanden, og hver af dem fryser fjenderne fast.|Três ondas em seguida, e cada uma congela os inimigos no lugar.
To tvillinger, som begge gør dine andre evner efter.|Dois gêmeos que imitam suas outras habilidades.
Stødet løber som en bølge gennem jorden, og skjoldet flyver ud og springer mellem fjenderne.|O impacto corre pelo chão como uma onda, e o escudo voa e quica entre os inimigos.
Tre stormløb lige efter hinanden, og hvert af dem efterlader et spor af ild.|Três investidas seguidas, e cada uma deixa um rastro de fogo.
En lang, brændende revne åbner sig, og jorden ryster tre gange mere, hvor du slog.|Uma longa fenda em chamas se abre, e o chão treme mais três vezes onde você bateu.
Viet jord brænder og heler dig, mens tre sole kredser om dig.|O solo sagrado queima e cura você, enquanto três sóis giram à sua volta.
To riddere af lys rejser sig, og fjenderne stivner, mens du heles for hver af dem.|Dois cavaleiros de luz se erguem, e os inimigos se paralisam enquanto você se cura por cada um deles.
Søjlerne marcherer ud i et kors, og jorden bliver ved med at brænde bag dem.|As colunas avançam em cruz, e o chão continua queimando atrás delas.
En stor, langsom sol ruller fremad, kaster ildkugler efter fjenderne og springer til sidst i otte mere.|Um sol grande e lento rola para a frente, lança bolas de fogo nos inimigos e no fim estoura em mais oito.
Tre meteorer falder, og hver af dem efterlader et krater af lava.|Três meteoros caem, e cada um deixa uma cratera de lava.
Ilden følger med dig, og fjenderne bliver trukket sammen, hvor den falder.|O fogo segue você, e os inimigos são puxados para onde ele cai.
Fjenderne fryser helt fast, og tolv istapper skyder ud fra dig.|Os inimigos congelam por completo, e doze estacas de gelo disparam de você.
En kugle af lyn driver fremad, og hvert lyn fra den springer to gange videre.|Uma bola de raios avança, e cada raio salta mais duas vezes.
Kulden følger dig, fryser dem fast, der er tæt på, og sprænges til sidst.|O frio segue você, congela quem está perto e no fim estoura.
Et kæmpe skelet slår i jorden, og to skeletskytter skyder bag det.|Um esqueleto gigante golpeia o chão, e dois arqueiros esqueletos atiram atrás dele.
Tre spyd på én gang, og hver fjende, de rammer, sender splinter videre.|Três lanças de uma vez, e cada inimigo atingido espalha estilhaços.
Knogler kredser om dig, og et fængsel holder fjenderne og falder sammen om dem.|Ossos giram à sua volta, e uma prisão segura os inimigos e desaba sobre eles.
Leen svinger hele vejen rundt og flyver så ud og hjem igen.|A foice gira por completo, depois voa e volta.
Du heles af de forbandede, og dør en af dem, springer forbandelsen videre.|Os amaldiçoados curam você, e quando um morre a maldição salta adiante.
En stor grav følger dig og trækker alle ind i sig.|Uma grande tumba segue você e puxa todos para dentro.
En golem og to faldne rejser sig. Golemen eksploderer, når den falder.|Um golem e dois caídos se erguem. O golem explode ao cair.
Dør nogen af braget, eksploderer de også, og hvert brag efterlader en grøn sky.|Quem morre na explosão explode também, e cada estouro deixa uma nuvem verde.
Pilene drejer selv efter fjenderne og springer i stumper, når de rammer.|As flechas se viram sozinhas para os inimigos e se estilhaçam ao acertar.
Pilen eksploderer i den første, den rammer, og sender lyn videre fra alle i braget.|A flecha explode no primeiro que acerta e lança raios de todos os atingidos pela explosão.
Brændende pile falder omkring dig, hvor du end går.|Flechas em chamas caem à sua volta, aonde quer que você vá.
Tre små miner, der fryser alle omkring dem, når de springer.|Três minas pequenas que congelam todos em volta quando explodem.
Du kan springe to gange i træk, og der ligger en fælde begge steder.|Você pode saltar duas vezes seguidas, e fica uma armadilha nos dois lugares.
Falken flyver rundt om dig, mens en falk mere jager.|O falcão voa à sua volta enquanto outro falcão caça.
Røg skjuler dig, og tre åndefalke jager med.|A fumaça esconde você, e três falcões espirituais caçam junto.
Vælg din vej|Escolha seu caminho
Vejens evne|Habilidade do caminho
Begge former|As duas formas
Vejens ultimative evne|Habilidade suprema do caminho
Mesterpoint|Pontos de maestria
Læg den på en knap under Evner|Ponha em um botão em Habilidades
Begge former på én gang|As duas formas de uma vez
Du er nået til toppen|Você chegou ao topo
Fra nu af giver erfaring mesterpoint|De agora em diante, a experiência dá pontos de maestria
Ny evne: {0}|Nova habilidade: {0}
Vælg {0}|Escolher {0}
En af dine evner kan få begge sine former på én gang. Tryk på dit billede, og vælg den|Uma das suas habilidades pode ter as duas formas de uma vez. Toque no seu retrato e escolha
Du er klar til at vælge din vej. Tryk på dit billede, og se de to veje|Você já pode escolher seu caminho. Toque no seu retrato e veja os dois caminhos
Din vej|Seu caminho
Ingen af dine evner har rang {0} endnu.|Nenhuma das suas habilidades tem grau {0} ainda.
niveau {0}|nível {0}
Skiftes i lejren|Troca no acampamento
Skift for {0} guld|Trocar por {0} de ouro
Begge på én gang|As duas de uma vez
{0} af {1} brugt|{0} de {1} usados
Flyttes hertil fra {0}.|Vem para cá de {0}.
Begge|As duas
Pointene gælder stadig, og der kommer flere efter niveau {0}|Os pontos continuam valendo, e vêm mais depois do nível {0}
Mesterskab {0}. Pointene gælder stadig, og der kommer flere efter niveau {1}.|Maestria {0}. Os pontos continuam valendo, e vêm mais depois do nível {1}.
Nedgange|Descidas
Veje til andre lande|Caminhos para outras terras
Tryk på det lille kort for at se hele landet|Toque no mapinha para ver a terra inteira
{0} står lige ved siden af dig|{0} está bem ao seu lado
Vaks, Samira, Vips og Lærke|Rusty, Samira, Vips e Lærke
Nu ser du mig!|Agora você me vê!
Blink, og du er død!|Pisque, e você está morto!
For langsomme. Alle sammen.|Lentos demais. Todos vocês.
Hvem er den næste?|Quem é o próximo?
Jeg bløder. Lad os få det overstået.|Estou sangrando. Vamos acabar logo com isso.
Ikke her. Ikke sådan her.|Aqui não. Assim não.
Åh, du skal med mig.|Ah, você vem comigo.
Nogen døde for den her. Heldigt for mig.|Alguém morreu por isto. Sorte minha.
De store falder på samme måde.|Os grandes caem do mesmo jeito.
Alle har et blødt punkt. Jeg finder dit.|Todo mundo tem um ponto fraco. Vou achar o seu.
Du hørte mig ikke komme. Det gør de aldrig.|Você não me ouviu chegar. Nunca ouvem.
Hvad sagde jeg? Et blødt punkt.|O que eu disse? Um ponto fraco.
Ned med dig.|Para o chão.
Hurtigere. Jeg kan mærke det.|Mais rápido. Dá para sentir.
Hør klokken!|Ouçam o sino!
Fald på knæ!|De joelhos!
Muren står endnu!|O muro continua de pé!
Kom bare! Alle sammen!|Podem vir! Todos vocês!
Jeg står stadig op!|Ainda estou de pé!
Så hårdt slår du altså.|Então é assim que você bate.
Godt stål. Det skal bæres med ære.|Bom aço. Deve ser usado com honra.
Nogen passede godt på den her.|Alguém cuidou bem disto.
Du kommer ikke forbi mig.|Você não vai passar por mim.
Jeg har begravet større end dig.|Já enterrei maiores que você.
Løft dit våben. Jeg slår ingen bagfra.|Erga sua arma. Não ataco ninguém pelas costas.
Hvil nu. Det er forbi.|Descanse agora. Acabou.
Endnu en grav at passe.|Mais um túmulo para cuidar.
Skjoldet føles lettere.|O escudo parece mais leve.
Lad himlen brænde!|Que o céu queime!
Aske til aske!|Cinzas às cinzas!
Nogen skal feje op efter mig.|Alguém vai ter que varrer depois de mim.
Var det varmt nok?|Estava quente o bastante?
Ilden er ved at gå ud!|O fogo está se apagando!
Hold dem væk fra mig!|Mantenham eles longe de mim!
Den gløder jo. Den er min.|Olha, está brilhando. É meu.
Sikke en smuk lille ting.|Que coisinha linda.
Du ser ud til at kunne brænde.|Você tem cara de quem queima bem.
Jeg er blevet brændt før. Nu er det din tur.|Já me queimaram antes. Agora é a sua vez.
Store ord. Er du også brændbar?|Belas palavras. E você queima também?
Og så var der kun aske.|E então só restaram cinzas.
Du brændte længere end de fleste.|Você queimou mais tempo que a maioria.
Den brænder klarere nu.|Agora queima mais forte.
Op med jer! Alle sammen!|De pé! Todos vocês!
De døde går med mig!|Os mortos andam comigo!
Tak. Jeg manglede folk.|Obrigado. Eu precisava de gente.
Læg jer ned. Eller rejs jer igen.|Deitem-se. Ou levantem de novo.
Ikke endnu. Jeg har ikke gravet min egen.|Ainda não. Não cavei a minha.
Så tæt på plejer jeg ikke at stå.|Não costumo ficar tão perto.
Den døde får ikke brug for den.|O morto não vai precisar.
Man finder altid noget, når man graver.|Sempre se acha alguma coisa cavando.
Jeg skal bruge en større kiste.|Vou precisar de um caixão maior.
Jeg har allerede taget mål af dig.|Já tirei suas medidas.
Du har mange sjæle. Dem tager jeg med.|Você tem muitas almas. Vou levá-las.
Seks fod ned. Måske syv.|Sete palmos. Talvez oito.
Velkommen i flokken.|Bem-vindo ao bando.
De hører mig tydeligere nu.|Agora eles me ouvem melhor.
Slip dem alle løs!|Que voem todas!
Se op!|Olhem para cima!
Ingen slipper væk!|Ninguém escapa!
Jeg ramte dem alle. Talte du?|Acertei todos. Você contou?
Jeg må have afstand!|Preciso de distância!
Den ramte. Det sker ikke igen.|Essa acertou. Não vai se repetir.
Falken så den først.|O falcão viu primeiro.
Godt fund. Den tager vi.|Bom achado. Vamos levar.
Stort mål. Svært at ramme ved siden af.|Alvo grande. Difícil errar.
Jagten er slut. Der står du.|A caçada acabou. Aí está você.
Falken er sulten, og du er langsom.|O falcão está com fome, e você é lerdeza pura.
Rent skud.|Tiro limpo.
Godt bytte. Kom, lad os gå videre.|Boa presa. Venha, vamos em frente.
Jeg ser længere nu.|Agora enxergo mais longe.
Hænderne og brystet kan slås i stykker|As mãos e o peito podem ser quebrados
Dag {0}|Dia {0}
Som før|Como antes
Intet nyt endnu|Nada de novo ainda
Ny ultimativ|Nova suprema
Niveau {0}: ny ultimativ evne|Nível {0}: nova habilidade suprema
Niveau {0}: ny evne|Nível {0}: nova habilidade
Den er ladet op. Tryk på knappen, der lyser|Está carregada. Toque no botão que brilha
Tryk på knappen, der lyser|Toque no botão que brilha
Tryk på knappen, der lyser. Før lå {0} der|Toque no botão que brilha. Antes ali ficava: {0}
Tryk på dit billede, og se de to veje|Toque no seu retrato para ver os dois caminhos
Tryk på dit billede, og vælg evnen|Toque no seu retrato e escolha a habilidade
Begge former til en evne mere|As duas formas para mais uma habilidade
Ny ultimativ: {0}|Nova suprema: {0}
Vælg en evne, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Escolha uma habilidade que terá as duas formas de uma vez. Até agora só dava para ter uma. Você pode mudar no acampamento.
Vælg to evner, der skal have begge sine former på én gang. Før måtte du nøjes med den ene. Du kan flytte det i lejren.|Escolha duas habilidades que terão as duas formas de uma vez. Até agora só dava para ter uma. Você pode mudar no acampamento.
Begge former igen|As duas formas de novo
Helt|Herói
Udgave {0}|Versão {0}
Spillet er opdateret|O jogo foi atualizado
På nu, niveau {0}|Em uso, nível {0}
Ny, niveau {0}|Novo, nível {0}
I tasken, niveau {0}|Na bolsa, nível {0}
I kisten, niveau {0}|No baú, nível {0}
På dig|Em você
Virker altid|Sempre ativo
Ventetid {0} sek.|Recarga {0} s
Koster ikke mana. Ventetiden er kortere, når du parerer|Não custa mana. A recarga é menor quando você apara
Dagmar|Dagmar
Joar|Joar
Halfred|Halfred
Merete|Merete
Terkel|Terkel
Du bandt hende op|Você a desamarrou
Giver op|Rende-se
Holder øje med vejen|Vigia o caminho
På vej hjem|A caminho de casa
Der er lys i vinduerne på Gravmarken. Nogen er begyndt at kalde det hjem.|Há luz nas janelas dos Campos das Tumbas. Alguém começou a chamar aquilo de lar.
Abbeden er kommet i jorden. Jeg gravede selv, og jeg gravede dybt.|O abade está debaixo da terra. Eu mesmo cavei, e cavei fundo.
De siger, at du gik ind i klostret alene. Jeg turde ikke engang gå hjem alene.|Dizem que você entrou no mosteiro sem ninguém. Eu não tinha coragem nem de ir para casa sozinha.
I nat sov jeg hele natten. Nu, hvor Morvar er væk, er klokken bare en klokke igen.|Dormi a noite inteira. Agora que Morvar se foi, o sino voltou a ser só um sino.
Vandet er klart, efter at abbeden faldt. Jeg kan se fiskene. De kan også se mig.|A água está limpa desde que o abade caiu. Eu vejo os peixes. Eles também me veem.
Fårene sover liggende nu. Det har de ikke gjort, så længe Morvar levede.|As ovelhas agora dormem deitadas. Não faziam isso enquanto Morvar vivia.
Da kæmpen væltede, sprang to af mine grave op. Jeg klager ikke. Jeg siger det bare.|Quando o gigante tombou, dois dos meus túmulos se abriram. Não estou reclamando. Só estou dizendo.
Kæmpen gik hen over min mark hvert efterår. I år kan jeg så noget.|O gigante atravessava meu campo todo outono. Este ano posso plantar.
Var det dig, der var nede i Rugehulen? Der er ikke flere ben i mit net.|Foi você que desceu à Caverna da Ninhada? Não há mais pernas na minha rede.
Der er ingen, der hvisker mere. Nu må jeg selv holde gang i samtalen.|Ninguém mais cochicha. Agora tenho que puxar conversa sozinho.
Jeg er begyndt på din grav tre gange nu. Hver gang rejser du dig. Bliv endelig ved med det.|Já comecei o seu túmulo três vezes. Toda vez você se levanta. Continue assim, por favor.
Du er faldet det samme sted igen og igen. Det sted er ikke klogere end dig. Det er bare mere tålmodigt.|Você caiu no mesmo lugar várias vezes. Aquele lugar não é mais esperto que você. Só é mais paciente.
Du bliver ved med at falde det samme sted. Gå udenom, eller kom stærkere igen. Begge dele er i orden.|Você continua caindo no mesmo lugar. Dê a volta, ou volte mais forte. As duas coisas valem.
Jeg kan lugte røgen, før du når porten. Du er glad for ild.|Sinto o cheiro de fumaça antes de você chegar ao portão. Você gosta de fogo.
Al den ild. Du skulle have været smed.|Tanto fogo. Você devia ter ido para a ferraria.
Der var rim på sporet bag dig. Så ved jeg, hvem der har gået der.|Havia geada no rastro atrás de você. Assim sei quem passou por ali.
Mine tænger synger, når du går forbi. Hold de lyn uden for smedjen.|Minhas tenazes cantam quando você passa. Deixe esses raios fora da ferraria.
Din skygge kom ind ad porten før dig. Den har lettere trin, end du har.|Sua sombra passou pelo portão antes de você. Tem o passo mais leve que o seu.
Folk siger, at de døde følger efter dig. Bare de også betaler.|Dizem que os mortos seguem você. Contanto que também paguem.
Den klinge er slidt på begge sider. Du skærer hurtigere, end du tænker.|Essa lâmina está gasta dos dois lados. Você corta mais rápido do que pensa.
Jeg kan høre dig helt ude fra skoven. Det lyder, som om nogen vælter huse.|Ouço você lá da floresta. Parece alguém derrubando casas.
Jeg fandt elleve af dine pile i dag. De ti sad, hvor de skulle.|Achei onze flechas suas hoje. Dez estavam onde deviam.
Der bliver varmt i mit ansigt, når du løfter hånden. Det er længe siden, jeg har mærket lys.|Meu rosto esquenta quando você ergue a mão. Faz tempo que não sentia a luz.
Du gav Morvar fred. Jeg har bedt for jer begge to.|Você deu paz a Morvar. Rezei por vocês dois.
Du tog Morvars kraft. Jeg kan høre ham i dine skridt.|Você tomou o poder de Morvar. Ouço-o nos seus passos.
En af Morvars vagter hilste på mig i dag. Han sagde, at du lod ham gå.|Um dos guardas de Morvar me cumprimentou hoje. Disse que você o deixou ir.
Der stod en mand ved porten i nat. Han spurgte, hvem der slog hans bror ihjel.|Havia um homem no portão esta noite. Perguntou quem matou o irmão dele.
Dagmar. Sådan hedder jeg. Husk det, for jeg husker dit ansigt.|Dagmar. É o meu nome. Lembre-se dele, porque vou me lembrar do seu rosto.
Du bandt mig op. Nu er det min tur. Når ringen er rød, så gå ud af den. Når den er væk, så slå til. Og tag de her med.|Você me desamarrou. Agora é a minha vez. Quando o círculo estiver vermelho, saia dele. Quando sumir, ataque. E leve estas com você.
Jeg nåede aldrig at sige ordentligt tak. Den her lå under stenen sammen med mig. Den er din.|Nunca agradeci direito. Isto estava debaixo da pedra comigo. É seu.
Jeg lå på den sten i to dage. Nu sover jeg på siden.|Fiquei dois dias naquela pedra. Agora durmo de lado.
Hvis du finder flere bundet derude, så send dem herhen. Jeg har suppe.|Se achar mais gente amarrada por aí, mande para cá. Tenho sopa.
Jeg tæller dem, der kommer hjem. Du er altid nummer ét.|Conto os que voltam para casa. Você é sempre o número um.
Vi er på vej hjem. Jeg havde glemt, hvor kort der egentlig er.|Estamos indo para casa. Eu tinha esquecido como é perto.
Se, der er lys i vinduet. Det er mit vindue.|Olhe, tem luz na janela. É a minha janela.
Jeg går på vejen om aftenen nu. Bare fordi jeg kan.|Agora ando pelo caminho à noitinha. Só porque posso.
Før løb vi her. Nu går vi. Det er dig, vi kan takke for det.|Antes a gente corria aqui. Agora anda. Devemos isso a você.
Jeg holder øje med vejen. Det er ærligt arbejde.|Fico de olho no caminho. É trabalho honesto.
Vi er lige nu. Men jeg bliver her alligevel.|Estamos quites. Mas fico mesmo assim.
Vagten, der gav op|O guarda que se rendeu
Nok! Jeg smider sværdet. Jeg tog abbedens mønt, fordi min bror skulle have mad. Gør, hvad du vil.|Chega! Largo a espada. Aceitei a moeda do abade porque meu irmão precisava comer. Faça o que quiser.
Han husker det|Ele vai se lembrar
Fæld ham|Matá-lo
Guld og hans udstyr|Ouro e o equipamento dele
Så går jeg. Hvis det en dag ser sort ud for dig, så se dig over skulderen.|Então eu vou. Se um dia tudo parecer perdido, olhe por cima do ombro.
Du lod Joar gå.|Você deixou Joar ir.
Joar kom, da du var omringet, og kæmpede ved din side. Nu holder han øje med vejen på Gravmarken.|Joar veio quando cercaram você e lutou ao seu lado. Agora vigia o caminho nos Campos das Tumbas.
Halfred. Sig det ikke til Halfred.|Halfred. Não conte ao Halfred.
Du fældede Joar, efter at han havde smidt sværdet.|Você matou Joar depois que ele largou a espada.
Hans bror Halfred ledte efter dig på Gravmarken og fandt dig.|O irmão dele, Halfred, procurou você nos Campos das Tumbas e encontrou.
Joar havde en bror. Det skulle du have spurgt ham om.|Joar tinha um irmão. Você devia ter perguntado sobre isso.
Nu er der ingen tilbage, der leder efter nogen.|Agora não resta ninguém para procurar por ninguém.
Du lod mig gå. Så nu går jeg ikke!|Você me deixou ir. Então agora eu não vou!
Joar, abbedens vagt|Joar, guarda do abade
Halfred, Joars bror|Halfred, irmão de Joar
Joar kæmper ved din side|Joar luta ao seu lado
Builds|Builds
Build {0}|Build {0}
Gem alt det udstyr og alle de evner, du bruger nu. Så kan du altid skifte tilbage med ét tryk. Tingene kan ikke sælges eller smadres imens.|Salve todo o equipamento e as habilidades que você usa agora. Assim dá para voltar com um toque. Enquanto isso, os itens não podem ser vendidos nem destruídos.
Gem her|Salvar aqui
Gem igen|Salvar de novo
I brug|Em uso
I brug, men ændret|Em uso, mas alterado
Gemt|Salvo
Skift|Trocar
Skift tilbage|Voltar
Ikke, før din ultimative evne er slut|Só depois que sua habilidade suprema terminar
Ikke midt i en kamp|Não no meio de uma luta
Din vej skiftes i lejren|Seu caminho se troca no acampamento
er væk|sumiu
ligger i kisten|está no baú
ligger på våbenvæggen|está na parede de armas
ligger hos din svend|está com seu companheiro
{0} ting er ikke i tasken|{0} itens não estão na bolsa
I et build|Em uma build
Den hører til et af dine builds|Faz parte de uma das suas builds
Den ting hører til et af dine builds, så Brok rører den ikke.|Esse item faz parte de uma das suas builds, então o Brok não mexe nele.
Den sorte terning|O Cubo Negro
Læg gamle ting i den ved bålet i lejren, og prøv dig frem|Ponha itens velhos nele perto da fogueira do acampamento e experimente
Læg noget i den|Ponha algo dentro
Den er kold|Está frio
Terningen er kold|O cubo está frio
Tre søskende|Três Irmãs
Tre søskende deler én plads på kroppen. Kun én går derfra, og hun er den stærkeste.|Três irmãs dividem um só lugar no corpo. Só uma sai dali, e é a mais forte.
Tre ting til samme plads bliver til én på dit niveau, som regel et trin bedre. Tre gule kan blive til noget legendarisk.|Três itens do mesmo espaço viram um do seu nível, quase sempre um grau melhor. Três amarelos podem virar algo lendário.
Fem blå|Cinco Azuis
Fem blå, som ingen vil have, ved tilsammen, hvor nogen har gravet.|Cinco azuis que ninguém quer sabem, juntos, onde alguém andou cavando.
Fem magiske ting bliver til et skattekort.|Cinco itens mágicos viram um mapa do tesouro.
Du har allerede fem skattekort. Grav dem op først.|Você já tem cinco mapas do tesouro. Desenterre esses primeiro.
Fem farver|Cinco Cores
Rød, blå, gul, grøn og violet. Når de ligger sammen i mørket, begynder de at tale.|Vermelho, azul, amarelo, verde e violeta. Quando ficam juntos no escuro, começam a falar.
Én af hver af de fem ædelsten bliver til en rune.|Uma de cada uma das cinco gemas vira uma runa.
En hel kriger|Um Guerreiro Inteiro
Våben, hoved, krop, hænder og fødder, alle gule. Så rejser der sig én med et navn.|Arma, cabeça, corpo, mãos e pés, tudo amarelo. Então se ergue alguém com um nome.
Et våben, en hjelm, en brynje, handsker og støvler, alle sjældne, bliver til en del af et sæt. Helst et, du er i gang med.|Uma arma, um elmo, uma armadura, luvas e botas, tudo raro, viram uma peça de um conjunto. De preferência um que você já começou.
Tvillinger|Gêmeos
To ens dele af det samme sæt. Den ene går ud for at finde den, der mangler.|Duas peças iguais do mesmo conjunto. Uma sai para achar a que falta.
To ens dele fra et sæt bliver til en af de dele, du mangler.|Duas peças iguais de um conjunto viram uma das peças que faltam.
Et hul mere|Mais um Engaste
To ens runer bider sig ind i det, Brok siger er for småt at bore i.|Duas runas iguais mordem o que o Brok diz ser pequeno demais para furar.
En ring, et smykke, handsker eller støvler og to ens runer: tingen får et hul til en ædelsten eller en rune. Kun ét hul i hver.|Um anel, um amuleto, luvas ou botas e duas runas iguais: o item ganha um engaste para uma gema ou uma runa. Só um em cada.
En gammel ven|Um Velho Amigo
Du er vokset fra den. Giv den en rune og en sten uden revner, så følger den med dig igen.|Você cresceu demais para ele. Dê uma runa e uma pedra sem rachaduras, e ele volta a acompanhar você.
En grøn eller orange ting, der er mindst tre niveauer bagud, en rune og en klar eller fejlfri ædelsten: tingen kommer op på dit niveau og beholder alt, der er arbejdet på den.|Um item verde ou laranja pelo menos três níveis atrás, uma runa e uma gema clara ou perfeita: o item sobe para o seu nível e mantém todo o trabalho feito nele.
Regnbuen|O Arco-íris
Blå, gul, grøn og orange. Én af hver, og himlen åbner sig.|Azul, amarelo, verde e laranja. Um de cada, e o céu se abre.
En magisk, en sjælden, en fra et sæt og en legendarisk ting bliver til en legendarisk ting, du ikke har.|Um item mágico, um raro, um de conjunto e um lendário viram um item lendário que você não tem.
Samme navn|O Mesmo Nome
To med det samme navn. Den ene husker, hvem den var i gamle dage.|Dois com o mesmo nome. Um se lembra de quem era nos velhos tempos.
To legendariske ting med samme navn bliver til én, der er ældgammel og en tredjedel stærkere. Den bedste af de to bliver.|Dois itens lendários com o mesmo nome viram um só, ancestral e um terço mais forte. Fica o melhor dos dois.
De tre ældste|Os Três Mais Velhos
Tre orange med hvert sit navn går ind. Én kommer ud, og den er ældre end dem alle.|Entram três laranja, cada um com seu nome. Sai um, e é mais velho que todos eles.
Tre forskellige legendariske ting bliver til en ældgammel, du ikke har.|Três itens lendários diferentes viram um ancestral que você não tem.
Den venter på mere.|Ele espera por mais.
Kold. De her hører ikke sammen.|Frio. Estes não combinam.
Den bliver lun. Der mangler noget.|Está esquentando. Falta alguma coisa.
Den brænder. Luk den.|Está ardendo. Feche.
Den drejer|Está girando
Tingene kommer ikke ud igen.|Os itens não voltam a sair.
Luk terningen|Fechar o cubo
Tag ud|Tirar
Vis det nu|Mostrar já
Læg noget nyt i|Pôr algo novo
Tag den på|Equipar
Stenene, der sad i det gamle, ligger i din pung.|As pedras dos itens velhos estão na sua bolsinha.
Tasken er tom. Ting, du har på, kan ikke lægges i.|A bolsa está vazia. O que você está usando não pode ir para dentro.
I et build. Den kan ikke lægges i|Em uma build. Não pode ser posto
Låst. Den kan ikke lægges i|Bloqueado. Não pode ser posto
Tryk på en ting for at lægge den i.|Toque em um item para pô-lo dentro.
Du mangler noget|Falta alguma coisa
Læg i|Pôr dentro
Kom igen, når du er på niveau {0}|Volte quando estiver no nível {0}
Den rører på sig, men den venter, til du er på niveau {0}.|Ele se mexe, mas espera você chegar ao nível {0}.
Siden er stadig glat. Kom igen på niveau {0}.|Este lado ainda está liso. Volte no nível {0}.
{0} er bedre end det, du har på.|{0} é melhor do que o que você está usando.
{0} er bedre end det, din svend har på.|{0} é melhor do que o que seu companheiro está usando.
Ny opskrift, {0} af {1}|Receita nova, {0} de {1}
Gåder {0} af {1}|Enigmas {0} de {1}
Der er et kryds på {0}. Stil dig på krydset for at grave.|Há um X em {0}. Fique sobre o X para cavar.
Fiskested|Ponto de Pesca
Fisk her|Pescar aqui
Træk op!|Puxe!
Skalle|Pardelha
Aborre|Perca
Gedde|Lúcio
Suder|Tenca
Ål|Enguia
Malle|Bagre
Sild|Arenque
Torsk|Bacalhau
Havkat|Peixe-lobo
Sandkarpe|Carpa-da-areia
Solaborre|Perca-sol
Oasemalle|Bagre-do-oásis
Løje|Alburno
Ørred|Truta
Laks|Salmão
Karusse|Pimpão
Mudderål|Enguia-do-lodo
Kæmpemalle|Siluro-gigante
Sælg {0} fisk for {1} guld|Vender {0} peixes por {1} de ouro
{0} fisk til Ylva for {1} guld|{0} peixes para Ylva por {1} de ouro
Alt|Tudo
Vis i tasken|Ver na bolsa
Rør skærmen|Toque na tela
Der er ikke kommet noget nyt, siden du sidst så i tasken.|Nada de novo entrou desde a última vez que você olhou a bolsa.
Du har ikke noget af den slags i tasken.|Você não tem nada desse tipo na bolsa.
Dine fisk|Seus peixes
Andre fisk|Outros peixes
Ylva i lejren køber dem alle for {0} guld. De fylder ikke i tasken.|Ylva, no acampamento, compra todos por {0} de ouro. Eles não ocupam espaço na bolsa.
Vagn|Vagn
Aslaug|Aslaug
Mette|Mette
Frida|Frida
Rolf|Rolf
Sølva|Solva
Villum|Villum
Kresten|Kresten
Abelone|Abelone
Husker dig|Lembra-se de você
Fylder dit bælte|Enche seu cinto
Manden i snaren|O Homem no Laço
Grin bare. Jeg satte selv den snare, og jeg glemte hvor. Den holder. Det gør mine altid.|Pode rir. Eu mesmo armei esse laço e esqueci onde. Ele segura. Os meus sempre seguram.
Skær ham fri|Cortar a corda
Han kender alle fugle|Ele conhece todos os pássaros
Tak. Fuglene her fortæller mig alt. Nu fortæller de også dig det.|Obrigado. Os pássaros daqui me contam tudo. Agora vão contar para você também.
Du skar snaresætteren fri.|Você soltou o armador de laços.
Vagns fugle leder for dig i Sangskoven: Alle kister står på kortet fra starten.|Os pássaros de Vagn procuram para você na Floresta Cantante: todos os baús aparecem no mapa desde o começo.
Tag hans fangst|Levar a caça dele
Guld og et godt skind|Ouro e uma boa pele
Så gå. Men se dig godt for. Jeg har sat flere, end jeg kan huske.|Então vá. Mas olhe onde pisa. Armei mais laços do que consigo lembrar.
Du tog fangsten og lod ham hænge.|Você levou a caça e o deixou pendurado.
Vagn kom selv ned. Han ventede ved vejen i Sangskoven med sine venner.|Vagn desceu sozinho. Esperou com os amigos na beira do caminho, na Floresta Cantante.
Vagns fugle har set efter|Os pássaros de Vagn procuraram
Alle kister står på kortet|Todos os baús estão no mapa
Vagn, der kom ned igen|Vagn, o que voltou a descer
Hører du dem? De siger, hvor kisterne er. De siger også, at du går for tungt.|Está ouvindo? Eles dizem onde estão os baús. Dizem também que você pisa forte demais.
Der var du! Det tog mig to dage at komme ned. Jeg brugte dem på at tænke på dig.|Aí está você! Levei dois dias para descer. Passei os dois pensando em você.
Du gik lige i den. Nej, vent. Det var mig igen.|Você caiu direitinho. Não, espere. Fui eu de novo.
Stenen uden navn|A Pedra sem Nome
Kan du se mig? Der står intet navn på min sten. Jeg hed Aslaug. Jeg tror nok, at jeg hed Aslaug.|Você consegue me ver? Não há nome na minha pedra. Eu me chamava Aslaug. Acho que me chamava Aslaug.
Rids hendes navn|Gravar o nome dela
Så er hun husket|Assim ela será lembrada
Aslaug. Der står det. Så glemmer jeg heller ikke dig.|Aslaug. Está escrito. Então também não vou esquecer você.
Du ridsede Aslaugs navn i stenen.|Você gravou o nome de Aslaug na pedra.
Aslaug går med dig i Den døde skov. Når du er ved at falde, løfter hun dig op, én gang for hvert besøg.|Aslaug anda com você na Floresta Morta. Quando você está prestes a cair, ela ergue você, uma vez por visita.
Tag ringen|Pegar o anel
Den ligger på stenen|Está sobre a pedra
Den ring var det eneste, jeg kunne huske.|Aquele anel era a única coisa de que eu me lembrava.
Du tog ringen fra stenen uden navn.|Você pegou o anel da pedra sem nome.
Aslaug ledte efter sin ring. Hun fandt dig.|Aslaug procurava seu anel. Ela encontrou você.
Aslaug løfter dig op|Aslaug ergue você
Aslaug, som ingen husker|Aslaug, de quem ninguém se lembra
Jeg går ved siden af dig herinde. Du kan ikke høre mig, men det gør skoven.|Aqui dentro eu ando ao seu lado. Você não me ouve, mas a floresta sim.
Ikke endnu. Der er ikke plads til dit navn her.|Ainda não. Aqui não há lugar para o seu nome.
Du har noget på fingeren. Det er mit. Det er alt det, der er mig.|Você tem algo no dedo. É meu. É tudo o que resta de mim.
Nu kan jeg ikke engang huske, hvorfor jeg var vred.|Agora nem lembro mais por que estava com raiva.
Mette og kisten|Mette e o Baú
Stå ikke bare der! Mosen har mit ene ben, og min kiste har det andet. Du når kun at trække én af os op!|Não fique aí só olhando! O pântano está com uma perna minha, e meu baú com a outra. Só dá tempo de puxar um de nós!
Træk Mette op|Puxar Mette
Kisten synker|O baú afunda
Der røg ti års varer. Men jeg har benet endnu. Kom forbi, så giver jeg en flaske.|Lá se vão dez anos de mercadoria. Mas ainda tenho a perna. Apareça, que eu dou um frasco.
Du trak Mette op og lod kisten synke.|Você puxou Mette e deixou o baú afundar.
Mette har en bod ved vejen i Tågemosen. Hun fylder dit bælte, når du har kæmpet for det.|Mette tem uma banca na beira do caminho, no Pântano da Névoa. Ela enche seu cinto quando você lutou por isso.
Træk kisten op|Puxar o baú
Den er tung af guld|Está pesado de ouro
Kisten? Du tager kisten?|O baú? Você vai levar o baú?
Du trak kisten op og lod mosen beholde Mette.|Você puxou o baú e deixou Mette para o pântano.
Mosen gav Mette tilbage. Hun ventede på dig ved vejen i Tågemosen.|O pântano devolveu Mette. Ela esperou por você na beira do caminho, no Pântano da Névoa.
Mette fra mosen|Mette do pântano
Her. Drik den ikke på én gang. Jo, gør bare det. Det er derfor, de er små.|Tome. Não beba tudo de uma vez. Ou beba, vai. É por isso que são pequenos.
Dit bælte er jo fuldt. Kom igen, når du har slået på noget.|Seu cinto está cheio. Volte quando tiver batido em alguma coisa.
Jeg har fået en ny kiste. Den er af træ, der flyder. Man lærer jo.|Tenho um baú novo. É de madeira que boia. A gente aprende.
Kisten flød. Det gjorde jeg ikke.|O baú boiou. Eu não.
Behold den. Bunden var alligevel fuld af vand.|Fique com ele. O fundo estava cheio de água mesmo.
Sangskoven synger igen. Den er lidt ude af øvelse.|A Floresta Cantante voltou a cantar. Está um pouco sem prática.
Der står røg op mellem de døde træer. Det er ikke ild. Det er nogen, der laver mad.|Sobe fumaça entre as árvores mortas. Não é incêndio. É alguém cozinhando.
Der hænger lygter i mosen i aften. Denne gang er det nogen, der vil have dig til at finde hjem.|Há lanternas penduradas no pântano esta noite. Desta vez é alguém que quer que você ache o caminho de casa.
Hør! Nattergalen har fundet sin tone igen. Jeg vidste ikke, at jeg savnede den.|Ouça! O rouxinol achou sua nota de novo. Eu nem sabia que sentia falta dela.
Jeg går bare en tur. Tænk, at man kan sige det her.|Só estou dando uma volta. Quem diria que dá para dizer isso aqui.
Jeg har sat dør i huset. Ikke for at lukke nogen ude. Bare for at kunne åbne den.|Pus uma porta na casa. Não para deixar ninguém de fora. Só para poder abrir.
Rødderne rykker sig ikke mere, når jeg træder på dem.|As raízes não se mexem mais quando piso nelas.
Kongen i højen er holdt op med at tælle os. Så begyndte vi at blive flere.|O rei do túmulo parou de nos contar. Aí começamos a ser mais.
Jeg har plantet et træ. Et levende. Sig det ikke til de andre træer.|Plantei uma árvore. Uma viva. Não conte às outras árvores.
Jeg sov med vinduet åbent i nat. I Den døde skov! Min kone tror ikke på det.|Dormi com a janela aberta esta noite. Na Floresta Morta! Minha mulher não acredita.
Der er en sti her igen. Den kommer af, at nogen går på den.|Aqui tem uma trilha de novo. É porque tem gente andando nela.
Kroen er lukket for altid. Så nu drikker vi hjemme, og det er meget bedre.|A estalagem fechou para sempre. Agora bebemos em casa, e é muito melhor.
Hvis en lygte vinker til dig, så er det bare mig.|Se uma lanterna acenar para você, sou só eu.
Tågen letter om morgenen nu. Jeg har opdaget, at jeg har en nabo.|A névoa agora se dissipa de manhã. Descobri que tenho um vizinho.
Pas på det tredje bræt. Alt andet kan du stole på.|Cuidado com a terceira tábua. No resto pode confiar.
Rodkongen er væk, og fuglene er kommet hjem. De spurgte efter dig. På deres måde.|O Rei das Raízes se foi, e os pássaros voltaram para casa. Perguntaram por você. Do jeito deles.
Bierne summer dit navn nu. Det lyder som alt det andet, de summer. Men jeg kan høre det.|As abelhas agora zumbem o seu nome. Parece com tudo o mais que elas zumbem. Mas eu ouço.
Vagn siger, at du skar ham ned. Han siger det til alle. Også til træerne.|Vagn diz que você o soltou. Conta para todo mundo. Até para as árvores.
Nogen lod Vagn hænge i sin egen snare. Jeg spørger ikke, hvem det var.|Alguém deixou o Vagn pendurado no próprio laço. Não pergunto quem foi.
Kong Hald er faldet? Så har jeg stået vagt mod ingenting siden i tirsdags.|O rei Hald caiu? Então estou de guarda contra nada desde terça.
Træerne hvisker mindre, efter at kongen faldt. Nu kan jeg høre, hvad de siger. Det er mest om vejret.|As árvores cochicham menos desde que o rei caiu. Agora ouço o que dizem. Quase tudo é sobre o tempo.
Der står et navn på stenen ved vejen nu. Aslaug. Hun passede børn i min gade. Jeg havde glemt det.|Agora há um nome na pedra do caminho. Aslaug. Ela cuidava das crianças da minha rua. Eu tinha esquecido.
Der græder nogen ved stenen om natten. Hun siger, at hun mangler en ring.|Alguém chora perto da pedra à noite. Diz que perdeu um anel.
Krofatter er død, og jeg skyldte ham for tolv krus. Jeg giver dig ét af dem.|O taberneiro morreu, e eu devia doze canecas a ele. Pago uma delas para você.
Siden kroen lukkede, bliver mine lygter hængende. Der er ingen, der flytter dem længere.|Desde que a estalagem fechou, minhas lanternas ficam onde eu penduro. Ninguém mais mexe nelas.
Mette solgte mig en flaske i dag. Hun sagde, at du trak hende op. Og at du er stærk, men langsom.|Mette me vendeu um frasco hoje. Disse que você a puxou. E que você tem força, mas demora.
Mettes hat flød forbi i går. Kun hatten. Har du set hende?|O chapéu da Mette passou boiando ontem. Só o chapéu. Você a viu?
Let for dig nu. Her er der kun lidt guld og få sjældne ting.|Já está fácil para você. Aqui só há um pouco de ouro e poucos itens raros.
To veje venter|Dois caminhos esperam
Ny evne på niveau {0}|Nova habilidade no nível {0}
Ny ultimativ på niveau {0}|Nova suprema no nível {0}
Evne på niveau {0}|Habilidade no nível {0}
Ultimativ på niveau {0}|Suprema no nível {0}
Se {0}|Ver {0}
Det nye kommer af sig selv.|As novidades vêm sozinhas.
Vælg én. Du beholder alle dine evner, og det nye kommer af sig selv.|Escolha um. Você mantém todas as suas habilidades, e as novidades vêm sozinhas.
Dine tre knapper|Seus três botões
Træk en evne over på en af de tre knapper|Arraste uma habilidade para um dos três botões
Træk den over på en af de tre knapper.|Arraste-a para um dos três botões.
Den har sin egen knap|Ela tem seu próprio botão
Lær evnen først|Aprenda a habilidade primeiro
Den virker altid og skal ikke ligge på en knap|Está sempre ativa e não precisa de botão
Den slap væk|Escapou
Rudskalle|Escardínio
Karpe|Carpa
Stør|Esturjão
En kæmpe falk af ånd flyver over dig i otte sekunder. Den slår ned dér, hvor der er flest fjender.|Um falcão espiritual gigante voa sobre você por oito segundos. Mergulha onde há mais inimigos.
Solridder|Cavaleiro do Sol
Hellig ild, der heler|Fogo sagrado que cura
Kald solen ned over fjenderne. Lyset brænder dem og heler dig.|Chame o sol sobre os inimigos. A luz os queima e cura você.
Hvert tredje slag sender en stråle af lys gennem fjenderne foran dig. Rammer den, heler den dig lidt.|A cada três golpes, um raio de luz atravessa os inimigos à sua frente. Se acertar, cura você um pouco.
Solfald|Queda do Sol
En sol tænder sig over fjenderne og brænder dem. Så falder den, og du heles for hver, den rammer.|Um sol se acende sobre os inimigos e os queima. Depois cai, e você se cura por cada um que ele acerta.
Lysets vinger|Asas de Luz
Du får vinger af lys i otte sekunder. De heler dig hele tiden, og lyset slår ned i fjenderne omkring dig.|Você ganha asas de luz por oito segundos. Elas curam você o tempo todo, e a luz atinge os inimigos em volta.
Jernfæstning|Fortaleza de Ferro
Skjold og pigge, stå fast|Escudo e espinhos, fique firme
Stil dig midt i flokken. Den, der slår på dig, får slaget igen.|Fique no meio do bando. Quem bate em você leva o golpe de volta.
Du tager 12 % mindre skade. Når du bliver ramt, springer der splinter af jern ud i alle omkring dig.|Você sofre 12% menos dano. Quando é atingido, estilhaços de ferro voam em todos à sua volta.
Piggeskjold|Escudo de Espinhos
I fire sekunder tager du halvt så meget skade, og piggene slår ud i alle omkring dig. Til sidst springer de af.|Por quatro segundos você sofre metade do dano, e os espinhos atingem todos à sua volta. No fim, eles se soltam.
Den levende borg|O Castelo Vivo
Du bliver til en borg af stål i otte sekunder. Næsten intet gør skade på dig, og jorden ryster for hvert skridt.|Você vira um castelo de aço por oito segundos. Quase nada fere você, e o chão treme a cada passo.
Bladdanser|Dançarino das Lâminas
Klinger, helt tæt på|Lâminas, bem de perto
Bliv i bevægelse midt i flokken. Jo længere du danser, jo hurtigere slår du.|Fique em movimento no meio do bando. Quanto mais você dança, mais rápido golpeia.
Dansetrin|Passo de Dança
Stålhud|Pele de Aço
Blodtrang|Sede de Sangue
Hvert tungt slag og hvert drab er et trin. Et trin giver 5 % hurtigere slag og 2 % mere fart, op til seks trin.|Cada golpe pesado e cada abate é um passo. Um passo dá 5% mais velocidade de ataque e 2% mais velocidade, até seis passos.
Angrebsfart, seks trin|Velocidade de ataque, seis passos
Klingekrans|Coroa de Lâminas
Seks krumme klinger kredser om dig i fem sekunder. Så flyver de ud til alle sider.|Seis lâminas curvas giram à sua volta por cinco segundos. Depois voam para todos os lados.
Den røde dans|A Dança Rubra
Du snurrer med klingerne ude i otte sekunder. Du løber hurtigere og tager halvt så meget skade.|Você gira com as lâminas estendidas por oito segundos. Corre mais rápido e sofre metade do dano.
Genganger|Assombração
Skygger, der kæmper for dig|Sombras que lutam por você
Kald skyggerne op af jorden, og lad dem slå, mens du holder dig væk.|Chame as sombras do chão e deixe que ataquem enquanto você fica longe.
Skyggefølge|Séquito de Sombras
Fælder du en fjende, rejser der sig en skygge, som kæmper for dig i syv sekunder. Du kan have tre. Alle, der hjælper dig, slår 20 % hårdere.|Se você derruba um inimigo, ergue-se uma sombra que luta por você por sete segundos. Você pode ter três. Todos que ajudam você batem 20% mais forte.
Skyggehånd|Mão de Sombra
En hånd griber op af jorden og holder fjenderne fast. Den trækker en mørk tvilling med op, som bliver og kæmper.|Uma mão sai do chão e prende os inimigos. Ela puxa junto um gêmeo sombrio, que fica e luta.
Skyggehæren|O Exército de Sombras
Syv skygger rejser sig og kæmper for dig i otte sekunder, mens du selv tager mindre skade. Til sidst springer de.|Sete sombras se erguem e lutam por você por oito segundos, enquanto você sofre menos dano. No fim, elas estouram.
Knoglekonge|Rei dos Ossos
En hær af døde|Um exército de mortos
Lad de døde kæmpe for dig. Jo flere fjender der falder, jo flere bliver I.|Deixe os mortos lutarem por você. Quanto mais inimigos caem, mais vocês são.
Kongens bud|A Ordem do Rei
Hver tredje fjende, der falder, rejser sig igen og kæmper for dig. Du kan have tre af dem. Alle dine døde slår 25 % hårdere.|Um a cada três inimigos que caem se levanta e luta por você. Você pode ter três. Todos os seus mortos batem 25% mais forte.
Knoglenæve|Punho de Osso
En kæmpe næve af knogler bryder op af jorden og slår alle omkuld. To skeletter kravler op af hullet efter den.|Um enorme punho de ossos irrompe do chão e derruba todos. Dois esqueletos saem do buraco atrás dele.
Den døde konge|O Rei Morto
Kongen rejser sig og kæmper for dig i ni sekunder. Han tager en del af slagene for dig, og jorden ryster, når han slår.|O rei se ergue e luta por você por nove segundos. Ele leva parte dos golpes no seu lugar, e o chão treme quando ele bate.
Blodfyrste|Príncipe de Sangue
Blod for liv, tæt på|Sangue por vida, de perto
Brug dit eget blod som våben, og drik det igen fra fjenderne.|Use seu próprio sangue como arma e beba-o de volta dos inimigos.
Jo mindre liv du har, jo hårdere slår du, fra 6 til 30 %. Hvert drab giver dig 3 % af dit liv.|Quanto menos vida você tem, mais forte bate, de 6 a 30%. Cada abate dá 3% da sua vida.
Skade med lidt liv|Dano com pouca vida
Blodpigge|Espinhos de Sangue
Tre pigge af dit eget blod skyder op af jorden foran dig. Det koster lidt liv, men du heles for hver, de rammer.|Três espinhos do seu próprio sangue brotam do chão à sua frente. Custa um pouco de vida, mas você se cura por cada inimigo atingido.
Blodbølgen|A Onda de Sangue
Bølger af blod ruller ud fra dig i otte sekunder. Du drikker af alle, de rammer.|Ondas de sangue saem de você por oito segundos. Você bebe de todos que elas atingem.
Skarpskytte|Atiradora de Elite
Ét hårdt skud, langt fra|Um tiro forte, de longe
Hold afstand. Stil fjenderne på række, og skyd gennem dem alle.|Mantenha distância. Alinhe os inimigos e atire através de todos.
Langt sigte|Mira Longa
Jo længere væk fjenden er, jo hårdere rammer du. Helt op til 25 % mere skade.|Quanto mais longe o inimigo, mais forte você acerta. Até 25% mais dano.
Skade på lang afstand|Dano a longa distância
Mesterskud|Tiro de Mestre
Du trækker vejret og skyder én pil, der går gennem alt på sin vej. Fælder den nogen, er den klar igen på den halve tid.|Você respira fundo e dispara uma flecha que atravessa tudo no caminho. Se matar alguém, fica pronta de novo na metade do tempo.
Himmelpilen|A Flecha do Céu
En kæmpe pil af lys flyver gennem alle fjender. Den vender selv om og kommer igen seks gange.|Uma enorme flecha de luz atravessa todos os inimigos. Ela faz a volta sozinha e retorna seis vezes.
Flokfører|Líder do Bando
Flere falke, der jager for dig|Mais falcões que caçam para você
Peg fjenderne ud, og bliv i bevægelse, mens falkene slår ned.|Aponte os inimigos e fique em movimento enquanto os falcões mergulham.
Flokken|O Bando
En åndefalk følger dig altid og jager selv. Alle dine falke slår 15 % hårdere.|Um falcão espiritual sempre segue você e caça sozinho. Todos os seus falcões batem 15% mais forte.
Tre dyk|Três Mergulhos
Tre falke dykker ned på det samme sted, den ene efter den anden. De, der bliver ramt, tager mere skade bagefter.|Três falcões mergulham no mesmo ponto, um depois do outro. Quem é atingido sofre mais dano depois.
Den store falk|O Grande Falcão
Der er lys i hvert eneste vindue, og nogen har sat en ekstra stol frem.|Há luz em cada uma das janelas, e alguém pôs uma cadeira a mais.
De har hængt mørke faner op. Ingen siger, at det er for din skyld.|Penduraram estandartes escuros. Ninguém diz que é por sua causa.
Der er lys i nogle af vinduerne. I de andre er gardinet trukket for.|Há luz em algumas janelas. Nas outras, a cortina está fechada.
Lige kommet til|Recém-chegado
Vagt|Guarda
Vi hørte, at man kan sove her. Så vi gik hele natten.|Ouvimos que aqui dá para dormir. Então andamos a noite toda.
Jeg har fået et vindue. Et helt vindue.|Ganhei uma janela. Uma janela inteira.
Kan du danse? Nej, heller ikke jeg. Kom.|Você sabe dançar? Não, nem eu. Venha.
Jeg synger med på det hele. Jeg kan bare ikke ordene.|Canto junto em tudo. Só não sei a letra.
Min søn vil vise dig sit træsværd. Sig, at det er godt.|Meu filho quer mostrar a espada de madeira dele. Diga que é boa.
Jeg solgte alt og gik herhen. Jeg fortryder ikke.|Vendi tudo e vim andando. Não me arrependo.
Ingen ballade på min vagt. Heller ikke din. Undskyld.|Sem confusão no meu turno. Nem da sua parte. Desculpe.
Alt er roligt. Det bliver det, når du går forbi.|Tudo calmo. Fica assim quando você passa.
Jeg står her, så de andre kan sove. De bad om det, da du kom hjem.|Fico aqui para os outros poderem dormir. Eles pediram isso quando você voltou.
Vi hilser på dig. Det er en ordre.|Nós batemos continência para você. É uma ordem.
Fanerne er mørke nu. Det var folks eget valg.|Os estandartes agora são escuros. Foi escolha do povo.
Jeg ved, hvad du gjorde. Derfor står jeg ret.|Eu sei o que você fez. Por isso estou em posição de sentido.
Morvar fik lov at sove. Det er mere, end han gav os. Det var pænt af dig.|Morvar pôde dormir. É mais do que ele nos deu. Foi bondade sua.
Du bærer noget af Morvar nu. Vi mærkede det, før du nåede porten.|Agora você carrega algo de Morvar. Nós sentimos antes de você chegar ao portão.
Brok fortalte mig om sin bror. Det var dig, der sagde det til ham. Det skulle siges.|O Brok me contou do irmão. Foi você quem disse a ele. Era preciso dizer.
Brok synger i smedjen. Han synger ikke godt. Men det er din skyld, og jeg takker.|O Brok canta na ferraria. Não canta bem. Mas é graças a você, e eu agradeço.
Brok spurgte, og du svarede ikke. Jeg så det på ham. Jeg så det også på dig.|O Brok perguntou, e você não respondeu. Vi no rosto dele. Vi no seu também.
Der er noget, du ikke har sagt til Brok. Kul ryger, når det bliver gemt for længe.|Tem uma coisa que você não disse ao Brok. Carvão solta fumaça quando fica escondido tempo demais.
Du ringede, og Stemmen sover. Jeg holder øje med rebet, når du er ude.|Você tocou o sino, e a Voz dorme. Eu cuido da corda quando você está fora.
Da du ringede med klokken, holdt børnene op med at græde om natten. Jeg lytter stadig efter dem.|Quando você tocou o sino, as crianças pararam de chorar à noite. Ainda fico escutando.
Du knuste knebelen. Der er ingen, der svarer mig mere. Jeg vænner mig til det.|Você quebrou o badalo. Ninguém mais me responde. Estou me acostumando.
Klokken kommer aldrig til at ringe igen. Så må vi selv holde styr på tiden.|O sino nunca mais vai tocar. Então temos que cuidar do tempo nós mesmos.
Du gav havet en hel krone tilbage. Af guld. Jeg sov dårligt den nat.|Você devolveu uma coroa inteira ao mar. De ouro. Dormi mal naquela noite.
Kronen ligger på bunden, hvor den hører til. Mine folk sover. Tak.|A coroa está no fundo, onde deve ficar. Meu povo dorme. Obrigada.
Den krone, du beholdt. Nej, jeg vil ikke købe den. Ikke for noget.|Aquela coroa que você guardou. Não, não quero comprar. Por nada.
Havet gør, som du siger. Sig noget pænt til det en gang imellem.|O mar faz o que você manda. Diga algo gentil para ele de vez em quando.
Er det rigtigt, at du fortalte den en historie? Var jeg med?|É verdade que você contou uma história para ela? Eu estava nela?
Du satte dig og fortalte mørket en historie. Det havde ingen af os turdet.|Você se sentou e contou uma história para a escuridão. Nenhum de nós teria coragem.
De siger, at du bare tav, til den gik. Jeg kunne ikke have holdt min mund.|Dizem que você só ficou em silêncio até ela ir embora. Eu não teria conseguido calar a boca.
Du sagde ingenting, og den lukkede øjet. Sådan gør man også med ulve.|Você não disse nada, e ela fechou o olho. É assim que se faz com lobos também.
Jeg kan høre folk le igen. Det begyndte med dig.|Ouço gente rindo de novo. Começou com você.
Kom ind i varmen. Smedjen er altid åben for dig.|Entre no quentinho. A ferraria está sempre aberta para você.
Jeg har hængt buen op. Kun for i aften.|Pendurei o arco. Só por esta noite.
Folk er glade. Glade folk køber mere. Bliv endelig ved.|O povo está feliz. Gente feliz compra mais. Continue assim, por favor.
Der er altid en skål til dig. Den største.|Sempre tem uma tigela para você. A maior.
Børnene leger, at de er dig. De slås om det.|As crianças brincam de ser você. Brigam por isso.
De bliver stille, når du kommer. Jeg kan høre det bedre end dem.|Eles se calam quando você chega. Ouço isso melhor do que eles.
Du gjorde det, der skulle gøres. Jeg spørger ikke om mere.|Você fez o que era preciso. Não pergunto mais nada.
Folk sover trygt, fordi du er her. De låser også døren. Af samme grund.|As pessoas dormem tranquilas porque você está aqui. Também trancam a porta. Pelo mesmo motivo.
Prisen er den samme for dig. Selvfølgelig er den det.|O preço é o mesmo para você. Claro que é.
Sæt dig endelig. De andre var alligevel ved at gå.|Sente-se, por favor. Os outros já estavam de saída.
Børnene leger ikke ved porten, når du er hjemme. Det går over.|As crianças não brincam perto do portão quando você está em casa. Vai passar.
Nogle af dem takker dig. Andre tier. Begge dele er ærligt.|Alguns agradecem. Outros se calam. As duas coisas são sinceras.
Du har gjort godt, og du har gjort ondt. Det har jeg også.|Você fez o bem, e fez o mal. Eu também.
De taler om dig ved bålet. De bliver ikke enige.|Falam de você perto do fogo. Não chegam a um acordo.
Halvdelen vil give dig hånden. Den anden halvdel holder på pungen.|Metade quer apertar sua mão. A outra metade segura a bolsa.
Der er en plads til dig. Sid, hvor du vil. De vænner sig til det.|Tem um lugar para você. Sente onde quiser. Eles vão se acostumar.
Nogle af børnene vinker til dig. De andre kigger først på deres mor.|Algumas crianças acenam para você. As outras olham primeiro para a mãe.
Tilbage til evnerne|Voltar às habilidades
Hvad er det?|O que é?
Hvad er runer?|O que são runas?
Hvad er ædelsten?|O que são gemas?
Her får du det|Onde conseguir
Det bruger du det til|Para que serve
Det gør dig stærkere, mest hos smeden Brok.|Deixa você mais forte, principalmente com o ferreiro Brok.
Fjender, kister og krukker|Inimigos, baús e jarros
Udstyr, du sælger hos Ylva|Equipamento que você vende a Ylva
Vaks, når han sælger for dig|Rusty, quando vende para você
Kåres dusører|As recompensas de Kåre
Forstærk dit udstyr hos Brok|Reforce seu equipamento com Brok
Køb udstyr og eliksirer hos Ylva|Compre equipamento e poções de Ylva
Byg lejren større hos Grethe|Amplie o acampamento com Grethe
Hug støtter hos Odd|Encomende estátuas a Odd
Støv af gammelt udstyr. Det betaler for det arbejde, guld ikke kan klare alene.|Pó de equipamento velho. Paga o trabalho que o ouro sozinho não paga.
Udstyr, du sælger hos Ylva. Sjældne ting giver mest|Equipamento que você vende a Ylva. Itens raros dão mais
Nye sider i monsterbogen|Páginas novas no bestiário
Prøvesten og revner|Pedras da provação e fendas
Brok smeder nyt udstyr til dig|Brok forja equipamento novo para você
Brok sætter en legendarisk kraft i andet udstyr|Brok põe um poder lendário em outro equipamento
Brok forstærker udstyr længere end +9|Brok reforça o equipamento além de +9
Grethes bygninger fra trin 2|As construções de Grethe a partir da etapa 2
Odds støtter, der virker for altid|As estátuas de Odd, que valem para sempre
Større boder til dem, du har reddet|Bancas maiores para quem você salvou
Sæt den i et tomt hul i dit udstyr, så bliver det bedre.|Ponha em um engaste vazio do seu equipamento para melhorá-lo.
Bosser, anførere og kister|Chefes, líderes e baús
Gåder og skjulte rum|Enigmas e salas escondidas
Skade, når den sidder i dit våben|Dano, quando está na sua arma
Forsvar og liv, når den sidder i andet udstyr|Armadura e vida, quando está em outro equipamento
Tre ens bliver til én bedre, i tasken eller hos Brok|Três iguais viram uma melhor, na bolsa ou com Brok
Sættes i huller som ædelsten. To bestemte runer i samme ting bliver til et runeord med sin egen kraft.|Vão em engastes como as gemas. Duas runas certas no mesmo item formam uma palavra rúnica com poder próprio.
Bosser, anførere og revner|Chefes, líderes e fendas
Kåres dusører, en gang imellem|As recompensas de Kåre, de vez em quando
Se runeordene hos Brok under Runer|Veja as palavras rúnicas com Brok em Runas
Tre ens bliver til én sjældnere hos Brok|Três iguais viram uma mais rara com Brok
Det finder du ud af lidt længere fremme. Gem det bare|Você vai descobrir um pouco mais adiante. É só guardar
Jernstøv|Pó de ferro
Flere pladser i din egen kiste|Mais espaço no seu próprio baú
Statuen står lige ved siden af dig|A estátua está bem ao seu lado
Tryk på den, og gå så ud ad porten|Toque nela e depois saia pelo portão
Klods|Pedregulho
Zahra|Zahra
Arne|Arne
Tora|Tora
Jens|Jens
Idris|Idris
Leila|Leila
Turid|Turid
Viggo|Viggo
Ørkenrøver|Bandido do deserto
Den, der gik i stå|O que parou
En smeltegolem står midt i et skridt. Den gik i stå på vej et sted hen. Inde i brystet er der en enkelt glød tilbage.|Um golem derretido está parado no meio de um passo. Parou a caminho de algum lugar. No peito resta uma única brasa.
Pust til gløden|Soprar a brasa
Koster halvdelen af dit liv lige nu|Custa metade da sua vida atual
Gløden vokser. Den tager det skridt, den begyndte på for hundrede år siden. Så går den efter dig.|A brasa cresce. Ele dá o passo que começou há cem anos. Depois segue você.
Du pustede til gløden i den golem, der var gået i stå.|Você soprou a brasa do golem que tinha parado.
Klods går med dig i Slaggemarken, hver gang du kommer. Han er ikke hurtig. Han er bare med.|Pedregulho anda com você nos Campos de Escória toda vez que você vem. Não é rápido. Só está junto.
Tag kernen|Pegar o núcleo
Kernen er lun i hånden. Længere henne ad vejen er der noget tungt, der vender sig om.|O núcleo está morno na sua mão. Mais à frente no caminho, algo pesado se vira.
Du tog kernen ud af den golem, der var gået i stå.|Você tirou o núcleo do golem que tinha parado.
Den havde en bror. Han gik ikke i stå.|Ele tinha um irmão. Esse não parou.
Klods går med dig|Pedregulho vai com você
Klods' bror, der vågnede|O irmão de Pedregulho, que despertou
Klods' bror|O irmão de Pedregulho
Klods har stået og ventet på dig. Der er en lille kreds af varme rundt om fødderne.|Pedregulho ficou à sua espera. Há um pequeno círculo de calor em volta dos pés dele.
Den ser på din taske. Den kan høre, hvad der ligger i den.|Ele olha para a sua bolsa. Consegue ouvir o que há dentro.
Den falder på knæ først. Så bliver den til sten igen, med hånden rakt frem.|Primeiro ele cai de joelhos. Depois vira pedra de novo, com a mão estendida.
Røvernes dronning|Rainha dos bandidos
Stop. Du vinder. Mine folk får intet at spise, hvis jeg dør her. Så sig, hvad det skal koste.|Pare. Você venceu. Meu povo não come se eu morrer aqui. Então diga quanto vai custar.
Tag hendes løfte|Aceitar a promessa dela
Røverne lader dig gå fri|Os bandidos deixam você passar
Så hør mit løfte. Min lejr er din. Mit vand er dit. Det lover jeg kun én gang.|Então ouça a minha promessa. Meu acampamento é seu. Minha água é sua. Só prometo isso uma vez.
Du lod Zahra gå og tog hendes løfte.|Você deixou Zahra ir e aceitou a promessa dela.
Røverne på Det store sand er dine venner. I deres lejr er der ingen, der slår, og kisten er din.|Os bandidos do Grande Areal são seus amigos. No acampamento deles ninguém ataca, e o baú é seu.
Tag hendes skat|Levar o tesouro dela
Guld og en sjælden ting|Ouro e um item raro
Tag den. Men du har lige taget brødet fra fyrre mennesker.|Leve. Mas você acabou de tirar o pão de quarenta pessoas.
Du tog røvernes skat.|Você levou o tesouro dos bandidos.
Zahra kom efter skatten. Hun havde alle dem med, der var sultne.|Zahra veio atrás do tesouro. Trouxe todos os que tinham fome.
Zahra, røvernes dronning|Zahra, rainha dos bandidos
Røvernes lejr er din|O acampamento dos bandidos é seu
Der er ingen, der slår derinde|Lá ninguém ataca você
Der er du. Tag af kisten. Vi har allerede talt den, så lad som om du ikke ved det.|Aí está você. Pegue do baú. Já contamos tudo, então finja que não sabe.
Sov her, hvis du vil. Mine folk stjæler kun fra dem, de ikke kender.|Durma aqui, se quiser. Meu povo só rouba de quem não conhece.
Han nikker til dig. Det er mere, end karavanerne nogensinde har fået.|Ele acena com a cabeça. É mais do que as caravanas jamais ganharam.
Skatten var ikke min. Den var deres. Se dem i øjnene denne gang.|O tesouro não era meu. Era deles. Olhe nos olhos deles desta vez.
Så giv dem i det mindste vand. Jeg beder dig.|Então dê ao menos água a eles. Eu imploro.
Hils|Cumprimentar
Det sidste bål|O Último Fogo
Sæt dig, hvis du vil. Der er til en halv time endnu. Jeg har lyst til at se det gå ud sammen med nogen.|Sente-se, se quiser. Ainda dura meia hora. Eu queria vê-lo se apagar com alguém.
Hæld en eliksir på ilden|Jogar uma poção no fogo
Se nu der! Så højt har det ikke brændt, siden min kone levede. Kom igen. Der er altid plads.|Olhe só! Não queimava tão alto desde que minha mulher era viva. Volte. Sempre tem lugar.
Du gav din eliksir til den gamle mands bål.|Você deu sua poção ao fogo do velho.
Arnes bål brænder ved vejen i Hvidvidden. Det heler dig og giver varme med på vejen.|O fogo de Arne queima na beira do caminho, na Vastidão Branca. Ele cura você e dá calor para a viagem.
Tag hans pels|Levar o casaco dele
Den er tyk og varm|É grosso e quente
Ja. Du skal jo også videre. Hundene forstår det nok ikke.|Sim. Você também tem que seguir. Os cães não vão entender, eu acho.
Du tog pelsen fra den gamle mand ved bålet.|Você levou o casaco do velho perto do fogo.
Arnes hunde kunne lugte pelsen. De fandt dig ved vejen.|Os cães de Arne sentiram o cheiro do casaco. Encontraram você no caminho.
Varm dig ved bålet|Aquecer-se perto do fogo
Varme med på vejen|Calor para o caminho
{0} % mere liv i 5 minutter|{0}% mais vida por 5 minutos
Bamse, Arnes gamle hund|Urso, o velho cão de Arne
Bamse|Urso
Arnes hund|Cão de Arne
Jeg har holdt pladsen varm. Bogstaveligt talt.|Guardei seu lugar quentinho. Literalmente.
Stræk hænderne frem. Man taler bedre, når man kan mærke dem.|Estenda as mãos. A gente conversa melhor quando as sente.
I nat så jeg tre rejsende ved lyset fra mit bål. De troede, at jeg var et sted.|Esta noite vi três viajantes à luz do meu fogo. Acharam que eu era um lugar.
Hundene er sultne, og du lugter af ham. De er ikke vrede. De leder bare efter ham.|Os cães estão com fome, e você tem o cheiro dele. Não estão bravos. Só procuram por ele.
Den lægger hovedet på pelsen. Så er den hjemme.|Ele deita a cabeça no casaco. Então está em casa.
Slaggen er holdt op med at løbe. Nogen har sat en stol ud foran den og ser på den, som var det havet.|A escória parou de correr. Alguém pôs uma cadeira na frente e olha para ela como se fosse o mar.
Solen går ned på Det store sand. Det har den ikke gjort i tre hundrede år. Folk er kommet ud for at se på det.|O sol se põe no Grande Areal. Não fazia isso há trezentos anos. As pessoas saíram para ver.
Det sner i Hvidvidden, og sneen larmer. Den har fået lov til det igen.|Neva na Vastidão Branca, e a neve faz barulho. Agora pode de novo.
Min far smedede lænker. Jeg smeder hængsler. Det er næsten det samme, bare omvendt.|Meu pai forjava correntes. Eu forjo dobradiças. É quase a mesma coisa, só que ao contrário.
Jorden er stadig varm her. Man kan bage brød i den. Prøv det en dag.|O chão aqui ainda está quente. Dá para assar pão nele. Experimente um dia.
Jeg tæller ikke længere slagene fra smedjen. Jeg fløjter i stedet for. Falsk, siger Tora.|Não conto mais as batidas da forja. Agora assobio. Desafinado, diz Tora.
Kharn skrev vores navne på væggen. Vi har malet den hvid.|Kharn escreveu nossos nomes na parede. Nós a pintamos de branco.
Skyggen var ulovlig, da Solkongen levede. Nu går jeg på denne side af vejen hele dagen.|A sombra era proibida quando o Rei Sol vivia. Agora ando deste lado do caminho o dia todo.
Der står vand i brønden igen. Det smager af sand. Det er det bedste, jeg har smagt.|Tem água no poço de novo. Tem gosto de areia. É a melhor coisa que já provei.
Jeg har set stjernerne for første gang. Hvorfor er der ingen, der har sagt, at de er så mange?|Vi as estrelas pela primeira vez. Por que ninguém me disse que eram tantas?
Gå bare. Vejen er sikker. Næsten sikker. Den er en vej.|Pode ir. O caminho é seguro. Quase seguro. É um caminho.
Vi må tale højt nu. Jeg har råbt hele formiddagen. Bare for at gøre det.|Agora podemos falar alto. Gritei a manhã toda. Só por gritar.
Han lyttede til os alle sammen. Nu må han nøjes med det, stjernerne siger.|Ele escutava todos nós. Agora vai ter que se contentar com o que as estrelas dizem.
Jeg har sat fakler ved vejen. Hvis du ser en, der er gået ud, så er det vinden. Ikke noget andet.|Pus tochas no caminho. Se vir uma apagada, foi o vento. Nada mais.
Jeg sang for min datter i aftes. Der kom ingen og tog sangen.|Ontem à noite cantei para minha filha. Ninguém veio levar a canção.
Kharn er død, og jeg vågner stadig, før klokken ringer. Der er ikke nogen klokke. Jeg bliver liggende alligevel.|Kharn morreu, e ainda acordo antes de o sino tocar. Não tem sino. Fico deitado mesmo assim.
De siger, at du slukkede Kharn. Så skylder jeg dig en god nats søvn. Jeg har allerede brugt den.|Dizem que você apagou Kharn. Então devo a você uma boa noite de sono. Já gastei.
Går der en golem bag dig? Nå. Så længe den går bag dig og ikke bag mig.|Tem um golem andando atrás de você? Bom. Contanto que seja atrás de você e não de mim.
Den golem ved vejen har stået der altid. Nu er der hul i brystet på den. Hvem gør sådan noget?|Aquele golem no caminho sempre esteve ali. Agora tem um buraco no peito. Quem faz uma coisa dessas?
Solen gik ned i aftes. Jeg troede, at den var død. Så kom den op igen. Du må gerne sige det på forhånd næste gang.|O sol se pôs ontem à noite. Achei que ele tinha morrido. Depois nasceu de novo. Da próxima vez, avise antes.
Kongen er væk, og sandet er bare sand. Jeg har gået på det med bare fødder.|O rei se foi, e a areia é só areia. Andei nela com os pés descalços.
Zahras folk hilste på mig ved brønden. De tog ikke engang min spand. Hvad har du gjort ved dem?|O povo de Zahra me cumprimentou no poço. Nem levaram meu balde. O que você fez com eles?
Røverne tigger nu. Det var nemmere at være bange for dem.|Os bandidos agora mendigam. Era mais fácil ter medo deles.
Lytteren er væk. Jeg sagde min kones navn højt i morges. Ingen svarede. Det var dejligt.|Aquele que Escuta se foi. Hoje de manhã disse o nome da minha mulher em voz alta. Ninguém respondeu. Foi lindo.
Jeg sad ved Arnes bål i aftes. Han fortalte om dig. Du bliver højere, hver gang han fortæller det.|Ontem à noite me sentei perto do fogo de Arne. Ele falou de você. Você ganha altura cada vez que ele conta.
Gamle Arne sad ved vejen uden pels. Hans hunde lå oven på ham. Jeg håber, at det var for at varme ham.|O velho Arne estava no caminho sem o casaco. Os cães dele deitados por cima. Espero que fosse para aquecê-lo.
Mikkel|Mikkel
Iselin|Iselin
Ebbe|Ebbe
Agathe|Agathe
Ludvig|Ludvig
Folke|Folke
Asbjørg|Asbjorg
Marie|Marie
Søren|Soren
Tyven med de hurtige ben|O Ladrão de Pernas Rápidas
Okay, okay! Her er din pung. Jeg har ikke åbnet den. Jo, jeg har åbnet den. Skal vi ikke bare sige, at du fandt den?|Está bem, está bem! Aqui está sua bolsa. Não abri. Tá, abri. Vamos só dizer que você achou?
Lad ham løbe|Deixá-lo fugir
Han ved, hvor byen gemmer sit guld|Ele sabe onde a cidade esconde o ouro
Virkelig? Så skal du få noget at vide. De har guld i støvlerne. Alle sammen. Ryst dem.|Sério? Então vou contar uma coisa. Eles têm ouro nas botas. Todos. Sacuda-os.
Du lod tyven i Vindeby løbe.|Você deixou o ladrão da Vila do Vento fugir.
Mikkel har fortalt dig, hvor de gemmer det. Fjenderne i Vindeby taber mere guld til dig.|Mikkel contou onde eles escondem. Os inimigos da Vila do Vento largam mais ouro para você.
Giv ham til vægteren|Entregá-lo ao vigia
Der er en dusør|Há uma recompensa
Nej, ikke ham! Han låser alle inde! Han har aldrig låst nogen ud igen!|Não, ele não! Ele tranca todo mundo! Nunca soltou ninguém!
Du gav tyven i Vindeby til vægteren og fik dusøren.|Você entregou o ladrão da Vila do Vento ao vigia e ficou com a recompensa.
Mikkel brød ud. Han ventede på dig med dem, der sad inde i de andre celler.|Mikkel fugiu da cadeia. Esperou por você com os das outras celas.
Fanget|Pego
Kigger på din pung|De olho na sua bolsa
Holder øje for dig|Vigia para você
Din pung er væk|Sua bolsa sumiu
Løb efter ham|Corra atrás dele
De har guld i støvlerne|Eles têm ouro nas botas
Fjenderne i Vindeby taber mere guld|Os inimigos da Vila do Vento largam mais ouro
Mikkel, der brød ud|Mikkel, o fugitivo
En hånd i din lomme, og så er pungen væk. Ejeren af hånden løber allerede ned ad gaden.|Uma mão no seu bolso, e a bolsa sumiu. O dono da mão já corre rua abaixo.
Rystede du dem? Det klirrer, ikke? Jeg sagde det jo.|Você sacudiu? Tilinta, não é? Eu disse.
Jeg stjæler ikke fra dig mere. Du løber for hurtigt.|Não roubo mais de você. Você corre rápido demais.
Jeg talte mursten i tre uger! Nu kender jeg dem alle sammen. Der er en til dig!|Contei tijolos por três semanas! Agora conheço todos. Este aqui é para você!
Okay, okay. Du fangede mig. Igen.|Está bem, está bem. Você me pegou. De novo.
Navnene i bjerget|Os Nomes na Montanha
Stå stille. Jeg hugger alle dem ind, du har mødt på vejen. Skal jeg skrive det, som det var? Eller kun det gode?|Não se mexa. Estou gravando todos que você encontrou no caminho. Escrevo como foi? Ou só o que é bom?
Skriv det hele|Escrever tudo
Også det, du fortryder|Até o que você lamenta
Godt. Bjerget glemmer ikke, og det lyver ikke. Dem, du hjalp, kan finde dig nu.|Ótimo. A montanha não esquece, e não mente. Quem você ajudou agora pode encontrar você.
Du lod Iselin skrive det hele i bjerget.|Você deixou Iselin escrever tudo na montanha.
Dem, du hjalp på vejen, læste dit navn i bjerget. De kom til Den syngende grotte og kæmpede ved din side.|Quem você ajudou no caminho leu seu nome na montanha. Vieram à Gruta Cantante e lutaram ao seu lado.
Skriv kun det gode|Escrever só o que é bom
3 egenskabspoint|3 pontos de atributo
Som du vil. Det bliver smukt. Men grotten synger efter det, der står, og nu synger den falsk.|Como quiser. Vai ficar bonito. Mas a gruta canta o que está escrito, e agora desafina.
Du fik Iselin til kun at skrive det gode.|Você fez Iselin escrever só o que era bom.
Stenklangen hørte den falske tone. Han havde mere liv, da du nåede ned til ham, og han gav mere fra sig.|O Carrilhão de Pedra ouviu a nota falsa. Tinha mais vida quando você chegou até ele, e deu mais em troca.
Hugger navne|Grava nomes
Jeg er nået til dit navn. Det er langt. Ikke navnet. Alt det, der står under det.|Cheguei ao seu nome. É comprido. Não o nome. Tudo o que está embaixo dele.
Bjerget rystede i nat. Jeg tror, at det læste.|A montanha tremeu esta noite. Acho que estava lendo.
Det er smukt, ikke? Ingen har grædt foran det endnu. Det plejer de.|É bonito, não é? Ninguém chorou diante dele ainda. Costumam chorar.
Vi læste dit navn i bjerget. Så gik vi herned alle sammen.|Lemos seu nome na montanha. Então descemos todos até aqui.
Kan du høre det? Den tone passer ikke. Det er den, du bad mig skrive.|Está ouvindo? Essa nota não encaixa. É a que você me pediu para escrever.
Det falske blus|A Luz Falsa
Rolig nu. Det er bare en lygte. Skibene ser den, de sejler herind, og så ligger der varer på stranden. Der er et på vej lige nu.|Calma. É só uma lanterna. Os navios veem, vêm para cá, e aí aparece mercadoria na praia. Tem um a caminho agora mesmo.
Flyt lygten|Mudar a lanterna de lugar
Så går skibet fri|Assim o navio escapa
Der sejlede hun. Fuldt lastet. Nå. Så må jeg lære at vinke rigtigt.|Lá se foi ele. Carregado. Bom. Então preciso aprender a acenar direito.
Du flyttede det falske blus, og skibet gik fri.|Você mudou a luz falsa de lugar, e o navio escapou.
Skibene på Den druknede kyst kaster en kiste i land til dig. Ebbe passer på den, til du kommer.|Os navios da Costa Afogada jogam um baú em terra para você. Ebbe cuida dele até você chegar.
Del lasten med ham|Dividir a carga com ele
Hør, nu rammer hun. Vi venter bare, til de holder op med at råbe.|Ouça, bateu. É só esperar que parem de gritar.
Du lod skibet gå på grund og delte lasten.|Você deixou o navio encalhar e dividiu a carga.
Skibet havde en kaptajn. Han gik i land.|O navio tinha um capitão. Ele veio a terra.
Passer på din kiste|Cuida do seu baú
Ebbes kiste|O baú de Ebbe
Kaptajnen på det sidste skib|O Capitão do Último Navio
En af besætningen|Um da tripulação
De smed en kiste i land til dig. Jeg har ikke åbnet den. Se på mig. Jeg er en ny mand.|Jogaram um baú em terra para você. Não abri. Olhe para mim. Sou um novo homem.
Der er ingen skibe i dag. De kommer, når du har gjort vandet lidt mere sikkert.|Hoje não tem navio. Eles vêm quando você deixar a água um pouco mais segura.
Nu vinker de til mig, når de sejler forbi. Jeg vidste ikke, at man kunne savne det.|Agora eles acenam para mim quando passam. Eu não sabia que dava para sentir falta disso.
Han har vand i støvlerne og en lygte i hånden. Den er magen til den, der stod på stranden.|Ele tem água nas botas e uma lanterna na mão. Igual à que estava na praia.
Han sætter lygten fra sig. Ude på vandet er der et skib, der vender om.|Ele põe a lanterna no chão. Lá na água, um navio dá meia-volta.
Der går en dør op i Vindeby. Så en til. Nogen spørger, om det er slut, og ingen skal stemme om svaret.|Uma porta se abre na Vila do Vento. Depois outra. Alguém pergunta se acabou, e ninguém precisa votar a resposta.
Tinderne synger rent igen. Nogen er begyndt at nynne med.|Os picos voltaram a cantar afinados. Alguém começou a cantarolar junto.
Tidevandet trækker sig tilbage og lægger et par sko på stranden. Nogen er kommet for at hente dem.|A maré recua e deixa um par de sapatos na praia. Alguém veio buscá-los.
Jeg har hilst på hele gaden i dag. Vi har boet her i tyve år, og jeg kendte ikke farven på deres døre.|Cumprimentei a rua inteira hoje. Moramos aqui há vinte anos, e eu não sabia a cor das portas deles.
Mødet er hævet. For altid. Jeg har aldrig været så glad for en dagsorden.|A reunião está encerrada. Para sempre. Nunca gostei tanto de uma pauta.
Jeg låste op i morges. Så låste jeg op igen, bare for at høre det.|Hoje de manhã destranquei a porta. Depois destranquei de novo, só para ouvir.
Hvis du ser Borgmester Tavs, så sig ingenting. Det ville han hade.|Se vir o prefeito Calado, não diga nada. Ele odiaria.
Jeg stemmer bjerget. Det tager nok hundrede år. Jeg har kun fri om søndagen.|Estou afinando a montanha. Deve levar uns cem anos. Só tenho folga aos domingos.
Hør dér. Den tone var væk, da jeg var barn.|Ouça. Essa nota tinha sumido quando eu era criança.
Broerne holder. Jeg har hoppet på dem alle sammen. Sig det ikke til min mor.|As pontes aguentam. Pulei em todas. Não conte à minha mãe.
Man kan råbe herfra og høre sig selv i morgen. Jeg har råbt godmorgen.|Daqui dá para gritar e se ouvir amanhã. Gritei bom dia.
Min mand gik i vandet, da hun sang. I går kom hans hue i land. Jeg har vasket den.|Meu marido entrou na água quando ela cantou. Ontem o gorro dele deu na praia. Eu o lavei.
Havet siger bare hav nu. Jeg kan sove med vinduet åbent.|O mar agora só faz som de mar. Posso dormir com a janela aberta.
Jeg har bygget en båd. Den er lille. Jeg skal ikke så langt.|Construí um barco. É pequeno. Não vou muito longe.
Der var krabber til middag. Så er vi lige, krabberne og jeg.|Teve caranguejo no jantar. Então estamos quites, os caranguejos e eu.
Borgmesteren er væk, og folk kommer ned og køber brød igen. De siger endda, hvad de hedder.|O prefeito se foi, e as pessoas voltaram a descer para comprar pão. Até dizem como se chamam.
Jeg råbte, at klokken var ni, og at alt var vel. Og det var sandt.|Gritei que eram nove horas e que estava tudo bem. E era verdade.
Mikkel betalte for sit brød i dag. Med penge! Jeg bed i mønten for en sikkerheds skyld.|Mikkel pagou o pão hoje. Com dinheiro! Mordi a moeda, só por garantia.
Tak for tyven. Jeg låste ham inde. Jeg var lidt i tvivl om, hvad jeg så skulle.|Obrigado pelo ladrão. Eu o prendi. Não sabia bem o que fazer depois.
Hører du den tone? Det er stilheden efter Stenklangen. Den er ren.|Está ouvindo essa nota? É o silêncio depois do Carrilhão de Pedra. É puro.
Bjerget skubber ikke længere til mig, når jeg går over broen. Så det må være faldet, det derinde.|A montanha não me empurra mais quando atravesso a ponte. Então deve ter caído, aquilo lá dentro.
Jeg læste dit navn i bjerget. Jeg læste også det nedenunder. Tak, fordi du lod det stå.|Li seu nome na montanha. Li também o que está embaixo. Obrigado por deixar tudo ali.
Der står kun pæne ting om dig i bjerget. Så ved jeg godt, at der mangler noget.|Na montanha só há coisas boas sobre você. Então sei que falta alguma coisa.
Der er stille på havet efter dronningen. Jeg fangede en fisk i dag. Bare en fisk.|O mar está quieto depois da rainha. Pesquei um peixe hoje. Só um peixe.
Fyret lyser for skibe igen og ikke for hende. Far ville have kunnet lide dig.|O farol voltou a brilhar para os navios e não para ela. Meu pai teria gostado de você.
Ebbe er blevet ærlig. Det er forfærdeligt for forretningen. Altså for hans. Jeg har jo ingen.|Ebbe virou honesto. É péssimo para os negócios. Os dele, quero dizer. Eu não tenho nenhum.
Der gik et skib på grund i nat. Fyret var tændt. De må have set et andet lys.|Um navio encalhou esta noite. O farol estava aceso. Devem ter visto outra luz.
Ravnens snor|O cordão do corvo
Ravnen kommer igen i morgen|O corvo volta amanhã
Dag {0} af 7|Dia {0} de 7
Syv små poser hænger på snoren. Ravnen kommer med én om dagen.|Sete saquinhos pendem do cordão. O corvo traz um por dia.
Alle syv er hentet. I morgen begynder ravnen forfra med en ny pose.|Os sete foram recolhidos. Amanhã o corvo recomeça com um saquinho novo.
I morgen er det dag 7. Du sprang en dag over, så ravnen har kun en jævn ting med.|Amanhã é o dia 7. Você pulou um dia, então o corvo só traz algo simples.
I morgen er det dag 7, og så har ravnen noget godt med til dig.|Amanhã é o dia 7, e o corvo vai trazer algo bom para você.
Dag {0} af 7 er hentet. I morgen er posen større.|Dia {0} de 7 recolhido. Amanhã o saquinho é maior.
Ravnen venter, til du har plads|O corvo espera até você ter espaço
Den ligger i tasken|Está na sua bolsa
En ravn ved bålet|Um corvo perto do fogo
Den har en pose med til dig|Ele tem um saquinho para você
Du sprang en dag over|Você pulou um dia
Du sprang {0} dage over|Você pulou {0} dias
Ravnen er rykket tilbage til dag {0}|O corvo voltou para o dia {0}
Ravnen er tilbage|O corvo voltou
Den begynder forfra på dag 1|Ele recomeça no dia 1
Hold for at gå hurtigere|Segure para acelerar
Hurtigt »|Rápido »
Stemmerne er på engelsk.|As vozes estão em inglês.
Sproget kunne ikke hentes|Não foi possível carregar o idioma
Prøv igen med net|Tente de novo com conexão
Privatlivspolitik|Política de privacidade
Meld en fejl i teksten|Avisar de um erro no texto
Der står|Está escrito
Der burde stå|Deveria estar escrito
Beskeden er kopieret|A mensagem foi copiada
Sæt den ind, hvor du vil skrive|Cole onde quiser escrever
Beskeden kunne ikke deles|Não foi possível compartilhar a mensagem
Skriv fejlen ned, og prøv igen|Anote o erro e tente de novo
Telefonen har ingen stemme på det sprog. Den kan hentes i telefonens indstillinger.|O celular não tem voz neste idioma. Dá para baixar nos ajustes do celular.
Skjul joysticket|Ocultar o joystick
en almindelig ting|um item comum
en magisk ting|um item mágico
en sjælden ting|um item raro
en unik ting|um item único
Lejren følger døgnet hos dig|O acampamento segue a sua hora do dia
Fodspor i sne og sand|Pegadas na neve e na areia
Hvil til det bliver lyst ude i landene|Descansar até amanhecer nas terras
Hvil til det bliver nat ude i landene|Descansar até anoitecer nas terras
Morgen ude i landene|Amanhece nas terras
Nat ude i landene|É noite nas terras
Av!|Ai!
Nu er vi lige.|Agora estamos quites.
Hønsene vinder altid.|As galinhas sempre vencem.
En gammel støvle|Uma bota velha
Den anden støvle|A outra bota
Det umage par|O Par Descasado
Den er til venstre fod.|É do pé esquerdo.
De er begge til venstre fod.|As duas são do pé esquerdo.
Den ramte bunden. Kast en til.|Ela bateu no fundo. Jogue mais uma.
Du bliver ved. Det gør jeg også.|Você continua. Eu também.
Det var ikke nok.|Não foi o bastante.
Brændende fodspor|Pegadas em chamas
Sidder du fast?|Não consegue sair?
Om 60 sekunder kommer helten hjem til lejren. Du mister intet, men du kommer ikke tilbage til samme sted.|Em 60 segundos você volta ao acampamento. Você não perde nada, mas não volta ao mesmo lugar.
Du må gerne bevæge dig imens. Bliver der kæmpet, stopper nedtællingen.|Você pode se mover enquanto isso. Se houver combate, a contagem para.
Ja, hjælp mig fri|Sim, me tire daqui
Stop nedtællingen|Parar a contagem
Her har du siddet fast|Lugares de onde você não conseguia sair
Vis os listen, så kan vi rette fejlen.|Mostre a lista para nós e poderemos corrigir o erro.
Du er fri igen|Você já pode se mover
Stedet er gemt|O lugar foi salvo
Nedtællingen er stoppet|A contagem parou
Den kan ikke bruges i kamp|Não pode ser usado em combate
Hjem om {0}|Volta em {0}
Stop|Parar
Rimstøv|Pó de geada
Se op. Himlen brænder, og den er kold.|Olha pra cima. O céu está em chamas, e é frio.
Min mor sagde, at det er de døde, der danser.|Minha mãe dizia que são os mortos dançando.
Grønt lys. Og for én gangs skyld vil det os ikke noget ondt.|Luz verde. E, desta vez, ela não quer nos fazer mal.
Jeg har set det én gang før. Da var jeg barn.|Já vi isso uma vez. Eu era criança.
Stille. Bare et øjeblik.|Silêncio. Só um instante.
Så er himlen der altså endnu.|Então o céu ainda está lá.
Tryk to gange hurtigt her for at drikke uden at slippe slaget|Toque duas vezes rápido aqui para beber sem soltar o ataque
Dobbelttryk|Toque duplo
Tryk to gange hurtigt, hvor du styrer, for at drikke en eliksir|Toque duas vezes rápido onde você se move para beber uma poção
Dobbelttryk drikker en eliksir|Toque duplo bebe uma poção
Tryk to gange hurtigt i den side, hvor du styrer. Det virker, når du mangler liv eller mana.|Toque duas vezes rápido no lado em que você se move. Funciona quando falta vida ou mana.
Vejen er låst|O caminho está trancado
Tryk på hånden for at se, hvad der ligger bag|Toque na mão para ver o que há além
Se, hvad der ligger bag|Veja o que há além
Du er klar til mere|Você já pode ir além
Den næste erfaring venter i Den døde skov|A próxima experiência espera por você na Floresta Morta
Vejen til Den døde skov er åben|O caminho para a Floresta Morta está aberto
Hele spillet er låst op|O jogo completo está desbloqueado
Lås hele spillet op|Desbloquear o jogo completo
Fuldt spil|Completo
Ni lande mere, resten af historien og niveau 40|Mais nove terras, o resto da história e o nível 40
Dit køb er på plads.|Sua compra está ativa.
Tak, spillet er dit|Obrigado, o jogo é seu
Alle lande er åbne, og dine helte har alt, hvad de havde.|Todas as terras estão abertas, e seus heróis mantêm tudo o que tinham.
Spil videre|Continuar jogando
Ni lande mere med nye fjender og bosser|Mais nove terras com novos inimigos e chefes
Resten af historien|O resto da história
Niveau 40 og to veje for hver helt|Nível 40 e dois caminhos para cada herói
Gælder alle dine helte, nu og senere|Vale para todos os seus heróis, agora e depois
Du betaler én gang. Der er ingen reklamer og intet andet at købe.|Você paga uma vez. Não há anúncios nem mais nada para comprar.
Købet venter på en godkendelse. Spillet åbner af sig selv, når den er givet.|A compra aguarda uma aprovação. O jogo abre sozinho assim que ela for dada.
Der er intet køb på denne Apple-konto.|Não há nenhuma compra nesta Conta Apple.
App Store svarede ikke. Prøv igen lidt senere.|A App Store não respondeu. Tente de novo mais tarde.
Venter på App Store|Aguardando a App Store
Gendan køb|Restaurar compra
Stærkest i {0}: {1} % mere skade dér.|Mais forte aqui: {0}. Causa {1}% mais dano.
I Den døde skov går sporene op ad træerne. Aldrig ned igen.|Na Floresta Morta, os rastros sobem pelas árvores. Nunca descem.
Bag Slaggemarken lugter vinden af salt. Så langt har jeg aldrig jaget.|Além dos Campos de Escória, o vento cheira a sal. Nunca cacei tão longe.
I Slaggemarken ligger malmen oven på jorden. Den er bedre end min.|Nos Campos de Escória, o minério fica à flor da terra. É melhor que o meu.
Der kom engang en klinge fra Det store sand. Den blev aldrig sløv.|Uma vez chegou uma lâmina do Grande Areal. Nunca perdeu o fio.
I Vindeby betalte de med blåt glas. Jeg savner den by.|Na Vila do Vento pagavam com vidro azul. Sinto falta daquela cidade.
Jeg solgte engang en sten fra Krystaltinderne. Den sang hele vejen.|Uma vez vendi uma pedra dos Picos de Cristal. Ela cantou o caminho inteiro.
Når vinden står rigtigt, kan jeg høre Sangskoven hertil.|Quando o vento ajuda, ouço a Floresta Cantante daqui.
Der er så stille i Hvidvidden, at man kan høre sneen falde.|Na Vastidão Branca é tão quieto que se ouve a neve cair.
Klostret sendte brød til kroen i Tågemosen. Nu svarer ingen.|O mosteiro mandava pão para a estalagem do Pântano da Névoa. Agora ninguém responde.
Mine brødre gik mod Den døde skov. De bad mig ikke vente.|Meus irmãos foram para a Floresta Morta. Disseram para eu não esperar.
Saml op|Recolher
Gule og bedre|Amarelo e melhor
Helten samler alting op.|Seu herói recolhe tudo.
Almindeligt og blåt udstyr bliver liggende.|O equipamento comum e o azul ficam no chão.
Tryk på navnet, hvis du vil have det alligevel. Guld, eliksirer, ædelsten og alt, der er bedre end dit eget, samles altid op.|Toque no nome se quiser o item mesmo assim. Ouro, poções, gemas e tudo que for melhor que o seu equipamento são sempre recolhidos.
Grønne og bedre|Verde e melhor
Kun sæt og legendariske ting samles op.|Só itens de conjunto e lendários são recolhidos.
Harpunjæger|Arpoadora
Kaster harpunen, trækker fjenderne hen til sig og svinger sig selv hen til dem, der ikke kan flyttes.|Lança o arpão, puxa os inimigos e se balança até os que não saem do lugar.
Harpunen|O arpão
Kæden|A corrente
Havet|O mar
Harpunkast|Lançamento de arpão
Kast harpunen. Den første, den rammer, bliver trukket hen til dig. Bosser står fast og tager mere skade i stedet.|Lance o arpão. O primeiro inimigo atingido é puxado até você. Os chefes não se movem e sofrem mais dano em troca.
Fire på linen|Quatro na linha
Harpunen går videre og trækker op til fire fjender med hjem.|O arpão segue em frente e traz de volta até quatro inimigos.
Tungt træk|Puxão pesado
Den, der bliver trukket ind, slår alle omkring dig omkuld.|O inimigo puxado derruba todos ao seu redor.
Entring|Abordagem
Sæt harpunen fast, og sving dig hen til fjenden. Alle, hvor du lander, bliver ramt.|Prenda o arpão e se balance até o inimigo. Todos onde você cai são atingidos.
Fra dæk til dæk|De convés em convés
Du kan svinge dig tre gange i træk.|Você pode se balançar três vezes seguidas.
Ryd dækket|Limpar o convés
Når du lander, bliver alle slynget væk, og du tager mindre skade i tre sekunder.|Ao cair, todos são arremessados e você sofre menos dano por três segundos.
Kædesving|Giro da corrente
Sving harpunen i kæden hele vejen rundt om dig.|Gire o arpão na corrente ao seu redor.
Malstrøm|Redemoinho
Alle, kæden rammer, bliver trukket helt ind til dig.|Todos que a corrente atinge são puxados até você.
Lang kæde|Corrente longa
Kæden når længere ud og går rundt to gange.|A corrente vai mais longe e dá duas voltas.
Gennemstik|Trespassar
Et langt stød, der går gennem alle på række.|Uma longa estocada que atravessa todos em linha.
Naglet fast|Pregados
De, der bliver ramt, sidder fast et øjeblik.|Os atingidos ficam presos por um momento.
Gennembrud|Investida total
Du følger selv med stødet og kommer ud på den anden side.|Você acompanha a estocada e sai do outro lado.
Modhager|Farpas
Hvalfangeren|A baleeira
Et enkelt, tungt kast. Jo mere liv fjenden har tilbage, jo hårdere rammer det. Linen bliver siddende og river i såret.|Um único lançamento pesado. Quanto mais vida o inimigo ainda tem, mais forte ele acerta. A linha fica presa e rasga a ferida.
Slæbelinen|Linha de reboque
Fjenden kan ikke komme væk fra dig, så længe linen sidder, og den river dobbelt så hårdt.|O inimigo não consegue se afastar de você enquanto a linha segurar, e ela rasga em dobro.
Fangstens ret|Direito de captura
Fælder du fjenden, mens linen sidder, er kastet klar igen, og du heles.|Se você matar o inimigo enquanto a linha segurar, o lançamento fica pronto de novo e você se cura.
Stærke arme|Braços fortes
+4 % skade og +8 % kritisk skade pr. rang.|+4% de dano e +8% de dano crítico por grau.
Ankerslag|Golpe de âncora
Et anker falder ned. Det trækker fjenderne ind under sig, før det rammer.|Uma âncora cai. Ela puxa os inimigos para baixo de si antes de bater.
For anker|Ancorados
Ankeret bliver stående i fire sekunder og holder fjenderne fast i kæder.|A âncora fica por quatro segundos e prende os inimigos em correntes.
Hiv op|Içar âncora
Du river ankeret hjem til dig, og alle på vejen kommer med.|Você arranca a âncora de volta, e todos no caminho vêm junto.
Bølgebrud|Arrebentação
En bølge ruller frem, skubber fjenderne foran sig og gør dem langsomme.|Uma onda avança, empurra os inimigos à frente e os deixa lentos.
Tre dønninger|Três ondas
Tre bølger efter hinanden.|Três ondas seguidas.
Tilbageløb|Refluxo
Bølgen løber tilbage og tager fjenderne med hen til dig.|A onda recua e traz os inimigos até você.
Søben|Pernas de marinheiro
+2 % fart og +3 % angrebsfart pr. rang.|+2% de velocidade e +3% de velocidade de ataque por grau.
Saltet hud|Pele salgada
Blod i vandet|Sangue na água
Vandet farves rødt, og hajerne kommer. I seks sekunder bider de i fjenderne i blodet.|A água fica vermelha e os tubarões chegam. Por seis segundos, mordem os inimigos no sangue.
Flere finner|Mais barbatanas
To hajer bider på samme tid.|Dois tubarões mordem ao mesmo tempo.
Rødt hav|Mar vermelho
Blodet følger med dig, og hvert bid heler dig lidt.|O sangue segue você, e cada mordida cura você um pouco.
Rusten harpun|Arpão enferrujado
Hvalharpun|Arpão baleeiro
Dybets harpun|Arpão das profundezas
Stram line|Linha tensa
Hold linen stram foran dig. Den, der slår, bliver rykket omkuld og trukket helt hen til dig, også skytter.|Mantenha a linha tensa à sua frente. Quem ataca é derrubado e puxado até você, até os arqueiros.
Dybets kæber|Mandíbulas das profundezas
Et hvirvlende dyb åbner sig under fjenderne og trækker dem ind mod midten. Så smækker kæberne sammen, to gange.|Um abismo rodopiante se abre sob os inimigos e os puxa para o centro. Então as mandíbulas se fecham, duas vezes.
Hvaldræber|Matadora de baleias
Få, tunge stød mod de største|Poucas estocadas pesadas contra os maiores
Gå efter den største først. Dine stød er bedst mod bosser og fjender med meget liv.|Vá primeiro no maior. Suas estocadas são melhores contra chefes e inimigos com muita vida.
Storvildt|Caça grossa
Du gør 12 % mere skade mod bosser og tunge fjender, og op til 15 % mere mod dem, der har meget liv tilbage.|Você causa 12% mais dano a chefes e inimigos pesados, e até 15% mais aos que ainda têm muita vida.
Skade mod store fjender|Dano a inimigos grandes
Hjertestik|Perfura-coração
Du samler alle kræfter i ét stød. Det rammer kun den første, men endnu hårdere, hvis det er en boss eller en tung fjende.|Você põe toda a força em uma única estocada. Ela só atinge o primeiro, mas ainda mais forte se for um chefe ou um inimigo pesado.
Den hvide hval|A baleia branca
Den hvide hval følger dig i otte sekunder. Den bryder op af jorden dér, hvor der er flest fjender.|A baleia branca segue você por oito segundos. Ela irrompe do chão onde há mais inimigos.
Sørøver|Pirata
Fart og kæder midt i flokken|Velocidade e correntes no meio do bando
Træk hele flokken ind, og bliv i bevægelse. Jo flere du får fat i, jo hurtigere bliver du.|Puxe o bando inteiro e continue em movimento. Quanto mais você pegar, mais velocidade ganha.
Medvind|Vento a favor
Hver fjende, du trækker til dig, giver 4 % hurtigere slag og 2 % mere fart i fire sekunder, op til otte gange.|Cada inimigo que você puxa dá 4% de velocidade de ataque e 2% de velocidade por quatro segundos, até oito vezes.
Angrebsfart, otte gange|Velocidade de ataque, oito vezes
Entrehager|Ganchos de abordagem
Otte hager flyver ud på én gang og trækker fjenderne ind til dig. Så slår du dem alle.|Oito ganchos voam de uma vez e puxam os inimigos até você. Então você acerta todos.
Storm om bord|Tempestade a bordo
Kæden går rundt om dig i otte sekunder, mens du løber hurtigere. Hagerne bliver ved med at trække nye fjender ind.|A corrente gira ao seu redor por oito segundos enquanto você corre mais rápido. Os ganchos continuam puxando novos inimigos.
Harpunen trækker op til fire fjender med hjem, og hver af dem slår alle omkring dig omkuld.|O arpão traz de volta até quatro inimigos, e cada um derruba todos ao seu redor.
Du kan svinge dig tre gange i træk, og hver gang bliver alle slynget væk.|Você pode se balançar três vezes seguidas, e a cada vez todos são arremessados.
Den lange kæde går rundt to gange og trækker alle ind til dig.|A corrente longa dá duas voltas e puxa todos até você.
Du følger med stødet, og de, der bliver ramt, sidder fast.|Você acompanha a estocada, e os atingidos ficam presos.
Fjenden kan ikke komme væk, og fælder du den, er kastet klar igen.|O inimigo não consegue se afastar, e se você o matar, o lançamento fica pronto de novo.
Ankeret holder fjenderne fast, og til sidst river du det hjem med dem alle.|A âncora prende os inimigos, e no fim você a arranca de volta com todos eles.
Tre bølger, og hver af dem løber tilbage med fjenderne.|Três ondas, e cada uma recua com os inimigos.
Blodet følger med dig, og to hajer bider på samme tid.|O sangue segue você, e dois tubarões mordem ao mesmo tempo.
Har du trukket en fjende ind, flyver harpunen selv ud efter den næste.|Depois de puxar um inimigo, o arpão sai sozinho atrás do próximo.
Når du lander, trækker linen alle i nærheden med hen til dig.|Ao cair, a linha puxa até você todos que estão por perto.
Dør en fjende i blodet, bider hajen straks igen.|Se um inimigo morre no sangue, o tubarão morde de novo na hora.
Der falder et anker mere lige bagefter.|Logo depois cai outra âncora.
Den, der aldrig slipper|Aquele que nunca solta
Støvler fra det døde skib|Botas do navio morto
Hajtand på en snor|Dente de tubarão num cordão
Kaptajnens frakke|Casaco do capitão
Fanget!|Fisgado!
Alle evner er åbne|Todas as habilidades estão abertas
Evner på højere rang|Habilidades de grau mais alto
Vælg mellem de to veje|Escolha entre os dois caminhos
Vejens evne og ultimative|Habilidade e suprema do caminho
Test: Harpunjægeren|Teste: a Arpoadora
Den første helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Du spiller med en testhelt, og intet bliver gemt. Du lander ved en flok, der står stille, til du slår.|A primeira heroína da parte 2. A figura é emprestada até a definitiva ficar pronta. Você joga com uma heroína de teste, e nada é salvo. Você aparece perto de um bando que fica parado até você atacar.
Svaret|A Resposta
Klokkeskræmsel|Espantalho do sino
Støvsværmer|Enxame de poeira
Vandbærer|Carregador de água
Kornkryb|Rastejador do trigo
Drømmerest|Resto de sonho
Det ligner de andre, til nogen larmer. Så lyser øjnene, og klokken slår tre slag og ét.|Parece igual aos outros até alguém fazer barulho. Então os olhos se acendem, e o sino dá três badaladas e mais uma.
Gå stille forbi, eller fæld det før det fjerde slag. Så når det ikke at kalde.|Passe em silêncio ou derrube-o antes da quarta badalada. Assim ele não chega a chamar.
Små møl, der bærer søvnen rundt på vingerne.|Pequenas mariposas que levam o sono nas asas.
Støvet gør alle tunge i kroppen, også dens egne. Lok de andre ind i skyen.|A poeira deixa qualquer corpo pesado, até os dela. Atraia os outros para a nuvem.
Den vander kornet med det sidste af havet. Den har glemt, at den må sætte krukken fra sig.|Ele rega o trigo com o que restou do mar. Esqueceu que pode pôr o jarro no chão.
Slå krukken i stykker, og gå så væk. Alt omkring den begynder at gro.|Quebre o jarro e se afaste. Tudo em volta começa a crescer.
Den bor nede mellem stråene og bider dem, der træder på dem.|Ele vive lá embaixo, entre as hastes, e morde quem pisa nelas.
En drøm, som ingen vågnede fra.|Um sonho do qual ninguém acordou.
De sorte marker|Os campos negros
Gå stille. De er lige faldet i søvn.|Ande em silêncio. Eles acabaram de adormecer.
Nogen har redt op til flere, end der er kommet.|Alguém arrumou mais camas do que gente chegou.
Her gemmer den alt det lys, den har slugt.|É aqui que ela esconde toda a luz que engoliu.
Det, der gror i stilhed|O que cresce em silêncio
Klokken er væk, men den nåede at så noget. Gå ned, hvor havet løb hen.|O sino sumiu, mas teve tempo de semear alguma coisa. Desça até onde o mar foi parar.
Søvngængernes lejr|O Acampamento dos Sonâmbulos
De slog telt. Så lagde de sig et andet sted|Armaram barracas. Depois se deitaram em outro lugar
Møllen|O moinho
Vingerne drejer. Der har ikke været korn i den i mange år|As pás giram. Faz muitos anos que não entra grão ali
Markvogterens tårn|A torre do guarda dos campos
Han holdt øje med kornet. Det holdt også øje med ham|Ele vigiava o trigo. O trigo também o vigiava
I går stod de et andet sted|Ontem eles estavam em outro lugar
Den tomme gård|A fazenda vazia
Der er dækket op til fem. Kun den ene stol er slidt|A mesa está posta para cinco. Só uma cadeira está gasta
Høstvognen|A carroça da colheita
Halm, spader og en liste med navne|Palha, pás e uma lista de nomes
Læet ved egen|O abrigo do carvalho
Her er ingen klokker. Du må gerne sukke|Aqui não há sinos. Pode suspirar
Rodens lomme|O Bolso da Raiz
Den glemte kartoffelkælder|O porão de batatas esquecido
Under møllen|Embaixo do moinho
Stille regn|Chuva mansa
Regnen trommer på kornet og dækker dine skridt|A chuva tamborila no trigo e encobre seus passos
Bedet|O Canteiro
Række efter række af små senge.|Fileiras e fileiras de caminhas.
Stien med lygter|A Trilha das Lanternas
Sovesalen|O Dormitório
Drivhuset|A Estufa
Det store bed|O Grande Canteiro
Lygtekælderen|O Porão das Lanternas
Alt lys, der er blevet væk, er her.|Toda a luz que se perdeu está aqui.
Rodtrappen|A Escada de Raízes
Den slugte lygte|A Lanterna Engolida
Vejen er et hul fuldt af hav|O caminho é um buraco cheio de mar
Vandet løber væk, når Lodsen er faldet|A água escoa quando a Prática cai
Høstdronningen|A rainha da colheita
Alle kornkryb på markerne er hendes børn. Hun kender dem ikke fra hinanden.|Todos os rastejadores dos campos são filhos dela. Ela não sabe quem é quem.
Markerne er stadig stille. Men nu er det kun kornet, der sover.|Os campos continuam em silêncio. Mas agora só o trigo dorme.
Marken, som ingen høster|O campo que ninguém colhe
Tavs!|Silêncio!
De vågner!|Estão acordando!
Krukken!|O jarro!
Natsværmeren|A Mariposa Noturna
Gør det ondt? Er det snart forbi?|Dói? Já vai acabar?
Hvor mange senge? Hvor mange senge? Hvor mange senge?|Quantas camas? Quantas camas? Quantas camas?
Hvem er du? Hvem er du? Hvem er du?|Quem é você? Quem é você? Quem é você?
Den henter spørgsmålene ud af munden på dem, der sover. Den har aldrig selv haft et.|Ela tira as perguntas da boca de quem dorme. Nunca teve uma só dela.
Når den slår tre slag og ét, så løb ind i lyset, før det fjerde.|Quando ela bater três vezes e mais uma, corra para a luz antes da quarta.
Den Ældste Kande|A Jarra Mais Antiga
Den bøjer sig og suger. Alt, der lyser, læner sig ind mod den.|Ela se curva e suga. Tudo o que brilha se inclina para ela.
Den slugte sin første lygte, før der var nogen, der tændte dem. Den er stadig sulten.|Ela engoliu a primeira lanterna antes de existir quem as acendesse. Ainda tem fome.
Sluk dens lygter én ad gangen. I mørke tør den ikke lukke låget.|Apague as lanternas dela uma por uma. No escuro, ela não ousa fechar a tampa.
Børnene sover igen. De snorker bare.|As crianças estão dormindo de novo. Só roncam.
Du har støv på skuldrene. Det glimter.|Você está com poeira nos ombros. Ela brilha.
Jeg drømte om ingenting i nat. Det var dejligt.|Não sonhei com nada esta noite. Foi uma delícia.
Alle lygterne i lejren brænder klarere i aften. Er det dig?|Todas as lanternas do acampamento brilham mais hoje. Foi você?
En plante, der spiser lys. Jeg troede ellers, jeg havde set det hele.|Uma planta que come luz. E eu achando que já tinha visto de tudo.
Hvem er du?|Quem é você?
Tre slag og ét|Três batidas e uma
Tæt på, langt fra, tæt på. Løb så ind i lyset, før det fjerde slag|Perto, longe, perto. Depois corra para a luz antes da quarta batida
Alt lys på én gang|Toda a luz de uma vez
Stil dig mellem strålerne, og gå ét skridt til siden|Fique entre os raios e dê um passo para o lado
Hvert sjette slag drysser støv af vingerne ud foran dig, og fjenderne i skyen bliver langsomme.|A cada seis golpes, um espalha poeira das asas à sua frente e deixa os inimigos na nuvem lentos.
Vingeskæret|O Fio da Asa
Det fjerde slag|A Quarta Batida
Følehornet|A Antena
Den, der høster søvnen|Aquela que Ceifa o Sono
Støv på strengen|Poeira na Corda
Lygten, der blev slugt|A Lanterna que Foi Engolida
Ét|Um
To|Dois
Tre|Três
En slugt lygte|Uma lanterna engolida
Slukket|Apagada
Mørkt|Escuro
Lyset beskytter den|A luz a protege
Ja.|Sim.
Et barn, der sover|Uma criança dormindo
Er der noget under min seng?|Tem alguma coisa debaixo da minha cama?
Ikke endnu.|Ainda não.
Broder Aske, der sover|Irmão Aske, dormindo
Kunne jeg have reddet dem?|Eu poderia ter salvado eles?
Én af dem.|Um deles.
Det tredje fugleskræmsel er tomt. Der ligger kun lidt blåt støv i halmen.|O terceiro espantalho está vazio. Só há um pouco de pó azul na palha.
Brok, der sover|Brok, dormindo
Sagde min bror noget?|O meu irmão disse alguma coisa?
Han spurgte, om du levede.|Ele perguntou se você estava vivo.
Sylve|Sylve
Støv på læberne|Poeira nos lábios
Tal med Edda i lejren|Fale com Edda no acampamento
Klokken nåede at så noget, før den forsvandt.|O sino semeou alguma coisa antes de sumir.
Børnene talte i søvne i nat. Alle sammen, på samme tid. De stillede spørgsmål.|As crianças falaram dormindo esta noite. Todas, ao mesmo tempo. Faziam perguntas.
I morges havde de blåt støv på læberne. Det har jeg også. Jeg kan ikke huske, hvad jeg spurgte om. Det er det værste ved det.|De manhã, estavam com poeira azul nos lábios. Eu também. Não lembro o que perguntei. Isso é o pior.
Spørgsmål, der ikke var til dig|Perguntas que não eram para você
Luk øjnene på de tre store fugleskræmsler på De sorte marker|Feche os olhos dos três grandes espantalhos nos campos negros
Stort fugleskræmsel|Grande espantalho
De gemmer på det, lejren spurgte om i søvne.|Eles guardam o que o acampamento perguntou dormindo.
Den kom også til mig i nat. Jeg havde ikke noget at spørge om. Det fik jeg svar på af dig.|Ela também veio até mim esta noite. Eu não tinha nada a perguntar. A resposta, você já tinha me dado.
Jeg skulle have hørt det af dig.|Eu devia ter ouvido isso de você.
Gartneren|A Jardineira
Find den, der passer markerne|Encontre quem cuida dos campos
Nogen har redt op til alle dem, der sover.|Alguém arrumou camas para todos os que dormem.
Væk de tre sovende|Acorde as três pessoas adormecidas
En sovende|Alguém dormindo
De vågner ikke af sig selv.|Eles não acordam sozinhos.
De fryser ikke.|Eles não estão com frio.
Jo, de drømmer. Om det, de spurgte om.|Sonham, sim. Com o que perguntaram.
Jeg har tegnet markerne, sådan som du fortalte om dem. Lygter på række, og en lys plet i midten.|Desenhei os campos do jeito que você contou. Lanternas em fila, e uma mancha clara no meio.
Nede fra jorden ligner det marker. Ser man det oppefra, er det et fyr.|Do chão, parecem campos. Visto de cima, é um farol.
Og stjernen over porten, den jeg ikke har givet et navn. Den er blevet større.|E a estrela sobre o portão, aquela a que não dei nome. Ela ficou maior.
Tænd ilden i Drivhuset, og hold den i gang, til Natsværmeren kommer|Acenda o fogo na Estufa e mantenha-o aceso até a Mariposa Noturna chegar
Ildstedet i Drivhuset|A lareira da Estufa
Et møl kan ikke lade en ild være i fred.|Uma mariposa não consegue deixar um fogo em paz.
Jeg har talt på klokken hele natten. Tre slag, og så ét. Det er ikke en melodi. Det er en samtale.|Contei o sino a noite inteira. Três batidas, depois uma. Não é uma melodia. É uma conversa.
“Er der nogen?” Tre ord. Det var det første, Lytteren sagde.|“Tem alguém aí?” Três palavras. Foi a primeira coisa que Aquele que Escuta disse.
Og så ét ord til. “Ja.” Den svarer ikke os. Den svarer på et gammelt spørgsmål. Svaret har bare haft lang vej.|E depois mais uma palavra. “Sim.” Não é a nós que responde. Responde a uma pergunta antiga. A resposta só fez um longo caminho.
Fæld Natsværmeren i Det store bed|Derrote a Mariposa Noturna no Grande Canteiro
Den henter spørgsmålene hos dem, der sover.|Ela busca as perguntas de quem está dormindo.
Nogen hos jer spurgte, om der var nogen. Det har ingen andre spurgt mig om.|Alguém entre vocês perguntou se havia alguém. Ninguém mais me perguntou isso.
Jeg gik med det samme. Der er langt.|Parti na mesma hora. É longe.
Det sidste fugleskræmsel|O último espantalho
Ét fugleskræmsel har stadig øjnene åbne. Det venter på ét spørgsmål, og det vil svare sandt.|Um espantalho ainda está de olhos abertos. Ele espera uma única pergunta, e vai responder a verdade.
Man kan også lukke dem.|Também dá para fechá-los.
Spørg, hvor langt der er igen|Pergunte quanto falta
Der går lang tid. Så siger det: “Ikke så langt, som der var.”|Passa muito tempo. Então ele diz: “Não tão longe quanto antes.”
Øjnene går ud, men svaret bliver i dig: +15 % chance for sjældne fund, og dine evner er 6 % hurtigere klar, for altid.|Os olhos se apagam, mas a resposta fica em você: +15% de chance de achados raros, e suas habilidades recarregam 6% mais rápido, para sempre.
Luk dets øjne|Feche os olhos dele
Du lukker øjnene på det, ét ad gangen. Det når at sige det halve af et ord. Så er der mørkt over marken, og for første gang er det bare almindeligt mørke.|Você fecha os olhos dele, um de cada vez. Ele chega a dizer meia palavra. Então fica escuro sobre o campo, e pela primeira vez é só uma escuridão comum.
Almindeligt mørke: +8 % skade og +2 liv i sekundet for altid.|Escuridão comum: +8% de dano e +2 de vida por segundo para sempre.
Klokken var et frø. Den drak havet for at vande noget, der gror under bunden.|O sino era uma semente. Bebeu o mar para regar algo que cresce debaixo do fundo.
Den hører, hvad vi spørger om, når vi sover. Den svarer altid sandt.|Ela ouve o que perguntamos quando dormimos. Sempre responde a verdade.
Markerne bliver passet af en, der spurgte, hvor mange senge hun skulle rede.|Quem cuida dos campos é uma mulher que perguntou quantas camas devia arrumar.
Set oppefra er markerne ikke marker. De er et fyr.|Vistos de cima, os campos não são campos. São um farol.
“Er der nogen?” spurgte Lytteren engang. Det her er svaret. Det har haft lang vej.|“Tem alguém aí?”, perguntou um dia Aquele que Escuta. Esta é a resposta. Ela fez um longo caminho.
Det er på vej. Der er langt endnu, men ikke så langt, som der var.|Está a caminho. Ainda está longe, mas não tão longe quanto antes.
Lys på glas|Luz no vidro
Der gror svampe dernede, der lyser, også når de er plukket. Skaf mig fire. Så slipper jeg for at købe olie til min lygte, og du slipper for at høre på mig.|Lá embaixo crescem cogumelos que brilham, mesmo depois de colhidos. Arranje quatro para mim. Assim não preciso comprar óleo para a minha lanterna, e você não precisa me ouvir.
En lyssvamp|Um cogumelo luminoso
Pluk lyssvampe|Colha cogumelos luminosos
De lyser stadig. Den ene lyser ad mig, tror jeg.|Eles ainda brilham. Um deles brilha para mim, eu acho.
Den tungeste krukke|O jarro mais pesado
En af vandbærerne er dobbelt så stor som de andre. Den har båret i så lang tid, at krukken er groet fast. Nogen skal tage den af ryggen på den.|Um dos carregadores de água tem o dobro do tamanho dos outros. Ele carrega há tanto tempo que o jarro grudou nele. Alguém precisa tirar aquilo das costas dele.
Den, der aldrig satte fra sig|Aquele que Nunca Soltou
Ler. Bare brændt ler. Jeg troede, at det var noget særligt. Det var det måske også.|Barro. Só barro queimado. Achei que fosse algo especial. Talvez também fosse.
Ikke en lyd|Nem um som
En jæger, der larmer, er bare en, der går tur. Fæld fem klokkeskræmsler, før de når det fjerde slag. Så ved jeg, at du kan gå stille.|Quem caça fazendo barulho só está passeando. Derrube cinco espantalhos do sino antes da quarta badalada. Aí vou saber que você consegue andar em silêncio.
Fæld klokkeskræmsler, før de slår det fjerde slag|Derrube espantalhos do sino antes da quarta badalada
Fem. Jeg hørte ingenting. Det er det pæneste, jeg kan sige om nogen.|Cinco. Não ouvi nada. É a coisa mais gentil que posso dizer de alguém.
Silje|Silje
Hvisk. Nej, det gør ikke noget, hun hører det alligevel ikke.|Sussurre. Não, tudo bem, ela não ouve mesmo.
Jeg samler urter. Dernede hvor de andre sover, tør jeg ikke plukke.|Eu colho ervas. Lá embaixo, onde os outros dormem, não tenho coragem de colher.
Hun skælder ud over, at jeg har ladet hende sove. Hele dagen. Det er det bedste, jeg har hørt.|Ela briga comigo porque deixei ela dormir. O dia inteiro. É a melhor coisa que já ouvi.
Hun spørger stadig om alt. Nu spørger hun bare mig.|Ela ainda pergunta sobre tudo. Agora só pergunta para mim.
Det rigtige svar|A resposta certa
Min søster ligger i et af bedene, og hun vil ikke vågne. Jeg har rusket i hende og råbt og sunget. Hun mumler det samme igen og igen.|Minha irmã está deitada em um dos canteiros e não quer acordar. Já sacudi, gritei e cantei. Ela resmunga a mesma coisa sem parar.
Jeg kan ikke høre, hvad det er. Jeg er for tæt på til at høre det.|Não consigo ouvir o que é. Estou perto demais para ouvir.
Find ud af, hvad hun spurgte om. Og giv hende så et bedre svar end det, hun fik.|Descubra o que ela perguntou. E depois dê a ela uma resposta melhor do que a que ela recebeu.
Hun ligger i nærheden af møllen. Læg øret helt ned til munden.|Ela está deitada perto do moinho. Encoste o ouvido bem perto da boca dela.
Så bliver jeg siddende. Hun skal ikke ligge her alene.|Então vou ficar sentada aqui. Ela não pode ficar sozinha.
Hører du hende? Hun mumler stadig.|Está ouvindo? Ela ainda resmunga.
Læg øret til Siljes søster|Encoste o ouvido na irmã de Silje
Siljes søster|A irmã de Silje
Hun mumler uden at åbne øjnene: “Kommer jeg til at savne hende hele livet?” Og så, med en anden stemme: “Ja.”|Ela resmunga sem abrir os olhos: “Vou sentir falta dela a vida inteira?” E então, com outra voz: “Sim.”
Fortæl Silje, hvad hendes søster fik at vide|Conte a Silje o que a irmã dela ouviu
Vores mor døde i vinter. Så det var dét, hun spurgte om.|A nossa mãe morreu no inverno. Então foi isso que ela perguntou.
Det er jo sandt. Hvad skal jeg sige, der er bedre end sandt?|É verdade, afinal. O que posso dizer que seja melhor que a verdade?
Ja, men ikke alene|Sim, mas não a sós
“Ja. Og det gør jeg også. Så er vi to om det.” Det hviskede jeg. Hun åbnede øjnene og spurgte, om der var mere suppe. Tag det her. Jeg fandt det i hendes seng, og ingen af os vil have det.|“Sim. E eu também. Então somos duas.” Foi o que sussurrei. Ela abriu os olhos e perguntou se tinha mais sopa. Leve isto. Achei na cama dela, e nenhuma de nós quer ficar com isso.
Nej, det går over|Não, isso passa
Jeg sagde, at det går over. Hun åbnede øjnene med det samme og sagde, at jeg lyver. Så skændtes vi, til hun græd, og så grinede hun. Det virkede. Tag det her, og gør aldrig sådan igen.|Eu disse que passa. Ela abriu os olhos na mesma hora e disse que eu estava mentindo. A gente brigou até ela chorar, e depois ela riu. Funcionou. Leve isto, e nunca mais faça uma coisa dessas.
Lauge|Lauge
Sssh! Nej, tal bare. Du er alligevel en halv tone for lav.|Psiu! Não, pode falar. De qualquer jeito, você está meio tom abaixo.
Jeg har stemt klokker i fyrre år. En ren tone er en ærlig tone. Det troede jeg.|Afino sinos há quarenta anos. Um tom puro é um tom honesto. Era o que eu achava.
Jeg har smidt gaffelen i dammen. Den sagde plask. Det var rent.|Joguei o diapasão no lago. Ele fez tchibum. Foi puro.
Så de lyver ikke. Det gør det kun værre, det, de siger.|Então eles não mentem. Isso só piora o que eles dizem.
Den falske tone|A nota falsa
Jeg stemmer klokker. Fugleskræmslerne herude har klokker på, og de påstår, at de aldrig lyver.|Eu afino sinos. Os espantalhos daqui usam sinos, e eles dizem que nunca mentem.
En løgner kan høres. Der er altid én tone, der er falsk. Jeg har ledt i elleve år, og de er rene, hver eneste. Det kan ikke passe!|Dá para ouvir um mentiroso. Sempre tem uma nota falsa. Procuro há onze anos, e eles são puros, todos eles. Não pode ser!
Slå på tre af dem for mig. Dine ører er friske.|Bata em três deles para mim. Os seus ouvidos estão descansados.
Her er min stemmegaffel. Hold den op til øret, og slå så på klokken.|Aqui está meu diapasão. Encoste no ouvido e depois bata no sino.
Elleve år. Så kan det vel vente til i morgen.|Onze anos. Acho que pode esperar até amanhã.
Slå blidt. Og hold gaffelen tæt på.|Bata de leve. E segure o diapasão bem perto.
Slå på de syngende klokker|Bata nos sinos que cantam
Syngende klokker|Sinos que cantam
Klokken synger klart. Gaffelen ved dit øre synger næsten det samme.|O sino canta claro. O diapasão no seu ouvido canta quase o mesmo.
Igen er der lidt imellem de to. Altid lige meget, og altid til samme side.|De novo há uma pequena diferença entre os dois. Sempre igual, e sempre para o mesmo lado.
Tre klokker har samme rene tone. Kun gaffelen er for sig selv.|Três sinos têm a mesma nota pura. Só o diapasão está sozinho.
Fortæl Lauge, hvad du hørte|Conte a Lauge o que você ouviu
Nå? Sig det. Var der én? Bare én, der var falsk?|E então? Diga. Tinha uma? Só uma que fosse falsa?
Det er din stemmegaffel|É o seu diapasão
Giv mig den. Nej. Nej! Den har jeg stemt hver klokke i tre sogne efter. Elleve år. Så var det mig. Hør, hvor pænt de synger, når man lader være med at rette på dem. Tag min amulet. Den larmer heldigvis ikke.|Me dê isso aqui. Não. Não! Foi por ele que afinei todos os sinos de três paróquias. Onze anos. Então era eu. Ouça como eles cantam bonito quando a gente para de corrigir. Leve o meu amuleto. Ele não faz barulho, ainda bem.
De er alle sammen rene|Todos eles são puros
Alle sammen. Så er der ikke en løgn på hele marken. Jeg slog selv gaffelen mod knæet bagefter, bare for at høre noget, der var forkert. Og ved du hvad? Det var den. Det var min egen! Tag min amulet. Jeg må sidde lidt.|Todos. Então não há uma mentira no campo inteiro. Depois eu mesmo bati o diapasão no joelho, só para ouvir algo que estivesse errado. E sabe de uma coisa? Era ele. Era o meu! Leve meu amuleto. Preciso me sentar um pouco.
Tal med hende|Fale com ela
Den ene lille står stadig tom.|A pequena continua vazia.
Læg dig ikke. Du ser træt ud, men læg dig ikke.|Não se deite. O seu cansaço aparece, mas não se deite.
Træd ikke på dem. De er lige faldet i søvn.|Não pise neles. Eles acabaram de adormecer.
Min mand sejlede ud med vores tre børn. Jeg spurgte, hvor mange senge jeg skulle rede. Den sagde fire. Den ene lille. Så jeg redte op.|Meu marido saiu para o mar com os nossos três filhos. Perguntei quantas camas devia arrumar. A resposta foi quatro. Uma delas pequena. Então eu arrumei.
Så skulle den bruge flere. Nu har jeg redt så mange, at jeg ikke kan tælle dem.|Depois foram precisas mais. Agora arrumei tantas que não consigo contar.
Sover jeres børn tungt for tiden?|As crianças de vocês andam dormindo pesado?
Ja. Jeg vækker dem|Sim. Vou acordá-las
Jeg kommer tilbage|Eu volto
Det er dit hjerte. Det kan man godt høre.|É o seu coração. Dá para ouvir, sabia?
Der er plads. Der er altid plads.|Tem lugar. Sempre tem lugar.
Den er ikke ond. Den er sulten.|Ela não é má. Está com fome.
Nej. Ikke endnu.|Não. Ainda não.
Du rejser dig igen.|Você vai se levantar de novo.
Det gjorde ondt. Ja.|Isso doeu. Sim.
De sovende er vågnet og gået hjem. Kun de fire første senge var aldrig blevet brugt.|Os adormecidos acordaram e foram para casa. Só as quatro primeiras camas nunca tinham sido usadas.
Svaret havde sagt, hvor mange Sylve skulle rede. Det havde aldrig sagt, at nogen kom.|A Resposta tinha dito a Sylve quantas arrumar. Nunca tinha dito que alguém viria.
Nu sidder hun ved bålet, og Gerda rækker hende en skål suppe uden at spørge om noget.|Agora ela está sentada junto ao fogo, e Gerda lhe entrega uma tigela de sopa sem perguntar nada.
Hør.|Ouça.
Tre slag. Og så ét.|Três batidas. E depois uma.
Den kommer ikke fra havet denne gang.|Desta vez não vem do mar.
Runa går fra kikkerten uden at tørre linsen af. Hun siger ikke noget. Hun peger på jorden.|Runa se afasta do telescópio sem limpar a lente. Ela não diz nada. Aponta para o chão.
Alle ved bålet har to skygger. Kun den ene kommer fra ilden.|Todos junto ao fogo têm duas sombras. Só uma delas vem do fogo.
Der er langt endnu. Men der er ikke så langt, som der var.|Ainda está longe. Mas não tão longe quanto antes.
Langt mod nord står tårnet. Øjet er lukket. Noget løber ned fra det, og sneen smelter, hvor det falder.|Bem ao norte está a torre. O olho está fechado. Algo escorre dela, e a neve derrete onde cai.
Langt mod nord løfter nogen hovedet i mørket. Og for første gang siger det noget med sine egne ord: “Er det til mig?”|Bem ao norte, alguém levanta a cabeça no escuro. E pela primeira vez diz algo com as próprias palavras: “Isso é para mim?”
Kom fra De sorte marker|Veio dos campos negros
Jeg har sået noget bag muren. Gulerødder. Helt almindelige gulerødder.|Semeei alguma coisa atrás do muro. Cenouras. Cenouras bem comuns.
De siger ingenting. Jeg har lyttet hele morgenen.|Elas não dizem nada. Fiquei ouvindo a manhã inteira.
Jeg har redt fire senge i mit telt. Det er bare en vane.|Arrumei quatro camas na minha barraca. É só um hábito.
Akt 5 fra begyndelsen|Ato 5 desde o começo
Edda har støv på læberne|Edda está com poeira nos lábios
Luk øjnene på de tre store fugleskræmsler|Feche os olhos dos três grandes espantalhos
Hold ilden i gang|Mantenha o fogo aceso
Bossen i Det store bed|O chefe do Grande Canteiro
Slutningen|O final
Det sidste fugleskræmsel, og det, der kommer|O último espantalho, e o que vem depois
Vragmand|Homem do Naufrágio
Lanternefisk|Peixe-lanterna
Ankerkravler|Rastejante da Âncora
Vragkysten|A Costa dos Naufrágios
Havet er gået. Skibene er blevet.|O mar foi embora. Os navios ficaram.
Kaptajnens sidste kahyt|A Última Cabine do Capitão
Vragrøvernes lejr|O Acampamento dos Saqueadores
De venter på det næste skib. Det gør de aldrig længe|Eles esperam o próximo navio. Nunca esperam muito
Galionshaven|O Jardim das Figuras de Proa
De blev savet af og stillet op. De ser stadig samme vej|Foram serradas e postas de pé aqui. Ainda olham para o mesmo lado
Det tørre fyr|O Farol Seco
Det lyser over et hav, der ikke er der|Ilumina um mar que não está lá
Ankerkæden|A Corrente da Âncora
Bundet på bunden. Vandet kommer igen|Acorrentados no fundo. A água vai voltar
Den åbne lastluge|A Escotilha Aberta
Skibet er væk. Lugen er her endnu|O navio sumiu. A escotilha ainda está aqui
Fiskerens kutter|O Barco do Pescador
Nettet er fuldt. Af sand|A rede está cheia. De areia
Den sidste pyt|A Última Poça
Her samler havet sig, når det er træt|É aqui que o mar se junta quando está cansado
Hvalens bug|O Ventre da Baleia
Den strandede ikke. Den tørstede.|Ela não encalhou. Morreu de sede.
Mellem ribbenene|Entre as Costelas
Skibet i maven|O Navio no Estômago
Flåden|A Frota
Ni skibe, der er kædet sammen til ét.|Nove navios acorrentados em um só.
Kølgangen|A Passagem da Quilha
Kahytterne|As Cabines
Det nederste dæk|O Convés Mais Baixo
Klokkens ror|O Leme do Sino
Man går på havets bund. Alle skibene vender samme vej.|Aqui se anda no fundo do mar. Todos os navios apontam para o mesmo lado.
Ni skibe, der er kædet sammen til ét. Kæden går ned.|Nove navios acorrentados em um só. A corrente desce.
Den kom op for at trække vejret, og så var der ikke mere hav.|Ela subiu para respirar, e então não havia mais mar.
Den lange ebbe|A longa vazante
Der kom tre slag ude fra havet i nat. Og så ét.|Três badaladas vieram do mar esta noite. E depois uma.
Tidevandet|A maré
Vandet kommer|A água está vindo
Hold dig væk fra de røde render. Skibene løfter sig, mens det er her|Fique longe dos canais vermelhos. Os navios se erguem enquanto ela está aqui
Sidder fast|Está agarrado
Skallen flyder væk!|A casca saiu boiando!
Vandet er gået|A água se foi
Det glimter på bunden. Skynd dig, før det synker ned|Algo brilha no fundo. Corra, antes que afunde
I søvne!|Dormindo!
Kornet viser vej|O trigo mostra o caminho
Stå helt stille, så glimter kernerne på jorden mod noget, du ikke har fundet|Não se mexa, e os grãos no chão brilham na direção de algo que falta encontrar
Skallen er af!|A casca caiu!
Lodsen|A Prática
Du er kommet uden skib. Det er der ikke mange, der gør.|Você veio sem navio. Poucos fazem isso.
Hold kursen! Hold kursen, og hold op med at spørge!|Mantenha o rumo! Mantenha o rumo e pare de perguntar!
Jeg har fået dem alle sammen i havn. Alle sammen!|Eu levei todos ao porto. Todos!
Hun spurgte om vej hundrede gange, og hundrede gange fik hun et svar, der passede.|Ela perguntou o caminho cem vezes, e cem vezes recebeu uma resposta certa.
Når havet står over gulvet, så følg lyset. Det går langsommere end dig.|Quando o mar cobrir o chão, siga a luz. Ela anda mais devagar que você.
Skibsormen|O Verme do Casco
Træet knager. Det er ikke skibet, der bevæger sig.|A madeira range. Não é o navio que está se mexendo.
Den har spist et helt skib indefra. Sømmene spyttede den ud.|Ele comeu um navio inteiro por dentro. Os pregos, cuspiu.
Når den er gået gennem gulvet, så gå væk fra de røde ringe. Den kommer op i den sidste.|Quando ele atravessar o chão, saia dos círculos vermelhos. Ele sobe no último.
Lodsens kurs|O Rumo da Prática
Gå med lyset. Prikkerne viser, hvor det er på vej hen|Ande com a luz. Os pontos mostram para onde ela vai
Gennem kølen|Através da Quilha
Gå væk fra hver rød ring. Den kommer op i den sidste|Saia de cada círculo vermelho. Ele sobe no último
Bliv ved med at gå. Ankrene falder, hvor du lige stod|Continue andando. As âncoras caem onde você acabou de estar
Skibene kommer ét ad gangen. Gå hen, hvor det første lige er sejlet|Os navios vêm um de cada vez. Vá para onde o primeiro acabou de passar
Bådsmand Torleif|O contramestre Torleif
Klokken, der svarede|O sino que respondeu
Der er ingen knebel i vores klokke. I aftes ringede det alligevel.|Nosso sino não tem badalo. Ontem à noite tocou mesmo assim.
Vi ringede i aftes, som vi plejer. Da rebet hang stille, blev det ved med at ringe.|Ontem à noite tocamos, como sempre. Quando a corda parou, continuou tocando.
Hør. Tre slag, og så ét. Det kommer ude fra havet, og der hænger ingen klokke derude. Ysras klokke ligger på bunden, og den klinger dybere.|Ouça. Três badaladas, e depois uma. Vem do mar, e não há sino nenhum lá fora. O de Ysra está no fundo, e o som dele é mais grave.
Maren var nede ved vandet i morges. Der var ikke noget vand.|Maren foi até a beira da água hoje de manhã. Não havia água.
Det plejer at spørge dig hver morgen. Spurgte det i dag?|Ele costuma perguntar a você toda manhã. Perguntou hoje?
Du gav det kronen tilbage, og det holdt sin del af aftalen. Indtil i nat.|Você devolveu a coroa a ele, e ele cumpriu a parte dele do acordo. Até esta noite.
Noget ude på havet svarer klokken.|Algo lá no mar está respondendo ao sino.
Hundrede stævne|Cem proas
Læs de tre skibsbøger på Vragkysten|Leia os três diários de bordo na Costa dos Naufrágios
En skibsbog|Um diário de bordo
Tæt tåge. Kaptajnen råbte og spurgte om vej. Noget svarede: Ligeud. Det passede. Der var vand nok hele vejen.|Neblina densa. O capitão gritou e perguntou o caminho. Algo respondeu: Em frente. Era verdade. Havia água suficiente até o fim.
Styrmanden spurgte, om vi nogensinde ser land igen. Den sagde ja. Vi ser det hver dag. Vi kan bare ikke komme fra borde.|O imediato perguntou se um dia veríamos terra de novo. Ela disse que sim. Vemos todo dia. Só não conseguimos desembarcar.
Ingen storm. Ingen skær. Hvorfor vender alle skibene samme vej?|Sem tempestade. Sem recifes. Por que todos os navios apontam para o mesmo lado?
Fire. Den ene er lille.|Quatro. Um deles é pequeno.
De er ikke forlist. De er sejlet hertil. Hundrede skibe, og hvert eneste peger på klokken.|Eles não naufragaram. Navegaram até aqui. Cem navios, e cada um deles aponta para o sino.
Spørg den ikke om noget. Heller ikke for sjov.|Não pergunte nada a ele. Nem de brincadeira.
Skibene ved, hvem der kaldte på dem.|Os navios sabem quem os chamou.
Fæld Bådsmand Torleif ved landgangen til Flåden|Derrote o contramestre Torleif na passarela da Frota
Er min vagt forbi?|Minha vigia acabou?
Tak. Jeg har spurgt i tres år.|Obrigado. Faz sessenta anos que pergunto.
Han vogter landgangen til Flåden.|Ele vigia a passarela da Frota.
De falske fyr|Os falsos faróis
Sluk de tre fyr i Flåden|Apague os três faróis da Frota
Et falsk fyr|Um falso farol
Lad dem brænde! Der er flere på vej ind.|Deixe-os queimar! Há mais a caminho.
Jeg har fået hvert eneste skib sikkert i havn. Spørg dem selv.|Levei cada navio em segurança ao porto. Pergunte a eles.
Det her er ikke støbt. Se. Der er årer i det.|Isto não foi fundido. Olhe. Tem veias.
Ingen har hængt den klokke op. Den er groet.|Ninguém pendurou aquele sino. Ele cresceu.
Fyrene viser flere skibe vej hertil.|Os faróis guiam mais navios até aqui.
Mellem to slag|Entre duas badaladas
Hold ankerspillet, og hold stand, mens havet vælter ind|Segure o molinete e resista enquanto o mar invade
Ankerspillet|O molinete
Jeg så det herfra. Havet kom ind som en mur, og så løb det ned.|Eu vi daqui. O mar entrou como um muro, e depois escorreu para baixo.
Lige under klokken er der et hul, og alt vandet forsvinder i det. Et helt hav. Hvad i alverden er så tørstigt?|Bem embaixo do sino há um buraco, e toda a água some nele. Um mar inteiro. O que pode ter tanta sede?
Kun ankeret holder Flåden, når vandet kommer.|Só a âncora segura a Frota quando a água vem.
Fæld Lodsen ved klokken|Derrote a Prática junto ao sino
Jeg spurgte kun om én ting. Hvordan får jeg dem alle sammen sikkert i havn?|Só perguntei uma coisa. Como levo todos em segurança ao porto?
Den løj ikke. Her ligger de. Ikke ét af dem er sunket. Var det min skyld?|Ele não mentiu. Aqui estão. Nenhum deles afundou. Foi culpa minha?
Nej.|Não.
Klokken falder, og havet kommer hjem. Nu går det ud og ind igen, som et hav skal. Men nede i hullet, hvor vandet løb hen, er der lys.|O sino cai, e o mar volta para casa. Agora ele vai e vem de novo, como um mar deve fazer. Mas lá embaixo, no buraco para onde a água foi, há luz.
Så kunne jeg jo have ladet være.|Então eu podia não ter feito.
Hun leder skibene derhen, hvor klokken kalder.|Ela leva os navios aonde o sino chama.
Lodsens bog|O livro da Prática
Hun skrev det hele ned. Hvert spørgsmål og hvert svar, hundrede skibe.|Ela anotou tudo. Cada pergunta e cada resposta, cem navios.
Der sidder folk i hele landet og venter på at vide det. Nogle af svarene er slemme.|Por toda a terra há gente esperando para saber. Algumas respostas são terríveis.
Læs bogen højt ved bålet|Ler o livro em voz alta junto ao fogo
Det tager tre aftener. Nogle går, før du er færdig. Den fjerde aften er der færre lys i vinduerne, for der er ingen, de skal vise hjem mere. Senere hilser fremmede på dig ude i landene og siger tak.|Leva três noites. Alguns vão embora antes do fim. Na quarta noite há menos luzes nas janelas, pois não há mais ninguém para guiar até em casa. Mais tarde, pelas estradas, desconhecidos cumprimentam você e agradecem.
Tak fra hundrede huse: +10 % liv og +15 % guld for altid.|Obrigado de cem lares: +10% de vida e +15% de ouro para sempre.
Lad havet få bogen|Deixar o livro para o mar
Den synker langsomt. Hjemme siger du, at der ikke stod noget. Edda kan høre, når folk lyver. Hun nikker alligevel. Lysene i vinduerne bliver ved med at brænde.|Ele afunda devagar. Em casa, você diz que não havia nada escrito. Edda percebe quando alguém mente. Ela acena mesmo assim. As luzes nas janelas continuam acesas.
Det, du bærer alene: +10 % skade og +3 % kritisk chance for altid.|O que você carrega em silêncio: +10% de dano e +3% de chance de crítico, para sempre.
En klokke ude på havet svarer lejrens. Den slår tre slag og så ét.|Um sino no mar responde ao do acampamento. Ele dá três badaladas, e depois uma.
Den, der svarer, taler sandt. Skibene fik præcis det, de spurgte om.|Quem responde diz a verdade. Os navios receberam exatamente o que pediram.
Skibsbøgerne|Os diários de bordo
Klokken på havet er ikke støbt. Der er årer i den. Den er groet.|O sino do mar não foi fundido. Ele tem veias. Ele cresceu.
Havet løb ned i et hul under klokken. Nede i hullet er der lys.|O mar escorreu por um buraco embaixo do sino. No fundo do buraco há luz.
Kokken fra Haabet|O cozinheiro do Esperança
Der går en kok rundt derude med halvdelen af en kabys på ryggen. Han hed Vilhelm, og han lavede den bedste suppe på kysten.|Há um cozinheiro andando por lá com metade de uma cozinha de navio nas costas. Ele se chamava Vilhelm e fazia a melhor sopa da costa.
Han ville ikke have brudt sig om at se sig selv sådan. Gør det hurtigt.|Ele não teria gostado de se ver assim. Seja rápido.
Kok Vilhelm|O cozinheiro Vilhelm
Han havde en grydeske i støvlen. Den hænger over min dør nu.|Ele tinha uma concha na bota. Agora ela está pendurada em cima da minha porta.
Grå guld|Ouro cinza
Der ligger en hval på Vragkysten, og inde i den ligger der noget, der dufter så godt, at konger har solgt slotte for det.|Há uma baleia na Costa dos Naufrágios, e dentro dela há algo que cheira tão bem que reis já venderam castelos por isso.
Det ser forfærdeligt ud. Tag alt det, du kan finde. Hold vejret imens.|A aparência é horrível. Pegue tudo o que encontrar. E prenda a respiração.
En klump ambra|Um pedaço de âmbar cinza
Find ambra i Hvalens bug|Encontre âmbar cinza no Ventre da Baleia
Puha. Ja. Det er den ægte vare. Du skal bade, før du går hen til de andre.|Eca. Sim. É legítimo. Tome um banho antes de chegar perto dos outros.
Vandet er kommet tilbage! Min bror står i det til livet og griner.|A água voltou! Meu irmão está dentro dela até a cintura, dando risada.
Hundrede skibe. Og hun kendte dem alle ved navn.|Cem navios. E ela conhecia todos pelo nome.
Spiste den et helt skib? Hvad gjorde den af sømmene?|Ele comeu um navio inteiro? E o que fez com os pregos?
Eskild|Eskild
Du har tørre støvler på! Kommer du oppe fra land?|Suas botas estão secas! Você vem lá de cima, da terra?
Kaptajnen sagde, at jeg skulle blive ved skibet. Så det gør jeg.|O capitão mandou eu ficar com o navio. Então eu fico.
Sand. Rigtigt sand, der er varmt. Det havde jeg glemt.|Areia. Areia de verdade, quentinha. Eu tinha esquecido.
Jeg er stadig tolv. Men i morges havde jeg fået en bumse!|Ainda tenho doze anos. Mas hoje de manhã apareceu uma espinha!
Er der andre børn der, hvor du bor? Hvad leger de?|Tem outras crianças onde você mora? Do que elas brincam?
Tolv år|Doze anos
Jeg spurgte engang, hvor længe man er tolv. Det var bare for sjov. Der var en, der svarede: "Så længe du bliver her."|Uma vez perguntei por quanto tempo a gente tem doze anos. Era só brincadeira. Alguém respondeu: "Enquanto você ficar aqui."
Det er tres år siden. De andre blev gamle, og jeg vaskede dækket.|Isso faz sessenta anos. Os outros envelheceram, e eu esfregava o convés.
Jeg tror godt, jeg må gå nu. Men jeg har ikke gået på land i så lang tid. Går du med?|Acho que já posso ir. Mas faz tanto tempo que não piso em terra. Você vem comigo?
Jeg skal bare have min pibe! Den ligger i kisten. Så går vi.|Só preciso do meu apito! Está no baú. Aí a gente vai.
Det gør ikke noget. Jeg er her jo i morgen også.|Não faz mal. Amanhã também vou estar aqui.
Er du klar? Jeg har aldrig været mere klar.|Vamos? Nunca estive tão pronto.
Mine fødder er tunge! Mærk selv. Er det sådan, det er at blive ældre? Tag min kniv. Kaptajnen sagde, at jeg fik den, når jeg blev stor.|Meus pés estão pesados! Sinta só. É assim que é ficar mais velho? Pegue minha faca. O capitão disse que seria minha quando eu crescesse.
En skibskiste|Um baú de marinheiro
Hent Eskilds pibe i skibskisten|Pegue o apito de Eskild no baú de marinheiro
En fløjte af ben, og et stykke papir med tolv streger på. Under dem står der: igen, igen, igen.|Um apito de osso e um pedaço de papel com doze riscos. Embaixo está escrito: de novo, de novo, de novo.
Følg Eskild op på land|Acompanhe Eskild até terra firme
Der kommer nogen! Jeg løber ikke. Jeg står bare meget stille!|Vem vindo alguém! Eu não estou fugindo. Só estou muito parado!
Det dér er Haabet. Og det dér er Marie. Jeg kan dem alle sammen.|Aquele é o Esperança. E aquele é o Marie. Sei todos de cor.
Man må ikke spørge om noget heroppe, vel? Er det dét? Hov.|Aqui em cima não pode perguntar nada, né? É isso? Opa.
Det lugter af græs! Kan du lugte det?|Tem cheiro de grama! Está sentindo?
Dorthea|Dorthea
Undskyld. Du har vel ikke set et brev? Et lille et. Med blåt lak.|Com licença. Você não viu uma carta, viu? Uma pequena. Com lacre azul.
Han skrev et brev fra hvert skib, han sejlede med. Elleve skibe. Jeg har ti breve.|Ele escreveu uma carta de cada navio em que navegou. Onze navios. Tenho dez cartas.
Nu har jeg elleve. De ligger i rækkefølge.|Agora tenho onze. Estão em ordem.
Jeg bliver her lidt endnu. Det er rart at sidde ved siden af hans skib.|Vou ficar mais um pouco. É bom sentar ao lado do navio dele.
Man kan godt være vred på en, man savner. Det går fint sammen.|Dá para ter raiva de alguém de quem se sente falta. As duas coisas combinam bem.
Det ellevte brev|A décima primeira carta
Min mand sejlede i enogtyve år. Han skrev et brev til mig fra hvert skib, og han havde elleve skibe.|Meu marido navegou por vinte e um anos. Ele me escreveu uma carta de cada navio, e teve onze navios.
Jeg har ti breve. Det sidste skib ligger derovre, og jeg kan ikke få mig selv til at gå ind i hans kahyt.|Tenho dez cartas. O último navio está ali, e não consigo entrar na cabine dele.
Vil du hente det? Og læse det for mig? Mine øjne er ikke til den slags mere.|Você pode buscá-la? E ler para mim? Meus olhos já não servem para isso.
Skibet hedder Dorthea. Det var hans idé. Jeg syntes, det var for meget.|O navio se chama Dorthea. Foi ideia dele. Eu achei um exagero.
Nej. Det er også mange år at vente på et brev. Et par dage mere gør ikke noget.|Não. São muitos anos esperando uma carta. Uns dias a mais não fazem diferença.
Var der et brev? Du må gerne sige det, hvis der ikke var.|Havia uma carta? Pode me dizer se não havia.
Et brev med blåt lak|Uma carta com lacre azul
Find brevet i kahytten på Dorthea|Encontre a carta na cabine do Dorthea
"Kære Dorthea. I nat spurgte jeg, om du sidder hjemme og venter på mig. Den sagde nej. Så ved jeg det. Pas godt på dig selv."|"Querida Dorthea. Esta noite perguntei se você está em casa me esperando. A resposta foi não. Agora eu sei. Cuide-se bem."
Læs brevet for Dorthea|Leia a carta para Dorthea
Du har det. Jeg kan se det på dig. Læs det for mig. Hele brevet, også hvis det er slemt.|Você está com ela. Dá para ver. Leia para mim. A carta inteira, mesmo que seja ruim.
Læs hele brevet|Ler a carta inteira
Nej, siger den? Nej. Jeg sad ikke hjemme. Jeg var ude at lede efter ham! Hver eneste dag, i alle havne. Åh, din dumme mand. Det skulle du have spurgt om.|A resposta foi não? Não. Eu não estava em casa. Eu estava procurando por ele! Todos os dias, em todos os portos. Ah, seu bobo. Era isso que você devia ter perguntado.
Læs kun det første og det sidste|Ler só o começo e o fim
"Kære Dorthea. Pas godt på dig selv." Er det alt? Det ligner ham. Han var aldrig god til lange breve. Men du holdt en pause, dér i midten. Det gør ikke noget. Du mente det godt.|"Querida Dorthea. Cuide-se bem." É só isso? É a cara dele. Nunca foi bom com cartas longas. Mas você fez uma pausa, ali no meio. Não tem problema. Foi com boa intenção.
Børge|Børge
Rør ikke ved damerne! De er talt.|Não encoste nas damas! Elas estão contadas.
Galionsfigurer. Fireogtredive af dem. Folk giver gode penge for et ansigt.|Figuras de proa. Trinta e quatro. As pessoas pagam bem por um rosto.
Hun står, hvor hun skal. Jeg har bundet hende. For en sikkerheds skyld.|Ela está no lugar dela. Eu a amarrei. Só por garantia.
De vender sig stadig om natten. Alle sammen samme vej. Jeg er holdt op med at rette på dem.|Elas ainda se viram à noite. Todas para o mesmo lado. Desisti de endireitá-las.
Jeg har tænkt på noget. Måske er de ikke til salg.|Andei pensando. Talvez elas não estejam à venda.
Damen, der gik|A dama que saiu andando
Jeg samler galionsfigurer. Saver dem af, sætter dem på række, sover godt om natten. Fireogtredive damer.|Coleciono figuras de proa. Serro, ponho em fila e durmo bem à noite. Trinta e quatro damas.
I morges var der treogtredive, og der går spor herfra. Store spor. Jeg er skrothandler, jeg er ikke dum. Træ går ikke.|Hoje de manhã havia trinta e três, e há rastros saindo daqui. Rastros grandes. Sou sucateiro, não sou bobo. Madeira não anda.
Find hende. Og find ud af, hvem der har taget hende.|Encontre-a. E descubra quem a levou.
Hun har et blåt tørklæde og en revne i kinden. Man kan ikke tage fejl.|Ela tem um lenço azul e uma rachadura na bochecha. Não tem como errar.
Nej, nej. Det er jo også bare et stykke træ. Det siger jeg også til mig selv.|Não, não. É só um pedaço de madeira. É o que digo a mim mesmo também.
Er hun fundet? Jeg har talt de andre tre gange, mens du var væk.|Ela apareceu? Contei as outras três vezes enquanto você estava fora.
Der er hun jo! En krabbe? Med min dame på ryggen? Så er det, fordi de alle sammen vil derhen. Mod den klokke. Tag det her. Det sad i hendes hånd, og jeg vil ikke have det liggende.|Aí está ela! Um caranguejo? Com a minha dama nas costas? Então é porque todos querem ir para lá. Para aquele sino. Pegue isto. Estava na mão dela, e não quero isso por aqui.
Følg sporene fra Børges galionsfigurer|Siga os rastros a partir das figuras de proa de Børge
Brede furer i sandet, og mellem dem et langt, lige slæb. Nogen har trukket noget tungt.|Sulcos largos na areia e, entre eles, um rastro comprido e reto. Alguém arrastou algo pesado.
En kvinde af træ står med ryggen til. Så rejser hun sig, og der er ben under hende.|Uma mulher de madeira está de costas para você. Então ela se ergue, e há patas embaixo dela.
Den nye galionsfigur|A Nova Figura de Proa
Få galionsfiguren tilbage|Recupere a figura de proa
Skibsdreng fra Vragkysten|Grumete da Costa dos Naufrágios
Jeg er tretten nu! Det blev jeg i går. Den her er til dig, for den er blevet for lille til mig.|Agora tenho treze anos! Fiz ontem. Isto é para você, porque ficou pequeno demais para mim.
Maren lærer mig at dykke. Jeg må ikke spørge hende om mere end ti ting om dagen.|Maren está me ensinando a mergulhar. Só posso fazer dez perguntas por dia a ela.
Jeg har fået en seng, der ikke gynger. Det er meget svært at sove i den.|Ganhei uma cama que não balança. É muito difícil dormir nela.
Der er en hund her! En rigtig hund!|Tem um cachorro aqui! Um cachorro de verdade!
Ni. Men det er ikke det, du skulle have talt.|Nove. Mas não era isso que você devia ter contado.
Nej. De har ikke spist siden.|Não. Eles não comeram desde então.
Vandet kommer tilbage. Det siger ikke, hvor længe det bliver.|A água vai voltar. Ela não diz quanto tempo vai ficar.
Hun er lige foran dig.|Ela está bem na sua frente.
Den døde af tørst.|Ela morreu de sede.
Det dér er min kaptajns skib. Det er mindre, end jeg husker.|Aquele é o navio do meu capitão. É menor do que eu me lembro.
Jeg spurgte også engang. Jeg har fortrudt svaret, ikke spørgsmålet.|Eu também perguntei, uma vez. Me arrependo da resposta, não da pergunta.
Eskild er flyttet ind|Eskild veio morar aqui
Begyndelsen|O começo
Klokken svarer. Tal med Edda|O sino responde. Fale com Edda
Landet, tidevandet og skibsbøgerne|A região, a maré e os diários de bordo
Ved landgangen til Flåden|Na passarela da Frota
De falske fyr i Kahytterne|Os falsos faróis nas Cabines
Hold ankerspillet|Segure o molinete
Bossen ved Klokkens ror|O chefe no Leme do Sino
Controlleren er klar|Controle pronto
Controlleren er koblet fra|Controle desconectado
Du kan styre på skærmen imens|Enquanto isso, você pode usar a tela
Controller|Controle
Slå, tal og brug|Atacar, falar e usar
Skift opgave|Trocar de missão
Vælg|Escolher
Skift side|Trocar de página
Forbundet:|Conectado:
Ikke forbundet. Tænd den, og tryk på en af dens knapper.|Não conectado. Ligue-o e aperte um dos botões.
Tryk på en knap|Aperte um botão
Venstre pind går, og højre pind sigter.|O analógico esquerdo anda e o direito mira.
Vælg en handling, og tryk på den knap, du vil bruge.|Escolha uma ação e aperte o botão que quer usar.
Byt A med B og X med Y|Trocar A por B e X por Y
Brug den, hvis knapperne gør det omvendte af det, der står.|Use se os botões fizerem o contrário do que está escrito.
Byt om på pindene|Inverter os analógicos
Vibration i controlleren|Vibração do controle
Knapsymboler|Símbolos dos botões
Venstre pind|Analógico esquerdo
Højre pind|Analógico direito
Gå og løb|Andar e correr
Peg, hvor du vil slå. Hold en evne nede imens for at sigte|Aponte para onde quer golpear. Segure uma habilidade ao mesmo tempo para mirar
Gå med venstre pind|Ande com o analógico esquerdo
Hold en evneknap nede, og peg med højre pind. Evnen kommer, når du slipper|Segure um botão de habilidade e aponte com o analógico direito. A habilidade sai quando você solta
Slå med den her, lige før fjenden rammer. Så vakler den|Use isto logo antes de o inimigo acertar. Aí ele cambaleia
Du er steget et niveau. Åbn dine evner, og vælg en|Você subiu de nível. Abra suas habilidades e escolha uma
En af dine evner kan nu virke på to måder. Åbn dine evner, og vælg|Uma das suas habilidades agora pode agir de duas formas. Abra suas habilidades e escolha
Åbn dine evner. Der er et valg, der venter på dig|Abra suas habilidades. Há uma escolha esperando por você
Her er du i sikkerhed. Tal med folk, og tag vejstenen ned igen|Aqui você está a salvo. Fale com as pessoas e desça de novo pela Pedra de Viagem
Hvert syvende slag kaster et anker ned over den, du rammer.|A cada sete golpes, uma âncora cai sobre o inimigo que você acerta.
Kommer du under halvt liv, lukker en skal sig om dig i tre sekunder. Den er klar igen efter tyve.|Quando sua vida cai abaixo da metade, uma carapaça se fecha ao seu redor por três segundos. Fica pronta de novo depois de vinte.
Har du stået eller gået stille et øjeblik, rammer dit næste slag en ekstra gang, og fjenden svimler.|Depois de um momento sem se mover ou andando em silêncio, seu próximo golpe acerta mais uma vez e atordoa o inimigo.
Hver fjerde fjende, du fælder, slår en klokke. Klangen rammer alle i nærheden og gør dem svimle.|A cada quatro inimigos que você mata, um sino toca. O som atinge todos por perto e os atordoa.
Hver tredje fjende, du fælder, efterlader et frø. Det springer ud, når den næste kommer for tæt på.|A cada três inimigos que você mata, um deixa uma semente. Ela estoura quando o próximo chega perto demais.
Når du ruller, bliver der et falsk lys tilbage. Det trækker fjenderne til sig, og så brister det.|Quando você rola, uma luz falsa fica para trás. Ela atrai os inimigos e depois estoura.
Hver fjerde evne sender en bølge ud til alle sider og giver dig noget af din mana igen.|A cada quatro habilidades, uma onda sai para todos os lados e devolve parte da sua mana.
Lodsens kniv|A Faca da Prática
Ankeret, der aldrig kom op|A Âncora que Nunca Subiu
Pejlestaven|O Cajado de Sondagem
Kølens krumning|A Curva da Quilha
Den sidste kurs|O Último Rumo
Den, der fandt havn|Aquele que Achou o Porto
Sugesnablen|A Tromba Sedenta
Den udhulede skal|A Carapaça Oca
Det falske fyr|O Farol Falso
Hætten fra havets bund|O Capuz do Fundo do Mar
Klokkens tunge|A Língua do Sino
Listesko|Sapatos Silenciosos
Gartnerens fingre|Os Dedos da Jardineira
Kappen, der holder vejret|O Manto que Prende a Respiração
Den sidste udkig|O Último Vigia
Han råbte, at der var land. Så blev der for meget af det.|Ele gritou que havia terra. Depois houve terra demais.
Fyrpigen|A Menina do Farol
Hun holdt lyset tændt hver nat. Hun sagde aldrig til nogen, at det stod det forkerte sted.|Ela mantinha a luz acesa toda noite. Nunca contou a ninguém que ficava no lugar errado.
Ankerkongen|O Rei das Âncoras
Hvert skib, der sank, gav den et anker mere at bære.|Cada navio que afundava lhe dava mais uma âncora para carregar.
Den våde brudgom|O Noivo Encharcado
Han sejlede hjem til sit bryllup. Nogen venter på ham i mosen.|Ele navegava de volta para o próprio casamento. Alguém o espera no pântano.
Den, der vandede for meget|Aquele que Regava Demais
Den får besked på at stoppe, når marken siger til. Marken siger aldrig til.|Deve parar quando o campo mandar. O campo nunca manda.
Drømmen uden ejer|O Sonho sem Dono
Den leder efter den, der drømte den. De skiltes på et godt sted.|Ele procura quem o sonhou. Os dois se separaram numa parte boa.
Den hvide sværm|O Enxame Branco
De fandt et lys, der ikke brændte dem. Nu passer de på det.|Eles acharam uma luz que não os queimava. Agora tomam conta dela.
Den øverste rå|A Verga mais Alta
Der er lys langs vejen på Vragkysten. Nogen har bygget huse af skibene.|Há luzes ao longo da estrada na Costa dos Naufrágios. Alguém fez casas com os navios.
Vi spurgte, om der var land forude. Det var der. Jeg har gravet min løn ned ved ankeret.|Perguntamos se havia terra à frente. Havia. Enterrei meu pagamento junto à âncora.
Til den, der finder den her: Havet venter ikke på mig. Tag det, der ligger ved ankeret.|Para quem encontrar isto: o mar não espera por mim. Pegue o que está junto à âncora.
Kaptajnen siger, at klokken kalder os hjem. Jeg graver min ring ned ved ankeret, til jeg er sikker.|O capitão diz que o sino nos chama para casa. Vou enterrar meu anel junto à âncora até ter certeza.
Kære mor. Jeg kan gå hele vejen hjem nu. Jeg skal bare hente det, jeg gemte ved ankeret.|Querida mãe. Agora posso ir a pé até em casa. Só preciso buscar o que escondi junto à âncora.
Lydløst|Silencioso
Skallen lukker sig|A carapaça se fecha
Ankeret står på dit lille kort|A âncora está no seu mapa pequeno
Kisten er groet til|O baú está coberto de algas
Den åbner sig, når vandet kommer|Ele se abre quando a água vier
Havet har åbnet kisten|O mar abriu o baú
Den bliver ved med at være åben|Ele vai continuar aberto
Det lå her endnu|Ainda estava aqui
Ingen har hentet det|Ninguém veio buscar
Klokkerne sover|Os sinos dormem
Gå helt stille hen til kisten. Så giver den mere|Chegue ao baú sem fazer barulho. Assim ele dá mais
Lysfrø|Sementes de luz
De flyver fra larm. Saml alle fem|Elas fogem do barulho. Junte todas as cinco
Alle fem lysfrø|Todas as cinco sementes de luz
De slår rod i din hånd, og så er de væk|Elas criam raízes na sua mão e depois somem
Klokkerne sover endnu|Os sinos ainda dormem
Lodsens lampeglas|O vidro de lamparina da Prática
Nektarkolben|O frasco de néctar
Alkymist|Alquimista
Kaster flasker, der reagerer med hinanden på jorden: ild tænder olie, og gift springer i luften. Hver tredje flaske er ild.|Lança frascos que reagem entre si no chão: o fogo acende o óleo, e o veneno explode. Um em cada três frascos é de fogo.
Ildkolbe|Frasco de fogo
En kolbe med ild. Den tænder olie og sprænger giftskyer.|Um frasco de fogo. Acende o óleo e explode as nuvens de veneno.
Tre kolber|Três frascos
Du kaster tre kolber i en vifte.|Você lança três frascos em leque.
Vedvarende ild|Fogo persistente
Ilden bliver liggende og brænder i fire sekunder.|O fogo fica no chão e queima por quatro segundos.
Tre kolber i en vifte, og ilden bliver liggende efter dem alle.|Três frascos em leque, e todos deixam fogo no chão.
Giftsky|Nuvem de veneno
En sky af gift, der bliver hængende. Rammer du den med ild, springer den. Rammer du den med frost, bliver den til krystaller.|Uma nuvem de veneno que fica no ar. Se você a acertar com fogo, ela explode. Se acertar com gelo, ela vira cristais.
Krybende tåge|Névoa rastejante
Skyen er større og kryber selv efter fjenderne.|A nuvem é maior e rasteja sozinha atrás dos inimigos.
Hosteanfald|Acesso de tosse
Fjender i skyen hoster og må stå stille igen og igen.|Os inimigos na nuvem tossem e precisam parar várias vezes.
Den store sky kryber efter fjenderne, og de hoster i den.|A grande nuvem rasteja atrás dos inimigos, e eles tossem dentro dela.
Frostkolbe|Frasco de gelo
En kolbe med frost. Den gør fjenderne stive af kulde et øjeblik og derefter langsomme.|Um frasco de gelo. Deixa os inimigos paralisados por um instante e depois lentos.
Glasskår|Estilhaços de vidro
Kolben splintres, og ti skår flyver ud til alle sider.|O frasco se estilhaça, e dez cacos voam em todas as direções.
Rimtæppe|Tapete de geada
Jorden bliver liggende frossen i fem sekunder.|O chão fica congelado por cinco segundos.
Skårene flyver ud til alle sider, og jorden bliver liggende frossen.|Os cacos voam em todas as direções, e o chão fica congelado.
Oliekolbe|Frasco de óleo
En pøl af olie, som fjenderne går langsomt i. Tænd den med ild.|Uma poça de óleo que deixa os inimigos lentos. Acenda com fogo.
Den store dunk|O garrafão
Pølen er meget større og ligger længere.|A poça é muito maior e dura mais.
Klæbrig olie|Óleo pegajoso
Fjenderne hænger fast i olien, og den brænder hårdere.|Os inimigos ficam presos no óleo, e ele queima com mais força.
En stor pøl, som fjenderne hænger fast i.|Uma grande poça em que os inimigos ficam presos.
Stærkere bryg|Mistura mais forte
+7 % skade og +2 % brændende skade pr. rang.|+7% de dano e +2% de dano de queimadura por grau.
Fyrværkeri|Fogos de artifício
En kasse med raketter. De finder selv fjenderne og tænder alt, de rammer.|Uma caixa de foguetes. Eles acham os inimigos sozinhos e acendem tudo o que acertam.
Kanonslag|Rojão final
Til sidst springer hele kassen.|No fim, a caixa inteira explode.
Lang lunte|Pavio longo
Der er seks raketter mere i kassen.|Há seis foguetes a mais na caixa.
Seks raketter mere, og til sidst springer hele kassen.|Seis foguetes a mais, e no fim a caixa inteira explode.
Syrebad|Banho de ácido
Syre, der æder rustningen. De, der bliver ramt, tager 18 % mere skade i fem sekunder.|Ácido que corrói a armadura. Quem é atingido sofre 18% a mais de dano por cinco segundos.
Kongevand|Água-régia
De tager 30 % mere skade i stedet.|Em vez disso, sofrem 30% a mais de dano.
Syreregn|Chuva ácida
Det regner med syre på stedet tre gange.|Chove ácido no lugar três vezes.
Kongevand regner ned tre gange.|Chove água-régia três vezes.
Koncentrat|Concentrado
+4 % skade og +1,5 % kritisk chance pr. rang.|+4% de dano e +1,5% de chance de crítico por grau.
De, der bliver ramt, er forgiftet i seks sekunder. Dør en af dem, springer smitten til tre andre.|Quem é atingido fica envenenado por seis segundos. Se um deles morrer, o contágio salta para outros três.
Epidemi|Epidemia
Smitten springer også, mens de lever.|O contágio também salta enquanto eles vivem.
Bristefærdig|Prestes a estourar
De smittede brister, når de dør, og rammer alle omkring sig.|Os infectados estouram ao morrer e atingem todos em volta.
Smitten springer, mens de lever, og de brister, når de dør.|O contágio salta enquanto eles vivem, e eles estouram ao morrer.
Øvede fingre|Dedos treinados
+3 % angrebsfart og 1,5 % kortere ventetid pr. rang.|+3% de velocidade de ataque e 1,5% menos de recarga por grau.
Hærdet mave|Estômago calejado
+5 % liv og +4 rustning pr. rang.|+5% de vida e +4 de armadura por grau.
Styrkebryg|Poção de força
Du tømmer flasken i én slurk og kaster den efter den nærmeste. I otte sekunder gør du 22 % mere skade og løber hurtigere.|Você esvazia o frasco num gole só e o lança no inimigo mais próximo. Por oito segundos, causa 22% a mais de dano e corre mais rápido.
Bjørneblod|Sangue de urso
Du tager også 25 % mindre skade, så længe brygget virker.|Você também sofre 25% a menos de dano enquanto a poção faz efeito.
Kviksølv|Mercúrio
Du kaster også hurtigere, og dine evner er hurtigere klar.|Você também lança mais rápido, e suas habilidades ficam prontas antes.
Du tager mindre skade, kaster hurtigere, og dine evner er hurtigere klar.|Você sofre menos dano, lança mais rápido, e suas habilidades ficam prontas antes.
Krudttønde|Barril de pólvora
En tønde krudt med tændt lunte. Rammer du den med ild, før den selv springer, slår den endnu hårdere.|Um barril de pólvora com o pavio aceso. Se você o acertar com fogo antes que exploda sozinho, ele bate ainda mais forte.
Pestkolbe|Frasco da peste
En tung, grøn tåge, der jager fjenderne og smitter alle, den rører.|Uma névoa verde e pesada que caça os inimigos e infecta todos que toca.
Pyroman|Piromaníaco
Læg olie og gift ud, og sæt ild til det hele. Dine reaktioner når længere ud.|Espalhe óleo e veneno e ponha fogo em tudo. Suas reações vão mais longe.
Tønder, flammer og store brag|Barris, chamas e grandes explosões
Kort lunte|Pavio curto
Du gør 12 % mere skade mod det, der brænder, og dine tre reaktioner er 25 % større.|Você causa 12% a mais de dano ao que está queimando, e suas três reações são 25% maiores.
Hele hylden|A prateleira inteira
I otte sekunder kaster du alt på hylden. Kolber med ild regner ned over fjenderne, og til sidst kommer det store brag.|Por oito segundos, você lança tudo o que há na prateleira. Frascos de fogo chovem sobre os inimigos, e no fim vem a grande explosão.
Skade mod brændende fjender|Dano a inimigos em chamas
Giftmester|Mestre dos venenos
Smit den første, og lad resten klare sig selv. Forgiftede fjender er svage.|Infecte o primeiro e deixe o resto acontecer sozinho. Inimigos envenenados são fracos.
Gift, der breder sig af sig selv|Veneno que se espalha sozinho
Langsom gift|Veneno lento
Forgiftede fjender tager 10 % mere skade og slår 12 % svagere.|Inimigos envenenados sofrem 10% a mais de dano e batem 12% mais fraco.
Den grønne time|A hora verde
Tågen følger dig i otte sekunder. Alle, der kommer nær, bliver forgiftet, og til sidst bliver tågen til krystal og springer.|A névoa segue você por oito segundos. Todos que chegam perto ficam envenenados, e no fim a névoa vira cristal e se estilhaça.
Skade mod forgiftede fjender|Dano a inimigos envenenados
Røgbombe|Bomba de fumaça
Knus en røgbombe for dine fødder lige før et slag. Fjenderne kan ikke se dig i røgen, og du løber hurtigere. Skud flyver tilbage.|Quebre uma bomba de fumaça aos seus pés logo antes de um golpe. Os inimigos não veem você na fumaça, e você corre mais rápido. Os tiros voltam.
Den store blanding|A grande mistura
Alt, hvad du har i tasken, på én gang. Først frost, så gift, og til sidst ild.|Tudo o que você tem na bolsa, de uma vez. Primeiro gelo, depois veneno e, por fim, fogo.
Skrabet kolbe|Frasco riscado
Blyglas|Vidro de chumbo
Den sorte retort|A retorta negra
Flasken uden bund|O frasco sem fundo
Et øjeblik efter falder der en ildkolbe mere det samme sted.|Um instante depois, cai mais um frasco de fogo no mesmo lugar.
Det plettede forklæde|O avental manchado
Når en giftsky reagerer, bliver der en mindre sky tilbage.|Quando uma nuvem de veneno reage, deixa uma nuvem menor para trás.
Støvler med svedne såler|Botas de solas chamuscadas
Når du ruller, taber du en pøl olie bag dig.|Quando você rola, deixa uma poça de óleo para trás.
Den sidste patients navneskilt|A plaqueta do último paciente
Smitten springer til dobbelt så mange.|O contágio salta para o dobro de inimigos.
Flammehav!|Mar de chamas!
Brag!|Bum!
Krystal!|Cristal!
Træd et skridt tilbage. Nej, to.|Dê um passo para trás. Não, dois.
Hver eneste plante her står i mine bøger. Som gift.|Cada planta daqui está nos meus livros. Como veneno.
Den svarede også mig. Den er meget præcis. Det er det værste ved den.|Ela também me respondeu. É muito precisa. Isso é o pior dela.
Test: Alkymisten|Teste: o Alquimista
Den anden helt til del 2. Figuren er lånt, til den rigtige bliver lavet. Prøv at kaste ild på olie og på gift, og frost på gift. Du spiller med en testhelt, og intet bliver gemt.|O segundo herói da parte 2. A figura é emprestada até a verdadeira ficar pronta. Tente lançar fogo no óleo e no veneno, e gelo no veneno. Você joga com um herói de teste, e nada é salvo.
Skibet letter snart|O navio já vai se erguer
Gå ind under det, når vandet er kommet|Entre debaixo dele quando a água chegar
Sandet er tørt|A areia está seca
Muslingerne har lukket sig. Vandet kommer igen|Os mexilhões se fecharam. A água vai voltar
Vandet er på vej|A água está vindo
Bliv på bredden, til det er gået igen|Fique na margem até ela ir embora
Muslingerne er åbne|Os mexilhões estão abertos
Skynd dig, før sandet er tørt|Corra, antes que a areia seque
Fra Haabet|Do Esperança
Hun sover|Ela está dormindo
Hun hører dig|Ela ouve você
Stå stille, til hun går videre|Não se mexa até ela seguir em frente
En spire|Um broto
Stå helt stille ved den, til den tør komme op|Fique ao lado dele sem se mexer até ele ter coragem de sair
Mand fra Haabet|Homem do Esperança
Ragna|Ragna
Ingeborg|Ingeborg
Kan du høre dem knage? De ligger ikke godt.|Está ouvindo como eles rangem? Não estão bem deitados.
Et skib skal have vand under sig. Ellers glemmer det, hvad det er.|Um navio precisa de água embaixo. Senão ele esquece o que é.
Jeg har mønterne i lommen. De er stadig våde. Det bliver de nok ved med.|Estou com as moedas no bolso. Ainda estão molhadas. Acho que vão ficar assim.
Så du, hvor let det løftede sig? Femogtyve ton eg. Jeg byggede det godt.|Viu como ele se ergueu fácil? Vinte e cinco toneladas de carvalho. Eu o construí bem.
Jeg tegner et nyt skib. Det skal have et bord, man kan spise ved, og ingen mønt.|Estou desenhando um navio novo. Vai ter uma mesa onde dá para comer, e nenhuma moeda.
Mønten under kølen|A Moeda sob a Quilha
Jeg byggede de to skibe, der spærrer genvejene. Under kølen på hvert af dem slog jeg en sølvmønt fast, så de altid ville komme hjem.|Fui eu que construí os dois navios que fecham os atalhos. Debaixo da quilha de cada um prendi uma moeda de prata, para que sempre voltassem para casa.
De kom hertil i stedet, og jeg tror, det er mønterne, der holder på dem.|Eles vieram parar aqui, e acho que são as moedas que os seguram.
Hver gang havet kommer, letter de et øjeblik. Så kan man nå ind under. Jeg er for gammel til at løbe. Er du?|Toda vez que o mar chega, eles se erguem por um momento. Aí dá para passar por baixo. Estou velha demais para correr. E você?
Vent på de tre slag og det ene. Når skibet letter, løber du. Når det synker igen, skal du være ude.|Espere as três batidas e mais uma. Quando o navio se erguer, corra. Quando ele descer de novo, você tem que estar fora.
Klogt. Jeg ville heller ikke kravle ind under noget, jeg selv har bygget.|Sábia decisão. Eu também não rastejaria debaixo de nada que eu mesma construí.
Lyt efter klokken. Skibet letter, når vandet kommer, og ikke et øjeblik før.|Escute o sino. O navio se ergue quando a água chega, e nem um instante antes.
To mønter. Den ene har min fars tandmærker, for han stolede aldrig på sølv. Tag den her. Den sad på roret af det første skib, jeg byggede. Det kom altid hjem.|Duas moedas. Uma tem as marcas dos dentes do meu pai, porque ele nunca confiou em prata. Leve isto. Ficava no leme do primeiro navio que construí. Aquele sempre voltou para casa.
En sølvmønt|Uma moeda de prata
Hent sølvmønterne under de to skibe, mens havet løfter dem|Pegue as moedas de prata debaixo dos dois navios enquanto o mar os ergue
Mønten sidder løst. Den falder ned i din hånd, som om den har ventet.|A moeda está solta. Ela cai na sua mão como se estivesse esperando.
Den anden mønt er varm. Over dig knager hele skibet, og så lyder det næsten som en sang.|A segunda moeda está morna. Acima de você o navio inteiro range, e então quase soa como uma canção.
Nikolaj|Nikolaj
Stå stille et øjeblik. Nej, gå bare. Den var alligevel tom.|Não se mexa um instante. Não, pode ir. Estava vazio mesmo.
Muslingerne åbner sig, når havet lige er gået. Så lukker de igen og siger ikke mere den dag.|Os mexilhões se abrem quando o mar acaba de ir embora. Depois se fecham e não dizem mais nada naquele dia.
Hun græd. Så spurgte hun, hvorfor jeg lugtede af krabbe.|Ela chorou. Depois perguntou por que eu cheirava a caranguejo.
Hun har den på, når hun fodrer hønsene. Jeg har aldrig set noget så fint.|Ela usa quando dá comida às galinhas. Nunca vi nada tão bonito.
Fjorten år for sent|Catorze Anos de Atraso
Da jeg friede, lovede jeg min kone en perlekæde. Det er fjorten år siden. Hun siger, at hun har glemt det. Det siger hun, hver gang vi ser en perlekæde.|Quando pedi minha esposa em casamento, prometi a ela um colar de pérolas. Faz catorze anos. Ela diz que esqueceu. Diz isso toda vez que vemos um colar de pérolas.
Der ligger perler i renderne, lige når havet har trukket sig tilbage. Muslingerne står åbne, til sandet er tørt.|Há pérolas nos canais, logo que o mar recua. Os mexilhões ficam abertos até a areia secar.
Mit knæ kan ikke løbe om kap med et hav. Kan dine?|Meus joelhos não conseguem apostar corrida com um mar. Os seus conseguem?
Stil dig på bredden, og vent på vandet. Når det er gået, har du et kvart minut.|Fique na margem e espere a água. Quando ela for embora, você tem um quarto de minuto.
Fjorten år er heller ikke så meget. Det siger hun også selv.|Catorze anos também não é tanto assim. Ela mesma diz isso.
Var du i renden, før sandet tørrede? Det er hele hemmeligheden.|Você estava no canal antes de a areia secar? Esse é todo o segredo.
Fem! Så er der også til låsen. Hun kommer til at sige, at det ikke var nødvendigt. Og så kommer hun til at tage den på. Den her er fra mig. Den lå i en musling, der var alt for stor.|Cinco! Então dá também para o fecho. Ela vai dizer que não precisava. E depois vai colocar. Isto é da minha parte. Estava num mexilhão grande demais.
En åben musling|Um mexilhão aberto
Saml perler i renderne, lige når havet er gået|Junte pérolas nos canais logo depois que o mar for embora
En musling så stor som en hånd. Perlen er lun, som om nogen lige har sluppet den.|Um mexilhão do tamanho de uma mão. A pérola está morna, como se alguém tivesse acabado de soltá-la.
Karen|Karen
Spørg mig ikke om noget. Jeg har fået nok af svar.|Não me pergunte nada. Já tive respostas demais.
Man kan få lov at spørge om alt herude. Det er derfor, man skal lade være.|Aqui a gente pode perguntar sobre tudo. É por isso mesmo que não se deve.
Tre køer og en båd. Han har også skrevet, hvem der skylder ham penge. Det er kun mig.|Três vacas e um barco. Ele também anotou quem deve dinheiro a ele. Só eu.
Jeg spurgte aldrig, hvad der lå i kisten. Det var det eneste spørgsmål, jeg manglede.|Nunca perguntei o que havia no baú. Foi a única pergunta que faltou.
Tre svar og tre kister|Três Respostas e Três Baús
Jeg spurgte stemmen ude ved klokken, om min far havde efterladt mig noget. "Ja," sagde den.|Perguntei à voz, lá perto do sino, se meu pai tinha deixado alguma coisa para mim. “Sim”, ela disse.
Det ligger i en kiste, og der er tre. Jeg spurgte, om der er et anker ved den rigtige. "Ja." Om der brænder en lygte ved den. "Nej." Om der er noget farligt i de andre. "Ikke for mig."|Está num baú, e são três. Perguntei se há uma âncora ao lado do certo. “Sim.” Se há uma lanterna acesa perto dele. “Não.” Se há algo perigoso nos outros. “Não para mim.”
Så gik jeg. Vil du se efter?|Então fui embora. Você vai lá ver?
Et anker og ingen lygte. Den lyver aldrig. Det er det, der er så trættende ved den.|Uma âncora e nenhuma lanterna. Ela nunca mente. É isso que cansa nela.
Så lader vi den stå. Far har også ventet længe på mig.|Então deixamos ele lá. Meu pai também esperou muito por mim.
Et anker ved kisten, og ingen lygte. Husk, at den mente begge dele.|Uma âncora ao lado do baú, e nenhuma lanterna. Lembre que ela quis dizer as duas coisas.
En gældsbog! Han skyldte for tre køer og en båd. Den sagde, at han havde efterladt mig noget. Det passer jo! Men se, der var pakket noget ind i hans tørklæde. Tag det. Jeg beholder tørklædet.|Um livro de dívidas! Ele devia três vacas e um barco. A voz disse que ele tinha deixado alguma coisa para mim. E não é que é verdade? Mas olhe, havia algo embrulhado no lenço dele. Leve. Eu fico com o lenço.
En gammel kiste|Um baú velho
Find den rigtige af de tre kister ud fra svarene|Descubra pelas respostas qual dos três baús é o certo
Et anker, og ingen lygte. Kisten er ikke låst. Indeni ligger en tyk bog og et tørklæde.|Uma âncora, e nenhuma lanterna. O baú não está trancado. Dentro há um livro grosso e um lenço.
Både et anker og en lygte. Kisten er tom, men noget har ligget og ventet ved den.|Uma âncora e também uma lanterna. O baú está vazio, mas alguma coisa estava à espera ao lado dele.
Her er kun lygten. Den er tændt af nogen, der gerne vil have besøg.|Aqui só há a lanterna. Foi acesa por alguém que gostaria de receber visitas.
Magda|Magda
Kom ind i lyset. Så kan jeg se, om du trækker vejret.|Venha para a luz. Assim vejo se você está respirando.
Min far passede fyret. Nu er han gået ned til markerne for at sove, siger mor. Han kan sove fra alt.|Meu pai cuidava do farol. Agora ele desceu para dormir nos campos, diz a mamãe. Ele dorme com qualquer barulho.
Jeg tænder lygten hver aften. I går kom der én til. Han takkede og gik videre.|Acendo a lanterna toda noite. Ontem veio mais um. Ele agradeceu e seguiu em frente.
Der er ingen, der går i ring dernede mere. Jeg har set på sporene.|Ninguém mais anda em círculos lá embaixo. Eu olhei as pegadas.
De tre fra Haabet|Os Três do Esperança
Tre mænd fra Haabet går rundt i ring derude. De leder efter land, og hver gang de ser et lys, følger de det. Det har altid været det forkerte.|Três homens do Esperança andam em círculos por lá. Eles procuram terra e, toda vez que veem uma luz, vão atrás dela. Sempre foi a errada.
Tag min lygte. De går efter den, hvis du går, så de kan følge med. Før dem op til græsset.|Leve minha lanterna. Eles vão atrás dela se você andar no passo deles. Leve os três até a grama.
Husk vandet. De er druknet én gang.|Cuidado com a água. Eles já se afogaram uma vez.
Hold den højt. Og vend dig om en gang imellem. Det gør man, når man har nogen med.|Segure bem alto. E olhe para trás de vez em quando. É o que se faz quando se leva alguém junto.
Så går jeg selv, når benene vil. Det har jeg sagt i en uge.|Então eu mesma vou, quando as pernas quiserem. Digo isso há uma semana.
Står de stille, kan de ikke se lygten. Gå tilbage, så kommer de.|Se eles param, é porque não veem a lanterna. Volte um pouco, e eles vêm.
Jeg så lyset hele vejen herfra. Tre mand bag det, og så ingen. Nu ved de, hvordan det er at komme hjem. Giv mig dit våben, så sliber jeg det. Det har jeg lært af at pudse glas.|Vi a luz daqui o caminho todo. Três homens atrás dela, e depois nenhum. Agora eles sabem como é voltar para casa. Me dê sua arma, que eu afio. Aprendi isso polindo vidro.
Før de tre druknede op til græsset med lygten|Leve os três afogados até a grama com a lanterna
Et lys. Et rigtigt lys.|Uma luz. Uma luz de verdade.
Først er der sand, og så er der græs. Det sagde min mor altid.|Primeiro tem areia, e depois tem grama. Minha mãe sempre dizia.
Hvor er lyset?|Cadê a luz?
Den første tager støvlerne af. Så de to andre. De går ud i græsset, og ingen af dem vender sig om.|O primeiro tira as botas. Depois os outros dois. Eles entram na grama, e nenhum deles olha para trás.
Knud|Knud
Tal sagte. Hun sover. Hun går også, men hun sover.|Fale baixo. Ela está dormindo. Ela também anda, mas está dormindo.
Min kone går i søvne. Jeg satte klokker på døren. Hun tog dem af og lagde dem pænt på bordet.|Minha esposa anda dormindo. Pus sininhos na porta. Ela os tirou e deixou arrumadinhos na mesa.
Der står en margerit i en kop på bordet. Vi taler ikke om den. Vi vander den bare.|Tem uma margarida numa xícara em cima da mesa. Não falamos dela. Só regamos.
Hun sover hele natten nu. Det er mig, der ligger vågen og hører på det.|Agora ela dorme a noite toda. Sou eu que fico acordado, escutando.
Hvor Ragna går hen|Aonde Ragna Vai
Hver aften står min kone op med lukkede øjne og går ud i kornet. Hun kommer hjem med jord under neglene og husker ingenting.|Toda noite minha esposa se levanta de olhos fechados e entra no trigo. Ela volta com terra debaixo das unhas e não se lembra de nada.
Jeg har prøvet at følge efter. Så træder jeg på en gren, og hun vågner og bliver så ked af det.|Já tentei ir atrás. Aí piso num galho, e ela acorda e fica tão triste.
Du går mere stille end mig. Se, hvor hun går hen. Men væk hende ikke.|Você anda mais de leve do que eu. Veja aonde ela vai. Mas não a acorde.
Hun går lige om lidt. Hold afstand, og løb ikke. Hun hører alt.|Ela já vai sair. Mantenha distância e não corra. Ela ouve tudo.
Det er i orden. Hun plejer jo at komme hjem.|Tudo bem. Ela costuma voltar para casa.
Er hun standset? Så stå helt stille, til hun går videre.|Ela parou? Então não se mexa nem um pouco até ela seguir em frente.
Følg efter Ragna uden at vække hende|Siga Ragna sem acordá-la
Hvem der?|Quem está aí?
Ragna sætter sig på knæ. Midt i alt det visne korn står der en lille hvid margerit. Hun vander den af sine hænder og smiler med lukkede øjne.|Ragna se ajoelha. No meio de todo aquele trigo murcho há uma pequena margarida branca. Ela a rega com as mãos e sorri de olhos fechados.
Fortæl Knud, hvad du så|Conte a Knud o que você viu
Du så det. Hvad laver hun derinde om natten?|Você viu. O que ela faz lá dentro à noite?
Hun passer en margerit|Ela cuida de uma margarida
En margerit? Dem havde hun i håret, da vi blev gift. Hun sagde engang, at hun savnede noget hernede, der bare var en blomst. Så fandt hun den altså selv. Tag det her. Det var hendes fars, og han ville have kunnet lide dig.|Uma margarida? Ela usava no cabelo quando nos casamos. Uma vez ela disse que sentia falta, aqui embaixo, de algo que fosse só uma flor. Então ela mesma achou. Leve isto. Era do pai dela, e ele teria gostado de você.
Det skal hun selv fortælle dig|Isso ela mesma tem que contar
Så er det ikke noget slemt. Det kan jeg se på dig. Jeg spurgte hende ved morgenmaden, hvad hun drømte. Hun blev helt rød, og så tog hun mig i hånden og viste mig det. En margerit! Tag det her. Du kan holde på noget.|Então não é nada ruim. Dá para ver na sua cara. No café da manhã perguntei com o que ela tinha sonhado. Ela ficou toda vermelha, pegou minha mão e me mostrou. Uma margarida! Leve isto. Você sabe guardar segredo.
Valborg|Valborg
Kan du nynne? Nej, lad være. Ikke her.|Você sabe cantarolar? Não, deixe. Aqui não.
Jeg har sunget syv børn i søvn. Den ottende var min mand.|Já fiz sete crianças dormirem cantando. A oitava era meu marido.
De sover nu. Også den lille, der altid skulle have et vers til.|Agora elas dormem. Até a pequena, que sempre queria mais uma estrofe.
Jeg nynner den stadig. Så falder jeg i søvn midt i andet vers. Den virker altså.|Ainda cantarolo. Aí adormeço no meio da segunda estrofe. Então funciona.
Vuggevisen|A Canção de Ninar
De fire fugleskræmsler derovre kan min vuggevise. Jeg sang den en aften, og de tog den. Nu ligger den i dem, og jeg kan ikke huske den mere.|Aqueles quatro espantalhos ali sabem minha canção de ninar. Cantei uma noite, e eles a pegaram. Agora ela está neles, e eu não me lembro mais.
Hvis nogen spiller den for dem, falder hele den ende af marken til ro. De viser selv, hvordan den går.|Se alguém tocar para eles, toda aquela ponta do campo sossega. Eles mesmos mostram como é.
Tre vers, og hvert vers er lidt længere end det før. Sådan er det med vuggeviser. Ellers når børnene ikke at sove.|Três estrofes, e cada uma é um pouco mais longa que a anterior. Canção de ninar é assim. Senão as crianças não têm tempo de dormir.
Se, hvem af dem der lyser, og husk rækken. Gå så hen til dem i samme orden.|Veja qual deles se acende e guarde a ordem. Depois vá até eles na mesma ordem.
Så bliver de vågne. Det er jeg også. Det skal nok gå.|Então elas vão ficar acordadas. Eu também. A gente se vira.
Kommer du i tvivl, så vent lidt. De spiller den gerne forfra.|Se tiver dúvida, espere um pouco. Elas tocam de novo com prazer.
Der var den! Jeg kunne høre den helt herfra, og jeg nåede at lukke øjnene i tredje vers. Tag de her. Jeg syede dem til min mand, og han brugte dem aldrig. Han sagde, at de var for fine.|Era essa! Ouvi daqui, e consegui até fechar os olhos na terceira estrofe. Leve isto. Costurei para meu marido, e ele nunca usou. Dizia que era fino demais.
Spil vuggevisen for de fire fugleskræmsler|Toque a canção de ninar para os quatro espantalhos
Se efter|Observe
Din tur|Sua vez
Ikke den|Essa não
Første vers|Primeira estrofe
Andet vers|Segunda estrofe
De lukker øjnene, én efter én. Den sidste når at spille en enkelt tone til.|Eles fecham os olhos, um por um. O último ainda consegue tocar mais uma nota.
Esther|Esther
Kan du larme? Virkelig larme?|Você sabe fazer barulho? Barulho de verdade?
Alle hvisker hernede. Jeg er gift med en fyrpasser. Vi råber.|Aqui embaixo todo mundo cochicha. Sou casada com um faroleiro. A gente grita.
Nu klager han over suppen. Det har jeg savnet sådan!|Agora ele reclama da sopa. Ai, que saudade eu tinha disso!
Han siger, at Magdas lygte trænger til en ny væge. Den trænger til ham.|Ele diz que a lanterna de Magda precisa de um pavio novo. Ela precisa é dele.
Min mand Gunder har passet fyr i tredive år. Han kan sove gennem storm, torden og mig. Så lagde han sig i et bed hernede, og nu har jeg prøvet alt.|Meu marido Gunder cuidou de faróis por trinta anos. Ele dorme com tempestade, com trovão e comigo. Aí se deitou numa cama aqui embaixo, e agora já tentei de tudo.
Alle siger, at man skal fælde klokkeskræmslerne, før de slår det fjerde slag, for det vækker alting. Alting!|Todo mundo diz que é preciso derrubar os espantalhos do sino antes da quarta badalada, porque ela acorda tudo. Tudo!
Der står et klokkeskræmsel lige ved siden af ham. Larm for det. Og lad det så være i fred.|Há um espantalho do sino bem ao lado dele. Faça barulho para ele. E depois deixe-o em paz.
Slå ikke på det. Løb rundt om det! Og vær klar, for han er ikke den eneste, der vågner.|Não bata nele. Corra em volta dele! E prepare-se, porque ele não é o único que acorda.
Så råber jeg lidt videre. Jeg har hele natten.|Então grito mais um pouco. Tenho a noite toda.
Har du fældet det? Så kommer der et nyt. De skyder op som ukrudt.|Você derrubou? Então vem outro. Eles brotam feito mato.
Hvad sagde hun? Nej, sig det ikke, så græder jeg. Tag den her. Gunder har sovet på den i to år, så den er varm.|O que ela disse? Não, não conte, senão eu choro. Leve isto. Gunder dormiu em cima por dois anos, então está quentinho.
Lad klokkeskræmslet ved Gunder slå det fjerde slag|Deixe o espantalho ao lado de Gunder dar a quarta badalada
Klokkeskræmslet er faldet, og Gunder snorker videre. Der rejser sig allerede et nyt ved siden af ham.|O espantalho caiu, e Gunder continua roncando. Outro já está se erguendo ao lado dele.
Gunder sætter sig op. "Er det min vagt?" siger han. Så lytter han til klokken. "Den går for langsomt."|Gunder se senta. “É o meu turno?”, ele diz. Depois escuta o sino. “Está atrasado.”
Fortæl Magda, at hendes far er vågen|Conte a Magda que o pai dela acordou
Er far vågen? Er du sikker? Du må ikke sige det, hvis du bare tror det.|Meu pai acordou? Tem certeza? Não diga isso se você só acha.
Så står han for enden af trappen i morgen og siger, at jeg har pudset glasset forkert. Det har jeg glædet mig til i to år.|Então amanhã ele vai estar ao pé da escada dizendo que poli o vidro errado. Faz dois anos que espero por isso.
Han spurgte, om det var hans vagt|Ele perguntou se era o turno dele
Solvej|Solvej
Vil du se mine planter? Man kan ikke se dem endnu.|Quer ver minhas plantas? Ainda não dá para ver.
Jeg kan godt være stille. Jeg har været det én gang.|Eu sei ficar quieta. Já fiquei uma vez.
Der kom en gulerod! Den smagte af jord og gulerod.|Nasceu uma cenoura! Tinha gosto de terra e de cenoura.
Den ene var ikke en gulerod. Den vinkede. Den har jeg sat i en potte for sig selv.|Uma delas não era cenoura. Ela acenou. Eu a pus num vaso só dela.
Jeg har plantet tre til. Kommer du og står stille i morgen?|Plantei mais três. Você vem ficar sem se mexer amanhã?
Tre almindelige frø|Três Sementes Comuns
Jeg har plantet tre frø oppefra! Helt almindelige, uden lys i. Men de vil ikke op, når nogen larmer, og jeg larmer hele tiden. Mor siger, at jeg også larmer, når jeg sover.|Plantei três sementes lá de cima! Bem comuns, sem luz dentro. Mas elas não querem sair quando alguém faz barulho, e eu faço barulho o tempo todo. Mamãe diz que também faço barulho dormindo.
Kan du stå stille? Helt, helt stille? Du skal stå ved dem, til de tør.|Você consegue ficar sem se mexer? Nadinha, nadinha? Tem que ficar perto delas até elas terem coragem.
Der står et klokkeskræmsel tæt på hver af dem. De må ikke vågne!|Há um espantalho do sino perto de cada uma. Eles não podem acordar!
Du må heller ikke klø dig på næsen. Det har jeg prøvet.|Também não pode coçar o nariz. Eu já tentei.
Så spørger jeg en sten. De er gode til det.|Então vou pedir a uma pedra. Elas são boas nisso.
Har du stået stille? Også med fødderne?|Você não se mexeu? Nem os pés?
De kom op! Alle tre! Jeg så det, og jeg skreg kun lidt. Du må få den her. Jeg fandt den, da jeg gravede efter orme.|Elas saíram! As três! Eu vi, e só gritei um pouquinho. Pode ficar com isto. Achei quando estava cavando atrás de minhocas.
Stå stille ved spirerne, til de kommer op|Fique sem se mexer perto dos brotos até eles saírem
Den gemmer sig|Ele se escondeu
En grøn spids. Den ser sig om og bliver oppe.|Uma pontinha verde. Ela olha em volta e fica do lado de fora.
Den næste skubber en sten til side, helt forsigtigt.|O seguinte empurra uma pedra para o lado, com todo o cuidado.
Den sidste kommer op og læner sig mod dit ben.|O último sai e se encosta na sua perna.
Birk|Birk
Den dømte|O condenado
Rakker|Ajudante da forca
Den, der vogtede vejen|Aquele que vigiava a estrada
Tågeenke|Viúva da névoa
Ravneflok|Bando de corvos
Den stod i køen, da de holdt op. Den venter stadig på sin tur.|Ele estava na fila quando pararam. Ainda espera a sua vez.
Kommer op af jorden, hvor ravnene sidder. Se efter dem, før du går videre.|Sai da terra onde os corvos pousam. Procure por eles antes de seguir.
Rakkeren bar dem op ad bakken. Ingen har sagt, at han kan gå hjem.|Ele os carregava colina acima. Ninguém disse que ele podia ir para casa.
Han er langsom. Gå om bag ham, når han løfter armene.|Ele é lento. Vá para trás dele quando erguer os braços.
Den skød dem, der løb. Nu løber der ikke flere.|Ele atirava em quem corria. Agora ninguém mais corre.
Står langt væk i tågen. Tænd et fyrfad, så kan du se den.|Fica longe, na névoa. Acenda um braseiro e você poderá vê-lo.
Hun kom hver dag for at se, om han hang der endnu.|Ela vinha todos os dias ver se ele ainda estava pendurado ali.
De har spist godt på bakken i mange år.|Faz muitos anos que comem bem na colina.
Dykker og flyver væk igen. Slå, når de er lige over dig.|Eles mergulham e voltam a voar. Ataque quando estiverem bem acima de você.
Galgebakken|A Colina das Forcas
Ravnene ved altid, hvor der ligger nogen.|Os corvos sempre sabem onde há alguém enterrado.
Han hænger øksen på plads hver aften.|Toda noite ele pendura o machado no lugar.
Gravernes lejr|O acampamento dos coveiros
De gravede om dagen. Om natten blev hullerne fyldt igen|Cavavam de dia. À noite os buracos se enchiam de novo
Den store galge|A grande forca
Der er plads til ni. De stod i kø|Há lugar para nove. Eles faziam fila
Dommerens tårn|A torre do juiz
Herfra sagde de navnene højt. Vinden tog dem|Daqui diziam os nomes em voz alta. O vento os levou
De syv bure|As sete gaiolas
Vinden drejer dem. Den er blevet god til det|O vento as faz girar. Já ficou bom nisso
Den åbne grav|A cova aberta
Den er gravet for stor. Nogen regnede med flere|Cavaram grande demais. Alguém esperava mais gente
Ligvognen|A carroça dos mortos
Hesten gik hjem. Vognen er stadig læsset|O cavalo foi para casa. A carroça continua carregada
Ravnenes træ|A árvore dos corvos
Sæt dig under det. De siger til, hvis der kommer nogen|Sente-se embaixo dela. Eles avisam se alguém vier
Under rødderne|Embaixo das raízes
Graverens skjul|O esconderijo do coveiro
Den niende grav|A nona cova
Bødlens kælder|O porão do carrasco
Rebenes rum|A sala das cordas
Ventesalen|A sala de espera
Bødlens stue|A sala do carrasco
Den ottende|O oitavo
De hængte syv den dag. Der var plads til en mere i graven.|Enforcaram sete naquele dia. Na cova cabia mais um.
Den gamle ravn|O velho corvo
Den kan sige ét ord. Den siger det kun til dem, der skal dø.|Ele sabe dizer uma palavra. Só a diz a quem vai morrer.
Enken i hvidt|A viúva de branco
Hun tog ham ned med sine egne hænder. Så satte hun sig og ventede på, at han blev varm.|Ela o tirou de lá com as próprias mãos. Depois se sentou e esperou que ele se aquecesse.
Nogen har skåret rebene ned på Galgebakken. De hænger ikke længere og svajer.|Alguém cortou as cordas da Colina das Forcas. Elas não ficam mais balançando.
Hver femte fjende, du fælder, kalder tre ravne ned over den næste.|Cada quinto inimigo morto chama três corvos sobre o próximo.
Den, der aldrig ramte to gange|A que nunca golpeou duas vezes
Rebskæreren|O corta-cordas
Dommerens stav|O cajado do juiz
Fjeren og strengen|A pena e a corda
Krogen fra galgen|O gancho da forca
Det sidste glas|O último copo
Bødlens hætte|O capuz do carrasco
Den sidste bøddel|O último carrasco
Næste.|Próximo.
Jeg har talt forkert. Der er én tilbage.|Contei errado. Ainda falta um.
Hvem hænger mig, når du er færdig?|Quem vai me enforcar quando você terminar?
Alle, der gav ham ordrer, er døde. Han hængte dem selv, da de bad om at måtte gå.|Todos os que lhe davam ordens estão mortos. Ele mesmo os enforcou quando pediram para ir embora.
Når han løfter øksen op over hovedet, så stil dig ved et af bålene.|Quando ele erguer o machado acima da cabeça, fique junto de uma das fogueiras.
Jeg hørte reb falde i nat. Det lød som regn.|Ouvi cordas caindo esta noite. Parecia chuva.
Du har gjort noget ved den bakke. Ravnene er fløjet.|Você fez alguma coisa naquela colina. Os corvos foram embora.
Du er dømt.|A sentença foi dada.
Dommen|A sentença
Løb hen til et af bålene, før øksen falder|Corra até uma das fogueiras antes que o machado caia
Den, der bar dem op|Aquele que os carregava
Der er en rakker på Galgebakken, som er større end de andre. Han bærer stadig nogen på ryggen, og de er holdt op med at sprælle for længe siden. Læg ham ned. Og læg dem ned bagefter, hvis du orker.|Há um ajudante na Colina das Forcas que é maior que os outros. Ele ainda carrega alguém nas costas, que parou de se debater há muito tempo. Derrube-o. E deite o outro depois, se tiver coragem.
Bæreren|O carregador
Var der nogen på ryggen? Nej. Sig det ikke. Her.|Tinha alguém nas costas dele? Não. Não me conte. Tome.
Pas på kanten. Den er ikke til dig.|Cuidado com a beirada. Não é para você.
Jeg graver. Nogen skal, og de andre er gået hjem.|Eu cavo. Alguém precisa, e os outros foram para casa.
Der er stille om natten nu. Jeg hører kun min egen spade.|Agora as noites são quietas. Só ouço a minha própria pá.
Jeg har plantet lyng på dem alle sammen. Den gror af sig selv.|Plantei urze em todas. Ela cresce sozinha.
Syv grave, seks navne|Sete covas, seis nomes
De hængte syv på én dag. De syv sagde, at nogen havde svaret dem, og det måtte man ikke sige.|Enforcaram sete num só dia. Os sete diziam que alguém tinha respondido a eles, e isso não se podia dizer.
Seks af dem har jeg navne til. Den syvende gravede de ned uden et ord, og nu ligger der en sten uden noget på.|De seis eu tenho os nomes. O sétimo enterraram sem uma palavra, e agora há uma pedra sem nada escrito.
Nogen skar tegn i stolperne, mens de ventede. Find dem for mig. Jeg vil bare have det rigtigt.|Alguém entalhou sinais nos postes enquanto esperavam. Encontre-os para mim. Só quero que fique certo.
Tre stolper har fået kniven. Kig efter dem lige ved vejen.|Três postes têm marcas de faca. Procure bem perto do caminho.
Så skriver jeg ingenting i dag heller.|Então hoje também não escrevo nada.
Fandt du noget i træet?|Achou alguma coisa na madeira?
Find tegnene på stolperne|Encontre os sinais nos postes
Tegn i træet|Sinais na madeira
Nogen har skåret et hus i træet. Der er røg fra skorstenen, og ved døren står der en meget lille person.|Alguém entalhou uma casa na madeira. Sai fumaça da chaminé, e junto à porta há uma pessoa bem pequena.
Her er huset igen. Nu er døren åben, og den lille er væk.|Aqui está a casa de novo. Agora a porta está aberta, e a pessoa pequena sumiu.
Et navn, skåret af en, der lige har lært bogstaverne: Liv.|Um nome, entalhado por alguém que tinha acabado de aprender as letras: Liv.
Fortæl Asta, hvad du fandt|Conte a Asta o que você achou
Et barn. De skrev ikke, at det var et barn.|Uma criança. Não escreveram que era uma criança.
Hvad skal der stå på stenen?|O que deve estar escrito na pedra?
Liv. Så står der det. Jeg skar det dybt, så regnen ikke kan tage det. Her. Den lå i jorden ved siden af hende, og den er for stor til hende. Den passer nok bedre til en voksen.|Liv. Então é isso que está escrito. Entalhei fundo, para a chuva não levar. Tome. Estava na terra ao lado dela, e é grande demais para ela. Deve servir melhor em gente grande.
Tegn huset i stedet|Desenhe a casa em vez disso
Med døren åben. Ja. Dem, der kan læse, må spørge, og dem, der ikke kan, forstår det godt. Her. Den lå i jorden ved siden af hende. Jeg tror, at nogen ville have givet hende den.|Com a porta aberta. Sim. Quem sabe ler vai ter que perguntar, e quem não sabe vai entender. Tome. Estava na terra ao lado dela. Acho que alguém queria dar isso a ela.
Stå stille. Du skræmmer dem.|Não se mexa. Você está assustando eles.
Jeg fodrer ravnene. De har spist det, der var værre.|Eu alimento os corvos. Eles já comeram coisa pior.
Den siger det stadig. Men nu siger den det til mig om morgenen, og så er det næsten rart.|Ele ainda diz. Mas agora diz para mim de manhã, e aí é quase bom.
Bødlen fodrede dem også. Det var det eneste pæne, nogen sagde om ham.|O carrasco também os alimentava. Era a única coisa boa que diziam dele.
Ravnen, der kan et ord|O corvo que sabe uma palavra
Jeg havde en ravn, der kunne sige “ja”. Ikke andet. Man kunne spørge den om hvad som helst.|Eu tinha um corvo que sabia dizer “sim”. Mais nada. Dava para perguntar qualquer coisa a ele.
Folk gik helt herop for at spørge. Så begyndte de at hænge folk for det, den svarede.|As pessoas subiam até aqui para perguntar. Depois começaram a enforcar gente pelo que ele respondia.
Nu er den fløjet. Den slår sig ned, hvor nogen har spurgt den om noget. Find ud af, hvor den er.|Agora ele voou. Ele pousa onde alguém lhe perguntou alguma coisa. Descubra onde ele está.
Den mister fjer, når den er ked af det. Følg dem.|Ele perde penas quando está triste. Siga-as.
Nej. Det er også bare en fugl.|Não. Afinal, é só um pássaro.
Den kommer ikke, når jeg kalder. Det har den aldrig gjort.|Ele não vem quando chamo. Nunca veio.
Følg fjerene fra ravnen|Siga as penas do corvo
Sorte fjer, én ad gangen. De ligger, som om nogen har lagt dem.|Penas pretas, uma de cada vez. Parece que alguém as colocou ali.
Fjerene holder op ved et reb, der er skåret over.|As penas terminam junto a uma corda cortada.
Hende, der spurgte|A que perguntou
Fæld hende, der har fanget ravnen|Derrote aquela que prendeu o corvo
Fortæl Birk, at ravnen er fri|Diga a Birk que o corvo está livre
Den kom hjem før dig. Den sidder deroppe og siger det igen.|Ele voltou para casa antes de você. Está lá em cima dizendo de novo.
Hvad spurgte hun den om, hende i tågen?|O que ela perguntou, a da névoa?
Om han var uskyldig|Se ele era inocente
Og den sagde ja. Selvfølgelig gjorde den det. Den siger altid ja. Men jeg kendte ham, og den havde ret. Tag det her. Det var hans, og nu ved vi, at det er ærligt.|E ele disse que sim. Claro que disse. Ele sempre diz sim. Mas eu o conhecia, e o corvo tinha razão. Leve isto. Era dele, e agora sabemos que é honesto.
Det vil du ikke vide|Você não quer saber
Nej. Det vil jeg nok ikke. Tak for det. Tag det her. Jeg har haft det i lommen så længe, at jeg har glemt, hvem det var fra.|Não. Acho que não quero. Obrigado por isso. Leve isto. Está no meu bolso há tanto tempo que esqueci de quem era.
På Galgebakken hængte de dem, der sagde, at nogen havde svaret. Den yngste hed Liv.|Na Colina das Forcas enforcavam quem dizia que alguém tinha respondido. A mais nova se chamava Liv.
Et koldt fyrfad|Um braseiro frio
Et bur|Uma gaiola
Tågen viger for ilden|A névoa recua diante do fogo
De døde kan ikke gemme sig, hvor det brænder. Der er et fyrfad ved hvert sted|Os mortos não podem se esconder onde há fogo. Há um braseiro em cada lugar
Hele bakken brænder|A colina inteira arde
Tågen letter. Nu kan alle se, hvad der er sket her|A névoa se desfaz. Agora todos podem ver o que aconteceu aqui
Kom frem!|Apareçam!
Er det min tur?|É a minha vez?
En stemme i buret|Uma voz na gaiola
Tak. Jeg havde talt til fire hundrede. Der står en kiste, som bødlen glemte. Jeg har kigget på den hele tiden.|Eu já tinha contado até quatrocentos. Há um baú que o carrasco esqueceu. Fiquei olhando para ele o tempo todo.
Ravnene letter|Os corvos levantam voo
Der ligger nogen under dem. Gå udenom, eller gør dig klar|Há alguém embaixo deles. Dê a volta ou prepare-se
Ravne, bure og kolde fyrfade i tågen|Corvos, gaiolas e braseiros frios na névoa
Rebets krumning|A curva da corda
Silas|Silas
Kræmmer|Mascate
Den sidste mønt|A última moeda
Timeglasset uden bund|A Ampulheta sem fundo
Støvler, der har gået for langt|Botas que andaram demais
Kappen med de mange lommer|O Casaco de muitos bolsos
Handsker med en hånd for meget|Luvas com uma mão a mais
Hatten, der hilser|O Chapéu que cumprimenta
Lygten, der ikke var til salg|A Lanterna que não estava à venda
Blodets kvittering|O Recibo de sangue
Når du samler guld op, springer mønterne videre og rammer op til tre fjender.|Quando você pega ouro, as moedas saltam e atingem até três inimigos.
Hver tolvte fjende, du fælder, gør alle dine evner klar igen.|A cada doze inimigos que você mata, todas as suas habilidades são recarregadas.
Jo længere du løber uden at stoppe, jo hårdere rammer dit næste slag. Op til tre gange så hårdt.|Quanto mais você corre sem parar, mais forte é o seu próximo golpe. Até três vezes mais forte.
Hver anden eliksir, du drikker, er der stadig noget i flasken. Den bliver ikke brugt op.|A cada duas poções que você bebe, uma ainda tem algo no frasco. Ela não é gasta.
En hånd, ingen kan se, slår hvert andet sekund den svageste fjende tæt på dig.|Uma mão que ninguém vê golpeia a cada dois segundos o inimigo mais fraco perto de você.
Fjender, der får øje på dig, hilser først. De står stille et øjeblik. Bosser hilser ikke.|Os inimigos que veem você cumprimentam primeiro. Eles ficam parados por um instante. Os chefes não cumprimentam.
En lille lygte svæver efter dig. Fjender i dens lys tager 20 % mere skade.|Uma pequena lanterna flutua atrás de você. Inimigos na luz dela sofrem 20% mais dano.
Har du ikke mana nok til en evne, betaler du resten med lidt af dit liv.|Se faltar mana para uma habilidade, você paga o resto com um pouco da sua vida.
Godt, du kom. Jeg var ved at pakke.|Que bom que você veio. Eu já ia guardar tudo.
Jeg kommer ikke tit, og jeg har aldrig mere end én ting med. Til gengæld finder du den ikke andre steder.|Não venho muito, e nunca trago mais de uma coisa. Mas você não vai encontrá-la em nenhum outro lugar.
Så mødes vi igen. Vognen er tom, på nær én ting.|Então nos encontramos de novo. A carroça está vazia, menos por uma coisa.
Jeg gemte den til dig. Der var andre, der spurgte.|Guardei para você. Outros perguntaram.
Vent, til de er væk. Jeg handler ikke i larm.|Espere eles irem embora. Não faço negócio no meio do barulho.
Pas godt på den. Der kommer ikke en til.|Cuide bem disso. Não vai haver outro igual.
Som du vil. Så finder jeg noget andet til næste gang.|Como quiser. Vou achar outra coisa para a próxima vez.
Jeg har ikke mere. Sådan er det at have én ting.|Não tenho mais nada. É assim quando se tem uma coisa só.
Vi ses på en anden vej. Jeg ved ikke hvilken.|A gente se vê em outra estrada. Não sei qual.
Der går en rundt og ligner mig. Han har for mange tænder.|Tem um por aí que se parece comigo. Ele tem dentes demais.
Jeg bliver her lidt endnu. Hent dit guld, hvis du mangler noget.|Vou ficar mais um pouco. Vá buscar o seu ouro, se faltar.
Den løber ingen steder. Det gør jeg, men ikke i dag.|Isso não vai fugir. Eu vou, mas não hoje.
Se, hvad han har med|Ver o que ele trouxe
Find noget andet til næste gang|Ache outra coisa para a próxima vez
Du hører en lille klokke|Você ouve um sininho
En kræmmer holder ved vejen et sted i landet|Um mascate parou à beira da estrada em algum lugar desta terra
På kredit|Fiado
Forfra|De novo
Der er mere i den|Ainda tem mais
Ridset i væggen: "Vandet taler højere end os. Her kan ingen høre, at vi er her."|Riscado na parede: "A água fala mais alto que nós. Aqui ninguém consegue ouvir que estamos aqui."
Ridset i væggen: "Vi var ni, da jeg huggede den første dør. Vi lukkede den efter os og sov hele natten."|Riscado na parede: "Éramos nove quando talhei a primeira porta. Nós a fechamos e dormimos a noite toda."
Ridset i væggen: "Den finder dem, der er alene. Derfor hugger jeg aldrig et rum til kun én."|Riscado na parede: "Ela encontra quem está só. Por isso nunca talho uma sala para uma pessoa só."
Ridset i væggen: "Min datter spørger, hvorfor vi altid bor bag vand. Jeg siger, at vi er fisk."|Riscado na parede: "Minha filha pergunta por que sempre moramos atrás da água. Eu digo que somos peixes."
Ridset i væggen: "Drik af kilden. Den var her før dørene, og den er her, når vi er væk."|Riscado na parede: "Beba da fonte. Ela estava aqui antes das portas e vai estar aqui quando não estivermos mais."
Ridset i væggen: "Vi er syv nu. Anders gik ud for at høre, om det var holdt op."|Riscado na parede: "Agora somos sete. Anders saiu para ouvir se tinha parado."
Ridset i væggen: "Hun hugger selv døre nu. Hendes er pænere end mine."|Riscado na parede: "Agora ela talha as próprias portas. As dela são mais bonitas que as minhas."
Ridset i væggen: "I nat sagde vandet mit navn. Jeg svarede ikke."|Riscado na parede: "Esta noite a água disse meu nome. Eu não respondi."
Ridset i væggen: "Jeg bliver her. Hun tog hammeren med. To døre endnu, sagde hun."|Riscado na parede: "Eu fico aqui. Ela levou o martelo. Mais duas portas, disse ela."
Ridset i væggen: "Far. Det her er den sidste. Der er ingen tilbage at gemme, så den er til dig, der fandt den."|Riscado na parede: "Pai. Esta é a última. Não há mais ninguém para esconder, então ela é para você que a encontrou."
Du fandt en hemmelig dør|Você encontrou uma porta secreta
Den stod bag vandet hele tiden|Ela esteve atrás da água o tempo todo
Rummet bag vandet|A sala atrás da água
Se dig omkring|Olhe ao redor
Gå op igen, når du er klar|Suba de novo quando quiser
Du drak af kilden|Você bebeu da fonte
+1 % liv for altid|+1% de vida para sempre
Liv og mana er fyldt|Vida e mana cheias
Du har fundet alle ti døre|Você encontrou as dez portas
Nu er der ingen, der gemmer sig mere|Agora ninguém mais se esconde
Rum bag vandfald|Salas atrás das cachoeiras
Klokken kaldte dig tilbage. Den kalder altid to gange.|O sino chamou você de volta. Ele sempre chama duas vezes.
Du faldt på mit gulv. Stenene husker din vægt.|Você caiu no meu chão. As pedras se lembram do seu peso.
Igen? Brødrene har allerede redt et leje til dig.|De novo? Os irmãos já prepararam um leito para você.
Du lukkede mine øjne. Klokken åbnede dem igen.|Você fechou meus olhos. O sino os abriu de novo.
Jeg har været død. Der var stille. Giv mig det igen.|Eu estive morto. Havia silêncio. Devolva-o para mim.
Tilbage på ambolten. Godt. Jeg var ikke færdig med at hamre.|De volta à bigorna. Bom. Eu não tinha terminado de martelar.
Jeg har lige fejet din aske op. Nu skal jeg til det igen.|Eu tinha acabado de varrer suas cinzas. Agora vou ter que varrer de novo.
Blødt jern kommer altid igen. Det lærer bare aldrig noget.|O ferro mole sempre volta. Só que nunca aprende.
Du slukkede mig. Men gløder kan man altid puste liv i.|Você me apagou. Mas brasas sempre podem ser reacesas.
Du slog mig i stykker. Hvem tror du er bedst til at smede ting sammen?|Você me fez em pedaços. Quem você acha que é o melhor em juntar as coisas na forja?
Du kom tilbage. Du tror, det var din egen idé.|Você voltou. Acha que a ideia foi sua.
Dit hjerte tav næsten sidst. Jeg lyttede.|Da última vez, seu coração quase se calou. Eu estava ouvindo.
Hvor mange gange vil du dø for at høre mig?|Quantas vezes você quer morrer para me ouvir?
Troede du, der blev stille? Det var bare mig, der trak vejret.|Você achou que era silêncio? Era só eu, tomando fôlego.
Du gjorde mig tavs. Så talte du selv, og jeg lånte din stemme.|Você me calou. Depois você falou, e eu peguei sua voz emprestada.
Havet gav dig tilbage. Det plejer at beholde, hvad det får.|O mar devolveu você. Ele costuma ficar com o que recebe.
Du har stadig vand i lungerne. Jeg kan høre det.|Você ainda tem água nos pulmões. Eu consigo ouvir.
Sig dit navn denne gang. Sidst nåede jeg kun at høre bobler.|Diga seu nome desta vez. Da última, só ouvi bolhas.
Du tog min krone. Tidevandet lagde den på mit hoved igen.|Você tirou minha coroa. A maré a pôs de volta na minha cabeça.
Jeg lå så stille på bunden. Så hørte jeg dine skridt.|Eu estava tão quieta no fundo. Então ouvi seus passos.
"Der er du igen. Pladsen er stadig varm."|"Aí está você de novo. O lugar ainda está quente."
"Du holdt op med at trække vejret. Jeg talte sekunderne."|"Você parou de respirar. Eu contei os segundos."
"Jeg hørte dig falde. Jeg hører det stadig."|"Eu ouvi você cair. Ainda ouço."
"Den stilhed, du gav mig, var ikke tom."|"O silêncio que você me deu não estava vazio."
"Jeg har lært dine skridt udenad."|"Aprendi seus passos de cor."
Den kan lugte, at du er kommet igen. Æggene begynder at rokke.|Ela sente pelo cheiro que você voltou. Os ovos começam a balançar.
Den slikker på gulvet dér, hvor du faldt.|Ela lambe o chão onde você caiu.
Et nyt kuld er klækket. Ungerne ved godt, hvem du er.|Uma nova ninhada nasceu. Os filhotes sabem muito bem quem você é.
Den går i en bue om dig. Den har lært noget.|Ela dá a volta em você de longe. Aprendeu alguma coisa.
Jeg gav dig en grav ved siden af min. Du gik bare fra den.|Eu lhe dei um túmulo ao lado do meu. Você simplesmente foi embora.
Knæl denne gang. Det er kortere vej ned.|Ajoelhe-se desta vez. A queda é mais curta.
Du lagde mig ned. Jeg har aldrig kunnet ligge stille.|Você me deitou. Eu nunca soube ficar quieto.
Låget igen! Får en konge da aldrig ro?|A tampa de novo! Um rei nunca tem paz?
Du døde. Jeg blev stående. Hvem af os er så skyggen?|Você morreu. Eu continuei de pé. Então qual de nós é a sombra?
Jeg har øvet mig på dit fald. Vis mig det igen.|Eu ensaiei a sua queda. Mostre de novo.
Så længe du står i lyset, står jeg her.|Enquanto você estiver na luz, eu estarei aqui.
Du slog dig selv ihjel. Mærkede du det slet ikke?|Foi a sua própria vida que você tirou. Não sentiu mesmo nada?
Du faldt. Jeg bærer også dig, hvis jeg skal.|Você caiu. Eu carrego você também, se for preciso.
Jeg ville ikke ramme dig. Klokken er så tung.|Eu não queria acertar você. O sino é tão pesado.
Jeg fik den sat. Så begyndte den at ringe igen.|Consegui largá-lo. Então ele voltou a tocar.
Mine skuldre husker vægten. De rejste mig op.|Meus ombros se lembram do peso. Eles me ergueram.
Dit blod løb ned til den. Den har sovet lettere siden.|Seu sangue escorreu até ela. Desde então, ela dorme mais leve.
Den kender din varme nu. Den var vågen, før du kom.|Ela já conhece o seu calor. Estava acordada antes de você chegar.
Du fældede den. Stubben skød igen.|Você a derrubou. O toco brotou de novo.
Rødder glemmer ikke. De vokser bare udenom.|Raízes não esquecem. Só crescem em volta.
Der sidder stadig lidt af dig på min hånd. Det er størknet.|Ainda há um pouco de você na minha mão. Já endureceu.
Er du ikke kølet af endnu? Det er jeg heller ikke.|Você ainda não esfriou? Nem eu.
Jeg var kold. Det var rart. Hvem tændte op under mig?|Eu estava frio. Era bom. Quem acendeu o fogo embaixo de mim?
Du knuste mig. Stykkerne flød bare sammen igen.|Você me despedaçou. Os pedaços se fundiram de novo.
Du gik over bord sidst. Billetten gælder ikke til hjemturen.|Da última vez você caiu no mar. A passagem não inclui a volta.
Jeg har skrevet dig i bogen. Endnu en tur, og stadig ingen mønt.|Você está no meu livro. Mais uma viagem, e ainda nenhuma moeda.
Du sænkede mig. Det har havet også prøvet.|Você me afundou. O mar também já tentou.
Et skib uden hav kan ikke gå ned. Det kan kaptajnen heller ikke.|Um navio sem mar não pode afundar. O capitão também não.
Den slikker sig om munden. Den husker, hvordan du smager.|Ele lambe os beiços. Ele se lembra do seu gosto.
Den har ikke travlt. Den ved, hvordan det gik sidst.|Ele não tem pressa. Sabe como terminou da última vez.
Den bærer et ar, hvor du ramte. Den viser det frem.|Ele tem uma cicatriz onde você acertou. Ele a mostra a você.
Den knurrede, før du var inde. Den kender dine skridt.|Ele rosnou antes de você entrar. Conhece os seus passos.
Solen gik ned over dig. Hvem gav dig lov til at stå op igen?|O sol se pôs sobre você. Quem lhe deu permissão para nascer de novo?
Sandet havde allerede skjult dit navn.|A areia já tinha coberto o seu nome.
Solen går ned hver aften. Og hver morgen står jeg op.|O sol se põe toda tarde. E toda manhã eu me levanto.
Du skylder mig en død. Jeg tager told af alt.|Você me deve uma morte. Eu cobro imposto de tudo.
Der gror noget nu, hvor du faldt.|Agora cresce alguma coisa onde você caiu.
Kommer du efter dit blod? Det har skoven drukket.|Veio buscar o seu sangue? A floresta já bebeu.
Du huggede mig om. Jeg talte ringene, mens jeg ventede.|Você me derrubou. Contei meus anéis enquanto esperava.
Træer falder. Skoven bliver stående.|Árvores caem. A floresta continua de pé.
En stamgæst! Jeg har ikke engang nået at tørre din plads af.|Freguesia fiel! Nem deu tempo de limpar o seu lugar.
Du gik uden at betale sidst. Nå nej. Du blev båret ud.|Da última vez você saiu sem pagar. Ah, não. Carregaram você para fora.
Du smed værten ud af hans egen kro! Det koster en omgang.|Você expulsou o dono da própria estalagem! Isso vai lhe custar uma rodada.
Jeg sagde jo, at vi aldrig lukker.|Eu avisei que nós nunca fechamos.
Du gik i stykker i den forkerte toneart. Vi tager den forfra.|Você se quebrou no tom errado. Vamos do começo.
Jeg har gemt lyden af dig. Den mangler en slutning.|Guardei o seu som. Falta um final.
Du knuste mig. Nu synger hvert skår for sig selv.|Você me estilhaçou. Agora cada caco canta sozinho.
Et ekko kommer altid tilbage.|Um eco sempre volta.
Referatet fra sidst: Den fremmede døde. Er der indvendinger?|Ata da última reunião: o forasteiro morreu. Alguma objeção?
Du er på dagsordenen igen. Sagen er hurtig at behandle.|Você está na pauta de novo. O assunto se resolve rápido.
Jeg er genvalgt. Der var ingen andre, der stillede op.|Fui reeleito. Ninguém mais se candidatou.
Én stemte for min død. Vi tæller om.|Um voto a favor da minha morte. Vamos recontar.
Du fik lov at dø. Hvorfor kom du tilbage?|Você teve permissão para morrer. Por que voltou?
Klokken slog for dig sidst. Hørte du det?|Da última vez, o sino tocou por você. Você ouviu?
Du gav mig ro. Så ringede de igen.|Você me deu descanso. Então tocaram de novo.
Det var næsten forbi. Næsten er det værste ord, jeg kender.|Estava quase acabado. Quase é a pior palavra que conheço.
Jeg drak, hvad du spildte. Har du mere med?|Bebi o que você derramou. Trouxe mais?
Du blev til jord et øjeblik. Det klædte dig.|Por um momento você foi terra. Combinou com você.
Du skar stammen over. Roden mærkede ingenting.|Você cortou o tronco. A raiz não sentiu nada.
Du lagde mig i jorden. Hvor troede du, jeg kom fra?|Você me pôs na terra. De onde achou que eu vinha?
Dér er det, der manglede! Det løb bare fra gryden.|Aí está o que faltava! Só tinha fugido da panela.
Du var for sej sidst. Du skal koge længere.|Da última vez, sua carne ficou dura. Precisa ferver mais.
Du væltede min gryde! Nu må jeg begynde forfra!|Você derrubou minha panela! Agora tenho que recomeçar!
Jeg faldt selv i suppen. Der manglede salt.|Eu mesmo caí na sopa. Faltava sal.
Er du her igen? Rebet er langt nok til to.|Você de novo? A corda dá para dois.
Du faldt helt til jorden. Du er heldig.|Você caiu até o chão. Que sorte a sua.
Du skar mig ned. Nogen bandt knuden igen.|Você me soltou. Alguém deu o nó de novo.
Jeg rørte jorden et øjeblik. Den var blød.|Toquei o chão por um momento. Era macio.
Dit lys gik ud sidst. Det blev ikke engang mørkere.|Da última vez, sua luz se apagou. Nem ficou mais escuro.
Du brænder igen. Det går over.|Você arde de novo. Isso passa.
Man kan ikke slukke en sol, der allerede er gået ud.|Não se pode apagar um sol que já se extinguiu.
Du bar lys herned sidst. Jeg spiste det.|Da última vez, você trouxe luz aqui para baixo. Eu a comi.
Du knækkede sidst. Så må vi hamre dig en gang til.|Da última vez, você se quebrou. Então vamos martelar você de novo.
Samme jern, samme revne. Jeg ved, hvor jeg skal slå.|O mesmo ferro, a mesma rachadura. Sei onde bater.
Godt slag, det sidste. Jeg har rettet bulen ud.|Bom golpe, aquele último. Já desamassei o estrago.
En god hammer overlever sin smed. Jeg er begge dele.|Um bom martelo sobrevive ao seu ferreiro. Eu sou os dois.
Du holdt op med at kæmpe imod vandet. Det var smukt.|Você parou de lutar contra a água. Foi lindo.
Der er plads til dig hernede. Det sagde jeg også sidst.|Há lugar para você aqui embaixo. Eu já disse isso da última vez.
Du lod mig drive op til lyset. Havet hentede mig hjem.|Você me deixou subir até a luz. O mar me trouxe para casa.
Jeg er druknet før. Man vænner sig til det.|Já me afoguei antes. A gente se acostuma.
Du var her for lidt siden. Klokken var også tolv dengang.|Você esteve aqui há pouco. Também era meia-noite.
Jeg har skrevet dig i vagtbogen. Fundet død klokken tolv.|Anotei você no livro da ronda. Morte constatada à meia-noite.
Min vagt var slut. Så blev klokken tolv igen.|Minha ronda tinha acabado. Então deu meia-noite de novo.
Jeg faldt på min post. Ingen kom for at afløse mig.|Caí no meu posto. Ninguém veio me render.
Jeg gemte dig så fint i isen. Hvem lukkede dig ud?|Eu guardei você tão bem no gelo. Quem deixou você sair?
Du rystede så smukt sidst.|Da última vez, você tremia tão bonito.
Du smeltede mig. Det blev vinter igen.|Você me derreteu. O inverno voltou.
Din varme sidder i mig endnu. Tag den tilbage.|Seu calor ainda está em mim. Leve-o de volta.
Du skreg en ren tone sidst. Jeg har ledt efter den siden.|Da última vez, você gritou uma nota pura. Eu a procuro desde então.
Et vers til? Det ender ligesom det forrige.|Mais um verso? Termina como o anterior.
Du knuste noget, der var knust i forvejen.|Você quebrou algo que já estava quebrado.
Du glemte et skår. Det var nok.|Você esqueceu um caco. Foi o bastante.
Du gik på grund sidst. Jeg har tændt et lys mere.|Da última vez, você encalhou. Acendi mais uma luz.
Jeg mistede dig af syne. Nu har jeg dig på kursen igen.|Perdi você de vista. Agora está de volta ao rumo.
Du slukkede mit lys. Så lå skibene i mørke og kaldte.|Você apagou minha luz. Então os navios chamaram no escuro.
Jeg kom selv i havn. Der var ingen på kajen.|Eu também cheguei ao porto. Não havia ninguém no cais.
Den kommer op samme sted som sidst. Dér smagte det godt.|Ele sobe no mesmo lugar da última vez. Ali estava gostoso.
Dybt nede bliver der gnavet i noget, du tabte.|Lá no fundo, algo rói uma coisa que você perdeu.
Du flækkede den. Den har brugt tiden på at gro sammen.|Você o partiu. Ele usou o tempo para se juntar de novo.
Planken under dig giver sig. Den har ikke glemt dine skridt.|A tábua cede sob você. Ele não esqueceu os seus passos.
Var du ikke død? Var du ikke død?|Você não tinha morrido? Você não tinha morrido?
Drømte du om mig? Hvordan endte det?|Você sonhou comigo? Como terminou?
Slukkede du mig? Hvem tændte mig så?|Foi você que me apagou? Então quem me acendeu?
Hvor var jeg henne? Hvor var jeg henne?|Onde eu estava? Onde eu estava?
Der er kommet en lygte mere i den. Den lyser i din farve.|Há mais uma lanterna dentro dela. Brilha na sua cor.
Låget står på klem. Den har gemt plads til dig.|A tampa está entreaberta. Ela guardou lugar para você.
En ny kande har åbnet sit låg. Den læner sig mod dig.|Uma nova jarra abriu a tampa. Ela se inclina na sua direção.
Den er sulten igen. Det var den også, da den faldt.|Está com fome de novo. Também estava quando caiu.
Himmeldanser|Dançarino Celeste
Lysulven|O Lobo de Luz
Himmelvæveren|A Tecelã do Céu
Lysulven er i din samling|O Lobo de Luz está na sua coleção
Himmelvæveren er i din samling|A Tecelã do Céu está na sua coleção
Den løber hen over himlen hele året. I nat løber den her.|Ele corre pelo céu o ano inteiro. Esta noite, corre aqui.
Hun væver lyset på himlen. I nat tabte hun en tråd.|Ela tece a luz do céu. Esta noite, deixou cair um fio.
Fæld et væsen, der kun kommer i nordlys|Derrote uma criatura que só aparece com a aurora boreal
Noget danser i nordlyset|Algo dança na aurora boreal
De gør intet, før du kommer for tæt på|Eles não fazem nada até você chegar perto demais
Noget er trådt ud af nordlyset|Algo saiu da aurora boreal
Det står på kortet og går, når lyset går|Está no mapa e vai embora com a luz
Dansen er forbi|A dança acabou
De efterlod noget i sneen|Eles deixaram algo na neve
Set ved {0}, kun i nordlys|Visto perto de {0}, só com a aurora boreal
Dig har jeg allerede streget ud. Læg dig ned igen.|Seu nome eu já risquei. Deite-se de novo.
Rebet passede dig godt. Jeg har gemt det.|A corda lhe caiu bem. Eu a guardei.
Du fældede mig. Dommen står stadig ved magt.|Você me derrubou. A sentença continua valendo.
Øksen har fået et hak efter dig. Den glemmer ikke.|O machado tem uma marca sua. Ele não esquece.
Jake|Jake
Gogge|Gogge
Træner|Treinando
En tung sten|Uma pedra pesada
Ingen har løftet den|Ninguém a levantou
Seks.|Seis.
Syv.|Sete.
Otte.|Oito.
En.|Um.
To.|Dois.
To en halv.|Dois e meio.
Brok, har du et øjeblik?|Brok, tem um minuto?
Sæt mig ned.|Me ponham no chão.
Jernet bliver koldt, mens I leger.|O ferro esfria enquanto vocês brincam.
Ikke nu igen.|De novo, não.
Han har taget på.|Ele engordou.
Det er forklædet.|É o avental.
Den har vi prøvet at løfte i to år.|Faz dois anos que tentamos levantar essa.
Den sad løs. Det var os, der løsnede den.|Estava solta. Fomos nós que a soltamos.
Med én hånd.|Com uma mão só.
Jeg så det ikke. Så tæller det ikke.|Eu não vi. Então não conta.
Gør det igen.|Faz de novo.
Nej. Lad være.|Não. Melhor não.
Var det ikke otte før?|Não era oito antes?
Jeg tæller kun de pæne.|Só conto as bonitas.
Hvor mange var det?|Quantas foram?
Otte. Det er altid otte.|Oito. São sempre oito.
Nu er det din tur.|Agora é a sua vez.
Jeg har lige talt. Det er også hårdt.|Acabei de contar. Isso também cansa.
Er den ikke lidt let?|Não está meio leve?
Sig det igen, når du har fået luft.|Fala isso de novo quando recuperar o fôlego.
Jeg løfter den højest.|Eu levanto mais alto.
Du starter også højest oppe.|Você também começa mais alto.
Grenen er tungere i dag.|O galho está mais pesado hoje.
Det er, fordi den er våd.|É porque está molhado.
Er tønden tom?|O barril está vazio?
Den var fuld, da vi begyndte.|Estava cheio quando começamos.
Ved Brok, at vi har lånt hans ambolt?|O Brok sabe que pegamos a bigorna dele emprestada?
Han ved, at den er væk.|Ele sabe que ela sumiu.
Nu mangler vi kun noget tungere.|Agora só falta algo mais pesado.
Kig ikke på Brok. Han kan mærke det.|Não olha para o Brok. Ele sente.
Kort vej op. Det kalder jeg teknik.|Caminho curto até em cima. Eu chamo isso de técnica.
Gogge tæller, og jeg løfter. Det passer os begge bedst.|Gogge conta e eu levanto. É melhor para nós dois.
En mere. Der er altid en mere.|Mais uma. Sempre tem mais uma.
Jeg kan se helt til klostret herfra. Jake tager mit ord for det.|Daqui eu enxergo até o mosteiro. O Jake acredita na minha palavra.
Formen er i orden. Det er tallene, der driller.|A forma está boa. Os números é que atrapalham.
Vil du tælle? Du skal bare stoppe ved otte.|Quer contar? É só parar no oito.
Jake og Gogge|Jake e Gogge`};
