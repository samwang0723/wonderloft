import {BufferAttribute} from 'three';

// The scan has the chute welded to the underside of the upper bunk. Separate
// only the common seam vertices. Every source triangle retains its original
// UVs and winding. Shorten the upper bunk and its gable as a single module.
export function clearance(g){
 const p=g.attributes.position.array,idx=g.index.array,n=p.length/3;
 const bits=new Uint8Array(n),upper=new Uint8Array(idx.length/3);
 for(let j=0,i=0;j<idx.length;j+=3,i++){
   const r=idx[j],s=idx[j+1],t=idx[j+2];
   const a=r*3,b=s*3,c=t*3;
   let bit=1;
   if(p[a]<-.48&&p[a+2]<-.08){
     const x=(p[a]+p[b]+p[c])/3,y=(p[a+1]+p[b+1]+p[c+1])/3,z=(p[a+2]+p[b+2]+p[c+2])/3;
     if(x<-.485&&x>-.85&&z<-.115&&z>-.757&&y>-.019&&y<.351&&!(x>-.56&&y>.337)){
       bit=2;upper[i]=1;
     }
   }
   bits[r]|=bit;bits[s]|=bit;bits[t]|=bit;
 }
 const seams=new Map();
 for(let i=0;i<n;i++)if(bits[i]===3)seams.set(i,n+seams.size);
 for(const [key,attr] of Object.entries(g.attributes)){
   const a=attr.array,size=attr.itemSize;
   const out=new a.constructor((n+seams.size)*size);out.set(a);
   for(const [from,to] of seams)for(let k=0;k<size;k++)out[to*size+k]=a[from*size+k];
   g.setAttribute(key,new BufferAttribute(out,size,attr.normalized));
 }
 for(let i=0;i<upper.length;i++)if(upper[i]){
   for(let j=i*3;j<i*3+3;j++)if(bits[idx[j]]===3)idx[j]=seams.get(idx[j]);
 }
 const a=g.attributes.position.array,norm=g.attributes.normal.array;
 for(let j=0,i=0;j<a.length;j+=3,i++){
   const x=a[j],y=a[j+1],z=a[j+2];
   if(i>=n||bits[i]===2){
     a[j+2]=-.757+(z+.757)*.70;
     const len=Math.hypot(norm[j],norm[j+1],norm[j+2]/.7)||1;
     norm[j]/=len;norm[j+1]/=len;norm[j+2]/=.7*len;
   }else if(x>-.854&&x<-.507&&z>-.184&&z<-.15&&y>-.056&&y<0){
     // Form a low threshold between the landing and slide. Leave enough
     // thickness for the wood trim without collapsing the rail triangles.
     const rise=Math.min(1,Math.max(0, (x+.744)/.018));
     const lip=-.056+.264*(y+.056);
     a[j+1]=lip+(y-lip)*rise;
   }else if(x<-.84&&x>-.869&&y>.191&&y<.249&&z>-.326&&z<-.134){
     // Flatten the former left gable junction back against the wall.
     a[j]=-.862+.045*(x+.862);
   }else if(x>-.84&&x<-.354&&z>-.319&&z<-.17&&y<-.01){
     // Level the chute across its width, keeping the moulded raised edges.
     const top=x<-.737?-.039-.138*(x+.737):x<-.60?-.039-.825*(x+.737):x<-.4?-.152-.765*(x+.60):-.305-.29*(x+.4);
     const error=y-top,section=Math.min(.32,Math.max(0,(-x-.361)*.81));
     if(Math.abs(error)<.042){
       const edge=Math.min(1,(.042-Math.abs(error))/.014);
       a[j+1]-=section*(z+.248)*edge;
     }
   }
 }
 g.index.needsUpdate=true;
}
