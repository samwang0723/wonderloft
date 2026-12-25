// Software target for Three.js orthographic meshes, used without WebGL2.
// Shared scratch space, never modified geometry attributes. Screenspace positions
// are relative to pixel centres and Y increases down the output buffer.
let screen=new Float32Array(0);
const packed=new WeakMap();
function arrayOf(attr) {
  if(!attr)return null;
  if(!attr.isInterleavedBufferAttribute && !attr.normalized)return attr.array;
  const version=attr.isInterleavedBufferAttribute?attr.data.version:attr.version;
  const cached=packed.get(attr);
  if(cached && cached.version===version)return cached.array;
  const array=new Float32Array(attr.count*attr.itemSize);
  for(let i=0,j=0;i<attr.count;i++)
    for(let k=0;k<attr.itemSize;k++)array[j++]=attr.getComponent(i,k);
  packed.set(attr,{version,array});
  return array;
}
export function raster(geometry,mvp,width,height,out,side=2) {
  const attrs=geometry.attributes,idx=geometry.index?.array,range=geometry.drawRange;
  const positions=arrayOf(attrs.position),normals=arrayOf(attrs.normal),uv=arrayOf(attrs.uv),ao=arrayOf(attrs.ao);
  const count=idx?idx.length:attrs.position.count;
  const start=Math.max(0,range?.start??0),end=Math.min(count,start+(range?.count??Infinity))-2;
  if(end<=start || width<1 || height<1)return;
  const {depth,tags,data,tag}=out;
  const m=mvp.elements,hw=width*.5,hh=height*.5;
  const xx=m[0]*hw,xy=m[4]*hw,xz=m[8]*hw,xw=m[12]*hw+hw-.5;
  const yx=-m[1]*hh,yy=-m[5]*hh,yz=-m[9]*hh,yw=-m[13]*hh+hh-.5;
  const zx=m[2],zy=m[6],zz=m[10],zw=m[14];
  if(screen.length<positions.length)screen=new Float32Array(positions.length);
  const projected=screen;
  function project(i){
    const x=positions[i],y=positions[i+1],z=positions[i+2];
    projected[i]=xx*x+xy*y+xz*z+xw;
    projected[i+1]=yx*x+yy*y+yz*z+yw;
    projected[i+2]=zx*x+zy*y+zz*z+zw;
  }
  // A moving toy can share a million-vertex room position buffer.
  if(idx && end-start<attrs.position.count){
    for(let i=start;i<end+2;i++)project(3*idx[i]);
  } else {
    for(let i=0;i<positions.length;i+=3)project(i);
  }
  // Reverse face traversal is near-to-far for this GLB in its default view.
  // Early depth rejection saves most hidden attribute interpolation work.
  for(let i=start+3*Math.floor((end-1-start)/3);i>=start;i-=3){
    const a=idx?idx[i]:i,b=idx?idx[i+1]:i+1,c=idx?idx[i+2]:i+2;
    const ia=3*a,ib=3*b,ic=3*c;
    const ax=projected[ia],bx=projected[ib],cx=projected[ic];
    const ay=projected[ia+1],by=projected[ib+1],cy=projected[ic+1];
    const dx1=bx-ax,dx2=cx-ax,dy1=by-ay,dy2=cy-ay;
    const det=dx1*dy2-dx2*dy1;
    if(det===0|| (side===0 && det>0) || (side===1 && det<0))continue;
    const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx)))|0,x1=Math.min(width-1,Math.floor(Math.max(ax,bx,cx)))|0;
    if(x0>x1)continue;
    const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy)))|0,y1=Math.min(height-1,Math.floor(Math.max(ay,by,cy)))|0;
    if(y0>y1)continue;
    const az=projected[ia+2],bz=projected[ib+2],cz=projected[ic+2];
    const inv=1/det,du=dy2*inv,dv=-dy1*inv;
    for(let y=y0;y<=y1;y++){
      let u=((x0-ax)*dy2-(y-ay)*dx2)*inv,v=((y-ay)*dx1-(x0-ax)*dy1)*inv;
      let px=y*width+x0;
      for(let x=x0;x<=x1;x++,px++,u+=du,v+=dv){
        if(u<-1e-9 || v<-1e-9 || u+v>1.000000001)continue;
        const w=1-u-v,z=az*w+bz*u+cz*v;
        if(z>=depth[px]||z< -1||z>1)continue;
        depth[px]=z;if(!tags)continue;tags[px]=tag;
        const k=px*6;
        if(uv){
          data[k]=uv[a*2]*w+uv[b*2]*u+uv[c*2]*v;
          data[k+1]=uv[a*2+1]*w+uv[b*2+1]*u+uv[c*2+1]*v;
        } else {data[k]=data[k+1]=0}
        if(normals){
          data[k+2]=normals[ia]*w+normals[ib]*u+normals[ic]*v;
          data[k+3]=normals[ia+1]*w+normals[ib+1]*u+normals[ic+1]*v;
          data[k+4]=normals[ia+2]*w+normals[ib+2]*u+normals[ic+2]*v;
        } else {data[k+2]=data[k+4]=0;data[k+3]=1}
        data[k+5]=ao?(ao[a]*w+ao[b]*u+ao[c]*v):1;
      }
    }
  }
}
