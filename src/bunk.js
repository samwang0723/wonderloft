import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const {sin,cos,PI,abs,sqrt}=Math;
const point=(x,y,z)=>new T.Vector3(x,y,z);
function mesh(root,g,material,name,x=0,y=0,z=0){
 const m=new T.Mesh(g,material);
 m.position.set(x,y,z);m.name=name;m.castShadow=m.receiveShadow=true;
 root.add(m);return m;
}
function shade(color,map=null){
 return new T.MeshStandardMaterial({color,map,roughness:.93,side:T.DoubleSide});
}

function weave(w,h,base,pattern){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const ctx=c.getContext('2d');
 ctx.fillStyle=base;ctx.fillRect(0,0,w,h);
 pattern(ctx,w,h);
 // Thread irregularity and brushed nap. Seeded so the weave never crawls.
 let seed=22669;const rand=()=>((seed=Math.imul(seed,48271)>>>0)/4294967296);
 for(let i=0;i<h;i+=2){
  ctx.fillStyle='rgba(65,39,8,'+rand()*.14+')';ctx.fillRect(0,i,w,.94);
 }
 for(let j=0;j<w;j+=2){
  ctx.fillStyle='rgba(255,255,229,'+rand()*.20+')';ctx.fillRect(j,0,1,h);
 }
 for(let j=0;j<w*h/34;j++){
  ctx.fillStyle=j%2?'#3824141c':'#fffaed32';
  ctx.fillRect(rand()*w,rand()*h,rand()*4+.45,1.1);
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 return map;
}

// Parametric, sewn cushion envelope. The two halves share the piped perimeter.
export function cushion(root,x,y,z,w,h,puff,lean,roll,color,pattern){
 const fabric=weave(512,512,color,(c,w,h)=>{
  if(pattern==='ticking'){
   for(let i=0;i<18;i++){
    c.fillStyle='#fff5d7a8';c.fillRect(i*30,0,4,h);c.fillRect(i*30+8,0,1,h);
   }
  }else if(pattern==='daisy'){
   c.fillStyle='#fff4d7c8';
   for(let i=0;i<7;i++)for(let j=0;j<7;j++){
    const x=i*84+(j%2)*42,y=j*84;
    for(let k=0;k<5;k++){
     const a=k*2*PI/5;
     c.beginPath();c.ellipse(x+7*cos(a),y+7*sin(a),5.5,2.7,a,0,PI*2);c.fill();
    }
   }
  }
  const v=c.createLinearGradient(0,0,0,h);
  v.addColorStop(0,'#fff5db18');v.addColorStop(.69,'#63351000');v.addColorStop(1,'#46281187');
  c.fillStyle=v;c.fillRect(0,0,w,h);
 });
 const pos=[],uv=[],ind=[],pipe=[];
 function surface(u,v,face){
  const d=(1-u*u)*(1-v*v),r=sqrt(Math.max(0,d)),inset=.104;
  const corner=abs(u*v)**10;
  const a=u*(w*.5)*(1-inset*(1-v*v)-.053*corner);
  const b=v*(h*.5)*(1-inset*(1-u*u)-.045*corner);
  const tension=.030*sin(u*22+v*11)*abs(v)**7+.035*sin(v*19-u*5)*abs(u)**6;
  const c=puff*(face*(.7*Math.pow(r,.74)+.30*r+tension*r)+.058*sin(u*4+v*2)+.079*u*v);
  return point(a,b,c);
 }
 const n=48;
 for(const face of [1,-1]){
  const k=pos.length/3;
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
   const v=i/n,u=j/n;
   const p=surface(2*u-1,2*v-1,face);pos.push(p.x,p.y,p.z);uv.push(u,v);
   if(i<n&&j<n){
    const a=k+i*(n+1)+j,b=a+n+1;
    if(face>0)ind.push(a,a+1,b,b,a+1,b+1);else ind.push(a,b,a+1,b,b+1,a+1);
   }
  }
 }
 for(let side=0;side<4;side++)for(let j=0;j<n;j++){
  const t=2*j/n-1;pipe.push(surface(...[[t,-1],[1,t],[-t,1],[-1,-t]][side],0));
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(ind);g.computeVertexNormals();
 const pillow=mesh(root,g,shade(0xffffff,fabric),'Linen cushion',x,y,z);
 pillow.rotation.set(lean,.04,roll,'YXZ');
 mesh(pillow,new T.TubeGeometry(new T.CatmullRomCurve3(pipe,true),196,.68,6,true),shade(color),'Piped edge');
}

function blanket(root,throwRug){
 const fabric=weave(1024,throwRug?256:1024,throwRug?'#f6ead2':'#87ada8',(c,w,h)=>{
  if(throwRug){
   for(let j of [24,32,43,210,220,228]){
    c.fillStyle=j===32||j===220?'#a66f44':'#486567';c.fillRect(0,j,w,4);
   }
   c.fillStyle='#bd8653';c.fillRect(w-44,0,6,h);c.fillRect(w-30,0,3,h);
  }else{
   c.save();c.translate(512,512);c.rotate(.785);
   for(let k=0;k<2;k++){
    c.rotate(PI/2);
    for(let i=-8;i<=8;i++){
     c.fillStyle='#153d442a';c.fillRect(i*98,-810,2,1620);
     c.fillStyle='#e0fff42a';c.fillRect(i*98+2,-810,4,1620);
     for(let j=-800;j<800;j+=13){
      c.fillStyle='#365a5377';c.fillRect(i*98,j,2,6);
     }
    }
   }
   c.restore();
   const fold=c.createLinearGradient(0,0,0,h);
   for(const [t,s] of [[0,.21],[.35,0],[.42,.22],[.63,.12],[.73,.46],[1,.66]])fold.addColorStop(t,'rgba(28,48,42,'+s+')');
   c.fillStyle=fold;c.fillRect(0,0,w,h);
  }
  const hem=c.createLinearGradient(0,0,w,0);
  for(const [t,s] of [[0,.33],[.24,0],[.78,0],[.88,.092],[1,.31]])hem.addColorStop(t,'rgba(45,29,15,'+s+')');
  c.fillStyle=hem;c.fillRect(0,0,w,h);
 });
 const p=[],uv=[],tri=[],nx=136,ny=throwRug?38:100;
 const width=throwRug?76:379,centre=throwRug?-398:-541,drop=throwRug?51:47;
 function surface(u,v){
  const l=u*410,t=Math.min(1,Math.max(0,(l-310)/37)),s=t*PI*.5;
  const z=centre+width*(.5-v)+1.5*sin(u*14)+1.2*cos(12*u+v*4);
  const tx=-840+Math.min(310,l)+(throwRug?34:22)*sin(s);
  const ripple=.78*cos(u*12+v*10)+.55*sin(v*22-u*8)+.31*cos(37*u-9*v);
  const dart=throwRug?cos(v*17+sin(8*u))*.55:1.35*(sin(31*v+sin(u*14))+.38*sin(v*63));
  const x=tx+(dart+ripple)*t;
  const over=throwRug?4:2;
  const y=(throwRug?-259:-265)-17*(1-cos(s))-Math.max(0,l-347)*(drop-17)/63+ripple+dart*(1-t)
        -over*(abs(v*2-1)**10);
  return point(x,y,z);
 }
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/ny,V=surface(u,v);
  p.push(V.x,V.y,V.z);uv.push(u,1-v);
  if(j<ny&&i<nx){
   const a=j*(nx+1)+i,b=a+nx+1;
   tri.push(a,a+1,b,b,a+1,b+1);
  }
 }
 const g=new T.BufferGeometry();g.setIndex(tri);
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 const item=mesh(root,g,shade(0xffffff,fabric),throwRug?'Folded cotton throw':'Channel quilt');
 const points=[];
 for(let j=0;j<nx;j++)points.push(surface(j/nx,0));
 for(let j=0;j<ny;j++)points.push(surface(1,j/ny));
 for(let j=nx;j>=0;j--)points.push(surface(j/nx,1));
 mesh(item,new T.TubeGeometry(new T.CatmullRomCurve3(points),324,throwRug?2.9:2,9),shade(throwRug?0xdfd1b9:0x648e8a),'Folded edge');
}

export function bunk(props){
 const root=new T.Group();root.name='Reading nook';root.scale.setScalar(.001);props.add(root);
 blanket(root,false);blanket(root,true);
 cushion(root,-708,-233,-693,177,104,33,-.45,-.06,'#e7dac4','ticking');
 cushion(root, -574,-229,-702,102,101,29,-.50,.05,'#ddab62','daisy');
 cushion(root,-751,-236,-627,101,87,28,-.48,.13,'#ebded2');
 cushion(root,-626,-248,-626,141,87,22,-1.31,-.04,'#80a9a8','ticking');
 const oak=shade(0xb68c64),elm=shade(0xd7b388),brass=shade(0x976a3f);
 const block=(x,y,z,w,h,d,m,r=1.7)=>mesh(root,new RoundedBoxGeometry(w,h,d,3,r),m,'Book ledge',x,y,z);
 block(-828,-141,-542,16,248,373,shade(0xd8d0c2));
 block(-822,-143,-723,16,244,16,oak);
 block(-809,-160,-587,56,72,147,oak);
 block(-817,-160,-422,14,74,171,oak);
 block(-779,-161,-588,14,79,151,oak);
 block(-772,-161,-588,4,70,145,elm);
 block(-771,-201,-588,16,7,156,oak);
 // Small framed woodland prints above the pillow shelf.
 const art=weave(768,338,'#f7e8c7',(c,w,h)=>{
  c.fillStyle='#f0a35b';c.beginPath();c.arc(484,121,64,0,PI*2);c.fill();
  for(let layer=0;layer<3;layer++){
   c.fillStyle=['#aabeb4','#6c9a91','#3e6b64'][layer];
   c.beginPath();c.moveTo(0,h);
   for(let x=0;x<=w;x++)c.lineTo(x,169+layer*56+41*sin(x*.011+layer*2.4)+13*cos(x*.024-layer));
   c.lineTo(w,h);c.fill();
  }
  c.fillStyle='#2c4d44';for(let i=0;i<11;i++){
   let x=18+i*24;
   for(let j=0;j<3;j++){
    const b=156+36*sin(i*2)+j*41;
    c.beginPath();c.moveTo(x,b);c.lineTo(x+34,b+90);c.lineTo(x-34,b+90);c.fill();
   }
  }
 });
 mesh(root,new T.PlaneGeometry(133,59),shade(0xffffff,art),'Forest print',-769.7,-160,-588).rotation.y=PI/2;
 block(-809,-197,-422,32,6,169,elm);
 const covers=[0x617e76,0xce8b63,0xe4bf75,0x50677b,0x8e574a];
 for(let i=0;i<5;i++){
  const h=[51,56,46,55,49][i],z=-477+i*12;
  block(-803,-194+h*.5,z,37,h,11,shade(covers[i]),1.1);
  block(-784,-187,z,1,1.8,10,elm,.4);
  block(-784,-151-i%2*5,z,1,2,10,elm,.4);
 }
 block(-781,-189,-433,4,5,139,brass);
 for(const z of [-503,-364])block(-797,-189,z,36,6,5,brass);
}


// Tuck the original cushion cores under their new covers. Blend towards the
// mattress at the base. Do not touch the headboard, shelf or bed frame.
export function fitCovers(g){
 const p=g.attributes.position.array;
 for(let i=0;i<p.length;i+=3){
  const x=p[i]*1000,y=p[i+1]*1000,z=p[i+2]*1000;
  // Smooth the raised strip under the duvet. The folded throw now sits
  // at the foot of the bed, leaving the wrist and elbow contact area clear.
  if(z> -599&&z< -477&&x> -846&&x< -495&&y< -246&&y> -320){
   const side=Math.min(1,(z+599)/11,(-477-z)/11);
   p[i+1]-=.001*Math.max(0,y+272)*.9*side;
   p[i]-=.001*Math.max(0,x+517)*.94*side;
  }
  if(x<=-798||x>=-534||z<=-729||z>=-586||y<=-274||y>=-192)continue;
  const w=Math.min(1,(x+798)/12,(-534-x)/6,(z+729)/10,(-586-z)/8,(-192-y)/9);
  p[i+1]-=.001*(y+274)*.78*w;
  p[i]-=.001*Math.max(0,x+684)*.13*w;
  p[i+2]+=.001*(-663-z)*.14*w;
 }
 g.attributes.position.needsUpdate=true;
}
