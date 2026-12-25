// Short outdoor sounds separated by quiet. No continuous ambience source.
const outdoors={
 day:  {level:.24,gap:19},
 night:{level:.18,gap:24},
 rain: {level:.23,gap:7}
};

export function ambience(){
 let ctx,mix,enabled=false,speaking=false,scene,current,spot,timer,version=0;
 const clips=new Map();
 function level(){
  if(!mix)return;
  const quiet=!enabled||document.hidden;
  mix.gain.setTargetAtTime(quiet?0:speaking?.12:1,ctx.currentTime,quiet?.002:speaking?.018:.15);
 }
 // Resume during the user gesture, before fetching the selected clip.
 function unlock(){
  if(!ctx){
   const Audio=globalThis.AudioContext||globalThis.webkitAudioContext;
   if(!Audio)return null;
   try{
    ctx=new Audio();
    mix=ctx.createGain();mix.gain.value=0;mix.connect(ctx.destination);
    level();
   }catch{ctx=mix=null;return null}
  }
  if(ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{});
  return ctx;
 }
 function load(name){
  if(!clips.has(name)){
   const clip=fetch('./audio/'+name+'.mp3').then(r=>{
    if(!r.ok)throw Error('Missing ambience');
    return r.arrayBuffer();
   }).then(data=>ctx.decodeAudioData(data)).catch(()=>{
    // A later change of scene can retry. Silence is safe even when offline.
    clips.delete(name);return null;
   });
   clips.set(name,clip);
  }
  return clips.get(name);
 }
 async function play(name,id){
  const buffer=await load(name);
  if(id!==version||!buffer||document.hidden)return;
  const {level,gap}=outdoors[name],t=ctx.currentTime;
  const src=ctx.createBufferSource(),env=ctx.createGain();
  const fade=Math.min(.12,buffer.duration/3);
  src.buffer=buffer;
  env.gain.setValueAtTime(0,t);
  env.gain.linearRampToValueAtTime(level,t+fade);
  env.gain.setValueAtTime(level,t+buffer.duration-fade);
  env.gain.linearRampToValueAtTime(0,t+buffer.duration);
  src.connect(env).connect(mix);
  spot={src,env};
  src.onended=()=>{
   src.disconnect();env.disconnect();
   if(id!==version)return;
   spot=null;
   timer=setTimeout(()=>play(name,id),gap*1000);
  };
  src.start();
 }
 function refresh(){
  const next=enabled&&!document.hidden&&unlock()?scene:null;
  level();
  if(current===next)return;
  version++;current=next;clearTimeout(timer);
  if(spot){
   const t=ctx.currentTime,{src,env}=spot;
   const gain=env.gain,value=gain.value;
   gain.cancelScheduledValues(t);
   gain.setValueAtTime(value,t);
   gain.linearRampToValueAtTime(0,t+.012);
   src.stop(t+.013);spot=null;
  }
  if(next)play(next,version);
 }
 document.addEventListener('visibilitychange',refresh);
 function sync(s){
  enabled=s.sound;
  scene=s.weather==='Rain'?'rain':s.weather==='Snow'?null:s.time==='Day'?'day':'night';
  refresh();
 }
 function duck(active){
  speaking=active;level();
 }
 function click(){
  if(!enabled||speaking||document.hidden||!unlock()||ctx.state!=='running')return;
  // A single damped, downward tap with a smooth attack and release.
  const t=ctx.currentTime,tap=ctx.createOscillator(),env=ctx.createGain();
  tap.frequency.setValueAtTime(540,t);
  tap.frequency.exponentialRampToValueAtTime(170,t+.024);
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(.032,t+.002);
  env.gain.exponentialRampToValueAtTime(.0001,t+.032);
  tap.connect(env).connect(mix);tap.start(t);tap.stop(t+.034);
 }
 return {sync,click,unlock,duck};
}
