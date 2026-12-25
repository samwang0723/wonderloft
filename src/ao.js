// Multiscale tangent-sphere AO for the Wonderland loft, in original GLB space.
export function occlusion(positions, normals, indices, details=[]) {
  const p=positions,n=normals,idx=indices;
  let w=320,h=144,d=288;
  const pitch=160;
  const cells=new Uint8Array(w*h*d);
  const tmp=new Uint8Array(cells.length);
  const a32=new Uint32Array(cells.buffer),b32=new Uint32Array(tmp.buffer);
  // Mark every vertex, then fill larger triangle interiors to avoid gaps on planar surfaces.
  for(let i=0;i<p.length;i+=3){
    const x=p[i]*pitch+w/2, y=p[i+1]*pitch+h/2, z=p[i+2]*pitch+d/2;
    cells[(x|0)+w*((y|0)+h*(z|0))]=60;
  }
  for(let i=0;i<idx.length;i+=3){
    const ia=idx[i]*3,ib=idx[i+1]*3,ic=idx[i+2]*3;
    const u=(p[ib]-p[ia])*pitch,v=(p[ib+1]-p[ia+1])*pitch,t=(p[ib+2]-p[ia+2])*pitch,
          a=(p[ic]-p[ia])*pitch,b=(p[ic+1]-p[ia+1])*pitch,c=(p[ic+2]-p[ia+2])*pitch;
    const l=Math.max(Math.abs(u),Math.abs(v),Math.abs(t),Math.abs(a),Math.abs(b),Math.abs(c));
    if(l<.9) continue;
    const x=p[ia]*pitch+w/2,y=p[ia+1]*pitch+h/2,z=p[ia+2]*pitch+d/2;
    const count=Math.ceil(l*1.2);
    const delta=1/count;
    for(let k=0;k<=count;k++) {
      const f=k*delta;
      for(let j=(k===0?1:0);j<=count-k;j++){
        const s=j*delta;
        cells[((x+f*u+s*a)|0)+w*(((y+f*v+s*b)|0)+h*((z+f*t+s*c)|0))]=60;
      }
    }
  }
  const ao=new Float32Array(p.length/3);
  // Sample the same light field on fitted covers, furniture and joinery.
  // They sit on the scan, so voxelising them again would double the shadow.
  const surfaces=[{p,n,ao},...details];
  for(let level=0;level<5;level++) {
    const plane=w*h, len=plane*d;
    const buf=cells;
    if(level>0){
      // Suppress wrapping artifacts near the edge of smaller grids.
      for(let i=0;i<len;i+=w){buf[i]=buf[i+w-1]=0}
      for(let i=0;i<len;i+=plane){buf.fill(0,i,i+w);buf.fill(0,i+plane-w,i+plane)}
      tmp.fill(0,0,plane);tmp.fill(0,len-plane,len);
    }
    // Blur four samples per word. Occupancy capped at 60 keeps byte lanes independent.
    const line=w>>>2,slab=plane>>>2,size=len>>>2,mask=0x3f3f3f3f,round=0x02020202;
    for(let i=1;i<size-1;i++) {
      const v=a32[i],a=(v<<8)|(a32[i-1]>>>24),b=(v>>>8)|(a32[i+1]<<24);
      b32[i]=((a+v+v+b+round)>>>2)&mask;
    }
    for(let i=line;i<size-line;i++) a32[i]=((b32[i-line]+2*b32[i]+b32[i+line]+round)>>>2)&mask;
    for(let i=slab;i<size-slab;i++) b32[i]=((a32[i-slab]+2*a32[i]+a32[i+slab]+round)>>>2)&mask;
    const weight=[.37,.32,.25,.18,.12][level];
    // Trilinear sampling along the vertex normal at progressively wider distances.
    // The 1.85-cell offset and low-end bias suppress self-shadowing on flat surfaces.
    const scale=pitch/(1<<level);
    const tx=w/2-.5,ty=h/2-.5,tz=d/2-.5;
    for(const {p,n,ao} of surfaces)for(let j=0,i=0;j<ao.length;j++,i+=3){
      const x=p[i]*scale+tx+n[i]*1.85,
            y=p[i+1]*scale+ty+n[i+1]*1.85,
            z=p[i+2]*scale+tz+n[i+2]*1.85;
      if(x<0||x>=w-1||y<0||y>=h-1||z<0||z>=d-1)continue;
      const a=x|0,b=y|0,c=z|0, u=x-a,v=y-b,t=z-c;
      const k=a+w*b+plane*c,m=k+plane;
      const s=((tmp[k]*(1-u)+tmp[k+1]*u)*(1-v)+(tmp[k+w]*(1-u)+tmp[k+w+1]*u)*v)*(1-t)
        + ((tmp[m]*(1-u)+tmp[m+1]*u)*(1-v)+(tmp[m+w]*(1-u)+tmp[m+w+1]*u)*v)*t;
      ao[j]+=weight*Math.max(0,4*s-16);
    }
    if(level===4)break;
    // Halving resolution divides surface area by four. Reuse the old volume.
    let dst=0;
    for(let z=0;z<d;z+=2){
      for(let y=0;y<h;y+=2){
        for(let i=z*plane+y*w, end=i+w;i<end;i+=2){
          const j=i+plane;
          const total=tmp[i]+tmp[i+1]+tmp[i+w]+tmp[i+w+1]+tmp[j]+tmp[j+1]+tmp[j+w]+tmp[j+w+1];
          buf[dst++]=Math.min(60,(total+2)>>2);
        }
      }
    }
    w>>=1;h>>=1;d>>=1;
  }
  for(const {ao} of surfaces)for(let j=0;j<ao.length;j++)ao[j]=.35+.65*Math.exp(-ao[j]/100);
  return ao;
}
