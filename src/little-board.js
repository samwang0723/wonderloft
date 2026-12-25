import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// The small easel lives on the level strip between the stairs and window.
// Drawing the lettering by hand keeps this readable even without installed fonts.
function painted(width,height,fn){
 const canvas=document.createElement('canvas');
 canvas.width=width;canvas.height=height;
 const g=canvas.getContext('2d');
 let seed=4389;
 fn(g,()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296));
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=6;
 return map;
}

function slateArt(g,r){
 const ground=g.createRadialGradient(545,276,10,490,324,600);
 ground.addColorStop(0,'#265e50');ground.addColorStop(.78,'#184c43');ground.addColorStop(1,'#0b3733');
 g.fillStyle=ground;g.fillRect(0,0,1024,704);
 g.lineCap='round';g.lineJoin='round';
 for(let i=0;i<96;i++){
   const x=512*r(),y=704*r();
   g.strokeStyle='rgba(203,232,207,.018)';g.lineWidth=4+47*r();
   g.beginPath();g.moveTo(x-60,y);
   g.quadraticCurveTo(x+288,y-104*r(),x+576,y+98*r()-32);g.stroke();
 }
 function chalk(color,w,line){
   g.strokeStyle=color;
   for(let i=0;i<4;i++){
     g.save();g.translate(6*r()-3,5*r()-2.5);
     g.lineWidth=w*(.82+.18*r());g.globalAlpha=i?.45:.82;
     g.beginPath();line();g.stroke();g.restore();
   }
 }
 function mark(points){
   g.moveTo(...points[0]);
   for(let i=1;i<points.length;i++)g.lineTo(...points[i]);
 }
 function star(x,y,a,color){
   chalk(color,12,()=>{
     const pts=[];
     for(let i=0;i<=10;i++){
       const p=i*Math.PI/5-1.78,d=a*(i%2?.48:1);
       pts.push([x+Math.cos(p)*d,y+Math.sin(p)*d]);
     }
     mark(pts);
   });
 }
 const gold='#ffd865',cream='#fff8dc',mint='#a0efe0',pink='#ff997f';
 star(131,112,59,gold);star(902,582,50,pink);
 chalk(mint,12,()=>{
   mark([[827,132],[861,83]]);mark([[870,169],[929,140]]);
   mark([[78,533],[78,595]]);mark([[46,565],[107,565]]);
 });
 chalk(pink,14,()=>{mark([[198,111],[250,81]]);mark([[211,154],[274,154]])});
 chalk(cream,42,()=>{mark([[84,309],[158,242],[148,456]]);mark([[91,461],[210,456]])});
 chalk(gold,38,()=>{mark([[263,349],[390,339]]);mark([[325,284],[331,406]])});
 chalk(cream,42,()=>{
   g.moveTo(447,284);g.bezierCurveTo(479,192,638,206,580,312);
   g.quadraticCurveTo(561,350,448,454);g.lineTo(609,440);
 });
 chalk(gold,35,()=>{mark([[669,307],[781,301]]);mark([[669,381],[778,376]])});
 chalk(cream,41,()=>{
   g.moveTo(832,264);g.bezierCurveTo(879,183,1018,230,930,314);
   g.quadraticCurveTo(887,345,890,377);mark([[887,450],[886,456]]);
 });
 chalk(mint,15,()=>{
   g.moveTo(247,555);g.quadraticCurveTo(465,527,765,535);
   g.moveTo(396,584);g.quadraticCurveTo(526,565,693,572);
 });
 for(let i=0;i<28000;i++){
   const d=.3+3.5*r();
   g.fillStyle=i%2?'rgba(9,46,40,.23)':'rgba(227,251,222,.078)';
   g.fillRect(1024*r(),704*r(),d,d*.62);
 }
}

function beech(g,r){
 g.fillStyle='#efbe84';g.fillRect(0,0,512,128);
 for(let i=0;i<165;i++){
   const y=r()*135,drift=r()*5;
   g.strokeStyle=i%2?'rgba(118,68,34,.078)':'rgba(255,235,196,.147)';
   g.lineWidth=.44+1.9*r();
   g.beginPath();g.moveTo(-2,y);g.bezierCurveTo(204,y-2-drift,333,y+drift-4,515,y+1);g.stroke();
 }
}

export function littleBoard(scene){
 const group=new T.Group();group.name='Little teacher’s chalkboard';
 group.position.set(-.647,-.33553,.224);group.rotation.y=.85;
 scene.add(group);
 const wood=painted(512,128,beech);
 const material=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.86,...options});
 const frame=material(0xffedce,{map:wood}),legs=material(0xf1cfb9,{map:wood});
 const trim=material(0x965730),brass=material(0xedac49,{metalness:.32,roughness:.47});
 const felt=material(0x2e4140),chalkWhite=material(0xfff5d9),chalkYellow=material(0xfac347);
 const add=(parent,geo,mat,x,y,z,name)=>{
   const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.name=name;
   m.receiveShadow=true;m.castShadow=true;parent.add(m);return m;
 };
 const box=(parent,x,y,z,w,h,d,r,mat,name)=>add(parent,new RoundedBoxGeometry(w,h,d,3,r),mat,x,y,z,name);
 const rod=(parent,x,y,z,r,l,mat,name)=>add(parent,new T.CylinderGeometry(r,r,l,24),mat,x,y,z,name);
 // Downward A-frame with spreading feet, rear stay and brass pivot pins.
 for(const side of [-1,1]){
   const x=side*.097;
   for(const rear of [false,true]){
     const z=rear?-.035:.035,end=rear?-.017:-.004;
     const post=box(group,x,.137,(z+end)*.5,Math.hypot(.267,end-z),.013,.012,.0025,legs,'Beech leg');
     post.rotation.order='XZY';post.rotation.z=Math.PI/2;post.rotation.x=Math.atan2(end-z,.267);
     box(group,x,.003,z,.0146,.006,.014,.0023,felt,'Felt foot');
   }
   box(group,x,.052,0,.008,.005,.064,.0015,trim,'Folding brace');
   const pin=rod(group,x+side*.007,.248,-.009,.0052,.004,brass,'Hinge cap');
   pin.rotation.z=Math.PI/2;
 }
 box(group,0,.065,-.031,.194,.009,.007,.0018,legs,'Crossbar');
 const panel=new T.Group();panel.position.set(0,.183,.017);panel.rotation.x=-.145;group.add(panel);
 box(panel,0,0,-.002,.216,.154,.009,.003,trim,'Board back');
 const slate=material(0xffffff,{map:painted(1024,704,slateArt),roughness:.96});
 add(panel,new T.PlaneGeometry(.204,.140),slate,0,0,.0028,'Chalk illustration');
 for(const s of [-1,1]){
   box(panel,0,s*.076,.001,.228,.013,.017,.0035,frame,'Rounded frame');
   box(panel,s*.107,0,.001,.140,.013,.016,.0025,frame,'Side rail').rotation.z=Math.PI/2;
   for(const side of [-1,1]){
     const pin=rod(panel,s*.106,side*.076,.0096,.0023,.0015,brass,'Round brass fastener');
     pin.rotation.x=Math.PI/2;
   }
 }
 box(panel,0,-.079,.018,.219,.006,.024,.002,frame,'Chalk ledge');
 box(panel,0,-.075,.028,.218,.003,.003,.001,legs,'Ledge lip');
 for(let i=0;i<2;i++){
   const piece=rod(panel,i?-.034:-.074,-.073,.019,.0031,i?.025:.035,i?chalkYellow:chalkWhite,'Chalk stick');
   piece.rotation.z=Math.PI/2;piece.rotation.y=i?.21:-.055;
 }
 box(panel,.067,-.073,.018,.041,.006,.016,.0015,felt,'Eraser pad');
 box(panel,.067,-.067,.018,.042,.007,.017,.002,legs,'Eraser handle');
 return {group,spot:[-.654,-.045,.218],radius:.108};
}
