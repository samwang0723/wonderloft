import * as T from 'three';

// Cache the full room at drawing-buffer resolution while animating the skinned
// actor. Keep the photographed depth for correct occlusion by nearer furniture.
export function focus(renderer,scene,camera,anchor){
 const target=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1)});
 const screen=new T.Vector2();
 const uniforms={rgb:{value:target.texture},distanceMap:{value:target.depthTexture},radius:{value:new T.Vector2()}};
 const material=new T.ShaderMaterial({uniforms,
   vertexShader:`varying vec2 tc;
     void main(){tc=uv;gl_Position=vec4(position.xy,0.,1.);}`,
   fragmentShader:`varying vec2 tc;
     uniform sampler2D rgb;
     uniform highp sampler2D distanceMap;
     uniform vec2 radius;
     void main(){
      float z=texture2D(distanceMap,tc).x;
      if(z>=.99999) discard;
      gl_FragDepth=z;
      float w=smoothstep(.008,.055,abs(z-.39394));
      vec4 c=texture2D(rgb,tc);
      if(w>.01){
        vec2 v=vec2(1.,0.);
        for(int i=0;i<16;i++){
          v=mat2(-.73737,.67549,-.67549,-.73737)*v;
          c+=textureLod(rgb,tc+radius*w*v*sqrt((float(i)+.5)/16.),0.);
        }
        c/=17.;
      }
      gl_FragColor=c;
      #include <colorspace_fragment>
     }`});
 const plate=new T.Mesh(new T.PlaneGeometry(2,2),material);
 plate.frustumCulled=false;plate.layers.set(1);plate.renderOrder=-100;
 scene.traverse(o=>{if(o.isLight)o.layers.enable(1)});
 anchor.traverse(o=>o.layers.enable(1));
 const foreground=new T.Scene();foreground.add(plate);
 let recorded='';
 // A touch display uses the same single pass as free play, avoiding a
 // second full-size color/depth buffer and its separate compositing step.
 const touch=navigator.maxTouchPoints>0||matchMedia('(pointer: coarse)').matches;
 renderer.autoClear=true;
 return function render(close,version,railMoving){
   if(!close||touch||innerWidth<=740||innerHeight<=490){
     recorded='';renderer.render(scene,camera);return false;
   }
   renderer.getDrawingBufferSize(screen);
   const key=[version,screen.x,screen.y,...camera.matrixWorld.elements,...camera.projectionMatrix.elements].join(',');
   if(recorded!==key||railMoving){
     target.setSize(screen.x,screen.y);
     uniforms.radius.value.set(3.4/innerWidth,3.4/innerHeight).multiplyScalar(Math.min(1.6,camera.zoom));
     anchor.visible=false;
     try{
       renderer.setRenderTarget(target);renderer.render(scene,camera);
       recorded=railMoving?'':key;
     }finally{renderer.setRenderTarget(null);anchor.visible=true}
   }
   camera.layers.set(1);
   try{
     renderer.render(foreground,camera);
     renderer.autoClear=false;
     renderer.render(scene,camera);
   }finally{
     camera.layers.set(0);renderer.autoClear=true;
   }
   return true;
 }
}
