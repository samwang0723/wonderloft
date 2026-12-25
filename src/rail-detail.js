import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// The scan's tiny train has only a few blurry texels per window. Fit shaped
// wooden shells around the four existing moving cores. Each shell batches into
// one draw, with a shared palette sampled by both WebGL and the CPU renderer.
const ink=0x263541,glass=0x40596a,cream=0xffebbd,bronze=0xb4793d,
      brass=0xe6af52,steel=0x414148,tyre=0x2a2829,glint=0xa8c8c6;
const palettes=[
 [0xbf3723,0x802626],[0xe59029,0xac3a25],
 [0xbc505c,0x6f273b],[0x327592,0x1d405e]
];
export function carriage(i,x,z) {
 const [paint,roof]=palettes[i],engine=i===0||i===3;
 const parts=[],swatches=[];
 function add(part,tint,a,b,c) {
   let index=swatches.indexOf(tint);
   if(index<0)index=swatches.push(tint)-1;
   const g=part.index?part.toNonIndexed():part;
   g.translate(a,b,c);
   g.attributes.uv.array.fill(index);
   parts.push(g);
 }
 // Measure in thousandths of a room unit, relative to the running surface.
 function block(tint,a,b,c,w,h,d,r) {
   add(new RoundedBoxGeometry(w,h,d,2,r),tint,a,b,c);
 }
 function round(tint,a,b,c,r,h,axis='y',base=r) {
   const g=new T.CylinderGeometry(r,base,h,32);
   if(axis==='z')g.rotateX(Math.PI/2);
   if(axis==='x')g.rotateZ(Math.PI/2);
   add(g,tint,a,b,c);
 }
 block(ink,0,6,0,49,6,24,1.5);
 block(bronze,0,9,0,50,2.8,25,1.1);
 block(cream,0,10.4,0,48,1.2,24.6,.45);
 block(paint,0,14,0,44.6,10.8,24,2.6);
 const cab=engine?10:0,span=engine?23.5:45.3;
 block(paint,cab,19,0,span,8,24.3,2);
 block(roof,cab,23.5,0,span+2.5,3.6,26.8,1.6);
 block(cream,cab,22.1,0,span+1.6,.7,26,.32);
 for(const side of [-1,1]) {
   for(const a of (engine?[5.2,14.6]:[-15,-5,5,15])){
     block(cream,a,17.15,side*12.1,8.4,7.6,1.2,1.3);
     block(ink,a,17.15,side*12.7,7,6.4,.6,1.2);
     block(glass,a,17,side*13,6.3,5.6,.34,.8);
     block(glint,a-.45,18.75,side*13.2,4.5,.55,.15,.06);
   }
   for(const axle of [-15,15]){
     round(tyre,axle,4.65,side*12,4.65,3.6,'z');
     round(steel,axle,4.65,side*13.8,4.15,.56,'z');
     round(paint,axle,4.65,side*14.2,3.45,.54,'z');
     round(ink,axle,4.65,side*14.5,2.04,.5,'z');
     round(brass,axle,4.65,side*14.82,1.35,.48,'z');
   }
   block(brass,0,11.12,side*12.25,42,.72,.52,.2);
 }
 if(engine){
   // Enamel boiler, turned brass bands, chimney ferrule and inset headlamp.
   round(paint,-13.3,14,0,9,24,'x');
   for(const a of [-22,-8])round(brass,a,14,0,9.2,1.45,'x');
   round(ink,-25,14,0,8,2,'x');
   round(brass,-26,14,0,5,1.35,'x');
   round(cream,-26.85,14,0,3.75,.64,'x');
   round(ink,-14,24.9,0,4.8,6,'y',3);
   round(brass,-14,27.6,0,5.1,1.15);
   round(ink,-14,28.45,0,4.9,.85);
   round(0x181717,-14,28.9,0,3.7,.13);
 }
 const g=mergeGeometries(parts);
 if(i===3)g.rotateY(Math.PI);
 g.scale(.001,.001,.001);g.translate(x,-.32983,z);
 // Project fine grain across the bevels in local coordinates. The palette
 // lives in strips with a mip gutter to keep adjacent paint from bleeding.
 const width=128,height=64*swatches.length;
 const map=new Uint8Array(4*width*height);
 let seed=412+i;
 for(let v=0;v<height;v++){
   const c=swatches[v>>6];
   const metal=c===brass||c===bronze||c===steel;
   for(let u=0;u<width;u++){
     seed=(seed*16807)%2147483647;
     const y=v%64,grain=Math.sin(y*2.76+Math.sin(.07*u+v*.13));
     const l=metal?.92+.25*Math.pow(Math.sin(y*.5),6):
       .93+.032*grain+.06*seed/2147483647;
     const k=(v*width+u)*4;
     map[k]=Math.min(255,(c>>16)*l);
     map[k+1]=Math.min(255,(c>>8&255)*l);
     map[k+2]=Math.min(255,(c&255)*l);
     map[k+3]=255;
   }
 }
 const tex=new T.DataTexture(map,width,height);
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.generateMipmaps=true;
 tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
 const {uv,position}=g.attributes;
 for(let j=0;j<uv.count;j++){
   const a=position.getX(j)-x,b=position.getY(j)+.32983,c=position.getZ(j)-z;
   uv.setXY(j,.5+12*(a+.44*c),(uv.getX(j)*64+16+1100*(b+.46*c))/height);
 }
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({map:tex,roughness:.41}));
 mesh.castShadow=mesh.receiveShadow=true;
 mesh.name=engine?'Lacquered locomotive':'Painted carriage';
 return mesh;
}

// Long fibres follow the curve, with a turned peg at each track joint.
// Bake one continuous strip in sRGB for indistinguishable CPU/GPU mapping.
export function beech(profile) {
 const width=144,height=2048,data=new Uint8Array(width*height*4);
 const color=new T.Color();
 let seed=372;
 for(let y=0;y<height;y++){
   const t=(y+.5)/height,join=14*t-Math.floor(14*t)-.5;
   const sway=.45*Math.sin(94*t)+.33*Math.sin(39*t);
   for(let x=0,j=0;x<width;x++){
     const u=(x+.5)/width;
     while(u>profile[j+1][3])j++;
     const alpha=(u-profile[j][3])/(profile[j+1][3]-profile[j][3]);
     const [w,,a]=profile[j],[d,,b]=profile[j+1];
     const s=T.MathUtils.lerp(w,d,alpha)*1000;
     color.copy(a).lerp(b,alpha).convertLinearToSRGB();
     const fibre=s+sway+.1*Math.sin(3*s+180*t);
     seed=(seed*16807)%2147483647;
     const noise=seed/2147483647;
     let grain=.93+.029*Math.sin(4*fibre)+.023*Math.sin(11*fibre)+.073*noise;
     const z=join*77;
     const peg=Math.abs(Math.hypot(s,z-3.1)-2.5);
     const gap=Math.min(Math.abs(s)>1.34?Math.abs(z):Infinity,
       z>=0&&z<1.5?Math.abs(Math.abs(s)-1.34):Infinity,z>1?peg:Infinity);
     grain*=1-.49*Math.max(0,1-gap/.65);
     const k=(y*width+x)*4;
     data[k]=255*color.r*grain;data[k+1]=255*color.g*grain;data[k+2]=255*color.b*grain;
     data[k+3]=255;
   }
 }
 const tex=new T.DataTexture(data,width,height);
 tex.colorSpace=T.SRGBColorSpace;tex.magFilter=T.LinearFilter;
 tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;
 tex.anisotropy=4;tex.needsUpdate=true;
 return tex;
}

// Two striped wooden marbles cover the half-scanned lumps within the loop.
// Put the shading at the floor contact directly in the latitudinal texture.
export function marbles() {
 const width=512,height=512,data=new Uint8Array(width*height*4);
 const pieces=[];
 for(const [i,x,z] of [[0,.5798,.5386],[1,.6234,.5287]]){
   const sphere=new T.SphereGeometry(.01665,48,32);
   sphere.translate(x,-.3232,z);
   const uv=sphere.attributes.uv;
   for(let j=0;j<uv.count;j++)uv.setY(j,(uv.getY(j)+i)*.5);
   pieces.push(sphere);
   for(let y=0;y<height/2;y++){
     const phi=Math.PI*((y+.5)*2/height-.5),up=Math.sin(phi);
     for(let j=0;j<width;j++){
       const a=(j+.5)*Math.PI*2/width;
       const stripe=Math.abs(up*.72+.694*Math.cos(phi)*Math.sin(a+(i?.8:-.75)));
       const tint=stripe<.18?0xf8ce76:stripe<.27||stripe>.92?0xffefd4:i?0x488d93:0xc4513e;
       const shade=(.4+.6*T.MathUtils.smoothstep(up,-.67,.12))*(.98+.018*Math.sin(67*phi+2*Math.cos(3*a)));
       const k=((i*height/2+y)*width+j)*4;
       data[k]=(tint>>16)*shade;data[k+1]=(tint>>8&255)*shade;
       data[k+2]=(tint&255)*shade;data[k+3]=255;
     }
   }
 }
 const map=new T.DataTexture(data,width,height);
 map.colorSpace=T.SRGBColorSpace;map.magFilter=T.LinearFilter;
 map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.needsUpdate=true;
 const obj=new T.Mesh(mergeGeometries(pieces),new T.MeshStandardMaterial({map,roughness:.31}));
 obj.name='Striped beech marbles';
 obj.castShadow=obj.receiveShadow=true;
 return obj;
}
