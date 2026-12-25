/* DREADFALL: lydkanalerne og effekterne. Effekterne er optagede lyde, og musikken laves i koden. Musik, omgivelser og stemmer ligger i musik.js. */
'use strict';
let AC=null,busS,busM,busA,noiseB,verb,verbG;
/* kanalerne: effekter, musik og omgivelser går hver for sig ind i samme kompressor */
function lydnet(){
  const cmp=AC.createDynamicsCompressor();cmp.threshold.value=-16;cmp.ratio.value=5;cmp.connect(AC.destination);
  busS=AC.createGain();busM=AC.createGain();busA=AC.createGain();for(const b of[busS,busM,busA])b.connect(cmp);
  verb=AC.createConvolver();const n=AC.sampleRate*2.4,ir=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.8)}verb.buffer=ir;verbG=AC.createGain();verbG.gain.value=.55;verb.connect(verbG);verbG.connect(cmp);
  noiseB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  varme=AC.createWaveShaper();const kv=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;kv[i]=Math.tanh(x*2.4)/2.4*1.25}varme.curve=kv;varme.oversample='2x';varme.connect(busS);kanaler={};
  lysere=AC.createBiquadFilter();lysere.type='lowshelf';lysere.frequency.value=230;lysere.gain.value=-9;lysere.connect(varme); // dybden dæmpes lidt, så slaget ligger højere oppe
  volume();
}
function audio(){
  if(AC){if(AC.state!=='running')AC.resume();return}
  try{AC=new(window.AudioContext||window.webkitAudioContext)();lydnet();setInterval(()=>MUSIK.tik(),90)}catch(e){AC=null}
}
function volume(){if(!AC)return;const o=DB.opt;busS.gain.value=o.mute?0:o.vol;busM.gain.value=o.mute?0:o.music*.8;busA.gain.value=o.mute?0:o.omg}
function osc(type,f,f2,t,d,v,bus=busS,wet=0,det=0){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2!==f)o.frequency.exponentialRampToValueAtTime(Math.max(20,f2),t+d);o.detune.value=det;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(bus);if(wet){const w=AC.createGain();w.gain.value=wet;g.connect(w);w.connect(verb)}o.start(t);o.stop(t+d+.02)}
function nz(f,q,t,d,v,bus=busS,wet=0,f2=f,type='bandpass'){const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseB;b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(g);g.connect(bus);if(wet){const w=AC.createGain();w.gain.value=wet;g.connect(w);w.connect(verb)}s.start(t,Math.random()*.4,d+.02)}
/* Optagede lyde. lyd_1.js (LYDE: effekter, stemmer og enkeltlyde) og lyd_2.js (LYDRING: omgivelser i ring) er bygget af tools/lyd/byg.py.
   De korte pakkes ud, når siden er hentet, resten første gang de skal bruges. En lyd, der ikke er klar, bliver bare ikke hørt */
const LYDBANK=(()=>{
  const klar={},gang={},sidst={},HZ=32000;let ud=null;
  const kilde=(n,i)=>i==='ring'?window.LYDRING&&LYDRING[n]:window.LYDE&&LYDE[n]&&LYDE[n][i];
  function pakUd(b64){if(!ud){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;try{ud=new O(1,1,HZ)}catch(e){ud=AC||new O(1,1,44100)}}
    const s=atob(b64),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
    return new Promise((ok,nej)=>{const p=ud.decodeAudioData(b.buffer,ok,nej);if(p&&p.catch)p.catch(nej)})}
  // mp3 lægger lidt stilhed forrest. Et slag skal kunne høres med det samme, så den springes over
  function start(B){const d=B.getChannelData(0),m=Math.min(d.length,B.sampleRate*.12|0);for(let i=0;i<m;i++)if(Math.abs(d[i])>.004)return Math.max(0,i/B.sampleRate-.001);return 0}
  // en ring klippes i begge ender, og enden blandes ind i starten, så samlingen ikke kan høres
  function ring(B){const r=B.sampleRate,k=r*.06|0,x=r*.4|0,a=B.getChannelData(0).subarray(k,B.length-k),n=a.length-x,R=ud.createBuffer(1,n,r),d=R.getChannelData(0);
    d.set(a.subarray(0,n));for(let i=0;i<x;i++){const q=i/x*Math.PI/2;d[i]=a[i]*Math.sin(q)+a[n+i]*Math.cos(q)}return R}
  function hent(n,i){const id=n+i;if(klar[id]||gang[id])return gang[id]||Promise.resolve(klar[id]);const q=kilde(n,i);if(!q||!q[0])return Promise.resolve(null);
    return gang[id]=pakUd(q[0]).then(B=>{const L=i==='ring'?{B:ring(B),fra:0}:{B,fra:start(B)};q[0]=null;delete gang[id];return klar[id]=L},()=>{delete gang[id];return null})}
  function afspil(L,o){const s=AC.createBufferSource(),g=AC.createGain();s.buffer=L.B;s.playbackRate.value=o.r||1;g.gain.value=o.v??1;s.connect(g);g.connect(o.bus||busS);if(o.rum){const w=AC.createGain();w.gain.value=o.rum;g.connect(w);w.connect(verb)}s.start(o.t||AC.currentTime,L.fra)}
  return{hent,
    /* n navn, o: {v styrke, r hastighed, t hvornår, bus, rum, i bestemt udgave, sen: må gerne komme lidt senere} */
    spil(n,o={}){const U=window.LYDE&&LYDE[n];if(!U)return false;let i=o.i??(Math.random()*U.length|0);if(o.i==null&&i===sidst[n]&&U.length>1)i=(i+1)%U.length;sidst[n]=i=Math.min(i,U.length-1);
      const L=klar[n+i],ctx=AC,t=AC.currentTime;if(L){afspil(L,o);return true}
      hent(n,i).then(L=>{const d=AC?AC.currentTime-t:9;if(L&&AC===ctx&&(o.sen||d<.25))afspil(L,o.t?{...o,t:o.t+d}:o)});return true},
    ring:n=>klar[n+'ring']||null,
    async korte(){for(const n in window.LYDE||{})for(let i=0;i<LYDE[n].length;i++)if(LYDE[n][i][1]<1.3&&!/^p_/.test(n))await hent(n,i)},
    async alle(){for(const n in window.LYDE||{})for(let i=0;i<LYDE[n].length;i++)await hent(n,i);for(const n in window.LYDRING||{})await hent(n,'ring')}}
})();
addEventListener('load',()=>setTimeout(()=>LYDBANK.korte(),600));
const lastS={};
/* Hver effekt har sin egen styrke. Tallene er fundet med tools/lyd.js, så slag og eksplosioner også kan høres i en telefons lille
   højttaler, der næsten intet gengiver under 350 Hz. Kanalen "varme" mætter lyden let, og det giver de dybe slag overtoner */
const STYRKE={die:0.68,pot:0.25,ult:1.07,spin:0.66,dash:0.83,guard:0.96,parry:1.83,crack:1.51,smash:1.33,roar:0.87,forge:0.4,ui:0.19,talk:0.34,tung:1.97,legende:0.67,serie:2.09,rival:0.79,frit:0.31,vindstoed:0.35,ambolt:0.84,knit:0.36,torden:1.03,rune:0.63,klokke:0.36,skridt:0.1,hjerte:0.69,swing:0.28,hit:0.78,kill:0.88,hurt:2.26,gold:0.63,item:0.45,rare:0.42,combo:1.14,lvl:0.4,chest:0.49,bolt:0.9,zap:1.18,boom:1.7};
let varme=null,lysere=null,kanaler={};
function kanal(n){let k=kanaler[n];if(!k){k=kanaler[n]=AC.createGain();k.gain.value=STYRKE[n]||1;k.connect(lysere)}return k}
/* f får s(navn, styrke, valg), som spiller en optagelse på effektens egen kanal i en lidt ny tonehøjde hver gang */
const sfx=(n,gap,f)=>(...a)=>{if(!AC||DB.opt.mute)return;const t=AC.currentTime;if(t-(lastS[n]||-9)<gap)return;lastS[n]=t;const bus=kanal(n),p=.95+Math.random()*.1;f((navn,v=1,o={})=>LYDBANK.spil(navn,{...o,v,r:p*(o.r||1),t:o.om?t+o.om:0,bus}),...a)};
const mand=()=>typeof H!=='undefined'&&H&&/^(weaver|knight|binder)$/.test(H.cls);
let stoenT=-9;
const SFX={
  // m: 1 for bue, 2 for magi. Heltens egne skud er pile hos Falkejægeren og magi hos de andre
  swing:sfx('swing',.05,(s,m,b)=>m===2||m&&m!==1&&!(H&&H.cls==='falk')?s('bolt',.45,{r:1.15}):m?s('bue',1,{rum:.05}):s(b?'swingstor':'swing',b?1.2:1,{rum:.05})),
  hit:sfx('hit',.035,(s,c,k)=>{const n=STOF[k];if(c)s('krit',1.15,{rum:.08});s(n||'hit',c?.5:k==='aand'?.6:1,{rum:.08})}),
  kill:sfx('kill',.05,(s,b)=>s(b?'killstor':'kill',b?1.3:1,{rum:.1})),
  hurt:sfx('hurt',.12,s=>{s('hurt',1,{rum:.05});const t=AC.currentTime;if(mand()&&t-stoenT>1.6&&Math.random()<.45){stoenT=t;s('stoen',.8,{om:.03,rum:.08})}}),
  die:sfx('die',.5,s=>s(mand()?'doed':'doedstille',1,{sen:1})),
  tung:sfx('tung',.09,(s,k=1)=>s('tung',.6+.4*k,{rum:.08})),
  gold:sfx('gold',.05,s=>s('gold')),item:sfx('item',.1,s=>s('item')),
  rare:sfx('rare',.2,(s,q)=>s(q>=4?'rare4':q===3?'rare3':'rare',1,{sen:1})),legende:sfx('legende',1.2,s=>s('legende',1,{sen:1})),
  serie:sfx('serie',.2,(s,n=1)=>s('serie',.8+.1*Math.min(4,n),{r:1.08-.05*Math.min(4,n)})),combo:sfx('combo',.3,s=>s('combo')),lvl:sfx('lvl',.3,s=>s('lvl',1,{sen:1})),
  rival:sfx('rival',1,s=>s('rival',1,{sen:1})),frit:sfx('frit',.5,s=>s('frit',1,{sen:1})),vindstoed:sfx('vindstoed',2,s=>s('vindstoed',1,{sen:1})),
  chest:sfx('chest',.2,s=>s('chest',1,{sen:1})),pot:sfx('pot',.1,s=>s('pot')),
  bolt:sfx('bolt',.05,s=>s('bolt',1,{rum:.1})),zap:sfx('zap',.05,s=>s('zap',1,{rum:.12})),boom:sfx('boom',.07,s=>s('boom',1,{rum:.12,sen:1})),ult:sfx('ult',.5,s=>s('ult',1,{sen:1})),
  spin:sfx('spin',.1,s=>s('spin',1,{rum:.05})),dash:sfx('dash',.1,s=>s('dash')),guard:sfx('guard',.1,s=>s('guard',1,{rum:.08})),
  parry:sfx('parry',.08,(s,fint)=>{s('parry',fint?1.15:1,{rum:.15});if(fint)s('tung',.5)}),crack:sfx('crack',.15,s=>s('crack',1,{rum:.12})),
  smash:sfx('smash',.03,(s,k)=>s(k==='kasse'||k==='toende'?'smashtrae':k==='saek'?'smashsaek':'smashkrukke',1,{rum:.06})),
  roar:sfx('roar',.5,s=>s('roar',1,{sen:1})),
  ambolt:sfx('ambolt',.2,(s,v=1)=>s('ambolt',v,{rum:.1})),forge:sfx('forge',.1,s=>s('forge')),knit:sfx('knit',.05,(s,v=1)=>s('knit',v)),
  ui:sfx('ui',.03,s=>s('ui')),talk:sfx('talk',.1,s=>s('talk')),
  torden:sfx('torden',.6,(s,v=1)=>s(v>.7?'torden':'tordenfjern',v>.7?v:v*1.4,{sen:1})),
  rune:sfx('rune',.2,s=>s('rune',1,{sen:1})),
  klokke:sfx('klokke',6,s=>{for(const om of[0,2.6,5.2])s('klokke',1,{om,r:1,sen:1})}),   // klokken over Askeporten
  skridt:sfx('skridt',.1,(s,tema,vejr,k)=>{const o={r:k?1.04:.96};if(vejr==='regn'||vejr==='torden')s('skridtvaad',.7,o);s(vejr==='sne'||tema==='vidde'||tema==='ishule'?'skridtsne':/^(mark|skov|camp|sand|kyst)$/.test(tema)?'skridtjord':'skridtsten',1,o)}),
  hjerte:sfx('hjerte',.5,s=>s('hjerte'))};
/* det, der bliver ramt, giver slaget sin klang. Resten er kød og stof */
const STOF={knogle:'hitknogle',klik:'hitklik',sten:'hitsten'};
function music(n){MUSIK.spil(n)}
