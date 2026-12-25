import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {gunzipSync} from 'three/addons/libs/fflate.module.js';
import roomMeta from './assets.json' with {type:'json'};
import {prepareAtlas} from './atlas.js';
import {unpack} from './unpack.js';
export async function loadRoom(report,meta=roomMeta){
 let cursor=0,total=0;
 const size=meta.parts.reduce((n,p)=>n+p.length,0),bytes=new Uint8Array(meta.length);
 async function receive(){
  while(cursor<meta.parts.length){
   const p=meta.parts[cursor++];
   for(let attempt=0;;++attempt){
    try{
     const res=await fetch('./art/'+p.name);
     if(!res.ok)throw new Error('Model transfer failed ('+res.status+')');
     const b=new Uint8Array(await res.arrayBuffer());
     if(b.length!==p.length)throw new Error('Incomplete download');
     unpack(p.mode==='raw'?b:gunzipSync(b),p,bytes);
     total+=p.length;report(total/size*.88);break;
    }catch(e){if(attempt===2)throw e;await new Promise(r=>setTimeout(r,500+attempt*800))}
   }
  }
 }
 await Promise.all(Array.from({length:5},receive));
 if(globalThis.crypto?.subtle){
   const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),n=>n.toString(16).padStart(2,'0')).join('');
   if(digest!==meta.sha)throw new Error('Model integrity check failed.');
 }
 report(.91);
 const gltf=await new GLTFLoader().parseAsync(bytes.buffer,'');
 const mesh=gltf.scene.getObjectByProperty('isMesh',true);
 if(mesh.geometry.index.count!==meta.triangles*3)throw new Error('Incorrect triangle count.');
 if(meta===roomMeta)await prepareAtlas(mesh.material,gltf.parser);
 // Sequential conversion bounds peak memory. The two scans share a
 // layout, with a single packed texture for roughness and metalness.
 await prepareAtlas(mesh.material,gltf.parser,'normalMap');
 await prepareAtlas(mesh.material,gltf.parser,'roughnessMap');
 report(.97);
 return mesh;
}
