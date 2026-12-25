// Quiet synthesized environmental sound only. No samples or network access.
export function ambience(){
 let ctx,master,air,tone,rumble;
 function setup(){
  ctx=new AudioContext();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
  let n=ctx.sampleRate*7,b=ctx.createBuffer(2,n,ctx.sampleRate);
  for(let j=0;j<2;j++){let v=b.getChannelData(j);for(let i=0;i<n;i++)v[i]=Math.random()*2-1}
  const source=ctx.createBufferSource();source.buffer=b;source.loop=true;
  air=ctx.createBiquadFilter();air.type='lowpass';tone=ctx.createGain();source.connect(air).connect(tone).connect(master);
  rumble=ctx.createBiquadFilter();rumble.type='bandpass';rumble.frequency.value=220;rumble.Q.value=.7;source.connect(rumble).connect(master);
  const lfo=ctx.createOscillator();lfo.frequency.value=.17;let gain=ctx.createGain();gain.gain.value=60;lfo.connect(gain).connect(rumble.frequency);lfo.start();source.start()
 }
 function sync(s){
  if(!s.sound&&!ctx)return;
  if(!ctx)setup();
  if(s.sound)ctx.resume();
  const t=ctx.currentTime,r=s.weather==='Rain';
  air.frequency.setTargetAtTime(r?6800:s.weather==='Snow'?430:1200,t,.18);
  tone.gain.setTargetAtTime(r?.48:.15,t,.14);
  master.gain.setTargetAtTime(s.sound?(r?.22:s.time==='Night'?.067:.103):0,t,.13)
 }
 function click(){
  if(!ctx||master.gain.value<.001)return;
  let s=ctx.createBufferSource(),l=ctx.createBuffer(1,1600,ctx.sampleRate),a=l.getChannelData(0);
  for(let i=0;i<a.length;i++)a[i]=(Math.random()-.5)*Math.exp(-i/90);
  s.buffer=l;s.connect(master);s.start();
 }
 return {sync,click}
}
