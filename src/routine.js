import {MathUtils} from 'three';
import {toys} from './toys.js';

const {PI,sin,cos,atan2,hypot,abs,max,min,round}=Math;
const {lerp,smoothstep:S}=MathUtils;
const Y=-.3353;
const floor=(x,z)=>Y+.0078*(1-S(hypot(x+.092,z+.193),.251,.27))+.0033*S(x,-.174,-.124)*(1-S(x,.27,.314))*S(z,.115,.155)*(1-S(z,.47,.52));
const point=(x,z,yaw=0,y=floor(x,z))=>({x,y,z,yaw});
const pi2=PI/2,delta=(from,to)=>atan2(sin(to-from),cos(to-from));
// Anchors on the clear floor, outside the footprint of the furnishings.
const points={
 rug:point(-.12,-.08,.705), west:point(-.325,.037), ball:point(-.421,.283,.72),
 foot:point(-.495,-.084,-pi2), landing:point(-.237,-.248,pi2),
 bed:point(-.424,-.439,pi2), book:point(.032,-.29,.53),
 east:point(.286,-.123), canvas:point(.645,-.112,.19),
 desk:point(.337,-.469,-2.7), mat:point(.366,.124),
 train:point(.36,.385,.96), window:point(-.62,.485,-1.54), toys:point(-.27,.562,.53)
};
const links='rug-west rug-landing rug-book rug-east rug-mat west-foot west-ball west-landing ball-window ball-toys window-toys landing-bed landing-book book-east east-canvas east-desk mat-east mat-train'.split(' ').map(x=>x.split('-'));
const distance=(a,b)=>hypot(b.x-a.x,b.z-a.z);
function path(from,to){
 const cost={[from]:0},prev={},todo=new Set(Object.keys(points));
 while(todo.size){
   let node;
   for(const n of todo)if(cost[n]<(cost[node]??Infinity))node=n;
   if(!node)throw Error('No walking route to '+to);
   todo.delete(node);if(node===to)break;
   for(const pair of links){
     if(!pair.includes(node))continue;
     const n=pair[0]===node?pair[1]:pair[0];
     const next=cost[node]+distance(points[node],points[n]);
     if(next<(cost[n]??Infinity)){prev[n]=node;cost[n]=next}
   }
 }
 const route=[];
 for(let n=to;n!==from;n=prev[n])route.unshift(n);
 return route;
}
export const activityNames={walk:'Explore',play:'Play ball',read:'Read',rest:'Lie down',slide:'Slide',home:'Back to rug'};
const levels=[[-.495,Y],[-.563,-.265],[-.624,-.199],[-.687,-.1285],[-.777,-.0605]];
const chute=[[-.774,-.034],[-.746,-.038],[-.726,-.046],[-.686,-.080],[-.646,-.113],[-.606,-.145],[-.566,-.177],[-.526,-.209],[-.486,-.239],[-.446,-.269],[-.406,-.299],[-.386,-.309],[-.366,-.315],[-.35,-.329],[-.31,-.333],[-.237,-.3275]];
function top(x){
 for(let i=1;i<chute.length;i++){
   const [x1,y1]=chute[i],[x0,y0]=chute[i-1];
   if(x<=x1)return lerp(y0,y1,(x-x0)/(x1-x0));
 }
 return -.3275;
}
export function routine(actor,anchor,env){
 const syncToys=toys(actor,anchor);
 const commands=[];
 let cursor='rug',planned={...points.rug},clock=0,active=null,elapsed=0;
 let activity='home',label='Saying hello',request='',paused=false,lastAuto='',lastWalk='';

 const add=(title,duration,run,options={})=>commands.push({title,duration,run,...options});
 function move(p,kind,t,q={},props={}){
   anchor.position.set(p.x,p.y,p.z);anchor.rotation.y=p.yaw;
   actor.move(kind,t,clock,q);
   syncToys(points.book,points.ball,props);
 }
 function rotate(angle,title='Looking around'){
   const a=planned,d=delta(a.yaw,angle);
   if(abs(d)<.026)return;
   const end={...a,yaw:a.yaw+d};
   add(title,.18+abs(d)*.245,(t,u)=>{
     const yaw=lerp(a.yaw,end.yaw,S(u,0,1));
     move({...a,yaw},'walk',t,{stride:2*PI*u,pace:.43*sin(PI*u),amplitude:.021,turn:.2*sin(d*.5)*sin(PI*u)});
   },{onFloor:true,end,destination:cursor});
   planned=end;
 }
 function walkTo(id){
   const dest=points[id];
   rotate(atan2(dest.x-planned.x,dest.z-planned.z),'Walking');
   const start=planned,end={...dest,yaw:start.yaw};
   const length=distance(start,end),steps=max(2,round(length/.081));
   add('Walking',length/.238+.18,(t,u)=>{
     const edge=.096,amount=u<edge?u*u/(2*edge):u>1-edge?1-edge-(1-u)**2/(2*edge):u-edge*.5;
     const v=amount/(1-edge),x=lerp(start.x,end.x,v),z=lerp(start.z,end.z,v);
     const pace=S(u,0,.104)*(1-S(u,.891,1));
     move({x,z,y:floor(x,z),yaw:start.yaw},'walk',t,{stride:PI*steps*v,pace,amplitude:length/(2*anchor.scale.x*steps),turn:.106*sin(1.58*t)});
   },{onFloor:true,end,destination:id});
   planned=end;cursor=id;
 }
 function travel(id){
   for(const v of path(cursor,id))walkTo(v);
   rotate(points[id].yaw);
   cursor=id;
 }
 function dwell(title,duration,look=0,gesture=false){
   const p=planned;
   add(title,duration,(t,u)=>{
     if(gesture){
       anchor.position.set(p.x,p.y,p.z);anchor.rotation.y=p.yaw;
       actor.pose('wave',t,clock*1000,false);syncToys(points.book,points.ball,{});
     }else move(p,'idle',t,{turn:.24*sin(t*1.72)*sin(u*PI),look:look*sin(PI*u)});
   },{onFloor:true,end:p,destination:cursor,interruptible:true});
 }
 function reading(){
   travel('book');const p=planned;
   add('Sitting down',1.5,(t,u)=>move(p,'sit',t,{fold:S(u,0,1)}));
   add('Reading',10.2,(t,u)=>{
     const hold=S(t,0,1.20)*(1-S(t,9,10.2));
     move(p,'read',t,{fold:1,hold},{read:hold,time:t});
   },{skipTo:9});
   add('Standing up',1.32,(t,u)=>move(p,'sit',t,{fold:1-S(u,0,1)}));
 }
 function play(){
   travel('ball');const p=planned;
   const cycle=1.64,rounds=4;
   function gather(t,u){
     const pick=S(u,0,.42)*(1-S(u,.55,1)),hold=S(u,.04,.43),play=S(u,.42,.66);
     move(p,'toss',t,{pick,hold},{play});
   }
   add('Picking up the ball',1.47,gather);
   add('Playing catch',rounds*cycle,(t,u)=>{
     const k=t%cycle,round=min(rounds-1,Math.floor(t/cycle));
     const duration=.59+.061*sin(round*2),v=MathUtils.clamp((k-.35)/duration,0,1);
     const flight=.5*9.81*duration*duration*v*(1-v);
     const reach=S(k,.08,.35)*(1-S(k,.35+duration,.65+duration));
     const look=S(k,.19,.5)*(1-S(k,.35+duration,.61+duration));
     move(p,'toss',t,{reach,look,hold:1},{play:1,reach,flight,spinAngle:PI*2*(round+v)});
   },{cycle});
   add('Putting the ball down',1.47,(t,u)=>gather(t,1-u));
 }
 function rest(){
   travel('bed');
   const outer=planned;
   const seat=point(-.548,-.448,pi2,-.265);
   const edge=point(-.615,-.50,.047,-.265);
   function intoBed(t,u){
     const fold=S(u,0,.84),along=S(u,.23,.998);
     const p=between(outer,seat,along);p.y=lerp(outer.y,seat.y,S(u,.18,.61));
     move(p,'sit',t,{fold,turn:-.22*sin(PI*u)});
   }
   function recline(t,u){
     const p=between(seat,edge,S(u,0,.68));
     move(p,'rest',t,{fold:1,lie:S(u,.43,1),turn:.12*u});
   }
   add('Getting into bed',1.48,intoBed);
   add('Lying down',2.27,recline);
   add('Resting',env.time==='Night'?13:7.5,(t,u)=>move(edge,'rest',t,{fold:1,lie:1,turn:.12+.09*sin(PI*u)}),{skipTo:Infinity});
   add('Waking up',2.24,(t,u)=>recline(t,1-u));
   add('Getting up',1.49,(t,u)=>intoBed(t,1-u));
 }
 function between(a,b,t){
   return {x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),z:lerp(a.z,b.z,t),yaw:a.yaw+delta(a.yaw,b.yaw)*t};
 }
 function slide(){
   travel('foot');
   for(let i=1;i<levels.length;i++){
     const a=planned,b=point(levels[i][0],a.z,-pi2,levels[i][1]);
     add('Climbing the stairs',.784,(t,u)=>{
       const advance=S(u,.12,.87),rise=S(u,.37,.88);
       const p=between(a,b,advance);p.y=lerp(a.y,b.y,rise);
       move(p,'climb',t,{step:{u,advance,rise,lead:i%2?1:-1,dz:(a.x-b.x)/anchor.scale.x,dy:(b.y-a.y)/anchor.scale.x}});
     });
     planned=b;
   }
   const start=planned,topSeat=point(-.765,-.248,pi2,top(-.765));
   add('Getting ready',2.4,(t,u)=>{
     const v=S(u,.21,.73);
     const p=between(start,topSeat,v);
     p.y=lerp(start.y,topSeat.y,S(u,.26,.49));
     p.yaw=-pi2-PI*.5*(S(u,.0,.26)+S(u,.673,.98));
     move(p,'walk',t,{stride:PI*3*v,amplitude:.105,pace:.96*sin(v*PI),turn:-.14*sin(u*PI)});
   });
   add('Sitting down',1.05,(t,u)=>{
     move(topSeat,'sit',t,{fold:S(u,0,1),turn:.085*u});
   });
   add('Sliding',1.65,(t,u)=>{
     // Build speed on the straight incline and coast into the run-out.
     const v=u<.68?u*u/.68:1-(1-u)**2/.32;
     const x=lerp(topSeat.x,points.landing.x,v);
     const grade=Math.atan2(top(x)-top(x+.115),.115)*S(u,0,.24)*(1-S(u,.76,.99));
     const p=point(x,-.248,pi2,top(x));
     move(p,'slide',t,{fold:1,grade,turn:.12*sin(u*PI)+.085*(1-S(u,0,.21))});
   });
   const end={...points.landing};planned=end;cursor='landing';
   add('Standing up',1.24,(t,u)=>move(end,'sit',t,{fold:1-S(u,0,1)}));
 }
 function schedule(task){
   activity=task;
   if(task==='walk'){
     const choices=['window','desk','canvas','train','toys'].filter(k=>k!==lastWalk);
     const id=lastWalk=choices[Math.floor(Math.random()*choices.length)];
     travel(id);dwell({desk:'At the desk',window:'Watching the weather',canvas:'Looking at the art',train:'Watching the train',toys:'Exploring the toys'}[id],3.7,id==='window'?-.18:.20);
   }else if(task==='play')play();
   else if(task==='read')reading();
   else if(task==='rest')rest();
   else if(task==='slide')slide();
   else{travel('rug');dwell('On the rug',2.6,0,true)}
 }
 let bag=['play','slide','read','walk','rest'];
 function autoPick(){
   if(!bag.length){
     bag=['walk','read','rest','slide','play'];
     for(let i=4;i>0;i--){let j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
     if(bag[0]===lastAuto)bag.push(bag.shift());
   }
   return lastAuto=bag.shift();
 }
 function startNext(){
   if(request&&active?.onFloor){
     commands.length=0;
     planned={...active.end};
     if(active.destination)cursor=active.destination;
   }
   if(!commands.length){
     schedule(request||autoPick());request='';
   }
   active=commands.shift();elapsed=0;
   if(request&&active.skipTo!=null){
     // An interrupted sit can stand back up without skipping into a held book.
     if(active.title==='Reading'&&commands.length)active=commands.shift();
     else elapsed=Math.min(active.duration,active.skipTo);
   }
   if(request&&active.cycle)elapsed=active.duration-active.cycle;
   label=active.title;
 }
 function update(dt){
   if(!active)startNext();
   const step=paused?0:dt;
   elapsed+=step;clock+=step;
   if(elapsed>=active.duration){
     const left=elapsed-active.duration;startNext();elapsed=Math.min(elapsed+left,active.duration);
   }
   active.run(elapsed,elapsed/active.duration);
 }
 function choose(task){
   if(!Object.hasOwn(activityNames,task))return;
   request=task;paused=false;
   if(active?.interruptible)elapsed=active.duration;
   if(active?.skipTo!=null){
     if(active.title==='Reading'&&elapsed<1.2)elapsed=active.duration-elapsed;
     else elapsed=Math.min(active.duration,max(elapsed,active.skipTo));
   }
   if(active?.cycle){
     // Finish the current throw, keeping its own launch speed and spin.
     active.duration=Math.min(active.duration,(1+Math.floor(elapsed/active.cycle))*active.cycle);
   }
 }
 dwell('Saying hello',2.65,0,true);update(0);
 return {update,choose,toggle(){paused=!paused},get paused(){return paused},get label(){return label},
  get task(){return activity},get requested(){return request},get phase(){return active.title},get time(){return clock}};
}
