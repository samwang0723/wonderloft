import * as T from 'three';
// This canvas sits between the far sky and the precipitation. Project a view
// onto the outside of the real window, using the same camera as the room.
export function outdoor(canvas){
 const c=canvas.getContext('2d'),view=document.createElement('canvas'),g=view.getContext('2d');
 const W=view.width=1152,H=view.height=736;
 let key='',projection='';
 function disc(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function generate(s){
  const night=s.time==='Night',sunset=s.time==='Sunset',rain=s.weather==='Rain',snow=s.weather==='Snow';
  const tones=night?['#152759','#4563a3','#f9c183','#394482','#212f60','#16244d']:sunset?['#9093e2','#ffbd91','#fbe4a8','#b690bd','#946893','#6e5778']:['#69bcff','#b6e8ff','#fffbce','#88c9d0','#5dad9f','#388779'];
  const grad=g.createLinearGradient(0,0,0,H);
  for(let i=0;i<3;i++)grad.addColorStop(i*.5,tones[i]);g.fillStyle=grad;g.fillRect(0,0,W,H);
  let seed=55;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  if(night)for(let j=0;j<96;j++)disc(W*rnd(),H*rnd(),1+rnd()*5,'#ffefc2');
  if(!rain&&!snow){
   const sunX=sunset?538:655,sunY=sunset?349:200;
   let halo=g.createRadialGradient(sunX,sunY,33,sunX,sunY,252);
   halo.addColorStop(0,night?'#fff8dd66':'#fffcce');halo.addColorStop(1,'#ffffff00');g.fillStyle=halo;g.fillRect(0,0,W,H);
   disc(sunX,sunY,night?48:55,night?'#fffbda':'#fffdee');
  }
  for(let j=0;j<12;j++){
   const x=rnd()*W,y=rnd()*H*.51+35,r=rnd()*40+15;
   for(let k=-2;k<3;k++)disc(x+k*r*.85,y,r*(1.1-.21*Math.abs(k)),night?'#8da2d42a':'#ffffffa0');
  }
  for(let i=0;i<3;i++){
   g.fillStyle=tones[3+i];g.beginPath();g.moveTo(0,H);
   for(let x=0;x<=W;x+=4){const y=H*(.58+i*.126)+Math.sin(x*.009+3*i)*58+Math.cos(x*.017)*13;g.lineTo(x,y)}
   g.lineTo(W,H);g.fill();
   for(let j=0;j<78;j++){
    const x=W*rnd(),y=H*(.58+i*.126)+Math.sin(x*.009+3*i)*58+Math.cos(x*.017)*13,r=18+rnd()*37;
    disc(x,y,r,tones[3+i]);disc(x,y-8,r*.8,snow?'#e4f4ffb5':night?'#788cd112':'#fffcb728')
   }
   if(i===1)for(let k=0;k<4;k++){
    let x=130+k*286,y=527+Math.cos(k*2)*50;
    g.fillStyle=night?'#5a567c':'#ffefc9';g.fillRect(x,y,96,76);
    g.fillStyle=night?'#342f54':'#d97653';g.beginPath();g.moveTo(x-16,y);g.lineTo(x+47,y-58);g.lineTo(x+110,y);g.fill();
    g.fillStyle=night?'#ffe097':'#6e8aa5';g.fillRect(x+15,y+20,19,27);g.fillRect(x+61,y+20,19,27);
   }
  }
  if(s.weather!=='Clear'){g.fillStyle=rain?'#61799385':snow?'#dbeeff66':'#bfc4df69';g.fillRect(0,0,W,H)}
  projection='';
 }
 function draw(camera,state){
  const p=state.time+state.weather,scale=Math.min(2,devicePixelRatio),w=innerWidth,h=innerHeight;
  if(p!==key){generate(state);key=p}
  const signature=[w,h,...camera.matrixWorld.elements,...camera.projectionMatrix.elements].join('|');
  if(projection===signature)return;projection=signature;
  if(canvas.width!==Math.round(scale*w)||canvas.height!==Math.round(scale*h)){canvas.width=Math.round(scale*w);canvas.height=Math.round(scale*h)}
  const pt=(y,z)=>{let v=new T.Vector3(-.935,y,z).project(camera);return new T.Vector2((v.x+1)*w*.5,(1-v.y)*h*.5)};
  const a=pt(.259,.692),b=pt(.259,.066),d=pt(-.154,.692);
  c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height);c.scale(scale,scale);
  c.transform((b.x-a.x)/W,(b.y-a.y)/W,(d.x-a.x)/H,(d.y-a.y)/H,a.x,a.y);
  c.drawImage(view,0,0)
 }
 return draw
}
