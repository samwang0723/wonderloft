import {guardSurface} from './surface.js';
import {collar} from './collar.js';
import {moveBody} from './mobility.js';
import * as T from 'three';
import {arms} from './arms.js';
import {blink} from './blink.js';

const smooth=(lo,hi,x)=>T.MathUtils.smoothstep(x,lo,hi);
const {sin,cos,abs,exp}=Math;
export const durations={wave:2.55,jump:1.6,think:3.25,run:3.82,smile:2.8,sad:2.86};

// Ease the scan's sharp corner where the underside of the chin meets the
// throat. Displace across the crease at fixed y+z, leaving the chin tip alone.
function softenThroat(p,n,j,x,y,z){
 const u=y+z-.985,rx=.036,ru=.024;
 const w=1-(x/rx)**2-(u/ru)**2;
 if(w<=0)return;
 const d=.0034*w*w;
 p[j+1]-=d*w;p[j+2]+=d*w;
 // Inverse transpose of the shear preserves the smoothed scan normals.
 const k=6*d*(n[j+2]-n[j+1]);
 n[j]+=k*x/(rx*rx);
 n[j+1]+=k*u/(ru*ru);n[j+2]+=k*u/(ru*ru);
 const len=Math.hypot(n[j],n[j+1],n[j+2]);
 n[j]/=len;n[j+1]/=len;n[j+2]/=len;
}

// The scan's axes are the bind axes, in metres. All pivots are expressed in that space.
export function actor(source,anchor){
 const geometry=source.geometry,mat=source.material;
 collar(geometry,mat);
 mat.normalScale.multiplyScalar(.47);mat.map.anisotropy=4;mat.metalness=0;
 mat.side=T.FrontSide;
 const eyelid=blink(mat);
 guardSurface(mat,.59);
 const bones=[];
 function make(parent,x,y,z){
   const bone=new T.Bone();
   bone.userData.index=bones.length;
   bone.userData.rest=new T.Vector3(x,y,z);
   bone.position.copy(bone.userData.rest);
   if(parent){parent.add(bone);bone.position.sub(parent.userData.rest)}
   bones.push(bone);
   return bone;
 }
 const pelvis=make(null,0,.516,-.020),chest=make(pelvis,0,.72,-.017),neck=make(chest,0,.947,-.034),head=make(neck,0,.993,-.020);
 const hands=arms(make,chest),legs={};
 for(const s of [-1,1]){
   const thigh=make(pelvis,s*.069,.51,-.018),shin=make(thigh,s*.09,.3,-.023),foot=make(shin,s*.124,.092,-.04);
   legs[s]={thigh,shin,foot};
 }
 const p=geometry.attributes.position.array,n=p.length/3;
 const indices=new Uint8Array(n*4),weights=new Float32Array(n*4);
 const smile=new Float32Array(n*3);
 function assign(i,boneA,boneB=boneA,t=0){
   const j=i*4;
   indices[j]=boneA.userData.index;indices[j+1]=boneB.userData.index;
   weights[j]=1-t;weights[j+1]=t;
 }
 for(let i=0,j=0;i<n;i++,j+=3){
   const x=p[j],y=p[j+1],z=p[j+2];
   if(y>.975&&y<1.055&&z>.040){
     const rise=exp(-(((abs(x)-.024)/.016)**2+((y-1.0062)/.014)**2))*smooth(.04,.066,z);
     const cheek=exp(-(((abs(x)-.046)/.019)**2+((y-1.032)/.012)**2))*smooth(.04,.066,z);
     smile[j]=T.MathUtils.clamp(x/.009,-1,1)*.0027*rise;
     smile[j+1]=.0048*rise+.0021*cheek;smile[j+2]=-.00095*rise+.0011*cheek;
   }
   if(hands.weight(i,x,y,z,assign))continue;
   if(y>.935&&y<.990&&z>0)softenThroat(p,geometry.attributes.normal.array,j,x,y,z);
   if(y>=.913){
     // The collar sits higher at the back. Spread compression over the
     // nape while keeping the collar on the chest/neck pair.
     const join=.962-.012*smooth(-.030,.015,z);
     if(y<join)assign(i,chest,neck,smooth(.913,join,y));
     else{
       const nape=1-smooth(-.060,-.010,z);
       const skull=smooth(.968-.006*nape,.992+.016*nape,y);
       // The chin and throat share a height on the scan. Curve the weight
       // boundary towards the ears so the entire jaw follows the skull.
       const jaw=smooth(.003,.060,z+9*x*x)*smooth(join,.965,y);
       assign(i,neck,head,skull+(1-skull)*jaw);
     }
   }else if(y>=.56)assign(i,pelvis,chest,smooth(.56,.79,y));
   else{
     const {thigh,shin,foot}=legs[x<0?-1:1];
     if(y>.37)assign(i,pelvis,thigh,(1-smooth(.407,.548,y))*smooth(0,.052,abs(x)));
     else if(y>.18)assign(i,shin,thigh,smooth(.244,.356,y));
     else assign(i,foot,shin,smooth(.095,.158,y));
   }
 }
 geometry.setAttribute('skinIndex',new T.BufferAttribute(indices,4));
 geometry.setAttribute('skinWeight',new T.BufferAttribute(weights,4));
 geometry.morphTargetsRelative=true;geometry.morphAttributes.position=[new T.BufferAttribute(smile,3)];
 const model=new T.SkinnedMesh(geometry,mat);
 model.name='Apprentice';model.userData.actor=true;model.frustumCulled=false;
 model.add(pelvis);model.bind(new T.Skeleton(bones));
 model.receiveShadow=true;
 anchor.scale.setScalar(.267);anchor.rotation.y=.927;
 anchor.add(model);
 const shadows=contactShadows(anchor);
 const body={pelvis,chest,neck,head,legs,hands,model,shadows,eyelid};
 function move(action,t,clock,q){moveBody(body,action,t,clock,q)}
 let current='idle',start=0,still=false;
 function pose(action='idle',t=0,clock=0,stillFrame=false){
   pelvis.rotation.x=0;
   const u=clock*.001,breath=stillFrame?0:sin(u*2.22),sway=stillFrame?0:sin(u*1.47);
   const duration=durations[action]||1;
   let a=action==='idle'?0:smooth(0,.49,t)*(1-smooth(duration-.55,duration,t));
   const run=action==='run'?a:0,think=action==='think'?a:0,wave=action==='wave'?a:0;
   const happy=action==='smile'?a:0,sad=action==='sad'?a:0;
   const cycle=t*10;
   let lift=0,bend=0;
   if(action==='jump'){
     const takeoff=.52,flight=.412,v=(t-takeoff)/flight;
     lift=v>0&&v<1?.5*9.81*flight*flight*v*(1-v):0;
     bend=.61*smooth(.015,.34,t)*(1-smooth(.34,takeoff,t))+.45*smooth(.932,1.085,t)*(1-smooth(1.085,1.53,t));
     a=1.14*smooth(.31,.67,t)*(1-smooth(.76,1.16,t))-.55*bend;
   }
   const blinkPhase=(u+.08)%3.8;
   eyelid.value=Math.max(stillFrame?0:smooth(2.55,2.632,blinkPhase)*(1-smooth(2.639,2.755,blinkPhase)),sad*.76);
   model.morphTargetInfluences[0]=happy+.63*wave+.26*run-.84*sad;
   // Counter-rotate the ankle so the support sole remains parallel to the rug.
   let minY=Infinity;
   for(const s of [-1,1]){
     const {thigh,shin,foot}=legs[s];
     const f=s*sin(cycle);
     const hip=-bend-.13*(lift/.208)-run*(.46*f+.29);
     const calf=bend+.23*(lift/.208)+run*(.14-.39*f+.52*Math.max(0,-s*cos(cycle)));
     thigh.rotation.x=hip;shin.rotation.x=calf-hip;foot.rotation.x=-calf;
     const dy=.210*(1-cos(hip))+.005*sin(hip)+.208*(1-cos(calf))+.017*sin(calf);
     minY=Math.min(minY,dy);
   }
   const footFall=.030*(1-abs(cos(cycle)))*run;
   pelvis.position.set(.008*run*cos(cycle),.516+lift-minY+footFall,-.020+.012*bend);
   chest.rotation.set(.011+breath*.009+.46*bend+.125*run+.105*sad-.025*happy,-.115*run*sin(cycle)+.016*sway,-.016*sway+.05*wave-.036*think);
   neck.rotation.set(-.015-.12*bend,0,0);
   head.rotation.set(-.152+.181*think+.175*sad-.085*run+.035*happy*sin(t*7)-.015*breath,-.04+.042*sway+.075*think+.035*wave,-.018-.056*think-.118*wave+.093*happy+.063*sad);
   hands.pose(action,a,t,stillFrame?0:u,{});
   shadows.update(lift,run);
 }
 function play(action,now,reduced){
   current=action;start=now;still=reduced;
   if(still)pose(action,action==='jump'?.72:action==='run'?.78:1.22,0,true);
   else pose(action,0,now);
 }
 function update(now){
   if(still)return false;
   const t=(now-start)*.001;
   if(t>=durations[current])current='idle';
   pose(current,t,now);
   return current!=='idle';
 }
 pose('idle',0,0,true);
 return {model,move,chest,head,eyelid,shadows:shadows.parts,pose,play,update,get action(){return current},get still(){return still}};
}
function contactShadows(parent){
 const c=document.createElement('canvas');c.width=c.height=256;
 const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(128,128,0,128,128,128);
 for(const [r,v] of [[0,.95],[.36,.81],[.68,.28],[1,0]])grad.addColorStop(r,'rgba(49,23,14,'+v+')');
 ctx.fillStyle=grad;ctx.fillRect(0,0,256,256);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 const parts=[];
 for(const s of [0,-1,1]){
   const part=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map}));
   part.rotation.x=-Math.PI/2;part.position.set(.124*s,.001,s?.023:-.028);
   part.scale.set(s?.157:.74,s?.275:.42,1);part.userData.shadowPatch=true;
   parent.add(part);parts.push(part);
 }
 return {parts,update(lift,run){
   parts[0].scale.y=.42;parts[0].position.z=-.028;
   parts[1].position.set(-.124,.001,.023);parts[2].position.set(.124,.001,.023);
   parts[0].material.opacity=.33-lift*.84;
   for(let i=1;i<=2;i++)parts[i].material.opacity=.69*(1-smooth(0,.07,lift))*(1-run*.85);
 }};
}
