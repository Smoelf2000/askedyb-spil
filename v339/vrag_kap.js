/* DREADKNELL del 2, akt 4: Den lange ebbe. Kapitlerne j1 til j6, valget om Lodsens bog, opgaverne og de tre folk på Vragkysten: Eskild, Dorthea og Børge. Landet står i vrag.js og bosserne i vrag_lods.js.
   Svaret taler altid sandt, og det siger aldrig det hele. Lytteren er ikke død i nogen af slutningerne.
   vk på et kapitel: flere stemmer end den ene, spillet selv har plads til. under: [[hvem, tekst], ...] pr. gang man har rørt ved noget. foer: linjer før slutordene (end). efter: linjer efter dem. hvem er et navn i PPL eller '' for fortælleren. */
del2Med(()=>{
  const v=k=>(H&&H.ch||{})[k];
  Object.assign(PPL,{maren:{n:'Maren',look:'witch',tint:[.12,.36,.42,.8]},torleif:{n:'Bådsmand Torleif',look:'druknet'}});
  del2Historie(
  {id:'j1',n:'Klokken, der svarede',a:'camp',f:0,akt:4,go:'Tal med Edda i lejren',type:'talk',who:'edda',
    get say(){return(v('m9')==='knus'?'Der er ingen knebel i vores klokke. I aftes ringede det alligevel.':'Vi ringede i aftes, som vi plejer. Da rebet hang stille, blev det ved med at ringe.')+'\n'+this.say0},
    say0:'Hør. Tre slag, og så ét. Det kommer ude fra havet, og der hænger ingen klokke derude. Ysras klokke ligger på bunden, og den klinger dybere.\nMaren var nede ved vandet i morges. Der var ikke noget vand.',
    vk:{get slut(){return[['maren',v('h6')==='krone'?'Det plejer at spørge dig hver morgen. Spurgte det i dag?':'Du gav det kronen tilbage, og det holdt sin del af aftalen. Indtil i nat.']]}},gave:{pots:3,gem:1},hvorfor:'Noget ude på havet svarer klokken.'},
  {id:'j2',n:'Hundrede stævne',a:'vragkyst',f:0,akt:4,go:'Læs de tre skibsbøger på Vragkysten',type:'touch',m:'book',s:1.5,lab:'En skibsbog',num:3,amb:3,
    vk:{under:[[['','Tæt tåge. Kaptajnen råbte og spurgte om vej. Noget svarede: Ligeud. Det passede. Der var vand nok hele vejen.']],
      [['','Styrmanden spurgte, om vi nogensinde ser land igen. Den sagde ja. Vi ser det hver dag. Vi kan bare ikke komme fra borde.']],
      [['','Ingen storm. Ingen skær. Hvorfor vender alle skibene samme vej?'],['svaret','Fire. Den ene er lille.']]]},
    end:['maren','De er ikke forlist. De er sejlet hertil. Hundrede skibe, og hvert eneste peger på klokken.\nSpørg den ikke om noget. Heller ikke for sjov.'],gave:{sp:1},hvorfor:'Skibene ved, hvem der kaldte på dem.'},
  {id:'j3',n:'Den sidste vagt',a:'vragkyst',f:0,akt:4,pl:3,go:'Fæld Bådsmand Torleif ved landgangen til Flåden',type:'bounty',k:'anker',name:'Bådsmand Torleif',mods:['sej','laenket'],sc:1.35,hp:2.8,
    vk:{foer:[['torleif','Er min vagt forbi?'],['svaret','Ja.']]},end:['torleif','Tak. Jeg har spurgt i tres år.'],gave:{item:it(3,'a')},hvorfor:'Han vogter landgangen til Flåden.'},
  {id:'j4',n:'De falske fyr',a:'flaaden',f:1,akt:4,mund:'lods',go:'Sluk de tre fyr i Flåden',type:'touch',m:'Q_fyr',s:1.05,lab:'Et falsk fyr',num:3,amb:4,
    ord:['Lad dem brænde! Der er flere på vej ind.','Jeg har fået hvert eneste skib sikkert i havn. Spørg dem selv.'],
    end:['brok','Det her er ikke støbt. Se. Der er årer i det.\nNogen har ikke hængt den klokke op. Den er groet.'],gave:{gem:2,up:1},hvorfor:'Fyrene viser flere skibe vej hertil.'},
  {id:'j5',n:'Mellem to slag',a:'flaaden',f:2,akt:4,go:'Hold ankerspillet, og hold stand, mens havet vælter ind',type:'hold',m:'vk_anker',s:1.1,lab:'Ankerspillet',sec:34,
    end:['maren','Jeg så det herfra. Havet kom ind som en mur, og så løb det ned.\nLige under klokken er der et hul, og alt vandet forsvinder i det. Et helt hav. Hvad i alverden er så tørstigt?'],gave:{item:it(3)},hvorfor:'Kun ankeret holder Flåden, når vandet kommer.'},
  {id:'j6',n:'Lodsen',a:'flaaden',f:3,akt:4,go:'Fæld Lodsen ved klokken',type:'boss',k:'lods',
    vk:{foer:[['lods','Jeg spurgte kun om én ting. Hvordan får jeg dem alle sammen sikkert i havn?\nDen løj ikke. Her ligger de. Ikke ét af dem er sunket. Var det min skyld?'],['svaret','Nej.']],
      efter:[['','Klokken falder, og havet kommer hjem. Nu går det ud og ind igen, som et hav skal. Men nede i hullet, hvor vandet løb hen, er der lys.']]},
    end:['lods','Så kunne jeg jo have ladet være.'],gave:{item:it(4)},hvorfor:'Hun leder skibene derhen, hvor klokken kalder.',
    valg:{who:'edda',n:'Lodsens bog',t:'Hun skrev det hele ned. Hvert spørgsmål og hvert svar, hundrede skibe.\nDer sidder folk i hele landet og venter på at vide det. Nogle af svarene er slemme.',o:[
      ['Læs bogen højt ved bålet','laest','Det tager tre aftener. Nogle går, før du er færdig. Den fjerde aften er der færre lys i vinduerne, for der er ingen, de skal vise hjem mere. Senere hilser fremmede på dig ude i landene og siger tak.\nTak fra hundrede huse: +10 % liv og +15 % guld for altid.',{hpp:10,gf:15}],
      ['Lad havet få bogen','sunket','Den synker langsomt. Hjemme siger du, at der ikke stod noget. Edda kan høre, når folk lyver. Hun nikker alligevel. Lysene i vinduerne bliver ved med at brænde.\nDet, du bærer alene: +10 % skade og +3 % kritisk chance for altid.',{ed:10,crit:3}]]}});
  KENDT.splice(KENDT.length-1,0,['j1','En klokke ude på havet svarer lejrens. Den slår tre slag og så ét.','Edda'],['j2','Den, der svarer, taler sandt. Skibene fik præcis det, de spurgte om.','Skibsbøgerne'],['j4','Klokken på havet er ikke støbt. Der er årer i den. Den er groet.','Brok'],['j6','Havet løb ned i et hul under klokken. Nede i hullet er der lys.','Maren']);

  /* ---------- Opgaver fra lejren ---------- */
  nyeOpgaver({id:'vk1',who:'tove',open:'vragkyst',n:'Kokken fra Haabet',t:'Der går en kok rundt derude med halvdelen af en kabys på ryggen. Han hed Vilhelm, og han lavede den bedste suppe på kysten.\nHan ville ikke have brudt sig om at se sig selv sådan. Gør det hurtigt.',type:'bounty',a:'vragkyst',f:0,k:'vk_mand',name:'Kok Vilhelm',mods:['sej','ild'],sc:1.1,hp:3.4,go:'Fæld Kok Vilhelm på Vragkysten',r:{item:it(3),gold:260},d:'Han havde en grydeske i støvlen. Den hænger over min dør nu.'},
    {id:'vk2',who:'ylva',open:'vragkyst',n:'Grå guld',t:'Der ligger en hval på Vragkysten, og inde i den ligger der noget, der dufter så godt, at konger har solgt slotte for det.\nDet ser forfærdeligt ud. Tag alt det, du kan finde. Hold vejret imens.',type:'touch',a:'hval',f:0,m:'Q_vifte',s:1.1,lab:'En klump ambra',go:'Find ambra i Hvalens bug',num:3,amb:3,r:{gem:2,item:it(2,'m')},d:'Puha. Ja. Det er den ægte vare. Du skal bade, før du går hen til de andre.'});
  Object.assign(BOSSORD,{lods:['Vandet er kommet tilbage! Min bror står i det til livet og griner.','Hundrede skibe. Og hun kendte dem alle ved navn.'],vk_orm:['Spiste den et helt skib? Hvad gjorde den af sømmene?']});

  /* ---------- Folkene på Vragkysten ---------- */
  landFolk('vragkyst',
    {id:'eskild',n:'Eskild',look:'cult',tint:[.3,.42,.5,.7],ved:fp('vragkyst',262,184),ting:[['baad',-2.2,-1.5,.8,1],['toende',1.6,-1.1,.9,1],['lygte',1.3,.9,1,1]],
      hej:'Du har tørre støvler på! Kommer du oppe fra land?',
      ord:['Kaptajnen sagde, at jeg skulle blive ved skibet. Så det gør jeg.'],
      efter:['Sand. Rigtigt sand, der er varmt. Det havde jeg glemt.','Jeg er stadig tolv. Men i morges havde jeg fået en bumse!','Er der andre børn der, hvor du bor? Hvad leger de?'],
      q:{id:'l_vk_eskild',n:'Tolv år',t:'Jeg spurgte engang, hvor længe man er tolv. Det var bare for sjov. Der var en, der svarede: "Så længe du bliver her."\nDet er tres år siden. De andre blev gamle, og jeg vaskede dækket.\nJeg tror godt, jeg må gå nu. Men jeg har ikke gået på land i så lang tid. Går du med?',
        ja:'Jeg skal bare have min pibe! Den ligger i kisten. Så går vi.',nej:'Det gør ikke noget. Jeg er her jo i morgen også.',imens:'Er du klar? Jeg har aldrig været mere klar.',
        d:'Mine fødder er tunge! Mærk selv. Er det sådan, det er at blive ældre? Tag min kniv. Kaptajnen sagde, at jeg fik den, når jeg blev stor.',r:{item:it(3,'w')},
        trin:[{k:'find',ved:[fp('vragkyst',232,226)],m:'chest',s:.9,lab:'En skibskiste',amb:3,go:'Hent Eskilds pibe i skibskisten',ord:['En fløjte af ben, og et stykke papir med tolv streger på. Under dem står der: igen, igen, igen.']},
          {k:'foelg',ved:fp('vragkyst',112,168),go:'Følg Eskild op på land',bag:[.4,.75],amb:3,bange:'Der kommer nogen! Jeg løber ikke. Jeg står bare meget stille!',snak:['Det dér er Haabet. Og det dér er Marie. Jeg kan dem alle sammen.','Man må ikke spørge om noget heroppe, vel? Er det dét? Hov.','Det lugter af græs! Kan du lugte det?']}]}},
    {id:'dorthea',n:'Dorthea',look:'witch',tint:[.2,.2,.26,.8],ved:fp('vragkyst',452,178),ting:[['bench',-1.6,-1,1,1],['candles',.3,-1.5],['saek',1.6,-.8,.9]],
      hej:'Undskyld. Du har vel ikke set et brev? Et lille et. Med blåt lak.',
      ord:['Han skrev et brev fra hvert skib, han sejlede med. Elleve skibe. Jeg har ti breve.'],
      efter:['Nu har jeg elleve. De ligger i rækkefølge.','Jeg bliver her lidt endnu. Det er rart at sidde ved siden af hans skib.','Man kan godt være vred på en, man savner. Det går fint sammen.'],
      q:{id:'l_vk_dorthea',n:'Det ellevte brev',t:'Min mand sejlede i enogtyve år. Han skrev et brev til mig fra hvert skib, og han havde elleve skibe.\nJeg har ti breve. Det sidste skib ligger derovre, og jeg kan ikke få mig selv til at gå ind i hans kahyt.\nVil du hente det? Og læse det for mig? Mine øjne er ikke til den slags mere.',
        ja:'Skibet hedder Dorthea. Det var hans idé. Jeg syntes, det var for meget.',nej:'Nej. Det er også mange år at vente på et brev. Et par dage mere gør ikke noget.',imens:'Var der et brev? Du må gerne sige det, hvis der ikke var.',
        r:{sp:1},
        trin:[{k:'find',ved:[fp('vragkyst',560,176)],m:'book',s:1.3,lab:'Et brev med blåt lak',amb:4,go:'Find brevet i kahytten på Dorthea',ord:['"Kære Dorthea. I nat spurgte jeg, om du sidder hjemme og venter på mig. Den sagde nej. Så ved jeg det. Pas godt på dig selv."']},
          {k:'dom',go:'Læs brevet for Dorthea',t:'Du har det. Jeg kan se det på dig. Læs det for mig. Hele brevet, også hvis det er slemt.',o:[
            ['Læs hele brevet','Nej, siger den? Nej. Jeg sad ikke hjemme. Jeg var ude at lede efter ham! Hver eneste dag, i alle havne. Åh, din dumme mand. Det skulle du have spurgt om.'],
            ['Læs kun det første og det sidste','"Kære Dorthea. Pas godt på dig selv." Er det alt? Det ligner ham. Han var aldrig god til lange breve. Men du holdt en pause, dér i midten. Det gør ikke noget. Du mente det godt.']]}]}},
    {id:'boerge',n:'Børge',look:'knight',tint:[.4,.28,.16,.8],ved:fp('vragkyst',540,64),ting:[['vk_galion',-1.8,-1.2,1,1],['vk_galion',-.4,-1.9,.95,1],['vogn',2.4,-1.2,.9,1]],
      hej:'Rør ikke ved damerne! De er talt.',
      ord:['Galionsfigurer. Fireogtredive af dem. Folk giver gode penge for et ansigt.'],
      efter:['Hun står, hvor hun skal. Jeg har bundet hende. For en sikkerheds skyld.','De vender sig stadig om natten. Alle sammen samme vej. Jeg er holdt op med at rette på dem.','Jeg har tænkt på noget. Måske er de ikke til salg.'],
      q:{id:'l_vk_boerge',n:'Damen, der gik',t:'Jeg samler galionsfigurer. Saver dem af, sætter dem på række, sover godt om natten. Fireogtredive damer.\nI morges var der treogtredive, og der går spor herfra. Store spor. Jeg er skrothandler, jeg er ikke dum. Træ går ikke.\nFind hende. Og find ud af, hvem der har taget hende.',
        ja:'Hun har et blåt tørklæde og en revne i kinden. Man kan ikke tage fejl.',nej:'Nej, nej. Det er jo også bare et stykke træ. Det siger jeg også til mig selv.',imens:'Er hun fundet? Jeg har talt de andre tre gange, mens du var væk.',
        d:'Der er hun jo! En krabbe? Med min dame på ryggen? Så er det, fordi de alle sammen vil derhen. Mod den klokke. Tag det her. Det sad i hendes hånd, og jeg vil ikke have det liggende.',r:{item:it(3,'r'),gem:1},
        trin:[{k:'spor',ved:fp('vragkyst',610,112),go:'Følg sporene fra Børges galionsfigurer',ord:'Brede furer i sandet, og mellem dem et langt, lige slæb. Nogen har trukket noget tungt.',slut:'En kvinde af træ står med ryggen til. Så rejser hun sig, og der er ben under hende.'},
          {k:'jagt',her:1,f:'vk_krav',navn:'Den nye galionsfigur',mods:['sej','magnet'],sc:1.7,hp:1.6,go:'Få galionsfiguren tilbage'}]}});
  BEBOERE.eskild={n:'Eskild',sub:'Skibsdreng fra Vragkysten',look:'cult',tint:[.3,.42,.5,.8],sted:[48.4,22.4,1.4],gave:'ting',tak:'Jeg er tretten nu! Det blev jeg i går. Den her er til dig, for den er blevet for lille til mig.',ord:['Maren lærer mig at dykke. Jeg må ikke spørge hende om mere end ti ting om dagen.','Jeg har fået en seng, der ikke gynger. Det er meget svært at sove i den.','Der er en hund her! En rigtig hund!']};
});

/* ---------- Flere stemmer i et kapitel ---------- */
const vkSig=(L,t=.25)=>{for(const[w,s]of L||[])later(t,()=>tale(w?PPL[w].n:'',w,s))};
const progressVk=progress;progress=function(q,n=1){const s=qs(q.id),v=s.s===1&&q.vk&&q.vk.under;if(v)vkSig(v[s.n+n-1],.2);return progressVk(q,n)};
const completeVk=complete;complete=function(q){if(q.vk&&!qdone(q.id)){vkSig(q.vk.foer,q.type==='boss'?1.55:.28);const r=completeVk(q);vkSig(q.vk.slut||q.vk.efter,q.type==='boss'?1.65:.35);return r}return completeVk(q)};

/* ---------- Det, Svaret siger, når man kommer ----------
   Hver linje høres én gang. Den svarer på det, man lige har tænkt. */
const VKSVAR={vragkyst:'Ja.',flaaden0:'Ni. Men det er ikke det, du skulle have talt.',flaaden1:'Nej. De har ikke spist siden.',flaaden2:'Vandet kommer tilbage. Det siger ikke, hvor længe det bliver.',flaaden3:'Hun er lige foran dig.',hval0:'Den døde af tørst.'};
HOOK.push((t,d)=>{if(!H||!D2.gem)return;
  if(t==='enter'){const k=LAND[G.area]?G.area:G.area+G.f;if(VKSVAR[k]&&!(H.vkHoert=H.vkHoert||{})[k]){H.vkHoert[k]=1;later(2.2,()=>svaret(VKSVAR[k],0))}
    if(H.cls==='harpun'){if(G.area==='vragkyst'&&!H.vkHoert.hp){H.vkHoert.hp=1;later(9,()=>tale(CLS.harpun.n,'',HPVK[0]))}}}
  if(t==='boss'&&d&&d.k==='lods'&&H.cls==='harpun')later(14,()=>tale(CLS.harpun.n,'',HPVK[1]))});
const HPVK=['Det dér er min kaptajns skib. Det er mindre, end jeg husker.','Jeg spurgte også engang. Jeg har fortrudt svaret, ikke spørgsmålet.'];
/* Eskild flytter med hjem, når Lodsen er faldet, og han er fulgt på land. Han skal være der allerede, første gang lejren bygges */
const goVk=go;go=function(a,...r){const ny=D2.gem&&H&&H.del2&&a==='camp'&&H.boss&&H.boss.lods&&qdone('l_vk_eskild')&&beboerInd('eskild'),u=goVk(a,...r);if(ny)later(1.5,()=>toast('Eskild er flyttet ind','Skibsdreng fra Vragkysten','#7dffb0'),1);return u};
/* når Eskild er flyttet ind i lejren, står han ikke længere på Vragkysten */
const lfIndVk=lfInd;lfInd=function(p){return p.id==='eskild'&&typeof bor==='function'&&BEBOERE.eskild&&bor('eskild')?null:lfIndVk(p)};

/* ---------- Starterne i vinduet "Test: del 2" ---------- */
[['Begyndelsen','Klokken svarer. Tal med Edda','j1','camp',0,30],['Vragkysten','Landet, tidevandet og skibsbøgerne','j2','vragkyst',0,30],['Bådsmand Torleif','Ved landgangen til Flåden','j3','vragkyst',0,31],['Flåden','De falske fyr i Kahytterne','j4','flaaden',1,33],['Det nederste dæk','Hold ankerspillet','j5','flaaden',2,34],['Lodsen','Bossen ved Klokkens ror','j6','flaaden',3,35],['Hvalens bug','Skibsormen','j3','hval',1,32]]
  .forEach(([n,s,kap,a,f,lv])=>del2Start({akt:4,n,s,kap,a,f,lv}));
