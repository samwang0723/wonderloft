import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const {PI,sin,cos,hypot}=Math;
const width=2048,height=512;
const pickets=[-375,-397,-420,-444,-468,-490,-511,-528,-546,-567,-591,-615,-637,-660,-683,-706];
const spacing=i=>-376-22*i;

// A single cut of honey oak. The strip on the right contains the end grain.
// Grain direction and scale are assigned before each component is rotated.
function oak(){
 const data=new Uint8Array(width*height*4);
 let seed=8689;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296-.5);
 const fibres=Float32Array.from({length:1024},rand);
 for(let y=0,p=0;y<height;y++){
  for(let x=0;x<width;x++,p+=4){
   const end=x>=1792;
   const wave=y+3.7*sin(x*.009+y*.02)+6.5*sin(x*.004-y*.017)+.9*sin(x*.031+y*.03);
   const line=end?hypot(x-1782,y-136)+2.5*sin(y*.048+x*.014):wave;
   const ring=line*.42+1.9*sin(line*.082)+.48*sin(line*.241);
   const amber=Math.max(0,sin(ring));
   const pore=fibres[Math.floor(line*1.5)&1023];
   const tone=6*sin(line*.054)+3.2*sin(ring*.63)-amber**7*14+rand()*10+pore*14-(end?12:0);
   data[p]=195+tone;data[p+1]=157+tone;data[p+2]=118+tone*.82;data[p+3]=255;
  }
 }
 const map=new T.DataTexture(data,width,height);
 map.name='Oak • rift and end grain';map.colorSpace=T.SRGBColorSpace;
 map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;
 map.magFilter=T.LinearFilter;map.anisotropy=8;map.needsUpdate=true;
 return map;
}

// Fit the old projecting ridge cap and worn gymnastic straps inside the new
// shells. The source scan and its topology stay intact beneath the carpentry.
function fitCores(g){
 const p=g.attributes.position.array;
 for(let i=0;i<p.length;i+=3){
  const x=p[i]*1000,y=p[i+1]*1000,z=p[i+2]*1000;
  if(x< -630&&x> -710&&y>300&&z< -321&&z> -465){
   const roof=347-.68*(x+708);
   if(y>roof)p[i+1]=(roof+.05*(y-roof))*.001;
   if(z> -336)p[i+2]=.001*(-336+.3*(z+336));
  }
  // Bring the old irregular pickets into line between the two rails.
  if(x> -529&&x< -512&&z< -363&&z> -716&&y>13&&y<118){
   let j=0;
   while(j+1<pickets.length&&z<(pickets[j+1]+pickets[j])*.5)j++;
   const w=Math.min(1,(y-13)/4,(118-y)/4);
   p[i+2]+=.001*(spacing(j)-pickets[j])*w;
  }
  if(x< -100||x> -10||z>=-320||z<=-490||y<65)continue;
  const rear=z< -399;
  if(y<136){
   const tilt=rear?.22:-.22;
   const h=y-106.5,u=(x+56.7)*sin(tilt)+(z+(rear?440:362))*cos(tilt);
   const r=21.7/(hypot(h,u)||1);
   p[i]=.001*(.28*x+.72*(-56.7+u*r*sin(tilt)));
   p[i+1]=.001*(.28*y+.72*(106.5+h*r));
   p[i+2]=.001*(.28*z+.72*((rear?-440:-362)+u*r*cos(tilt)));
  }else if(y<339){
   const d=rear?-443:-366;
   p[i]=.001*(-56.5+(x+56.5)*.35);
   p[i+2]=.001*(d+(z-d)*.35);
  }else if((rear?Math.abs(z+449):Math.abs(z+371))<14){
   p[i]=.001*(-49+(x+49)*.78);
   p[i+1]=.001*(363+(y-363)*.86);
  }
 }
 g.attributes.position.needsUpdate=true;
}

export function loftBeams(scene,room){
 fitCores(room.geometry);
 const root=new T.Group();root.name='Oak loft frame';root.scale.setScalar(.001);scene.add(root);
 const timber=[],walnut=[],leather=[],brass=[],braid=[],hoops=[];
 function join(parts,color,name,map=null,roughness=.67,metalness=0){
  const m=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({color,map,roughness,metalness}));
  m.name=name;m.castShadow=m.receiveShadow=true;root.add(m);
 }
 let board=0;
 function cut(length,h,d,r=2.4){
  const g=new RoundedBoxGeometry(length,h,d,3,r);
  const {position:p,uv}=g.attributes;
  const a=++board*383%Math.floor(1760-2*length),b=board*183%226;
  for(let i=0;i<p.count;i++){
   const face=Math.floor(6*i/p.count),x=p.getX(i),y=p.getY(i),z=p.getZ(i);
   if(face<2)uv.setXY(i,(1920+1.72*z)/width,(155+b*.76+2*y)/height);
   else uv.setXY(i,(16+a+2*(x+length*.5))/width,(137+b+2*(face<4?z:y))/height);
  }
  timber.push(g);
  return g;
 }
 function pin(x,y,z,side,r=4){
  const plug=new T.CylinderGeometry(r*.91,r,1.6,24);
  if(side==='x')plug.rotateZ(-PI/2);
  if(side==='z')plug.rotateX(PI/2);
  walnut.push(plug.translate(x,y,z));
 }
 function header(x,z,end,seat,offset){
  const start=-772;
  cut(z-start,49,50,3.6).rotateY(-PI/2).translate(x,363,(start+z)/2);
  cut(142,27,53).rotateZ(PI/2).rotateY(-PI/2).translate(x,273,-764);
  // Knee braces meet the two different pitches present in the original loft.
  const run=end-start;
  cut(hypot(run,351-seat),40,35).rotateZ(Math.atan2(351-seat,run)).rotateY(-PI/2)
    .translate(x+offset,(351+seat)/2,(start+end)/2);
  cut(79,11,35,1.9).rotateY(-PI/2).translate(x,334,-(offset?693:673));
  for(const y of [221,321])pin(x,y,-750.1,'z',3.4);
  for(const pos of [end-24,-744])pin(x+24.8,363,pos,'x');
 }
 header(-525.5,-16,-693,238,-3.5);
 header(-49,-230,-661,240,0);
 cut(307,47,49,3.1).translate(-702.5,363,-43.5);
 for(const y of [353,373])pin(-500,y,-42,'x',3.7);
 for(const x of [-815,-576])pin(x,363,-19.1,'z');
 // Solid corner returns, mounted under the moulding.
 cut(54,26,57,2.4).rotateZ(PI/2).translate(-834,361,-43.5);
 cut(46,52,51,2.8).rotateY(-PI/2).translate(-525.5,363,-41.5);

 // Bevelled canopy, plumb-cut at both eaves and at the ridge. Give each
 // stave its own grain and a small eased seam instead of projected grooves.
 function pitch(x0,y0,x1,y1){
  const slope=(y1-y0)/(x1-x0),angle=Math.atan(slope),len=(x1-x0)/cos(angle);
  function rafter(h,d,r,offset,z){
   const g=cut(len,h,d,r),{position:p,normal:n}=g.attributes;
   for(let i=0;i<p.count;i++){
    const v=p.getY(i)+offset;
    p.setXY(i,p.getX(i)+v*slope,v);
    n.setY(i,n.getY(i)-slope*n.getX(i));
   }
   g.normalizeNormals();
   g.rotateZ(angle).translate((x0+x1)/2,(y0+y1)/2,z);
  }
  rafter(33,128,1.9,0,-395);
  for(let j=0;j<4;j++)rafter(6.8,33.7,1.2,19.6,-445.5+33.6*j);
 }
 pitch(-849,214,-708,330);pitch(-708,330,-502,191);
 cut(137,11,16,3.5).rotateY(-PI/2).translate(-708,357,-395);
 cut(137,41,14,2.7).rotateY(-PI/2).translate(-504,193,-395);
 for(const [x,y] of [[-835,223],[-709,330],[-525,206]])pin(x,y,-330.8,'z',3.6);
 for(const [x,top,size] of [[-835,221,28],[-681,307,20],[-644,280,14],[-614,261,14],[-586,242,14],[-561,225,14]]){
  cut(top, size, size*.8,1.9).rotateZ(PI/2).translate(x,top/2,-343);
 }
 cut(316,16,24).translate(-683,3,-343);
 // The rail fits between the landing post and the back post. Keep the
 // window-side opening and the garland path clear.
 cut(539,32,30,2.5).rotateZ(PI/2).translate(-525,-64.5,-343);
 cut(490,34,44,2.5).rotateZ(PI/2).translate(-526,-89,-742);
 cut(332,25,27).translate(-678,141,-741);
 cut(316,21,30).translate(-684,-17,-343);
 cut(370,23,21,3).rotateY(-PI/2).translate(-520,121,-542);
 cut(370,39,23).rotateY(-PI/2).translate(-521,2,-542);
 for(let i=0;i<pickets.length;i++){
  cut(97,15,9,1.6).rotateZ(PI/2).translate(-521,65,spacing(i));
 }
 for(const z of [-343,-740]){
  for(const y of [-7,10])pin(-509,y,z,'x',3.2);
 }
 for(const z of [-347,-543,-737]){
  brass.push(new T.CylinderGeometry(3.7,3.7,8.5,20).rotateZ(-PI/2).translate(-507,124,z));
 }
 for(const [x,y] of [[-842,231],[-520,231]]){
  brass.push(new T.CylinderGeometry(3.6,4.4,11,20).rotateX(PI/2).translate(x,y,-327));
 }
 // Slightly wider shoes protect the bottoms of the two bedposts and
 // keep the seam at the foot of the duvet tucked behind the timber.
 for(const [z,d] of [[-343,42],[-742,54]]){
  cut(78,45,d,2.8).rotateZ(PI/2).translate(-521,-296,z);
 }
 // Leather slings and rivets fasten the two turned, laminated wooden rings.
 for(const rear of [false,true]){
  const z=rear?-443:-366,band=rear?-449:-371;
  leather.push(new RoundedBoxGeometry(57,56,19,3,6).translate(-49,363,band));
  for(const dy of [350,376]){
   brass.push(new T.CylinderGeometry(2.15,2.4,1.5,16).rotateZ(-PI/2).translate(-20.7,dy,band));
  }
  leather.push(new RoundedBoxGeometry(18,28,22,3,4).translate(-56.5,326,z));
  leather.push(new RoundedBoxGeometry(18,24,21,3,5).translate(-56.5,138,z));
  for(const y of [144,318]){
   brass.push(new T.CylinderGeometry(2.2,2.6,1.5,16).rotateZ(-PI/2).translate(-47.7,y,z));
  }
  for(let k=0;k<3;k++){
   const path=[];
   for(let i=0;i<=128;i++){
    const phase=i*.46+PI*2*k/3;
    path.push(new T.Vector3(-56.5+2.9*sin(phase),148+i*1.3,z+2.9*cos(phase)));
   }
   braid.push(new T.TubeGeometry(new T.CatmullRomCurve3(path),184,3.15,10));
  }
  const ring=new T.TorusGeometry(21.7,6.1,24,80),uv=ring.attributes.uv;
  // Turn the seams into the leather loops at the top of each hoop.
  for(let i=0;i<uv.count;i++){
   uv.setXY(i,(rear?.55:.18)+.21*uv.getX(i),.42+.18*uv.getY(i));
  }
  hoops.push(ring.rotateZ(PI/2).rotateY(-PI/2+(rear?.22:-.22))
   .translate(-56.7,106.5,rear?-440:-362));
 }
 const grain=oak();
 join(timber,0xffffff,'Rift-sawn oak beams',grain,.57);
 join(walnut,0x946443,'Walnut dowels');
 join(leather,0x85563c,'Leather saddles',null,.66);
 join(brass,0xd6a260,'Brass rivets',null,.37,.36);
 join(braid,0xd8bc8d,'Cotton suspension cords');
 join(hoops,0xfff3e0,'Turned birch rings',grain,.45);
}
