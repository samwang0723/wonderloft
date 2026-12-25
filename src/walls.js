import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const pi=Math.PI;
const left=-845.5,back=-775;
const paint=(color,map=null)=>new T.MeshStandardMaterial({color,map,roughness:.88});
function attach(parent,g,material,name,x=0,y=0,z=0){
 const obj=new T.Mesh(g,material);
 obj.name=name;obj.castShadow=obj.receiveShadow=true;
 obj.position.set(x,y,z);parent.add(obj);
 return obj;
}

// The old plaster contains the shadow of the original, wider gable. Give
// each return its own continuous finish, with no seams from the scan's UVs.
function paper(w,h,base,pattern,grain=6){
 const sheet=document.createElement('canvas');
 sheet.width=w;sheet.height=h;
 const c=sheet.getContext('2d',{willReadFrequently:true});
 c.fillStyle=base;c.fillRect(0,0,w,h);
 let seed=19421;
 const random=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296;
 c.save();pattern(c,w,h,random);c.restore();
 const pixels=c.getImageData(0,0,w,h),bytes=pixels.data;
 // Seeded pigment and larger patches of lime in the finish. Low contrast
 // keeps the halftone out of silhouettes and survives the mip chain.
 const coarse=Float32Array.from({length:65*65},()=>random()-.5);
 for(let y=0,i=0;y<h;y++){
  const v=y*64/h,b=(v|0)*65,t=v%1;
  for(let x=0;x<w;x++,i+=4){
   const u=x*64/w,k=b+(u|0),a=u%1;
   const mottling=(1-t)*((1-a)*coarse[k]+a*coarse[k+1])+t*((1-a)*coarse[k+65]+a*coarse[k+66]);
   const tint=(.57*mottling+random()-.5)*grain;
   bytes[i]+=tint;bytes[i+1]+=tint;bytes[i+2]+=tint;
  }
 }
 c.putImageData(pixels,0,0);
 const map=new T.CanvasTexture(sheet);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 return paint(0xffffff,map);
}

function disc(c,x,y,r,fill){
 c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,pi*2);c.fill();
}
function birds(c,x,y,size){
 c.save();c.translate(x,y);c.scale(size,size);c.fillStyle='#4c6161';
 for(const [u,v,s] of [[-9,6,.66],[0,0,1],[12,-2,.5]]){
  c.save();c.translate(u,v);c.scale(s,s);c.rotate(-.17);
  c.beginPath();c.moveTo(-6,-2);c.quadraticCurveTo(-1,-2,0,0);
  c.quadraticCurveTo(2,-2.3,6,-2.5);c.quadraticCurveTo(2,-1.8,0,1.35);
  c.quadraticCurveTo(-3,-1.6,-6,-2);c.fill();c.restore();
 }
 c.restore();
}
function fir(c,x,y,h){
 c.beginPath();c.moveTo(x,y-h);
 for(const d of [-1,1]){
  c.moveTo(x,y-h);
  for(let i=1;i<7;i++){
   c.lineTo(x+d*h*(.05+.027*i),y-h*(1-.16*i));c.lineTo(x+d*h*.015*i,y-h*(1.14-.16*i));
  }
  c.lineTo(x,y);c.lineTo(x,y-h);
 }
 c.fill();
}
function alpine(c,w,h,rnd){
 // Wall coordinates in thousandths, measured from the curtain across the
 // slide. The paint fades into the warm ground just behind the stair prints.
 c.scale(w/868,h/692);c.translate(88,356);c.scale(-1,-1);
 c.save();c.globalAlpha=.82;
 disc(c,-240,154,28,'#edb671');
 c.save();c.translate(-191,188);c.scale(-1,-1);birds(c,0,0,1.18);c.restore();
 const ridges=[
  ['#c6d0cc',[-90,-75],[-174,50],[-213,104],[-222,99],[-272,166],[-304,118],[-335,134],[-386,87],[-490,188],[-529,145],[-575,176],[-705,60],[-780,89]],
  ['#a5bcb4',[-104,-45],[-165,91],[-188,109],[-278,39],[-355,82],[-381,64],[-415,118],[-464,78],[-550,134],[-663,63],[-735,134],[-780,119]],
  ['#829e93',[-143,-34],[-203,25],[-253,61],[-301,49],[-359,21],[-411,72],[-490,28],[-592,85],[-775,34]]
 ];
 for(let row=0;row<ridges.length;row++){
  const [color,...peaks]=ridges[row];c.fillStyle=color;
  c.beginPath();c.moveTo(peaks[0][0],-100);
  for(let j=1;j<peaks.length;j++){
   const [u,v]=peaks[j-1],[a,b]=peaks[j];
   for(let i=0;i<60;i++){
    const f=i/60;c.lineTo(u+(a-u)*f,v+(b-v)*f+(rnd()-.5)*1.8+1.2*Math.sin((f+j)*8));
   }
  }
  c.lineTo(-780,-336);c.lineTo(0,-336);c.fill();
  if(!row){
   c.fillStyle='#f3f0e6';c.beginPath();c.moveTo(-272,166);c.lineTo(-252,139);c.lineTo(-265,145);
   c.lineTo(-270,139);c.lineTo(-278,150);c.lineTo(-287,144);c.fill();
  }
 }
 // Overlapping tree line with a continuous ridge underneath the trees.
 const meadow=i=>-1+8*Math.sin(i*.28);
 c.fillStyle='#577b72';c.beginPath();c.moveTo(-148,-336);
 for(let i=0;i<=82;i++)c.lineTo(-148-i*5.3,meadow(i)+3);
 c.lineTo(-780,-25);c.lineTo(-780,-336);c.fill();
 for(let i=0;i<=82;i++){
  const x=-148-5.3*i;
  c.fillStyle=i%4===0?'#4d7368':'#577b72';
  fir(c,x,meadow(i)-3,-14-25*rnd());
 }
 c.restore();
 const wash=c.createLinearGradient(-152,0,-205,0);
 wash.addColorStop(0,'#eee9df');wash.addColorStop(1,'#eee9df00');c.fillStyle=wash;c.fillRect(-780,-336,868,508);
}

function balloon(c,w,h){
 c.scale(w/400,h/500);
 c.fillStyle='#90bbbc';c.fillRect(0,0,400,500);
 for(const [x,y,r] of [[39,84,25],[69,77,34],[114,90,16],[312,209,18],[345,197,36],[389,202,25]]){
  disc(c,x,y,r,'#fff4dd');c.fillRect(x-r,y,2*r,112-y%120);
 }
 birds(c,316,60,2.3);
 c.fillStyle='#c5c4a4';c.beginPath();c.moveTo(0,320);c.lineTo(101,366);c.lineTo(286,284);c.lineTo(400,335);c.lineTo(400,500);c.lineTo(0,500);c.fill();
 c.fillStyle='#668b79';c.beginPath();c.moveTo(0,387);c.quadraticCurveTo(97,307,270,411);c.lineTo(400,409);c.lineTo(400,500);c.lineTo(0,500);c.fill();
 c.fillStyle='#2f615b';c.beginPath();c.moveTo(0,450);c.lineTo(400,370);c.lineTo(400,500);c.lineTo(0,500);c.fill();
 for(let j=0;j<7;j++)fir(c,322+12*j,396-j*2,49+17*Math.sin(j*1.5));
 c.strokeStyle='#774f30';c.lineWidth=3;
 for(const i of [-1,1]){c.beginPath();c.moveTo(191+32*i,263);c.lineTo(191+i*17,312);c.stroke()}
 c.fillStyle='#99663f';c.fillRect(171,301,40,28);c.fillStyle='#794733';c.fillRect(168,300,46,7);
 for(const [width,color] of [[1,'#c14f33'],[.69,'#ffecc5'],[.28,'#e57836']]){
  c.save();c.translate(191,0);c.scale(width,1);c.fillStyle=color;c.beginPath();c.moveTo(0,63);
  for(const s of [-1,1]){
   c.moveTo(0,63);c.bezierCurveTo(s*122,63,s*145,168,s*34,269);c.lineTo(0,269);c.lineTo(0,63);
  }
  c.fill();c.restore();
 }
 c.fillStyle='#845533';c.fillRect(156,264,70,7);
}
function orbit(c,w,h,rnd){
 c.scale(w/400,h/500);
 c.fillStyle='#305369';c.fillRect(0,0,400,500);
 for(let i=0;i<98;i++)disc(c,rnd()*400,rnd()*500,1+rnd()*1.6,'#fff4d7');
 for(const [x,y] of [[89,98],[248,423],[295,70],[338,315],[133,381]]){
  c.save();c.translate(x,y);c.fillStyle='#ffda8b';c.beginPath();
  for(let k=0;k<8;k++){const r=k%2?4:17;c.lineTo(r*Math.cos(k*pi/4),r*Math.sin(k*pi/4))}
  c.fill();c.restore();
 }
 c.translate(201,240);c.rotate(-.39);
 c.strokeStyle='#f7daa6';c.lineWidth=16;
 function band(start){c.beginPath();c.ellipse(0,0,172,38,0,start,start+pi);c.stroke()}
 band(pi);disc(c,0,0,108,'#f2ac55');
 c.save();c.clip();
 for(const [y,d,col] of [[-73,10,'#f4c673'],[-51,26,'#fff1bb'],[-18,8,'#e28245'],[31,41,'#d36b43'],[80,8,'#cb5438']]){
  c.fillStyle=col;c.fillRect(-110,y,220,d);
 }
 c.restore();band(0);
}

// Continuous cove profile swept around the inside corner. The two halves
// share the mitre line, with independent normals rather than overlapping caps.
function cornice(root){
 const profile=[[-23,344],[0,344],[2,344.5],[3,346],[3,348],[1.5,349.2],
  [1.5,352],[2,358],[3,361.5],[5,365.5],[8,369],[12,372],[14,372.7],
  [15.2,374],[15.2,376],[13.7,377],[14,378],[17.5,378.8],
  [18.5,380],[18.5,395],[18,396.4],[17,397.2],[15,397.6],
  [-102,397.6],[-103,396.8],[-103.5,395.6],[-103.5,375],[-23,375]];
 const sections=[];
 // The back wall is shallower on the outside. Miter its cap against the
 // same corner vertices, keeping the outer lip flush with the cutaway.
 const backDepth=r=>back+(r< -23?-23+(r+23)*.83:r);
 for(const side of [0,1]){
  const points=[],indices=[],uv=[],n=90,end=side?958.2:875.2;
  for(let i=0;i<=n;i++){
   const f=i/n;
   for(let j=0;j<profile.length;j++){
    const [r,y]=profile[j];
    const x=left+r,z=backDepth(r);
    points.push(side?x+(end-x)*f:x,y,side?z:z+(end-z)*f);
    uv.push(f,j/profile.length);
    if(i<n&&j+1<profile.length){
     const a=points.length/3-1,b=a+profile.length;
     if(side)indices.push(a,b,a+1,b,b+1,a+1);
     else indices.push(a,a+1,b,b,a+1,b+1);
    }
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(indices);g.computeVertexNormals();sections.push(g);
  const contour=profile.map(([r,y])=>new T.Vector2(side?-backDepth(r):left+r,y));
  const cap=new T.ShapeGeometry(new T.Shape(contour));
  if(side)cap.rotateY(pi/2).translate(end,0,0);
  else cap.translate(0,0,end);
  sections.push(cap);
 }
 const trim=paint(0xfff9ef);trim.side=T.DoubleSide;
 attach(root,mergeGeometries(sections),trim,'Mitred plaster cornice');
}

// Two different letterpress prints, held back from the frame lip by a mat.
function gallery(root){
 const wood=paper(512,128,'#c28a56',(c,w,h,rnd)=>{
  for(let j=0;j<320;j++){
   const y=rnd()*h;
   c.strokeStyle=j%3?'#6537151b':'#ffedb637';c.lineWidth=.35+rnd();
   c.beginPath();c.moveTo(0,y);c.bezierCurveTo(186,y+4,335,y-4,512,y+2);c.stroke();
  }
 },9);
 const rim=[],box=(w,h,d,r)=>new RoundedBoxGeometry(w,h,d,3,r);
 for(const [z,y,w,h,subject,name] of [[-10,153,71,86,balloon,'Balloon print'],[-96,101,64,78,orbit,'Saturn print']]){
  const picture=paper(384,480,'#fff4df',subject,16);
  const art=attach(root,new T.PlaneGeometry(w-17,h-19),picture,name,left+6.7,y,z);
  art.rotation.y=pi/2;
  attach(root,box(6.7,h-4,w-4,.6),paint(0xfffaeb),'Cotton picture mat',left+3.1,y,z);
  for(const s of [-1,1]){
   rim.push(box(w,4.4,9.5,.7).rotateY(pi/2).translate(left+4.6,y+s*(h-4.4)/2,z));
   rim.push(box(h-8.7,4.4,9.5,.7).rotateZ(pi/2).rotateY(pi/2).translate(left+4.6,y,z+s*(w-4.4)/2));
  }
 }
 attach(root,mergeGeometries(rim),wood,'Oak picture frames');

 // A small propeller aeroplane mounted in relief above the space print.
 const plane=new T.Group();plane.position.set(left+8.5,188,-96);
 plane.rotation.set(0,pi/2,.19,'YXZ');root.add(plane);
 const wings=paint(0xc65d39),cream=paint(0xffdeb0),dark=paint(0x55402e);
 attach(plane,box(17,65,5.8,2.6),wings,'Balsa wing',5,0,0);
 attach(plane,box(10,27,5,2.2),cream,'Tail plane',-26,0,0);
 for(const s of [-1,1])attach(plane,box(17.3,4,6.1,1.1),cream,'Wing stripe',5,s*24,0);
 const body=new T.SphereGeometry(1,32,24),p=body.attributes.position;
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),r=6+3.1*x;
  p.setXYZ(j,x*30,p.getY(j)*r,p.getZ(j)*r);
 }
 body.computeVertexNormals();
 attach(plane,body,wood,'Model aeroplane',-1,0,4);
 attach(plane,new T.SphereGeometry(1,24,16).scale(7,4,3),dark,'Cockpit',1,0,9.2);
 attach(plane,box(3.6,29,3.6,1.7),dark,'Propeller',29,0,4).rotation.x=-.34;
 attach(plane,new T.SphereGeometry(3.6,20,12),wings,'Spinner',29,0,4);
 attach(plane,box(12,6,10,2),wood,'Mount',0,0,-4);
}

export function walls(props){
 const root=new T.Group();root.scale.setScalar(.001);root.name='Loft plaster and gallery';props.add(root);
 const plaster=paper(1536,1280,'#eee9df',alpine);
 const lime=paper(1536,640,'#eee9df',()=>{});
 // Dense face grids sample the same multiscale occlusion as the scan.
 const mural=attach(root,new T.PlaneGeometry(868,692,144,116),plaster,'Mountain mural',left,10,-346);
 mural.rotation.y=pi/2;
 attach(root,new T.PlaneGeometry(1788,692,220,98),lime,'Lime plaster',42,10,back);
 attach(root,new T.BoxGeometry(19,648,14),lime,'Window reveal',left-9.6,-12,81);
 const header=attach(root,new T.PlaneGeometry(773,44,128,8),lime,'Curtain header',left,334,474.5);
 header.rotation.y=pi/2;
 attach(root,new RoundedBoxGeometry(23,6,782,3,1.6),paint(0xfff8eb),'Curtain recess',left-9,312,470);
 cornice(root);gallery(root);
 return root;
}
