import {ShaderChunk} from 'three';

// The two scans use tangent-space normals and packed metallic/roughness.
// Source normal B is 215..255. Packed R is 255 and G is 59..200.
// Zero or white samples from a failed GPU upload are outside these ranges,
// including after normal bilinear and mipmap filtering.
const normal=ShaderChunk.normal_fragment_maps.replace(
 'mapN.xy *= normalScale;',
 `if (mapN.z < .5 || max(abs(mapN.x), abs(mapN.y)) > .85) {
    mapN = vec3(0., 0., 1.);
  }
  mapN.xy *= normalScale;`
);
const metallic=ShaderChunk.metalnessmap_fragment.replace(
 'metalnessFactor *= texelMetalness.b;',
 'metalnessFactor *= (texelMetalness.r < .5 || texelMetalness.b > .6) ? 0. : texelMetalness.b;'
);

// Wrap existing hooks AFTER eyelids and window lighting. Both keep their
// original uniforms and source chunks. Never mutate Three's global shaders.
export function guardSurface(material,matte){
 const previous=material.onBeforeCompile,key=material.customProgramCacheKey();
 const rough=ShaderChunk.roughnessmap_fragment.replace(
   'roughnessFactor *= texelRoughness.g;',
   `roughnessFactor *= (texelRoughness.r < .5 || texelRoughness.g < .16 || texelRoughness.g > .85) ? ${matte.toFixed(2)} : texelRoughness.g;`
 );
 material.onBeforeCompile=function(shader,renderer){
   previous.call(this,shader,renderer);
   shader.fragmentShader=shader.fragmentShader
     .replace('#include <normal_fragment_maps>',normal)
     .replace('#include <roughnessmap_fragment>',rough)
     .replace('#include <metalnessmap_fragment>',metallic);
 };
 material.customProgramCacheKey=()=>key+'|surface-v1-'+matte;
 material.needsUpdate=true;
}
