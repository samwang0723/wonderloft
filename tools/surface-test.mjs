import assert from 'node:assert/strict';
import * as T from 'three';
import {prepareAtlas} from '../src/atlas.js';
import {guardSurface} from '../src/surface.js';
import {blink} from '../src/blink.js';

const width=41,height=267;
function pixels(r,g,b){
 const data=new Uint8ClampedArray(width*height*4);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++)
   data.set([r,g+y%19,b,255],4*(y*width+x));
 return data;
}
function image(data){
 return {width,height,data,closed:false,close(){this.closed=true}};
}
function texture(source){
 const t=new T.Texture(source);
 t.flipY=false;t.colorSpace=T.NoColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;
 return t;
}
let retries=0;
globalThis.document={createElement(){
 let source,first;
 return {getContext(){return {
   drawImage(img,x,y){source=img;first=y},
   getImageData(x,y,w,h){return {data:source.data.subarray(first*w*4,(first+h)*w*4)}}
 }}};
}};
const recovered=pixels(127,124,254);
globalThis.Image=class{async decode(){this.data=recovered}};
const parser={
 json:{materials:[{normalTexture:{index:0}}],textures:[{source:0}],images:[{bufferView:19,mimeType:'image/png'}]},
 async getDependency(type,id){
   assert.equal(type,'bufferView');assert.equal(id,19);
   retries++;return new Uint8Array([1]);
 }
};
const mr=image(pixels(255,138,0)),bad=image(pixels(127,124,254));
bad.data.fill(0,128*width*4,256*width*4);
const material=new T.MeshStandardMaterial();
material.normalMap=texture(bad);
material.roughnessMap=material.metalnessMap=texture(mr);
for(const slot of ['normalMap','roughnessMap']){
 await prepareAtlas(material,parser,slot);
 const map=material[slot];
 assert(map.isDataTexture&&map.generateMipmaps&&!map.flipY);
 assert.equal(map.colorSpace,T.NoColorSpace);
 assert.equal(map.minFilter,T.LinearMipmapLinearFilter);
 assert.equal(map.wrapS,T.RepeatWrapping);
 assert.equal(map.image.width,width);assert.equal(map.image.height,height);
 assert.deepEqual(map.image.data,new Uint8Array(slot==='normalMap'?recovered:mr.data));
}
assert.equal(retries,1);assert(bad.closed&&mr.closed);
assert.equal(material.metalnessMap,material.roughnessMap);
const blocked=image(new Uint8Array(width*height*4)),blockedMat={normalMap:texture(blocked)};
await prepareAtlas(blockedMat,{...parser,getDependency(){throw Error('Unavailable')}},'normalMap');
assert(!blocked.closed&&blockedMat.normalMap.image===blocked);

const original=T.ShaderChunk.normal_fragment_maps;
const eye=blink(material);
guardSurface(material,.59);
const shader={...T.ShaderLib.standard,uniforms:{}};
material.onBeforeCompile(shader);
assert.equal(shader.uniforms.uBlink,eye);
assert(shader.fragmentShader.includes('uBlink >'));
assert(shader.fragmentShader.includes('mapN.z < .5'));
assert(shader.fragmentShader.includes('texelMetalness.r < .5'));
assert(shader.fragmentShader.includes('0.59 : texelRoughness.g'));
assert.equal(T.ShaderChunk.normal_fragment_maps,original);
console.log('Pass: numeric maps, retry, single packed upload, shader recovery and blink composition.');
