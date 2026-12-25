import * as T from 'three';

// The room is one stitched surface. Select finishes in model coordinates,
// independent of the UV seams. Never paint or resample the original maps.
const cloth=1,oak=2,matte=3;
function paint(a,color,amount,kind){
 a[0]=color>>16;a[1]=(color>>8)&255;a[2]=color&255;a[3]=amount;a[4]=kind;
 return true;
}
function finish(a,x,y,z){
 if(y< -334)return false;
 // Only the inset wall faces behind the loft. Its original baked silhouette
 // no longer coincides with the rail after giving the slide head clearance.
 if(y> -32&&y<360&&z< -154&&x< -858)return paint(a,0xe9e3db,.99,matte);
 if(y> -24&&x< -473&&z< -774)return paint(a,0xece4d9,.97,matte);
 if(y> -6&&y<239&&x< -501&&x> -848&&z< -330&&z> -756){
  if((z> -352||x> -532)&&y>0)return paint(a,0xb99168,.62,oak);
  if(z< -646&&y>78&&x< -547&&x> -814&&z> -717)return paint(a,0xe3c79b,.47,cloth);
  if(z> -635&&z< -404&&y>48&&y<84)return paint(a,0xe6dfd3,.56,cloth);
 }
 if(x> -85&&x< -11&&z< -232&&z> -425&&y<300&&y>56)
  return paint(a,0xae8358,.82,oak);
 // The lower bunk. The throw crosses the mattress and folds over the side.
 if(x< -490 && z< -332 && z> -769 && y< -33){
  if(x< -840 && z> -744 && y> -283)return paint(a,0xe5ded4,.97,matte);
  if(x< -774 && z> -695 && y> -201 && y< -116)return paint(a,0xc2976b,.96,oak);
  if(z< -737 || y< -315 || x> -535 && (z< -719 || z> -355))return paint(a,0xb88d65,.80,oak);
  if(z> -730 && z< -346 && y< -178){
   if(z> -569 && z< -499 && (x> -526 || y> -271))return paint(a,0xf0e5ce,.88,cloth);
   if(y< -278)return paint(a,0xd9c5a9,.94,cloth);
   if(y< -268 || z> -580)return paint(a,0x7ca29c,.96,cloth);
   if(x> -633 && z< -659)return paint(a,0xe3ad64,.97,cloth);
   if(x> -687 && z> -652)return paint(a,0x84aba5,.89,cloth);
   return paint(a,0xefe3d2,.80,cloth);
  }
  return paint(a,0xb2875f,.76,oak);
 }
 // Slide bed and the padded landing beneath the climbing wall.
 if(x< -344 && x> -845 && z> -312 && z< -184 && y< -32){
  return paint(a,0xf1eee5,.94,matte);
 }
 if(x> -482&&x< -123&&z< -445&&z> -761&&y< -291)
  return paint(a,0xe7d9c4,.89,cloth);
 // Desk. Keep the sockets, hinges, stationery and pegboard separate.
 if(x> -2&&x<437&&z< -522){
  if((y< -167&&z< -772)||(x>20&&x<421&&y< -93&&z< -778.5)||(x>28&&x<84&&y<0&&z< -776))return paint(a,0xede8df,.99,matte);
  if(x>129&&x<296&&(z> -655||y< -308)&&y< -101){
   if(y< -236)return paint(a,0x49494b,.91,matte);
   if(z> -560 && y> -199)return paint(a,0xc4b7a5,.90,matte);
   return paint(a,y< -196?0x9bb4b2:0xd8b488,.89,y< -196?cloth:oak);
  }
  if(y< -211&&x>24&&x<132&&z> -761)return paint(a,0xc19b76,.88,cloth);
  if(x>162&&x<261&&z< -675&&z> -764&&y> -152&&y< -91)
   return paint(a,0x77797c,.73,matte);
  if(x>48&&x<162&&z> -739&&z< -677&&y> -144&&y<1)
   return paint(a,0x536663,.72,matte);
  if(y< -149&&z> -770&&x<434)
    return paint(a,0xbb9368,y< -193&&x>313?.91:.67,oak);
 }
 // Bleed around the cabinet plinth, wall hooks and toy baskets.
 if(x>443&&x<890&&z< -636){
  if(y< -313&&z> -727)return paint(a,0xa67e56,.89,oak);
  if(x<512&&y< -276&&z> -696)return paint(a,0xb28d68,.87,oak);
  if(x>676&&z< -771&&y> -170&&y<48)return paint(a,0xac8866,.80,oak);
  if(x>679&&x<874&&z> -713&&y< -169&&y> -221)return paint(a,0xdbbc94,.47,cloth);
 }
 // Keep the window joinery a consistent, lightly grained ivory.
 if(x< -752&&z>135&&z<645&&y< -216&&y> -332&&x> -845)
  return paint(a,0xe2d9ce,.32,matte);
 // Woven canvas. Keep the tent poles, toys, picture window and hem visible.
 if(x>445&&x<847&&z>60&&z<452){
  if(y< -326&&x>482&&x<820&&z>96&&z<388)
   return paint(a,0xe9decc,.97,cloth);
  if(y> -320&&y< -133 && (z>279||x>760||x<557))
   return paint(a,0xeee2cf,.30,cloth);
 }
 if(x< -750 && z>105&&z<670&&y> -238&&y< -170)return paint(a,0xe8dac7,.32,cloth);
 return false;
}

// Seamless multi-scale grain, slubs, and interlaced yarn in one small map.
// The GPU uses mipmaps so close-up fibres disappear smoothly at room scale.
function mill(){
 const size=512,im=new Uint8Array(size*size*4);
 let seed=401;const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296-.5);
 const line=Float32Array.from({length:size},random),slub=Float32Array.from({length:size},random);
 const sn=Math.sin,tau=Math.PI*2/size;
 for(let j=0,k=0;j<size;j++){
  for(let i=0;i<size;i++,k+=4){
   const warp=sn(i*tau+.46*sn(j*tau*3))*3+1.3*sn(i*tau*3+j*tau);
   const b=j+warp,v=line[(b|0)&511],u=sn(b*tau*10+sn(b*tau*3)*2.6);
   im[k]=128+22*u+9*sn(b*tau*34)+v*29+random()*18;
   im[k+1]=128+13*slub[i]+19*line[j]+random()*47+17*sn(i*tau*128)*sn(j*tau*128);
   im[k+2]=128+58*random();im[k+3]=255;
  }
 }
 const map=new T.DataTexture(im,size,size,T.RGBAFormat);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.generateMipmaps=true;
 map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;
 map.anisotropy=4;map.needsUpdate=true;map.name='Linen and ash';
 return map;
}
export function installFinishes(mat,geo){
 const p=geo.attributes.position.array,n=p.length/3,a=[0,0,0,0,0];
 const tint=new Uint8Array(n*4),kind=new Uint8Array(n*2);
 for(let i=0;i<n;i++){
  if(!finish(a,p[i*3]*1000,p[i*3+1]*1000,p[i*3+2]*1000))continue;
  const f=a[3];
  tint[i*4]=a[0]*f;tint[i*4+1]=a[1]*f;tint[i*4+2]=a[2]*f;tint[i*4+3]=255*f;
  if(a[4]===cloth)kind[i*2]=255;
  if(a[4]===oak)kind[i*2+1]=255;
 }
 geo.setAttribute('refinish',new T.BufferAttribute(tint,4,true));
 geo.setAttribute('fibre',new T.BufferAttribute(kind,2,true));
 const map=mill();
 mat.userData.mill=map.image.data;
 const prior=mat.onBeforeCompile,key=mat.customProgramCacheKey();
 mat.onBeforeCompile=function(sh,renderer){
  prior.call(this,sh,renderer);
  sh.uniforms.finishes={value:map};
  sh.vertexShader='attribute vec4 refinish; attribute vec2 fibre; varying vec4 vTint; varying vec2 vFibre;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvTint=refinish;vFibre=fibre;');
  sh.fragmentShader='uniform sampler2D finishes; varying vec4 vTint; varying vec2 vFibre;\n'+sh.fragmentShader
   .replace('#include <normal_fragment_begin>',`
    #include <normal_fragment_begin>
    vec3 basis=abs(inverseTransformDirection(normal,viewMatrix));
    vec3 mixAxis=basis*basis; mixAxis*=mixAxis;
    mixAxis/=max(.001,dot(mixAxis,vec3(1.)));
    vec3 fpos=vAt*vec3(5.,5.,5.);
    vec3 grain=texture2D(finishes,fpos.zy).rgb*mixAxis.x+
               texture2D(finishes,fpos.xz).rgb*mixAxis.y+
               texture2D(finishes,fpos.xy).rgb*mixAxis.z-.502;
    float linen=vFibre.x, ash=vFibre.y;
    vec3 base=sRGBTransferEOTF(vec4(vTint.rgb/max(vTint.a,.001),1.)).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,base,vTint.a);
    diffuseColor.rgb*=1.+ash*grain.r*.86+linen*grain.g*.93+grain.b*.085;
    roughnessFactor=mix(roughnessFactor, .62+.31*linen-.09*ash+grain.b*.29,vTint.a);
    metalnessFactor*=1.-vTint.a;
    vec3 smoothFinish=normal;
   `)
   .replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    normal=normalize(mix(normal,smoothFinish,vTint.a*.90)+
      mat3(viewMatrix)*vec3(grain.b,grain.g,grain.r)*(.12*ash+.31*linen));
   `);
 };
 mat.customProgramCacheKey=()=>key+'|finishes1';
}

export function sampleFinish(a,pix,srgb,x,y,z,nx,ny,nz,r,g,b){
 if(!finish(a,x*1000,y*1000,z*1000))return false;
 const u=Math.abs(nx)>Math.abs(nz)&&Math.abs(nx)>Math.abs(ny)?z:x;
 const v=Math.abs(ny)>Math.abs(nx)&&Math.abs(ny)>Math.abs(nz)?z:y;
 const idx=4*((Math.floor(u*2560)&511)+(Math.floor(v*2560)&511)*512);
 const gain=a[4]===matte?1:1+(pix[idx+(a[4]===cloth?1:0)]-128)*.0024;
 a[0]=(r+(srgb[a[0]]-r)*a[3])*gain;
 a[1]=(g+(srgb[a[1]]-g)*a[3])*gain;
 a[2]=(b+(srgb[a[2]]-b)*a[3])*gain;
 return true;
}
