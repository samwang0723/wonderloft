import {chute} from './chute.js';
import {walls} from './walls.js';
import {oakGrain,staircase} from './staircase.js';
import {artCorner} from './art-corner.js';
import {loftBeams} from './loft-beams.js';
import {climbing} from './climbing.js';
import {nursery} from './nursery.js';
import {bunk,fitCovers} from './bunk.js';
import {study} from './study.js';
import {playmat} from './playmat.js';
import {installFinishes} from './finishes.js';
import {installOak} from './parquet.js';
import {guardSurface} from './surface.js';
import {clearance} from './clearance.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {createTrain} from './train.js';
import {occlusion} from './ao.js';
const PI=Math.PI;
const vec=(...p)=>new T.Vector3(...p);
function texture(n,m,paint){
 const c=document.createElement('canvas');c.width=n;c.height=m;
 paint(c.getContext('2d'),n,m);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
}
function rug(){
 // The original texture has a missing wedge at the desk end of the round mat.
 // A reversible woven top covers it, preserving its silhouette and the source.
 return texture(1536,1536,(c,n)=>{
  c.translate(n/2,n/2);c.fillStyle='#c49d72';c.fillRect(-n/2,-n/2,n,n);
  let seed=9;const rand=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let j=0;j<94;j++){
    let r=j*8.25+2;
    c.lineWidth=8.5;c.strokeStyle=(j>=90||j===79||j===77||j===67||j===14||j===17)?'#784832':j>=69&&j<=76?'#b27642':j===89||j===80||j===68||j===66?'#fff1cd':j%5===0?'#d6ab72':'#ebc990';
    c.beginPath();c.arc(0,0,r,0,2*PI);c.stroke();
    const steps=Math.ceil(PI*2*r/6);
    for(let i=0;i<steps;i++){
      let a=PI*2*i/steps,b=Math.cos(a),d=Math.sin(a);
      let t=j%2===0?1:-1;
      for(let k=0;k<2;k++){
        c.lineWidth=k===0?3.5:2.2;
        c.strokeStyle=k===0?'rgba(66,30,0,'+(.16+.23*rand())+')':'rgba(255,249,220,'+(.22+.3*rand())+')';
        c.beginPath();c.moveTo((r-4)*b+(-k+3*t)*d,(r-4)*d+(k-3*t)*b);c.lineTo((r+4)*b+(-k-3*t)*d,(r+4)*d+(k+3*t)*b);c.stroke();
      }
    }
  }
  for(let i=0;i<40;i++){
    c.rotate(PI/20);c.beginPath();c.moveTo(574,0);c.lineTo(598,-28);c.lineTo(622,0);c.lineTo(598,28);c.closePath();c.strokeStyle='#fff1cbad';c.lineWidth=8;c.stroke()
  }
 })
}
function screenArt(){
 return texture(384,216,(c,w,h)=>{
  let grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#153981');grad.addColorStop(1,'#83ccf2');c.fillStyle=grad;c.fillRect(0,0,w,h);
  c.fillStyle='#fffddf';for(let i=0;i<21;i++)c.fillRect((i*83)%w,(i*43)%130,3+(i%5),3+(i%5));
  c.fillStyle='#ffdf5c';c.translate(w/2,96);c.beginPath();for(let i=0;i<10;i++){let r=i%2?32:66;c.lineTo(Math.sin(i*PI/5)*r,-Math.cos(i*PI/5)*r)}c.closePath();c.fill();c.fillStyle='#624621';c.fillRect(-16,-7,7,13);c.fillRect(10,-7,7,13);c.translate(-w/2,-96);
  for(let j=0;j<2;j++){c.fillStyle=['#5e7ede','#4ac7b5'][j];for(let i=0;i<=w;i+=4){let h=42+23*Math.sin(i*.02+j*2)-18*j;c.fillRect(i,216-h,5,h)}}
 })
}
export function interior(room,scene){
 const geo=room.geometry,mat=room.material;
 room.name='Wonderland loft';room.receiveShadow=true;room.castShadow=true;
 clearance(geo);
 fitCovers(geo);
 mat.map.anisotropy=8;mat.normalScale.set(.5,.5);
 const beam={value:1},slope={value:.64},sunColor={value:new T.Color('#ffdea1')};
 const roomLight=sh=>{
  Object.assign(sh.uniforms,{beam,slope,sunColor});
  sh.vertexShader='attribute float ao; varying float vSoft; varying vec3 vAt;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSoft = ao; vAt = (modelMatrix * vec4(position, 1.0)).xyz;');
  sh.fragmentShader='uniform float beam,slope; uniform vec3 sunColor;varying float vSoft;varying vec3 vAt;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',`
   float d = vAt.x + .89;
   float h = vAt.y + slope*d;
   float w = vAt.z + .28*d;
   float fw = smoothstep(.0,.038,min(min(w-.17,.60-w), min(h+.11,.24-h)));
   vec2 bar = abs(fract(vec2((w-.419)/.08,(h+.019)/.087))-.5);
   fw *= 1.0-.8*smoothstep(.31,.49,max(bar.x,bar.y));
   fw *= smoothstep(-.02,.07,d)*max(0.0,1.0-.39*d);
   float facing = max(dot(normal, normalize(mat3(viewMatrix)*vec3(-1.,slope,.28))),0.0);
   outgoingLight += diffuseColor.rgb*sunColor*beam*fw*(.35+1.55*facing);
   float windowDistance = length((vAt-vec3(-.87,.05,.39))*vec3(1.,.85,1.1));
   float bounce = 1.-smoothstep(.14,1.48,windowDistance);
   outgoingLight *= mix(.16,1.0,pow(vSoft,1.84))*(1.+.25*bounce*min(beam,1.));
   float l = dot(outgoingLight, vec3(.25,.65,.10));
   outgoingLight = max(vec3(0),mix(vec3(l),outgoingLight,1.13));
   outgoingLight = min(vec3(.82), outgoingLight) + .18*(1.-exp(-max(vec3(0.),outgoingLight-.82)*5.56));
   #include <opaque_fragment>`);
 };
 mat.onBeforeCompile=roomLight;
 scene.add(room);
 const props=new T.Group();scene.add(props);
 playmat(props);
 bunk(props);
 walls(props);
 const oak=oakGrain();
 staircase(props,room,oak);
 const strip=artCorner(props,room.geometry,oak);
 chute(props,room);
 loftBeams(props,room);
 climbing(props);
 nursery(props,room);
 installFinishes(mat,geo);
 const oakBoards=installOak(mat,geo);
 guardSurface(mat,.48);
 function mesh(g,m,x,y,z){
  let obj=new T.Mesh(g,m);obj.position.set(x,y,z);obj.receiveShadow=true;
  props.add(obj);return obj;
 }
 const painted=(color)=>new T.MeshStandardMaterial({color,roughness:.8});
 function box(x,y,z,w,h,d,col,r=.005){
  return mesh(new RoundedBoxGeometry(w,h,d,3,r),painted(col),x,y,z);
 }
 // Flush joinery around the scanned cut edges.
 box(.004,-.391,.007,1.927,.079,1.756,0xfff3e7,.019);
 box(.004,-.416,.007,1.891,.055,1.72,0xc99260,.015);
 box(-.899,-.002,.862,.095,.786,.026,0xfff8f0,.009);
 box(.944,-.002,-.818,.028,.786,.094,0xfff8f0,.009);
 box(.028,-.353,.862,1.863,.055,.026,0xfff6e8,.005);
 box(.948,-.359,.020,.023,.043,1.704,0xfff6e8,.005);
 const carpet=mesh(new T.CircleGeometry(.263,160),new T.MeshStandardMaterial({map:rug(),roughness:.98}),-.092,-.3277,-.193);
 carpet.rotation.x=-PI/2;
 const monitor=mesh(new T.PlaneGeometry(.088,.048),new T.MeshBasicMaterial({map:screenArt()}),.2105,-.1204,-.7441);monitor.rotation.x=-.291;
 // Anchor the festoons to the gable and to the side of the upper bunk.
 const bulbs=[],wire=painted(0x80593b),warm=new T.MeshStandardMaterial({color:0xf3d7a2,roughness:.42});
 function bulb(p,r){
  const b=mesh(new T.SphereGeometry(r,14,10),warm,...p);bulbs.push(b);
 }
 function garland(points,sag,count){
  for(let j=1;j<points.length;j++){
    const a=vec(...points[j-1]),b=vec(...points[j]);
    const curve=new T.QuadraticBezierCurve3(a,a.clone().lerp(b,.5).add(vec(0,-sag*2,0)),b);
    mesh(new T.TubeGeometry(curve,28,.00165,6,false),wire,0,0,0);
    for(let k=0;k<count;k++){
     const p=curve.getPoint((k+.5)/count);p.y-=.008;
     bulb(p.toArray(),.009);
    }
  }
 }
 garland([[-.846,.233,-.324],[-.520,.233,-.324]],.067,7);
 garland([[-.504,.124,-.347],[-.504,.124,-.543],[-.504,.124,-.737]],.033,5);
 const hemi=new T.HemisphereLight(),key=new T.DirectionalLight(),fill=new T.DirectionalLight();
 key.position.set(2.2,4.6,2.7);fill.position.set(-3,2,.9);scene.add(hemi,key,fill);
 key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{near:2,far:9,top:1.48,bottom:-1.48,left:-1.52,right:1.52});key.shadow.camera.updateProjectionMatrix();key.shadow.normalBias=.002;key.shadow.bias=-.0003;key.shadow.radius=3;key.shadow.intensity=.68;
 const lights=[];
 function point(color,xyz,radius,amount,type){
   let light=new T.PointLight(color,0,radius,2);light.position.set(...xyz);light.userData={amount,type};lights.push(light);scene.add(light);return light;
 }
 point(0xffc169,[.147,-.063,-.704],.52,.054,'lamp');
 point(0xffbb67,[-.652,.178,-.436],.62,.084,'bed');
 // Warm spill from the gable lights reaches the landing, fading down the treads.
 point(0xffc786,[-.649,.135,-.263],.515,.017,'bed');
 point(0xffb862,[-.585,-.087,-.43],.48,.041,'bed');
 point(0xffbe6a,[.657,-.202,.277],.59,.097,'tent');
 point(0xffc783,[.635,-.209,.417],.41,.024,'tent');
 point(0x7bd3ff,[.21,-.095,-.683],.25,.007,'laptop');
 point(0xffce8e,[.09,.265,.098],1.48,.55,'main');
 // Warm reflected light reaches the outward-facing sides at the cutaway.
 point(0xffd2a0,[1.052,.023,-.212],.72,.148,'main');
 const lampbulb=mesh(new T.SphereGeometry(.012,18,12),new T.MeshBasicMaterial({color:0xfff3b2}),.138,-.052,-.699);
 study(props,monitor,lampbulb);
 const glow=texture(128,128,c=>{let a=c.createRadialGradient(64,64,0,64,64,64);for(const [n,v] of [[0,1],[.11,.78],[.24,.4],[.5,.13],[1,0]])a.addColorStop(n,'rgba(255,255,255,'+v+')');c.fillStyle=a;c.fillRect(0,0,128,128)});
 const halos=[];
 function halo(p,r,opacity,type,color=0xffb143){
  let o=new T.Sprite(new T.SpriteMaterial({map:glow,color,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  o.position.set(...p);o.scale.set(r,r,1);o.userData={opacity,type};halos.push(o);props.add(o)
 }
 halo([.146,-.058,-.692],.215,.80,'lamp');halo([.679,-.206,.388],.39,.56,'tent');
 halo([.217,-.112,-.723],.13,.23,'laptop',0x71d9ff);
 for(const b of bulbs)halo(b.position.toArray(),.088,.78,'bed');
 // Bind the window light and the room's occlusion field to static additions.
 // Leave emissive surfaces, sprites and moving train parts independent.
 props.updateMatrixWorld(true);
 const details=[];
 props.traverse(o=>{
  if(!o.isMesh||!o.material.isMeshStandardMaterial)return;
  o.material.onBeforeCompile=roomLight;
  const g=o.geometry;
  if(g.attributes.ao)return;
  const p=g.attributes.position.clone().applyMatrix4(o.matrixWorld).array;
  const n=g.attributes.normal.clone().applyNormalMatrix(new T.Matrix3().getNormalMatrix(o.matrixWorld)).array;
  const ao=new Float32Array(p.length/3);
  g.setAttribute('ao',new T.BufferAttribute(ao,1));details.push({p,n,ao});
 });
 installOak(strip,geo,oakBoards);
 const ao=occlusion(geo.attributes.position.array,geo.attributes.normal.array,geo.index.array,details);
 geo.setAttribute('ao',new T.BufferAttribute(ao,1));details.length=0;
 const train=createTrain(room,scene);
 if(room.geometry.index.count/3+scene.getObjectByName('Wooden railway').children.slice(1,5).reduce((s,m)=>s+m.geometry.index.count/3,0)!==2054742)throw Error('Train geometry mismatch.');
 const anchor=new T.Group();anchor.name='Character anchor';anchor.position.set(-.12,-.3275,-.08);scene.add(anchor);
 function sync(state){
  let night=state.time==='Night',golden=state.time==='Sunset';
  let cover={Clear:1,Cloudy:.53,Rain:.23,Snow:.45}[state.weather];
  hemi.color.set(night?0x93acff:golden?0xffddde:0xf5f9ff);
  hemi.groundColor.set(night?0x8271ad:golden?0xff9c84:0xffe6d4);
  hemi.intensity=night?.59:golden?1.23:1.59;
  key.color.set(night?0xb1c7ff:golden?0xffbb78:0xffeed5);
  key.intensity=night?.39:golden?1.63*cover:1.88*cover;
  fill.color.set(night?0x7caaff:golden?0xffac6e:0xfff6eb);
  fill.intensity=night?.33:golden?.83:1.29*cover;
  lights.forEach(l=>{let {type,amount}=l.userData;l.intensity=amount*(type==='main'?(night?1:golden?.27:0):state[type]?1:0)});
  halos.forEach(l=>{l.visible=!!state[l.userData.type];l.material.opacity=l.userData.opacity});
  warm.color.set(state.bed?0xfff6b9:0xf4dcb5);
  warm.emissive.set(state.bed?0xffce67:0);warm.emissiveIntensity=1.25;
  monitor.visible=state.laptop;lampbulb.visible=state.lamp;
  slope.value=golden?.414:.66;beam.value=(night?.25:golden?2.01:1.61)*cover**2;
  sunColor.value.set(night?0x95b7ff:golden?0xffaa53:0xffe6a6);
 }
 return {sync,train,anchor,lighting:{monitor,lampbulb,hemi,key,fill,beam,slope,sunColor,lights,halos}};
}
