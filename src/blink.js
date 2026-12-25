// The Meshy boy has the iris and skin on one surface, with UV seams through
// both eyes. Track each lid in the model's bind pose so the iris stays still.
const varyings = /* glsl */`
varying vec3 vLidCoord;
varying vec3 vLidNormal;
`;

const vertex = /* glsl */`
#include <begin_vertex>
vLidCoord = vec3(position.x + .00034, 1.066 - position.y, position.z) * 1000.;
float eyeX = (abs(vLidCoord.x) - 31.) / 13.6;
vec3 lidNormal = vec3(sign(vLidCoord.x) * (.18 + .47 * eyeX),
                      -.22 - .064 * vLidCoord.y, 1.);
#ifdef USE_SKINNING
  lidNormal = mat3(skinMatrix) * lidNormal;
#endif
vLidNormal = normalMatrix * lidNormal;
`;

const fragment = /* glsl */`
#include <normal_fragment_maps>
if (uBlink > .001) {
  // x runs from tear duct (-1) to outer corner (+1), y is mm down.
  float x = (abs(vLidCoord.x) - 31.) / 13.6;
  float y = vLidCoord.y;
  float aa = clamp(fwidth(y) * .5, .22, 2.);
  if (vLidCoord.z > 57. && abs(x) < 1.3 && abs(y) < 9.) {
    // Cubics fitted to the upper rim and the closed lash line. The lower
    // rim follows a shallower curve and travels only about a millimeter.
    float top = -4.55 + x * (-.20 + x * (5.67 - 1.73*x));
    float bottom = 4.38 + x * (.47 + x * (-4.46 + x * (-1.76 + 2.16*x)));
    float closed = 3.18 + x * (-.55 + x * (-1.66 - .58*x));
    float upper = mix(top, closed, uBlink);
    float lower = mix(bottom, closed, uBlink);
    float edge = smoothstep(.0, .15, uBlink) * smoothstep(-1.1, -.87, x)
               * (1. - smoothstep(.87, 1.19, x));
    float fade = smoothstep(top - 3.7, top - .38, y)
               * (1. - smoothstep(bottom + .35, bottom + 3.9, y));
    float aperture = smoothstep(-aa, aa, y - upper) * smoothstep(-aa, aa, lower - y)
                   * smoothstep(.0, 2.*aa, lower - upper);
    float cover = edge * fade * (1. - aperture);

    // Sampled skin color in linear RGB. Retain the scene's PBR lighting
    // while attenuating relief and specular highlights of the hidden eye.
    float shade = 1. - .12*x*x - .102*smoothstep(-.5, 3.7, y);
    shade *= 1. - .16 * exp(-abs(y - top + 1.55) * 2.7);
    shade *= 1. - .115 * exp(-abs(y - lower) * 1.1);
    vec3 lid = vec3(.799, .469, .367) * shade;
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuse * lid, cover);
    normal = normalize(mix(normal, normalize(vLidNormal), .95 * cover));
    roughnessFactor = mix(roughnessFactor, .79, cover);

    // Taper the lashes at the corners and soften them at room scale.
    float width = .415 * (.78 + .17*x - .28*x*x);
    float d = abs(y - upper);
    float ink = (1. - smoothstep(max(.0, width-aa), width+aa, d)) * min(1., width/aa);
    ink = (.88*ink + .12*exp(-d*1.25)) * edge * smoothstep(-1., -.65, x);
    diffuseColor.rgb = mix(diffuseColor.rgb, diffuse * vec3(.025,.006,.004), ink);
  }
}
`;

// Install once on the original MeshStandardMaterial. 0 = open, 1 = shut.
export function blink(material) {
  const amount = {value: 0};
  const previous = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.onBeforeCompile = function(shader, renderer) {
    previous.call(this, shader, renderer);
    shader.uniforms.uBlink = amount;
    shader.vertexShader = varyings + shader.vertexShader.replace('#include <begin_vertex>', vertex);
    shader.fragmentShader = 'uniform float uBlink;\n' + varyings
      + shader.fragmentShader.replace('#include <normal_fragment_maps>', fragment);
  };
  material.customProgramCacheKey = () => key + '|meshy-lids-v1';
  material.needsUpdate = true;
  return amount;
}
