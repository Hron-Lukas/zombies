// Post-processing: a cinematic transfer of the scene to the canvas.
// The scene is first rendered into an HDR render target (half-float, 4x MSAA), then
// one full-screen quad applies ACES tonemapping, subtle color grading
// (cool shadows / warm highlights), vignette, film grain and a faint
// chromatic aberration at the edges. One extra draw call, no dependency on
// EffectComposer.
import * as THREE from 'three';

// ACES filmic – the same fit three.js uses in ACESFilmicToneMapping.
const FRAG = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D tDiffuse;
uniform vec2 uResolution;
uniform float uTime;
uniform float uExposure;
uniform float uVignette;
uniform float uGrain;

vec3 rrtAndOdtFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}

vec3 acesFilmic(vec3 color) {
  const mat3 inputMat = mat3(
    0.59719, 0.07600, 0.02840,
    0.35458, 0.90834, 0.13383,
    0.04823, 0.01566, 0.83777
  );
  const mat3 outputMat = mat3(
     1.60475, -0.10208, -0.00327,
    -0.53108,  1.10813, -0.07276,
    -0.07367, -0.00605,  1.07602
  );
  color *= uExposure / 0.6;
  color = inputMat * color;
  color = rrtAndOdtFit(color);
  color = outputMat * color;
  return clamp(color, 0.0, 1.0);
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  vec2 d = uv - 0.5;

  // Very subtle chromatic blur – just so the image edge does not look "digital".
  float ca = 0.0011 * dot(d, d);
  vec3 col;
  col.r = texture2D(tDiffuse, uv + d * ca).r;
  col.g = texture2D(tDiffuse, uv).g;
  col.b = texture2D(tDiffuse, uv - d * ca).b;

  col = acesFilmic(max(col, 0.0));

  // sRGB encode – the render target is linear. Grading is done only in display
  // space; contrast in linear space would otherwise crush the shadows.
  vec3 lo = col * 12.92;
  vec3 hi = 1.055 * pow(col, vec3(1.0 / 2.4)) - 0.055;
  col = mix(lo, hi, step(vec3(0.0031308), col));

  // Split toning: shadows toward cool blue, highlights toward warm yellow. It keeps the night
  // character but must not tint the sky purple.
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 shadowTint = vec3(0.92, 0.98, 1.08);
  vec3 highTint = vec3(1.05, 1.0, 0.93);
  col *= mix(shadowTint, highTint, smoothstep(0.05, 0.55, luma));

  // A gentle gamma curve instead of linear contrast: it lifts the shadows (otherwise
  // contrast would crush them to black) and slightly flattens the highlights.
  col = pow(max(col, 0.0), vec3(0.84));

  // Very slight desaturation – less "video game" color.
  float luma2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(luma2), col, 0.93);

  // Vignette only as subtle framing; the corners must not disappear.
  float vig = 1.0 - smoothstep(0.55, 1.35, length(d) * 1.5);
  col *= mix(1.0, vig, uVignette);

  // Film grain (static for reduced-motion, otherwise slightly pulsing).
  float n = hash(uv * uResolution + fract(uTime * 0.6) * 137.0) - 0.5;
  col += n * uGrain;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const VERT = /* glsl */`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

export class PostFX {
  constructor(renderer, scene, camera, opts = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;

    const reduced = window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    this.rt = new THREE.WebGLRenderTarget(size.x, size.y, {
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      depthBuffer: true,
      stencilBuffer: false,
      // On touch 2× MSAA is enough; on desktop it stays 4×.
      samples: opts.samples ?? 4,
    });
    this.rt.texture.name = 'SceneHDR';

    this.material = new THREE.ShaderMaterial({
      name: 'PostGrade',
      uniforms: {
        tDiffuse: { value: this.rt.texture },
        uResolution: { value: new THREE.Vector2(size.x, size.y) },
        uTime: { value: 0 },
        // Exposure is taken from the renderer, so the setting stays in one place.
        uExposure: { value: renderer.toneMappingExposure },
        uVignette: { value: 0.3 },
        uGrain: { value: reduced ? 0.01 : 0.03 },
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });

    this.postScene = new THREE.Scene();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.material);
    this.quad.frustumCulled = false;
    this.postScene.add(this.quad);
    this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    // Tonemapping is done only by the post shader; scene materials render linear HDR.
    this.exposure = renderer.toneMappingExposure;
    renderer.toneMapping = THREE.NoToneMapping;
  }

  setSize() {
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    this.rt.setSize(size.x, size.y);
    this.material.uniforms.uResolution.value.set(size.x, size.y);
  }

  render(now) {
    const r = this.renderer;
    this.material.uniforms.uTime.value = now;
    r.setRenderTarget(this.rt);
    // renderer.clear() is not needed – autoClear (the default) clears the target itself;
    // a manual clear would only double the write into the whole HDR buffer.
    r.render(this.scene, this.camera);
    r.setRenderTarget(null);
    r.render(this.postScene, this.postCamera);
  }

  dispose() {
    this.rt.dispose();
    this.quad.geometry.dispose();
    this.material.dispose();
  }
}
