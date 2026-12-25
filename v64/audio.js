/* Askedyb: al lyd laves i koden. Her er lydkanalerne og effekterne; musik og omgivelser ligger i musik.js. */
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
const lastS={};
/* Hver effekt har sin egen styrke. Tallene er fundet med tools/lyd.js, så slag og eksplosioner også kan høres i en telefons lille
   højttaler, der næsten intet gengiver under 350 Hz. Kanalen "varme" mætter lyden let, og det giver de dybe slag overtoner */
const STYRKE={ambolt:1.6,knit:2,tung:6,legende:1.2,serie:2.7,rival:4,frit:.75,vindstoed:2.4,klokke:1.1,swing:4.18,hit:6.63,kill:9,hurt:7.89,gold:3.38,item:1.73,rare:0.85,chest:9,lvl:1.07,combo:3.99,bolt:8.55,zap:3.74,boom:9,spin:5.29,dash:6.33,pot:1.71,guard:5.99,parry:6.95,crack:9,ult:1.8,smash:3.71,roar:4.32,die:3.47,ui:5.31,forge:5.62,talk:9,torden:4.52,rune:1.19,skridt:6.87,hjerte:9};
let varme=null,lysere=null,kanaler={};
function kanal(n){let k=kanaler[n];if(!k){k=kanaler[n]=AC.createGain();k.gain.value=STYRKE[n]||1;k.connect(lysere)}return k}
const sfx=(n,gap,f)=>(...a)=>{if(!AC||DB.opt.mute)return;const t=AC.currentTime;if(t-(lastS[n]||-9)<gap)return;lastS[n]=t;const b=busS;busS=kanal(n);try{f(t,1+Math.random()*.16-.08,...a)}finally{busS=b}};
const SFX={
  swing:sfx('swing',.05,(t,p,m,b)=>b&&!m?(nz(620*p,1,t,.26,.55,busS,.15,2600),osc('sine',120*p,60,t,.16,.25)):m?nz(900*p,1.2,t,.16,.2,busS,.1,2200):nz(1300*p,1.4,t,.14,.32,busS,.05,3400)),
  hit:sfx('hit',.035,(t,p,c,k)=>{nz(1900*p,.8,t,.05,.6);nz(780*p,.6,t,.09,.9);osc('triangle',430*p,150,t,.075,.4);osc('sine',165*p,55,t,.13,c?.8:.5);const s=STOF[k];if(s)s(t,p);if(c){osc('triangle',1250*p,620,t,.18,.22,busS,.5);osc('sine',80,34,t,.28,.8)}}),
  kill:sfx('kill',.05,(t,p,big)=>{nz(950*p,.6,t,.26,.8,busS,.2,220);osc('triangle',360*p,85,t,big?.3:.16,.4);osc('sine',130*p,36,t,big?.6:.28,.8);for(let i=0;i<(big?6:3);i++)nz(2600*p,6,t+.04+i*.045*Math.random()*2,.035,.35)}),
  hurt:sfx('hurt',.12,(t,p)=>{osc('sawtooth',190*p,80,t,.2,.3);nz(600,.7,t,.12,.5)}),
  gold:sfx('gold',.05,(t,p)=>{osc('triangle',1500*p,1700,t,.1,.14);osc('triangle',2100*p,2300,t+.05,.16,.12,busS,.2)}),
  item:sfx('item',.1,t=>[392,587,784].forEach((f,i)=>osc('triangle',f,f,t+i*.06,.3,.18,busS,.3))),
  // et tungt slag: dybt nede for høretelefoner, og en krop omkring 400 Hz, som en telefons lille højttaler også kan give
  tung:sfx('tung',.09,(t,p,k=1)=>{osc('sine',118*p,34,t,.2+.12*k,.95);osc('triangle',620*p,210,t,.13,1.5*k);osc('square',310*p,90,t,.08,.5);nz(850*p,.7,t,.15,2.6*k,busS,.12,320);nz(2300,.9,t,.02,.8)}),
  legende:sfx('legende',1.2,t=>{osc('sine',52,36,t,1.6,.9);nz(300,.7,t,.5,.5,busS,.6,90);[196,294,392,587,784,1175].forEach((f,i)=>{osc('sine',f,f,t+.1+i*.07,2.2,.24,busS,.9);osc('triangle',f*2.003,f*2,t+.1+i*.07,.9,.05,busS,.8)});nz(5200,1.4,t+.12,1.1,.12,busS,.9,8200)}),
  serie:sfx('serie',.2,(t,p,n=1)=>{const g=[262,311,370,440][n-1]||440;[1,1.5,2].slice(0,1+Math.min(2,n)).forEach((q,i)=>osc('triangle',g*q,g*q,t+i*.055,.5,.28,busS,.5));osc('sine',95,45,t,.3,.7);nz(900,.8,t,.22,.4,busS,.2,2600)}),
  rival:sfx('rival',1,(t,p)=>{osc('sawtooth',92*p,58,t,.9,.3,busS,.4);osc('sawtooth',97*p,55,t,.9,.25,busS,.4,12);osc('triangle',233,220,t+.05,1.1,.25,busS,.7);osc('triangle',247,233,t+.05,1.1,.2,busS,.7);osc('sine',60,34,t,.7,.8)}),
  frit:sfx('frit',.5,t=>{[392,494,587,784].forEach((f,i)=>osc('sine',f,f,t+i*.13,1.5,.26,busS,.9));nz(700,.6,t,.7,.25,busS,.3,1500)}),
  vindstoed:sfx('vindstoed',2,t=>{nz(320,.7,t,2.6,.5,busS,.2,900);nz(900,1.2,t+.3,2.2,.35,busS,.2,420);nz(2600,.8,t+.1,1.8,.12,busS,.1,1500)}),
  rare:sfx('rare',.2,(t,p,q)=>{(q>=4?[262,392,523,784,1047]:q===3?[294,440,587,880]:[330,494,659]).forEach((f,i)=>osc('sine',f,f,t+i*.08,1.3,.24,busS,.9));osc('sine',65,48,t,.9,.5)}),
  chest:sfx('chest',.2,t=>{nz(480,2,t,.35,.8,busS,.3,1300);nz(2600,4,t+.02,.05,.3,busS,.4);osc('triangle',90,130,t,.3,.3)}),
  lvl:sfx('lvl',.3,t=>[196,294,392,494,587,784].forEach((f,i)=>osc('triangle',f,f,t+i*.07,1.1,.22,busS,.8))),
  combo:sfx('combo',.3,t=>[440,660,880].forEach((f,i)=>osc('sawtooth',f,f,t+i*.05,.3,.08,busS,.8))),
  bolt:sfx('bolt',.05,(t,p)=>{nz(700*p,.8,t,.3,.35,busS,.3,2400);osc('sawtooth',330*p,110,t,.26,.14,busS,.4)}),
  zap:sfx('zap',.05,(t,p)=>{for(let i=0;i<5;i++)nz(3200*p*(1+Math.random()),2,t+i*.03,.04,.5,busS,.3);osc('square',900*p,90,t,.18,.12,busS,.4)}),
  boom:sfx('boom',.07,(t,p)=>{nz(1100*p,.5,t,.4,.8,busS,.4,170);nz(260*p,.5,t,.5,1,busS,.5,60,'lowpass');osc('triangle',300*p,60,t,.22,.4);osc('sine',95*p,28,t,.5,1)}),
  spin:sfx('spin',.1,(t,p)=>{nz(700*p,1.2,t,.55,.45,busS,.3,2600);osc('sawtooth',90*p,180,t,.5,.12)}),
  dash:sfx('dash',.1,(t,p)=>nz(500*p,.9,t,.22,.5,busS,.2,3600)),pot:sfx('pot',.1,t=>[300,420,560].forEach((f,i)=>osc('sine',f,f*1.25,t+i*.08,.12,.28,busS,.2))),
  guard:sfx('guard',.1,(t,p)=>{nz(2400*p,2,t,.09,.3,busS,.1,3600);osc('triangle',620*p,880,t,.1,.1)}),
  parry:sfx('parry',.08,(t,p,f)=>{for(const[q,v]of[[1960,.22],[2930,.15],[4400,.08]])osc('triangle',q*p,q*p*.985,t,f?.75:.4,v,busS,.6);nz(5200*p,1.2,t,.06,.7);osc('sine',170*p,60,t,.16,.6);if(f){osc('sine',784,784,t+.05,.9,.14,busS,.9);osc('sine',1175,1175,t+.1,.9,.1,busS,.9)}}),
  crack:sfx('crack',.15,(t,p)=>{nz(1500*p,.8,t,.16,1.4,busS,.2,400);for(let i=0;i<4;i++)nz((1100+i*500)*p,4,t+.05+i*.04,.04,.7,busS,.3);osc('square',240*p,70,t,.18,.22);osc('sine',90*p,40,t,.35,.7)}),
  ult:sfx('ult',.5,t=>{osc('sine',55,110,t,.5,.8);osc('sawtooth',110,440,t,.45,.16,busS,.9);for(const[i,f]of[311,466,622,932].entries())osc('sine',f,f*1.01,t+.1+i*.05,1.3,.13,busS,1);nz(400,.6,t,.5,.6,busS,.6,4200)}),
  smash:sfx('smash',.03,(t,p,k)=>{if(k==='kasse'||k==='toende'){nz(700*p,1.1,t,.12,.7,busS,.1,240);for(let i=0;i<4;i++)nz((900+i*350)*p,5,t+.02+i*.03*Math.random()*2,.05,.45);osc('triangle',210*p,90,t,.1,.4)}else if(k==='saek')nz(420*p,.8,t,.16,.6,busS,0,180);else{nz(3400*p,1.5,t,.09,.45,busS,.1,1800);for(let i=0;i<6;i++){const f=(1500+Math.random()*2600)*p;osc('triangle',f,f*.92,t+.01+i*.028*Math.random()*2,.07,.1,busS,.15)}}}),
  roar:sfx('roar',.5,t=>{osc('sawtooth',95,42,t,1.6,.5,busS,.9);osc('sawtooth',99,45,t,1.5,.4,busS,.9,14);nz(320,.8,t,1.5,.7,busS,.8,120)}),die:sfx('die',.5,t=>{osc('sawtooth',200,38,t,1.8,.4,busS,.8);osc('sine',98,32,t,2,.7)}),
  ambolt:sfx('ambolt',.2,(t,p,v=1)=>{for(const[f,a,l]of[[1180,.2,.5],[2210,.13,.38],[3540,.07,.26]])osc('triangle',f*p,f*p*.992,t,l,a*v*2.2,busS,.5);nz(3800*p,2,t,.05,.5*v);osc('sine',220*p,110,t,.09,.35*v)}),knit:sfx('knit',.05,(t,p,v=1)=>{for(let i=0,n=1+Math.random()*3|0;i<n;i++)nz((1400+Math.random()*2200)*p,5,t+i*Math.random()*.09,.025,.8*v,busS,.1);if(Math.random()<.25)nz(420*p,1.4,t,.09,.5*v,busS,.1,180)}),
  ui:sfx('ui',.03,t=>nz(1800,3,t,.04,.25)),forge:sfx('forge',.1,t=>{osc('square',1800,1500,t,.25,.12,busS,.6);nz(3000,3,t,.12,.5)}),talk:sfx('talk',.1,(t,p)=>osc('sine',180*p,150,t,.09,.12,busS,.2)),
  torden:sfx('torden',.6,(t,p,v=1)=>{if(v>.7){nz(3400,.5,t,.09,.9*v,busS,.6,900);nz(1500,.6,t+.05,.3,.7*v,busS,.7,200)}nz(150*p,.6,t+.03,2.6,1*v,busS,.8,42,'lowpass');osc('sine',62*p,28,t+.04,1.8,.6*v,busS,.4);nz(110*p,.8,t+.7,2.4,.5*v,busS,.8,40,'lowpass')}),
  rune:sfx('rune',.2,t=>{[220,330,440,660].forEach((f,i)=>osc('sine',f,f*1.005,t+i*.09,1.5,.16,busS,1));osc('sine',55,82,t,1.2,.4,busS,.5);nz(2600,3,t+.2,.9,.08,busS,1,5200)}),
  klokke:sfx('klokke',6,(t,p)=>{for(const d of[0,2.4,4.8])for(const[k,a,l]of[[1,.3,4.5],[2,.18,3.4],[2.4,.13,2.8],[3,.08,2],[4.5,.05,1.2]])osc('sine',110*p*k,110*p*k*.997,t+d,l,a,busS,.7)}),   // klokken over Askeporten
  skridt:sfx('skridt',.1,(t,p,tema,vejr,k)=>{const q=k?1.08:.94;if(vejr==='sne'||tema==='vidde'||tema==='ishule')nz(1700*p*q,1.6,t,.09,.1,busS,0,2600);else if(tema==='mark'||tema==='skov'||tema==='camp'||tema==='sand')nz(260*p*q,.9,t,.07,.17,busS,0,120);else if(tema==='slagge'||tema==='glod'){nz(620*p*q,1.1,t,.06,.14,busS,.05,260);nz(2300*p,3,t+.02,.02,.05)}else{nz(1250*p*q,1.8,t,.028,.13,busS,.25);osc('sine',150*p*q,90,t,.04,.1)}if(vejr==='regn'||vejr==='torden')nz(2100*p,1.2,t+.01,.08,.09,busS,.1,3600)}),
  hjerte:sfx('hjerte',.5,t=>{osc('sine',62,40,t,.14,.4);osc('sine',56,36,t+.2,.16,.3)})};
/* det, der bliver ramt, giver slaget sin klang */
const STOF={knogle:(t,p)=>{for(let i=0;i<3;i++)nz((2100+Math.random()*1700)*p,7,t+i*.018,.025,.4)},klik:(t,p)=>{nz(2900*p,3,t,.04,.4);osc('square',420*p,160,t,.05,.07)},sten:(t,p)=>{nz(1500*p,3,t,.05,.45,busS,.2);osc('triangle',520*p,300,t,.09,.16,busS,.2)},slagge:(t,p)=>nz(3200*p,.8,t,.16,.2,busS,.2,1200),aand:(t,p)=>osc('sine',780*p,330,t,.18,.12,busS,.7),munk:(t,p)=>nz(260*p,1,t,.09,.45,busS,0,130)};
function music(n){MUSIK.spil(n)}
