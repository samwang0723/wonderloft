import {DataTexture,RGFormat,LinearMipmapLinearFilter,LinearFilter} from 'three';

// One continuous field across the original floor triangles. Their UV islands
// have different scales, so each plank is cut in room space, parallel to Z.
// RG8 stores linear luminance and the cross-grain slope of a satin finish.
const size=2048;
// The scanned floor is sparsely triangulated. Catch the last centimetres
// around chair feet, cushions and the railway separately from broad room AO.
// Project only the fixed room mesh, before objects are added to the stage.
function contact(data,positions){
 const n=size/4,field=new Float32Array(n*n),tmp=new Float32Array(n*n);
 for(let i=0;i<positions.length;i+=3){
   const h=positions[i+1]+.3355;
   if(h<.00135||h>.058)continue;
   const u=(positions[i+2]+1)*(n/2)|0,v=(positions[i]+1)*(n/2)|0;
   const at=v*n+u;
   field[at]=Math.max(field[at],1-h/.058);
 }
 // Separable tent kernel at two radii. Keep a dark core under small feet.
 function blur(radius){
   const vertical=radius*n;
   for(let i=radius;i<n*n-radius;i++)
     tmp[i]=.25*(field[i-radius]+2*field[i]+field[i+radius]);
   for(let i=vertical;i<n*n-vertical;i++)
     field[i]=.25*(tmp[i-vertical]+2*tmp[i]+tmp[i+vertical]);
 }
 blur(1);
 const near=field.slice();blur(2);blur(4);
 for(let i=0;i<n*n;i++)field[i]=1-.48*near[i]-.29*field[i];
 for(let y=2;y<size-2;y++){
   const offset=y*size,fy=(y-1.5)*.25,j=fy|0,dy=fy-j;
   for(let x=2;x<size-2;x++){
     const fx=(x-1.5)*.25,i=fx|0,dx=fx-i,at=i+j*n;
     const a=(1-dx)*field[at]+dx*field[at+1],b=(1-dx)*field[at+n]+dx*field[at+n+1];
     data[2*(offset+x)]*=a+(b-a)*dy;
   }
 }
}

function boards(positions){
 const data=new Uint8Array(size*size*2);
 let seed=117;
 function random(){
   seed=(Math.imul(1664525,seed)+1013904223)>>>0;
   return seed/4294967296;
 }
 // Unequal lengths, staggered butt joints, roughly 17 cm wide by 1.7 m.
 const width=49,grain=new Float32Array(4096),fibres=new Float32Array(1024);
 for(let j=0;j<grain.length;j++)grain[j]=random()-.5;
 for(let row=0;row<size;row+=width){
   for(let left=-Math.floor(random()*440);left<size;){
     const length=334+Math.floor(random()*291),end=Math.min(size,left+length);
     const value=127+(random()-.5)*20,heart=(random()*2-.5)*width;
     const pitch=.185+.195*random(),rise=16+random()*39,tilt=(random()-.5)*.053;
     const bow=2+random()*6,phase=random()*6,period=.004+random()*.012;
     const knot=random()<.185?left+30+random()*(length-60):-2000;
     const knotY=6+random()*(width-12),radius=1.9+random()*3.7;
     const offset=random()*256;
     for(let i=0;i<fibres.length;i++)fibres[i]=(random()-.5)*21;
     for(let col=Math.max(0,left);col<end;col++){
       const t=col-left,across=t-length*.5;
       const center=heart+tilt*across+bow*Math.sin(phase+t*period)+.65*Math.sin(phase*.63+t*.043);
       const depth=rise+.00013*across*across+1.25*Math.sin(phase+t*.024);
       const dx=(col-knot)*.49/radius,shift=dx*dx;
       const endShade=t===0?-48:t===1?5:t===length-1?-10:0;
       const limit=Math.min(width,size-row);
       for(let i=0;i<limit;i++){
         const at=2*((row+i)*size+col);
         const dy=(i-knotY)/radius,d=shift+dy*dy;
         const v=i-center+(d<300?(i-knotY)*3/(1+d*.47):0);
         const ring=Math.sqrt(depth*depth+v*v)*pitch+offset;
         // Slender porous spring growth and broad latewood.
         const growth=ring-Math.floor(ring);
         const stripe=grain[(ring*17|0)&4095]*7+grain[(ring*3|0)&4095]*15;
         const lines=stripe+(growth<.21?-13+growth*56:3);
         const fibre=fibres[(v*2+offset+t*.009+1024|0)&1023];
         const fleck=grain[((col*1321)^(i*7127))&4095]*16;
         const eye=d<4?d<1?43*(d-1)-21:Math.sin(d*8)*(4-d)*4:0;
         const joint=i===0?-46:i===1?6:i===width-1?-14:0;
         const a=value+lines+fibre+fleck+eye+endShade+joint;
         data[at]=Math.max(12,a);
         data[at+1]=i===0?73:i===1?183:i===width-1?91:Math.max(47,Math.min(209,128+(a-data[at-size*2])*.52));
       }
     }
     left+=length;
   }
 }
 contact(data,positions);
 const map=new DataTexture(data,size,size,RGFormat);
 map.name='Oak boards';map.generateMipmaps=true;
 map.minFilter=LinearMipmapLinearFilter;map.magFilter=LinearFilter;
 map.anisotropy=6;map.needsUpdate=true;
 return map;
}

export function installOak(mat,geo,map=boards(geo.attributes.position.array)){
 mat.userData.oak=map.image.data;
 const previous=mat.onBeforeCompile,key=mat.customProgramCacheKey();
 mat.onBeforeCompile=function(shader,renderer){
   previous.call(this,shader,renderer);
   shader.uniforms.oakBoards={value:map};
   shader.fragmentShader='uniform sampler2D oakBoards;\n'+shader.fragmentShader
    .replace('#include <normal_fragment_begin>',`
      #include <normal_fragment_begin>
      vec3 oakUp=mat3(viewMatrix)*vec3(0.,1.,0.);
      float oakWeight=(1.-smoothstep(.00038,.00135,abs(vAt.y+.3355)))*smoothstep(.72,.99,dot(normal,oakUp));
      vec2 oakUV=vAt.zx*.5+.5,oakDx=dFdx(oakUV),oakDy=dFdy(oakUV);
      float oakSlope=0.;
      if(oakWeight>0.){
        vec2 oakSample=textureGrad(oakBoards,oakUV,oakDx,oakDy).rg;
        // Retain the original surface on a failed all-black or white upload.
        if(oakSample.g<.17||oakSample.g>.83)oakWeight=0.;
        oakSlope=(oakSample.g-.502)*.36;
        vec3 oakColor=vec3(.828,.527,.289)*oakSample.r;
        diffuseColor.rgb=mix(diffuseColor.rgb,oakColor,.935*oakWeight);
        roughnessFactor=mix(roughnessFactor,.50-.12*(oakSample.r-.5),oakWeight);
        metalnessFactor*=1.-oakWeight;
      }
    `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      if(oakWeight>0.){
        vec3 oakGrain=normalize(oakUp+mat3(viewMatrix)*vec3(oakSlope,0.,0.));
        normal=normalize(mix(normal,oakGrain,oakWeight*.85));
      }
    `);
 };
 mat.customProgramCacheKey=()=>key+'|oak-v1';
 return map;
}

// Match the GPU's bilinear colour sampling on the software fallback.
export function sampleOak(out,data,x,y,z,ny,r,g,b){
 const distance=Math.abs(y+.3355);
 if(distance>=.00135||ny<.72||Math.abs(x)>.99||Math.abs(z)>.99)return false;
 const u=(z+1)*size*.5-.5,v=(x+1)*size*.5-.5;
 const col=u|0,row=v|0,s=u-col,t=v-row;
 const at=2*(row*size+col),next=at+2*size;
 const luminance=((data[at]*(1-s)+data[at+2]*s)*(1-t)+(data[next]*(1-s)+data[next+2]*s)*t)/255;
 const a=Math.min(1,Math.max(0,(distance-.00038)/.00097)),n=Math.min(1,(ny-.72)/.27);
 const f=.935*(1-a*a*(3-2*a))*n*n*(3-2*n);
 out[0]=r+f*(.828*luminance-r);
 out[1]=g+f*(.527*luminance-g);
 out[2]=b+f*(.289*luminance-b);
 return true;
}
