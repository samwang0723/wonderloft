import {createCanvas,loadImage} from '@napi-rs/canvas';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {unpack} from '../src/unpack.js';
import {checkRoom} from '../src/health.js';
import {littleBoard} from '../src/little-board.js';
import {interior} from '../src/interior.js';
import {slideHeight} from '../src/chute.js';
import meta from '../src/assets.json' with {type:'json'};
// Node-only structure and behavior regression tests. Browser QA covers paint.
globalThis.self=globalThis;
globalThis.createImageBitmap=async blob=>loadImage(Buffer.from(await blob.arrayBuffer()));
globalThis.document={createElement:()=>createCanvas(1,1)};
const raw=new Uint8Array(meta.length);
for(const p of meta.parts){
 const b=readFileSync('dist/art/'+p.name);unpack(p.mode==='raw'?b:gunzipSync(b),p,raw)
}
const room=(await new GLTFLoader().parseAsync(raw.buffer,'')).scene.getObjectByProperty('isMesh',true);
const scene=new T.Scene(),rig=interior(room,scene);
for(const time of ['Day','Sunset','Night'])for(const weather of ['Clear','Cloudy','Rain','Snow']){
 const lamp=time!=='Day',state={time,weather,lamp,bed:lamp,tent:lamp,laptop:true};
 rig.sync(state);assert.equal(lamp,rig.lighting.lights[0].intensity>0);
 for(const pt of rig.lighting.lights)assert(Number.isFinite(pt.intensity));
 rig.sync({...state,lamp:false});assert.equal(rig.lighting.lights[0].intensity,0);
}
// Keep the window projection, oak, textile and numeric-map guard in the
// same shader. A changed Three.js chunk token can silently drop a layer.
const shader={...T.ShaderLib.standard,uniforms:{}};
room.material.onBeforeCompile(shader);
for(const key of ['finishes','oakBoards','beam','slope','sunColor'])assert(shader.uniforms[key],key);
for(const code of ['vTint','oakWeight','texelRoughness.r','mapN.z < .5','windowDistance'])
 assert(shader.fragmentShader.includes(code),code);
const missing=[];
scene.traverse(obj=>{
 if(!obj.isMesh||obj.isInstancedMesh)return;
 const g=obj.geometry;
 if(obj.material.map){
  const img=obj.material.map.image;
  if(!img.width||!img.height)missing.push(obj.name);
 }
 if(g.attributes.ao)assert.equal(g.attributes.ao.count,g.attributes.position.count);
});
assert.deepEqual(missing,[]);
for(const label of ['Linen cushion','Folded cotton throw','Birch climbing panel','Study desk fittings','Play table and quilt','Alphabet block A']){
 assert(scene.getObjectByName(label),'Missing '+label);
}
console.log('Pass: fitted surfaces, combined room shader, map dimensions and occlusion channels.');
const small=littleBoard(scene);
assert.equal(small.group.parent,scene);
scene.updateMatrixWorld(true);
// The cutaway used to hide the stand and the bottom of the chest. Test
// the lowest orbit as well as the near-frontal phone view at night.
const corner=scene.getObjectByName('Arts and music');
const drawing=corner.getObjectByName('Crayon drawing').material.map;
assert.equal(drawing.image.width,1024);
assert.equal(drawing.colorSpace,T.SRGBColorSpace);
const solids=[];
scene.traverseVisible(obj=>{if(obj.isMesh&&obj.material.depthWrite)solids.push(obj);});
for(const name of ['Drawing easel','Guitar stand','Toy chest']){
 const item=corner.getObjectByName(name);
 const bounds=new T.Box3().setFromObject(item,true);
 assert(Math.abs(bounds.min.y+.3355)<.0001,name+' must meet the floor');
 assert(bounds.min.x>.72&&bounds.max.x<.87,name+' outside the clear strip');
 const pt=new T.Vector3(bounds.max.x+.001,bounds.min.y+.001,item.position.z*.001);
 for(const angle of [.10,.339]){
  const line=new T.Raycaster(pt,new T.Vector3(Math.cos(angle),Math.sin(angle),0),0,.3);
  const hit=line.intersectObjects(solids,false)[0];
  assert(!hit,name+' hidden by '+hit?.object.name);
 }
}
console.log('Pass: art corner floor contacts and clear sightlines at low and mobile camera angles.');
// Inspect the real faces, including every object merged into each finish.
// An untransformed torus could leave the port open yet float over the rug.
const stairs=scene.getObjectByName('Oak storage stairs'),loft=scene.getObjectByName('Oak loft frame');
const plaster=scene.getObjectByName('Loft plaster and gallery'),chute=scene.getObjectByName('Moulded ivory slide');
for(const detail of [stairs,loft,plaster,chute]){
 assert(detail);
 detail.traverse(o=>{
  if(!o.isMesh)return;
  assert(o.castShadow&&o.receiveShadow&&o.geometry.attributes.ao,o.name);
  for(const attr of Object.values(o.geometry.attributes))assert(attr.array.every(Number.isFinite),o.name);
 });
}
assert(new T.Box3().setFromObject(stairs).max.x<-.500,'Loose stair fitting');
const floorRay=new T.Raycaster(new T.Vector3(),new T.Vector3(0,-1,0));
for(const [x,y] of [[-.563,-.265],[-.624,-.199],[-.687,-.1285],[-.777,-.0605]]){
 floorRay.ray.origin.set(x,.08,-.084);
 const tread=floorRay.intersectObject(stairs,true)[0];
 assert(tread&&Math.abs(tread.point.y-y)<.0001,'Tread height at '+x);
}
const port=new T.Raycaster(new T.Vector3(-.596,-.092,.2),new T.Vector3(0,0,-1));
assert.equal(port.intersectObject(stairs,true).length,0,'Stair window obstructed');
for(let j=0;j<=50;j++){
 const x=-.765+j*.0084;
 floorRay.ray.origin.set(x,0,-.248);
 const centre=floorRay.intersectObject(chute)[0];
 assert(centre&&Math.abs(centre.point.y-slideHeight(x))<.0001,'Slide surface at '+x);
}
const galleryRay=new T.Raycaster(new T.Vector3(-.72,.148,-.24),new T.Vector3(-1,0,0));
assert.equal(galleryRay.intersectObject(plaster,true)[0]?.object.name,'Mountain mural');
assert.equal(scene.getObjectByName('Turned birch rings').parent,loft);
console.log('Pass: four tread contacts, open porthole, 51 slide samples, loft and gallery.');
const bottom=new T.Box3().setFromObject(small.group).min.y;
assert(Math.abs(bottom+.33553)<.005,'Easel must stand on the floor');
assert(small.group.getObjectByName('Chalk illustration'));
const canvas={width:900,height:600};
console.log(checkRoom(scene,room,null,canvas));
assert.equal(rig.train.toggle(),true);
const path=new T.Box3();
for(let i=0;i<2400;i++){
 assert(rig.train.update(1/60));scene.updateMatrixWorld(true);path.expandByPoint(rig.train.getPosition());
 if(!(i%600))checkRoom(scene,room,null,canvas)
}
assert(path.min.x<.39&&path.max.x>.79&&path.min.z<.48&&path.max.z>.69);
assert.equal(rig.train.toggle(),false);
for(let j=0;j<120;j++)rig.train.update(1/60);
assert(!rig.train.update(1/60));
rig.train.reset();
console.log('Pass: 12 light/weather combinations, desk switch, full geometry checks, 2400 train frames, stop and reset.');

// Compare Three's own CPU vertex evaluation to the accelerated fallback.
const {actor,durations}=await import('../src/actor.js');
const {softwareSkin}=await import('../src/skin.js');
const {default:boyMeta}=await import('../src/boy-assets.json',{with:{type:'json'}});
const bdata=new Uint8Array(boyMeta.length);
for(const p of boyMeta.parts){
 const b=readFileSync('dist/art/'+p.name);unpack(p.mode==='raw'?b:gunzipSync(b),p,bdata)
}
const file=await new GLTFLoader().parseAsync(bdata.buffer,'');
const helper=actor(file.scene.getObjectByProperty('isMesh',true),rig.anchor);
const {model}=helper,skin=softwareSkin(model),geo=model.geometry;
assert.equal(model.skeleton.bones.length,40);
assert.equal(geo.index.count,2052696);
const weights=geo.attributes.skinWeight.array;
for(let i=0;i<weights.length;i+=4){
 assert(weights[i]>=0&&weights[i+1]>=0&&Math.abs(weights[i]+weights[i+1]-1)<.000001)
}
const v=new T.Vector3(),b=new T.Vector3();

// Check the real underside of the chin, below the smile morph, and the
// flexible skin on both sides of the neck. Weight sums alone miss a jaw
// left behind by the head and a nape collapsing during a deep nod.
const bind=geo.attributes.position,chin=[],neckPatch=[],tri=new T.Triangle();
const inPatch=new Uint8Array(bind.count);
for(let i=0;i<bind.count;i++){
 const {x,y,z}=v.fromBufferAttribute(bind,i);
 if(y>.963&&y<.975&&z>.060)chin.push(i);
 if(Math.abs(x)<.036&&y>.947&&y<.998&&(z>.005||z<-.050))inPatch[i]=1;
}
for(let i=0;i<geo.index.count;i+=3){
 const a=geo.index.getX(i),b=geo.index.getX(i+1),c=geo.index.getX(i+2);
 if(!inPatch[a]||!inPatch[b]||!inPatch[c])continue;
 const area=tri.setFromAttributeAndIndices(bind,a,b,c).getArea();
 if(area>1e-8)neckPatch.push({a,b,c,area});
}
assert(chin.length>100&&neckPatch.length>1000);
function checkJaw(action){
 scene.updateMatrixWorld(true);
 const {head}=helper,posed=skin().geometry.attributes.position;
 const skull=new T.Matrix4().multiplyMatrices(model.bindMatrixInverse,head.matrixWorld)
   .multiply(model.skeleton.boneInverses[head.userData.index]).multiply(model.bindMatrix);
 for(const i of chin){
   v.fromBufferAttribute(bind,i).applyMatrix4(skull);
   assert(v.distanceTo(model.getVertexPosition(i,b))<.0001,action+' chin separated from skull');
   assert(v.distanceTo(b.fromBufferAttribute(posed,i))<.0001,action+' software chin mismatch');
 }
 for(const {a,b,c,area} of neckPatch){
   const ratio=tri.setFromAttributeAndIndices(posed,a,b,c).getArea()/area;
   assert(ratio>.25&&ratio<2,action+' neck area ratio '+ratio);
 }
}
helper.pose('idle',0,0,true);checkJaw('Stand');
helper.move('toss',1,0,{reach:1,hold:1,look:1});checkJaw('Toss');
helper.move('read',.44,0,{fold:1,hold:1});checkJaw('Read');
console.log('Pass: chin follows the skull and neck triangles stay within range in Stand, Toss and Read.');

const testPose=(action,t,lift)=>{
 helper.pose(action,t,1100);
 scene.updateMatrixWorld(true);
 const attr=skin().geometry.attributes.position;
 let lowest=1.3,highest=0;
 for(let j=0;j<attr.array.length;j+=3){
   const h=attr.array[j+1];lowest=Math.min(lowest,h);highest=Math.max(highest,h);
 }
 assert(lowest>=-.0001&&highest<=1.449&&highest>1.08,action+' out of bounds');
 if(lift!=null)assert(Math.abs(lowest-lift)<.002,action+' foot height '+lowest);
 for(let j=0;j<attr.count;j+=293){
   model.getVertexPosition(j,v);b.fromBufferAttribute(attr,j);
   assert(v.distanceTo(b)<.00001,'Skin mismatch at '+j)
 }
 checkRoom(scene,room,null,canvas,model);
};
testPose('idle',0,0);testPose('jump',.34,0);testPose('jump',.726,.208);testPose('jump',1.1,0);
for(const action of Object.keys(durations)){
 testPose(action,1.13,action==='run'?null:0);
 helper.play(action,10,false);assert(helper.update(550));assert(!helper.update(5050));assert.equal(helper.action,'idle');
 helper.play(action,10,true);assert(!helper.update(550));assert.equal(helper.action,action);
}
console.log('Pass: 40 bones, all vertex weights, CPU skinning parity, foot placement, 7 poses and reduced motion.');

const {routine,activityNames}=await import('../src/routine.js');
const life=routine(helper,rig.anchor,{time:'Day'}),seen=new Set();
const previous=rig.anchor.position.clone();
// Check the eye and mouth sightlines from the in-app rest camera. A room-only
// render will miss a perfectly textured cushion intersecting the child's face.
const bedding=scene.getObjectByName('Reading nook');
const view=new T.Vector3(Math.sin(1.334)*Math.cos(.159),Math.sin(.159),Math.cos(1.334)*Math.cos(.159));
const ray=new T.Raycaster(new T.Vector3(),view,.0001,.36);
let maxDisplacement=0,checkedRest=false;
for(let i=0;i<1440;i++){
 life.update(.08);seen.add(life.label);
 scene.updateMatrixWorld(true);
 if(!checkedRest&&life.label==='Resting'){
  for(const [x,y,z] of [[-.031,.073,.094],[.031,.073,.094],[0,.025,.106]]){
   ray.ray.origin.set(x,y,z).applyMatrix4(helper.head.matrixWorld);
   const blockers=ray.intersectObject(bedding,true);
   assert.equal(blockers.length,0,'Rest camera blocked by '+blockers[0]?.object.name);
  }
  checkedRest=true;
 }
 const step=rig.anchor.position.distanceTo(previous);
 maxDisplacement=Math.max(maxDisplacement,step);
 assert(step<.076,'Unexpected jump '+step+' in '+life.label);
 previous.copy(rig.anchor.position);
 if(i%40===0)checkRoom(scene,room,null,canvas,model);
}
for(const label of ['Playing catch','Climbing the stairs','Sitting down','Sliding','Reading','Resting']){
 assert(seen.has(label),'Missing activity '+label);
}
assert(checkedRest);
life.toggle();
const oldTime=life.time;
life.update(.1);
assert.equal(oldTime,life.time);
for(const task of Object.keys(activityNames)){
 life.choose(task);assert.equal(life.paused,false);
 for(let j=0;j<350 && life.requested;j++)life.update(.08);
 assert.equal(life.task,task);assert.equal(life.requested,'');
 for(let j=0;j<19;j++)life.update(.07);
}
assert.equal(helper.props.visible,true);
assert(helper.loose.every(obj=>obj.matrixWorld.elements.every(Number.isFinite)));
console.log('Pass: autonomous activities, 1440 frames, max displacement '+maxDisplacement.toFixed(4)+', safe task changes and pause.');
