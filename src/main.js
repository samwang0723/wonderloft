import {createOutfit} from './outfit.js';
import {createGrowth} from './growth.js';
import {journalUI,journalIcon} from './journal.js';
import {littleBoard} from './little-board.js';
import {boardIcon} from './lesson-art.js';
import {teaching} from './lesson.js';
import {routine} from './routine.js';
import {activityControls} from './activities.js';
import {actor} from './actor.js';
import {gestureIcon} from './gestures.js';
import {frameProbe,recoverFrame} from './frame-check.js';
import {focus} from './focus.js';
import boyMeta from './boy-assets.json' with {type:'json'};
import * as T from 'three';
import {checkRoom} from './health.js';
import {loadRoom} from './room.js';
import {outdoor} from './outside.js';
import {sky} from './sky.js';
import {controls} from './camera.js';
import {interior} from './interior.js';
import {icon} from './icons.js';
import {software} from './software.js';
import {ambience} from './audio.js';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const state={view:'room',time:'Day',weather:'Clear',bed:false,lamp:false,tent:false,laptop:false,train:false,hints:true,sound:false};
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,10),viewport=$('#loft');
let canvas=viewport.querySelector('canvas');
const isBlack=frameProbe();
let checkFrame=true,directOnly=false,shaderError=false,restoreTimer;
const skybox=sky($('#sky'),$('#weatherFX')),audio=ambience();
const outside=outdoor($('#outside'));
const weather=['Clear','Cloudy','Rain','Snow'];
const spots=[
 ['bed','Loft lights',[-.52,.181,-.29],.15],
 ['lamp','Desk lamp',[.096,.006,-.678],.073],
 ['laptop','Laptop',[.248,-.130,-.646],.077],
 ['tent','Tent light',[.665,-.125,.281],.18],
 ['train','Toy train',[.587,-.288,.587],.108],
 ['board','黑板',[-.654,-.045,.218],.108]
].map(([key,name,pos,radius])=>({key,name,pt:new T.Vector3(...pos),radius}));
const growth=createGrowth();
function dress(preview={}){
 const {who,grade,wear}=growth.s;
 if(outfit.apply({who,grade,...wear,...preview,view:state.view})){
   camera.userData.growth=rig.anchor.userData.growth;poseVersion++;controller?.fit();redraw();
 }
}
let outfit,journal,blackboard,lesson,life,activity,buddy,render3D,poseVersion=0,rig,renderer,cpu,controller,lightVersion=0,scheduled=false,fast=false,timer,hasError=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function toast(msg){
 const status=$('#status');status.textContent=msg;status.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>status.classList.remove('on'),1550)
}
let projectionKey='';
function project(){
 const stamp=[state.view,state.hints,state.train,lightVersion,innerWidth,innerHeight,
   ...camera.matrixWorld.elements,...camera.projectionMatrix.elements].join(',');
 if(stamp===projectionKey)return;
 projectionKey=stamp;
 let last=[];
 for(const s of spots){
   const {btn,pt,key}=s;
   const q=pt.clone().project(camera),x=s.x=(q.x+1)*innerWidth*.5,y=s.y=(1-q.y)*innerHeight*.5;
   let hidden=state.view!=='room'||!state.hints||x<7||x>innerWidth-7||y<14||y>innerHeight-12;
   if(!hidden&&last.some(p=>Math.hypot(p.x-x,p.y-y)<(innerWidth<660?28:38)))hidden=true;
   if(!hidden)last.push(s);
   btn.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0)';
   btn.hidden=hidden;
   if(key!=='board')btn.setAttribute('aria-pressed',String(state[key]));
 }
}
function redraw(isFast=false){
 fast=isFast;
 if(!rig||scheduled||hasError)return;
 scheduled=true;requestAnimationFrame(paint)
}
function paint(){
 scheduled=false;
 if(!rig||hasError)return;
 try{
  project();outside(camera,state);
  if(renderer){
    const cached=render3D(!directOnly&&state.view!=='room',lightVersion,activeTrain||state.train);
    if(shaderError)switchToSoftware();
    else if(checkFrame&&!renderer.getContext().isContextLost()){
      checkFrame=false;
      recoverFrame(cached,()=>isBlack(canvas,state.time==='Night'),()=>{
        directOnly=true;
        render3D(false,lightVersion,false);
      },switchToSoftware);
    }
  }
  if(cpu)cpu.render(scene,camera,lightVersion,fast,poseVersion,activeTrain||state.train);
 }catch(e){failure(e)}
}
// Change only the drawing surface. The existing Three.js scene, camera,
// input handlers, rig, lesson state and full mesh buffers remain live.
function switchToSoftware(){
 if(!renderer||!controller)return;
 clearTimeout(restoreTimer);
 const old=renderer;
 renderer=null;render3D=null;
 old.dispose();
 if(!old.getContext().isContextLost())old.forceContextLoss();
 canvas=document.createElement('canvas');
 viewport.replaceChildren(canvas);
 controller.useSoftware();skybox.draw(state);
 cpu=software(canvas,rig.lighting,buddy);
 $('#engine').textContent='Three.js  ·  Software rendering  ·  2,054,742 room triangles';
}
function toggle(key){
 if(!rig)return;
 if(key==='board'){setView('board');return}
 const item=spots.find(s=>s.key===key);audio.click();
 if(key==='train'){state.train=rig.train.toggle();if(state.train){last=performance.now();animate()}}
 else{state[key]=!state[key];rig.sync(state);lightVersion++}
 toast(item.name+(key==='train'?(state.train?' started':' stopped'):(state[key]?' on':' off')));
 redraw()
}
function setView(view){
 if(!buddy||view===state.view)return;
 if(state.view==='board')lesson.exit();
 if(state.view==='journal')journal.exit();
 growth.sync();
 checkFrame=true;menu(false);audio.click();state.view=view;
 document.body.dataset.view=view;
 // In a lesson the full-size work surface takes the place of the easel.
 blackboard.group.visible=view==='room';
 blackboard.group.traverse(o=>{if(o.isMesh)o.visible=view==='room'});
 all('button[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
 dress();activity.close();lastPose=performance.now();
 if(view!=='room'){
  rig.anchor.position.set(-.12,-.3275,-.08);rig.anchor.rotation.y=view==='board'?pupilFacing():.927;
  buddy.props.visible=false;buddy.play('idle',lastPose,reduced);indicate();
 }else {life.update(0);outfit.sync(life.phase)}
 controller.setView(view);
 if(view==='room')activity.restore();
 else if(view==='board')lesson.enter();
 else if(view==='journal')journal.enter();
 poseVersion++;animate()
}
const actions={idle:'Stand',wave:'Wave',jump:'Jump',run:'Run',think:'Think',smile:'Smile',sad:'Sad'};
function indicate(){
 all('[data-action]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.action===buddy.action)));
}
function perform(action,quiet=false){
 if(!buddy)return;
 if(!quiet)audio.click();
 lastPose=performance.now();motionClock=lastPose;
 buddy.play(action,lastPose,reduced);poseVersion++;indicate();
 if(reduced||action==='idle')redraw();
 animate()
}
function hit(x,y){
 if(state.view==='board'||state.view==='journal')return;
 if(state.view==='room'&&blackboard){
   const ray=new T.Raycaster();
   ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},camera);
   if(ray.intersectObject(blackboard.group,true).length){setView('board');return}
 }
 const here=rig.anchor.position.clone();
 const at=h=>{
  const q=here.clone();q.y+=h;q.project(camera);
  return [(q.x+1)*innerWidth/2,(1-q.y)*innerHeight/2]
 };
 const [x0,y0]=at(.022),[x1,y1]=at(.30);
 if(Math.hypot(x-x1,y-T.MathUtils.clamp(y,y1,y0))<Math.max(19,controller.scale()*.055)){
   if(state.view==='room')setView('boy');else perform('wave');
   return;
 }
 if(state.view==='boy')return;
 const sc=controller.scale();
 let best=Infinity,which;
 for(const s of spots){
  let dd=Math.hypot(x-s.x,y-s.y)/Math.max(22,s.radius*sc);
  if(s.key==='laptop'||s.key==='lamp'){
    const p=(s.key==='laptop'?new T.Vector3(.21,-.12,-.743):new T.Vector3(.13,-.039,-.71)).project(camera);
    dd=Math.min(dd,Math.hypot(x-(p.x+1)*innerWidth/2,y-(1-p.y)*innerHeight/2)/Math.max(17,.055*sc))
  }
  if(s.key==='train'){const engine=rig.train.getPosition().project(camera);dd=Math.min(dd,Math.hypot(x-(engine.x+1)*innerWidth/2,y-(1-engine.y)*innerHeight/2)/Math.max(22,.095*sc))}
  if(dd<1&&dd<best){best=dd;which=s.key}
 }
 if(which)toggle(which)
}
let lastPose=-Infinity,motionClock=0,last=0,animating=false,activeTrain=false;
function animate(){if(hasError||animating||document.hidden)return;animating=true;requestAnimationFrame(tick)}
function tick(t){
 animating=false;
 if(document.hidden)return;
 let dt=(t-last)*.001;last=t;
 const moving=!reduced&&(state.weather==='Rain'||state.weather==='Snow');
 if(moving)skybox.tick(t);
 if(rig&&(state.train||activeTrain)){
  activeTrain=rig.train.update(Math.min(.12,dt));
  if(activeTrain||state.train)redraw(fast);
 }
 const liveRoom=life&&state.view==='room'&&!life.paused;
 if(liveRoom&&t-lastPose>=(renderer?31:76)){
   const seconds=Math.min(renderer?.10:.17,(t-lastPose)*.001);
   lastPose=t;life.update(seconds);outfit.sync(life.phase);poseVersion++;activity.update();redraw(fast);
 }
 const gesture=buddy&&state.view!=='room'&&buddy.action!=='idle';
 const animatePose=buddy&&state.view!=='room'&&!reduced&&(gesture||renderer);
 if(animatePose&&t-lastPose>=(gesture?30:50)){
   // Keep a slow CPU renderer from skipping the entire airborne phase.
   motionClock=renderer?t:motionClock+Math.min(t-lastPose,137);
   const playing=buddy.update(motionClock);lastPose=t;poseVersion++;
   if(gesture&&!playing)indicate();
   redraw(fast)
 }
 if(moving||activeTrain||state.train||animatePose||liveRoom)animate()
}
function setTheme(){
 checkFrame=true;
 document.body.dataset.time=state.time;
 all('button[data-time]').forEach(b=>b.setAttribute('aria-pressed',String(state.time===b.dataset.time)));
 all('button[data-weather]').forEach(b=>b.setAttribute('aria-pressed',String(state.weather===b.dataset.weather)));
 $('#condition').innerHTML=icon(state.weather);
 $('#weatherName').textContent=state.weather;
 $('#weather').setAttribute('aria-label','Weather, '+state.weather);
 skybox.draw(state);audio.sync(state);animate();
 if(rig){rig.sync(state);lightVersion++;redraw()}
}
function menu(on){
 $('#options').hidden=!on;
 $('#weather').setAttribute('aria-expanded',String(on));
}
function wiring(){
 all('[data-icon]').forEach(el=>el.innerHTML=el.dataset.icon==='boy'?gestureIcon('boy'):icon(el.dataset.icon));
 all('button[data-view]').forEach(b=>{
   b.insertAdjacentHTML('afterbegin',b.dataset.view==='journal'?journalIcon:b.dataset.view==='board'?boardIcon:gestureIcon(b.dataset.view));b.onclick=()=>setView(b.dataset.view)
 });
 for(const [action,title] of Object.entries(actions)){
   const b=document.createElement('button');b.dataset.action=action;
   b.innerHTML=gestureIcon(action)+title;b.onclick=()=>perform(action);$('#actions').appendChild(b);
 }
 for(const s of spots){
  const b=document.createElement('button');b.className='spot';b.innerHTML='<span>'+s.name+'</span>';b.setAttribute('aria-label',s.key==='board'?'打開窗邊黑板':s.name);b.style.setProperty('--delay',(-.54*spots.indexOf(s))+'s');
  b.onclick=()=>toggle(s.key);s.btn=b;$('#spots').appendChild(b);
 }
 $('#hints').onclick=function(){
  state.hints=!state.hints;this.setAttribute('aria-pressed',String(state.hints));this.dataset.tip=(state.hints?'Hide':'Show')+' hotspots';
  if(rig)project()
 };
 $('#sound').onclick=function(){state.sound=!state.sound;audio.sync(state);this.setAttribute('aria-pressed',String(state.sound));this.dataset.tip=state.sound?'Sound off':'Sound on';this.innerHTML=icon(state.sound?'sound':'muted');toast(state.sound?'Sound on':'Sound off')};
 $('#expand').onclick=async()=>{
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
   else document.body.classList.toggle('immersive');
  }catch{document.body.classList.toggle('immersive')}
  fullIcon()
 };
 function fullIcon(){const active=!!document.fullscreenElement||document.body.classList.contains('immersive');$('#expand').innerHTML=icon(active?'shrink':'expand');$('#expand').dataset.tip=active?'Exit full screen':'Full screen';$('#expand').setAttribute('aria-label',$('#expand').dataset.tip)}
 document.addEventListener('fullscreenchange',fullIcon);
 $('#help').onclick=()=>$('#guide').showModal();$('.close').onclick=()=>$('#guide').close();
 $('#guide').onclick=e=>{const r=$('#guide').getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)$('#guide').close()};
 all('button[data-time]').forEach(b=>b.onclick=()=>{
  if(state.time===b.dataset.time)return;
  state.time=b.dataset.time;state.lamp=state.bed=state.tent=state.time!=='Day';setTheme()
 });
 for(const name of weather){
  const b=document.createElement('button');b.dataset.weather=name;b.innerHTML=icon(name)+name;
  b.onclick=()=>{state.weather=name;menu(false);setTheme();$('#weather').focus({preventScroll:true})};
  $('#options').appendChild(b)
 }
 $('#weather').onclick=()=>menu($('#options').hidden);
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.picker'))menu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){
   if(document.querySelector('dialog[open]'))return;
   if(state.view==='journal'){setView('room');return}
   if(state.view==='board'&&!document.body.classList.contains('immersive')){
    if(!lesson.back())setView('room');return
   }
   menu(false);document.body.classList.remove('immersive');fullIcon()}});
 document.addEventListener('visibilitychange',()=>{lastPose=last=performance.now();if(!document.hidden){checkFrame=true;skybox.draw(state);redraw();animate()}});
 window.addEventListener('resize',resize);
 $('#retry').onclick=()=>location.reload();
 setTheme()
}
function progress(n){
 $('#progress').style.transform='scaleX('+Math.max(.03,n)+')';$('#percent').textContent=Math.round(n*100)+'%';
 if(n>=.94)$('#loading').textContent='Setting the lights';
 else if(n>.60)$('#loading').textContent='Meeting your buddy'
}
function failure(e){
 console.error(e);hasError=true;
 document.body.classList.remove('live');$('#loader').removeAttribute('aria-hidden');$('#loading').textContent='The room couldn’t load';$('#percent').textContent=e.message.slice(0,105);$('#retry').hidden=false
}
function pupilFacing(){return innerWidth<=740&&innerHeight>490?1.073:.71}
function resize(){
 checkFrame=true;
 if(rig&&state.view==='board')rig.anchor.rotation.y=pupilFacing();
 skybox.draw(state);if(!controller)return;
 controller.fit();
 if(renderer){
   const max=Math.max(innerWidth,innerHeight)>1800?1.65:2.25;
   renderer.setPixelRatio(Math.min(max,Math.max(devicePixelRatio,1.35),Math.sqrt(5600000/(innerWidth*innerHeight))));
   renderer.setSize(innerWidth,innerHeight,false)
 }
 redraw()
}
async function start(){
 wiring();
 const opts={alpha:true,antialias:true,powerPreference:'high-performance'};
 const context=new URLSearchParams(location.search).get('renderer')==='software'?null:canvas.getContext('webgl2',opts);
 if(context){
  renderer=new T.WebGLRenderer({canvas,context,...opts});
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
  renderer.setClearColor(0,0);
  renderer.debug.onShaderError=()=>{shaderError=true};
  canvas.addEventListener('webglcontextlost',e=>{
    if(!renderer)return;
    e.preventDefault();toast('Restoring graphics…');
    clearTimeout(restoreTimer);
    restoreTimer=setTimeout(()=>{
      if(renderer?.getContext().isContextLost()&&controller){switchToSoftware();redraw()}
    },3000);
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    clearTimeout(restoreTimer);
    if(!renderer)return;
    renderer.setClearColor(0,0);renderer.shadowMap.needsUpdate=true;
    checkFrame=true;lightVersion++;skybox.draw(state);redraw();
  })
 }
 $('#engine').textContent='Three.js  ·  '+(renderer?'WebGL 2':'Software rendering')+'  ·  2,054,742 room triangles';
 const room=await loadRoom(p=>progress(p*.625));
 const person=await loadRoom(p=>progress(.61+.39*p),boyMeta);
 await new Promise(r=>requestAnimationFrame(r));
 rig=interior(room,scene);rig.sync(state);
 blackboard=littleBoard(scene);
 const point=spots.find(s=>s.key==='board');point.pt.fromArray(blackboard.spot);point.radius=blackboard.radius;
 lesson=teaching(action=>perform(action,true),()=>audio.click(),growth,(id,origin,grid)=>{
   journal.toBook(id,origin,grid);setView('journal');
 },audio.duck);
 journal=journalUI(growth,dress,(id,mode)=>{
   lesson.select(id,mode);setView('board');
 },action=>perform(action,true),()=>audio.click());
 buddy=actor(person,rig.anchor);indicate();
 life=routine(buddy,rig.anchor,state);
 outfit=createOutfit(buddy,rig.anchor);dress();
 if(reduced)life.toggle();
 if(renderer?.getContext().isContextLost()){
   renderer.dispose();renderer=null;
   canvas=document.createElement('canvas');viewport.replaceChildren(canvas);
 }
 if(renderer)render3D=focus(renderer,scene,camera,rig.anchor);
 else cpu=software(canvas,rig.lighting,buddy);
 controller=controls(viewport,camera,redraw,hit,!renderer||reduced);
 controller.setView('room');
 activity=activityControls(life,controller,()=>{
   audio.click();lastPose=performance.now();redraw();animate();
 });
 resize();progress(.992);
 function validate(){
  if(document.hidden||hasError)return;
  try{
   const detail=checkRoom(scene,room,renderer,canvas,buddy.model);
   if($('#engine').textContent!==detail)$('#engine').textContent=detail;
  }catch(e){failure(e)}
 }
 requestAnimationFrame(()=>{
   validate();
   if(hasError)return;
   progress(1);document.body.classList.add('live');
   $('#loader').setAttribute('aria-hidden','true');
   setInterval(()=>{validate();if(renderer&&!document.hidden){checkFrame=true;redraw()}},15000);lastPose=last=performance.now();animate();
 });
}
start().catch(failure)
