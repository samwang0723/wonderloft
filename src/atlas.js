import {DataTexture,NoColorSpace,RGBAFormat,UnsignedByteType} from 'three';

// Upload original pixels directly. Keep glTF orientation, sampler state
// and color interpretation. Numeric channels must never be sRGB decoded.
export function colorAtlas(source,bytes,space=source.colorSpace){
 const {width,height}=source.image;
 const texture=new DataTexture(bytes,width,height,RGBAFormat,UnsignedByteType,
   source.mapping,source.wrapS,source.wrapT,source.magFilter,source.minFilter,
   source.anisotropy,space);
 texture.name=source.name;
 texture.generateMipmaps=source.generateMipmaps;
 texture.flipY=source.flipY;
 texture.needsUpdate=true;
 return texture;
}

// A short scratch strip avoids allocating a second 4096 x 4096 canvas on iOS.
function decode(image,bytes,width,height,slot){
 const strip=document.createElement('canvas');
 strip.width=width;strip.height=Math.min(height,128);
 const g=strip.getContext('2d',{willReadFrequently:true});
 if(!g)return false;
 try{
   for(let y=0;y<height;y+=strip.height){
     const h=Math.min(strip.height,height-y);
     g.clearRect?.(0,0,width,h);
     g.drawImage(image,0,y,width,h,0,0,width,h);
     const part=g.getImageData(0,0,width,h).data;
     let valid=false;
     for(let i=0;i<part.length;i+=4*97){
       const r=part[i],green=part[i+1],b=part[i+2];
       if(slot==='map'){
         if(part[i+3]===255&&r+green+b>96){valid=true;break}
       }else{
         valid=slot==='normalMap'?b>=192&&r<235&&green<235:r>=240&&green>=40&&green<=220&&b<=150;
         if(!valid||part[i+3]!==255)return false;
       }
     }
     if(!valid)return false;
     bytes.set(part,4*y*width);
   }
   return true;
 }finally{strip.width=strip.height=1}
}

async function retryAtlas(parser,slot,bytes,width,height){
 // Re-decode from the verified GLB, without another network request.
 const json=parser.json,material=json.materials[0],pbr=material.pbrMetallicRoughness;
 const descriptor=slot==='map'?pbr.baseColorTexture:
   slot==='normalMap'?material.normalTexture:pbr.metallicRoughnessTexture;
 const file=json.images[json.textures[descriptor.index].source];
 const encoded=await parser.getDependency('bufferView',file.bufferView);
 const url=URL.createObjectURL(new Blob([encoded],{type:file.mimeType}));
 try{
   const image=new Image();image.src=url;await image.decode();
   return decode(image,bytes,width,height,slot);
 }finally{URL.revokeObjectURL(url)}
}

export async function prepareAtlas(material,parser,slot='map'){
 const original=material[slot];
 if(!original||original.isDataTexture)return;
 const {width,height}=original.image;
 const bytes=new Uint8Array(4*width*height);
 let ok=false;
 try{ok=decode(original.image,bytes,width,height,slot)}catch{/* Retry below. */}
 if(!ok){
   try{ok=await retryAtlas(parser,slot,bytes,width,height)}
   catch(error){if(slot==='map')throw error}
 }
 if(!ok){
   // Keep the original numeric maps on devices blocking canvas readback.
   // The shader substitutes a neutral normal or matte finish on bad samples.
   if(slot!=='map')return;
   throw Error('The room color texture could not be decoded.');
 }
 const texture=colorAtlas(original,bytes,slot==='map'?original.colorSpace:NoColorSpace);
 material[slot]=texture;
 if(slot==='roughnessMap'&&material.metalnessMap===original)material.metalnessMap=texture;
 original.image.close?.();original.dispose();
}
