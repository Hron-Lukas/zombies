// Post-processing: filmový přepis scény do plátna.
// Scéna se nejdřív vykreslí do HDR render targetu (half-float, 4x MSAA), pak
// jeden plný obdélník aplikuje ACES tonemapping, jemné barevné grading
// (chladné stíny / teplé odlesky), vinětu, filmové zrno a nepatrnou
// chromatickou aberaci u krajů. Jeden draw call navíc, žádná závislost na
// EffectComposeru.
import * as THREE from 'three';

// ACES filmic – stejný fit, jaký používá three.js v ACESFilmicToneMapping.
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

  // Velmi jemné chromatické rozostření – jen aby kraj obrazu nebyl „digitální“.
  float ca = 0.0011 * dot(d, d);
  vec3 col;
  col.r = texture2D(tDiffuse, uv + d * ca).r;
  col.g = texture2D(tDiffuse, uv).g;
  col.b = texture2D(tDiffuse, uv - d * ca).b;

  col = acesFilmic(max(col, 0.0));

  // sRGB encode – render target je lineární. Grading se dělá až v displejovém
  // prostoru; kontrast v lineárním prostoru by jinak rozdrtil stíny.
  vec3 lo = col * 12.92;
  vec3 hi = 1.055 * pow(col, vec3(1.0 / 2.4)) - 0.055;
  col = mix(lo, hi, step(vec3(0.0031308), col));

  // Split toning: stíny do studené modré, světla do teplé žluti. Drží noční
  // charakter, ale nesmí obarvit oblohu do fialova.
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 shadowTint = vec3(0.92, 0.98, 1.08);
  vec3 highTint = vec3(1.05, 1.0, 0.93);
  col *= mix(shadowTint, highTint, smoothstep(0.05, 0.55, luma));

  // Jemná gamma křivka místo lineárního kontrastu: zvedne stíny (jinak by je
  // kontrast rozdrtil do černé) a mírně zploští světla.
  col = pow(max(col, 0.0), vec3(0.84));

  // Velmi mírná desaturace – míň „videoherních“ barev.
  float luma2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(luma2), col, 0.93);

  // Viněta jen jako jemné orámování, rohy nesmí zmizet.
  float vig = 1.0 - smoothstep(0.55, 1.35, length(d) * 1.5);
  col *= mix(1.0, vig, uVignette);

  // Filmové zrno (statické pro reduced-motion, jinak jemně pulzuje).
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
      // Na dotyku stačí 2× MSAA, na počítači zůstává 4×.
      samples: opts.samples ?? 4,
    });
    this.rt.texture.name = 'SceneHDR';

    this.material = new THREE.ShaderMaterial({
      name: 'PostGrade',
      uniforms: {
        tDiffuse: { value: this.rt.texture },
        uResolution: { value: new THREE.Vector2(size.x, size.y) },
        uTime: { value: 0 },
        // Expozice se bere z rendereru, takže nastavení zůstává na jednom místě.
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

    // Tonemapping dělá až post shader; materiály scény vykreslují lineární HDR.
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
    // renderer.clear() není potřeba – autoClear (výchozí) vyčistí cíl sám;
    // ruční clear by jen zdvojil zápis do celého HDR bufferu.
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
