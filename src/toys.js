import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const V=(...p)=>new T.Vector3(...p);
function art(w,h,paint){
 const c=document.createElement('canvas');c.width=w;c.height=h;
 const g=c.getContext('2d');paint(g);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 return t;
}
function part(group,geometry,source,x=0,y=0,z=0){
 const mat=new T.MeshStandardMaterial(source.isTexture?{map:source}:{color:source});
 const mesh=new T.Mesh(geometry,mat);
 mesh.position.set(x,y,z);mesh.receiveShadow=true;mesh.userData.loose=true;
 group.add(mesh);return mesh;
}
function sticker(root,tex,w,h,y,flip){
 const face=part(root,new T.PlaneGeometry(w,h),tex,0,y,0);
 face.rotation.x=flip?Math.PI/2:-Math.PI/2;
 return face;
}
function circle(g,x,y,r,c){
 g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
}
function cover(g){
 g.fillStyle='#193777';g.fillRect(0,0,384,512);
 for(let j=0;j<44;j++)circle(g,j*257%384,j*j*729%512,1+j%3,'#ffd064');
 circle(g,187,238,103,'#ffc959');circle(g,227,202,94,'#193777');
 g.lineWidth=5;g.strokeStyle='#ffc85a';g.strokeRect(17,17,350,478);
 g.fillStyle='#fff3c8';g.font='bold 51px sans-serif';g.textAlign='center';g.fillText('MOON',192,423);
}
function page(g,right){
 g.fillStyle='#fff4cc';g.fillRect(0,0,384,512);
 g.fillStyle=right?'#3755a1':'#5182b0';g.fillRect(26,25,332,246);
 circle(g,196,147,83,right?'#ffcc55':'#81d4df');
 circle(g,159,111,19,right?'#f0ae36':'#70bd95');
 circle(g,225,148,26,right?'#f0ae36':'#70bd95');
 for(let i=0;i<6;i++){
   g.fillStyle=i===0?'#c96035':'#4b6388';g.fillRect(32,305+i*30,i===0?164:280+(i*67)%36,10);
 }
}
function makeBook(){
 const book=new T.Group(),pages=[];
 const title=art(384,512,cover);
 for(const s of [-1,1]){
   const half=new T.Group();book.add(half);pages.push(half);
   const bound=new T.Group();bound.position.x=s*.063;half.add(bound);
   part(bound,new RoundedBoxGeometry(.126,.007,.18,3,.003),0x223877,0,-.006,0);
   part(bound,new RoundedBoxGeometry(.119,.011,.172,3,.003),0xfff0cc,0,.002,0);
   sticker(bound,art(384,512,g=>page(g,s>0)),.115,.168,.0077,false);
   const print=sticker(bound,title,.121,.173,-.0097,true);print.rotation.z=s>0?Math.PI:0;
 }
 const leaf=sticker(book,art(384,512,g=>page(g,false)),.116,.167,.008,false);
 leaf.material.side=T.DoubleSide;
 const turn=new T.Group();book.add(turn);turn.add(leaf);leaf.position.x=.059;
 return {book,open(hold,time){
  const angle=.075+.27*hold;
  pages[0].rotation.z=-angle;pages[1].rotation.z=angle;
  const phase=time%3.6,flip=T.MathUtils.smoothstep(phase,2.46,3.36);
  turn.rotation.z=angle+flip*(Math.PI-angle*2);
  leaf.visible=hold>.95&&phase>2.46&&phase<3.36;
 }};
}
export function toys(actor,anchor){
 const group=new T.Group();anchor.add(group);
 const {book,open}=makeBook();group.add(book);
 const tex=art(768,384,g=>{
   const colors=['#ef5937','#ffe4aa','#2099bb','#ffbe39','#ef5937','#ffebbe','#198cb3','#ffb322'];
   for(let i=0;i<8;i++){g.fillStyle=colors[i];g.fillRect(i*96,0,96,384);g.fillStyle='#ffefca';g.fillRect(i*96,0,4,384)}
   for(const y of [0,348]){g.fillStyle='#fff7ed';g.fillRect(0,y,768,36)}
 });
 const ball=part(group,new T.SphereGeometry(.07,56,40),tex);
 actor.loose=[];group.traverse(o=>{if(o.isMesh)actor.loose.push(o)});
 group.visible=false;actor.props=group;

 const m=new T.Matrix4(),inv=new T.Matrix4(),chest=new T.Matrix4(),facing=new T.Quaternion(),neutral=new T.Quaternion();
 const ab=V(),bb=V(),spin=new T.Quaternion();
 const up=V(0,1,0),axis=V(1,0,0);
 function place(obj,spot,offset,r,target,rotation,hold,side=0){
   const scale=anchor.scale.x;
   ab.set(Math.sin(spot.yaw)*offset*scale+spot.x+Math.cos(spot.yaw)*side*scale,spot.y+r*scale,Math.cos(spot.yaw)*offset*scale+spot.z-Math.sin(spot.yaw)*side*scale).applyMatrix4(inv);
   bb.copy(target).sub(actor.chest.userData.rest).applyMatrix4(chest);
   obj.position.lerpVectors(ab,bb,hold);
   neutral.setFromAxisAngle(up,spot.yaw-anchor.rotation.y);
   spin.setFromRotationMatrix(chest).multiply(facing.setFromAxisAngle(axis,rotation));
   obj.quaternion.slerpQuaternions(neutral,spin,hold);
 }
 return function update(bookSpot,ballSpot,state){
   group.visible=true;
   actor.chest.updateWorldMatrix(true,false);inv.copy(anchor.matrixWorld).invert();
   chest.multiplyMatrices(inv,actor.chest.matrixWorld);
   const {read=0,play=0,reach=0,flight=0,spinAngle=0,time=0}=state;
   open(read,time);
   place(book,bookSpot,.269,.010,V(0,.76,.248),-.68,read,.32);
   book.position.y+=.055*Math.sin(Math.PI*read);
   place(ball,ballSpot,.298,.070,V(0,.766+.154*reach,.218+.023*reach),0,play);
   ball.position.y+=flight;
   ball.rotateZ(.32+spinAngle);ball.rotateX(.50*spinAngle);
 }
}
