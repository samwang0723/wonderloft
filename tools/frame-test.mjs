import assert from 'node:assert/strict';
import * as T from 'three';
import {blackFrame,recoverFrame} from '../src/frame-check.js';
import {prepareAtlas} from '../src/atlas.js';
import {focus} from '../src/focus.js';

// A black room can still have a correctly lit boy and props. Ignore sky.
function sample(level,normal){
 const pixels=new Uint8Array(64*64*4);
 for(let j=0;j<2700;j++){
   const value=j<normal?146:level;
   pixels.set([value,value,value,255],4*j);
 }
 return pixels;
}
assert.equal(blackFrame(sample(0,2700),false),false);
assert.equal(blackFrame(sample(32,200),true),false);
assert.equal(blackFrame(sample(17,900),true),true);
assert.equal(blackFrame(sample(13,420),false),true);
assert.equal(blackFrame(new Uint8Array(64*64*4),false),false);
const recovery=(cached,...checks)=>{
 let log='';
 recoverFrame(cached,()=>checks.shift(),()=>log+='D',()=>log+='S');
 return log;
};
assert.equal(recovery(true,false),'');
assert.equal(recovery(true,true,false),'D');
assert.equal(recovery(true,true,true),'DS');
assert.equal(recovery(false,true),'S');
assert.equal(recovery(false,false),'');
globalThis.matchMedia=()=>({matches:false});
const calls=[],scene=new T.Scene(),camera=new T.OrthographicCamera(),anchor=new T.Group();
scene.add(anchor);
const renderer={
 getDrawingBufferSize:v=>v.set(1440,900),
 setRenderTarget:target=>calls.push(target?'bind':'release'),
 render:s=>calls.push(s===scene?anchor.visible?'lit':'background':'plate')
};
const render=focus(renderer,scene,camera,anchor);
for(const [width,height] of [[393,661],[390,844],[844,390],[354,594]]){
 globalThis.innerWidth=width;globalThis.innerHeight=height;
 for(const close of [true,false]){
   assert.equal(render(close,0,false),false);
   assert.deepEqual(calls.splice(0),['lit']);
 }
}
globalThis.innerWidth=1280;globalThis.innerHeight=800;
assert.equal(render(true,1,false),true);
assert.deepEqual(calls.splice(0),['bind','background','release','plate','lit']);
render(true,1,false);
assert.deepEqual(calls.splice(0),['plate','lit']);
assert.equal(camera.layers.mask,1);assert(renderer.autoClear&&anchor.visible);
globalThis.matchMedia=()=>({matches:true});
const tablet=focus(renderer,scene,camera,anchor);
assert.equal(tablet(true,1,false),false);
assert.deepEqual(calls.splice(0),['lit']);

// Confirm that the short final strip, winding and original filter survive.
const w=96,h=275,pixels=new Uint8ClampedArray(w*h*4);
for(let y=0;y<h;y++)for(let x=0;x<w;x++)pixels.set([y%256,x,153,255],(y*w+x)*4);
let y0=-1,closed=false;
const ctx={
 drawImage(src,x,y){y0=y},
 getImageData(x,y,width,height){return {data:pixels.subarray(y0*w*4,(y0+height)*w*4)}}
};
globalThis.document={createElement:()=>({getContext:()=>ctx})};
const image={width:w,height:h,close(){closed=true}};
const mat={map:new T.Texture(image)};
mat.map.flipY=false;mat.map.colorSpace=T.SRGBColorSpace;mat.map.wrapS=T.RepeatWrapping;
await prepareAtlas(mat,null);
assert(closed&&mat.map.isDataTexture&&mat.map.generateMipmaps);
assert.equal(mat.map.flipY,false);assert.equal(mat.map.colorSpace,T.SRGBColorSpace);
assert.equal(mat.map.wrapS,T.RepeatWrapping);assert.equal(mat.map.minFilter,T.LinearMipMapLinearFilter);
assert.deepEqual(mat.map.image.data,new Uint8Array(pixels.buffer));
console.log('Pass: typed atlas, mobile direct, desktop cache, day/night black-frame detection and recovery.');
