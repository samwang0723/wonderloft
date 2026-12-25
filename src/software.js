import {sampleFinish} from './finishes.js';
import {sampleOak} from './parquet.js';
import {softwareSkin} from './skin.js';
// Orthographic fallback for WebGL-disabled browsers. Shares the Three.js scene,
// camera, indexed primitives, light rig and full-resolution source maps.
import * as T from 'three';
import {raster} from './cpu.js';
const textures=new WeakMap(),white=new T.Color(0xffffff);
const srgb=new Float32Array(256),clamped=new Uint8Array(4096);
for(let i=0;i<256;i++)srgb[i]=T.ColorManagement.colorSpaceToWorking(new T.Color(i/255,0,0),T.SRGBColorSpace).r;
for(let i=0;i<4096;i++){
 const b=i/1024,l=Math.min(b,.82)+.18*(1-Math.exp(-Math.max(0,b-.82)*5.56));
 clamped[i]=Math.round((l<.0031308?l*12.92:1.055*l**(1/2.4)-.055)*255);
}
function texture(map){
 if(!map)return null;
 if(map.isDataTexture)return map.image;
 const entry=textures.get(map);if(entry?.version===map.version&&entry)return entry.result;
 const c=document.createElement('canvas'),im=map.image;
 c.width=im.width;c.height=im.height;const ctx=c.getContext('2d');
 if(map.flipY){ctx.translate(0,im.height);ctx.scale(1,-1)}
 ctx.drawImage(im,0,0);
 const result=ctx.getImageData(0,0,im.width,im.height);
 c.width=1;c.height=1;textures.set(map,{version:map.version,result});return result;
}
const mix=(a,b,f)=>a+(b-a)*f;
function smooth(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
function allocate(n){return {depth:new Float32Array(n),tags:new Uint16Array(n),data:new Float32Array(n*6),tag:0}}
function channel(bytes,j,bx,by,dx,dy){
 return srgb[Math.round(mix(mix(bytes[j],bytes[j+bx],dx),mix(bytes[j+by],bytes[j+by+bx],dx),dy))];
}
const convert=x=>clamped[Math.max(0,Math.min(4095,x*1024|0))];
// One orthographic key-light depth pass shared by all subsequent camera angles.
function depthMap(scene,sun){
 const size=2048,cam=new T.OrthographicCamera(-1.52,1.52,1.52,-1.52,2,9);
 cam.position.copy(sun.position);cam.lookAt(0,0,0);cam.updateMatrixWorld();
 const vp=new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
 const depth=new Float32Array(size*size);depth.fill(Infinity);
 const mesh=scene.getObjectByName('Wonderland loft');
 raster(mesh.geometry,vp,size,size,{depth},2);
 // Include the fitted static trim and reliefs. The scan alone lacks their
 // silhouettes, so the new frames and rails would float above the wall.
 const lightSpace=new T.Matrix4();
 scene.traverseVisible(obj=>{
  if(!obj.isMesh||obj===mesh||!obj.castShadow||!obj.geometry.attributes.ao||obj.userData.actor)return;
  if(obj.geometry.attributes.position===mesh.geometry.attributes.position)return;
  raster(obj.geometry,lightSpace.multiplyMatrices(vp,obj.matrixWorld),size,size,{depth},T.DoubleSide);
 });
 const texMatrix=new T.Matrix4().makeScale(size/2,-size/2,1).setPosition(size/2,size/2,0).multiply(vp);
 return {depth,size,m:texMatrix.elements};
}
function contact(sm,x,y,z,d){
 const m=sm.m,s=sm.size,q=sm.depth;
 const a=(m[0]*x+m[4]*y+m[8]*z+m[12])|0,b=(m[1]*x+m[5]*y+m[9]*z+m[13])|0;
 const i=a+b*s;
 const h=m[2]*x+m[6]*y+m[10]*z+m[14]-.00125-.0026*(1-d);
 let oc=+(q[i]<h);
 oc+=(q[i-2]<h)+(q[i+2]<h)+(q[i-2*s]<h)+(q[i+2*s]<h);
 oc+=(q[i-3*s-3]<h)+(q[i+3*s-3]<h)+(q[i+3*s+3]<h)+(q[i-3*s+3]<h);
 return 1-.078*oc;
}
function illuminate(out,rgba,width,height,inv,mats,rig,offsetX=0,offsetY=0,fullW=width,fullH=height){
 const {hemi,key,fill,lights,sunColor,beam,slope}=rig;
 const plank=[0,0,0],finish=[0,0,0,0,0];
 const h=hemi.color.clone().multiplyScalar(hemi.intensity/Math.PI),g=hemi.groundColor.clone().multiplyScalar(hemi.intensity/Math.PI);
 const k=key.color.clone().multiplyScalar(key.intensity/Math.PI),f=fill.color.clone().multiplyScalar(fill.intensity/Math.PI);
 const d=key.position.clone().normalize(),l=fill.position.clone().normalize();
 const points=lights.filter(pt=>pt.intensity>0);
 const sm=rig.shadow;
 const m=inv.elements,u=out.data,tags=out.tags,Z=out.depth,tint=sunColor.value,sl=slope.value;
 const kelvin=1/Math.sqrt(1.0784+sl*sl);
 let index=0;
 for(let py=0;py<height;py++){
  let vy=1-2*(py+offsetY+.5)/fullH;
  for(let px=0;px<width;px++,index++){
   const tag=tags[index];if(!tag)continue;
   const p=index*6,o=index*4,mat=mats[tag],im=mat.im;
   let r=mat.color.r,gr=mat.color.g,b=mat.color.b;
   if(im){
    const sx=Math.min(im.width-1,Math.max(0,u[p]*im.width-.5)),sy=Math.min(im.height-1,Math.max(0,u[p+1]*im.height-.5));
    const tx=sx|0,ty=sy|0,at=(tx+ty*im.width)*4,dx=sx-tx,dy=sy-ty,by=ty+1<im.height?4*im.width:0,bx=tx+1<im.width?4:0;
    const bytes=im.data;
    r*=channel(bytes,at,bx,by,dx,dy);gr*=channel(bytes,at+1,bx,by,dx,dy);b*=channel(bytes,at+2,bx,by,dx,dy);
   }
   if(!mat.basic){
    let vx=2*(px+offsetX+.5)/fullW-1,vz=Z[index];
    const x=m[0]*vx+m[4]*vy+m[8]*vz+m[12],y=m[1]*vx+m[5]*vy+m[9]*vz+m[13],z=m[2]*vx+m[6]*vy+m[10]*vz+m[14];
    // Project both eyes into the same bind-space coordinates as blink.js.
    // Keep this path dormant when the lids are open or the mesh is static.
    if(mat.eye){
     const E=mat.eye,X=(Math.abs(E[0]*x+E[4]*y+E[8]*z+E[12])-31)/13.6;
     const Y=E[1]*x+E[5]*y+E[9]*z+E[13];
     if(Math.abs(X)<1.19&&Math.abs(Y)<9&&E[2]*x+E[6]*y+E[10]*z+E[14]>57){
       const top=-4.55+X*(-.20+X*(5.67-1.73*X));
       const lower=4.38+X*(.47+X*(-4.46+X*(-1.76+2.16*X)));
       const line=3.18+X*(-.55+X*(-1.66-.58*X));
       const lash=mix(top,line,mat.lids);
       const alpha=smooth(0,.15,mat.lids)*smooth(-1.1,-.87,X)*(1-smooth(.87,1.19,X))*
        smooth(top-3.7,top-.38,Y)*(1-smooth(lower+.35,lower+3.9,Y))*
        (1-smooth(lash-.7,lash+.7,Y)*smooth(.7,-.7,Y-mix(lower,line,mat.lids))*(1-smooth(.93,1,mat.lids)));
       const shade=(1-.12*X*X-.10*smooth(-.5,3.7,Y))*(1-.96*Math.exp(-((Y-lash)**2)/.66));
       r=mix(r,.799*shade,alpha);gr=mix(gr,.469*shade,alpha);b=mix(b,.367*shade,alpha);
     }
    }
    const rot=mat.normal,n0=u[p+2],n1=u[p+3],n2=u[p+4];
    let nx=rot[0]*n0+rot[3]*n1+rot[6]*n2,ny=rot[1]*n0+rot[4]*n1+rot[7]*n2,nz=rot[2]*n0+rot[5]*n1+rot[8]*n2;
    let invN=1/Math.sqrt(nx*nx+ny*ny+nz*nz+.000001);nx*=invN;ny*=invN;nz*=invN;
    if(mat.mill && sampleFinish(finish,mat.mill,srgb,x,y,z,nx,ny,nz,r,gr,b)){r=finish[0];gr=finish[1];b=finish[2]}
    if(mat.oak && y<-.332 && sampleOak(plank,mat.oak,x,y,z,ny,r,gr,b)){[r,gr,b]=plank}
    const up=ny*.5+.5,ao=u[p+5],facing=Math.max(0,d.x*nx+d.y*ny+d.z*nz),fl=Math.max(0,l.x*nx+l.y*ny+l.z*nz);
    const shadow=(sm&&facing>.04)?contact(sm,x,y,z,facing):1;
    const key=facing*shadow*ao;
    let R=mix(g.r,h.r,up)+key*k.r+fl*f.r,G=mix(g.g,h.g,up)+key*k.g+fl*f.g,B=mix(g.b,h.b,up)+key*k.b+fl*f.b;
    for(let j=0;j<points.length;j++){
     const pt=points[j],pos=pt.position,X=pos.x-x,Y=pos.y-y,Z=pos.z-z,D=X*X+Y*Y+Z*Z,range=pt.distance*pt.distance;
     if(D>=range)continue;
     const a=Math.max(0,(X*nx+Y*ny+Z*nz)/Math.sqrt(D+.000001)),fade=1-(D/range)**2;
     let power=pt.intensity*(a+.035)*fade*fade/(Math.PI*Math.max(.003,D));
     R+=power*pt.color.r;G+=power*pt.color.g;B+=power*pt.color.b;
    }
    const distance=x+.89,wh=y+sl*distance,ww=z+.28*distance,edge=Math.min(ww-.17,.60-ww,wh+.11,.24-wh);
    if(edge>0&&distance>0){
      const c=(ww-.419)/.08,v=(wh+.019)/.087;
      const bar=Math.max(Math.abs(c-Math.floor(c)-.5),Math.abs(v-Math.floor(v)-.5));
      const spot=beam.value*smooth(0,.038,edge)*(1-.8*smooth(.31,.49,bar))*smooth(-.02,.07,distance)*(1-.39*distance)*(.35+1.55*Math.max(0,(-nx+ny*sl+nz*.28)*kelvin));
      R+=tint.r*spot;G+=tint.g*spot;B+=tint.b*spot;
    }
    const bounce=1-smooth(.14,1.48,Math.sqrt((x+.87)**2+(.85*(y-.05))**2+(1.1*(z-.39))**2));
    const oc=(.16+.84*ao**1.84)*(.86+.14*shadow)*(1+.25*bounce*Math.min(1,beam.value));
    r*=R*oc;gr*=G*oc;b*=B*oc;
    const emission=mat.emitter;
    if(emission&&emission.emissive.r){
     r+=emission.emissive.r*emission.emissiveIntensity;
     gr+=emission.emissive.g*emission.emissiveIntensity;
     b+=emission.emissive.b*emission.emissiveIntensity;
    }
    const lum=.25*r+.65*gr+.1*b;
    r=mix(lum,r,1.13);gr=mix(lum,gr,1.13);b=mix(lum,b,1.13);
   }
   rgba[o]=convert(r);rgba[o+1]=convert(gr);rgba[o+2]=convert(b);rgba[o+3]=255;
  }
 }
}
export function software(canvas,lighting,actor){
 const ctx=canvas.getContext('2d',{alpha:true});
 const cached=document.createElement('canvas'),back=cached.getContext('2d');
 const viewProj=new T.Matrix4(),inv=new T.Matrix4();
 let width,height,gbuf,signal='',mats,frame=0,dynamics=[],cacheKey='',base=0,attachments=[];
 function drawObject(mesh,matWorld,mvp,out,w,h){
  const mat=mesh.material;
  out.tag=mats.push({mill:mat.userData.mill,oak:mat.userData.oak,im:mat.userData.lookup||texture(mat.map),color:mat.color||white,basic:mat.isMeshBasicMaterial,emitter:mat.emissive?mat:null,normal:new T.Matrix3().getNormalMatrix(matWorld).elements})-1;
  if(actor&&mat===actor.model.material&&actor.eyelid.value>.001){
    const q=new T.Matrix4().makeScale(1000,-1000,1000).setPosition(.34,73,-20);
    const eye=q.multiply(actor.head.matrixWorld.clone().invert());
    mats[out.tag].eye=eye.elements;mats[out.tag].lids=actor.eyelid.value;
  }
  raster(mesh.geometry,new T.Matrix4().multiplyMatrices(mvp,matWorld),w,h,out,actor&&mat===actor.model.material?T.FrontSide:T.DoubleSide)
 }
 function projectScene(scene,camera,viewKey){
   if(canvas.width!==width||canvas.height!==height){canvas.width=cached.width=width;canvas.height=cached.height=height}
   dynamics=[];attachments=[];mats=[null];
   if(!lighting.shadow)lighting.shadow=depthMap(scene,lighting.key);viewProj.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);inv.copy(viewProj).invert();
   const n=width*height;
   if(!gbuf||gbuf.tags.length!==n)gbuf=allocate(n);
   gbuf.depth.fill(Infinity);gbuf.tags.fill(0);
   scene.traverse(obj=>{
    if(obj===lighting.monitor||obj===lighting.lampbulb){attachments.push(obj);return}
    if(!obj.visible)return;
    if(!obj.isMesh||obj.userData.loose||obj.userData.actor||obj.userData.shadowPatch)return;
    if(obj.parent?.name==='Wooden railway'&&obj.name!=='Beech rail inlay'){dynamics.push(obj);return}
    drawObject(obj,obj.matrixWorld,viewProj,gbuf,width,height)
   });
   base=mats.length;
   cacheKey=viewKey;
 }
 function drawStatic(camera,key){
   mats.length=base;
   const data=back.createImageData(width,height);
   illuminate(gbuf,data.data,width,height,inv,mats,lighting);
   // Re-light the static room using its cached surface data. Only the glowing
   // bulb and laptop screen require an additional, small depth-tested pass.
   for(const obj of attachments){
    if(!obj.visible)continue;
    if(!obj.geometry.boundingBox)obj.geometry.computeBoundingBox();
    const projected=obj.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(viewProj,obj.matrixWorld));
    const x=Math.max(0,Math.floor((1+projected.min.x)*width/2)),y=Math.max(0,Math.floor((1-projected.max.y)*height/2));
    const w=Math.min(width,Math.ceil((projected.max.x+1)*width/2))-x,h=Math.min(height,Math.ceil((1-projected.min.y)*height/2))-y;
    if(w<=0||h<=0)continue;
    const out=allocate(w*h),pixels=new Uint8ClampedArray(w*h*4);
    for(let j=0;j<h;j++){const i=(y+j)*width+x;out.depth.set(gbuf.depth.subarray(i,i+w),j*w)}
    const crop=new T.Matrix4().makeScale(width/w,height/h,1).setPosition((width-w-2*x)/w,(2*y+h-height)/h,0).multiply(viewProj);
    drawObject(obj,obj.matrixWorld,crop,out,w,h);
    illuminate(out,pixels,w,h,inv,mats,lighting,x,y,width,height);
    const dst=new Uint32Array(data.data.buffer),src=new Uint32Array(pixels.buffer);
    for(let i=0;i<w*h;i++)if(out.tags[i])dst[(y+Math.floor(i/w))*width+x+(i%w)]=src[i];
   }
   back.putImageData(data,0,0);frame=mats.length;
   const screenScale=height*camera.zoom/(camera.top-camera.bottom);
   for(const s of lighting.halos){
    if(!s.visible)continue;
    const v=s.position.clone().project(camera),r=s.scale.x*screenScale/2,x=(v.x+1)*width/2,y=(1-v.y)*height/2;
    if(gbuf.depth[(x|0)+(y|0)*width]<v.z-.006)continue;
    const g=back.createRadialGradient(x,y,0,x,y,r);
    for(const [d,alpha] of [[0,1],[.1,.84],[.24,.44],[.5,.15],[1,0]])g.addColorStop(d,'#'+s.material.color.getHexString()+Math.round(alpha*255*s.material.opacity).toString(16).padStart(2,'0'));
    back.globalCompositeOperation='lighter';back.fillStyle=g;back.fillRect(x-r,y-r,r*2,r*2);
   }
   back.globalCompositeOperation='source-over';
   if(camera.userData.portrait&&'filter' in back){
     // Blur the distant furnishings once per viewpoint, with a clear focal
     // plane at the rug. No change in the source mesh or camera resolution.
     const soft=document.createElement('canvas');soft.width=width;soft.height=height;
     const fx=soft.getContext('2d');
     fx.filter='blur('+Math.max(1,1.66*height/innerHeight*Math.min(1.55,camera.zoom))+'px)';
     fx.drawImage(cached,0,0);fx.filter='none';
     const pixels=fx.getImageData(0,0,width,height),alpha=pixels.data;
     for(let i=0;i<width*height;i++)alpha[4*i+3]*=smooth(.013,.107,Math.abs(gbuf.depth[i]+.21212));
     fx.putImageData(pixels,0,0);back.drawImage(soft,0,0);soft.width=1;soft.height=1;
   }
   signal=key;
 }
 let localData,localPixels,trainCache='';
 function train(key,moving){
  mats.length=frame;
  const bounds=new T.Box3(new T.Vector3(.348,-.356,.44),new T.Vector3(.85,-.23,.733)).applyMatrix4(viewProj);
  const x=Math.max(0,Math.floor((bounds.min.x+1)*width/2)),y=Math.max(0,Math.floor((1-bounds.max.y)*height/2));
  const w=Math.min(width,Math.ceil((bounds.max.x+1)*width/2))-x,h=Math.min(height,Math.ceil((1-bounds.min.y)*height/2))-y;
  if(w<=0||h<=0)return;
  if(trainCache===key&&!moving){ctx.drawImage(patch,x,y);return}
  trainCache=moving?'':key;
  if(!localPixels||localPixels.width!==w||localPixels.height!==h){localPixels=ctx.createImageData(w,h);localData=allocate(w*h)}
  const out=localData;out.tags.fill(0);localPixels.data.fill(0);
  for(let j=0;j<h;j++){const i=(y+j)*width+x;out.depth.set(gbuf.depth.subarray(i,i+w),j*w)}
  const crop=new T.Matrix4().makeScale(width/w,height/h,1).setPosition((width-w-2*x)/w,(2*y+h-height)/h,0).multiply(viewProj);
  for(const obj of dynamics){
   if(obj.isInstancedMesh){
    for(let i=0;i<obj.count;i++){const m=new T.Matrix4();obj.getMatrixAt(i,m);drawObject(obj,m.premultiply(obj.matrixWorld),crop,out,w,h)}
   }else drawObject(obj,obj.matrixWorld,crop,out,w,h);
  }
  illuminate(out,localPixels.data,w,h,inv,mats,lighting,x,y,width,height);
  const layer=patch.getContext('2d');
  if(patch.width!==w||patch.height!==h){patch.width=w;patch.height=h}
  layer.putImageData(localPixels,0,0);ctx.drawImage(patch,x,y)
 }
 const patch=document.createElement('canvas');
 const fg=document.createElement('canvas'),fgCtx=fg.getContext('2d');
 const deform=actor&&softwareSkin(actor.model);
 let personPixels,personData,actorSignal='';
 function drawActor(camera,stamp){
   const world=actor.model.matrixWorld;
   const proj=new T.Matrix4().multiplyMatrices(viewProj,world);
   const bounds=new T.Box3(new T.Vector3(-.57,-.14,-.88),new T.Vector3(.57,1.58,.67)).applyMatrix4(proj);
   const props=(actor.props?.visible?actor.loose:[]).concat(actor.wearables||[]);
   for(const obj of props){
     if(!obj.visible)continue;
     if(!obj.geometry.boundingBox)obj.geometry.computeBoundingBox();
     bounds.union(obj.geometry.boundingBox.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(viewProj,obj.matrixWorld)));
   }
   let x=Math.max(0,Math.floor((bounds.min.x+1)*width/2)),y=Math.max(0,Math.floor((1-bounds.max.y)*height/2));
   let w=Math.min(width,Math.ceil((bounds.max.x+1)*width/2))-x,h=Math.min(height,Math.ceil((1-bounds.min.y)*height/2))-y;
   if(w<=0||h<=0)return;
   // Grow the reusable drawing panel in blocks as the child moves.
   w=Math.min(width,Math.max(fg.width,Math.ceil(w/128)*128));h=Math.min(height,Math.max(fg.height,Math.ceil(h/128)*128));
   x=Math.min(x,width-w);y=Math.min(y,height-h);
   if(stamp!==actorSignal){
     if(fg.width!==w||fg.height!==h||!personPixels){
       fg.width=w;fg.height=h;personPixels=fgCtx.createImageData(w,h);personData=allocate(w*h);
     }
     const out=personData;out.tags.fill(0);personPixels.data.fill(0);
     for(let j=0;j<h;j++){const i=(y+j)*width+x;out.depth.set(gbuf.depth.subarray(i,i+w),j*w)}
     const crop=new T.Matrix4().makeScale(width/w,height/h,1).setPosition((width-w-2*x)/w,(2*y+h-height)/h,0).multiply(viewProj);
     mats.length=frame;
     drawObject(deform(),world,crop,out,w,h);
     for(const obj of props)if(obj.visible)drawObject(obj,obj.matrixWorld,crop,out,w,h);
     illuminate(out,personPixels.data,w,h,inv,mats,lighting,x,y,width,height);
     fgCtx.putImageData(personPixels,0,0);actorSignal=stamp;
   }
   for(const o of actor.shadows){
     const v=new T.Matrix4().multiplyMatrices(viewProj,o.matrixWorld).elements;
     const cx=(v[12]+1)*width*.5,cy=(1-v[13])*height*.5;
     if(cx<0||cy<0||cx>=width||cy>=height||gbuf.depth[(cx|0)+(cy|0)*width]<v[14]-.001)continue;
     ctx.save();ctx.setTransform(v[0]*width/2,-v[1]*height/2,v[4]*width/2,-v[5]*height/2,cx,cy);
     ctx.globalAlpha=o.material.opacity;ctx.drawImage(o.material.map.image,-.5,-.5,1,1);ctx.restore();
   }
   ctx.drawImage(fg,x,y);
 }
 return {render(scene,camera,version,fast=false,poseVersion=0,railMoving=true){
   const scale=Math.min(fast?.75:Math.max(2,devicePixelRatio),Math.sqrt((fast?850000:2500000)/(innerWidth*innerHeight)));
   width=Math.round(innerWidth*scale);height=Math.round(innerHeight*scale);
   scene.updateMatrixWorld();
   const viewKey=[width,height,...camera.matrixWorld.elements,...camera.projectionMatrix.elements].join(',');
   const key=viewKey+'@'+version;
   if(cacheKey!==viewKey)projectScene(scene,camera,viewKey);
   if(signal!==key)drawStatic(camera,key);
   ctx.clearRect(0,0,width,height);ctx.drawImage(cached,0,0);if(actor)drawActor(camera,key+'@'+poseVersion);train(key,railMoving)
 }}
}
