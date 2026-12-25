import * as T from 'three';

// A monotone Hermite profile through the surveyed seat and exit. The
// animation and the moulded slide use the same contact surface.
const profile=[[-850,-32,0],[-774,-34,-.10],[-746,-38,-.23],[-726,-46,-.66],
 [-686,-80,-.835],[-646,-113,-.81],[-606,-145,-.80],[-566,-177,-.8],[-526,-209,-.775],
 [-486,-239,-.75],[-446,-269,-.75],[-406,-299,-.65],[-386,-309,-.37],
 [-366,-315,-.23],[-352,-318,-.26],[-343,-323,-.77],[-330,-330,-.21],
 [-310,-333,0],[-237,-327.5,0]];
function height(x){
 for(let j=1;j<profile.length;j++){
  const [b,hb,db]=profile[j];
  if(x>b)continue;
  const [a,ha,da]=profile[j-1],d=b-a,t=Math.max(0,(x-a)/d),s=1-t;
  return ha+(hb-ha)*(3-2*t)*t*t+d*t*s*(da*s-db*t);
 }
 return -327.5;
}
export const slideHeight=x=>height(x*1000)*.001;

export function chute(props,room){
 // Tuck the welded lip into the back of the new shell. Only move vertices
 // in the envelope surrounding the slide, leaving the landing and bed alone.
 const p=room.geometry.attributes.position.array;
 for(let i=0;i<p.length;i+=3){
  const x=1000*p[i],y=1000*p[i+1],z=1000*p[i+2];
  if(x< -849||x> -342||y< -329||z< -320||z> -184||y>19)continue;
  const h=height(x);
  if(y-h>47||y-h< -15)continue;
  const nearEdge=z> -207&&x< -721;
  const top=h-(nearEdge?14:3);
  if(y>top)p[i+1]=(top+.023*(y-top))*.001;
 }
 room.geometry.attributes.position.needsUpdate=true;
 const section=[[-72,-10],[-72,11],[-71.8,19],[-71,22],[-69.5,23.5],[-67.2,24],
  [-65.2,23.7],[-63.5,22.3],[-62.4,20],[-62,12],[-61,6],[-59,2.5],[-56,.7],[-51,.1]];
 for(let i=-48;i<=48;i+=4)section.push([i,0]);
 const cross=[...section,...section.slice(0,14).reverse().map(([z,y])=>[-z,y])];
 const positions=[],indices=[],uv=[],N=254,M=cross.length;
 // From the side entry the handrail grows gradually out of the shell.
 const ease=T.MathUtils.smoothstep;
 for(let i=0;i<=N;i++){
  const s=i/N,x=-848+505*s,top=height(x),lip=ease(x,-732,-695);
  const exit=ease(x,-386,-343);
  for(let j=0;j<M;j++){
   const [z,dy]=cross[j],edge=ease(z,39,66);
   const rolled=dy*(1-.18*exit);
   const seat=top+(z>0&&dy>0?rolled*lip:rolled);
   const y=seat-(1-lip)*edge*(top+44);
   const pos=positions.length/3;
   positions.push(x*.001,y*.001,(-248+z-(1-lip)*edge*6)*.001);uv.push(s,j/(M-1));
   if(i<N&&j+1<M){
    indices.push(pos,pos+1,pos+M,pos+M,pos+1,pos+M+1);
   }
  }
 }
 // Close the front edge with an eased return down to the floor.
 for(let i=1;i<=8;i++)for(let j=0;j<M;j++){
  const start=N*M+j,k=positions.length/3,t=i/8;
  const y=positions[start*3+1];
  positions.push(-.343+.0026*Math.sin(t*Math.PI*.5),y+(-.334-y)*(1-Math.cos(t*Math.PI*.5)),positions[start*3+2]);
  uv.push(1,j/(M-1));
  if(j<M-1)indices.push(k-M,k-M+1,k,k,k-M+1,k+1);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(indices);g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0xf7f3e9,roughness:.43,side:T.DoubleSide}));
 m.name='Moulded ivory slide';m.castShadow=m.receiveShadow=true;props.add(m);
}
