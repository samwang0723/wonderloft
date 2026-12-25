import assert from 'node:assert/strict';
import {ambience} from '../src/audio.js';
import {readFileSync} from 'node:fs';

for(const file of ['day','night','rain']){
 const bytes=readFileSync(new URL('../dist/audio/'+file+'.mp3',import.meta.url));
 assert(bytes.length>1000 && (bytes.toString('ascii',0,3)==='ID3'||(bytes.readUInt16BE(0)&0xffe0)===0xffe0),'Missing audio data for '+file);
}

globalThis.document=Object.assign(new EventTarget(),{hidden:false});
const clips=[],requests=[],taps=[],timers=new Map();
let contexts=0,nextTimer=0;
globalThis.setTimeout=(fn,ms)=>{timers.set(++nextTimer,{fn,ms});return nextTimer};
globalThis.clearTimeout=id=>timers.delete(id);
globalThis.fetch=path=>new Promise(resolve=>requests.push({
 path,finish:(ok=true)=>resolve({ok,arrayBuffer:()=>path})
}));
const settle=()=>new Promise(resolve=>setImmediate(resolve));
const param=()=>({
 value:0,cancelScheduledValues(){},
 setValueAtTime(v){this.value=v},linearRampToValueAtTime(v){this.value=v},
 exponentialRampToValueAtTime(v){this.value=v},setTargetAtTime(v){this.value=v}
});
class Node{
 connect(node){this.output=node;return node}
 disconnect(){this.output=null}
 start(){this.started=true}
 stop(t){this.stopAt=t}
}
globalThis.AudioContext=class{
 constructor(){contexts++;this.currentTime=1;this.state='suspended';this.destination=new Node()}
 async resume(){this.state='running'}
 createGain(){return Object.assign(new Node(),{gain:param()})}
 createBufferSource(){const n=new Node();clips.push(n);return n}
 createOscillator(){const n=Object.assign(new Node(),{frequency:param()});taps.push(n);return n}
 async decodeAudioData(path){return {path,duration:6}}
};
const audio=ambience();
function theme(time='Day',weather='Clear',sound=true){audio.sync({time,weather,sound})}
function hide(hidden){
 document.hidden=hidden;document.dispatchEvent(new Event('visibilitychange'));
}
theme('Day','Clear',false);audio.click();
assert.equal(contexts,0);
const ctx=audio.unlock();
assert.equal(ctx.state,'running');assert.equal(audio.unlock(),ctx);
assert.equal(requests.length,0,'explicit replay does not enable ambience');
theme();theme('Day','Cloudy');
assert.equal(requests.length,1);assert.equal(requests[0].path,'./audio/day.mp3');
theme('Sunset');theme('Night');
assert.equal(requests.length,2);
requests[0].finish();await settle();
assert.equal(clips.length,0,'stale day sample must not play at night');
requests[1].finish();await settle();
const first=clips[0],mix=first.output.output;
assert.equal(first.buffer.path,'./audio/night.mp3');
assert(first.started&&!first.loop);assert.equal(mix.output,ctx.destination);
assert.equal(contexts,1);assert.equal(mix.gain.value,1);
audio.duck(true);audio.click();
assert(mix.gain.value<.2);assert.equal(taps.length,0);
audio.duck(false);audio.click();assert.equal(mix.gain.value,1);
assert.equal(taps.length,1);assert(taps[0].stopAt<ctx.currentTime+.05);
first.onended();assert.equal(clips.length,1);
const [id,{fn,ms}]=timers.entries().next().value;
assert(ms>=10000);timers.delete(id);fn();await settle();
assert.equal(clips.length,2);assert.equal(requests.length,2,'reuse decoded sample');
hide(true);assert.equal(mix.gain.value,0);
assert(clips[1].stopAt<ctx.currentTime+.02);
clips[1].onended();assert.equal(timers.size,0);
theme('Night','Rain');assert.equal(requests.length,2);
hide(false);assert.equal(requests[2].path,'./audio/rain.mp3');
theme('Night','Rain',false);
requests[2].finish();await settle();
assert.equal(clips.length,2,'mute invalidates pending decode');
theme('Night','Rain');await settle();assert.equal(clips.length,3);
clips[2].onended();assert.equal(timers.size,1);
theme('Day','Snow');assert.equal(timers.size,0);assert.equal(requests.length,3);
theme();await settle();
assert.equal(clips[3].buffer.path,'./audio/day.mp3');
theme('Day','Clear',false);audio.duck(false);assert.equal(mix.gain.value,0);
assert(clips[3].stopAt<ctx.currentTime+.02);
const offline=ambience();
offline.sync({time:'Day',sound:true});requests[3].finish(false);await settle();
assert.equal(clips.length,4);assert.equal(timers.size,0);
delete globalThis.AudioContext;
const silent=ambience();silent.sync({time:'Day',sound:true});silent.click();
assert.equal(silent.unlock(),null);assert.equal(requests.length,4);
console.log('Pass: single-shot nature clips, gaps, mute, speech ducking, weather, stale loads, offline and visibility.');
