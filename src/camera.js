import * as T from 'three';
const clamp=T.MathUtils.clamp;
const center={tx:.004,ty:-.023,tz:.006,detail:0,box:1,span:1};
const HOME={...center,az:.651,el:.46,zoom:1,px:0,py:0};
const PORTRAIT={...center,az:.895,el:.176,zoom:1,px:0,py:0};
export function controls(canvas,camera,notify,onTap,software){
 const input=new Map(),v=new T.Vector3(),vec=new T.Vector3();
 let portrait=true,lesson=false,journal=false,shot='';
 const shots={
   read:{tx:.04,ty:-.19,tz:-.26,az:1.48,el:.45,box:.46,span:.38},
   play:{tx:-.42,ty:-.158,tz:.30,az:.96,el:.33,box:.49,span:.4},
   rest:{tx:-.569,ty:-.166,tz:-.503,az:1.334,el:.159,box:.426,span:.46},
   slide:{tx:-.554,ty:-.041,tz:-.195,az:.62,el:.245,box:.862,span:.82}
 };
 const cur={...PORTRAIT},goal={...PORTRAIT};
 let moved=false,lastX,lastY,lastDist,playing=false,settle;
 function fit(){
   camera.userData.portrait=portrait;
   const detail=!portrait&&cur.detail>.5;
   if(camera.userData.detail!==detail){
    document.body.classList.toggle('close-up',detail);camera.userData.detail=detail;
   }
   let w=innerWidth,h=innerHeight,mobile=w<661&&h>490,short=h<=490;
   const a=cur.az,e=Math.min(1.49,cur.el+(1-cur.detail)*(!portrait&&mobile?Math.min(.24,Math.max(0,h/w-1.15)*.26):0));
   const x=Math.sin(a)*Math.cos(e),y=Math.sin(e),z=Math.cos(a)*Math.cos(e);
   const W=Math.abs(Math.cos(a))*1.93+Math.abs(Math.sin(a))*1.76;
   const H=(Math.abs(Math.sin(a))*1.93+Math.abs(Math.cos(a))*1.76)*Math.sin(e)+.842*Math.cos(e);
   let reserved=short?78:mobile?229:Math.min(177,Math.max(156,h*.195));
   const playableHeight=h-(short?128:mobile?267:Math.max(222,h*.298));
   let scale=portrait?Math.min(Math.max(h*.42,playableHeight)/.33,(w-24)/.257):Math.min((w-(mobile?20:short?104:Math.max(142,w*.135)))/W,(Math.max(96,h-reserved))/H);
   if(cur.detail){
     const hFit=Math.max(90,h-(short?90:mobile?(h>760?360:304):172));
     const wFit=w-Math.min(w*.21,mobile?36:126);
     scale=T.MathUtils.lerp(scale,Math.min(hFit/cur.box,wFit/cur.span),cur.detail);
   }
   // Keep the original rig in the room. Shift the camera's optical centre
   // so the child's body and speech bubble occupy the open side of the board.
   const stacked=w<=740&&h>490,ratio=camera.userData.growth||1;
   if(portrait)scale/=ratio;
   if(lesson){
     const boyHeight=stacked?Math.min(.231*h,.49*w):Math.min(h*.593,w*.456);
     scale=boyHeight/(.32*ratio);
   }else if(journal){
     const size=stacked?Math.min(.226*h,(h*.392-62)/1.22,.5*w):Math.min(.52*h,.52*w);
     scale=size/.32;
   }
   camera.left=-w/(2*scale);camera.right=-camera.left;camera.top=h/(2*scale);camera.bottom=-camera.top;
   camera.zoom=cur.zoom;
   camera.position.set(4*x,4*y,4*z);camera.lookAt(0,0,0);
   const right=vec.set(1,0,0).applyQuaternion(camera.quaternion),up=v.set(0,1,0).applyQuaternion(camera.quaternion);
   const shift=portrait?0:T.MathUtils.lerp(mobile?31:short?19:Math.min(30,h*.034),mobile?(h>760?14:-13):0,cur.detail)/scale;
   camera.position.addScaledVector(right,-cur.px).addScaledVector(up,cur.py-shift/cur.zoom).add(new T.Vector3(cur.tx,cur.ty,cur.tz));
   if(lesson||journal){
     const pivotX=journal?(stacked?.214:.215)*w:stacked?.175*w:.835*w,feet=journal?(stacked?.388:.86)*h:stacked?h-Math.min(10,h*.016):h*.92;
     camera.position.add(new T.Vector3(-.124,-.3045,-.086));
     camera.position.addScaledVector(right,(w*.5-pivotX)/scale);
     camera.position.addScaledVector(up,(feet-h*.5)/scale);
   }else if(portrait){
     // Keep the feet above the action buttons, and push in toward the eyes.
     const bias=short?-.007:mobile?.002:-.002;
     const above=.125*Math.min(1,Math.max(0,(cur.zoom-1)*.94));
     camera.position.add(new T.Vector3(-.124,-.144+bias+above+.16*(ratio-1),-.086));
   }
   camera.updateProjectionMatrix();camera.updateMatrixWorld(true);
   document.querySelector('#plus').disabled=cur.zoom>4.99;
   document.querySelector('#minus').disabled=cur.zoom<.78;
 }
 function run(fast){
  if(!software)return;
  clearTimeout(settle);Object.assign(cur,goal);fit();notify(fast);
  if(fast)settle=setTimeout(()=>notify(false),170);
 }
 function clampView(){
  goal.zoom=clamp(goal.zoom,.77,5);goal.az=clamp(goal.az,.015,Math.PI/2-.015);goal.el=clamp(goal.el,portrait?.09:.1,portrait?.9:1.49);
  const d=(portrait?.35:1.45)*Math.max(0,1-1/goal.zoom);
  goal.px=clamp(goal.px,-d,d);goal.py=clamp(goal.py,-d,d);
 }
 function move(fast=false){
  clampView();if(software){run(fast);return}
  if(playing)return;playing=true;
  let last=performance.now();
  function advance(now){
    const f=1-Math.exp(-Math.max(9,now-last)/65);last=now;
    playing=false;
    for(const k in goal){
     cur[k]=T.MathUtils.lerp(cur[k],goal[k],f);
     if(Math.abs(cur[k]-goal[k])<.00008)cur[k]=goal[k];else playing=true;
    }
    fit();notify(false);
    if(playing)requestAnimationFrame(advance);
  }
  requestAnimationFrame(advance)
 }
 function zoom(factor,cx=innerWidth/2,cy=innerHeight/2,drag=false){
  let old=goal.zoom;goal.zoom=clamp(old*factor,.77,5);
  const gain=(1/goal.zoom-1/old)*(camera.right-camera.left)/innerWidth;
  goal.px+=(cx-innerWidth*.5)*gain;goal.py+=(cy-innerHeight*.5)*gain;move(drag);
 }
 function coords(){
  const [a,b]=input.values();
  return b?[(a.x+b.x)/2,(a.y+b.y)/2,Math.hypot(a.x-b.x,a.y-b.y)]:[a.x,a.y,0]
 }
 canvas.onpointerdown=e=>{
  e.preventDefault();canvas.setPointerCapture(e.pointerId);
  input.set(e.pointerId,{x:e.clientX,y:e.clientY});
  [lastX,lastY,lastDist]=coords();moved=input.size>1
 };
 canvas.onpointermove=e=>{
  if(!input.has(e.pointerId))return;
  input.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const [x,y,len]=coords(),dx=x-lastX,dy=y-lastY;
  if(!moved&&Math.abs(dx)+Math.abs(dy)<4)return;
  moved=true;
  if(len||e.shiftKey||e.buttons===2){
    const q=(camera.right-camera.left)/innerWidth/cur.zoom;
    goal.px+=q*dx;goal.py+=q*dy;
    if(len&&lastDist)zoom(len/lastDist,x,y,true);else move(true)
  }else{
    goal.az-=dx*.0057;goal.el+=dy*.005;move(true)
  }
  lastX=x;lastY=y;lastDist=len
 };
 canvas.onpointerup=canvas.onpointercancel=e=>{
  if(!input.delete(e.pointerId))return;
  if(input.size)[lastX,lastY,lastDist]=coords();
  else if(!moved&&e.type==='pointerup')onTap(e.clientX,e.clientY)
 };
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?16:1),-150,150)*.0019),e.clientX,e.clientY,true)};
 const reset=()=>{shot='';api.onReset?.();Object.assign(goal,portrait?PORTRAIT:HOME);move()};
 // Change framing once per activity. Fixed targets let the user orbit or
 // zoom while he plays, and keep the depth cache valid between actions.
 function frame(task,label){
   const id=shots[task]&&label!=='Walking'&&label!=='Looking around'?task:'';
   if(portrait||id===shot)return;
   shot=id;
   Object.assign(goal,HOME,id?{...shots[id],detail:1}:{});
   move();
 }
 function setView(name){
   lesson=name==='board';journal=name==='journal';portrait=name!=='room';shot='';
   clearTimeout(settle);input.clear();
   Object.assign(cur,portrait?PORTRAIT:HOME);Object.assign(goal,cur);fit();notify(false);
 }
 canvas.ondblclick=e=>{
   if(goal.zoom>1.6)reset();
   else if(portrait){Object.assign(goal,{zoom:2.35,px:0,py:0});move()}
   else{
    const s=(camera.right-camera.left)/innerWidth/cur.zoom;
    goal.px+=(innerWidth/2-e.clientX)*s;goal.py+=(innerHeight/2-e.clientY)*s;
    goal.zoom=2.3;move();
   }
 };
 document.querySelector('#plus').onclick=()=>zoom(1.35);
 document.querySelector('#minus').onclick=()=>zoom(1/1.35);
 document.querySelector('#reset').onclick=reset;
 window.addEventListener('keydown',e=>{
  if(lesson||journal||document.querySelector('dialog[open]')||e.altKey||e.ctrlKey||e.metaKey)return;
  switch(e.key){
   case 'ArrowRight':goal.az+=.16;break;case 'ArrowLeft':goal.az-=.16;break;
   case 'ArrowUp':goal.el+=.13;break;case 'ArrowDown':goal.el-=.13;break;
   case 'Home':return reset();case '=':case '+':return zoom(1.3);case '-':return zoom(1/1.3);
   default:return
  }
  e.preventDefault();move()
 });
 const api={fit,reset,setView,frame,useSoftware(){software=true},scale:()=>camera.zoom*innerHeight/(camera.top-camera.bottom)};
 fit();return api;
}
