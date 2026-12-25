import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const tau=Math.PI*2;
const legs=[[-115,270],[-115,416],[146,270],[146,416]];
const planets=[
 [-88,306,13,'#d67c46'],[-52,372,17,'#6b9fa7'],[-87,393,6,'#e5c294'],
 [86,304,11,'#bd5844'],[99,368,16,'#eab25b'],[60,393,7,'#8ea884']
];
function canvasMap(w,h,paint,cloth=false){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d');g.save();paint(g,w,h);g.restore();
 const image=g.getImageData(0,0,w,h),data=image.data;
 let seed=1703;
 const warp=cloth&&Float32Array.from({length:w},(_,i)=>Math.sin(1.51*i)*6);
 const weft=cloth&&Float32Array.from({length:h},(_,i)=>Math.sin(1.84*i)*8);
 const twill=cloth&&Float32Array.from({length:h+w},(_,i)=>Math.cos(.89*i)*5);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(x+y*w)*4;
  const noise=(seed=seed*16807%2147483647)/2147483647-.5;
  const delta=cloth?noise*29+warp[x]+weft[y]+twill[x+y]:noise*9;
  for(let k=0;k<3;k++)data[i+k]+=delta
 }
 g.putImageData(image,0,0);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
 return tex
}
function rect(g,x,z,w,h,r,fill){
 g.beginPath();g.roundRect(x,z,w,h,r);
 if(fill){g.fillStyle=fill;g.fill()}else g.stroke()
}
function shade(g,x,z,w,h,alpha){
 g.save();g.translate(x,z);g.scale(w,h);
 const f=g.createRadialGradient(0,0,.2,0,0,1);
 f.addColorStop(0,'rgba(44,21,9,'+alpha+')');f.addColorStop(1,'rgba(44,21,9,0)');
 g.fillStyle=f;g.fillRect(-1,-1,2,2);g.restore()
}
function quilt(g,w,h){
 const colors=['#efdcc1','#d68870','#8aa99a','#dfb96f','#71989b','#f3dfbd','#cdaa8c'];
 g.fillStyle='#cfac84';g.fillRect(0,0,w,h);g.scale(w/440,h/390);g.translate(160, -137);
 for(let j=0;j<7;j++)for(let i=0;i<8;i++){
  const n=i+j*8,swatch=colors[(5*i+2*j+j*i)%7],print=colors[(i*2+j+2)%7];
  g.save();g.translate(-125.5+i*52.7,173+j*53);g.rotate((i+j)%4*tau/4);
  rect(g,-27,-27,54,54,0,swatch);
  g.fillStyle=print;g.strokeStyle=print;
  if(n%5===0){
   g.beginPath();g.arc(0,0,14,0,tau);g.fill();
   g.lineWidth=2.3;
   for(let r=0;r<12;r++){g.rotate(tau/12);g.beginPath();g.moveTo(0,17);g.lineTo(0,21);g.stroke()}
  }else if(n%3===1){
   for(let k=0;k<3;k++){
    g.strokeStyle=colors[(n+k)%7];g.lineWidth=4.3;
    g.beginPath();g.arc(0,11,20-k*5,Math.PI,tau);g.stroke()
   }
  }else if(n%5!==1){
   g.beginPath();g.moveTo(-27,-27);g.lineTo(27,27);g.lineTo(-27,27);g.fill()
  }
  g.strokeStyle='#86583775';g.lineWidth=.9;g.strokeRect(-26.35,-26.5,52.7,53);
  g.strokeStyle='#fff9e39e';g.lineWidth=.54;g.setLineDash([1.65,1.25]);g.strokeRect(-24.8,-24.8,49.6,49.6);g.restore()
 }
 g.strokeStyle='#80583f';g.lineWidth=1.5;rect(g,-152,145,424,374,3);
 g.strokeStyle='#f6e7cc';g.lineWidth=1.2;g.setLineDash([2,1.4]);rect(g,-156,141,432,382,4);
 shade(g,12,341,220,166,.48);shade(g,10,339,180,127,.65);
 for(const [x,z] of legs)shade(g,x,z,29,26,.79)
}
function grain(g,w,h){
 g.fillStyle='#d5ac7f';g.fillRect(0,0,w,h);
 let seed=413;
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<h;i++){
  const y=rnd()*h;
  g.strokeStyle=i%3?'#84502720':'#fff4ca44';g.lineWidth=.6+rnd()*2;
  g.beginPath();g.moveTo(0,y);
  for(let x=0;x<w+10;x+=9)g.lineTo(x,y+2*Math.sin(x*.011+y*.028)+.9*Math.sin(x*.026+y*.052)+rnd()*.7);
  g.stroke()
 }
}
function skyBoard(g,w,h){
 grain(g,w,h);g.scale(w/286,h/174);g.translate(128,-255);
 rect(g,-115,267,260,150,15,'#77512f');
 rect(g,-114,268,258,148,14,'#b88956');
 rect(g,-113,269,256,146,13,'#336464');
 g.strokeStyle='#e7cd99';g.lineWidth=.7;rect(g,-109,273,248,138,10);
 g.save();g.clip();
 g.strokeStyle='#eed5a192';g.lineWidth=.8;
 for(const r of [52,76,109,129]){
  g.beginPath();g.ellipse(16,335,r,r*.68,-.3,0,tau);g.stroke()
 }
 for(let i=0;i<152;i++){
  const x=-108+(i*113%245),y=274+((i*i*241+i*7)%137);
  const r=i%11===0?3.3:.5+(i%6)*.1;
  g.fillStyle=i%3?'#ffedb9':'#c3ddd6';
  g.beginPath();
  for(let j=0;j<8;j++){
   const d=j%2?r*.39:r;
   g.lineTo(x+d*Math.sin(j*tau/8),y+d*Math.cos(j*tau/8))
  }
  g.fill()
 }
 for(const [x,z,r] of planets){
  g.beginPath();g.arc(x,z,r+1,0,tau);
  g.lineWidth=2.1;g.strokeStyle='#efdaaa';g.stroke();shade(g,x-2,z-2,r*1.4,r*1.4,.85)
 }
 shade(g,4,320,58,59,.67);shade(g,16,335,44,44,.81);g.restore()
}

// Paint remains translucent enough for birch grain to show through.
function stained(color,decorate){
 return canvasMap(384,160,(g,w,h)=>{
  g.fillStyle=color;g.fillRect(0,0,w,h);
  g.globalAlpha=.14;grain(g,w,h);g.globalAlpha=1;
  decorate?.(g,w,h);
  const f=g.createLinearGradient(0,0,0,h);
  f.addColorStop(0,'#fff8d927');f.addColorStop(.25,'#fffcf100');
  f.addColorStop(.88,'#40190014');f.addColorStop(1,'#34150440');
  g.fillStyle=f;g.fillRect(0,0,w,h)
 })
}
function planetFinish(x,paint){
 return stained(paint,(g,w,h)=>{
  if(x===-52){
   // A small freehand globe on the convex face of a wooden puzzle piece.
   for(const [u,v,a,b] of [[29,65,27,34],[104,37,42,28],[125,75,26,30],[151,109,16,32],[273,71,64,41],[294,111,13,28]]){
    g.fillStyle='#a3bb79';g.beginPath();
    for(let i=0;i<35;i++){
     const t=tau*i/35,r=1+.11*Math.sin(6*t)+.19*Math.sin(9*t+.2*u);
     g.lineTo(u+r*a*Math.cos(t),v+r*b*Math.sin(t))
    }
    g.fill()
   }
  }else if(x===99||x===-88){
   for(const y of [23,47,55,91,100,130]){
    g.fillStyle=y%2?'#fff1bd63':'#a8462258';g.fillRect(0,y,w,y%4===3?9:4)
   }
  }
 })
}

// Illustrated coastline of the little painted globe. Hand-drawn coordinates
// in degrees, with the meridian and parallel grid shared by all continents.
function globeArt(g,w,h){
 g.translate(w/2,h/2);g.scale(w/360,-h/180);
 const ocean=g.createLinearGradient(0,-90,0,90);
 for(const [k,c] of [[0,'#51839b'],[.46,'#5f9ca4'],[.85,'#5490ac'],[1,'#a9cbd1']])ocean.addColorStop(k,c);
 g.fillStyle=ocean;g.fillRect(-180,-90,360,180);
 const land=[
  [[-168,65],[-160,71],[-131,69],[-118,71],[-91,71],[-84,61],[-93,58],[-81,52],[-76,61],[-58,54],[-68,46],[-75,42],[-81,32],[-81,25],[-86,30],[-97,26],[-96,19],[-88,22],[-86,15],[-78,9],[-90,13],[-103,18],[-113,30],[-123,39],[-124,49],[-136,57],[-150,60],[-165,57]],
  [[-79,9],[-70,12],[-59,8],[-49,0],[-35,-6],[-40,-22],[-51,-31],[-65,-43],[-68,-54],[-73,-52],[-72,-21],[-81,-4]],
  [[-51,60],[-64,74],[-60,81],[-25,83],[-14,78],[-25,69]],
  [[-17,14],[-9,32],[11,37],[31,31],[40,15],[51,11],[42,0],[40,-15],[31,-28],[20,-35],[12,-21],[14,-6],[9,4],[-7,5]],
  [[-9,37],[-10,44],[-3,44],[-5,49],[9,54],[7,59],[27,71],[37,66],[50,69],[67,71],[85,74],[105,77],[116,72],[135,72],[155,69],[177,66],[166,61],[162,57],[157,50],[157,59],[144,58],[138,49],[129,43],[129,36],[124,40],[119,37],[123,30],[109,21],[109,15],[104,10],[100,15],[96,20],[92,22],[82,17],[77,8],[69,23],[57,26],[56,19],[45,13],[34,30],[26,36],[23,40],[18,45],[17,40],[10,44],[3,43],[-1,39]],
  [[113,-21],[121,-18],[130,-12],[138,-16],[143,-11],[153,-26],[147,-38],[135,-34],[129,-32],[116,-35]],
  [[95,5],[105,-2],[112,-7],[105,-6]],[[108,1],[117,7],[119,-3],[113,-4]],[[130,32],[140,38],[143,44],[141,34]],
  [[120,22],[122,25],[121,22]],[[131,-2],[141,-3],[151,-10],[136,-7]],[[49,-13],[49,-22],[44,-25],[45,-17]],
  [[-6,50],[-4,58],[1,52]],[[166,-46],[175,-38],[172,-44]], [[-180,-70],[-104,-78],[-64,-68],[6,-71],[65,-66],[158,-73],[180,-70],[180,-90],[-180,-90]]
 ];
 g.lineJoin='round';
 for(const [i,points] of land.entries()){
  g.fillStyle=i===2||i===land.length-1?'#e2ddc9':i%2?'#c6c286':'#d1c089';
  g.beginPath();for(const [x,y] of points)g.lineTo(x,y);g.closePath();
  g.strokeStyle='#336570';g.lineWidth=1.7;g.stroke();g.fill();
  g.strokeStyle='#f5e0aa';g.lineWidth=.56;g.stroke()
 }
 g.strokeStyle='#f4e4c280';g.lineWidth=.32;g.beginPath();
 for(let x=-180;x<=180;x+=15){g.moveTo(x,-90);g.lineTo(x,90)}
 for(let y=-75;y<=75;y+=15){g.moveTo(-180,y);g.lineTo(180,y)}
 g.stroke()
}

// Coordinates measured on the original scan in thousandths of a room unit.
// All the parts are fitted over the scan. Batch static pieces by finish.
export function playmat(props){
 const batches=new Map();
 function add(geometry,finish,x,y,z){
  const part=geometry.index?geometry.toNonIndexed():geometry;
  part.translate(x,y,z);
  if(!batches.has(finish))batches.set(finish,[]);
  batches.get(finish).push(part)
 }
 function box(finish,x,y,z,w,h,d,r,topOnly=false){
  const part=new RoundedBoxGeometry(w,h,d,3,r);
  if(topOnly){
   const {uv,position:p,normal:n}=part.attributes;
   for(let i=0;i<uv.count;i++){
    if(n.getY(i)>.3)uv.setXY(i,p.getX(i)/w+.5,.5-p.getZ(i)/d);
    else{
     // Sample the outer binding along the rounded sides, away from
     // the internal design. Keep a nonzero UV area for anisotropic taps.
     const side=Math.abs(n.getX(i))>.3;
     const u=side?p.getZ(i)/d:p.getX(i)/w;
     uv.setXY(i,.5+u*.98,.006+.032*(.5+p.getY(i)/h))
    }
   }
  }
  add(part,finish,x,y,z)
 }
 function turned(color,x,y,z,r,h,base=r){
  add(new T.CylinderGeometry(r,base,h,48),color,x,y,z)
 }
 const birch=canvasMap(512,224,grain),cloth=canvasMap(256,144,(g,w,h)=>{
  g.fillStyle='#c2ad95';g.fillRect(0,0,w,h);
  const f=g.createLinearGradient(0,0,0,h);f.addColorStop(0,'#43291469');f.addColorStop(.35,'#43291400');f.addColorStop(1,'#43291439');
  g.fillStyle=f;g.fillRect(0,0,w,h)
 },true);
 const cream='#f6e3bc',pine='#386c68',copper=stained('#b2442b'),gold='#db9c43',ink='#254050';
 const ivory=stained('#f4dcac',(g,w,h)=>{
  g.fillStyle='#ce7048';g.fillRect(0,h-18,w,6);
  g.fillStyle='#ce8745';g.fillRect(0,7,w,3);
  for(let x=0;x<w;x+=32){
   g.fillStyle='#a77446';g.beginPath();g.arc(x+16,17,2.7,0,tau);g.fill()
  }
 });
 box(canvasMap(1320,1170,quilt,true),60,-332,332,440,7,390,3,true);
 box(canvasMap(1144,696,skyBoard),15,-231.5,342,286,20,174,4,true);
 for(const [x,z] of legs){
  add(new RoundedBoxGeometry(94,20,20,3,2.7).rotateZ(Math.PI/2),birch,x,-283,z);
  box('#ac7a4d',x,-326,z,20.1,6,20.1,1.4)
 }
 for(const x of [-115,146])box(birch,x,-252,343,20,24,129,1.6);
 for(const z of [270,416])box(birch,15,-252,z,245,24,20,1.6);
 for(const x of [-115,146])add(new T.CylinderGeometry(3.1,3.1,1.6,24).rotateX(Math.PI/2),'#a06a45',x,-252,426);
 for(const x of [-66,15,96]){
  box(cloth,x,-305,334,79.8,49,151,5);
  box('#a69177',x,-282,334,80.2,6,152,2.7);
  box('#866042',x,-300,410.5,29,10,3,1.5);
  box('#583b28',x,-300,412,20,4,1.5,.74);
  for(const side of [-1,1])add(new T.SphereGeometry(1.13,12,10),gold,x+12*side,-300,412)
 }
 box(cloth,137,-305,334,5,47,143,2);
 // A child's wooden stacking rocket around the existing tall centre piece.
 turned(pine,16,-215,335,25,13,27);
 turned(gold,16,-206,335,25,5);
 turned(ivory,16,-179,335,25,50);
 turned(gold,16,-154,335,25.4,4);
 turned(copper,16,-148,335,23,8,25.5);
 add(new T.LatheGeometry([[23,0],[20,6],[15,13],[9,19],[4,23],[2,24],[0,24.2]].map(p=>new T.Vector2(...p)),56),copper,16,-144,335);
 for(const side of [-1,1]){
  const fin=new T.Shape();fin.moveTo(19,0);fin.lineTo(36,0);fin.quadraticCurveTo(36,21,19,33);fin.closePath();
  const shape=new T.ExtrudeGeometry(fin,{depth:7,bevelSegments:4,bevelThickness:1.2,bevelSize:1.2});
  if(side<0)shape.rotateY(Math.PI);
  add(shape,copper,16,-220,335-side*3.5)
 }
 const port=(color,r,d,z)=>add(new T.CylinderGeometry(r,r,d,48).rotateX(Math.PI/2),color,16,-178,z);
 port(pine,13,6,358);port(gold,11,2,361);port(ink,8,2,362);
 for(let i=0;i<8;i++)add(new T.SphereGeometry(.74,12,8),'#774c31',16+9.5*Math.cos(i*tau/8),-178+9.5*Math.sin(i*tau/8),362);
 add(new T.SphereGeometry(2.2,20,14),cream,13,-175,363);
 for(const [x,z,r,paint] of planets){
  turned('#c6915a',x,-220,z,r,4);
  add(new T.SphereGeometry(r,40,20,0,tau,0,Math.PI/2).scale(1,.58,1),planetFinish(x,paint),x,-218,z);
  if(x===99)add(new T.TorusGeometry(18,1.7,10,64).rotateX(Math.PI*.44),cream,x,-214,z);

 }
 // Fitted cap over the split shelf grain. Toy shadows are in the wood
 // map as the CPU fallback resolves only shadows from the source scan.
 const shelf=canvasMap(963,336,(g,w,h)=>{
  grain(g,w,h);g.scale(3,3);g.translate(35.5,-691);
  shade(g,23,737,48,45,.75);
  for(const x of [97,158,222])shade(g,x,746,59,56,.7)
 });
 box(shelf,125,-180,747,321,14,112,3,true);
 const brass='#b48443';
 add(new T.SphereGeometry(37.6,80,52).rotateY(-3.42).rotateZ(.36).rotateY(.35),canvasMap(864,432,globeArt),22,-137,737);
 add(new T.TorusGeometry(37.8,4.45,20,96,Math.PI).rotateZ(1.97).rotateY(.35),brass,22,-137,737);
 add(new T.SphereGeometry(4.6,24,16),brass,8,-102,742);
 add(new T.SphereGeometry(3.4,24,16),ink,7,-99.5,742);
 turned('#98633c',22,-171,737,22,5,27);
 turned(brass,22,-168,737,19,3,21);
 // A row of little wooden houses. Extrude a complete pentagonal gable
 // rather than leaving triangular gaps at the ends of the ridge.
 function cottage(x,z,w,d,h,roof,wall){
  const profile=new T.Shape();
  profile.moveTo(-w/2,0);profile.lineTo(-w/2,h);profile.lineTo(0,h+18);
  profile.lineTo(w/2,h);profile.lineTo(w/2,0);profile.closePath();
  const y=-172;
  add(new T.ExtrudeGeometry(profile,{depth:d,bevelSegments:3,bevelSize:1,bevelThickness:1}),wall,x,y,z-d/2);
  for(const side of [-1,1]){
   const a=Math.atan2(18,w*.5);
   add(new RoundedBoxGeometry(Math.hypot(w*.5,18)+5,5,d+7,2,1.4).rotateZ(-a*side),roof,x+side*w*.25,y+h+11,z)
  }
  const face=z+d/2+1;
  box(ink,x,y+10,face,12,21,2,1.5);
  box(roof,x,y+10,face+1,9,19,1.3,.6);
  add(new T.SphereGeometry(1.1,12,8),gold,x+2,y+9,face+2);
  for(const side of [-1,1]){
   const u=x+side*w*.32;
   box(cream,u,y+h*.58,face,12,13,2,.7);
   box(ink,u,y+h*.58,face+1,10,11,1,.45);
   box(cream,u,y+h*.58,face+1.7,1.1,11,.9,.34);
   box(cream,u,y+h*.58,face+1.7,10,1.1,.9,.34)
  }
  add(new T.CylinderGeometry(5.4,5.4,1.9,32).rotateX(Math.PI/2),cream,x,y+h+3,face);
  add(new T.CylinderGeometry(3.8,3.8,1,32).rotateX(Math.PI/2),ink,x,y+h+3,face+1)
 }
 cottage(96,745,53,57,26,pine,ivory);
 cottage(157,747,56,59,39,copper,birch);
 cottage(222,742,60,68,27,ink,ivory);
 // Cover the six baked-in, illegible label patches with wood pull
 // plates. The lower fabric fronts have a taller handle footprint.
 box(birch,125,-246.5,800,319,10,8,1.9);
 for(const x of [-29,73.7,175,279])add(new RoundedBoxGeometry(141,10.4,8,3,1.8).rotateZ(Math.PI/2),birch,x,-256,799);
 const amber=stained('#d29c54'),blue=stained('#758da0');
 for(const x of [23,124.5,226]){
  const basket=x===124.5?blue:amber;
  box(basket,x,-222,792,87,36,10,2.8);
  box(basket,x,-205,792,91,6.7,15,2.65);
  for(const lower of [true,false]){
   const y=lower?-280:-223.5,z=lower?800:797;
   box(lower?cloth:birch,x,y,z,lower?85:57,lower?52:21,7,2.6);
   box('#946340',x,y+1,z+4,40,11,3,1.4);
   box('#5b3a29',x,y+1,z+5,26,6,3,1.4);
   box('#bf8754',x,y+4,z+7,32,4,5,1.9);
   for(const side of [-1,1])add(new T.SphereGeometry(1.2,12,8),gold,x+17*side,y+1,z+5.5)
  }
 }
 for(const [finish,parts] of batches){
  const geo=mergeGeometries(parts);geo.scale(.001,.001,.001);
  const mat=new T.MeshStandardMaterial({...(finish.isTexture?{map:finish}:{color:finish}),roughness:finish===ink?.35:.76});
  const mesh=new T.Mesh(geo,mat);mesh.name='Play table and quilt';mesh.castShadow=mesh.receiveShadow=true;props.add(mesh)
 }
}
