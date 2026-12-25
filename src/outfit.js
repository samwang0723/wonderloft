import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

const dyes={qing:null,zhe:[13,98,101],le:[238,116,36],qi:[177,51,103]};
const cream=[248,240,212],red=[202,43,46];
const {abs,min,max,ceil,floor,PI}=Math;
const clamp=x=>min(1,max(0,x));

// Project onto the actual UV islands once, in bind space. This keeps shirt
// bands continuous across UV seams and makes them follow the cloth in motion.
function clothingMask(geometry,w,h){
 const mask=new Uint8Array(w*h);
 const p=geometry.attributes.position.array,uv=geometry.attributes.uv.array;
 const ids=geometry.index.array;
 for(let i=0;i<ids.length;i+=3){
   const a=ids[i],b=ids[i+1],c=ids[i+2];
   const y0=p[3*a+1],y1=p[3*b+1],y2=p[3*c+1];
   const shoe=y0<.124;
   if(!shoe&&(y0<.491||y0>.973))continue;
   const ax=uv[a*2]*w-.5,ay=uv[a*2+1]*h-.5;
   const bx=uv[b*2]*w-.5-ax,by=uv[b*2+1]*h-.5-ay;
   const cx=uv[c*2]*w-.5-ax,cy=uv[c*2+1]*h-.5-ay;
   const det=bx*cy-by*cx;
   if(abs(det)<1e-9)continue;
   const u0=max(0,ceil(ax+min(0,bx,cx))),u1=min(w-1,floor(ax+max(0,bx,cx)));
   const v0=max(0,ceil(ay+min(0,by,cy))),v1=min(h-1,floor(ay+max(0,by,cy)));
   const du=cy/det,dv=-by/det;
   for(let v=v0;v<=v1;v++){
     let f=((u0-ax)*cy-(v-ay)*cx)/det,g=(bx*(v-ay)-by*(u0-ax))/det;
     for(let u=u0,j=u0+v*w;u<=u1;u++,j++,f+=du,g+=dv){
       if(f< -1e-7||g< -1e-7||f+g>1.0000001)continue;
       const y=y0+f*(y1-y0)+g*(y2-y0);
       mask[j]=shoe?1:y>.561&&y<.888&&(y-.561)%.06<.022?3:2;
     }
   }
 }
 return mask;
}

// Record only runs of blue cloth in the repaired atlas. Faces, hands, hair,
// soles, laces and all undecorated texels stay untouched. The default pupil
// never incurs this work. The temporary mask and strip are released afterward.
function collect(ctx,geometry,w,h){
 const mask=clothingMask(geometry,w,h),tiles=[];
 const offsets=[-1,1,-w,w,-w-1,-w+1,w-1,w+1,2,-2,2*w,-2*w];
 const colors=new Uint8Array(w*64*3),runs=new Uint32Array(w*64*2);
 for(let y=0;y<h;y+=64){
   const rows=min(64,h-y),data=ctx.getImageData(0,y,w,rows)?.data;
   if(!data)break;
   let count=0,run=0,last=0;
   for(let k=0,j=y*w;k<data.length;k+=4,j++){
     const r=data[k],g=data[k+1],b=data[k+2];
     if(b-r<=7||b-g<=5||r>=175){last=0;continue}
     let fabric=mask[j];
     // Two texels of color bleed for mip-filtered island borders.
     if(!fabric)for(const step of offsets){if(mask[j+step]){fabric=mask[j+step];break}}
     if(!fabric||(fabric!==1&&b-r<=30)){last=0;continue}
     if(fabric!==last){
       runs[run++]=k+fabric; // RGBA offsets are multiples of four.
       runs[run++]=k;last=fabric;
     }
     runs[run-1]=k+4;
     colors[count++]=r;colors[count++]=g;colors[count++]=b;
   }
   if(run)tiles.push({y,rows,colors:colors.slice(0,count),runs:runs.slice(0,run)});
 }
 return tiles;
}

function recolor(ctx,texture,tiles,who,top,shoe){
 const width=texture.image.width;
 for(const tile of tiles){
   const {y,rows,runs,colors}=tile;
   const frame=ctx.getImageData(0,y,width,rows),out=frame.data;
   let j=0;
   for(let i=0;i<runs.length;i+=2){
     const fabric=runs[i]&3;
     const dye=fabric===1?(shoe?red:null):fabric===3&&top?cream:dyes[who];
     for(let k=runs[i]-fabric;k<runs[i+1];k+=4){
       const r=colors[j++],g=colors[j++],b=colors[j++];
       if(!dye){out[k]=r;out[k+1]=g;out[k+2]=b;continue}
       // Keep the original folds and specular thread detail. Desaturated
       // edge samples are a blend of the cloth and its neighbouring material.
       const sneaker=fabric===1;
       const mix=sneaker?clamp((b-r-7)/12)*clamp((175-r)/94):clamp((b-r-30)/77);
       const shade=sneaker?min(1.32,.16+(r+g+b)/146):.14+b/158;
       const grain=sneaker?max(0,r-56):.48*(g-65*shade)+.2*(r-13*shade);
       out[k]=r+mix*(dye[0]*shade+grain-r);
       out[k+1]=g+mix*(dye[1]*shade+grain-g);
       out[k+2]=b+mix*(dye[2]*shade+grain-b);
     }
   }
   ctx.putImageData(frame,0,y);
 }
 texture.needsUpdate=true;
}

const v=(...xyz)=>new T.Vector3(...xyz);
function backpack(buddy){
 const chest=buddy.chest,parts=[];
 const mat=color=>new T.MeshStandardMaterial({color,roughness:.77});
 const iris=mat(0x8056bf),plum=mat(0x462961),lilac=mat(0xc398f3),gold=mat(0xffc059);
 const add=(geometry,material,x=0,y=0,z=0)=>{
   const mesh=new T.Mesh(geometry,material);
   mesh.name='School bag';mesh.position.set(x,y,z).sub(chest.userData.rest);
   mesh.receiveShadow=true;mesh.userData.loose=true;mesh.layers.enable(1);
   chest.add(mesh);parts.push(mesh);return mesh;
 };
 const box=(x,y,z,w,h,d,r,m)=>add(new RoundedBoxGeometry(w,h,d,4,r),m,x,y,z);
 const cord=(points,r,m)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(points),48,r,10,false),m);
 // Main case, gusset, front compartment and a brass zip pull.
 box(0,.776,-.143,.242,.292,.105,.041,plum);
 box(0,.776,-.154,.24,.29,.108,.042,iris);
 box(0,.776,-.164,.243,.292,.049,.024,lilac);
 box(0,.719,-.205,.184,.116,.046,.022,plum);
 box(0,.714,-.211,.181,.111,.045,.02,iris);
 box(0,.747,-.232,.151,.006,.005,.002,lilac);
 box(.053,.736,-.237,.009,.023,.005,.002,gold).rotation.z=.19;
 box(0,.833,-.208,.067,.037,.008,.004,mat(0xffe6b4));
 cord([v(-.039,.905,-.141),v(-.03,.94,-.146),v(0,.948,-.146),v(.03,.94,-.146),v(.039,.905,-.141)],.0065,plum);
 const star=new T.Shape();
 for(let i=0;i<10;i++){
   const theta=PI*.5+i*PI*.2,r=i%2?.0068:.014;
   if(i)star.lineTo(r*Math.cos(theta),r*Math.sin(theta));else star.moveTo(0,r);
 }
 star.closePath();
 add(new T.ExtrudeGeometry(star,{depth:.002,bevelEnabled:false}),gold,0,.833,-.215);

 // Rounded webbing sweeps over each shoulder and around the ribs. Compute
 // the frame from the torso so it wraps the body without tube-frame twist.
 for(const side of [-1,1]){
   const path=new T.CatmullRomCurve3([
     [.079,.887,-.134],[.09,.932,-.085],[.096,.954,-.047],[.096,.952,-.014],
     [.09,.925,.031],[.084,.89,.056],[.08,.85,.073],[.081,.797,.08],
     [.093,.754,.077],[.115,.711,.063],[.137,.682,.029],[.14,.67,-.014],
     [.13,.66,-.063],[.094,.665,-.133]
   ].map(([x,y,z])=>v(x*side,y,z)));
   const vertices=[],faces=[],piping=[],n=96,m=16;
   for(let i=0;i<=n;i++){
     const t=i/n,p=path.getPoint(t),tangent=path.getTangent(t);
     const edge=v(.76*p.x,max(0,p.y-.904)*1.63,p.z+.018).cross(tangent).normalize();
     const outward=tangent.clone().cross(edge);
     const width=.0185-.0075*T.MathUtils.smoothstep(t,.57,.75);
     piping.push(p.clone().addScaledVector(edge,side*width*.74).addScaledVector(outward,.0056));
     for(let j=0;j<m;j++){
       const theta=2*PI*j/m,c=Math.cos(theta),s=Math.sin(theta);
       const point=p.clone().addScaledVector(edge,width*Math.sign(c)*Math.sqrt(abs(c)))
         .addScaledVector(outward,.006*Math.sign(s)*Math.sqrt(abs(s)));
       vertices.push(...point.toArray());
       if(i<n){
         const a=i*m+j,b=i*m+(j+1)%m;
         faces.push(a,b,a+m,b,b+m,a+m);
       }
     }
   }
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(faces);g.computeVertexNormals();
   add(g,iris);cord(piping,.0018,lilac);
   const buckle=box(side*.092,.756,.082,.04,.024,.012,.004,plum);
   buckle.rotation.z=side*.27;buckle.rotation.y=side*.39;
   const tab=box(side*.092,.756,.089,.023,.007,.004,.0018,gold);
   tab.rotation.copy(buckle.rotation);
 }
 return parts;
}

const noBag=new Set(['Getting into bed','Lying down','Resting','Waking up','Getting up',
  'Climbing the stairs','Getting ready','Sliding']);
export function createOutfit(buddy,anchor){
 const map=buddy.model.material.map;
 const parts=buddy.wearables=backpack(buddy);
 for(const mesh of parts)mesh.visible=false;
 let key='qing:false:false',tiles=null,wear=false,visible=false,phase='',inRoom=true,stowed=false;
 function sync(next){
   phase=next;
   // A seated transition can belong either to reading or to the slide.
   if(phase!=='Sitting down'&&phase!=='Standing up')stowed=noBag.has(phase);
   const show=wear&&(!inRoom||!stowed);
   if(show===visible)return false;
   visible=show;
   for(const mesh of parts)mesh.visible=show;
   return true;
 }
 function apply({who='qing',grade=2,shoe=false,top=false,bag=false,view='room'}={}){
   const growth=1+.05*(T.MathUtils.clamp(grade,1,6)-2);
   let changed=anchor.scale.x!==.267*growth;
   anchor.userData.growth=growth;
   anchor.scale.setScalar(.267*growth);
   inRoom=view==='room';wear=!!bag;
   if(!Object.hasOwn(dyes,who))who='qing';
   const next=who+':'+!!top+':'+!!shoe;
   if(next!==key){
     const atlas=map.image,ctx=atlas.getContext?.('2d',{willReadFrequently:true});
     if(ctx&&ctx.getImageData&&ctx.putImageData){
       tiles??=collect(ctx,buddy.model.geometry,atlas.width,atlas.height);
       recolor(ctx,map,tiles,who,top,shoe);
     }
     key=next;changed=true;
   }
   return sync(phase)||changed;
 }
 return {apply,sync};
}
