import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

function texture(w,h,paint){
 const canvas=document.createElement('canvas');
 canvas.width=w;canvas.height=h;
 const g=canvas.getContext('2d');
 paint(g,w,h);
 const map=new T.CanvasTexture(canvas);
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 return map;
}

// Parts in thousandths of a room unit, measured against the source surfaces.
// Batch static trim by material. The existing switch targets remain separate.
export function study(props,monitor,lampbulb){
 const batches=new Map(),V=(...v)=>new T.Vector3(...v);
 const surface=(color,roughness=.68,metalness=0,map=null)=>new T.MeshStandardMaterial({color,roughness,metalness,map});
 const nickel=surface(0xa6a8a8,.41,.26),graphite=surface(0x30393e,.44,.1);
 const ink=surface(0x181c21,.54),brass=surface(0xc39b60,.38,.34);
 const teal=surface(0x405d59,.37,.13),cream=surface(0xece5d5,.58);
 const oak=surface(0xbc9367),brown=surface(0x6c5140);
 function add(m,g,x,y,z){
   if(!batches.has(m))batches.set(m,[]);
   if(g.index)g=g.toNonIndexed();
   g.translate(x,y,z);batches.get(m).push(g);
 }
 function box(m,x,y,z,w,h,d,r=1,rx=0,rz=0){
   const g=new RoundedBoxGeometry(w,h,d,2,r);
   if(rx)g.rotateX(rx);
   if(rz)g.rotateZ(rz);
   add(m,g,x,y,z);
 }
 function disc(m,x,y,z,r,h,rx=0,rz=0,base=r){
   const g=new T.CylinderGeometry(r,base,h,48);
   if(rx)g.rotateX(rx);
   if(rz)g.rotateZ(rz);
   add(m,g,x,y,z);
 }
 function rod(m,p,q,r){
   const a=V(...p),b=V(...q),d=b.clone().sub(a);
   const g=new T.CylinderGeometry(r,r,d.length(),24);
   g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));
   add(m,g,...a.lerp(b,.5).toArray());
 }
 const half=Math.PI/2;
 let seed=8937;
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);

 // A continuous piece of birch cut into four drawer fronts with brass pulls.
 const birch=surface(0xffffff,.57,0,texture(768,1152,(g,w,h)=>{
   g.fillStyle='#be966d';g.fillRect(0,0,w,h);
   for(let i=0;i<2500;i++){
     const y=random()*h,curve=random()*19-9;
     g.strokeStyle=i%2?'rgba(106,63,26,.079)':'rgba(251,225,181,.116)';
     g.lineWidth=.4+random()*1.8;
     g.beginPath();g.moveTo(0,y);
     g.bezierCurveTo(w*.3,y+curve,w*.62,y+curve*1.1,w,y+curve*.7);g.stroke();
   }
 }));
 box(brown,375,-246,-657.4,96,162,3.2,1);
 for(let i=0;i<4;i++){
   const y=-185.7-40.2*i;
   const g=new RoundedBoxGeometry(94,38.8,5.2,3,1.3);
   const uv=g.attributes.uv;
   for(let j=0;j<uv.count;j++)uv.setY(j,(3-i+uv.getY(j))*.25);
   add(birch,g,375,y,-655.4);
   for(const side of [-1,1]){
     const x=375+side*12;
     disc(brown,x,y+1,-652.6,2.55,.8,half);
     disc(brass,x,y+1,-649.8,1.6,5.5,half);
   }
   box(brass,375,y+1,-647.1,31,3.4,3.8,1.65);
 }

 // Brushed notebook shell, hinge, inset keycaps and etched touchpad.
 const lid=-.295;
 box(nickel,211.3,-148,-707.2,97.7,7.2,77.5,1.9);
 box(graphite,211.3,-119.5,-749.4,96.8,57,11,2.8,lid);
 box(nickel,211.3,-119.6,-751.2,98.2,58,11.7,2.5,lid);
 box(ink,211.3,-118.4,-743.9,95.7,55,1.4,.65,lid);
 const reflection=surface(0xffffff,.26,.07,texture(768,432,(g,w,h)=>{
   const sky=g.createLinearGradient(0,0,w,h);
   sky.addColorStop(0,'#3e535f');sky.addColorStop(.45,'#222f37');sky.addColorStop(1,'#141c24');
   g.fillStyle=sky;g.fillRect(0,0,w,h);
   g.transform(1,.09,-.49,1,94,-30);g.fillStyle='rgba(203,233,240,.074)';
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)g.fillRect(i*98,j*140,86,128);
 }));
 add(reflection,new T.PlaneGeometry(89,48).rotateX(lid),211.3,-118.1,-743);
 monitor.position.set(.2113,-.11802,-.7427);monitor.rotation.x=lid;monitor.scale.x=89/88;
 disc(nickel,211.3,-93,-750,1.05,.85,half);
 disc(ink,211.3,-93,-749.5,.68,.4,half);
 for(const x of [176,246])disc(graphite,x,-144.6,-734.1,2.6,15,0,half);
 box(graphite,211.3,-144.3,-714.2,86,.84,37,.38);
 box(brown,211.3,-144.4,-685.4,32,.57,17,.26);
 box(nickel,211.3,-144.2,-685.4,31.1,.46,16.1,.22);
 box(graphite,211.3,-147.5,-668.4,19,1.8,.6,.27);
 for(const dz of [0,11,22])box(ink,260.25,-147.85,-731+dz,.5,2.25,7,.24);
 const rows=[
 ['esc','1','2','3','4','5','6','7','8','9','0','−','=','del'],
 ['tab','Q','W','E','R','T','Y','U','I','O','P','[',']','/'],
 ['caps','A','S','D','F','G','H','J','K','L',';',"'",'enter'],
 ['shift','Z','X','C','V','B','N','M',',','.','/','shift'],
 ['fn','ctrl','alt','cmd',' ','cmd','alt','←','↑','↓','→']
 ];
 const legends=surface(0xffffff,.65,0,texture(1344,480,g=>{
   g.fillStyle='#273037';g.fillRect(0,0,1344,480);
   g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ebe9de';
   rows.forEach((a,i)=>a.forEach((label,j)=>{
     g.font=(label.length>1?21:35)+'px sans-serif';g.fillText(label,48+j*96,48+i*96);
   }));
 }));
 rows.forEach((a,i)=>{
   let x=170;
   a.forEach((key,j)=>{
     const w=5.9*(1+(i===4&&j===4?3:i===2&&(j===0||j===12)?.5:i===3&&(j===0||j===11)?1:0));
     const z=-728.2+i*6.85;
     box(ink,x+w*.5,-143.45,z,w-.43,1.52,6.16,.62);
     const g=new T.PlaneGeometry(w-.97,5.6),uv=g.attributes.uv;
     for(let a=0;a<4;a++)uv.setXY(a,(j+uv.getX(a))/14,(4-i+uv.getY(a))/5);
     add(legends,g.rotateX(-half),x+w*.5,-142.665,z);
     x+=w;
   });
 });

 // Articulated reading light. Profile of the shade is revolved around a
 // tilted socket. The diffuser stays visible when the real bulb is off.
 disc(graphite,75,-148,-726,25.8,5);
 disc(teal,75,-143.9,-726,23.9,6,0,0,26.2);
 disc(teal,75,-139,-726,19.8,6.4,0,0,24.6);
 disc(brass,75,-135.2,-726,12,1.8);
 rod(teal,[77.2,-127,-726],[63,-63,-712],6.3);
 rod(teal,[63,-65,-712],[123,-18,-709],6.45);
 for(const [x,y,z,r] of [[75.5,-126,-726,11],[63.2,-62.7,-712,10.6],[117.8,-12,-709,10.5]]){
   disc(teal,x,y,z,r,22,half);
   disc(graphite,x,y,z+11.2,r*.76,1,half);
   disc(brass,x,y,z+12.1,r*.53,1.6,half);
   disc(brown,x,y,z+13.25,1.6,.61,half);
 }
 function shade(m,profile){
   const g=new T.LatheGeometry(profile.map(([r,t])=>new T.Vector2(r,-t)),64);
   g.rotateZ(.54);add(m,g,118,-11,-710);
 }
 shade(teal,[[26.3,48.6],[26.5,47],[25.7,42],[25,36],[23.6,31],[20.3,25],[15,19],[11.2,16],[11,3],[10,-3],[8,-8],[4,-11],[0,-11.5]]);
 shade(brass,[[24,49],[26.3,49.4],[26.8,48.6],[26.8,47.5],[26.4,46.8],[25.2,46.6]]);
 shade(cream,[[0,49],[24.7,49],[25.7,48]]);
 lampbulb.position.set(.1434,-.0534,-.71);lampbulb.rotation.z=.54;
 lampbulb.scale.set(1.85,.38,1.85);

 // Fit a drilled backboard around the original tools. The fibre and bevels of
 // each perforation are painted together to stay stable at steep angles.
 const coral=surface(0xcb5346),blue=surface(0x385b78),gold=surface(0xd9a644);
 const panel=surface(0xffffff,.69,0,texture(1310,900,(g,w,h)=>{
   g.fillStyle='#c39e74';g.fillRect(0,0,w,h);
   for(let i=0;i<2100;i++){
     const x=random()*w,y=random()*h;
     g.lineWidth=random()*2+.5;g.strokeStyle=i%2?'rgba(76,40,17,.10)':'rgba(255,240,211,.15)';
     g.beginPath();g.moveTo(x,y);g.lineTo(x+random()*155,y+random()*5);g.stroke();
   }
   // Soft occlusion around the spacers, clock case and shelf.
   g.shadowColor='rgba(56,31,14,.42)';g.shadowBlur=34;g.shadowOffsetX=-8;g.shadowOffsetY=13;
   g.fillStyle='rgba(68,44,19,.29)';
   g.beginPath();g.arc(227,249,140,0,Math.PI*2);g.fill();
   g.fillRect(958,715,345,76);g.fillRect(463,479,296,333);
   g.fillRect(897,306,124,143);g.fillRect(1096,306,124,143);
   g.shadowColor='transparent';
   for(let i=-8;i<=8;i++)for(let j=-5;j<=5;j++){
     const x=w/2+i*74,y=h/2+j*74;
     for(const [r,dy,color] of [[10.5,2,'#e5c6a0'],[9.2,-.5,'#735038'],[7.1,-1,'#4e392b']]){
       g.beginPath();g.arc(x,y+dy,r,0,Math.PI*2);g.fillStyle=color;g.fill();
     }
   }
 }));
 box(oak,208,2,-765,258,181,32,3);
 box(panel,208,2,-750.5,256,179,5.7,2.7);
 for(const x of [91,325])for(const y of [-72,76])disc(brass,x,y,-747.2,2.7,1.3,half);

 // Enamel clock, sprung scissors and a pinned arithmetic card.
 disc(teal,125,42,-744,27,11,half);
 disc(brass,125,42,-738,24.6,2,half);
 disc(cream,125,42,-736.9,23,1.4,half);
 for(let i=0;i<12;i++){
   const a=-i*Math.PI/6;
   box(graphite,125-Math.sin(a)*19.4,42+Math.cos(a)*19.4,-736,1.3,i%3?2.8:4,.7,.3,0,a);
 }
 rod(graphite,[125,42,-735],[113,48,-735],1.25);
 rod(graphite,[125,42,-734],[139,52,-734],.96);
 rod(coral,[125,42,-733],[127,25,-733],.39);
 disc(brass,125,42,-732.8,2,1.6,half);
 for(const x of [181,224]){
   disc(brass,x,75,-743,2.1,11,half);
   rod(brass,[x-8,66,-738],[x,75,-739],1.6);
   for(const s of [-1,1]){
     const part=new T.TorusGeometry(7.8,2.35,12,40);
     part.scale(.88,1.15,1);
     add(x===181?coral:teal,part,x+s*8.6,59,-737.6);
     box(nickel,x+s*.8,34,-738+s*.8,4.8,38,1.6,.7,0,-s*.25);
   }
   disc(brass,x,31,-735.8,2.5,3,half);
 }
 const note=surface(0xffffff,.83,0,texture(420,460,(g,w,h)=>{
   g.fillStyle='#fff7df';g.fillRect(0,0,w,h);
   g.fillStyle='#b7d3d2';
   for(let i=35;i<h;i+=38)g.fillRect(0,i,w,1.6);
   for(let j=0;j<w;j+=38)g.fillRect(j,0,1.5,h);
   g.fillStyle='#486672';g.font='bold 69px sans-serif';g.fillText('3 × 4 = 12',48,390);
   for(let j=0;j<3;j++)for(let i=0;i<4;i++){
     g.fillStyle=['#548489','#dc7657','#e2a741'][j];g.beginPath();
     g.arc(84+i*83,95+j*84,27,0,Math.PI*2);g.fill();
   }
 }));
 box(cream,200,-36,-743.8,64,72,2,.9,0,-.075);
 add(note,new T.PlaneGeometry(62,69).rotateZ(-.075),200,-36,-742.7);
 disc(coral,202,-5,-741,3.1,3,half);

 // Stationery cups with sharpened coloured pencils.
 function cup(x,y,z,r,h,body){
   disc(body,x,y,z,r,h,0,0,r*.9);
   disc(brown,x,y+h*.5,z,r-.95,1);
   disc(ink,x,y+h*.5+.52,z,r-2.15,.4);
   for(let j=0;j<6;j++){
     const a=j*2.40,ax=Math.sin(a),az=Math.cos(a);
     const start=V(x+ax*r*.34,y,z+az*r*.34);
     const end=V(x+ax*r*1.13,y+h*.5+13+random()*14,z+az*r*.98);
     const dir=end.clone().sub(start).normalize(),tip=end.clone().addScaledVector(dir,3.8);
     const tint=[coral,gold,teal,cream,blue,graphite][j];
     rod(tint,start.toArray(),end.toArray(),2.04);
     rod(oak,end.toArray(),tip.toArray(),1.38);
     rod(tint,tip.toArray(),tip.addScaledVector(dir,1.9).toArray(),.7);
   }
 }
 for(const x of [268,308]){
   box(brass,x,25,-744,4,38,7,1);
   cup(x,19,-732,16,29,cream);
 }
 box(cream,283,-62,-732,73,5,33,2);
 box(cream,283,-55,-717,73,13,3.8,1.8);
 for(const x of [253,313])box(brass,x,-54,-745,4,29,6,1);
 for(let j=0;j<6;j++){
   const h=23+random()*14,x=256+10.5*j;
   box([teal,blue,coral,cream,oak,gold][j],x,-60+h*.5,-730,9.7,h,22,1.4);
   box(cream,x,h-66,-718.8,6.8,2,.65,.23);
 }

 // Laptop companion pieces. Small stacks and the paper pad hide no switches.
 const top=surface(0xffffff,.65,0,texture(1290,369,(g,w,h)=>{
   g.fillStyle='#b58e65';g.fillRect(0,0,w,h);
   for(let i=0;i<1300;i++){
     const y=random()*h,drift=random()*13;
     g.strokeStyle=i%2?'rgba(244,208,165,.082)':'rgba(92,57,33,.068)';
     g.lineWidth=.5+random()*1.5;g.beginPath();g.moveTo(0,y);
     g.bezierCurveTo(random()*610,y-drift,878,y+drift,w,y-drift*.5);g.stroke();
   }
   g.fillStyle='rgba(39,25,13,.68)';g.shadowColor='#38251bb5';g.shadowBlur=22;
   g.shadowOffsetX=-4;g.shadowOffsetY=-4;
   g.beginPath();g.arc(219,158,76,0,Math.PI*2);g.fill();
   for(const [x,z,W,D] of [[163,-746,96,76],[71,-701,66,43],[286,-731,72,71],[336,-776,54,40],[284,-779,48,45],[61,-779,51,44]]){
      g.fillRect((x-2)*3,(z+778)*3,W*3,D*3);
   }
 }));
 add(top,new T.PlaneGeometry(430,123).rotateX(-half),217,-150.6,-716.5);
 box(teal,322,-148.4,-695,73,5.8,73,2.8);
 box(graphite,322,-144.3,-700,35,5.3,52,2.53);
 const dome=new RoundedBoxGeometry(35.2,10,53,5,5);
 const vertex=dome.attributes.position;
 for(let i=0;i<vertex.count;i++){
   const z=vertex.getZ(i),x=vertex.getX(i),y=vertex.getY(i);
   vertex.setXYZ(i,x*(1-.24*(z/26)**2),y+(1-(x/18)**2)*(2.2-1.45*((z-8)/34)**2),z);
 }
 dome.computeVertexNormals();add(cream,dome,322,-139.8,-700);
 box(nickel,322,-133.38,-710,1.1,.65,15,.25,.046);
 box(graphite,322,-132.6,-710,3.7,2.5,8.3,1.24);
 box(blue,104,-149.3,-681.7,68,4.3,48,2);
 box(cream,104,-146,-681.7,66,4,47.6,1.6);
 box(blue,104,-143.8,-681.7,68,.95,48,.45);
 box(gold,125,-143.1,-681.7,2.6,.6,48,.26);
 box(cream,99,-143.02,-679.5,28,.68,14,.32);
 for(let i=0;i<3;i++)box(nickel,99,-142.65,-683+i*3.6,21,.2,.51,.08);
 for(let j=0;j<3;j++){
   box([blue,coral,teal][j],362-j,-147.5+7*j,-756,59,7,42,1.5);
   box(cream,362-j,-147.5+7*j,-735,54,4.6,.55,.27);
 }
 // Tall document boxes either side of the laptop fit the old fused cups.
 for(const [x,width,h,col] of [[307,48,56,teal],[86,52,51,blue]]){
   box(col,x,-151+h*.5,-757.5,width,h,46,3);
   box(graphite,x,-151+h,-757.5,width-3,1,42,.49);
   box(brass,x,-136,-734.4,24,12,1.3,.55);
   box(cream,x,-136,-733.6,21,9,.7,.3);
   for(let i=0;i<5;i++){
      const m=[cream,oak,coral,cream,gold][i];
      box(m,x+(i-2)*(width-9)*.2,-152+h,-752-i*2,4+random()*3,12+random()*8,27,1.5);
   }
 }

 // The high shelf keeps the same three picture-book silhouettes. Real page
 // blocks and projecting spines frame one mipmapped atlas of jacket art.
 const covers=surface(0xffffff,.74,0,texture(1200,490,g=>{
   function circle(x,y,r,color){
     g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
   }
   function line(x,y,u,v,w,color){
     g.lineWidth=w;g.strokeStyle=color;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke();
   }
   g.lineCap='round';g.textAlign='center';
   for(let i=0;i<3;i++){
     g.save();g.translate(i*400,0);
     g.fillStyle=['#2c5067','#ebc267','#5a97ad'][i];g.fillRect(0,0,400,490);
     g.fillStyle=i===1?'#564732':'#fff1cb';g.font='bold 64px sans-serif';
     g.fillText(['SPACE','GROW','OCEAN'][i],209,91);
     if(i===0){
       for(let k=0;k<46;k++)circle(28+random()*348,116+random()*329,1+random()*3,'#feeaca');
       circle(130,227,87,'#f5d79c');
       for(const [x,y,r] of [[95,185,15],[102,269,25],[165,222,20]])circle(x,y,r,'#dab67f');
       g.save();g.translate(250,219);g.rotate(.55);
       circle(0,68,38,'#db6451');g.fillStyle='#fff1d4';g.beginPath();
       g.moveTo(-30,67);g.quadraticCurveTo(-51,-16,0,-84);g.quadraticCurveTo(51,-16,30,67);g.fill();
       circle(0,0,22,'#dd644b');circle(0,0,15,'#518f9e');g.restore();
     }else if(i===1){
       line(208,400,208,247,17,'#805032');line(208,308,274,231,10,'#805032');
       for(const [x,y,r] of [[145,240,75],[280,218,77],[195,181,79],[225,248,63]])circle(x,y,r,'#407361');
       for(const [x,y] of [[161,204],[236,186],[278,240],[137,266],[309,190],[204,255]])circle(x,y,16,'#e15b41');
       g.fillStyle='#9eb376';g.fillRect(32,373,348,91);
     }else{
       for(let k=0;k<18;k++)circle(25+random()*350,135+random()*310,2+random()*5,'#a6d7d6');
       g.fillStyle='#244866';g.beginPath();g.ellipse(164,249,120,73,.1,0,Math.PI*2);g.fill();
       g.beginPath();g.moveTo(197,211);g.quadraticCurveTo(251,231,315,168);
       g.quadraticCurveTo(314,308,194,315);g.fill();
       line(314,178,290,145,22,'#244866');line(314,178,344,148,22,'#244866');
       circle(94,236,8,'#fff8de');line(141,150,119,122,11,'#e4fff8');line(156,150,168,122,11,'#e4fff8');
     }
     g.fillStyle='rgba(29,25,29,.2)';g.fillRect(0,0,17,490);
     g.fillStyle='rgba(253,245,226,.33)';g.fillRect(20,0,4,490);g.restore();
   }
 }));
 box(oak,214,149,-757,265,14.3,46,2.3);
 for(const x of [89,340])box(oak,x,176,-757,12,66,46,2.6);
 box(oak,214,182,-741,249,14,9,1.9);
 for(const x of [92,337])disc(brass,x,182,-733.45,1.85,1.6,half);
 const jackets=[[132,75,90,blue],[210,77.6,83,gold],[291,83,87,teal]];
 jackets.forEach(([x,width,h,body],i)=>{
   const angle=-.17,y=156+h*.5,z=-745-h*.084;
   box(body,x,y-1.4,z-7.7,width,h,15,1.45,angle);
   box(cream,x,y-1.2,z-7.6,width-2,h+.4,12,.88,angle);
   const g=new T.PlaneGeometry(width-.4,h-.4),uv=g.attributes.uv;
   for(let j=0;j<4;j++)uv.setX(j,(i+uv.getX(j))/3);
   add(covers,g.rotateX(angle),x,y,z+.08);
 });

 for(const [material,parts] of batches){
   const mesh=new T.Mesh(mergeGeometries(parts).scale(.001,.001,.001),material);
   mesh.name='Study desk fittings';mesh.receiveShadow=true;mesh.castShadow=true;props.add(mesh);
 }
}
