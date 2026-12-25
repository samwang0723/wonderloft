import * as T from 'three';

// Evaluate the same two nonzero influences used in the native WebGL pass.
// Skin in model space so both renderers use the same normal and camera matrices.
export function softwareSkin(model){
 const {geometry:g,skeleton:sk}=model,src=g.attributes;
 const geo=new T.BufferGeometry();
 const pos=src.position.array,normal=src.normal.array,keys=src.skinIndex.array,w=src.skinWeight.array;
 const morph=g.morphAttributes.position[0].array;
 const output=new Float32Array(pos.length),rotated=new Float32Array(pos.length);
 geo.setAttribute('position',new T.BufferAttribute(output,3));
 geo.setAttribute('normal',new T.BufferAttribute(rotated,3));
 geo.setAttribute('uv',src.uv);geo.setIndex(g.index);
 const bones=new Float32Array(sk.bones.length*16),m=new T.Matrix4();
 const proxy=new T.Mesh(geo,model.material);
 return function deform(){
   for(let j=0;j<sk.bones.length;j++){
     m.multiplyMatrices(model.bindMatrixInverse,sk.bones[j].matrixWorld).multiply(sk.boneInverses[j]).multiply(model.bindMatrix);
     m.toArray(bones,j*16);
   }
   const f=model.morphTargetInfluences[0];
   for(let i=0,k=0;i<pos.length;i+=3,k+=4){
     const a=keys[k]*16,b=keys[k+1]*16,u=w[k],v=w[k+1];
     const x=pos[i]+f*morph[i],y=pos[i+1]+f*morph[i+1],z=pos[i+2]+f*morph[i+2];
     const nx=normal[i],ny=normal[i+1],nz=normal[i+2];
     for(let j=0;j<3;j++){
       const X=bones[a+j]*u+bones[b+j]*v,Y=bones[a+j+4]*u+bones[b+j+4]*v,Z=bones[a+j+8]*u+bones[b+j+8]*v;
       output[i+j]=x*X+y*Y+z*Z+bones[a+j+12]*u+bones[b+j+12]*v;
       rotated[i+j]=nx*X+ny*Y+nz*Z;
     }
   }
   proxy.matrixWorld.copy(model.matrixWorld);
   return proxy;
 }
}
