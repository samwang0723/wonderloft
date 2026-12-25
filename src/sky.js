import * as T from 'three';
const gradients={
 Day:['#98d4fb','#c4e9ff','#e9f7ff','#fffcf4','#c2e5fc'],
 Sunset:['#979fe7','#f3b8bc','#ffe4ba','#fff0d7','#f89a98'],
 Night:['#142453','#2d4784','#526daf','#8296cb','#3d5490']
};
const color=(v,f,w)=>'#'+new T.Color(v).lerp(new T.Color(w),f).getHexString();
function fillCloud(c,x,y,r,white,blue,opacity,flip){
 c.save();c.translate(x,y);c.scale(flip?-r:r,r);c.globalAlpha=opacity;
 const g=c.createLinearGradient(0,-.45,0,.15);g.addColorStop(0,white);g.addColorStop(.55,white);g.addColorStop(1,blue);
 c.fillStyle=g;
 c.beginPath();c.moveTo(-1,.11);
 c.bezierCurveTo(-1.08,-.03,-.91,-.17,-.73,-.15);
 c.bezierCurveTo(-.70,-.36,-.52,-.42,-.38,-.38);
 c.bezierCurveTo(-.28,-.75,.27,-.71,.32,-.3);
 c.bezierCurveTo(.5,-.43,.71,-.28,.71,-.1);
 c.bezierCurveTo(.86,-.16,1.06,0,.98,.1);
 c.bezierCurveTo(.88,.24,.57,.18,.48,.2);
 c.bezierCurveTo(.29,.31,-.1,.29,-.22,.25);
 c.bezierCurveTo(-.5,.32,-.85,.23,-1,.11);c.fill();c.restore()
}
function gleam(c,x,y,s,tint){
 c.save();c.translate(x,y);c.scale(s*.8,s);c.fillStyle=tint;c.beginPath();
 for(let i=0;i<4;i++){c.moveTo(0,-1);c.quadraticCurveTo(.10,-.09,1,0);c.lineTo(0,0);c.closePath();c.rotate(Math.PI/2)}
 c.fill();c.restore()
}
export function sky(base,fx){
 const c=base.getContext('2d'),f=fx.getContext('2d');
 let w,h,style='',night=false,amount=0,t=0,prev=0,snow=false;
 const world=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,20);
 cam.position.z=5;cam.updateMatrixWorld();
 const count=720, positions=new Float32Array(count*3),initial=[],v=new T.Vector3();
 let seed=198;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<count;i++)initial.push([rnd(),rnd(),rnd(),rnd()*Math.PI*2]);
 const flakes=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(positions,3)),new T.PointsMaterial({size:2,color:0xffffff}));
 world.add(flakes);
 function draw(state){
  w=innerWidth;h=innerHeight;
  const scale=Math.min(2,devicePixelRatio||1);
  for(const a of [base,fx]){a.width=Math.floor(w*scale);a.height=Math.floor(h*scale);a.getContext('2d').setTransform(scale,0,0,scale,0,0)}
  style=state.weather;night=state.time==='Night';amount=({Clear:0,Cloudy:.58,Rain:.85,Snow:.51})[style];snow=style==='Snow';
  let palette=gradients[state.time];
  let [a,b,d,e,g]=palette.map((x,i)=>color(x,amount,night?['#121c36','#29395c','#536582','#7385a3','#364368'][i]:['#7897b8','#adc5db','#deebfa','#edf4ff','#b5c9dc'][i]));
  const grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,a);grad.addColorStop(.53,b);grad.addColorStop(1,d);c.fillStyle=grad;c.fillRect(0,0,w,h);
  const radiance=c.createRadialGradient(.27*w,.19*h,0,.27*w,.19*h,.62*w);
  radiance.addColorStop(0,'rgba(255,255,238,'+(night?.08:.37*(1-amount))+')');radiance.addColorStop(1,'rgba(255,255,251,0)');
  c.fillStyle=radiance;c.fillRect(0,0,w,h);
  const m=Math.min(w,h*1.66);
  if(night){
    for(let i=0;i<155;i++){let [x,y,a]=initial[i];c.globalAlpha=(1-amount*.85)*(.26+a*.64);c.beginPath();c.arc(x*w,y*h,.4+a*1.1,0,7);c.fillStyle='#fff9db';c.fill()}
    c.globalAlpha=1;
  }
  // Several cloud banks at different apparent distances leave the model clear.
  for(const [x,y,s,o,flip] of [[.024,.34,.115,.75,0],[.93,.243,.093,.68,1],[.82,.33,.037,.51,0],[.157,.235,.037,.55,1],[-.034,.704,.17,.49,1],[1,.657,.126,.59,0],[.225,.976,.15,.51,1],[.815,.981,.157,.52,0],[.021,.95,.218,.91,0],[.991,.974,.222,.92,1]]){
   fillCloud(c,x*w,y*h,m*s,e,g,o,flip);
  }
  if(amount>0){
   for(const [x,y,s] of [[.21,.10,.13],[.56,.11,.2],[.78,.06,.16],[.18,.43,.21],[.84,.53,.19]])fillCloud(c,x*w,y*h,m*s,e,g,amount*.7,true);
  }
  c.globalAlpha=.87;
  for(const [x,y,s] of [[.205,.14,8],[.102,.56,11],[.078,.596,4],[.125,.78,7],[.826,.09,7],[.868,.375,10],[.899,.407,5],[.887,.742,8],[.757,.85,7],[.275,.83,5],[.626,.114,5]]){
    gleam(c,x*w,y*h,s*(w<600?.68:1),s===7?'#ffed9f':'white')
  }
  for(let i=0;i<44;i++){let[x,y,a]=initial[311+i];c.beginPath();c.arc(x*w,y*h,.6+a*1.75,0,7);c.fillStyle='#ffffffb8';c.fill()}
  c.globalAlpha=1;
  f.clearRect(0,0,w,h);
  if(style==='Rain'||snow)tick(performance.now(),true);
 }
 function tick(now,force=false){
  if(!snow&&style!=='Rain')return;
  if(!force&&now-prev<32)return;
  prev=now;t=now*.001;
  f.clearRect(0,0,w,h);
  const n=Math.min(count,Math.floor(w*h/(snow?2450:1750)));
  f.lineWidth=1.35;f.lineCap='round';f.strokeStyle=night?'#beddff':'#f7fbff';f.fillStyle='#fff';
  const pos=flakes.geometry.attributes.position;
  for(let i=0;i<n;i++){
    const [u,v0,r,phase]=initial[i],y=(v0+t*(snow?.061:.79)*(.58+r))%1;
    let x=(u+1+(snow?.036*Math.sin(phase+t*.95):-.09*y))%1;
    pos.setXYZ(i,x*2-1,1.05-2.1*y,.5-r);
    v.fromBufferAttribute(pos,i).project(cam);
    let X=(v.x+1)*w*.5,Y=(1-v.y)*h*.5;
    f.globalAlpha=(snow?.45:.23)+r*.47;f.beginPath();
    if(snow){f.arc(X,Y,.9+r*2.5,0,7);f.fill()}else{f.moveTo(X,Y);f.lineTo(X-1.2-r*2.4,Y+7+r*15);f.stroke()}
  }
 }
 return {draw,tick}
}
