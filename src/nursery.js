import {cushion} from './bunk.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// A stitched set of soft toys fitted over the scanned shapes. All dimensions
// below use thousandths of one scene unit. The geometry and UVs are static.
const caramel=0xb97c4f,latte=0xcf9a69,cream=0xffedcd,blush=0xdf957d,
      thread=0x412923,eye=0x261f20,leaf=0x438985,ruby=0xb54f39,
      snow=0xf4ebd9,wheat=0xdca855;
const point=(...v)=>new T.Vector3(...v);

// Bake a fine fleece and a subtle darkening under the seams. Both renderers
// read the same atlas. Reserve a gutter on each side for the lower mip levels.
function fleece(tints){
 const width=512,data=new Uint8Array(width*width*4);
 let seed=593;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647-.5);
 for(let y=0;y<width;y++){
   for(let x=0;x<width;x++){
     const tint=tints[(x>>7)+4*(y>>7)]||cream;
     const i=(x+width*y)*4;
     const u=x%128-64,v=y%128-64;
     const fluff=tint===eye||tint===thread?0:1;
     const yarn=.19*rnd()+.035*Math.sin(u*2.4)*Math.cos(v*2.1);
     const shade=.96+Math.min(.05,v*.002)+fluff*yarn;
     data[i]=Math.min(255,(tint>>16)*shade);
     data[i+1]=Math.min(255,(tint>>8&255)*shade);
     data[i+2]=Math.min(255,(tint&255)*shade);
     data[i+3]=255;
   }
 }
 const tex=new T.DataTexture(data,width,width);
 tex.colorSpace=T.SRGBColorSpace;
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.generateMipmaps=true;tex.needsUpdate=true;return tex;
}

// Sag the cord across the inside of the canvas. A slight
// bow in each pennant keeps it legible from both high and low room views.
function bunting(tints,parts){
 const cord=[],inks=[leaf,wheat,ruby,0x8eabb6,0xca7b61];
 const span=t=>point(574+191*t,-181-36*Math.sin(t*Math.PI),151+3*Math.sin(t*Math.PI));
 for(let j=0;j<=32;j++)cord.push(span(j/32));
 const rope=new T.TubeGeometry(new T.CatmullRomCurve3(cord),64,.75,8,false);
 const brown=tints.indexOf(caramel);
 for(let i=0;i<rope.attributes.uv.count;i++)rope.attributes.uv.setXY(i,(brown%4+.5)/4,((brown>>2)+.5)/4);
 parts.push(rope);
 for(let j=0;j<5;j++){
   let tile=tints.indexOf(inks[j]);
   if(tile<0)tile=tints.push(inks[j])-1;
   const center=(j-2)*.157+.5;
   const verts=[],uv=[],idx=[];
   for(let y=0;y<=9;y++)for(let x=0;x<=8;x++){
     const v=y/9,u=x/8,t=center+(u-.5)*.133*(1-v*.94),p=span(t);
     verts.push(p.x+v*(j-2),p.y-29*v,p.z+.8+3*Math.sin(v*Math.PI)+.44*Math.sin(u*Math.PI*3));
     uv.push((tile%4+.14+.72*u)/4,((tile>>2)+.85-.72*v)/4);
     const k=y*9+x;if(y&&x)idx.push(k-10,k-1,k,k-10,k,k-9);
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   g.setIndex(idx);g.computeVertexNormals();parts.push(g);
 }
}

function toys(){
 const parts=[],tints=[];
 function pad(tint,x,y,z,w,h,d,tilt=0,angle=0){
   const n=w>10?28:w>3?20:12;
   const g=new T.SphereGeometry(1,n,n*.65|0);
   let index=tints.indexOf(tint);
   if(index<0)index=tints.push(tint)-1;
   const {position:p,uv}=g.attributes;
   for(let i=0;i<p.count;i++){
     const u=p.getX(i)+.29*p.getZ(i),v=p.getY(i)+.15*p.getZ(i);
     uv.setXY(i,((index%4)*128+64+u*47)/512,((index>>2)*128+64+v*47)/512);
   }
   g.scale(w,h,d);g.rotateX(angle);g.rotateZ(tilt);g.translate(x,y,z);
   parts.push(g);
 }
 function stitch(points,r){
   const path=new T.CatmullRomCurve3(points.map(v=>point(...v)));
   const g=new T.TubeGeometry(path,12,r,6,false);
   const j=tints.indexOf(thread);
   for(let i=0;i<g.attributes.uv.count;i++)
     g.attributes.uv.setXY(i,(j%4+.5)/4,((j>>2)+.5)/4);
   parts.push(g);
 }
 function friend(coat,ribbon,x,y,z,turn,tilt,scale,bunny=false){
   const start=parts.length;
   pad(coat,0,14,-1,20,17.7,19);
   pad(cream,0,13,14,12,11.6,6);
   for(const s of [-1,1]){
     pad(coat,s*16,17,6,7,12,7,s*.38);
     pad(coat,s*13,7,13,10.6,9,12,s*.32);
     pad(cream,s*13.6,8,22,6.5,6.6,3.5,s*.21);
     pad(blush,s*13.6,7.1,25,3.3,2.7,.88);
     for(const u of [-1,0,1])pad(blush,s*13.6+u*2.6,10.8-Math.abs(u)*.8,24.7,.96,1.15,.78);
   }
   const head=parts.length;
   pad(coat,0,42,0,20,17.6,18);
   for(const s of [-1,1]){
     pad(coat,15*s,54,0,bunny?5.3:7.3,bunny?16:7.5,5.1,-s*.3);
     pad(bunny?blush:cream,15*s,55,3.4,bunny?2.7:4.4,bunny?11.6:4.5,2.3,-s*.3);
     pad(eye,s*7.7,43,16.6,1.99,2.15,1.8);
     pad(0xffffff,s*7.7-.43,43.8,18.23,.48,.48,.34);
     pad(blush,s*11,39,14.7,2.8,1.5,.81);
   }
   pad(cream,0,38,16,8.4,6.3,5);
   pad(thread,0,40,20.7,2.8,1.95,1.2);
   pad(0xffd3af,-.9,40.75,21.69,.61,.31,.14);
   stitch([[0,39,21],[0,38,21.15],[0,36.5,20.87]],.31);
   stitch([[-3.4,37.1,20.58],[-1.9,35.65,20.52],[0,36.5,20.87],[1.9,35.65,20.52],[3.4,37.1,20.58]],.34);
   for(let j=head;j<parts.length;j++)parts[j].translate(0,-42,0).rotateZ(tilt).translate(0,42,0);
   pad(ribbon,0,27,0,15.5,3.5,15);
   for(const s of [-1,1]){
     pad(ribbon,s*5,25.3,15.5,5,3.5,2.3,s*.25);
     pad(ribbon,s*3.6,22,16,1.9,4.7,1.6,s*.46);
   }
   pad(ribbon,0,25.4,17,2.9,2.8,2.2);
   for(let j=start;j<parts.length;j++)
     parts[j].scale(scale,scale,scale).rotateY(turn).translate(x,y,z);
 }
 friend(caramel,leaf,766,-334,375,-.22,-.13,1.07);
 friend(snow,ruby,626,-326,201,.15,.16,1.08);
 friend(latte,ruby,730,-326,317,-.43,.29,1.13,true);
 bunting(tints,parts);
 const obj=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({map:fleece(tints),roughness:.94}));
 obj.name='Teddy friends';return obj;
}

function block(letter,color,x,y,z,size,turn){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#deb584';ctx.fillRect(0,0,256,256);
 for(let j=0;j<256;j++){
   ctx.fillStyle='rgba(112,63,16,'+(.042+.034*Math.sin(j*2.73))+')';
   ctx.fillRect(0,j,256,1);
 }
 ctx.strokeStyle=color;ctx.lineJoin='round';ctx.lineCap='round';
 ctx.lineWidth=17;ctx.strokeRect(27,27,202,202);
 ctx.beginPath();ctx.lineWidth=25;
 if(letter==='A'){
   ctx.moveTo(74,184);ctx.lineTo(128,72);ctx.lineTo(182,184);ctx.moveTo(96,147);ctx.lineTo(160,147);
 }else if(letter==='B'){
   ctx.moveTo(89,72);ctx.lineTo(89,184);ctx.lineTo(139,184);
   ctx.bezierCurveTo(201,184,190,128,145,128);ctx.lineTo(90,128);
   ctx.lineTo(139,128);ctx.bezierCurveTo(188,128,188,72,135,72);ctx.lineTo(89,72);
 }else{
   ctx.arc(131,128,57,.23*Math.PI,1.77*Math.PI);
 }
 ctx.stroke();
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
 const g=new RoundedBoxGeometry(size,size,size,3,2.4);g.rotateY(turn);g.translate(x,y,z);
 const obj=new T.Mesh(g,new T.MeshStandardMaterial({map:tex,roughness:.58}));
 obj.name='Alphabet block '+letter;return obj;
}

// Where the toys join the original floor, draw their scanned cores into the
// new covers. Keep the shared floor rim fixed and retain every source face.
function fitCores(room){
 const {position:pos,normal}=room.geometry.attributes,p=pos.array;
 const fit=(i,x,y,z,cx,base,cz)=>{
   const edge=T.MathUtils.smoothstep(y,base+1,base+8);
   p[i]-=.00055*(x-cx)*edge;
   p[i+1]-=.001*Math.max(0,y-base)*(.98-.46*T.MathUtils.smoothstep(y,base+7,base+23));
   p[i+2]-=.00055*(z-cz)*edge;
   // A few fused ankle triangles become floor again at the perimeter.
   // Restore their up-facing normal for the plank finish and the CPU pass.
   if(base< -330 && p[i+1]<-.3351)normal.setXYZ(i/3,0,1,0);
 };
 for(let i=0;i<p.length;i+=3){
   const x=p[i]*1000,y=p[i+1]*1000,z=p[i+2]*1000;
   if(z<170||z>418||x<430||x>797||y< -335||y> -262)continue;
   if(x>558 && x<606 && z>209 && z<290 && y< -274)fit(i,x,y,z,570,-326,246);
   else if(x<501 && z>352 && y< -299)fit(i,x,y,z,462,-335.6,385);
   else if(z>357 && x>725 && x<795 && y< -275)fit(i,x,y,z,766,-335.6,375);
   else if(z>170 && z<241 && x>598 && x<656 && y< -267)fit(i,x,y,z,623,-326,197);
   else if(z>267 && z<350 && x>704 && x<754 && y< -263)fit(i,x,y,z,730,-326,317);
 }
 pos.needsUpdate=normal.needsUpdate=true;
}
// Topstitch the pad on the bias and add the small contact shadows that
// would otherwise be lost between the plush feet and the quilt.
function mattress(){
 const c=document.createElement('canvas');c.width=c.height=512;
 const g=c.getContext('2d');
 g.fillStyle='#efdfc6';g.fillRect(0,0,512,512);
 g.save();g.translate(256,256);g.rotate(Math.PI*.25);
 for(let j=0;j<2;j++){
   for(let d=-384;d<=384;d+=64){
     const gradient=g.createLinearGradient(d-15,0,d+15,0);
     gradient.addColorStop(0,'#a3753800');gradient.addColorStop(.48,'#8f643429');
     gradient.addColorStop(.58,'#fff7ea38');gradient.addColorStop(1,'#fff5dc00');
     g.fillStyle=gradient;g.fillRect(d-15,-384,30,768);
     g.fillStyle='#855c3245';for(let i=-384;i<384;i+=6)g.fillRect(d,i,1,3);
   }
   g.rotate(Math.PI*.5);
 }
 g.restore();
 for(const [x,z,r] of [[626,209,41],[730,320,39],[566,225,64],[704,178,63]]){
   const a=(x-526.5)*512/263,b=(z-108)*512/248;
   const shade=g.createRadialGradient(a,b,0,a,b,r*2);
   shade.addColorStop(0,'#422108b0');shade.addColorStop(.66,'#67472358');shade.addColorStop(1,'#86593200');
   g.fillStyle=shade;g.fillRect(a-2*r,b-2*r,4*r,4*r);
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
 const geometry=new RoundedBoxGeometry(263,9,248,4,4.25);
 const {position,uv}=geometry.attributes;
 for(let i=0;i<uv.count;i++)uv.setXY(i,.5+position.getX(i)/263,.5-position.getZ(i)/248);
 const pad=new T.Mesh(geometry,new T.MeshStandardMaterial({map:tex,roughness:.98}));
 pad.position.set(658,-327.7,232);
 pad.castShadow=pad.receiveShadow=true;pad.name='Tent mattress';return pad;
}

export function nursery(props,room){
 fitCores(room);
 const soft=new T.Group();soft.scale.setScalar(.001);props.add(soft);
 cushion(soft,578,-286,176,76,94,28,-.23,-.28,'#739790','ticking');
 cushion(soft,566,-308,239,82,98,26,-1.31,-.21,'#d5a05e','daisy');
 cushion(soft,708,-306,177,100,83,24,-1.14,.12,'#85a9a4','ticking');
 soft.add(mattress());
 for(const obj of [toys(),block('A','#a94633',455,-317,371,36,.1),
   block('B','#306a77',458,-320,406,31,.02),
   block('C','#9b6327',490,-320,384,31,.05)]){
   obj.scale.setScalar(.001);obj.castShadow=obj.receiveShadow=true;props.add(obj);
 }
}
