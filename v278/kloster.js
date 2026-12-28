/* Askedyb: Askeklostret er tegnet i hånden. Hvert rum står her som en lille tegning, og broerne binder dem sammen.
   Bygningen er altid den samme, så man lærer den at kende. Fjender, krukker, altre og bytte skifter fra gang til gang.
   #  mur           %  lav, brudt mur     .  gulv            ,  jord med græs     (mellemrum) afgrund
   P  søjle         p  søjlestump         B  ildfad          b  koldt ildfad      S  statue
   t  fakkel på muren lige over           u  bue på muren    c  lys på gulvet     l  glød i gulvet
   T  sarkofag (2)  D  langbord (3)       A  alter (2)       R  bogreol           n  bænk
   V  brønden (2x2) K  klokken (3x3)      Y  træ             g  gravsten          k  knogler       r  brokker
   o  krukker       O  mange krukker      h  kiste           a  her kan der stå et alter
   m  en flok       M  en stor flok       *  sted til den røde tråd, i rækkefølge
   @  her kommer man ind                  X  lysporten ned   Z  herren */
const PLAN={kloster:[
 {rum:[
  {n:'Porthuset',x:24,y:50,k:[
   '####....####',
   '#.B......B..',
   '#...........',
   '#.o.....c...',
   '#.....@.....',
   '#...........',
   '#.p......p..',
   ' .r.....o.. ']},
  {n:'Kirkeskibet',x:20,y:24,k:[
   '####################',
   '#..t....u.....t.....',
   '#P.................P',
   '#......c.AA.c.......',
   '#.........*.........',
   '#P.......l.........P',
   '#...................',
   '#.nnn....m.....nnn..',
   '#...................',
   '#.nnn..........nnn..',
   '#P.................P',
   '#.nnn....B.....nnn..',
   '....................',
   '..nnn..........nnn..',
   '#P...........m.....P',
   '#.nnn..........nn...',
   '#......k............',
   '#.nnn....B.....nnn..',
   '#P.................P',
   '#o.............oo...',
   '#...................',
   ' .................. ']},
  {n:'Skriverstuen',x:4,y:31,k:[
   '############',
   '#RRR.t..RRR.',
   '#...........',
   '#.DDD...c...',
   '#......m....',
   '#...........',
   '#.DDD.......',
   '#...........',
   '#c.....o....',
   ' ..h...RRR. ']},
  {n:'Den glemte celle',x:4,y:46,k:[
   '#######',
   '#..t...',
   '#.h....',
   '#...a..',
   '#OO....']},
  {n:'Klostergården',x:45,y:27,k:[
   '###############',
   '#,,,,,...,,,,, ',
   '#,Y,,,...,,,Y,,',
   '#,,,,g.c.g,,,,,',
   '#,g,,,...,,,,,,',
   '#,,,,.....,,g,,',
   '......cVV......',
   '.......VV....a.',
   '......c....m...',
   '#,,,,.....,,,,,',
   '#,g,,,...,,,g,,',
   '#,,,,g.mc,,,,,,',
   '#,Y,,,...,,,Y,,',
   '#,,,,,...,,o,, ',
   ' ,,,h,...,,,,  ']},
  {n:'Spisesalen',x:42,y:7,k:[
   '##################',
   '#..t...t....t..t..',
   '#.................',
   '#P.DDD..DDD..DDD.P',
   '#.................',
   '....M.............',
   '..................',
   '...DDD..DDD..DDD..',
   '#.................',
   '#P...........m...P',
   '#o...............o',
   ' .......r........ ']},
  {n:'Sakristiet',x:21,y:5,k:[
   '################',
   '#..t...u....t...',
   '#b.............b',
   '#...............',
   '#......X........',
   '#...............',
   '#.........m.....',
   '#h..............',
   '#...............',
   ' OO............ ']}],
  bro:[[28,46,4,5],[16,36,4,2],[7,41,2,6],[40,33,5,3],[51,19,4,9],[37,12,5,3]]},

 {rum:[
  {n:'Brohovedet',x:3,y:26,k:[
   '#############',
   '#..t.....t...',
   '#B...........',
   '#............',
   '#............',
   '#............',
   '#...@........',
   '#............',
   '#............',
   '#............',
   '#B...........',
   ' .o......r.. ']},
  {n:'Den vestlige bro',x:16,y:30,k:[
   'S....S....S..',
   '..c..........',
   '......m......',
   '.........c...',
   'S....S....S. ']},
  {n:'Tårnruinen',x:23,y:10,k:[
   '#############',
   '#..t..u...t..',
   '#p...........',
   '#.......%%%..',
   '#..m....%....',
   '#.......%.*..',
   '....c........',
   '....h........',
   '#p.........p.',
   '#o..........r',
   ' ........... ']},
  {n:'Eneboerens celle',x:5,y:12,k:[
   '#######',
   '#.t....',
   '#h..R..',
   '#......',
   '#..a...',
   ' O..c. ']},
  {n:'Vandstedet',x:23,y:44,k:[
   '#############',
   '#,,,,,,,,,,,,',
   '#,Y,,,g,,,Y,,',
   '#,,,,,,,,,,,,',
   '#,,..c..m,,,,',
   '#,,.*....,,g,',
   '#,,,,,,,,,,,,',
   '#g,,,a,,,,,,,',
   '#,,,,,,,,Y,, ',
   ' ,o,,,,,h,,  ']},
  {n:'Den østlige bro',x:35,y:30,k:[
   ' .S....S....S',
   '...c.........',
   '......M......',
   '.........c...',
   ' .S....S....S']},
  {n:'Porttårnet',x:48,y:23,k:[
   '####....####',
   '#.t......t..',
   '#P........P.',
   '#...........',
   '#....m......',
   '#...........',
   '#..P....P...',
   '............',
   '.b........b.',
   '......*.....',
   '............',
   '............',
   '#..P....P...',
   '#......m....',
   '#P........P.',
   '#oo.......h.',
   ' .......... ']},
  {n:'Udsigten',x:42,y:5,k:[
   '################',
   '#...t.....t.....',
   '#S.............S',
   '#...............',
   '#.....X.........',
   '#...............',
   '#........m......',
   '#S.............S',
   '#..oo...........',
   ' .............. ']}],
  bro:[[25,21,3,9],[25,35,3,10],[36,16,2,15],[36,34,2,14],[12,16,12,2],[52,14,4,10]]},

 {rum:[
  {n:'Trappen ned',x:48,y:45,k:[
   '############',
   '#..t.....t..',
   '#b........b.',
   '............',
   '......@.....',
   '............',
   '............',
   '#b........b.',
   ' ..o........']},
  {n:'Klagegangen',x:12,y:46,k:[
   '###################################',
   '#..t....u....t....u.....t....u...t.',
   '#.....c...........c..........c.....',
   '..TT....TT....TT....TT....TT....TT.',
   '......m.........l.......m..........',
   '..............................c....',
   '..TT....TT....TT....TT....TT....TT.',
   '#..........c...........k...........',
   ' r................................ ']},
  {n:'Klokkestuen',x:5,y:22,k:[
   '###################',
   '#..t....u.u....t...',
   '#P................P',
   '#..................',
   '#....p.......p.....',
   '#.......KKK........',
   '#...c...KKK........',
   '#.......KKK...m....',
   '#..................',
   '#....p...*...p.....',
   '#..................',
   '#..m...............',
   '#P................P',
   '#o................o',
   ' ................. ']},
  {n:'Den lange sal',x:30,y:25,k:[
   '#############################',
   '#.t...u...t......u....t...u..',
   '#P...........P............P..',
   '#...nn.....nn......nn........',
   '....................m........',
   '......M......................',
   '#...nn.....nn......nn........',
   '#P...........P............P..',
   ' ...........r............... ']},
  {n:'Søstrenes kapel',x:28,y:7,k:[
   '############',
   '#..t.uu.t...',
   '#...cAAc....',
   '#...........',
   '#.nn....nn..',
   '#.nn.m..nn..',
   '#...........',
   '#h..........',
   ' o........o ']},
  {n:'Det murede rum',x:36,y:37,k:[
   '#########',
   '#..t.t...',
   '#TT.h.TT.',
   '#....a...',
   ' OO.....O']},
  {n:'Nedgangen',x:46,y:7,k:[
   '#############',
   '#..t.....t...',
   '#S..........S',
   '#............',
   '#.....X......',
   '#............',
   '#.........m..',
   '#S..........S',
   ' ....k...oo. ']}],
  bro:[[47,48,2,4],[14,37,3,10],[24,29,6,3],[33,16,3,10],[50,16,4,10],[39,34,2,4]]},

 {rum:[
  {n:'Kryptens trappe',x:26,y:50,k:[
   '####....####',
   '#.t......t..',
   '#b........b.',
   '#...........',
   '#.....@.....',
   '#...........',
   ' .o......o. ']},
  {n:'Forhallen',x:21,y:33,k:[
   '#########....#########',
   '#..t..u........u..t...',
   '#P...................P',
   '#....TT........TT.....',
   '#.....................',
   '......................',
   '........m......m......',
   '......................',
   '#....TT........TT.....',
   '#.....................',
   '#P...................P',
   '#..r...............o..',
   ' ....................  ']},
  {n:'Brødrenes grave',x:4,y:34,k:[
   '############',
   '#..t....t...',
   '#TT.TT.TT...',
   '#...........',
   '#...........',
   '#TT.TT......',
   '#....m......',
   '#TT.TT..k...',
   '#...........',
   ' h..OO..... ']},
  {n:'Abbedens skatte',x:48,y:34,k:[
   '############',
   '#..t....t...',
   '#RRR....RRR.',
   '#...........',
   '........m...',
   '............',
   '............',
   '#..DDD......',
   '#........a..',
   ' h...OOO..h ']},
  {n:'Abbedens krypt',x:21,y:6,k:[
   '######################',
   '#..t...u..AA..u...t...',
   '#P........cc.........P',
   '#.....................',
   '#..b...............b..',
   '#.....................',
   '#.....................',
   '#.........Z...........',
   '#.....................',
   '#.....................',
   '#.....................',
   '#..b...............b..',
   '#.....................',
   '#P...................P',
   ' .................... ']}],
  bro:[[30,45,4,6],[30,21,4,13],[16,39,5,2],[43,39,5,2]]}]};

/* gulv, vægge og ting ud fra tegningen */
function byg(a,f){
  const L=PLAN[a][f];base(a,f);const F=G.F,g=G.g=new Uint8Array(N*N),room=G.room=new Uint8Array(N*N),T=G.hgt=new Float32Array(N*N);let E=null;G.rooms=[];G.plads=[];
  const P=(m,x,y,o={})=>G.props.push({m,x,y,r:R()*6,...o}),lamp=(x,y,o={})=>{G.lamps.push({x,y,...o});G.lights.push({x,y,r:o.lr||6.8,i:o.li||1,c:o.cold?'cold':'warm'})},flokke=[],altre=[],laes={};
  for(const[x,y,w,h]of L.bro)for(let j=0;j<h;j++)for(let i=0;i<w;i++)g[(y+j)*N+x+i]=1;
  L.rum.forEach((q,n)=>q.k.forEach((s,j)=>[...s].forEach((c,i)=>{if(c===' ')return;const x=q.x+i,y=q.y+j,k=y*N+x,X=x+.5,Y=y+.5;if(g[k]===1&&c==='#')return; // en bro bryder muren
    room[k]=n+1;g[k]=c==='#'||c==='%'?3:/[PpBbSTDARVKY]/.test(c)?2:1;if(c==='%')T[k]=.8+R()*.5;
    // de store ting fylder flere felter og sættes én gang
    const foerst=(w,h=1)=>{const id=c+x+','+y;if(laes[id])return false;for(let b=0;b<h;b++)for(let d=0;d<w;d++)laes[c+(x+d)+','+(y+b)]=1;return true};
    if(c===',' ||c==='Y'||c==='g'){E=E||(G.earth=new Float32Array(N*N));E[k]=.75+R()*.25}
    switch(c){
      case'P':P('pillar',X,Y,{r:0});break;case'p':P('stub',X,Y,{r:0});break;case'S':P('statue',X,Y,{r:0});break;
      case'B':case'b':P('brazier',X,Y);lamp(X,Y,{cold:c==='b'});break;
      case't':P('torch',X,y,{r:0,h:1.35});lamp(X,y+.22,{h:1.5,s:.62,lr:5.5,li:.9});break;case'u':P('arch',X,y,{r:0});break;
      case'c':P('candles',X,Y);lamp(X,Y,{s:.3,h:.36,lr:3,li:.75});break;case'l':G.lights.push({x:X,y:Y,r:rnd(1.8,2.8),i:1,c:'lava'});break;
      case'T':if(foerst(2))P('tomb',x+1,Y,{r:R()<.5?0:Math.PI});break;case'D':if(foerst(3))P('bord',x+1.5,Y,{r:0});break;case'A':if(foerst(2))P('alter',x+1,Y,{r:0});break;
      case'V':if(foerst(2,2)){P('broend',x+1,y+1,{r:0});G.lights.push({x:x+1,y:y+1,r:4,i:1,c:'cold'})}break;case'K':if(foerst(3,3)){P('klokke',x+1.5,y+1.5,{r:.5});G.lights.push({x:x+1.5,y:y+1.5,r:4.5,i:.8,c:'warm'})}break;
      case'R':P('reol',X,Y,{r:0});break;case'n':if(c===s[i-1]&&(s.slice(0,i).match(/n+$/)||[''])[0].length%2)break;P('bench',s[i+1]==='n'?X+.5:X,Y,{r:R()<.12?rnd(-.6,.6):0});break;
      case'Y':P(R()<.5?'trae':'trae2',X,Y,{s:rnd(.8,1.05)});break;case'g':P(R()<.75?'grav':'kors',X,Y,{r:rnd(-.12,.12)});break;case'k':P('bones',X,Y);break;case'r':P('rubble',X,Y);break;
      case'o':heap(X,Y,ri(2,5),JUNK[a]);break;case'O':heap(X,Y,ri(4,7),JUNK[a]);break;case'h':G.chests.push({x:X,y:Y,open:0,r:0});break;case'a':altre.push({x:X,y:Y});break;
      case'm':case'M':flokke.push({x:X,y:Y,n:c==='M'?2:1});break;case'*':G.plads.push({x:X,y:Y});break;case'@':G.start={x:X,y:Y};break;case'X':G.exit={x:X,y:Y};break;case'Z':G.herre={x:X,y:Y};break}
    if(c===','&&R()<.55)for(let n=ri(1,2);n--;)P('graes',x+rnd(.1,.9),y+rnd(.1,.9),{s:rnd(.8,1.4)});if(/[.]/.test(c)&&R()<.018)P(pick(['bones','rubble','rubble']),X,Y,{s:rnd(.7,1)})})));
  // rummene, som resten af spillet kender dem
  L.rum.forEach((q,n)=>{const w=Math.max(...q.k.map(s=>s.length)),h=q.k.length;let c=null,b=99;for(let y=q.y;y<q.y+h;y++)for(let x=q.x;x<q.x+w;x++){const d=Math.hypot(x-q.x-w/2,y-q.y-h/2);if(g[y*N+x]===1&&room[y*N+x]===n+1&&d<b){b=d;c=[x,y]}}G.rooms.push({x:q.x+1,y:q.y+1,w:w-1,h:h-1,cx:c[0],cy:c[1],hall:1,n:q.n,last:n===L.rum.length-1})});
  const taet=(c,m)=>{for(let i=0;i<30;i++){const x=c.x+rnd(-m,m),y=c.y+rnd(-m,m);if(open(x,y)&&walkable(c,{x,y}))return{x,y}}return{x:c.x,y:c.y}};
  for(const c of flokke)for(let i=0;i<c.n;i++)flok(taet(c,.8),F.mix,m=>taet(c,3.2-m));
  if(altre.length&&R()<.75){const s=pick(altre);G.shrines.push({...s,k:pick(Object.keys(SHRINES))});P('waystone',s.x,s.y,{s:.62,r:0});G.lights.push({x:s.x,y:s.y,r:3,i:.8,c:'cold'})}
  if(F.boss){G.exit=null;G.boss=foe(F.boss,G.herre.x,G.herre.y)}
  const keep=[...G.chests,...G.shrines,...G.plads,G.start,...(G.exit?[G.exit]:[])];G.pots=G.pots.filter(o=>open(o.x,o.y)&&!keep.some(k=>dist(k,o)<1.2));
  G.kampe=flokke;G.kampe.altre=altre;player(G.start.x,G.start.y,-Math.PI/2);ev('build')}
