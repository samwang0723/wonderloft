import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// A bookmatched spruce soundboard. Bend the growth lines slightly and leave
// the pores in the colour map so the software renderer sees the same grain.
function spruce(){
 const n=512,data=new Uint8Array(n*n*4);
 let seed=327;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296-.5);
 const fibre=Float32Array.from({length:n+10},rand);
 for(let y=0,j=0;y<n;y++)for(let x=0;x<n;x++,j+=4){
  const u=Math.abs(x-255.5),p=4+u+2*Math.sin(y*.011+u*.024)+.75*Math.sin(y*.036-u*.045);
  const a=p|0,r=p-a;
  const stripe=Math.pow(.5+.5*Math.cos(p*.89+.64*Math.sin(p*.18)),5);
  const light=.955+.11*((1-r)*fibre[a]+r*fibre[a+1])-.083*stripe+.021*Math.sin(u*.135)+.044*rand();
  data[j]=Math.min(255,254*light);
  data[j+1]=Math.min(255,255*light);
  data[j+2]=Math.min(255,255*light);
  data[j+3]=255;
 }
 const map=new T.DataTexture(data,n,n);
 map.colorSpace=T.SRGBColorSpace;map.magFilter=T.LinearFilter;
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;
 map.anisotropy=4;map.needsUpdate=true;
 return map;
}

// Local millimetres. Front is +Z, with the stand centred on the floor.
export function guitar(){
 const root=new T.Group(),parts=new Map(),grain=spruce();
 root.name='Parlour guitar';
 const top=0xffc574,mahogany=0xa6502c,rosewood=0x5c3023,black=0x281b19;
 const ivory=0xffe5b6,brass=0xe4af59,nickel=0xe6e0d3,teal=0x277570,oak=0xde9d5d;
 const V=(...v)=>new T.Vector3(...v);
 function add(g,c,stand=false){
  if(g.index)g=g.toNonIndexed();
  if(c===top||c===mahogany||c===rosewood||c===oak){
   const {uv,position:p}=g.attributes;
   for(let i=0;i<p.count;i++)uv.setXY(i,.5+(p.getX(i)+(c===top?0:p.getZ(i)*.6))/110,.05+p.getY(i)/209);
  }
  if(!stand)g.rotateX(-.108).translate(0,5.5,3.5);
  if(!parts.has(c))parts.set(c,[]);
  parts.get(c).push(g);
 }
 function block(c,x,y,z,w,h,d,r,stand=false){
  add(new RoundedBoxGeometry(w,h,d,2,r).translate(x,y,z),c,stand);
 }
 function rod(c,a,b,r,stand=false){
  const axis=b.clone().sub(a),g=new T.CylinderGeometry(r,r,axis.length(),12);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),axis.normalize()));
  add(g.translate(...a.add(b).multiplyScalar(.5).toArray()),c,stand);
 }
 function pin(c,x,y,z,r,d){
  add(new T.CylinderGeometry(r,r,d,20).rotateX(Math.PI/2).translate(x,y,z),c);
 }
 function cut(c,shape,z,d,r){
  const g=new T.ExtrudeGeometry(shape,{depth:d,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:22});
  add(g.translate(0,0,z),c);
 }
 // The ribs are hollow, with separate bound back and top plates.
 const body=new T.Shape();
 body.moveTo(0,0).bezierCurveTo(28,0,41,10,41,27)
  .bezierCurveTo(41,41,28,44,28,54).bezierCurveTo(28,62,34,65,34,73)
  .bezierCurveTo(34,88,20,94,0,94).bezierCurveTo(-20,94,-34,88,-34,73)
  .bezierCurveTo(-34,65,-28,62,-28,54).bezierCurveTo(-28,44,-41,41,-41,27)
  .bezierCurveTo(-41,10,-28,0,0,0);
 const ribs=body.clone();
 const lining=new T.Path();
 lining.setFromPoints(body.getPoints(22).map(v=>new T.Vector2(.928*v.x,47+.94*(v.y-47))));
 ribs.holes.push(lining);
 cut(mahogany,ribs,-10.8,21.6,.28);
 cut(ivory,body,-11.45,.56,.46);
 cut(mahogany,body,-12.1,.6,.24);
 const hole=new T.Path();hole.absarc(0,61,10.1,0,2*Math.PI,true);
 body.holes.push(hole);
 cut(ivory,body,10.65,.64,.46);
 cut(top,body,11.48,.6,.25);
 // Recess the dark lining so the depth of the aperture reads from the side.
 const liningTube=new T.CylinderGeometry(10.28,10.28,8,64,1,true).rotateX(Math.PI/2);
 const index=liningTube.index.array;
 for(let i=0;i<index.length;i+=3)[index[i],index[i+1]]=[index[i+1],index[i]];
 liningTube.computeVertexNormals();
 add(liningTube.translate(0,61,7),black);
 pin(black,0,61,3,10.4,1);
 for(const [inner,outer,c] of [[10.45,11.2,rosewood],[11.2,11.7,ivory],[11.7,13.4,teal],[13.4,13.95,ivory],[13.95,14.65,rosewood]]){
  add(new T.RingGeometry(inner,outer,96).translate(0,61,12.4),c);
 }
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16;
  add(new T.PlaneGeometry(.77,.77).rotateZ(Math.PI/4).translate(0,12.56,0).rotateZ(a).translate(0,61,12.47),ivory);
 }
 // Rosewood bridge and angled saddle.
 block(rosewood,0,29.6,13.23,34,6.1,1.9,.82);
 block(rosewood,0,29.6,14.2,22.5,8.3,1.1,.48);
 block(ivory,0,31.6,15.1,20,1.05,1.26,.26);
 // Rounded neck with heel and bound fingerboard.
 block(mahogany,0,124.6,8,15,67,9,4.4);
 block(mahogany,0,95,1,15.4,10,19,4.7);
 block(ivory,0,114.8,13.37,17.3,83.6,1.98,.7);
 block(rosewood,0,114.8,14.14,16.6,83.6,1.34,.52);
 block(ivory,0,156.6,15.16,17.5,1.36,1.62,.32);
 const fret=n=>156.6-125*(1-2**(-n/12));
 for(let i=1;i<=18;i++){
  const y=fret(i),mid=(fret(i-1)+y)/2;
  rod(nickel,V(-8.28,y,14.81),V(8.28,y,14.81),.245);
  if([3,5,7,9,15,17].includes(i))pin(ivory,0,mid,14.83,.83,.17);
  if(i===12)for(const x of [-3.6,3.6])pin(ivory,x,mid,14.83,.8,.17);
 }
 // Sloping peghead with three brass machines per side.
 const head=new T.Shape();
 head.moveTo(-7.6,156).lineTo(-10.1,161).lineTo(-11,180)
  .quadraticCurveTo(-10.5,182,-8,181).quadraticCurveTo(0,184,8,181)
  .quadraticCurveTo(10.5,182,11,180).lineTo(10.1,161).lineTo(7.6,156).closePath();
 const face=y=>14.2-.155*(y-156);
 const headGeo=new T.ExtrudeGeometry(head,{depth:5.8,bevelSize:.78,bevelThickness:.78,bevelSegments:3,curveSegments:9});
 headGeo.applyMatrix4(new T.Matrix4().makeShear(0,0,0,-.155,0,0)).translate(0,0,face(0)-6.58);
 add(headGeo,mahogany);
 add(new T.PlaneGeometry(3,3).rotateZ(Math.PI/4).rotateX(-.154).translate(0,173.5,face(173.5)+.1),ivory);
 for(const s of [-1,1])for(let i=0;i<3;i++){
  const x=s*6.22,y=163+6.57*i,z=face(y);
  rod(brass,V(x,y,z-3.5),V(s*14.3,y,z-3.5),.68);
  block(ivory,s*14.85,y,z-3.5,3.5,4.98,2.85,1.3);
  pin(brass,x,y,z,1.92,1.64);
  pin(nickel,x,y,z+1.3,1.03,2.2);
  pin(brass,x,y,z-7.5,2.6,1.72);
  pin(nickel,x,y,z-8.46,1.58,.78);
  const from=s*(2.5-i),r=s<0?.149-i*.018:.093-i*.008;
  const tone=s<0?brass:nickel;
  pin(ivory,from*3.29,28.25,14.87,.83,.64);
  rod(tone,V(from*3.29,28.25,15.17),V(from*3.29,31.6,15.86),r);
  rod(tone,V(from*3.29,31.6,15.86),V(from*2.57,156.6,16),r);
  rod(tone,V(from*2.57,156.6,16),V(x-s*.9,y,z+1.62),r);
 }
 // Folding cradle, cross brace and padded retaining arms.
 for(const s of [-1,1]){
  const x=s*20;
  block(oak,x,2.5,0,5.2,5,52,1.8,true);
  rod(oak,V(x,3,-23),V(s*6,77,-19),2.55,true);
  rod(oak,V(x,3,-12.2),V(s*6,77,-19),2.55,true);
  block(black,x,5.5,1,6.8,5.1,27,2,true);
  block(oak,x,9,17.4,5,14,5.1,1.8,true);
  block(black,x,15.1,17.4,5.4,5,5.45,1.9,true);
 }
 block(oak,0,3,-16.7,42,4.1,5.7,1.2,true);
 block(black,0,76,-18.6,20,7,5,2,true);
 for(const [color,group] of parts){
  const wood=[top,rosewood,mahogany,oak].includes(color),metal=color===brass||color===nickel;
  const material=new T.MeshStandardMaterial({color,map:wood?grain:null,
    metalness:metal?.36:0,roughness:metal?.31:wood?.46:.57});
  const mesh=new T.Mesh(mergeGeometries(group),material);
  mesh.name='Guitar details';mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
 }
 return root;
}
