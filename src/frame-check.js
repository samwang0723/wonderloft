// Inspect the actual draw before the browser releases the default framebuffer.
// Count only opaque pixels so the transparent sky never counts as a dark wall.
export function blackFrame(rgba,night){
 let solid=0,dark=0;
 for(let i=0;i<rgba.length;i+=4){
   if(rgba[i+3]<225)continue;
   solid++;
   if(Math.max(rgba[i],rgba[i+1],rgba[i+2])<(night?20:24))dark++;
 }
 return solid>=64&&dark>solid*.55;
}

export function frameProbe(){
 const thumbnail=document.createElement('canvas');
 thumbnail.width=thumbnail.height=64;
 const ctx=thumbnail.getContext('2d',{willReadFrequently:true});
 return (canvas,night)=>{
   if(!ctx)return false;
   try{
     ctx.clearRect(0,0,64,64);
     ctx.drawImage(canvas,0,0,64,64);
     return blackFrame(ctx.getImageData(0,0,64,64).data,night);
   }catch{
     // Devices denying readback should still be able to draw normally.
     return false;
   }
 };
}

// A cached layer can fail independently of WebGL. Retry the direct pass
// before switching renderers so a bad cache never disables a healthy GPU.
export function recoverFrame(cached,dark,direct,fallback){
 if(!dark())return;
 if(cached){
   direct();
   if(!dark())return;
 }
 fallback();
}
