import * as T from 'three';

const W=1152,H=736;
const random=seed=>()=>((seed=seed*16807%2147483647)/2147483647);
const clamp=x=>Math.max(0,Math.min(1,x));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);

// A fixed landscape across all lighting conditions. Interpolate a small
// lattice at several scales to get the broken edges of clouds and ridges.
const seed=random(339),field=Float32Array.from({length:65536},()=>seed()-.5);
function noise(x,y){
 const u=Math.floor(x),v=Math.floor(y),a=smooth(x-u),b=smooth(y-v);
 const i=(u+256*v)&65535;
 return mix(mix(field[i],field[(i+1)&65535],a),mix(field[(i+256)&65535],field[(i+257)&65535],a),b)
}
function detail(x,y){
 let value=0,amp=1;
 for(let k=0;k<6;k++){
  value+=amp*noise(x,y);
  x=x*2.09+31;y=y*2.09+73;amp*=.53
 }
 return value
}

// Clouds are translucent where the light comes through the thin edges.
// Cache their optical depth separately so changing time never moves them.
function cloudLayer(){
 const layer=document.createElement('canvas'),w=layer.width=W/2,h=layer.height=216;
 const ctx=layer.getContext('2d'),img=ctx.createImageData(w,h);
 const depth=new Float32Array(w*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const u=x/w,v=y/h;
  depth[x+y*w]=detail(8*u+5,4*v+1+v*v*3)+.26*v-.14
 }
 return (g,shadow,lit,cover)=>{
  for(let i=0;i<depth.length;i++){
   const d=depth[i]+cover,above=depth[Math.max(i-7*w,0)]+cover;
   const t=clamp(.78-d*.75+(d-above)*.91);
   for(let k=0;k<3;k++)img.data[4*i+k]=mix(shadow[k],lit[k],t);
   img.data[4*i+3]=255*smooth(clamp(d*2.9+.26))
  }
  ctx.putImageData(img,0,0);g.drawImage(layer,0,0,W,h*2)
 }
}

// Long-distance aerial perspective, from high sky to the trees below
// the sill. The lighter colour in each pair faces the valley.
const day={
 sky:['#61a9e1','#b4ddf4','#fff5d8'],cloud:[[188,210,231],[255,255,252]],
 land:[['#87acc3','#e2edf0'],['#739caf','#c4dbe0'],['#598693','#bbd1c8'],['#386c72','#8aaea0'],['#27524f','#66866a']],
 needles:['#173a3b','#497457','#acc66d']
};
const dusk={
 sky:['#838ec3','#ffb598','#ffe396'],cloud:[[151,135,164],[255,214,172]],
 land:[['#c58c93','#ffce99'],['#ab8193','#f5b495'],['#765f7c','#c28c88'],['#4f475c','#996577'],['#302e46','#5e4656']],
 needles:['#2c293b','#543e49','#a06655']
};
const dark={
 sky:['#0b1740','#263e74','#726893'],cloud:[[34,47,83],[71,94,146]],
 land:[['#344776','#72719a'],['#273d6a','#59648d'],['#233559','#545b7f'],['#142647','#384365'],['#0d1a33','#24334e']],
 needles:['#0a152d','#192a47','#34496a']
};
const winter={
 sky:['#98b4ca','#d5e4f0','#f9fcff'],cloud:[[164,186,202],[250,252,255]],
 land:[['#9eb3c4','#edf4f9'],['#8ca7b9','#e1ebf5'],['#7893a5','#dce8ef'],['#546f7e','#bdcfda'],['#2d495a','#93acba']],
 needles:['#1a3b46','#7295a5','#edf8ff']
};

// Build the foreground canopy only once. Each needle stores the fraction
// of skylight reaching it. A palette change can then relight all the trees
// without rebuilding their fine silhouettes.
function canopy(){
 const layer=document.createElement('canvas'),h=layer.height=402;
 layer.width=W;
 const ctx=layer.getContext('2d'),pixels=ctx.createImageData(W,h);
 const light=new Uint8Array(W*h);
 let state=2814;
 const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
 function sprig(x,y,r,value){
  const len=r*(.4+rnd()),dx=r*(rnd()-.5);
  for(let i=0;i<=len;i++){
   const col=Math.round(x+dx*i/len),row=Math.round(y+i);
   if(col>=0&&col<W&&row>=0&&row<h)light[row*W+col]=Math.round(1+254*clamp(value-.36*i/len))
  }
 }
 function fir(x,y,size,brightness){
  const lean=(rnd()-.5)*size*.11,width=.12+rnd()*.09;
  for(let i=0;i<size;i++){
   const t=i/size;
   sprig(x+t*lean,y-i,size*.016,.13)
  }
  for(let j=0;j<98;j++){
   const f=.012+j*.0098,bx=x+(1-f)*lean,by=y-size*(1-f),side=j%2?1:-1;
   const span=size*(.014+width*f**.8)*(.24+.98*rnd());
   const slope=.82*rnd(),sun=brightness*(.19+.26*rnd()+(side===1?.07:0));
   const count=6+span*.45;
   for(let k=0;k<count;k++){
    const t=k/count,tx=bx+side*t*span,ty=by+span*t*(slope-.47*t);
    const r=size*(.008+.025*f)*(.5+.85*rnd());
    const shade=sun*(.62+.57*rnd())+.12*t;
    for(let m=0;m<8;m++)sprig(tx+(rnd()-.5)*r*1.5,ty+(rnd()-.55)*r,r,shade+.37*rnd())
   }
  }
 }
 for(let i=0;i<82;i++){
  const x=rnd()*W;
  fir(x,h-28+rnd()*65,83+rnd()*90+Math.abs(x-567)*.16,.54+rnd()*.7)
 }
 for(const [x,size] of [[173,362],[235,287],[333,209],[782,207],[928,332],[1013,380]])fir(x,h+16,size,1.1);
 return (g,colors,snow)=>{
  const shades=new Uint8Array(256*3),ramp=colors.map(color=>[1,3,5].map(k=>parseInt(color.slice(k,k+2),16)));
  const data=pixels.data;
  for(let i=1;i<256;i++){
   // Snow accumulates most on the exposed upper faces of branches.
   const t=snow?smooth(clamp((i-40)/136)):i/255;
   const a=t<.5?0:1;
   for(let k=0;k<3;k++)shades[3*i+k]=Math.round(mix(ramp[a][k],ramp[a+1][k],t*2-a))
  }
  for(let i=0;i<light.length;i++){
   const p=3*light[i];
   data[i*4]=shades[p];data[i*4+1]=shades[p+1];data[i*4+2]=shades[p+2];data[i*4+3]=p?255:0
  }
  ctx.putImageData(pixels,0,0);g.drawImage(layer,0,H-h)
 }
}

// Tiny cool and warm patches, with lower contrast in the distance.
// Clip them to each ridge before the next layer covers the valley floor.
function mountainTexture(){
 const layer=document.createElement('canvas'),w=layer.width=W/2,h=layer.height=260;
 const ctx=layer.getContext('2d'),pixels=ctx.createImageData(w,h),data=pixels.data;
 const rng=random(974);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=4*(y*w+x),value=detail((x+y*.15)/35,y/21)*.63+noise(x*.23,y*.28)*.65+(rng()-.5)*.52;
  const bright=value>.1;
  data[i]=bright?249:12;data[i+1]=bright?242:44;data[i+2]=bright?190:51;
  data[i+3]=Math.abs(value)*(37+Math.min(y,155)*.61)
 }
 ctx.putImageData(pixels,0,0);
 return layer
}

// This canvas sits between the far sky and the precipitation. Project a view
// onto the outside of the real window, using the same camera as the room.
export function outdoor(canvas){
 const c=canvas.getContext('2d'),view=document.createElement('canvas'),g=view.getContext('2d');
 view.width=W;view.height=H;
 let key='',projection='',clouds,trees,texture;
 function disc(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function glow(x,y,r,color){
  const f=g.createRadialGradient(x,y,0,x,y,r);
  f.addColorStop(0,color);f.addColorStop(.36,color+'72');f.addColorStop(1,color+'00');
  g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2)
 }
 function gradient(y0,y1,colors){
  const f=g.createLinearGradient(0,y0,0,y1);
  colors.forEach((color,i)=>f.addColorStop(i/(colors.length-1),color));
  return f
 }
 function generate(s){
  const night=s.time==='Night',sunset=s.time==='Sunset',rain=s.weather==='Rain',snow=s.weather==='Snow';
  const cover=({Clear:0,Cloudy:.34,Rain:.64,Snow:.55})[s.weather]??0;
  const palette=night?dark:sunset?dusk:rain||snow?winter:day;
  const sunX=sunset?591:742,sunY=sunset?245:116;
  const sky=random(614);
  g.fillStyle=gradient(0,345,palette.sky);g.fillRect(0,0,W,H);
  if(night)for(let i=0;i<238;i++){
   const x=W*sky(),y=319*sky(),r=.35+sky()**4*1.58;
   g.globalAlpha=.26+.72*sky();
   if(r>1.64)glow(x,y,7,'#9bbffc');
   disc(x,y,r,'#fff7ee')
  }
  g.globalAlpha=1;
  if(!rain&&!snow){
   glow(sunX,sunY,night?155:sunset?330:274,night?'#91bafd':sunset?'#ffd885':'#fffde0');
   disc(sunX,sunY,night?26:23,night?'#fcfbec':'#fffef0')
  }
  clouds??=cloudLayer();
  clouds(g,...palette.cloud,cover);
  if(!rain&&!snow){
   if(sunset&&!cover)disc(sunX,sunY,21,'#fffde1');
   g.globalAlpha=night?.16:sunset?.47:.55;
   glow(sunX,sunY,night?82:235,sunset?'#ffdc94':'#ffffff');
   g.globalAlpha=1
  }

  // The broad valley is carved once, then broken up by increasingly
  // detailed lines of trees. Haze accumulates at the foot of each ridge.
  const ridge=(x,i)=>305+i*71+44*Math.cos((x-569)*.006+i*1.3)
    +(112-i*14)*detail(x/234+i*12,16+i*11);
  texture??=mountainTexture();
  for(let i=0;i<5;i++){
   const rnd=random(1582+i*69),base=305+i*71;
   g.fillStyle=gradient(base-55,base+122,palette.land[i]);
   g.beginPath();g.moveTo(0,H);
   for(let x=0;x<=W;x++)g.lineTo(x,ridge(x,i));
   g.lineTo(W,H);g.closePath();
   if(i>0){
    for(let x=0;x<W;x+=.6+rnd()*i*.6){
     const y=ridge(x,i)+3,h=4+i*i*(.32+1.13*rnd());
     g.moveTo(x-h*.22,y);
     g.lineTo(x-h*.13,y-h*.7);
     g.lineTo(x-h*.07,y-h*.58);
     g.lineTo(x,y-h);
     g.lineTo(x+h*.11,y-h*.5);
     g.lineTo(x+h*.14,y-h*.65);
     g.lineTo(x+h*.21,y)
    }
   }
   g.fill();g.save();g.clip();
   g.globalAlpha=(night?.25:sunset?.43:.62)*(.23+.19*i);
   g.drawImage(texture,0,H-texture.height*2,W,texture.height*2);
   g.restore();
   if(night&&i===2){
    const lamps=random(537);
    for(let town=0;town<8;town++){
     const cx=lamps()*W;
     for(let j=0;j<22;j++){
      const x=cx+lamps()*90,y=ridge(x,i)+18+lamps()*29;
      g.globalAlpha=.4+lamps()*.5;glow(x,y,5,'#ffac55');disc(x,y,lamps()*1.4+.6,'#ffecc4')
     }
    }
    g.globalAlpha=1
   }
   if(i<3){
    g.globalAlpha=(night?.17:.31)+cover*.36;
    glow(611,base+58,night?335:485,night?'#718fc6':sunset?'#ffc981':'#f8fcff');
    g.globalAlpha=1
   }
  }

  trees??=canopy();
  const frost=night?['#0f203c','#40547b','#849dc9']:sunset?['#34354c','#bb97a2','#ffdfbf']:winter.needles;
  trees(g,snow?frost:rain&&!night&&!sunset?['#15353b','#406c67','#86ad88']:palette.needles,snow);

  if(cover>0){
   g.globalAlpha=cover*(rain?.67:snow?.47:.63);
   g.fillStyle=gradient(0,H,night?['#152745','#54708c']:sunset?['#71779b','#ffc191']:rain?['#354966','#a9c2d0']:['#bccddd','#deedf1']);
   g.fillRect(0,0,W,H);g.globalAlpha=1
  }
  if(rain){
   // The moving rain is in sky.js. Only a few pinned beads cling
   // to the glass after the drops hit the window.
   const drops=random(2497);
   for(let i=0;i<295;i++){
    const x=drops()*W,y=drops()*H,r=.56+drops()**4*3.2;
    g.fillStyle=night?'#04123180':'#344b663d';g.beginPath();
    g.ellipse(x,y,r,r*(1+.63*drops()),0,0,Math.PI*2);g.fill();
    disc(x-r*.16,y+r*.57,r*.62,'#e5f5ff83');
    disc(x-r*.28,y-r*.46,r*.26,'#f8fcffbc')
   }
  }
  projection='';
 }
 function draw(camera,state){
  const p=state.time+state.weather,scale=Math.min(2,devicePixelRatio),w=innerWidth,h=innerHeight;
  if(p!==key){generate(state);key=p}
  const signature=[w,h,scale,...camera.matrixWorld.elements,...camera.projectionMatrix.elements].join('|');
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
