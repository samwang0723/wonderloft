// The scan already has a folded neckband. Its UV islands pick up skin on
// the folded edge and blue on the neck. Project the knitted band back onto
// the atlas in bind space, so every seam follows the original skinned mesh.
const {abs,min,max,floor,sin,cos,exp,atan2,sqrt,PI}=Math;
const smooth=(a,b,r)=>{const f=max(0,min(1,(r-a)/(b-a)));return f*f*(3-2*f)};
const bump=x=>exp(-x*x);

// Measured crest of the rolled edge, every 10 degrees from front to back.
// The scan's neck axis passes through (0, y, -26 mm).
const radius=[60,60,60.7,60.7,60.4,60.3,60.2,60.5,61.2,62,61.8,60.7,58.3,55.1,52.7,50.4,48.8,47.8,47.1];
const height=[923.6,924.3,926,928.8,932.8,937.5,943,948.7,954.3,959.6,963,964.4,964.7,964,963.2,962.5,962.1,961.9,961.7];
function profile(table,t){
 const i=min(17,floor(t)),u=t-i;
 const a=table[abs(i-1)],b=table[i],c=table[i+1],d=table[i===17?17:i+2];
 return b+.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));
}

function repair(data,k,x,y,z){
 const r=sqrt(x*x+z*z);
 if(r<39||r>87)return false;
 const theta=atan2(x,z),t=abs(theta)*18/PI;
 const dr=r-profile(radius,t),dy=profile(height,t)-y;
 if(dy< -14||dy>24||dr>23)return false;
 const back=smooth(11,15,t),sides=bump((t-8.5)/3.6);
 // Signed cross-section distance from the crown of the rolled edge.
 const d=(.74+.12*sides-.16*back)*dr+(.65-.20*sides+.15*back)*dy;
 const lip=dr+(.16+.49*back)*dy+4.2-2.65*back;
 const width=17-2.8*back;
 if(lip< -18||d>width+3)return false;
 const blend=smooth(-.4,.4,lip),edge=smooth(-18,-11,lip)*(1-smooth(width+.2,width+3,d));
 const rib=cos(theta*196+.16*sin(theta*23)+.045*d);
 const seam=d-width;
 const stitch=cos(theta*176);
 const knit=1+.042*rib+.012*cos(2.8*d+theta*196)
            -.175*bump(seam/.62)+(.08+.06*stitch)*bump((seam+1.14)/.43)
            +.12*bump((d-.75)/1.28)-.25*(1-smooth(-2,.25,d));
 const neck=211+8*cos(theta*2)-13*sides-19*bump((lip+.3)/2.8);
 // Retain fine grain from intact patches, suppress edge contamination.
 const validSkin=smooth(28,62,data[k]-data[k+2]);
 const scratch=bump((y-966.7)/1.55)*smooth(7,9,t)*(1-smooth(12,14,t));
 const keep=(1-blend)*validSkin*smooth(1,9,-lip)*(1-.92*scratch);
 const noise=((Math.imul(k>>2,0x9e3779b9)>>>24)/255-.5)*5;
 const amount=edge*(1-keep);
 const blue=blend*knit;
 data[k]+=amount*((1-blend)*neck+11*blue+noise-data[k]);
 data[k+1]+=amount*((1-blend)*(neck-47)+55*blue+noise-data[k+1]);
 data[k+2]+=amount*((1-blend)*(neck-72)+125*blue+noise-data[k+2]);
 return true;
}

// Rasterize just the neckline triangles. A small gutter keeps the repaired
// texels continuous across UV islands under bilinear and mip filtering.
function paint(geometry,data,w,h){
 const p=geometry.attributes.position.array,uv=geometry.attributes.uv.array;
 const ids=geometry.index.array,dirty=[];
 for(let i=0;i<ids.length;i+=3){
  const a=ids[i],b=ids[i+1],c=ids[i+2],A=3*a,B=3*b,C=3*c;
  if(p[A+1]<.89||p[A+1]>.985||abs(p[A])>.095)continue;
  const u=uv[2*a]*w-.5,v=uv[2*a+1]*h-.5;
  const bx=uv[2*b]*w-.5-u,by=uv[2*b+1]*h-.5-v;
  const cx=uv[2*c]*w-.5-u,cy=uv[2*c+1]*h-.5-v;
  const det=bx*cy-by*cx;
  if(abs(det)<1e-8)continue;
  const x0=max(0,Math.ceil(u+min(0,bx,cx))),x1=min(w-1,floor(u+max(0,bx,cx)));
  const y0=max(0,Math.ceil(v+min(0,by,cy))),y1=min(h-1,floor(v+max(0,by,cy)));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const fb=((x-u)*cy-(y-v)*cx)/det,fc=(bx*(y-v)-by*(x-u))/det,fa=1-fb-fc;
   if(fa<0||fb<0||fc<0)continue;
   const k=4*(x+y*w);
   if(data[k+3]!==255)continue;
   if(repair(data,k,1000*(fa*p[A]+fb*p[B]+fc*p[C]),
                   1000*(fa*p[A+1]+fb*p[B+1]+fc*p[C+1]),
                   1000*(fa*p[A+2]+fb*p[B+2]+fc*p[C+2])+26)){
    data[k+3]=254;dirty.push(k);
   }
  }
 }
 const offsets=[-4,4,-4*w,4*w,-4*w-4,-4*w+4,4*w-4,4*w+4],limit=data.length-4*w;

 for(const k of dirty){
  if(k<4*w||k>=limit||k%(4*w)===0||(k+4)%(4*w)===0)continue;
  for(const off of offsets){
   const j=k+off;
   if(data[j+3]!==255)continue;
   data[j]=data[k];data[j+1]=data[k+1];data[j+2]=data[k+2];
  }
 }
 for(const k of dirty)data[k+3]=255;
}

export function collar(geometry,mat){
 const map=mat.map,image=map?.image;
 if(!image?.width||!image.height||typeof document==='undefined')return;
 const c=document.createElement('canvas');
 c.width=image.width;c.height=image.height;
 let ctx;
 try{ctx=c.getContext?.('2d',{willReadFrequently:true})}catch{return}
 if(!ctx?.drawImage||!ctx.getImageData||!ctx.putImageData)return;
 ctx.drawImage(image,0,0);
 const frame=ctx.getImageData(0,0,c.width,c.height);
 if(!frame?.data)return;
 paint(geometry,frame.data,c.width,c.height);
 ctx.putImageData(frame,0,0);
 map.image=c;map.needsUpdate=true;
}
