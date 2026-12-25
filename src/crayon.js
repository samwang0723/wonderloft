import * as T from 'three';

// Coloured wax on toothy paper. A fixed seed keeps the same child's drawing
// in the room after a reload, including the skipped marks at the paper grain.
export function crayonArt(){
 const canvas=document.createElement('canvas'),w=canvas.width=1024,h=canvas.height=896;
 const c=canvas.getContext('2d'),{sin,cos,PI}=Math;
 let seed=89347;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const jitter=r=>(rnd()-.5)*2*r;
 c.lineJoin=c.lineCap='round';c.fillStyle='#fffdf3';c.fillRect(0,0,w,h);

 function trace(points,shake=0){
   c.beginPath();
   for(let i=0;i<points.length;i++){
     const [x,y]=points[i];
     if(!i)c.moveTo(x+jitter(shake),y+jitter(shake));
     else{
       const [a,b]=points[i-1],steps=Math.ceil(Math.hypot(x-a,y-b)/22);
       for(let k=1;k<=steps;k++)c.lineTo(a+(x-a)*k/steps+jitter(shake),b+(y-b)*k/steps+jitter(shake));
     }
   }
 }
 function line(color,width,points,alpha=1){
   c.strokeStyle=color;
   for(let t=0;t<3;t++){
     c.lineWidth=width*(.66+rnd()*.45);
     c.globalAlpha=alpha*(t===0?.78:.52);
     trace(points,Math.min(width*.4,3.6));c.stroke();
   }
   c.globalAlpha=1;
 }
 function fill(points,color,edge,tilt=-.4){
   c.save();trace(points);c.clip();
   const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]-tilt*p[0]);
   const a=Math.min(...xs)-8,b=Math.max(...xs)+8;
   c.fillStyle='#fffdf3';c.fillRect(0,0,w,h);
   c.fillStyle=c.strokeStyle=color;c.globalAlpha=.44;c.fillRect(0,0,w,h);
   const stop=Math.max(...ys)+12;
   for(let t=Math.min(...ys)-10;t<stop;t+=6+rnd()*5){
     c.globalAlpha=.45+.51*rnd();c.lineWidth=5+10*rnd();
     trace([[a,t+tilt*a],[b,t+tilt*b+jitter(12)]],1.7);c.stroke();
   }
   c.restore();
   line(edge,10,[...points,points[0]]);
 }
 function oval(x,y,rx,ry){
   const pts=[];
   for(let i=0;i<23;i++){
     const a=2*PI*i/23,r=1+jitter(.068);
     pts.push([x+rx*r*cos(a),y+ry*r*sin(a)]);
   }
   return pts;
 }
 // Long side-of-crayon strokes leave gaps and a ragged edge around the sky.
 for(let i=0;i<130;i++){
   const x=50+rnd()*650,y=113+rnd()*413;
   line(i%3?'#79caf5':'#52ace9',7+15*rnd(),[[x,y],[x+123,y+jitter(9)],[x+146+124*rnd(),y-28+jitter(22)]],.15+.14*rnd());
 }
 const red='#ef4534',gold='#ffb40c',grass='#4ca840',pine='#21814f',brown='#914628';
 const colors=[red,'#ff8920','#ffd300','#4fc968','#258fe2','#9f58d4'];
 colors.forEach((col,k)=>{
   for(let t=0;t<5;t++){
     const pts=[],r=353-23*k-4*t;
     for(let j=0;j<=39;j++){
       const a=-.15+(PI+.09)*j/39;
       pts.push([537+r*cos(a)+jitter(2),533-(r+23)*sin(a)+jitter(3)-41*cos(a)]);
     }
     line(col,9,pts,.77);
   }
 });
 for(let i=0;i<12;i++){
   const a=i*PI/6+.08+jitter(.045),r=117+jitter(12);
   line(i%2?gold:'#ff8e16',14,[[164+85*cos(a),163+85*sin(a)],[164+r*cos(a),163+r*sin(a)]]);
 }
 fill(oval(165,164,67,66),'#ffde08',gold);
 line(brown,11,[[140,146],[141,154]]);
 line(brown,11,[[188,142],[189,151]]);
 line(brown,8,[[142,180],[155,192],[169,194],[188,181]]);
 for(const [x,y] of [[773,117],[873,167],[518,404]]){
   line('#3269ab',8,[[x-33,y-11],[x-13,y-6],[x,y+8],[x+10,y-11],[x+30,y-19]]);
 }
 for(let i=0;i<67;i++){
   const y=563+3.3*i;
   const pts=[[68+rnd()*69,y+8],[262,y+14],[411,y+9],[618,y-45],[839,y-39],[938+jitter(31),y-66]];
   line([grass,'#82c72c','#acd735',pine][i%4],8+20*rnd(),pts,.54);
 }
 fill([[238,489],[297,459],[309,614],[333,673],[283,660],[229,676],[247,612]],'#bd753b',brown,-1);
 const crown=[];
 for(let j=0;j<70;j++){
   const a=j*2*PI/70,r=133+12*cos(7*a)+jitter(5);
   crown.push([269+1.07*r*cos(a),457+.92*r*sin(a)]);
 }
 fill(crown,'#50bb3d',pine,-.55);
 for(const [x,y] of [[185,438],[290,482],[319,403],[224,523],[368,475]]){
   line(pine,8,[[x,y],[x+4,y-25]]);
   fill(oval(x,y,14,15),red,'#dc382a');
 }
 fill([[538,485],[759,482],[772,650],[543,662]],'#ffcc52','#d47729');
 fill([[694,454],[699,353],[744,354],[743,466]],'#d87f48',brown);
 fill([[488,498],[640,367],[811,489]],'#f44236','#b73736',.42);
 fill([[656,654],[657,543],[721,542],[727,650]],'#d58443',brown);
 line(gold,12,[[673,602],[675,602]]);
 fill([[564,537],[625,534],[625,598],[566,599]],'#72ccf1','#3276bb');
 line('#3276bb',6,[[594,536],[595,599]]);
 line('#3276bb',6,[[565,568],[625,567]]);
 for(let i=0;i<34;i++){
   const x=83+rnd()*841,y=675+rnd()*111-.15*Math.max(0,x-435);
   line(i%2?grass:pine,6,[[x-11,y-23],[x,y],[x+11,y-26]],.74);
 }
 for(const [x,y,color] of [[135,643,'#ec5576'],[407,634,'#ffc112'],[483,708,'#ee5576'],[866,594,'#b64ac2'],[822,685,'#fa6540']]){
   line(pine,10,[[x+5,y+69],[x,y]]);
   line(grass,15,[[x+3,y+50],[x+28,y+33]]);
   for(let j=0;j<5;j++){
     const a=j*PI*.4;
     line(color,22,[[x,y],[x+25*cos(a),y+25*sin(a)]]);
   }
   line('#ffe84a',18,[[x,y],[x+3,y+2]]);
 }
 // Tile the tooth instead of forcing the GPU to read back the drawing.
 const grain=document.createElement('canvas');grain.width=grain.height=256;
 const g=grain.getContext('2d'),pixels=g.createImageData(256,256),ink=pixels.data;
 for(let i=0;i<ink.length;i+=4){
   const tooth=rnd(),wax=tooth>.3;
   ink[i]=ink[i+1]=ink[i+2]=wax?255:0;
   ink[i+3]=wax?240*tooth**14:rnd()*7;
 }
 g.putImageData(pixels,0,0);
 c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,w,h);
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=6;
 tex.name='Rainbow cottage • wax crayon';return tex;
}
