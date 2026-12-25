import {beech,carriage,marbles} from './rail-detail.js';
import * as THREE from 'three';

// Measured centreline in the native bedroom coordinate system. The two bends
// in the scan are asymmetric: the right turn flattens toward the front.
function buildLoop() {
  const points = [
    [.698,.6919],[.649,.6919],[.595,.6919],[.541,.6919],[.489,.6918],
    [.449,.6844],[.414,.6615],[.3915,.626],[.3837,.585],
    [.3916,.5445],[.414,.5107],[.449,.4873],[.489,.4794],
    [.532,.4792],[.585,.4792],[.643,.4793],[.681,.4806],
    [.718,.492],[.754,.514],[.779,.539],[.796,.57],
    [.803,.600],[.801,.632],[.79,.657],[.768,.676],[.735,.6885],
  ].map(([x,z]) => new THREE.Vector3(x,0,z));
  const curve = new THREE.CatmullRomCurve3(points,true);
  curve.arcLengthDivisions = 1024;
  curve.updateArcLengths();
  const length = curve.getLength(), segments = 512;
  const path = curve.getSpacedPoints(segments);
  const step = length / segments;
  function sample(s, out) {
    const f = ((s % length + length) % length) / step;
    const i = Math.min(segments-1, Math.floor(f));
    return out.lerpVectors(path[i],path[i+1],f-i);
  }
  function nearest(x,z) {
    const p = new THREE.Vector3(x,0,z), u = new THREE.Vector3();
    let best = Infinity, result = 0;
    for (let i=0;i<segments;i++) {
      u.subVectors(path[i+1],path[i]);
      const t = THREE.MathUtils.clamp(((x-path[i].x)*u.x+(z-path[i].z)*u.z)/u.lengthSq(),0,1);
      const d = u.multiplyScalar(t).add(path[i]).distanceToSquared(p);
      if (d < best) { best = d; result = (i+t)*step; }
    }
    return result;
  }
  return {sample, nearest, length};
}

// The wheels are welded into the rails in the original mesh. Fill the
// exposed areas with a continuous double-grooved wooden track cap.
function trackCap(loop) {
  const positions=[], uvs=[], indices=[];
  const profile = [
    [-.0145,-.3334,0x946948],[-.0145,-.33045,0xbc9068],
    [-.0138,-.33027,0xe1b98d],[-.0131,-.33027,0xd3ab80],
    [-.0126,-.33056,0x896641],[-.0099,-.33056,0x886344],
    [-.0094,-.33027,0xe2b988],[.0094,-.33027,0xe2b988],
    [.0099,-.33056,0x886344],[.0126,-.33056,0x896641],
    [.0131,-.33027,0xd3ab80],[.0138,-.33027,0xe1b98d],
    [.0145,-.33045,0xbc9068],[.0145,-.3334,0x946948],
  ].map(([w,h,c])=>[w,h,new THREE.Color(c)]);
  // Include the vertical side walls in the cross-track UV arc length.
  // The centre spans most of the profile and needs proportionate texels.
  let arc=0;
  for(let j=0;j<profile.length;j++){
    const [x,y]=profile[j],prev=profile[j-1];
    if(prev)arc+=Math.hypot(x-prev[0],y-prev[1]);
    profile[j].push(arc);
  }
  for(const point of profile)point[3]/=arc;
  const p = new THREE.Vector3(), t = new THREE.Vector3(), q = new THREE.Vector3();
  const steps = 280, width = profile.length;
  for(let i=0;i<=steps;i++) {
    const s = loop.length * i / steps;
    loop.sample(s,p);
    loop.sample(s+.002,t).sub(loop.sample(s-.002,q)).normalize();
    for(let j=0;j<width;j++) {
      const [w,h] = profile[j];
      positions.push(p.x - t.z*w,h+.00044,p.z + t.x*w);
      uvs.push(profile[j][3],i/steps);
      if(i<steps&&j+1<width) {
        const a=i*width+j,b=a+width;
        indices.push(a,a+1,b,b,a+1,b+1);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  g.setIndex(indices);
  g.computeVertexNormals();
  const cap = new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:beech(profile),roughness:.63}));
  cap.name='Beech rail inlay';
  cap.receiveShadow = true;
  return cap;
}

function extractCars(mesh) {
  const g = mesh.geometry;
  const idx = g.index.array, p = g.attributes.position.array;
  const bins = [[],[],[],[]];
  let keep=0;
  // Fast reject on first vertex, then classify only the candidate faces.
  // Existing position, normal, tangent, UV and AO buffers remain untouched.
  for(let i=0;i<idx.length;i+=3) {
    const a=idx[i]*3;
    if(p[a+1]<-.308 && p[a+1]>-.3354 && p[a]>.53 && p[a]<.717 &&
       p[a+2]>.455 && p[a+2]<.713) {
      const b=idx[i+1]*3,c=idx[i+2]*3;
      if(p[a+1]+p[b+1]+p[c+1]>-.33042*3) {
        const x=(p[a]+p[b]+p[c])/3,z=(p[a+2]+p[b+2]+p[c+2])/3;
        const car = z>.675 && z<.708 && x>.538 && x<.712 ?
          (x<.5996 ? 0 : x<.6503 ? 1 : 2) :
          z>.46 && z<.496 && x>.575 && x<.651 ? 3 : -1;
        if (car>=0) {
          bins[car].push(idx[i],idx[i+1],idx[i+2]);
          continue;
        }
      }
    }
    if(keep!==i) {
      idx[keep]=idx[i]; idx[keep+1]=idx[i+1]; idx[keep+2]=idx[i+2];
    }
    keep+=3;
  }
  g.setIndex(new THREE.BufferAttribute(idx.subarray(0,keep),1));
  return bins.map((faces,i)=>{
    const piece = new THREE.BufferGeometry();
    for (const [key,attribute] of Object.entries(g.attributes)) piece.setAttribute(key,attribute);
    piece.setIndex(faces);
    // Shared attributes span the full room. Bound only the piece for culling.
    const box = new THREE.Box3(), v = new THREE.Vector3();
    for(const id of faces) box.expandByPoint(v.fromArray(p,3*id));
    piece.boundingBox = box;
    piece.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const car = new THREE.Mesh(piece, new THREE.MeshStandardMaterial({color:0x383537,roughness:.61}));
    car.name=['Red engine','Gold coach','Rose coach','Blue engine'][i];
    car.castShadow=mesh.castShadow;
    car.receiveShadow=mesh.receiveShadow;
    return car;
  });
}

export function createTrain(roomMesh,scene) {
  const loop=buildLoop(), actors=extractCars(roomMesh);
  const train = new THREE.Group();
  train.name='Wooden railway';
  train.add(trackCap(loop),...actors);
  scene.add(train,marbles());
  // A small inset lets the soft scan edges sit within the chassis. Preserve
  // every triangle in the original shared buffer and rotate about its axle.
  const cars = actors.map((mesh,i)=>{
    const x=[.571,.625,.678,.613][i],z=i===3 ? .4786 : .69165;
    const shell=carriage(i,x,z);
    train.add(shell);
    const core=new THREE.Vector3(.2*x,-.320*.26,.37*z);
    mesh.scale.set(.8,.74,.63);mesh.position.copy(core);
    return {mesh,shell,core,x,z,start:loop.nearest(x,z),flipped:i===3};
  });
  // A rounded pivot sits behind each pair of cut faces. It remains covered
  // on a straight and fills the small wedge as the two coach ends diverge.
  const pivots = new THREE.InstancedMesh(new THREE.SphereGeometry(.0063,20,10),
    new THREE.MeshStandardMaterial({color:0x8c462b,roughness:.71}),2);
  pivots.name='Carriage couplers';
  pivots.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  pivots.frustumCulled=false;
  train.add(pivots);
  const pivotMatrix = new THREE.Matrix4().makeScale(1,.57,1);
  const centre = new THREE.Vector3(), ahead = new THREE.Vector3(), behind = new THREE.Vector3();
  const engine = new THREE.Vector3(cars[0].x,-.314,cars[0].z);
  const stack = new THREE.Vector3(), puffTransform=new THREE.Object3D();
  // A soft opacity falloff towards the silhouette makes the steam dissolve
  // without a hard bead around each puff, even at the closest zoom.
  const steam=new THREE.MeshBasicMaterial({color:0xfff9ed,transparent:true,opacity:.52,depthWrite:false});
  steam.onBeforeCompile=shader=>{
    shader.vertexShader='varying float facing;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\nfacing = abs((normalMatrix * normal).z);');
    shader.fragmentShader='varying float facing;\n'+shader.fragmentShader.replace(
      '#include <opaque_fragment>', 'diffuseColor.a *= pow(facing, 4.0);\n#include <opaque_fragment>');
  };
  const smoke = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,3),steam,6);
  smoke.name='Little steam clouds';
  smoke.frustumCulled=false;
  smoke.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  smoke.count=0;
  train.add(smoke);
  const puffs = Array.from({length:6},()=>({p:new THREE.Vector3(),age:1}));
  let running=false,speed=0,distance=0,timer=0,next=0;
  function place() {
    for(const car of cars) {
      const s=car.start+distance;
      loop.sample(s,centre);
      // Use a chord between the axles so the three coaches turn separately
      // while their bodies stay rigid even in the tightest bend.
      loop.sample(s+.021,ahead).sub(loop.sample(s-.021,behind)).normalize();
      const c = car.flipped ? ahead.x : -ahead.x;
      const sn = car.flipped ? -ahead.z : ahead.z;
      car.mesh.rotation.y=Math.atan2(sn,c);
      car.mesh.position.set(centre.x-c*car.x-sn*car.z,0,centre.z+sn*car.x-c*car.z);
      car.shell.position.copy(car.mesh.position);
      car.shell.quaternion.copy(car.mesh.quaternion);
      car.mesh.position.add(behind.copy(car.core).applyQuaternion(car.mesh.quaternion));
      if(car===cars[0]) {
        engine.copy(centre); engine.y=-.314;
        stack.copy(engine).addScaledVector(ahead,.012); stack.y+=.014;
      }
    }
    couple();
  }
  function couple() {
    for(let i=0;i<2;i++) {
      const x = i===0 ? .5996 : .6503;
      const a=cars[i].shell, b=cars[i+1].shell;
      centre.set(x,-.325,.69165).applyQuaternion(a.quaternion).add(a.position);
      behind.set(x,-.325,.69165).applyQuaternion(b.quaternion).add(b.position);
      pivots.setMatrixAt(i,pivotMatrix.setPosition(centre.lerp(behind,.5)));
    }
    pivots.instanceMatrix.needsUpdate=true;
  }
  couple();
  function update(dtSeconds) {
    if(!running && !speed && !smoke.count) return false;
    const dt=THREE.MathUtils.clamp(dtSeconds,0,.12);
    const target=running ? .184 : 0;
    speed+=THREE.MathUtils.clamp(target-speed,-dt*.55,dt*.42);
    if(speed>0) {
      distance=(distance+dt*speed)%loop.length;
      place();
      timer-=dt;
      if(timer<=0 && speed>.03) {
        puffs[next].p.copy(stack);
        puffs[next].age=0;
        next=(next+1)%puffs.length;
        timer=.19;
      }
    }
    let count=0;
    for(const puff of puffs) {
      if(puff.age>=1) continue;
      const t=Math.min(1,puff.age+=dt/.9);
      puffTransform.position.copy(puff.p);
      puffTransform.position.x+=.011*t*t;
      puffTransform.position.y+=.061*t;
      puffTransform.scale.setScalar((.003+.008*t)*(1-t*t*t*t));
      puffTransform.updateMatrix();
      smoke.setMatrixAt(count++,puffTransform.matrix);
    }
    smoke.count=count;
    smoke.instanceMatrix.needsUpdate=true;
    return true;
  }
  function reset() {
    running=false;
    speed=distance=timer=next=0;
    for(const {mesh,shell,core} of cars) {
      mesh.position.copy(core); mesh.rotation.y=0;
      shell.position.set(0,0,0); shell.rotation.y=0;
    }
    engine.set(cars[0].x,-.314,cars[0].z);
    for(const p of puffs) p.age=1;
    couple();
    smoke.count=0;
  }
  return {toggle(){running=!running;return running;},update,reset,
          getPosition(){return engine.clone();}};
}
