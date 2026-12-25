import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {guitar} from './guitar.js';
import {crayonArt} from './crayon.js';

// The short cutaway faces +X. All joinery below uses thousandths of a
// scene unit, with the height measured from the finished floor.
const floor=-335.5,pi=Math.PI;
const {sin,cos,abs}=Math,{smoothstep}=T.MathUtils;
const stands=[
 ['Drawing easel',803,-60,1.465],
 ['Guitar stand',803,-241,1.25],
 ['Toy chest',800,-404,1.48]
];
const oak=0xe4b57e,light=0xf4d3a1,honey=0xcf925c,walnut=0x986440;
const teal=0x248883,sun=0xffbd39,red=0xed6746,blue=0x518dc8,brass=0xb87f43;

// Reshape the welded scan in place. Keep each core under its new surfaces
// and preserve the shared floor, original UVs, index order and face count.
function fitScan(geometry){
 const p=geometry.attributes.position.array,n=geometry.attributes.normal.array;
 for(let i=0;i<p.length;i+=3){
  const x=p[i]*1000;
  if(x<730)continue;
  const h=p[i+1]*1000-floor,z=p[i+2]*1000;
  if(x>891&&h>0&&z> -648&&z<808){
   // Recess the loose side of the plinth. Blend back up at the two
   // corners to leave the wall pilaster and the front mitre untouched.
   const ease=smoothstep(z,-648,-532)*(1-smoothstep(z,620,808));
   p[i+1]-=.000975*h*ease;
   continue;
  }
  if(x>=889||h<-.2||z<=-500||z>=52)continue;
  // The scan joins all the feet to the same floor. Flatten just the
  // transition ring so the continuous parquet shader crosses each seam.
  if(h<2.5){
   n[i]=n[i+2]=0;n[i+1]=1;
  }
  if(h<.055)continue;
  const part=z> -175?0:z> -315?1:2;
  const [,cx,cz,a]=stands[part];
  let u,v,y;
  if(part===0){
   // Follow both leaves of the A-frame, including the tray between them.
   const depth=x-824+.055*h+.05*(z+60);
   const side=depth<0?-1:1;
   u=-z-54-.061*h+.05*(x-823);
   y=h*.986;
   const half=46-.171*y;
   v=side*half+.21*(depth-side*(43-.18*h));
   if(h>55&&h<84&&(abs(u)<58||abs(depth)<24)){
    y=67+.145*(h-67);v=depth*.73;
   }else if(h<87)u=Math.sign(u)*(71+(abs(u)-71)*.28);
   else{
    y=Math.max(91.5+.15*(h-87),y);
    u*=.954;
   }
  }else if(part===1){
   // Centre the original sound box inside the spruce shell. Keep the
   // welded foot on the lower brace, away from the open sound hole.
   const foot=smoothstep(h,0,9);
   u=-(z+244)*(.13+.38*smoothstep(h,8,45));
   y=foot*(17+.164*h)+(1-foot)*h*.43;
   v=(x-840)*.16;
  }else{
   u=-(z+399)*.91;v=(x-835)*.9;
   y=h*.55;
  }
  p[i]=(cx+u*cos(a)+v*sin(a))*.001;
  p[i+1]=(floor+y*(.08+.92*smoothstep(h,1.2,2.5)))*.001;
  p[i+2]=(cz-u*sin(a)+v*cos(a))*.001;
 }
 geometry.attributes.position.needsUpdate=true;
 geometry.attributes.normal.needsUpdate=true;
}

function mesh(parent,g,material,name){
 const object=new T.Mesh(g,material);
 object.name=name;
 object.receiveShadow=object.castShadow=true;
 parent.add(object);
 return object;
}
function block(w,h,d,r=1.4){
 return new RoundedBoxGeometry(w,h,d,r>1?3:2,r);
}

// Shared oak, with a separate cut for each board. Batch the small painted
// parts using a palette strip so the two renderers see the same pigments.
function joinery(root,grain){
 const parts=new Map(),inks=[];
 let serial=0;
 function add(g,color,axis=0){
  if(g.index)g=g.toNonIndexed();
  const {position:p,uv}=g.attributes;
  const wood=[oak,light,honey,walnut].includes(color);
  const batch=wood?color:color===brass?brass:0;
  if(wood){
   const a=.5+.095*sin(++serial*2.6),b=.5+.22*cos(serial*8.31);
   for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
    uv.setXY(i,a+(axis===1?y:axis===2?z:x)/345,b+(axis===1?x+z:axis===2?x+y:z+y)/301);
   }
  }else if(!batch){
   if(!inks.includes(color))inks.push(color);
   for(let i=0;i<uv.count;i++)uv.setXY(i,(inks.indexOf(color)+.5)/32,.5);
  }
  if(!parts.has(batch))parts.set(batch,[]);
  parts.get(batch).push(g);
  return g;
 }
 function box(color,x,y,z,w,h,d,r=1.4,axis=0){
  return add(block(w,h,d,r),color,axis).translate(x,y,z);
 }
 function pin(color,x,y,z,r,h){
  return add(new T.CylinderGeometry(r,r,h,28),color).rotateX(pi/2).translate(x,y,z);
 }
 function finish(){
  for(const [tint,group] of parts){
   let map=grain;
   if(tint===brass)map=null;
   if(tint===0){
    const data=new Uint8Array(32*4);
    inks.forEach((c,i)=>data.set([c>>16,c>>8&255,c&255,255],i*4));
    map=new T.DataTexture(data,32,1);map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true;
   }
   const mat=new T.MeshStandardMaterial({color:tint||0xffffff,map,roughness:tint===brass?.34:.62,metalness:tint===brass?.32:0});
   mesh(root,mergeGeometries(group),mat,root.name+' details');
  }
 }
 return {add,box,pin,finish};
}

function easel(group,grain){
 const {box,add,pin,finish}=joinery(group,grain);
 for(const s of [-1,1]){
  const tilt=-s*Math.atan(.171);
  // Both boards bear on the floor. Every fastener uses the same local tilt.
  const leaf=g=>g.rotateX(tilt).translate(0,0,46*s);
  for(const t of [-1,1]){
   leaf(box(oak,71*t,119,0,14,236,12,2,1));
   box(honey,71*t,2.2,45.6*s,14.6,4.4,13.4,1.25);
   for(const y of [97,229])leaf(pin(walnut,71*t,y,6.05*s,2.05,.8));
  }
  leaf(box(light,0,164.5,0,131,124,8,1.6));
  for(const y of [97,230])leaf(box(oak,0,y,0,130,13,12,2.3));
  if(s===1){
   leaf(box(0xfff9ec,0,164.4,4.15,128.6,118.7,1,.45));
   const art=new T.PlaneGeometry(128,112,16,14).translate(0,164.5,4.72);
   mesh(group,leaf(art),new T.MeshStandardMaterial({map:crayonArt(),roughness:.96}),'Crayon drawing');
   for(const t of [-1,1]){
    leaf(pin(t===1?red:teal,55*t,217,6.15,4.45,3));
    leaf(pin(t===1?0xff8158:0x59bfb1,55*t,217,7.62,3.77,.52));
   }
  }else leaf(box(0x315950,0,164.5,-4,128,121,2,1));
  add(new T.CylinderGeometry(4.1,4.1,4,32),brass).rotateZ(pi/2).translate(78*s,223,0);
  box(honey,71*s,223,0,11,12,21,2.5);
 }
 box(oak,0,67,7,142,7.2,95,1.9);
 box(honey,0,71,53,154,9,5,1.6);
 for(const s of [-1,1])box(honey,s*74,70,43,6,10,22,1.7,2);
 // Paper sleeves, wax tips and two small paint pots with fitted lids.
 for(const [i,c] of [blue,sun,red,teal].entries()){
  const at=g=>g.rotateZ(pi/2).rotateY(.29-i*.14).translate(-51+i*24,73.2,42+(i%2?2:-2));
  at(add(new T.CylinderGeometry(2.57,2.57,18,16),c));
  at(add(new T.CylinderGeometry(.77,2.5,4,16).translate(0,11,0),c));
  for(const y of [-6,6])at(add(new T.CylinderGeometry(2.66,2.66,1.15,16).translate(0,y,0),0xffe7be));
 }
 for(const [x,c] of [[43,blue],[59,red]]){
  add(new T.CylinderGeometry(6.2,5.7,11,28),c).translate(x,76,42);
  add(new T.CylinderGeometry(6.76,6.76,2.9,32),0xfff9de).translate(x,82,42);
  add(new T.CylinderGeometry(5,5,.5,28),c).translate(x,83.54,42);
 }
 finish();
}

// Stitched panels on a soft ball. Shade the seams in the atlas, away
// from the specular highlight, so they remain visible at oblique angles.
function fabricBall(group,x,y,z,r,colors,angle){
 const w=512,h=256,bytes=new Uint8ClampedArray(w*h*4);
 let seed=17;
 for(let j=0,i=0;j<h;j++){
  const lat=(j+.5)/h,cap=lat>.911||lat<.089;
  for(let k=0;k<w;k++,i+=4){
   const u=(k+.5)/w*colors.length,edge=abs(u-Math.round(u));
   const c=cap?0xffe6b1:colors[u|0];
   const seam=cap?1:Math.min(edge*18,abs(Math.min(lat,1-lat)-.089)*92);
   seed=seed*16807%2147483647;
   const l=(.55+.43*smoothstep(lat,.05,.59))*(.75+.25*smoothstep(seam,0,.48)+.075*(seed/2147483647-.5));
   bytes[i]=(c>>16)*l;bytes[i+1]=(c>>8&255)*l;bytes[i+2]=(c&255)*l;bytes[i+3]=255;
  }
 }
 const map=new T.DataTexture(new Uint8Array(bytes.buffer),w,h);
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true;
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.needsUpdate=true;
 const ball=mesh(group,new T.SphereGeometry(r,64,44),new T.MeshStandardMaterial({map,roughness:.74}),'Panelled ball');
 ball.position.set(x,y,z);ball.rotation.set(.36,angle*.54,angle);
}

function toyBox(group,grain){
 const {box,add,pin,finish}=joinery(group,grain);
 box(honey,0,5,0,126,10,95,3);
 box(walnut,0,29.5,0,118,15,86,2);
 for(const s of [-1,1]){
  for(const y of [20,43])box(oak,0,y,s*44.5,119,22.3,7,1.2);
  for(const t of [-1,1]){
   box(light,s*59,29,t*44,10,56,10,2,1);
   for(const y of [15,43])pin(walnut,s*59,y,t*49,1.65,.8);
  }
  // Flush handholds cut through both end boards.
  const panel=new T.Shape();
  panel.moveTo(-43,0).lineTo(43,0).lineTo(43,51).lineTo(-43,51).closePath();
  const grip=new T.Path();
  grip.moveTo(-13,34).lineTo(13,34).absarc(13,39,5,-pi/2,pi/2,false)
      .lineTo(-13,44).absarc(-13,39,5,pi/2,pi*1.5,false);
  panel.holes.push(grip);
  const side=new T.ExtrudeGeometry(panel,{depth:4,bevelSize:1.1,bevelThickness:1.1,bevelSegments:3,curveSegments:16});
  add(side.translate(0,-25.5,-2),oak).rotateY(s*pi/2).translate(s*61,29,0);
  box(honey,0,56,s*44.5,130,5.6,10,1.65);
  box(honey,s*60.5,56,0,9,5.6,84,1.65,2);
 }
 // Inset wooden star medallion on the front rail.
 pin(honey,0,31,48.1,16,1.6);pin(teal,0,31,49,14.4,1.8);
 const star=new T.Shape();
 for(let j=0;j<10;j++){
  const t=j*pi/5,r=j%2?5.4:10.9;
  star[j?'lineTo':'moveTo'](r*sin(t),r*cos(t));
 }
 star.closePath();
 add(new T.ExtrudeGeometry(star,{depth:.75,bevelSize:.45,bevelThickness:.45,bevelSegments:2}),0xffde84).translate(0,31,50);
 finish();
 const cream=0xffefd1;
 fabricBall(group,-29,60,8,26,[red,sun,cream,teal,cream,red,sun,cream,teal,cream],-.61);
 fabricBall(group,28,60,7,25,[blue,cream,teal,cream,blue,cream,teal,cream],.67);
 fabricBall(group,1,79,-19,18,[sun,0xf48d43,sun,0xf48d43,sun,0xf48d43],.16);
}

// Swept bullnose. Bridge the two higher sections at the corners with a
// continuous rounded edge and a thin maple inlay, including on the ramps.
function cutaway(corner){
 const edge=[[892,-22],[892,-6],[892.4,-3.7],[893.6,-1.8],[895.4,-.54],[898,0],
   [903,0],[905,-.3],[908,-.3],[910,0],[952,0],[955,-.46],[957.6,-1.9],
   [959.4,-4.1],[960,-7],[960,-22]];
 const length=256;
 const positions=[],uv=[],indices=[],m=edge.length;
 for(let j=0;j<=length;j++){
  const z=-761+1616*j/length;
  const top=floor+1.8+36.4*(1-smoothstep(z,-636,-500)*(1-smoothstep(z,570,795)));
  for(let k=0;k<m;k++){
   const [x,y]=edge[k];
   positions.push(x,k===0||k===m-1?floor-25:top+y,z);
   uv.push(j/length,k/m);
   const i=j*m+k;
   if(k&&j)indices.push(i-m-1,i-1,i-m,i-1,i,i-m);
  }
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geometry.setIndex(indices);geometry.computeVertexNormals();
 const width=256,height=256,pixels=new Uint8Array(4*width*height);
 for(let y=0,i=0;y<height;y++){
  const maple=y>=103&&y<136;
  for(let x=0;x<width;x++,i+=4){
   const l=maple?.95+.044*sin(1.4*y+sin(.09*x))+.017*sin(y*10+x*.4):1;
   pixels[i]=maple?222*l:255;pixels[i+1]=maple?180*l:244;
   pixels[i+2]=maple?132*l:221;pixels[i+3]=255;
  }
 }
 const map=new T.DataTexture(pixels,width,height);
 map.colorSpace=T.SRGBColorSpace;map.minFilter=T.LinearMipmapLinearFilter;
 map.magFilter=T.LinearFilter;map.generateMipmaps=true;map.needsUpdate=true;
 const rim=mesh(corner,geometry,new T.MeshStandardMaterial({map,roughness:.61}),'Cutaway edge');
 rim.castShadow=false;
}

export function artCorner(props,geometry,grain){
 fitScan(geometry);
 const corner=new T.Group();corner.name='Arts and music';corner.scale.setScalar(.001);
 props.add(corner);
 for(const [index,[name,x,z,yaw]] of stands.entries()){
  const group=new T.Group();group.name=name;group.rotation.y=yaw;
  group.position.set(x,floor,z);corner.add(group);
  if(index===0)easel(group,grain);
  else if(index===1){
   const instrument=guitar();instrument.position.y=4;group.add(instrument);
   const tray=joinery(group,grain);
   tray.box(walnut,0,7,0,28,7,15,2);
   tray.box(honey,0,2,0,68,4,58,1.8);tray.finish();
  }else toyBox(group,grain);
 }
 cutaway(corner);
 // The old feet were welded into the floor. Re-lay the narrow strip of
 // boards across those joins, with the same world-space grain and shadows.
 const boards=new T.PlaneGeometry(158,537,28,96).rotateX(-pi/2);
 const strip=mesh(corner,boards,new T.MeshStandardMaterial({color:0xb68d6b,roughness:.6}),'Parquet at art corner');
 strip.position.set(808,floor+.24,-219);
 strip.castShadow=false;
 return strip.material;
}
