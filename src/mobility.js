import {MathUtils} from 'three';
const {sin,cos,PI,acos,hypot,atan2,abs,max,min}=Math;
const {clamp,lerp}=MathUtils,blend=(x,a,b)=>MathUtils.smoothstep(x,a,b);
const upper=hypot(.21,.005),lower=hypot(.208,.017);
function legAngles(leg,hip,calf,ankle,pelvis){
 leg.thigh.rotation.x=hip-pelvis;
 leg.shin.rotation.x=calf-hip;
 leg.foot.rotation.x=ankle-calf;
}
// Two-link leg solve in the forward plane. Keep sole orientation independent
// from the shin. dz is relative to the scanned shoe, in metres.
function plant(leg,dz,dy,ankle){
 const y=.418-dy,z=dz-.022;
 const length=clamp(hypot(z,y),.016,upper+lower);
 const angle=atan2(-z,y);
 const cosA=clamp((length*length+upper*upper-lower*lower)/(2*length*upper),-1,1);
 const cosB=clamp((length*length+lower*lower-upper*upper)/(2*length*lower),-1,1);
 legAngles(leg,angle-acos(cosA)-atan2(.005,.210),angle+acos(cosB)-atan2(.017,.208),ankle,0);
}
export function moveBody(b,action,t,clock,q){
 const {pelvis,chest,neck,head,legs,hands,model,shadows,eyelid}=b;
 const {stride=0,pace=0,step,fold=0,lie=0,grade=0,reach=0,pick=0,hold=0,look=0,turn=0}=q;
 const breath=sin(clock*2.14),drift=sin(clock*1.29);
 let lean=0,tilt=0,pelvisAngle=0,headPitch=-.018,armAmount=1,bodyLift=0;
 let rotation=-.1*pace*sin(stride),roll=.019*pace*cos(stride);
 let side=.016*pace*cos(stride),forward=-.02;
 let height=.516;
 if(action==='walk'){
   // Stance traverses the ground linearly. The free foot passes it with a
   // rounded toe-off and a small heel lead before contact.
   const cycle=(stride+PI/2)/(2*PI);
   const amplitude=q.amplitude??.144;
   const drop=pace*(.012+.021*sin(stride)**2);
   height-=drop;lean=.048*pace;
   for(const s of [-1,1]){
     let phase=cycle+(s<0?.5:0);phase-=Math.floor(phase);
     const swing=phase<.5,v=swing?phase*2:phase*2-1;
     const footZ=(swing?-cos(v*PI):1-2*v)*amplitude*pace;
     const arch=swing?sin(v*PI):0;
     const footY=pace*.088*arch*(1.24-.46*v);
     const ankle=swing?pace*.34*sin(v*2*PI)*arch:0;
     plant(legs[s],footZ,footY+drop,ankle);
   }
   headPitch=.048*pace+.045*sin(clock*1.9);
   tilt=-.46*roll;
 }else if(action==='climb'){
   const {u,dz,dy,advance,rise,lead}=step;
   const dip=.048*sin(PI*u);
   height-=dip;side=.022*lead*sin(2*PI*u-PI)*sin(PI*u);
   for(const s of [-1,1]){
     const first=s===lead;
     const progress=first?blend(u,.13,.43):blend(u,.69,.998);
     const high=first?blend(u,.005,.25):blend(u,.45,.82);
     const lift=first?blend(u,.01,.23)*(1-blend(u,.24,.44)):blend(u,.58,.82)*(1-blend(u,.82,.998));
     plant(legs[s],(progress-advance)*dz,(high-rise)*dy+lift*.035+dip,.105*lift);
   }
   lean=.125*sin(u*PI);rotation=-lead*.11*sin(PI*u);
   headPitch=.17;armAmount=.63*sin(PI*u);
 }else if(fold>0||action==='sit'||action==='rest'||action==='slide'||action==='read'){
   // Tuck at the knees before extending the legs. Split rotation between
   // the pelvis and spine so the waistband keeps its silhouette.
   const curl=sin(PI*fold);
   const heelClearance=blend(fold,.76,1)*(.079+.183*grade);
   const hip=-1.709*fold**.66-.32*curl+grade-heelClearance;
   const shin=-1.298*fold**3+.61*curl+grade-heelClearance;
   const sole=-1.295*fold**3+grade;
   const contact=.006+.21*cos(hip)-.005*sin(hip)+.208*cos(shin)-.017*sin(shin)+.092*cos(sole)-.067*sin(sole);
   height=lerp(max(.095,contact),.094,blend(fold,.94,1));
   pelvisAngle=lerp(-.452*fold,-PI/2+.065,lie);
   height=lerp(height,.087,lie);
   for(const s of [-1,1]){
     legAngles(legs[s],lerp(hip,-1.66,lie),lerp(shin,-1.423,lie),lerp(sole,-1.35,lie),pelvisAngle);
   }
   lean=lerp(.20*curl+.08*fold-.29*grade,-1.24,lie);
   headPitch=lerp(.10*fold,.17,lie);
   armAmount=fold;
   if(action==='slide'){
     const ready=blend(t,0,.31)*(1-blend(t,1.16,1.65));
     lean-=.11*ready;headPitch+=.17*ready;roll=.05*ready*sin(8*t);
   }
   if(action==='read'){
     lean+=.096*hold;headPitch+=hold*(.48+.032*sin(t*3.6));
     rotation=.025*sin(1.6*t)*hold;armAmount=hold;
   }
   if(action==='rest'){rotation=.07*lie;headPitch+=.02*lie*breath}
 }else{
   if(action==='toss'){
     const bend=1.125*pick+.115*hold*(1-reach);
     const dip=.418*(1-cos(bend))+.012*sin(bend);
     height-=dip;
     pelvisAngle=.74*pick;
     for(const s of [-1,1])legAngles(legs[s],-bend,bend,0,pelvisAngle);
     lean=1.312*pick-.054*reach;
     headPitch=.13-.22*pick-.67*look;
     armAmount=hold;
   }else{
     for(const s of [-1,1])legAngles(legs[s],0,0,0,0);
     rotation=.044*drift;roll=.017*breath;
     headPitch=-.086+.025*sin(clock*1.53)+look;
   }
 }
 pelvis.position.set(side,height+bodyLift,forward);
 pelvis.rotation.x=pelvisAngle;
 chest.rotation.set(lean-pelvisAngle+.009*breath,rotation,roll);
 // Share deep nods with the lower neck without changing the gaze angle.
 const neckPitch=headPitch*(.12+.24*blend(abs(headPitch),.19,.54));
 neck.rotation.set(neckPitch,0,0);
 head.rotation.set(headPitch-neckPitch-.014*breath,turn+.044*drift+(action==='read'?.061*sin(t*2.62):0),tilt+.017*sin(clock*1.57));
 const phase=clock%3.85;
 eyelid.value=max(blend(phase,2.46,2.54)*(1-blend(phase,2.565,2.67)),blend(lie,.77,.96));
 model.morphTargetInfluences[0]=action==='slide'?fold*.89:action==='toss'?.12+.51*look:action==='read'?.12+.18*hold*breath:.19;
 hands.pose(action==='climb'?'walk':action,armAmount,t,clock,action==='climb'?{stride:step.lead*PI/2,pace:1}:q);
 shadows.update(0,0);
 shadows.parts[0].material.opacity=.28+fold*.14;
 shadows.parts[0].scale.y=.42+.54*fold;
 shadows.parts[0].position.z=-.025-.07*lie;
 for(const s of [-1,1]){
   const sh=shadows.parts[s===1?2:1];
   const foot=legs[s].foot;
   foot.updateWorldMatrix(true,false);
   sh.position.set(0,0,.061).applyMatrix4(foot.matrixWorld);
   sh.parent.worldToLocal(sh.position);
   sh.material.opacity=.67*(1-blend(sh.position.y,.093,.16))*(1-fold);
   sh.position.y=.001;
 }
}
