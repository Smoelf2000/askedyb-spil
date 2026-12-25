/* Askedyb: musik og omgivelser. Alt spilles i koden, der er ingen lydfiler.
   SANG   hvert områdes stykke: grundtone, skala, akkorder, melodi og kamplag
   KLANG  hvad man hører rundt om helten: vind, vand, ild, dyr og dryp
   MUSIK  spiller det hele. Kamplaget følger, hvor mange fjender der er vågne tæt på helten. */
'use strict';
const SKALA={mol:[0,2,3,5,7,8,10],fryg:[0,1,3,5,7,8,10],har:[0,2,3,5,7,8,11],sig:[0,2,3,6,7,8,11],lyd:[0,2,4,6,7,9,11]};
/* ch: trin i skalaen, hver akkord varer to takter. mel: fraser på fire akkorder, 16 ottendedele hver (tal = trin, _ = hold, . = pause).
   form: rækkefølgen af fraser, - er en pause på fire akkorder. arp: brudte akkorder i forhold til akkordens grundtone.
   k: laget i kamp. t = slagtøj (x tromme, o ramme, m metal, i kant), o = gentaget figur i strygerne. */
const SANG={
  title:{r:45,s:'mol',bpm:52,pude:'kor',pv:1,ch:[0,5,3,4],inst:'horn',ok:0,mv:.8,form:'0-1-',klok:.3,mel:[
    ['4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','5 _ _ 4 2 _ _ _ 0 _ 2 _ 5 _ _ _','7 _ _ 5 3 _ _ _ 5 _ 4 _ 3 _ _ _','4 _ _ 3 1 _ _ _ -1 _ _ _ . . . .'],
    ['0 _ _ _ 2 _ 4 _ 7 _ _ _ _ _ 6 _','5 _ _ _ _ _ 4 _ 5 _ 7 _ 9 _ _ _','7 _ _ _ 5 _ 3 _ 2 _ _ _ 3 _ _ _','4 _ _ _ _ _ _ _ _ _ _ _ . . . .']]},
  camp:{r:45,s:'mol',bpm:63,pude:'moerk',pv:.55,ch:[0,6,5,4],arp:'0 4 7 9 7 4 9 7',ai:'lut',av:1,ap:.86,inst:'floejte',ok:1,mv:.75,form:'-0-1',mel:[
    ['4 _ 2 _ 0 _ _ _ 1 2 4 _ _ _ . .','6 _ 4 _ 3 _ _ _ 1 _ _ _ . . . .','5 _ 4 _ 2 _ _ _ 0 2 5 _ _ _ . .','4 _ 3 _ 1 _ _ _ _ _ . . . . . .'],
    ['7 _ _ 6 4 _ _ _ 2 _ 4 _ 2 _ _ _','6 _ _ 4 3 _ _ _ 1 _ 3 _ _ _ . .','5 _ _ 7 9 _ _ _ 7 _ 5 _ 4 _ _ _','4 _ _ _ 6 _ 4 _ 3 _ 1 _ _ _ . .']]},
  mark:{r:43,s:'mol',bpm:62,pude:'stryg',pv:.8,ch:[0,3,5,4],arp:'0 . . 4 . . 7 .',ai:'lut',av:.7,ap:.5,inst:'cello',nat:'floejte',ok:0,mv:1,form:'0-1-',klok:.16,mel:[
    ['0 _ _ _ _ _ 2 _ 1 _ _ _ 0 _ _ _','3 _ _ _ _ _ 5 _ 4 _ _ _ 3 _ _ _','5 _ _ _ 4 _ _ _ 2 _ _ _ 0 _ _ _','1 _ _ _ _ _ _ _ -1 _ _ _ . . . .'],
    ['4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','3 _ _ _ 5 _ _ _ 7 _ _ _ 5 _ _ _','5 _ _ 4 2 _ _ _ 0 _ _ _ _ _ _ _','1 _ 3 _ 4 _ _ _ _ _ _ _ . . . .']],
    k:{t:'x . . x . . o . x . x . o . . i',o:'0 0 2 0 0 0 4 2',v:.8}},
  skov:{r:40,s:'sig',bpm:58,pude:'moerk',pv:.9,ch:[0,3,0,5],arp:'0 . 2 . . 3 . .',ai:'harpe',av:.7,ap:.45,inst:'floejte',ok:1,mv:.8,form:'0--1',klok:.12,mel:[
    ['4 _ _ 5 4 _ 3 _ 2 _ _ _ . . . .','3 _ _ _ 5 _ 4 _ 3 _ _ _ . . . .','0 _ 2 _ 3 _ 2 _ 0 _ -1 _ 0 _ _ _','5 _ _ 4 _ 3 _ _ 2 _ _ _ . . . .'],
    ['7 _ _ _ 6 _ 5 _ 4 _ _ _ _ _ . .','5 _ 4 _ 3 _ _ _ 5 _ _ _ . . . .','4 _ 3 _ 2 _ _ _ 0 _ 2 _ 0 _ _ _','-1 _ _ _ 0 _ _ _ _ _ _ _ . . . .']],
    k:{t:'x . i . o . i x . . x . o . i i',o:'0 . 0 2 . 0 3 .',v:.75}},
  slagge:{r:38,s:'fryg',bpm:70,pude:'moerk',pv:1,ch:[0,1,0,6],inst:'horn',ok:0,mv:.9,form:'0-1-',t:'x . . . . . . . m . . . . . . .',tv:.5,mel:[
    ['0 _ _ _ _ _ 1 _ 0 _ _ _ _ _ _ _','1 _ _ _ 3 _ _ _ 1 _ _ _ . . . .','4 _ _ _ _ _ 3 _ 2 _ 1 _ 0 _ _ _','-1 _ _ _ _ _ _ _ . . . . . . . .'],
    ['4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','5 _ _ _ 3 _ _ _ 1 _ _ _ . . . .','7 _ _ _ 5 _ 4 _ 2 _ _ _ 0 _ _ _','1 _ _ _ -1 _ _ _ . . . . . . . .']],
    k:{t:'x . x x . o x . x . x m . o m .',o:'0 0 1 0 0 3 1 0',v:.95}},
  kloster:{r:41,s:'mol',bpm:60,pude:'kor',pv:.9,ch:[0,3,5,4],inst:'orgel',ok:1,mv:.6,form:'0-1-',klok:.18,mel:[
    ['0 _ 1 _ 2 _ 1 _ 0 _ -1 _ 0 _ _ _','3 _ 4 _ 3 _ 2 _ 1 _ 2 _ 3 _ _ _','5 _ 4 _ 3 _ 4 _ 2 _ _ _ 0 _ _ _','1 _ 2 _ 1 _ 0 _ -1 _ _ _ . . . .'],
    ['4 _ _ _ 4 _ 5 _ 4 _ 3 _ 2 _ _ _','3 _ _ _ 5 _ _ _ 4 _ 3 _ _ _ _ _','2 _ _ _ 4 _ 5 _ 7 _ _ _ 5 _ _ _','4 _ 3 _ 1 _ 3 _ 4 _ _ _ . . . .']],
    k:{t:'x . . . o . . . x . x . o . . .',o:'0 2 4 2 0 2 4 2',v:.8}},
  krypt:{r:39,s:'fryg',bpm:56,pude:'kor',pv:1,ch:[0,1,5,4],inst:'cello',ok:0,mv:.9,form:'0--1',klok:.2,mel:[
    ['0 _ _ _ _ _ _ _ 1 _ _ _ 0 _ _ _','1 _ _ _ _ _ 3 _ 1 _ _ _ _ _ _ _','5 _ _ _ 4 _ _ _ 2 _ _ _ _ _ _ _','1 _ _ _ _ _ _ _ . . . . . . . .'],
    ['4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','3 _ _ _ 1 _ _ _ _ _ _ _ . . . .','2 _ _ _ 4 _ _ _ 5 _ _ _ 4 _ _ _','1 _ _ _ 0 _ _ _ -1 _ _ _ . . . .']],
    k:{t:'x . . x . . x . o . . x . . o .',o:'0 1 0 . 0 1 3 1',v:.9}},
  glod:{r:38,s:'fryg',bpm:76,pude:'stryg',pv:.9,ch:[0,1,3,0],inst:'horn',ok:0,mv:.8,form:'-0-1',t:'x . . . m . . . x . x . m . . .',tv:.55,mel:[
    ['0 _ _ 1 0 _ _ _ 3 _ _ 1 0 _ _ _','1 _ _ 3 1 _ _ _ 5 _ _ 3 1 _ _ _','3 _ _ 5 7 _ _ _ 5 _ _ 3 5 _ _ _','4 _ _ _ 1 _ _ _ 0 _ _ _ . . . .'],
    ['4 _ _ _ 5 _ 4 _ 2 _ _ _ _ _ . .','3 _ _ _ 5 _ 3 _ 1 _ _ _ _ _ . .','7 _ _ 5 3 _ _ _ 5 _ 4 _ 3 _ _ _','0 _ _ _ _ _ _ _ . . . . . . . .']],
    k:{t:'x . x x . m x . x x . x o . m m',o:'0 0 0 1 0 0 3 1',v:1}},
  rede:{r:40,s:'fryg',bpm:82,pude:'moerk',pv:.8,ch:[0,1,0,4],arp:'0 . 1 . 0 . . 3',ai:'harpe',av:.75,ap:.6,inst:'spil',ok:2,mv:.5,form:'0-0-',mel:[
    ['0 . 1 . 0 . . . 4 . 3 . 1 . . .','1 . 3 . 1 . . . . . . . . . . .','7 . 5 . 4 . 5 . 3 . . . 1 . . .','4 . 1 . 0 . . . . . . . . . . .']],
    k:{t:'x i i x i i x i o i i x i i o i',o:'0 1 0 1 0 1 3 1',v:.85}},
  hoj:{r:36,s:'mol',bpm:54,pude:'kor',pv:.9,ch:[0,5,2,6],inst:'horn',ok:1,mv:1,form:'0-1-',t:'x . . . . . . . x . . . . . . .',tv:.5,mel:[
    ['0 _ _ _ 4 _ _ _ 4 _ 3 _ 2 _ _ _','5 _ _ _ 4 _ 2 _ 0 _ _ _ _ _ _ _','2 _ _ _ 4 _ _ _ 6 _ _ _ 4 _ _ _','3 _ _ _ 1 _ _ _ . . . . . . . .'],
    ['4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','5 _ _ _ 7 _ _ _ 9 _ _ _ 7 _ _ _','6 _ _ _ 4 _ 2 _ 4 _ _ _ _ _ _ _','3 _ 2 _ 1 _ -1 _ 0 _ _ _ . . . .']],
    k:{t:'x . . x . . x . x . . x o . o .',o:'0 . 0 0 2 . 0 0',v:.95}},
  spejl:{r:46,s:'lyd',bpm:64,pude:'glas',pv:.9,ch:[0,1,0,4],inst:'spil',ok:1,mv:.75,form:'0-1-',klok:.2,mel:[ // temaet spejlvendt
    ['0 _ _ 2 4 _ _ _ 3 _ 2 _ 0 _ _ _','1 _ _ 3 5 _ _ _ 4 _ 3 _ 1 _ _ _','4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','3 _ _ _ 1 _ _ _ . . . . . . . .'],
    ['7 _ 6 _ 4 _ _ _ 2 _ 4 _ 6 _ _ _','5 _ 3 _ 1 _ _ _ 3 _ 5 _ 7 _ _ _','4 _ 2 _ 0 _ _ _ -1 _ 0 _ 2 _ _ _','3 _ _ _ 4 _ _ _ . . . . . . . .']],
    k:{t:'x . i . o . i . x . i x o . i .',o:'0 2 4 6 4 2 0 2',v:.75}},
  hule:{r:41,s:'fryg',bpm:50,pude:'moerk',pv:1,ch:[0,0,1,0],inst:'klokke',ok:2,mv:.6,form:'0---',klok:.22,mel:[
    ['0 _ _ _ . . . . 4 _ _ _ . . . .','. . . . 3 _ _ _ 1 _ _ _ . . . .','5 _ _ _ . . . . 4 _ _ _ . . . .','. . . . 0 _ _ _ . . . . . . . .']],
    k:{t:'x . . o . . x . . . x . o . . .',o:'0 . 1 . 0 . 3 .',v:.75}},
  revne:{r:40,s:'fryg',bpm:88,pude:'stryg',pv:.8,ch:[0,5,3,1],inst:'cello',ok:1,mv:.7,form:'-0-1',t:'x . . . x . . . x . . . x . i .',tv:.45,puls:'0 0 0 0 0 0 1 0',mel:[
    ['0 _ _ _ 3 _ _ _ 4 _ _ _ 3 _ 1 _','2 _ _ _ 5 _ _ _ 4 _ _ _ 2 _ _ _','3 _ _ _ 5 _ _ _ 7 _ _ _ 5 _ 3 _','1 _ _ _ _ _ _ _ 0 _ _ _ . . . .'],
    ['7 _ _ 5 4 _ _ _ 5 _ 4 _ 2 _ _ _','5 _ _ 4 2 _ _ _ 0 _ 2 _ 5 _ _ _','7 _ _ 5 3 _ _ _ 5 _ 7 _ 8 _ _ _','8 _ _ _ 5 _ _ _ 3 _ 1 _ . . . .']],
    k:{t:'x . x o x . x . x x . o x . o o',o:'0 0 3 0 0 0 4 3',v:1}},
  dyb:{r:39,s:'fryg',bpm:60,pude:'kor',pv:1,ch:[0,1,5,1],inst:'cello',ok:0,mv:.8,form:'0--1',klok:.22,mel:[
    ['0 _ _ _ _ _ 1 _ _ _ _ _ 0 _ _ _','3 _ _ _ _ _ _ _ 1 _ _ _ _ _ _ _','5 _ _ _ _ _ 4 _ 2 _ _ _ _ _ _ _','1 _ _ _ _ _ _ _ . . . . . . . .'],
    ['4 _ _ 2 0 _ _ _ 1 _ _ _ _ _ _ _','5 _ _ _ 3 _ _ _ 1 _ _ _ _ _ _ _','4 _ _ _ 2 _ _ _ 0 _ _ _ _ _ _ _','-1 _ _ _ _ _ _ _ . . . . . . . .']],
    k:{t:'x . . . o . . x x . . . o . x .',o:'0 1 . 0 3 . 1 0',v:.9}},
  boss:{r:38,s:'har',bpm:108,pude:'stryg',pv:1,ch:[0,5,3,4],inst:'horn',ok:1,mv:1,form:'-0-1',mel:[
    ['4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','5 _ _ 4 2 _ _ _ 0 _ 2 _ 5 _ _ _','7 _ _ 5 3 _ _ _ 5 _ 4 _ 3 _ _ _','4 _ _ _ 6 _ _ _ 8 _ _ _ _ _ _ _'],
    ['7 _ _ _ _ _ 6 _ 7 _ _ _ 4 _ _ _','5 _ _ _ _ _ 4 _ 5 _ _ _ 2 _ _ _','3 _ 5 _ 7 _ _ _ 8 _ 7 _ 5 _ _ _','6 _ _ _ 4 _ _ _ _ _ _ _ . . . .']],
    k:{t:'x . x x o . x . x x . x o . o o',o:'0 0 2 0 4 0 2 1',v:1.1}},
  kolos:{r:33,s:'fryg',bpm:78,pude:'kor',pv:1.15,ch:[0,0,1,5],inst:'horn',ok:1,mv:1.1,form:'0-1-',mel:[
    ['0 _ _ _ _ _ _ _ 1 _ _ _ _ _ _ _','0 _ _ _ _ _ 3 _ 4 _ _ _ _ _ _ _','5 _ _ _ _ _ _ _ 4 _ _ _ 3 _ _ _','2 _ _ _ _ _ _ _ 0 _ _ _ _ _ _ _'],
    ['7 _ _ _ _ _ _ _ 8 _ _ _ 7 _ _ _','4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','5 _ _ _ 8 _ _ _ 7 _ _ _ 5 _ _ _','5 _ _ _ 4 _ _ _ _ _ _ _ . . . .']],
    k:{t:'x . . . . . x x o . . . x . . m',o:'0 . 0 . 1 . 0 0',v:1.3}},
  kyst:{r:42,s:'mol',bpm:58,pude:'stryg',pv:.85,ch:[0,5,6,3],arp:'0 . 4 . 7 . 4 .',ai:'harpe',av:.75,ap:.6,inst:'floejte',nat:'cello',ok:1,mv:.8,form:'0-1-',klok:.14,mel:[ // en sømandsvise, der er gået i stå
    ['0 _ 2 _ 4 _ _ _ 5 _ 4 _ 2 _ _ _','5 _ _ _ 4 _ 2 _ 0 _ _ _ . . . .','6 _ 4 _ 3 _ _ _ 4 _ 3 _ 1 _ _ _','3 _ _ _ 2 _ 0 _ _ _ _ _ . . . .'],
    ['7 _ _ 6 4 _ _ _ 2 _ 4 _ 7 _ _ _','9 _ _ _ 7 _ 5 _ 4 _ _ _ . . . .','8 _ _ 6 4 _ _ _ 3 _ 4 _ 6 _ _ _','5 _ _ _ 3 _ _ _ . . . . . . . .']],
    k:{t:'x . . i o . . i x . x . o . i .',o:'0 2 4 2 0 2 5 4',v:.85}},
  by:{r:39,s:'sig',bpm:54,pude:'kor',pv:1,ch:[0,5,0,3],arp:'0 . . 4 . 7 . .',ai:'spil',av:.55,ap:.4,inst:'cello',ok:1,mv:.8,form:'-0-1',klok:.3,mel:[
    ['0 _ _ _ 2 _ _ _ 3 _ _ _ 2 _ _ _','5 _ _ _ _ _ 4 _ 2 _ _ _ _ _ _ _','0 _ _ _ 3 _ _ _ 6 _ _ _ 4 _ _ _','3 _ _ _ _ _ 2 _ 0 _ _ _ . . . .'],
    ['7 _ _ 6 4 _ _ _ 3 _ _ _ 2 _ _ _','9 _ _ _ 7 _ _ _ 5 _ 4 _ 2 _ _ _','4 _ _ _ 3 _ 2 _ 0 _ _ _ _ _ _ _','-1 _ _ _ 0 _ _ _ . . . . . . . .']],
    k:{t:'x . . x o . . . x . x . o . . i',o:'0 3 2 3 0 3 6 4',v:.9}},
  vidde:{r:45,s:'mol',bpm:50,pude:'glas',pv:.8,ch:[0,3,5,2],inst:'horn',ok:0,mv:.8,form:'0--1',klok:.1,mel:[
    ['0 _ _ _ _ _ _ _ 4 _ _ _ _ _ _ _','3 _ _ _ _ _ _ _ . . . . . . . .','5 _ _ _ _ _ 4 _ 2 _ _ _ _ _ _ _','4 _ _ _ _ _ _ _ . . . . . . . .'],
    ['4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','3 _ _ _ 5 _ _ _ 7 _ _ _ _ _ _ _','5 _ _ 4 2 _ _ _ 0 _ _ _ _ _ _ _','2 _ _ _ 4 _ _ _ . . . . . . . .']],
    k:{t:'x . x . o . x . x . x . o . x o',o:'0 0 4 0 0 0 5 4',v:.9}},
  taarn:{r:44,s:'lyd',bpm:56,pude:'glas',pv:.9,ch:[0,1,5,1],arp:'0 4 . 7 . 9 . 7',ai:'spil',av:.5,ap:.5,inst:'kor',ok:0,mv:.7,form:'0-1-',klok:.24,mel:[ // temaet baglæns: den gentager det, den har hørt
    ['4 _ _ _ 2 _ 1 _ _ _ 0 _ 2 _ _ 4','_ _ 5 _ 2 _ 0 _ _ _ 2 _ 4 _ _ 5','_ _ 3 _ 4 _ 5 _ _ _ 3 _ 5 _ _ 7','_ _ _ _ . . . . . . . . . . . .'],
    ['0 _ _ _ . . . . 0 _ _ _ . . . .','4 _ _ _ . . . . 4 _ _ _ . . . .','7 _ _ _ . . . . 7 _ _ _ 6 _ 4 _','2 _ _ _ _ _ _ _ . . . . . . . .']],
    k:{t:'x . i . o . i x . . x . o . i i',o:'0 2 4 2 6 4 2 0',v:.85}},
  dronning:{r:37,s:'sig',bpm:104,pude:'stryg',pv:1.1,ch:[0,5,3,4],inst:'kor',ok:1,mv:1,form:'-0-1',klok:.16,mel:[
    ['0 _ 2 _ 3 _ _ _ 4 _ 3 _ 2 _ _ _','5 _ _ 4 2 _ _ _ 0 _ 2 _ 5 _ _ _','6 _ _ _ 5 _ 3 _ 5 _ _ _ 3 _ _ _','4 _ _ _ _ _ 6 _ 8 _ _ _ _ _ _ _'],
    ['7 _ _ 6 4 _ _ _ 3 _ 4 _ 6 _ _ _','9 _ _ 7 5 _ _ _ 7 _ 5 _ 4 _ _ _','10 _ _ _ 8 _ 7 _ 5 _ _ _ 3 _ _ _','4 _ _ _ 3 _ _ _ 1 _ _ _ . . . .']],
    k:{t:'x . x o x . o . x . x x o . x o',o:'0 2 3 2 5 3 2 0',v:1.15}},
  slut:{r:38,s:'har',bpm:96,pude:'kor',pv:1.3,ch:[0,5,3,4],inst:'kor',ok:1,mv:1.1,form:'01',klok:.1,mel:[ // hele temaet, nu mod Stemmen selv
    ['4 _ _ 2 0 _ _ _ 1 _ 2 _ 4 _ _ _','5 _ _ 4 2 _ _ _ 0 _ 2 _ 5 _ _ _','7 _ _ 5 3 _ _ _ 5 _ 4 _ 3 _ _ _','4 _ _ _ 6 _ _ _ 8 _ _ _ _ _ _ _'],
    ['11 _ _ 9 7 _ _ _ 8 _ 9 _ 11 _ _ _','9 _ _ 7 5 _ _ _ 7 _ 9 _ 12 _ _ _','10 _ _ 7 5 _ _ _ 7 _ 5 _ 3 _ _ _','4 _ _ _ 6 _ _ _ 8 _ _ _ 6 _ _ _']],
    k:{t:'x . x x o . x x x x . x o . x o',o:'0 2 4 2 0 2 5 4',v:1.2}},
  win:{r:45,s:'mol',bpm:60,pude:'kor',pv:1,ch:[5,6,0,2],arp:'0 2 4 7 4 7 9 7',ai:'lut',av:.8,ap:.9,inst:'horn',ok:1,mv:.8,form:'0-',klok:.4,mel:[
    ['5 _ _ 4 2 _ _ _ 4 _ 5 _ 7 _ _ _','6 _ _ 4 3 _ _ _ 4 _ 6 _ 8 _ _ _','7 _ _ _ 4 _ _ _ 2 _ _ _ 4 _ _ _','6 _ _ 4 2 _ _ _ _ _ _ _ . . . .']]}
};
/* hvilket stykke et område har, og hvilken boss der har sit eget */
const STYKKER={camp:'camp',mark:'mark',skov:'skov',slagge:'slagge',kloster:'kloster',glod:'glod',hjerte:'dyb',dyb:'dyb',dag:'revne',bane:'kloster',rede:'rede',hoj:'hoj',spejl:'spejl',hule:'hule',revne:'revne',kaempe:'krypt',kyst:'kyst',vrag:'by',by:'by',vidde:'vidde',ulvehi:'hule',taarn:'taarn'},
  BOSSANG={stemme:'slut',ysra:'dronning',lytter:'slut'};
/* hvad man hører rundt om helten. l: det der bliver ved, e: det der kommer en gang imellem [lyd, sekunder imellem, 'dag' eller 'nat'], r: rumklang */
const KLANG={
  camp:{r:.4,l:{ild:.55,vind:.16,vand:.2},e:[['hammer',11],['knirk',17],['krage',24,'dag'],['ugle',19,'nat']]},
  mark:{r:.35,l:{vind:.5,vand:.2},e:[['krage',10,'dag'],['klokke',27],['ugle',13,'nat'],['ulv',26,'nat'],['kaede',22]]},
  skov:{r:.35,l:{vind:.32,blade:.4},e:[['knirk',9],['ugle',12,'nat'],['krage',18,'dag'],['ulv',24],['hvisk',19]]},
  slagge:{r:.4,l:{lava:.6,vind:.3,ild:.2},e:[['boble',4],['sten',10]]},
  kloster:{r:.7,l:{vind:.2,vand:.28,ild:.16},e:[['kaede',13],['klokke',24],['hvisk',18],['dryp',8]]},
  glod:{r:.55,l:{lava:.75,ild:.32},e:[['boble',3],['sten',9],['kaede',16]]},
  dyb:{r:.85,l:{drone:.5,vand:.22,vind:.12},e:[['dryp',6],['hvisk',11],['sten',15]]},
  hoj:{r:.8,l:{vind:.22,drone:.2},e:[['kaede',10],['dryp',9],['hvisk',16],['sten',14]]},
  spejl:{r:1,l:{drone:.35,vind:.1},e:[['glas',6],['hvisk',12],['dryp',10]]},
  hule:{r:.9,l:{vand:.16,drone:.2},e:[['dryp',3],['sten',13]]},
  rede:{r:.55,l:{lava:.35,drone:.2},e:[['krib',4],['dryp',8],['boble',7]]},
  revne:{r:.8,l:{drone:.55,vind:.22},e:[['hvisk',9],['sten',12],['glas',15]]},
  kyst:{r:.35,l:{vand:.65,vind:.38},e:[['maage',7,'dag'],['klokke',25],['knirk',10],['ugle',20,'nat']]},
  by:{r:.95,l:{vand:.42,drone:.3},e:[['dryp',3],['klokke',21],['boble',6],['hvisk',15]]},
  vidde:{r:.45,l:{vind:.7},e:[['ulv',14],['knirk',13],['glas',19],['klokke',34]]},
  ulvehi:{r:.9,l:{vind:.25,drone:.25},e:[['ulv',16],['dryp',7],['glas',9]]},
  taarn:{r:1,l:{drone:.32,vind:.28},e:[['glas',5],['hvisk',8],['klokke',26]]},
  kaempe:{r:.6,l:{vind:.55,vand:.35},e:[['sten',7],['klokke',30]]}
};
/* vejret lægger sig oven på områdets egen lyd */
const VEJRLYD={regn:{regn:.6,vind:.15},torden:{regn:.8,vind:.45},taage:{vind:.05},sne:{storm:.45},aske:{storm:.3,vind:.15},gloed:{ild:.3,storm:.2},sporer:{blade:.2}};
const LYDTEMA={kyst:'kyst',hav:'by',vidde:'vidde',ishule:'ulvehi',stjerne:'taarn',camp:'camp',kloster:'kloster',glod:'glod',dyb:'dyb',mark:'mark',skov:'skov',slagge:'slagge'};
const klangFor=a=>KLANG[a]||KLANG[LYDTEMA[typeof AREAS!=='undefined'&&AREAS[a]?AREAS[a].theme:'dyb']]||KLANG.dyb;

const MUSIK=(()=>{
  let stykke=null,navn='',t0=0,i0=0,ud=null,kampG=null,kraft=0,fase=0,lutB={},loekke={},evt=[],evtA='',sidsteT=0;
  const hz=m=>440*Math.pow(2,(m-69)/12),tone=(T,d,o=0)=>{const s=SKALA[T.s],n=s.length;return T.r+s[((d%n)+n)%n]+12*(Math.floor(d/n)+o)};
  const rn=(a,b)=>a+Math.random()*(b-a),dele=new Map(),ord=s=>dele.get(s)||(dele.set(s,s.split(' ')),dele.get(s));
  /* en strengelyd (Karplus og Strong) laves én gang for hver sjette tone og spilles derefter i den rigtige højde */
  function streng(m,bloed){const b=Math.round(m/6)*6,id=b+(bloed?'h':'l');
    if(!lutB[id]){const sr=AC.sampleRate,n=Math.floor(sr*2.2),B=AC.createBuffer(1,n,sr),d=B.getChannelData(0),p=sr/hz(b),P=Math.floor(p),v=new Float32Array(P);let q=0;for(let i=0;i<P;i++){const x=Math.random()*2-1;q+=(x-q)*(bloed?.28:.7);v[i]=q}
      const tab=Math.pow(.001,p/sr/(bloed?1.7:2.1));let k=0,s=0;for(let i=0;i<n;i++){const j=(k+1)%P,y=v[k];s=(v[k]*.5+v[j]*.5)*tab;v[k]=s;k=j;d[i]=y*Math.min(1,(n-i)/(sr*.2))}
      let top=0;for(let i=0;i<n;i++)top=Math.max(top,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]/=top||1;lutB[id]={B,f:P?sr/P:hz(b)}}
    return lutB[id]}
  const send=(g,w)=>{if(w){const x=AC.createGain();x.gain.value=w;g.connect(x);x.connect(verb)}};
  function saw(f,t,d,v,o){ // en blød savtand med filter, bruges til puder, strygere og horn
    const f0=AC.createBiquadFilter(),g=AC.createGain();f0.type='lowpass';f0.Q.value=o.q||.7;f0.frequency.setValueAtTime(o.lp[0],t);f0.frequency.linearRampToValueAtTime(o.lp[1],t+d*.45);f0.frequency.linearRampToValueAtTime(o.lp[2]||o.lp[0],t+d);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(d*.5,o.a));g.gain.setValueAtTime(v,t+Math.max(Math.min(d*.5,o.a),d-o.u*.5));g.gain.linearRampToValueAtTime(.0001,t+d+o.u*.5);f0.connect(g);g.connect(o.bus);send(g,o.w);
    for(const de of o.det||[-6,6]){const x=AC.createOscillator();x.type=o.type||'sawtooth';x.frequency.value=f;x.detune.value=de;if(o.vib){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5.1;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(o.vib,t+Math.min(d,.7));l.connect(lg);lg.connect(x.detune);l.start(t);l.stop(t+d+o.u)}x.connect(f0);x.start(t);x.stop(t+d+o.u)}}
  /* stemmer: savtand gennem tre smalle filtre, der danner en vokal */
  const VOKAL={a:[[730,1],[1090,.5],[2440,.12]],o:[[450,1],[800,.4],[2830,.05]],u:[[325,1],[700,.2],[2530,.04]],e:[[530,1],[1840,.3],[2480,.15]]};
  function kor(f,t,d,v,bus,w,vok='a',a=.6,glid=1){const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(a,d*.4));g.gain.linearRampToValueAtTime(v*.8,t+d*.75);g.gain.linearRampToValueAtTime(.0001,t+d);g.connect(bus);send(g,w);const ind=[];
    for(const[ff,fv]of VOKAL[vok]){const b=AC.createBiquadFilter(),x=AC.createGain();b.type='bandpass';b.frequency.value=ff;b.Q.value=6;x.gain.value=fv*2.2;b.connect(x);x.connect(g);ind.push(b)}
    for(const de of[-9,8]){const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f,t);if(glid!==1)o.frequency.exponentialRampToValueAtTime(f*glid,t+d);o.detune.value=de;const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=4.6+de*.03;lg.gain.value=11;l.connect(lg);lg.connect(o.detune);l.start(t);l.stop(t+d);for(const b of ind)o.connect(b);o.start(t);o.stop(t+d+.05)}}
  const INST={
    lut(m,t,d,v,bus){const{B,f}=streng(m),s=AC.createBufferSource(),g=AC.createGain();s.buffer=B;s.playbackRate.value=hz(m)/f;g.gain.value=v*.34;s.connect(g);g.connect(bus);send(g,.35);s.start(t)},
    harpe(m,t,d,v,bus){const{B,f}=streng(m,1),s=AC.createBufferSource(),g=AC.createGain();s.buffer=B;s.playbackRate.value=hz(m)/f;g.gain.value=v*.34;s.connect(g);g.connect(bus);send(g,.7);s.start(t)},
    klokke(m,t,d,v,bus){const f=hz(m);for(const[k,a,l]of[[1,.1,2.6],[2.76,.028,1],[5.4,.01,.4]])osc('sine',f*k,f*k,t,l,v*a,bus,1)},
    spil(m,t,d,v,bus){const f=hz(m);osc('sine',f,f,t,1.4,v*.12,bus,.8);osc('sine',f*3.01,f*3.01,t,.35,v*.03,bus,.8);osc('triangle',f*2,f*2,t,.6,v*.02,bus,.5)},
    floejte(m,t,d,v,bus){const f=hz(m);d=Math.max(.3,d*.96);saw(f,t,d,v*.1,{type:'triangle',lp:[f*2.2,f*3,f*2],a:.09,u:.16,det:[0],vib:13,bus,w:.8});nz(f*1.02,14,t,Math.min(d,.5),v*.05,bus,.6)},
    horn(m,t,d,v,bus){const f=hz(m);saw(f,t,d*.95,v*.085,{lp:[f*1.6+80,f*4+200,f*2],a:.16,u:.3,det:[-4,5],vib:5,bus,w:.7})},
    cello(m,t,d,v,bus){const f=hz(m);saw(f,t,d*.97,v*.085,{lp:[500,1150,600],a:.2,u:.25,det:[-3,4],vib:12,bus,w:.55})},
    orgel(m,t,d,v,bus){const f=hz(m);for(const[k,a]of[[1,.055],[2,.03],[3,.014],[4,.012]])saw(f*k,t,d*.95,v*a,{type:'sine',lp:[4000,4000],a:.06,u:.12,det:[0],bus,w:.6})},
    kor(m,t,d,v,bus){kor(hz(m),t,Math.max(.5,d),v*.1,bus,.9,'a',.15)}
  };
  const PUDE={
    moerk:(f,t,d,v,k)=>saw(f,t,d,v*.05,{lp:[220,620,200],a:d*.3,u:d*.15,det:[-7,6],bus:ud,w:.7}),
    stryg:(f,t,d,v,k)=>saw(f,t,d,v*.042,{lp:[420,1100,420],a:d*.25,u:d*.12,det:[-6,0,7],vib:5,bus:ud,w:.7}),
    kor:(f,t,d,v,k)=>{kor(f*(k?1:2),t,d*1.08,v*.055,ud,.8,k===1?'o':'a',d*.3);if(!k)saw(f,t,d,v*.05,{lp:[180,340,180],a:d*.3,u:d*.15,det:[-4,4],bus:ud,w:.3})},
    glas:(f,t,d,v,k)=>{for(const q of[2,3.01])saw(f*q,t+k*.4,d-.4,v*.02,{type:'sine',lp:[5000,5000],a:d*.35,u:d*.2,det:[-5,5],bus:ud,w:1})}
  };
  const TROM={
    x(t,v,b){osc('sine',118,42,t,.3,.5*v,b,.25);nz(260,.8,t,.05,.3*v,b,.1)},
    o(t,v,b){nz(850,.7,t,.17,.24*v,b,.5,380);osc('sine',165,88,t,.16,.3*v,b,.3)},
    m(t,v,b){for(const[f,a]of[[523,.07],[1187,.05],[1843,.035]])osc('square',f,f*.995,t,.32,a*v,b,.6);nz(4200,2,t,.05,.18*v,b,.3)},
    i(t,v,b){nz(2600,3,t,.035,.16*v,b,.2)}
  };
  /* hvor meget kamp der er: 0 når alt er roligt, 1 i de store slag */
  const maal=()=>{if(typeof G==='undefined'||G.mode!=='play'||!G.p)return 0;if(G.boss&&G.boss.awake)return 1;let n=0;for(const e of G.foes)if(e.awake&&e.hp>0&&Math.abs(e.x-G.p.x)+Math.abs(e.y-G.p.y)<16)n+=e.el?2.5:e.T.heavy?2:1;return n?Math.min(1,.25+n*.09):0};
  const naat=()=>typeof erNat!=='undefined'&&typeof G!=='undefined'&&G.mode==='play'&&erNat();
  function skift(n){const T=SANG[n];if(!T)return;navn=n;if(!AC)return;if(stykke===T)return;if(ud){const g=ud;g.gain.cancelScheduledValues(AC.currentTime);g.gain.setTargetAtTime(0,AC.currentTime,.7);setTimeout(()=>g.disconnect(),9000)}
    stykke=T;ud=AC.createGain();ud.gain.setValueAtTime(.0001,AC.currentTime);ud.gain.setTargetAtTime(1,AC.currentTime+.05,.5);ud.connect(busM);kampG=AC.createGain();kampG.gain.value=kraft;kampG.connect(ud);t0=AC.currentTime+.12;i0=0}
  /* music('mark') kan både få et område og et stykke. Bosser får deres eget */
  function spil(n){fase=0;if(n==='boss'){const b=typeof G!=='undefined'&&G.boss;n=b?BOSSANG[b.k]||(b.kz||b.T&&b.T.kaempe||G.area==='kaempe'?'kolos':'boss'):'boss'}else if(n==='kloster'&&typeof G!=='undefined'&&G.area==='kloster'&&G.floor>=2)n='krypt';skift(STYKKER[n]||(SANG[n]?n:'dyb'))}
  /* skriver noderne frem til tiden til. i er en sekstendedel */
  function skriv(til){const T=stykke,sx=60/T.bpm/4,K=T.k;
    while(t0<til){const i=i0++,t=t0,b=i%16,a=Math.floor(i/32),ch=T.ch[a%T.ch.length],ny=i%32===0,nat=naat();t0+=sx;
      if(ny){const d=sx*33;[0,2,4].forEach((q,k)=>PUDE[T.pude](hz(tone(T,ch+q,k?1:0)),t,d,T.pv,k));const f=hz(tone(T,ch,-1));osc('sine',f,f,t,d,.17,ud)}
      if(i%2===0){const j=(i%32)/2;
        if(T.arp){const q=ord(T.arp)[j%8];if(q!=='.'&&Math.random()<T.ap)INST[T.ai](tone(T,ch+ +q,1),t+rn(0,.012),1,T.av*(j%8?.75:1)*rn(.8,1.05),ud)}
        if(T.mel){const f=T.form[Math.floor(a/T.ch.length)%T.form.length];if(f!=='-'){const m=ord(T.mel[+f][a%T.ch.length]),q=m[j];if(q!=='.'&&q!=='_'){let n=1;while(j+n<16&&m[j+n]==='_')n++;const I=nat&&T.nat||T.inst;INST[I](tone(T,+q,T.ok+(I!==T.inst?1:0)+(T===SANG.kolos?0:1)),t,n*sx*2,T.mv*(fase?1.15:1),ud)}}}
        if(T.puls){const q=ord(T.puls)[j%8];const f=hz(tone(T,ch+ +q,0));saw(f,t,sx*1.5,.05,{lp:[260,520,200],a:.01,u:.06,bus:ud})}
        if(K&&kraft>.05&&K.o){const q=ord(K.o)[j%8];if(q!=='.'){const f=hz(tone(T,ch+ +q,1));saw(f,t,sx*1.25,.06*K.v,{lp:[900,1500,500],a:.008,u:.06,det:[-5,6],bus:kampG,w:.25})}}
      }
      if(T.klok&&i%4===0&&Math.random()<T.klok*.22)INST.klokke(tone(T,ch+[0,2,4,7][Math.random()*4|0],2),t,1,.55,ud);
      if(T.t){const c=ord(T.t)[b];if(TROM[c])TROM[c](t,T.tv*(nat?.6:1),ud)}
      if(K&&kraft>.05){const c=ord(K.t)[b];if(TROM[c])TROM[c](t+rn(0,.006),K.v*.8*(b%4?.8:1),kampG);if(fase&&b%8===4)TROM.o(t,K.v*.7,kampG)}
    }}
  /* omgivelser */
  const LK={ // de lyde, der bliver ved. Hver er et stykke støj på få sekunder, der går i ring
    hvid:()=>stoej(4,(d)=>{let a=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;a+=(w-a)*.35;d[i]=a*1.6}}),
    knit:()=>stoej(6,(d,sr)=>{let a=0;for(let i=0;i<d.length;i++){a+=((Math.random()*2-1)-a)*.05;d[i]=a*.5}for(let k=0;k<70;k++){const p=Math.random()*(d.length-900)|0,v=Math.pow(Math.random(),3)*1.1+.08,l=30+Math.random()*260;for(let i=0;i<l*3;i++)d[p+i]+=(Math.random()*2-1)*v*Math.exp(-i/l)}}),
    draaber:()=>stoej(4,(d,sr)=>{let a=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;a+=(w-a)*.6;d[i]=(w-a)*.5+a*.12}for(let k=0;k<420;k++){const p=Math.random()*(d.length-400)|0,f=rn(900,3800)/sr*6.283,v=rn(.05,.3);for(let i=0;i<320;i++)d[p+i]+=Math.sin(i*f)*v*Math.exp(-i/60)}}),
    faarekyl:()=>stoej(5,(d,sr)=>{for(const[f,v,m]of[[4100,.3,.62],[4650,.2,.81]])for(let t=0;t<5-m;t+=m)for(let k=0;k<3;k++){const p=(t+k*.045)*sr|0;for(let i=0;i<sr*.03;i++)d[p+i]+=Math.sin(i*f/sr*6.283)*v*Math.sin(i/(sr*.03)*3.1416)}})
  };
  function stoej(s,f){const sr=24000,B=AC.createBuffer(1,s*sr,sr),d=B.getChannelData(0);f(d,sr);const n=sr*.25|0;for(let i=0;i<n;i++){const k=i/n;d[i]=d[i]*k+d[d.length-n+i]*(1-k)}const ud=AC.createBuffer(1,d.length-n,sr);ud.copyToChannel(d.subarray(0,d.length-n),0);return ud} // enden blandes ind i starten, så ringen ikke kan høres
  const bufs={},buf=k=>bufs[k]||(bufs[k]=LK[k]());
  const LOEB={ // buffer, filter, styrke og hvor meget lyden svajer (frekvens, tempo)
    vind:{b:'hvid',f:'bandpass',hz:380,q:.9,v:.4,sv:[190,.11],g:.35},vand:{b:'hvid',f:'lowpass',hz:950,q:.3,v:.3,sv:[160,.07]},ild:{b:'knit',f:'highpass',hz:180,q:.3,v:.5},lava:{b:'hvid',f:'lowpass',hz:130,q:1.1,v:.55,sv:[45,.19],g:.4},
    blade:{b:'hvid',f:'highpass',hz:2600,q:.4,v:.14,sv:[900,.17],g:.5},regn:{b:'draaber',f:'highpass',hz:500,q:.3,v:.27},storm:{b:'hvid',f:'bandpass',hz:820,q:5,v:.42,sv:[430,.13],g:.45},natlyd:{b:'faarekyl',f:'highpass',hz:2000,q:.3,v:.16},drone:{syn:1,v:.14}
  };
  function start(k){const L=LOEB[k],g=AC.createGain();g.gain.value=0;g.connect(busA);const st=[];
    if(L.syn){for(const[f,v]of[[55,.6],[55.6,.6],[82.6,.25],[110.4,.12]]){const o=AC.createOscillator(),x=AC.createGain();o.frequency.value=f;x.gain.value=v;o.connect(x);x.connect(g);o.start();st.push(o)}}
    else{const s=AC.createBufferSource(),f=AC.createBiquadFilter(),m=AC.createGain();s.buffer=buf(L.b);s.loop=true;f.type=L.f;f.frequency.value=L.hz;f.Q.value=L.q;s.connect(f);f.connect(m);m.connect(g);s.start(0,Math.random()*2);st.push(s);
      if(L.sv){const o=AC.createOscillator(),x=AC.createGain();o.frequency.value=L.sv[1];x.gain.value=L.sv[0];o.connect(x);x.connect(f.frequency);o.start();st.push(o);if(L.g){const y=AC.createGain();y.gain.value=L.g;o.connect(y);y.connect(m.gain)}}}
    return loekke[k]={g,st,v:0,stille:0}}
  const PLET={ // lydene, der kommer en gang imellem. b er en kanal med en retning
    maage(t,b){const f=rn(760,900);for(let k=0,n=2+Math.random()*3|0;k<n;k++){const s=t+k*rn(.32,.42);saw(f*(k%2?.86:1.05),s,.26,.055,{lp:[1700,3200,1400],q:4,a:.05,u:.08,det:[-14,12],bus:b,w:.8,vib:30})}},
    krage(t,b){const f=rn(480,620);for(let k=0,n=2+Math.random()*3|0;k<n;k++){const s=t+k*rn(.28,.36);saw(f,s,.2,.1,{lp:[1400,2300,1200],q:3,a:.03,u:.05,det:[-30,24],bus:b,w:.7});nz(1500,2,s,.18,.1,b,.5)}},
    ugle(t,b){const f=rn(330,380);for(const[d,l]of[[0,.35],[.6,.18],[.85,.6]])saw(f,t+d,l,.12,{type:'sine',lp:[900,900],a:.07,u:.12,det:[0],vib:18,bus:b,w:1})},
    ulv(t,b){const f=rn(290,340),o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.setValueAtTime(f*.7,t);o.frequency.exponentialRampToValueAtTime(f*1.35,t+.6);o.frequency.setValueAtTime(f*1.35,t+1.5);o.frequency.exponentialRampToValueAtTime(f*.85,t+2.6);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.5);g.gain.linearRampToValueAtTime(.04,t+1.7);g.gain.linearRampToValueAtTime(.0001,t+2.7);o.connect(g);g.connect(b);send(g,1.3);o.start(t);o.stop(t+2.8)},
    klokke(t,b){const f=rn(105,118);for(const[k,a,l]of[[1,.14,4.5],[2,.09,3.4],[2.4,.07,2.8],[3,.04,2],[4.5,.025,1.2]])osc('sine',f*k,f*k*.999,t,l,a,b,1)},
    kaede(t,b){for(let k=0,n=5+Math.random()*6|0;k<n;k++){const s=t+k*.07+rn(0,.05),f=rn(2200,4200);osc('triangle',f,f*.97,s,.09,.03,b,.7);nz(f,6,s,.03,.07,b,.5)}},
    dryp(t,b){const f=rn(900,1700);osc('sine',f*.7,f*1.5,t,.09,.1,b,1.4);if(Math.random()<.4)osc('sine',f*.8,f*1.7,t+.21,.07,.05,b,1.4)},
    knirk(t,b){const f=rn(70,130);for(let k=0;k<14;k++)nz(rn(380,720),9,t+k*rn(.03,.055),.03,.2,b,.5);saw(f,t,.6,.035,{lp:[500,800,400],q:4,a:.15,u:.2,det:[0,31],bus:b,w:.5})},
    sten(t,b){for(let k=0,n=4+Math.random()*7|0;k<n;k++)nz(rn(180,900),1.6,t+k*rn(.05,.13),.07,.22*(1-k/n)+.03,b,.9)},
    boble(t,b){for(let k=0,n=1+Math.random()*3|0;k<n;k++){const f=rn(70,150);osc('sine',f,f*2.4,t+k*rn(.12,.3),.16,.24,b,.4)}},
    hvisk(t,b){for(let k=0,n=3+Math.random()*4|0;k<n;k++)nz(rn(1600,3800),3.5,t+k*rn(.13,.24),rn(.1,.22),.07,b,1.3,rn(1200,4200))},
    hammer(t,b){for(const d of[0,.62,1.24].slice(0,1+Math.random()*3|0)){osc('triangle',1480,1470,t+d,.4,.05,b,.8);osc('sine',2310,2300,t+d,.25,.03,b,.8);nz(3200,2,t+d,.04,.12,b,.4)}},
    glas(t,b){const f=rn(1100,2100);for(const k of[1,1.5,2.25])osc('sine',f*k,f*k,t+k*.08,2.2,.018,b,1.4)},
    krib(t,b){for(let k=0,n=8+Math.random()*10|0;k<n;k++)nz(rn(2600,5200),7,t+k*rn(.02,.05),.018,.12,b,.4)}
  };
  function plet(k,pan,v=1,t){const g=AC.createGain();g.gain.value=v;let u=g;if(AC.createStereoPanner){const p=AC.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));g.connect(p);u=p}u.connect(busA);PLET[k](t??AC.currentTime+.03,g);setTimeout(()=>u.disconnect(),7500)}
  function klang(dt){const o=DB.opt,til=!o.mute&&o.omg>.02,play=typeof G!=='undefined'&&(G.mode==='play'||G.mode==='menu'),a=play&&G.area?G.area:'kloster',K=klangFor(a),vil={...K.l},ude_=typeof ude!=='undefined'&&play&&ude();
    if(ude_){const V=VEJRLYD[vejret()];if(V)for(const k in V)vil[k]=(vil[k]||0)+V[k];if(naat()&&!V)vil.natlyd=a==='slagge'?0:.5}
    if(!til)for(const k in vil)vil[k]=0;
    verbG.gain.setTargetAtTime(.3+K.r*.4,AC.currentTime,.8);
    for(const k in LOEB){const v=vil[k]||0;let L=loekke[k];if(!L){if(!v)continue;L=start(k)}if(L.v!==v){L.v=v;L.g.gain.setTargetAtTime(v*LOEB[k].v,AC.currentTime,1.1)}if(!v){L.stille+=dt;if(L.stille>7){for(const s of L.st)s.stop();L.g.disconnect();delete loekke[k]}}else L.stille=0}
    if(!til||!play)return;if(evtA!==a){evtA=a;evt=K.e.map(e=>rn(1.5,e[1]))}
    K.e.forEach((e,i)=>{if((evt[i]-=dt)>0)return;evt[i]=e[1]*rn(.6,1.5);if(e[2]&&ude_&&(e[2]==='nat')!==naat())return;if(kraft>.6&&Math.random()<.6)return;plet(e[0],rn(-.9,.9),rn(.45,1))})}
  function tik(){if(!AC||AC.state!=='running')return;const n=AC.currentTime,dt=Math.min(.5,n-sidsteT);sidsteT=n;if(!stykke&&navn)skift(navn);const m=maal();kraft+=(m-kraft)*Math.min(1,dt/(m>kraft?.8:3.5));if(kraft<.02&&!m)kraft=0;
    if(stykke){kampG.gain.setTargetAtTime(kraft,n,.15);if(t0<n-.5)t0=n+.05;if(DB.opt.mute||DB.opt.music<.02)t0=Math.max(t0,n+.05);else skriv(n+.35)}klang(dt)}
  return{tik,spil,plet,saw,kor,send,INST,PLET,LOEB,PUDE,TROM,get navn(){return navn},set fase(v){fase=v},get kraft(){return kraft},
    /* til lydprøven (tools/lyd.js): skriver et stykke eller en omgivelse direkte ind i en optagelse */
    proeve(n,sek,k,omg){stykke=null;ud=null;lutB={};for(const q in bufs)delete bufs[q];for(const q in loekke)delete loekke[q];if(!omg){kraft=k;skift(n);kampG.gain.value=k;skriv(sek)}else{const K=KLANG[n]||{l:{},r:.5,e:[]};verbG.gain.value=.3+K.r*.4;for(const q in(KLANG[n]?K.l:{[n]:1})){const L=start(q);L.g.gain.value=(KLANG[n]?K.l[q]:.6)*LOEB[q].v}for(const e of K.e)plet(e[0],rn(-.8,.8),.8,rn(.5,sek-3))}}}
})();

/* monstrenes stemmer. Hvert slags kød lyder af noget: knogler rasler, edderkopper klikker, genfærd jamrer */
const ROEST={
  knogle(t,b,h){for(let k=0,n=h?9:5;k<n;k++)nz(1500+Math.random()*2600,7,t+k*.028+Math.random()*.02,.03,.3,b,.25)},
  klik(t,b,h){for(let k=0,n=h?12:6;k<n;k++)nz(2800+Math.random()*2400,8,t+k*.02,.014,.3,b,.1);MUSIK.saw(h?620:880,t,.16,.05,{lp:[1800,3000,900],q:5,a:.02,u:.04,det:[0,40],bus:b,w:.3})},
  munk(t,b,h){MUSIK.kor(h?150:118,t,h?.7:.45,.22,b,.6,h?'a':'o',.04,h?.55:.9)},
  aand(t,b,h){MUSIK.saw(h?900:620,t,h?1.1:.7,.05,{type:'triangle',lp:[1200,2600,700],a:.2,u:.3,det:[0,13],vib:60,bus:b,w:1.2});nz(1500,2,t,h?.9:.5,.08,b,1,500)},
  knurr(t,b,h){MUSIK.saw(h?150:92,t,h?.55:.8,.16,{lp:[260,h?1500:620,200],q:4,a:.05,u:.15,det:[-31,0,27],vib:h?20:90,bus:b,w:.4});nz(h?900:420,2.4,t,h?.4:.7,.16,b,.4)},
  sten(t,b,h){MUSIK.saw(h?52:66,t,h?1:.6,.2,{lp:[160,420,120],q:3,a:.06,u:.2,det:[-20,17],bus:b,w:.5});for(let k=0;k<(h?9:4);k++)nz(200+Math.random()*500,1.5,t+k*.06,.07,.25,b,.4)},
  boble(t,b,h){for(let k=0,n=h?7:4;k<n;k++)osc('sine',240+Math.random()*320,520+Math.random()*500,t+k*.055+Math.random()*.03,.07,.2,b,.35);MUSIK.kor(h?120:98,t,h?.8:.5,.16,b,.7,'u',.05,h?.6:.92)},
  slagge(t,b,h){nz(900,1,t,.35,.2,b,.3,3400);osc('sine',130,h?50:240,t,.3,.25,b,.3)},
  dybt(t,b,h){MUSIK.kor(h?90:58,t,h?1.8:1.3,.45,b,1,h?'a':'o',.1,h?.45:.8);MUSIK.saw(h?60:44,t,h?1.7:1.2,.16,{lp:[180,520,140],q:4,a:.15,u:.4,det:[-24,19],bus:b,w:.8})}
};
const ROESTER={skel:'knogle',archer:'knogle',vaern:'knogle',jager:'knogle',imp:'klik',moder:'klik',tyv:'klik',cult:'munk',aander:'munk',sanger:'munk',wraith:'aand',skygge:'aand',brute:'sten',golem:'sten',hald:'sten',kdel:'sten',byld:'slagge',druknet:'boble',krabbe:'klik',sirene:'aand',anker:'sten',skipper:'sten',rimulv:'knurr',urulv:'knurr',isgolem:'sten',praest:'munk'};
/* en lyd et sted på banen: retning efter skærmen, svagere jo længere væk */
function lydsted(x,y,v=1){const p=G.p,dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy),g=AC.createGain();g.gain.value=v/(1+d*.16);if(!AC.createStereoPanner){g.connect(lysere);return g}const s=AC.createStereoPanner();s.pan.value=clamp((dx-dy)/11,-.85,.85);g.connect(s);s.connect(lysere);setTimeout(()=>s.disconnect(),5000);return g}
const ROESTV={boble:2,knurr:1.4,knogle:5,klik:2.6,munk:1.3,aand:1.2,sten:1.7,slagge:4,dybt:1};
const roest=(e,h)=>{if(typeof AC==='undefined'||!AC||DB.opt.mute)return;const k=e.boss&&!e.T.lille?'dybt':ROESTER[e.k]||'munk';ROEST[k](AC.currentTime,lydsted(e.x,e.y,(e.boss?1:h?.75:.5)*ROESTV[k]),h)};
let roestT=0,skridtT=0,hjerteT=0,skridtK=0;
HOOK.push((t,d)=>{if(t==='kill'&&G.t-roestT>.09){roestT=G.t;roest(d,1)}if(t==='fase')MUSIK.fase=1;if(t!=='tick')return;const dt=d,p=G.p;if(!p||p.dead||G.mode!=='play')return;
  // monstre der får øje på helten, siger noget. Højst et ad gangen
  if(G.t-roestT>.5)for(const e of G.foes)if(e.awake&&!e.sagt&&e.hp>0){e.sagt=1;if(!e.boss){roestT=G.t;roest(e,0)}break}
  if(p.mv>.3){skridtT-=dt;if(skridtT<=0){skridtT=.27;skridtK^=1;SFX.skridt(G.F.theme,ude()?vejret():'',skridtK)}}else skridtT=.05;
  if(p.hp<S.hp*.27){hjerteT-=dt;if(hjerteT<=0){hjerteT=.85;SFX.hjerte()}}else hjerteT=0});
