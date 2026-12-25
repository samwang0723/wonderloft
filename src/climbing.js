import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// The baked image has a second rope across the holds, lettering projected
// on the growth ruler and clipped paper labels on the adjacent bulletin board.
export function climbing(props){
 const root=new T.Group();root.name='Climbing corner';root.scale.setScalar(.001);props.add(root);
 let seed=135;const rnd=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296);
 function print(w,h,base,draw,grain=false){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,w,h);
  if(grain)for(let i=0;i<2*w;i++){
   const x=rnd()*w;
   g.lineWidth=.35+rnd()*2.4;g.strokeStyle=i%3?'rgba(95,45,19,.031)':'rgba(255,253,206,.10)';
   g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+17+rnd()*9,h*.35,x-26-rnd()*12,h*.65,x+7,h);g.stroke();
  }
  draw(g,w,h);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
  return map;
 }
 function place(geometry,color,x,y,z,name,map=null){
  const m=new T.Mesh(geometry,new T.MeshStandardMaterial({color,map,roughness:.74}));
  m.position.set(x,y,z);m.name=name;m.receiveShadow=m.castShadow=true;root.add(m);return m;
 }
 const panel=(name,x,y,z,w,h,d,map)=>{
  const board=new RoundedBoxGeometry(w,h,d,3,Math.min(2,.42*d));
  const {uv,position}=board.attributes;
  for(let i=0;i<position.count;i++)uv.setXY(i,.5+.999*position.getX(i)/w,.5+.999*position.getY(i)/h);
  place(board,0xffffff,x,y,z,name,map);
 };
 const grips=[],inserts=[],colors=[0xb65c4d,0x538980,0xe3b458,0x577e94,0xb37047];
 const route=[[2,2],[1,3,4],[3,0],[2,0,3],[2,1],[0,2,1],[0,0],[3,1,2],[1,1],[4,0,0],[1,3],[4,2,3],[0,1],[2,3,2],[0,4]];
 const holds=[];
 for(let row=0;row<route.length;row++){
  const line=route[row],y=-275+row*44.6;
  line.forEach((color,i)=>{
   const x=-324+(i-(line.length-1)*.5)*99+(rnd()-.5)*8;
   holds.push([x,y,color]);
   const g=new T.SphereGeometry(1,28,20),p=g.attributes.position;
   const tilt=(rnd()-.5)*.72,sx=16+rnd()*3,sy=10+rnd()*3;
   for(let k=0;k<p.count;k++){
    const a=p.getX(k),b=p.getY(k),c=p.getZ(k);
    const lip=1+.16*b+.046*Math.sin(a*5+b*4);
    const dimple=c>0?Math.exp(-(a*a+b*b)*14):0;
    p.setXYZ(k,sx*a*lip,sy*(b*(1+.08*a)+.05*Math.cos(6*a)),10.9*c-3.5*dimple);
   }
   g.rotateZ(tilt);g.computeVertexNormals();g.translate(x,y,-750);
   (grips[color]??=[]).push(g);
   inserts.push(new T.CylinderGeometry(1.7,2,1.35,6).rotateX(Math.PI/2).translate(x,y,-742.1));
  })
 }
 const board=print(1024,2048,'#c9a47b',(g,w,h)=>{
  g.scale(w/291,h/664);g.translate(469,359);g.scale(1,-1);
  for(const [x,y] of holds){
   const grad=g.createRadialGradient(x,y-4,6,x,y-4,23);
   grad.addColorStop(0,'#442513a8');grad.addColorStop(1,'#44251300');
   g.fillStyle=grad;g.fillRect(x-24,y-28,48,48);
  }
  for(let j=0;j<14;j++)for(let i=0;i<6;i++){
   const x=-448+i*49.7,y=-275+44.6*j;
   g.fillStyle='#f5d6a5';g.beginPath();g.arc(x,y,1.6,0,7);g.fill();
   g.fillStyle='#755039';g.beginPath();g.arc(x,y+.45,1.22,0,7);g.fill();
  }
  g.fillStyle='#7a5439';g.fillRect(-349,-305,.9,664);g.fillStyle='#edcaa2';g.fillRect(-348,-305,.85,664);
 },true);
 panel('Birch climbing panel',-323.5,27,-759.8,291,664,12,board);
 grips.forEach((list,i)=>place(mergeGeometries(list),colors[i],0,0,0,'Climbing holds'));
 place(mergeGeometries(inserts),0x65574e,0,0,0,'Recessed bolts');
 const ruler=print(192,2048,'#d9b891',(g,w,h)=>{
  g.fillStyle='#604932';g.font='bold 35px sans-serif';
  // Same scale as the 1.2 m GLB. Marks every centimetre.
  for(let cm=0;cm<=190;cm++){
   const y=h-(cm*2.67-4)*h/528;
   g.fillRect(4,y,cm%10===0?74:cm%5===0?52:27,cm%5===0?4:2);
   if(cm%10===0)g.fillText(String(cm),90,y+11);
  }
  g.font='bold 34px sans-serif';g.fillText('cm',86,48);
 },true);
 panel('Growth ruler',-34,-67.5,-762,46,528,8,ruler);
 const cork=print(384,746,'#ac7952',(g,w,h)=>{
  for(let i=0;i<28000;i++){
   g.fillStyle=i%2?'#e8c89f60':'#63391646';g.fillRect(rnd()*w,rnd()*h,2+rnd()*4,2+rnd()*3);
  }
  g.lineWidth=28;g.strokeStyle='#80512f';g.strokeRect(0,0,w,h);
  g.lineWidth=17;g.strokeStyle='#d9af80';g.strokeRect(0,0,w,h);
  for(let j=0;j<3;j++){
   g.save();g.translate([143,235,193][j],[178,376,567][j]);g.rotate([-.085,.092,-.051][j]);
   g.fillStyle='#5f361783';g.fillRect(-94,-120,206,262);g.fillStyle='#fff8df';g.fillRect(-100,-128,206,262);
   g.fillStyle=['#accdd0','#e9c88c','#b9c7ab'][j];g.fillRect(-83,-110,170,201);
   g.fillStyle=['#fff6c5','#ffedb3','#d4774c'][j];
   g.beginPath();g.arc(34,-38,29,0,7);g.fill();
   for(let k=0;k<2;k++){
    g.fillStyle=k?'#447573':'#719c95';g.beginPath();g.moveTo(-83,91);g.lineTo(-83,38-33*k);
    g.lineTo((k-.5)*63,k?-12:-48);g.lineTo(87,32+24*k);g.lineTo(87,91);g.fill();
   }
   g.fillStyle='#a44a39';g.beginPath();g.arc(2,-111,13,0,7);g.fill();g.restore();
  }
 });
 panel('Pinned sketches',-115,6,-765.8,100,197,6,cork);
 const notes=print(384,316,'#faf3dc',g=>{
  g.fillStyle='#437675';g.font='bold 82px sans-serif';g.fillText('A B C',68,107);
  g.fillStyle='#bb643a';g.fillText('1 2 3',86,222);
  g.fillStyle='#e2b560';g.fillRect(38,252,308,8);
 });
 panel('Letter card',-115,-129,-771,62,51,4,notes);
}
