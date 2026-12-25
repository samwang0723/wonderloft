import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Model coordinates, in thousandths. Keep the contact planes used by
// routine.js and the clear approach from the landing to the slide.
const steps=[
 // tread back, drawer front, top, bottom
 [-603,-514,-265,-335],
 [-663,-594,-199,-265],
 [-731,-651,-128.5,-199],
 [-856,-718,-60.5,-128.5]
];
const spindles=[[-844,-60.5],[-804.5,-60.5],[-753.7,-60.5],[-691.4,-128.5],[-644.5,-199]];
const railY=x=>56.6-Math.max(0,x+735)*.802;
const clamp=v=>Math.max(0,Math.min(1,v));

// Ease the old treads behind the cabinet fronts and retain the original
// baluster cores inside the turned posts. No vertices or faces are removed.
function fitCore(geo){
 const p=geo.attributes.position.array;
 for(let i=0;i<p.length;i+=3){
  const x=p[i]*1000,y=p[i+1]*1000,z=p[i+2]*1000;
  if(x< -855||x> -505||z< -183||z>18||y< -334||y>65)continue;
  // The slim strip along the back belongs to the slide's entrance.
  if(z< -148){
   if(x< -720&&y> -60&&y< -20){
    const f=clamp((z+183)/8)*clamp((-x-720)/6);
    p[i+1]-=.001*Math.max(0,y+52)*f*.95;
   }
   continue;
  }
  const top=x< -715?-60.5:x< -650?-128.5:x< -590?-199:-265;
  if(x< -612&&z> -12&&y>top-1){
   const axis=x< -825?-844:x< -779?-804.5:x< -722?-753.7:x< -668?-691.4:-644.5;
   const cap=clamp((y-railY(x)+13)/6);
   const core=clamp((y-top+1)/7);
   if(Math.abs(x-axis)<9)p[i]+=.001*(axis-x)*.45*(1-cap)*core;
   p[i+1]+=.001*((railY(x)-y)*.54*cap*core-4*(1-core));
   p[i+2]+=.001*(5-z)*.79*core;
   continue;
  }
  if(y>top+8)continue;
  const blend=clamp((y+334)/9)*clamp((x+855)/12);
  p[i]-=.009*blend;
  p[i+1]-=.005*blend;
  // Make space for the books between the bottom two side shelves.
  if(z> -89&&x< -590&&y< -201)
   p[i+2]-=.00043*(z+89)*blend*clamp((-y-201)/8)*clamp((-x-590)/11);
 }
 geo.attributes.position.needsUpdate=true;
}

// A single quarter-sawn oak map for all boards. Cut each part from a
// different area with the direction of the fibres following its long axis.
export function oakGrain(){
 const w=1024,h=768,data=new Uint8Array(w*h*4);
 let seed=572;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296-.5);
 const streak=Float32Array.from({length:h+80},rnd);
 const {sin,cos}=Math;
 for(let j=0,k=0;j<h;j++){
  let pore=0;
  for(let i=0;i<w;i++,k+=4){
   const grain=j+8*sin(i*.005+j*.041)+3*cos(j*.072-i*.012)+1.1*sin(i*.021+j*.125);
   const bands=sin(grain*.37+.72*sin(grain*.13))*.55+.20*sin(grain*1.32);
   const v=grain+36,b=v|0,threads=streak[b]+(streak[b+1]-streak[b])*(v-b);
   pore=rnd()>.489?-.092:pore*.81;
   const light=.949+.064*bands+.036*sin(j*.06+i*.006)+.108*threads+pore+.047*rnd();
   data[k]=Math.min(255,250*light);
   data[k+1]=Math.min(255,251*light);
   data[k+2]=Math.min(255,255*light);
   data[k+3]=255;
  }
 }
 const map=new T.DataTexture(data,w,h);
 map.colorSpace=T.SRGBColorSpace;map.magFilter=T.LinearFilter;
 map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;
 map.anisotropy=8;map.needsUpdate=true;
 return map;
}

export function staircase(scene,room,grain=oakGrain()){
 fitCore(room.geometry);
 const root=new T.Group();root.name='Oak storage stairs';root.scale.setScalar(.001);scene.add(root);
 const parts=new Map();
 const wood=0xd4a978,blonde=0xe7c194,honey=0xcf9f70,edge=0xb9875b,walnut=0x795336;
 const brass=0xba8552,dark=0x573929;
 let serial=0;
 function piece(g,color,axis,center=[0,0,0]){
  if(g.index)g=g.toNonIndexed();
  if(axis!==null){
   const {position:p,uv}=g.attributes;
   const q=.5+.081*Math.sin(++serial*17.53),t=.5+.128*Math.cos(serial*13.72);
   for(let i=0;i<p.count;i++){
    const x=p.getX(i)-center[0],y=p.getY(i)-center[1],z=p.getZ(i)-center[2];
    const a=axis===1?y:axis===2?z:x;
    const b=axis===0?y+z:axis===1?x+z:axis===2?x+y:y+z-railY(p.getX(i));
    uv.setXY(i,q+a/462,t+b/365);
   }
  }
  if(!parts.has(color))parts.set(color,[]);
  parts.get(color).push(g);
  return g;
 }
 function block(x,y,z,w,h,d,color,r=1.6,axis=null){
  const g=new RoundedBoxGeometry(w,h,d,r>2?3:r>1?2:1,r);
  return piece(g,color,axis).translate(x,y,z);
 }
 function profile(shape,depth,r){
  return new T.ExtrudeGeometry(shape,{depth,steps:1,bevelSize:r,bevelThickness:r,bevelSegments:3,curveSegments:32});
 }
 function plug(x,y,z,r){
  const g=new T.CylinderGeometry(r,r+.22,1,24);
  piece(g,walnut,0).rotateX(Math.PI/2).translate(x,y,z);
 }
 // Mortised, radiused finger pulls in solid fronts. The recessed liner is
 // visible through the actual cut, including from the side of the stairs.
 for(const [i,[back,front,y,bottom]] of steps.entries()){
  const span=front-back+5,mid=front+5-span*.5,h=y-bottom-17.25;
  block(mid,y-5.5,-68,span,11,181,blonde,2.45,2);
  block(front-6.7,bottom+h*.5+2,-68,5,h+8,169,dark,1);
  const face=new T.Shape();
  face.moveTo(-76,-h/2).lineTo(76,-h/2).lineTo(76,h/2).lineTo(23,h/2)
   .bezierCurveTo(15,h/2,20,h/2-10,10,h/2-10).lineTo(-10,h/2-10)
   .bezierCurveTo(-20,h/2-10,-15,h/2,-23,h/2).lineTo(-76,h/2).closePath();
  const g=profile(face,5,1.35);
  piece(g,i%2?wood:0xdbb082,0);
  g.rotateY(Math.PI/2).translate(front-4,bottom+h*.5+1.75,-68);
  // Side stiles sit flush with the cabinet front, set below the nosing.
  for(const z of [-150,14])block(front-6,bottom+h*.5+2.75,z,15,h+6.5,10,honey,1.7,1);
 }

 // Side panels, skirting and a recessed children's book cubby.
 block(-682,-329,4,340,11,28,edge,1.8,0);
 block(-621,-297,14,215,53,12,wood,1.7,0);
 block(-787,-135.5,14,131,132,12,honey,2.1,1);
 block(-687,-168,14,64,64,12,honey,1.85,1);
 block(-717,-265,-22,235,115,13,walnut,1.2,0);
 block(-666,-265,0,131,10,38,wood,1.5,0);
 for(const x of [-836,-732,-660,-602]){
  const height=x< -670?114:56;
  block(x,-204-height/2,2,10,height,38,wood,1.5,1);
 }
 block(-747,-202,0,188,10,42,blonde,1.4,0);
 block(-783,-319,0,99,9,41,wood,1.4,0);
 const covers=[0x4c7879,0xd4a356,0xbd7155,0x779c8d,0x586e80,0xd4a356];
 for(let j=0;j<covers.length;j++){
  const x=-820+j*14,h=[78,88,82,72,92,79][j];
  block(x,-314+h/2,1,12.9,h,27,covers[j],2.1);
  for(const top of [8,h-13,h-17])block(x,-314+top,14.6,9,1.3,.8,0xffe6b4,.3);
 }
 for(const x of [-695,-631]){
  block(x,-239.5,2,51,41,30,0xd5b28d,3);
  block(x,-222.5,3,53,7,33,0xebd2a8,1.3);
  block(x,-232,17.6,20,5,2,walnut,1);
 }
 for(const x of [-828,-734])for(const y of [-82,-188])plug(x,y,19.95,2.5);
 for(const x of [-710,-529])plug(x,-298,19.95,2.5);

 // The chute is visible through a bevelled port in the side of the stair.
 const guard=new T.Shape();
 guard.moveTo(-722,-332).lineTo(-508,-332).lineTo(-508,-20)
  .lineTo(-722,-20).closePath();
 const hole=new T.Path();hole.absarc(-596,-92,37.5,0,Math.PI*2,true);guard.holes.push(hole);
 const panel=profile(guard,28,2);
 piece(panel,wood,1,[-615,-176,14]).translate(0,0,-182);
 for(const z of [-151.7,-184.3]){
  const ring=new T.TorusGeometry(41.3,4,14,84);
  piece(ring,blonde,0).translate(-596,-92,z);
 }
 for(const x of [-710,-520])plug(x,-34,-152,2.65);
 block(-615,-15,-168,227,15,39,honey,3.4,0);
 // Let the white slide's flat return overlap the landing by half a unit.
 // Coplanar surfaces at exactly -44 would flicker when zooming.
 block(-787,-53.5,-166,132,18,43,blonde,3.5,0);
 // A continuous handrail, rounded at the pitch change and both ends.
 const grip=new T.Shape();
 grip.moveTo(-854,62).lineTo(-742,62).quadraticCurveTo(-734,62,-727,56)
  .lineTo(-618,-31).quadraticCurveTo(-612,-36,-619,-41)
  .lineTo(-621,-42).quadraticCurveTo(-624,-43,-629,-39)
  .lineTo(-734,48).quadraticCurveTo(-737,51,-743,51).lineTo(-854,51).closePath();
 const hand=profile(grip,11,3);
 piece(hand,honey,3,[-736,0,5]);hand.translate(0,0,-.5);
 for(const x of [-804.5,-753.7,-691.4,-644.5])plug(x,railY(x),13.45,2.3);
 for(const [x,y] of spindles){
  const h=railY(x)-y;
  block(x,y+h/2,5,13,h,13,wood,3.7,1);
  block(x,y+1.85,5,15.8,4.6,15.8,brass,1.25);
 }
 // Batch identically finished parts. All additions receive the room light
 // and ambient occlusion pass, including in the software renderer.
 for(const [color,batch] of parts){
  const oakBoard=[wood,blonde,honey,edge,walnut,0xdbb082].includes(color);
  const m=new T.MeshStandardMaterial({color,map:oakBoard?grain:null,roughness:color===brass?.38:.63,metalness:color===brass?.32:0});
  const mesh=new T.Mesh(mergeGeometries(batch),m);
  mesh.name='Stair joinery';mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
 }
 return root;
}
