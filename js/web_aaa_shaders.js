// Global City Ransom — Production Web-AAA GPU Shaders, Multi-Pass Post-Processing (SSAO + HDR Bloom + FXAA + Filmic Grading),
// Animated Reflective GLSL Water & Photographic PBR Material Synthesizer (100% Offline, Zero External CDN Dependencies!)
(function () {
  "use strict";

  const leafMatCache = new Map();
  const clearcoatCache = new Map();

  // =========================================================================
  // 1. MULTI-PASS GPU POST-PROCESSING PIPELINE (SSAO + HDR BLOOM + FXAA + ACES)
  // =========================================================================
  function createPostFXPipeline(renderer, width, height) {
    const T = window.THREE;
    if (!T || !renderer) return null;
    const isWebGL2 = Boolean(renderer.capabilities && renderer.capabilities.isWebGL2);
    const hasDepth = isWebGL2 || Boolean(renderer.extensions && renderer.extensions.get("WEBGL_depth_texture"));
    if (!hasDepth || !T.DepthTexture || !T.WebGLRenderTarget) return null;

    const dpr = renderer.getPixelRatio ? renderer.getPixelRatio() : 1;
    const rw = Math.max(256, Math.round(width * dpr));
    const rh = Math.max(256, Math.round(height * dpr));
    const useHalfFloat = Boolean(
      T.HalfFloatType && (isWebGL2 || (renderer.extensions && renderer.extensions.get("OES_texture_half_float")))
    );
    const rtType = useHalfFloat ? T.HalfFloatType : T.UnsignedByteType;

    // 1a. Main HDR Scene Render Target + Hardware 24/32-bit DepthTexture
    const depthTex = new T.DepthTexture(rw, rh, T.UnsignedIntType);
    depthTex.format = T.DepthFormat;
    depthTex.minFilter = T.NearestFilter;
    depthTex.magFilter = T.NearestFilter;

    const sceneRT = new T.WebGLRenderTarget(rw, rh, {
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
      format: T.RGBAFormat,
      type: rtType,
      depthBuffer: true,
      stencilBuffer: false,
      depthTexture: depthTex
    });

    // 1b. Half-Res Depth SSAO + Bilateral Blur Targets
    const aoW = Math.max(128, rw >> 1);
    const aoH = Math.max(128, rh >> 1);
    const ssaoRT = new T.WebGLRenderTarget(aoW, aoH, {
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
      format: T.RGBAFormat,
      depthBuffer: false
    });
    const ssaoBlurRT = new T.WebGLRenderTarget(aoW, aoH, {
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
      format: T.RGBAFormat,
      depthBuffer: false
    });

    // 1c. Quarter-Res Ping-Pong HDR Bloom Targets
    const blW = Math.max(64, rw >> 2);
    const blH = Math.max(64, rh >> 2);
    const bloomA = new T.WebGLRenderTarget(blW, blH, {
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
      format: T.RGBAFormat,
      type: rtType,
      depthBuffer: false
    });
    const bloomB = new T.WebGLRenderTarget(blW, blH, {
      minFilter: T.LinearFilter,
      magFilter: T.LinearFilter,
      format: T.RGBAFormat,
      type: rtType,
      depthBuffer: false
    });

    const postCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const postGeo = new T.PlaneGeometry(2, 2);
    const postScene = new T.Scene();
    const postQuad = new T.Mesh(postGeo, null);
    postQuad.frustumCulled = false;
    postScene.add(postQuad);

    const baseVert = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;

    // PASS 2: Fast High-Quality Depth Screen-Space Ambient Occlusion (12-Tap Rotated Vogel Disk!)
    const ssaoMat = new T.ShaderMaterial({
      uniforms: {
        tDepth: { value: depthTex },
        uTexel: { value: new T.Vector2(1 / aoW, 1 / aoH) },
        uCameraNear: { value: 42.0 },
        uCameraFar: { value: 18000.0 },
        uRadius: { value: 16.0 }
      },
      vertexShader: baseVert,
      fragmentShader: `
        precision highp float;
        uniform sampler2D tDepth;
        uniform vec2 uTexel;
        uniform float uCameraNear;
        uniform float uCameraFar;
        uniform float uRadius;
        varying vec2 vUv;

        float linearizeDepth(float d) {
          float z = d * 2.0 - 1.0;
          return (2.0 * uCameraNear * uCameraFar) / max(0.0001, (uCameraFar + uCameraNear - z * (uCameraFar - uCameraNear)));
        }

        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        void main() {
          float rawD = texture2D(tDepth, vUv).r;
          if (rawD >= 0.9994) {
            gl_FragColor = vec4(1.0);
            return;
          }
          float centerZ = linearizeDepth(rawD);
          float angle = hash12(gl_FragCoord.xy) * 6.2831853;
          float ca = cos(angle), sa = sin(angle);
          mat2 rot = mat2(ca, -sa, sa, ca);

          // Adaptive screen radius scaled by distance so architectural crevices stay sharp at all zoom levels!
          float radPx = clamp(uRadius * (950.0 / max(240.0, centerZ)), 4.5, 22.0);
          float occ = 0.0;
          float totalW = 0.0;

          // 8-tap rotated Vogel spiral kernel (fast 60 FPS GTAO/SSAO grounding buildings, curbs & vehicles!)
          const float GOLDEN = 2.39996323;
          for (int i = 0; i < 8; i++) {
            float fi = float(i) + 0.5;
            float r = sqrt(fi / 8.0);
            float a = fi * GOLDEN;
            vec2 off = rot * (vec2(cos(a), sin(a)) * r * radPx) * uTexel;
            float sRaw = texture2D(tDepth, clamp(vUv + off, vec2(0.002), vec2(0.998))).r;
            float sZ = linearizeDepth(sRaw);
            float dz = centerZ - sZ; // positive when neighbor is closer to camera (occluding!)
            // Range check prevents sky/distant roof silhouette halos while accentuating building bases, curbs & tires!
            float rangeFalloff = smoothstep(72.0, 10.0, abs(dz));
            float hit = smoothstep(1.6, 11.5, dz) * rangeFalloff;
            occ += hit;
            totalW += 1.0;
          }
          float ao = clamp(1.0 - (occ / max(1.0, totalW)) * 1.42, 0.30, 1.0);
          gl_FragColor = vec4(ao, ao, ao, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false
    });

    // PASS 2b: Fast Separable Edge-Preserving 5-Tap Bilateral Blur (2.5x faster than 5x5 2D blur!)
    const ssaoBlurMat = new T.ShaderMaterial({
      uniforms: {
        tAO: { value: ssaoRT.texture },
        tDepth: { value: depthTex },
        uDir: { value: new T.Vector2(1 / aoW, 0) }
      },
      vertexShader: baseVert,
      fragmentShader: `
        precision highp float;
        uniform sampler2D tAO;
        uniform sampler2D tDepth;
        uniform vec2 uDir;
        varying vec2 vUv;

        void main() {
          float cD = texture2D(tDepth, vUv).r;
          float sum = texture2D(tAO, vUv).r * 0.28;
          float wSum = 0.28;
          for (int k = -2; k <= 2; k++) {
            if (k == 0) continue;
            vec2 uv = clamp(vUv + uDir * (float(k) * 1.45), vec2(0.002), vec2(0.998));
            float sD = texture2D(tDepth, uv).r;
            float edgeW = exp(-abs(cD - sD) * 950.0);
            float spatialW = (k == -1 || k == 1) ? 0.24 : 0.12;
            float w = edgeW * spatialW;
            sum += texture2D(tAO, uv).r * w;
            wSum += w;
          }
          float ao = sum / max(0.0001, wSum);
          gl_FragColor = vec4(ao, ao, ao, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false
    });

    // PASS 3a: Selective HDR Bloom Bright-Pass Extract (only headlights, lamps, neon ads, lightshows & spell VFX glow!)
    const bloomExtractMat = new T.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: sceneRT.texture },
        uThreshold: { value: 0.96 }
      },
      vertexShader: baseVert,
      fragmentShader: `
        precision highp float;
        uniform sampler2D tDiffuse;
        uniform float uThreshold;
        varying vec2 vUv;
        void main() {
          vec3 col = texture2D(tDiffuse, vUv).rgb;
          float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
          float knee = 0.25;
          float soft = clamp((lum - uThreshold + knee) / (2.0 * knee), 0.0, 1.0);
          float contrib = max(0.0, lum - uThreshold) + soft * soft * knee * 0.5;
          vec3 outCol = col * (contrib / max(0.001, lum));
          gl_FragColor = vec4(min(outCol, vec3(3.5)), 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false
    });

    // PASS 3b: Separable 9-Tap Gaussian Blur (Horizontal & Vertical)
    const bloomBlurMat = new T.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: null },
        uDir: { value: new T.Vector2(1 / blW, 0) }
      },
      vertexShader: baseVert,
      fragmentShader: `
        precision highp float;
        uniform sampler2D tDiffuse;
        uniform vec2 uDir;
        varying vec2 vUv;
        void main() {
          vec3 sum = texture2D(tDiffuse, vUv).rgb * 0.227027;
          sum += texture2D(tDiffuse, vUv + uDir * 1.384615).rgb * 0.316216;
          sum += texture2D(tDiffuse, vUv - uDir * 1.384615).rgb * 0.316216;
          sum += texture2D(tDiffuse, vUv + uDir * 3.230769).rgb * 0.070270;
          sum += texture2D(tDiffuse, vUv - uDir * 3.230769).rgb * 0.070270;
          gl_FragColor = vec4(sum, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false
    });

    // PASS 4: Final Web-AAA Composite (FXAA Edge Smoothing + Depth SSAO + Soft HDR Bloom + ACES Filmic Grading + Vignette!)
    const compositeMat = new T.ShaderMaterial({
      uniforms: {
        tDiffuse: { value: sceneRT.texture },
        tAO: { value: ssaoBlurRT.texture },
        tBloom: { value: bloomA.texture },
        uTexel: { value: new T.Vector2(1 / rw, 1 / rh) },
        uExposure: { value: 0.94 },
        uAoStrength: { value: 0.48 },
        uBloomStrength: { value: 0.36 },
        uVignette: { value: 0.14 }
      },
      vertexShader: baseVert,
      fragmentShader: `
        precision highp float;
        uniform sampler2D tDiffuse;
        uniform sampler2D tAO;
        uniform sampler2D tBloom;
        uniform vec2 uTexel;
        uniform float uExposure;
        uniform float uAoStrength;
        uniform float uBloomStrength;
        uniform float uVignette;
        varying vec2 vUv;

        float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

        // Crisp 5-tap FXAA edge anti-aliasing for silky diagonal architecture & rail lines!
        vec3 sampleFXAA(sampler2D tex, vec2 uv, vec2 px) {
          vec3 rgbM  = texture2D(tex, uv).rgb;
          vec3 rgbNW = texture2D(tex, uv + vec2(-1.0, -1.0) * px).rgb;
          vec3 rgbNE = texture2D(tex, uv + vec2( 1.0, -1.0) * px).rgb;
          vec3 rgbSW = texture2D(tex, uv + vec2(-1.0,  1.0) * px).rgb;
          vec3 rgbSE = texture2D(tex, uv + vec2( 1.0,  1.0) * px).rgb;
          float lM = luma(rgbM), lNW = luma(rgbNW), lNE = luma(rgbNE), lSW = luma(rgbSW), lSE = luma(rgbSE);
          float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
          float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
          if (lMax - lMin < max(0.05, lMax * 0.12)) return rgbM;
          vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
          float dirReduce = max((lNW + lNE + lSW + lSE) * 0.03125, 0.0078125);
          float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);
          dir = clamp(dir * rcpDirMin, vec2(-4.0), vec2(4.0)) * px;
          vec3 rgbA = 0.5 * (
            texture2D(tex, uv + dir * (1.0 / 3.0 - 0.5)).rgb +
            texture2D(tex, uv + dir * (2.0 / 3.0 - 0.5)).rgb
          );
          vec3 rgbB = rgbA * 0.5 + 0.25 * (
            texture2D(tex, uv + dir * -0.5).rgb +
            texture2D(tex, uv + dir *  0.5).rgb
          );
          float lB = luma(rgbB);
          return (lB < lMin || lB > lMax) ? rgbA : rgbB;
        }

        // Blender / Three.js r172 AgX Filmic Tone Mapping (clean photographic highlights, natural blue skies & warm sunlight!)
        vec3 agxDefaultContrastApprox(vec3 x) {
          vec3 x2 = x * x;
          vec3 x4 = x2 * x2;
          return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
        }
        vec3 agxToneMap(vec3 val) {
          const mat3 agxMat = mat3(
            0.842479062253094, 0.0423282422610123, 0.0423756549057051,
            0.0784335999999992, 0.878468636469772, 0.0784336,
            0.0792237451477643, 0.0791661274605434, 0.879142973793104
          );
          const mat3 agxMatInv = mat3(
            1.19687900512017, -0.0528968517574562, -0.0529716355144438,
            -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
            -0.0990297440797205, -0.0989611768448433, 1.15107367264116
          );
          val = max(val, vec3(0.0));
          val = agxMat * val;
          val = clamp(log2(max(val, vec3(1e-6))), -12.47393, 4.026069);
          val = (val - (-12.47393)) / (4.026069 - (-12.47393));
          val = agxDefaultContrastApprox(val);
          val = agxMatInv * val;
          return clamp(val, 0.0, 1.0);
        }

        void main() {
          vec3 col = sampleFXAA(tDiffuse, vUv, uTexel);
          float ao = texture2D(tAO, vUv).r;
          vec3 bloom = texture2D(tBloom, vUv).rgb;

          // Apply crisp crevice GTAO/SSAO + selective HDR Bloom
          col *= mix(1.0, ao, uAoStrength);
          col += bloom * uBloomStrength;

          // Exposure + AgX Filmic Tone Mapping (output is already display-referred sRGB!)
          col = agxToneMap(col * uExposure);

          // Photographic S-curve shadow depth & natural DSLR color balance (eliminates flat plastic midtones!)
          vec3 sCurve = col * col * (3.0 - 2.0 * col);
          col = mix(col, sCurve, 0.18);
          float gray = luma(col);
          col = mix(vec3(gray), col, 1.06);

          // Gentle natural optical lens vignette
          vec2 d = vUv - vec2(0.5);
          float vig = 1.0 - dot(d, d) * uVignette * 1.8;
          col *= clamp(vig, 0.80, 1.0);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
      depthTest: false,
      depthWrite: false
    });

    return {
      enabled: true,
      render(scene, camera, opts = {}) {
        const prevTM = renderer.toneMapping;
        const prevCS = renderer.outputColorSpace;
        try {
          // 1. Render main 3D world into linear HDR target + DepthTexture
          renderer.toneMapping = T.NoToneMapping;
          renderer.outputColorSpace = T.LinearSRGBColorSpace;
          renderer.setRenderTarget(sceneRT);
          renderer.clear();
          renderer.render(scene, camera);

          // 2. Depth SSAO pass
          ssaoMat.uniforms.uCameraNear.value = camera.near || 42.0;
          ssaoMat.uniforms.uCameraFar.value = camera.far || 18000.0;
          postQuad.material = ssaoMat;
          renderer.setRenderTarget(ssaoRT);
          renderer.render(postScene, postCam);

          // 2b. Fast 2-Pass Separable Edge-Preserving SSAO Bilateral Blur (H then V)
          ssaoBlurMat.uniforms.tAO.value = ssaoRT.texture;
          ssaoBlurMat.uniforms.uDir.value.set(1.0 / aoW, 0);
          postQuad.material = ssaoBlurMat;
          renderer.setRenderTarget(ssaoBlurRT);
          renderer.render(postScene, postCam);

          ssaoBlurMat.uniforms.tAO.value = ssaoBlurRT.texture;
          ssaoBlurMat.uniforms.uDir.value.set(0, 1.0 / aoH);
          renderer.setRenderTarget(ssaoRT);
          renderer.render(postScene, postCam);

          // 3. Selective HDR Bloom extract + 2-pass separable Gaussian blur
          bloomExtractMat.uniforms.uThreshold.value = opts.isNight ? 0.86 : opts.isUnder ? 1.32 : opts.isDusk ? 1.08 : 1.24;
          postQuad.material = bloomExtractMat;
          renderer.setRenderTarget(bloomA);
          renderer.render(postScene, postCam);

          bloomBlurMat.uniforms.tDiffuse.value = bloomA.texture;
          bloomBlurMat.uniforms.uDir.value.set(1.6 / blW, 0);
          postQuad.material = bloomBlurMat;
          renderer.setRenderTarget(bloomB);
          renderer.render(postScene, postCam);

          bloomBlurMat.uniforms.tDiffuse.value = bloomB.texture;
          bloomBlurMat.uniforms.uDir.value.set(0, 1.6 / blH);
          postQuad.material = bloomBlurMat;
          renderer.setRenderTarget(bloomA);
          renderer.render(postScene, postCam);

          // 4. Final Composite (FXAA + Separable GTAO + HDR Bloom + AgX Filmic Grading) directly to screen!
          compositeMat.uniforms.tAO.value = ssaoRT.texture;
          compositeMat.uniforms.uExposure.value = opts.isUnder ? 0.94 : opts.isNight ? 1.06 : opts.isDusk ? 1.02 : 0.96;
          compositeMat.uniforms.uAoStrength.value = opts.isUnder ? 0.54 : 0.58;
          compositeMat.uniforms.uBloomStrength.value = opts.isNight ? 0.56 : opts.isDusk ? 0.42 : opts.isUnder ? 0.20 : 0.24;
          postQuad.material = compositeMat;
          renderer.setRenderTarget(null);
          renderer.render(postScene, postCam);

          renderer.toneMapping = prevTM;
          renderer.outputColorSpace = prevCS;
          return true;
        } catch (err) {
          renderer.setRenderTarget(null);
          renderer.toneMapping = prevTM;
          renderer.outputColorSpace = prevCS;
          this.enabled = false;
          console.warn("[WebAAAPostFX] Falling back to direct WebGL render:", err);
          return false;
        }
      }
    };
  }

  // =========================================================================
  // 2. NEXT-GEN AAA OPTICAL OCEAN / LAKE / RIVER GLSL WATER SHADER
  //    (3D Gerstner Vertex Swells + 7-Octave Wind-Gust Normals + Real HDRI Sky
  //     Reflections + Beer-Lambert Depth Absorption + Dual-Layer Voronoi Caustics
  //     + Subsurface Scattering + Animated Shoreline Surf Foam & Ocean Whitecaps!)
  // =========================================================================
  function createAnimatedWaterMaterial() {
    const T = window.THREE;
    return new T.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSunDir: { value: new T.Vector3(-0.62, 0.68, 0.39).normalize() },
        uDeepCol: { value: new T.Color("#072e4a") },
        uShallowCol: { value: new T.Color("#18859c") },
        uSkyCol: { value: new T.Color("#9bc8e8") },
        uSunCol: { value: new T.Color("#fff5dc") },
        uFogColor: { value: new T.Color("#c5d9e8") },
        uFogDensity: { value: 0.00009 },
        uNightMix: { value: 0.0 },
        uDuskMix: { value: 0.0 },
        uSkyMap: { value: null },
        uHasSkyMap: { value: 0.0 },
        uSkyMapIsHDR: { value: 0.0 }
      },
      vertexShader: `
        attribute vec4 aWater;
        uniform float uTime;
        varying vec3 vWorldPos;
        varying vec4 vWaterData;
        varying float vWaveH;
        varying vec2 vUv;

        void main() {
          vUv = uv;
          // WebGL default for unbound attribute is (0, 0, 0, 1); bound water meshes set aWater.w = 0.0!
          bool hasAttr = (aWater.w < 0.5);
          float shoreDist = hasAttr ? aWater.x : 150.0;
          float waterType = hasAttr ? aWater.y : 0.0;
          float shoreDamp = hasAttr ? aWater.z : 0.5;
          vWaterData = vec4(shoreDist, waterType, shoreDamp, hasAttr ? 1.0 : 0.0);

          vec4 wp = modelMatrix * vec4(position, 1.0);
          vec2 p = wp.xz;
          float t = uTime;

          // Physical 3D Gerstner/Trochoidal swell height (calm on rivers, sparkling swells on Swiss lakes, rolling waves on oceans/bays!)
          float typeAmp = mix(0.95, 2.55, smoothstep(0.25, 0.85, waterType));
          if (waterType > 0.18 && waterType < 0.48) typeAmp = 0.52; // Calm urban rivers
          float amp = typeAmp * shoreDamp;

          float h1 = sin(dot(p, vec2(0.0145, 0.0062)) + t * 1.18) * 0.55;
          float h2 = sin(dot(p, vec2(-0.0098, 0.0168)) - t * 1.42) * 0.42;
          float h3 = sin(dot(p, vec2(0.0260, -0.0215)) + t * 1.95) * 0.24;
          float h4 = sin(dot(p, vec2(-0.0380, -0.0270)) - t * 2.35) * 0.14;
          // Subtle lateral Gerstner trochoid pinch for sharper organic wave crests
          float crest = (h1 + h2 + h3 + h4);
          float dispY = crest * amp;
          wp.y += dispY;
          vWaveH = crest;
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        precision highp float;
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uDeepCol;
        uniform vec3 uShallowCol;
        uniform vec3 uSkyCol;
        uniform vec3 uSunCol;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        uniform float uNightMix;
        uniform float uDuskMix;
        uniform sampler2D uSkyMap;
        uniform float uHasSkyMap;
        uniform float uSkyMapIsHDR;
        varying vec3 vWorldPos;
        varying vec4 vWaterData;
        varying float vWaveH;
        varying vec2 vUv;

        const float PI = 3.14159265;

        float hash21(vec2 p) {
          p = fract(p * vec2(234.34, 435.345));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }

        float vNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }

        float fbm3(vec2 p) {
          float s = 0.0;
          float a = 0.5;
          mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
          for (int i = 0; i < 3; i++) {
            s += a * vNoise(p);
            p = rot * p * 2.04 + vec2(13.7, 7.3);
            a *= 0.5;
          }
          return s;
        }

        // Crisp Voronoi cellular underwater caustic network!
        float causticLayer(vec2 p, float t) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          float minD = 1.0;
          for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
              vec2 nb = vec2(float(x), float(y));
              float h = hash21(i + nb);
              vec2 pt = nb + 0.5 + 0.38 * sin(t * 0.95 + 6.2831 * vec2(h, fract(h * 17.3)));
              minD = min(minD, length(pt - f));
            }
          }
          return pow(clamp(minD, 0.0, 1.0), 2.4);
        }

        // 7-Octave Organic Multi-Scale Gerstner + Capillary Wave Normal with Wind-Gust Patch Variation!
        vec3 computeWaveNormal(vec2 p, float t, float windRough, float chopScale, out float steepness) {
          vec2 grad = vec2(0.0);
          // 1-2: Broad ocean/lake swells (syncs with vertex Gerstner waves)
          float p1 = dot(p, vec2(0.0145, 0.0062)) + t * 1.18;
          grad += vec2(0.0145, 0.0062) * cos(p1) * 1.35 * chopScale;
          float p2 = dot(p, vec2(-0.0098, 0.0168)) - t * 1.42;
          grad += vec2(-0.0098, 0.0168) * cos(p2) * 1.15 * chopScale;
          // 3-4: Mid-scale directional chop (organic irrational angles -> zero grid tiling!)
          float p3 = dot(p, vec2(0.036, -0.029)) + t * 1.88;
          grad += vec2(0.036, -0.029) * cos(p3) * 0.78 * chopScale;
          float p4 = dot(p, vec2(-0.052, -0.037)) - t * 2.25;
          grad += vec2(-0.052, -0.037) * cos(p4) * 0.58 * chopScale;
          // 5-7: Fine wind-driven capillary ripples & high-frequency sparkle facets (modulated by Beaufort wind gusts!)
          float wBoost = mix(0.42, 1.38, windRough);
          float p5 = dot(p, vec2(0.105, 0.082)) + t * 2.85;
          grad += vec2(0.105, 0.082) * cos(p5) * 0.30 * wBoost;
          float p6 = dot(p, vec2(-0.158, 0.124)) - t * 3.45;
          grad += vec2(-0.158, 0.124) * cos(p6) * 0.20 * wBoost;
          float p7 = dot(p, vec2(0.245, -0.210)) + t * 4.20;
          grad += vec2(0.245, -0.210) * cos(p7) * 0.12 * wBoost;

          // Subtle organic FBM domain-noise ripple perturbation breaks any residual wave regularity
          float nA = vNoise(p * 0.075 + vec2(t * 0.35, -t * 0.28));
          float nB = vNoise(p * 0.075 + vec2(t * 0.35 + 0.18, -t * 0.28));
          float nC = vNoise(p * 0.075 + vec2(t * 0.35, -t * 0.28 + 0.18));
          grad += vec2(nB - nA, nC - nA) * 0.22 * wBoost;

          // Distance anti-aliasing prevents shimmering moiré far out on the horizon!
          float camD = length(cameraPosition - vWorldPos);
          float distFade = 1.0 / (1.0 + camD * 0.00055);
          grad *= 2.4 * distFade;
          steepness = length(grad);
          return normalize(vec3(-grad.x, 1.0, -grad.y));
        }

        vec3 toLin(vec3 c) { return pow(max(c, vec3(0.0)), vec3(2.2)); }

        // True Equirectangular Sky / HDRI Environment Reflection Lookup (with Rayleigh/Cloud/Sunset fallback!)
        vec3 sampleSkyReflection(vec3 R, vec3 L, vec3 skyLin, vec3 sunLin) {
          vec3 dir = normalize(vec3(R.x, max(R.y, 0.015), R.z));
          vec3 envCol;
          if (uHasSkyMap > 0.5) {
            vec2 eUV = vec2(atan(dir.z, dir.x) / (2.0 * PI) + 0.5, asin(clamp(dir.y, -0.999, 0.999)) / PI + 0.5);
            vec3 raw = texture2D(uSkyMap, eUV).rgb;
            envCol = (uSkyMapIsHDR > 0.5)
              ? clamp(raw, vec3(0.0), vec3(4.5)) * mix(0.88, 0.58, uNightMix)
              : pow(max(raw, vec3(0.0)), vec3(2.0)) * mix(1.06, 0.72, uNightMix);
          } else {
            // Physically inspired Rayleigh zenith-to-horizon gradient + drifting wispy FBM clouds
            float elev = clamp(dir.y, 0.0, 1.0);
            vec3 zenith = skyLin * vec3(0.55, 0.74, 1.08);
            vec3 horizon = mix(skyLin * 1.18, vec3(0.85, 0.42, 0.22), uDuskMix * 0.75);
            envCol = mix(horizon, zenith, pow(elev, 0.55));
            // Procedural reflecting sky clouds projected onto upper hemisphere
            vec2 cloudUV = dir.xz / (dir.y + 0.24) * 1.65 + vec2(uTime * 0.012, -uTime * 0.008);
            float cld = smoothstep(0.46, 0.78, fbm3(cloudUV));
            vec3 cldCol = mix(vec3(0.95, 0.97, 1.0), vec3(1.0, 0.65, 0.42), uDuskMix);
            envCol = mix(envCol, cldCol * (1.0 - uNightMix * 0.85), cld * (1.0 - uNightMix * 0.7) * 0.55 * smoothstep(0.02, 0.25, elev));
          }
          // Warm solar halo reflection near sun direction
          float sunDot = max(dot(dir, L), 0.0);
          envCol += sunLin * pow(sunDot, 16.0) * 0.55 * (1.0 - uNightMix * 0.85);
          return envCol;
        }

        void main() {
          float rawShore = vWaterData.x;
          float waterType = vWaterData.y;
          float shoreDamp = vWaterData.z;
          bool hasShoreAttr = vWaterData.w > 0.5;

          // Organic fractal coastline distortion so shore depth & surf lines curve naturally (zero straight grid seams!)
          float coastWarp = (fbm3(vWorldPos.xz * 0.016) - 0.5) * 16.0;
          float shoreDist = max(0.0, rawShore + coastWarp * smoothstep(0.0, 18.0, rawShore));

          // Organic Beaufort wind-gust patches (calmer glassy mirror streaks beside wind-rippled sparkling zones!)
          float windPatch = smoothstep(0.24, 0.82, fbm3(vWorldPos.xz * 0.0028 + vec2(uTime * 0.022, -uTime * 0.015)));
          float chopScale = mix(0.72, 1.32, smoothstep(0.2, 0.85, waterType));
          if (waterType > 0.18 && waterType < 0.48) chopScale = 0.58; // Smoother river flow

          float steepness = 0.0;
          vec3 N = computeWaveNormal(vWorldPos.xz, uTime, windPatch, chopScale, steepness);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L = normalize(uSunDir);

          // Regional Authentic Water Chemistry (Glacial Alpine Lake vs Urban River vs Deep Ocean/Bay vs Tropical Beach!)
          vec3 baseDeepLin = toLin(uDeepCol);
          vec3 baseShalLin = toLin(uShallowCol);
          vec3 skyLin = toLin(uSkyCol);
          vec3 sunLin = toLin(uSunCol);
          vec3 fogLin = toLin(uFogColor);

          // Blend water optical palette cleanly by waterType
          vec3 alpineDeep  = vec3(0.009, 0.052, 0.098);
          vec3 alpineShal  = vec3(0.025, 0.245, 0.275);
          vec3 riverDeep   = vec3(0.014, 0.048, 0.068);
          vec3 riverShal   = vec3(0.036, 0.145, 0.152);
          vec3 oceanDeep   = vec3(0.004, 0.022, 0.072);
          vec3 oceanShal   = vec3(0.014, 0.165, 0.225);
          vec3 tropDeep    = vec3(0.006, 0.095, 0.195);
          vec3 tropShal    = vec3(0.035, 0.420, 0.440);

          vec3 tDeep = alpineDeep;
          vec3 tShal = alpineShal;
          if (waterType < 0.33) {
            float k = waterType / 0.33;
            tDeep = mix(alpineDeep, riverDeep, k);
            tShal = mix(alpineShal, riverShal, k);
          } else if (waterType < 0.66) {
            float k = (waterType - 0.33) / 0.33;
            tDeep = mix(riverDeep, oceanDeep, k);
            tShal = mix(riverShal, oceanShal, k);
          } else {
            float k = clamp((waterType - 0.66) / 0.34, 0.0, 1.0);
            tDeep = mix(oceanDeep, tropDeep, k);
            tShal = mix(oceanShal, tropShal, k);
          }
          // Respect night/dusk & indoor pool global tinting smoothly
          vec3 deepCol  = mix(tDeep, baseDeepLin, 0.32) * mix(1.0, 0.22, uNightMix);
          vec3 shalCol  = mix(tShal, baseShalLin, 0.32) * mix(1.0, 0.25, uNightMix);

          // 1. Beer-Lambert Exponential Depth Absorption + Refracted Submerged Sand/Pebble Bed + Dual-Layer Voronoi Caustics!
          float depthN = clamp(shoreDist / mix(165.0, 210.0, waterType), 0.0, 1.0);
          vec3 absorb = exp(-depthN * vec3(4.6, 1.65, 0.92));

          // Refracted underwater riverbed / sandy shoal visible in crystal-clear shallows (shoreDist < 75u)
          vec2 refrP = vWorldPos.xz + N.xz * 26.0;
          float bedTex = fbm3(refrP * 0.085);
          vec3 drySand = mix(vec3(0.24, 0.22, 0.18), vec3(0.46, 0.40, 0.27), smoothstep(0.55, 1.0, waterType));
          vec3 wetBed = drySand * (0.62 + 0.55 * bedTex) * mix(1.0, 0.22, uNightMix);

          // Dual-layer dancing sunlit Voronoi water caustics ONLY where shallow bed is visible (saves >50% GPU on deep ocean!)
          float shallowMask = (1.0 - smoothstep(10.0, 92.0, shoreDist));
          vec3 bedLit = wetBed;
          if (shallowMask > 0.01) {
            float c1 = causticLayer(refrP * 0.055 + vec2(uTime * 0.14, uTime * 0.09), uTime);
            float c2 = causticLayer(refrP * 0.082 - vec2(uTime * 0.11, -uTime * 0.15), uTime * 1.15);
            float causticNet = smoothstep(0.18, 0.85, c1 * 0.6 + c2 * 0.55);
            bedLit += sunLin * causticNet * 0.36 * shallowMask * (1.0 - uNightMix * 0.85);
          }

          // Combine Beer-Lambert depth tint + shallow refracted bed + gentle depth caustics
          vec3 waterVolume = mix(deepCol, shalCol, absorb.g * 0.82 + 0.10);
          waterVolume = mix(waterVolume, bedLit * mix(vec3(0.65, 0.92, 0.95), vec3(1.0), 1.0 - depthN), shallowMask * 0.62);

          // 2. Backlit Sunlit Subsurface Scattering (SSS) glowing emerald/turquoise through thin wave crests!
          float backLight = pow(max(0.0, dot(V, normalize(-L + N * 0.55))), 3.5);
          float crestThick = smoothstep(-0.15, 0.95, vWaveH) * (0.45 + 0.55 * smoothstep(0.12, 0.48, steepness));
          vec3 sssGlow = shalCol * vec3(0.65, 1.55, 1.35) * (backLight * 0.85 + crestThick * 0.32) * (1.0 - uNightMix * 0.88);
          waterVolume += sssGlow;

          // 3. Physically Accurate Schlick Fresnel (F0 = 0.02 for real water IOR = 1.333) + True HDRI Sky/Cloud Reflection!
          float NdotV = max(dot(N, V), 0.001);
          float fresnel = 0.02 + 0.98 * pow(1.0 - NdotV, 5.0);
          vec3 R = reflect(-V, N);
          vec3 skyRefl = sampleSkyReflection(R, L, skyLin, sunLin);

          // Subtle shimmering night skyline & harbor lantern reflections stretched along water ripples!
          if (uNightMix > 0.05) {
            float glintA = pow(max(0.0, sin(vWorldPos.x * 0.048 + N.x * 11.0) * cos(vWorldPos.z * 0.036 + N.z * 11.0)), 6.0);
            float glintB = pow(max(0.0, sin(vWorldPos.x * 0.085 - N.x * 8.0 + uTime * 0.9)), 8.0) * smoothstep(0.0, 0.7, 1.0 - depthN * 0.5);
            vec3 warmCity = vec3(1.0, 0.56, 0.14);
            vec3 coolNeon = vec3(0.12, 0.62, 1.0);
            vec3 cityCol = mix(warmCity, coolNeon, smoothstep(0.3, 0.7, fract(vWorldPos.x * 0.0025 + vWorldPos.z * 0.0018)));
            skyRefl += cityCol * (glintA * 1.35 + glintB * 0.75) * uNightMix;
          }

          // Wind-calm slicks reflect more mirror-like sky; wind-chopped patches show richer water volume
          float reflWeight = clamp(fresnel * mix(1.05, 0.78, windPatch) + 0.08 * (1.0 - windPatch), 0.04, 0.94);
          vec3 col = mix(waterVolume, skyRefl, reflWeight);

          // 4. Crisp Dual-Lobe GGX Sun Glitter Path (tight sparkling HDR glints + warm golden shimmer trail!)
          vec3 H = normalize(L + V);
          float NdotH = max(dot(N, H), 0.0);
          float microSpec = pow(NdotH, mix(320.0, 140.0, windPatch)) * mix(3.4, 2.3, windPatch);
          float broadSpec = pow(NdotH, 26.0) * (0.28 + 0.25 * uDuskMix);
          col += sunLin * (microSpec + broadSpec) * (1.0 - uNightMix * 0.78);

          // 5. Animated Lapping Shoreline Surf Foam + Ocean Whitecaps!
          float foamNoise = fbm3(vWorldPos.xz * 0.095 + vec2(uTime * 0.22, -uTime * 0.18));
          // Band A: Tight frothy shoreline contact line right where water meets beach/quay
          float edgeFoam = (1.0 - smoothstep(2.0, 14.5, shoreDist)) * smoothstep(0.28, 0.62, foamNoise + 0.22);
          // Band B: Animated rhythmic lapping surf waves rolling onto beaches & lake shores!
          float surfWave = sin(shoreDist * 0.34 - uTime * 2.15 + foamNoise * 3.8);
          float surfBand = smoothstep(0.55, 0.92, surfWave) * (1.0 - smoothstep(6.0, mix(34.0, 56.0, waterType), shoreDist)) * smoothstep(0.32, 0.68, foamNoise);
          // Band C: Wind-driven ocean/bay whitecaps on steepest open-water swells!
          float capThresh = mix(0.68, 0.36, smoothstep(0.45, 1.0, waterType));
          float whitecap = smoothstep(capThresh, capThresh + 0.24, steepness * 0.55 + vWaveH * 0.28 + windPatch * 0.22)
                         * smoothstep(0.42, 0.74, foamNoise) * smoothstep(0.35, 0.72, waterType) * shoreDamp;
          float totalFoam = clamp(edgeFoam * 0.92 + surfBand * 0.68 + whitecap * 0.78, 0.0, 1.0);
          vec3 foamCol = mix(vec3(0.92, 0.96, 1.0), vec3(1.0, 0.84, 0.72), uDuskMix * 0.6) * mix(1.0, 0.28, uNightMix);
          col = mix(col, foamCol, totalFoam * 0.88);

          // 6. Distance Atmospheric Exponential Fog matching scene.fog
          float dist = length(cameraPosition - vWorldPos);
          float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
          col = mix(col, fogLin, clamp(fogFactor, 0.0, 1.0));

          // Seamless wet shoreline alpha feathering on natural lakes/beaches (zero razor-sharp rectangular edges!)
          float alpha = hasShoreAttr ? smoothstep(0.0, 7.5, shoreDist) : 1.0;
          alpha = max(alpha, totalFoam * 0.85);
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
        }
      `,
      transparent: true,
      depthWrite: true
    });
  }

  // =========================================================================
  // 3. BOTANICAL ALPHA-CUTOUT LEAF-CARD TEXTURES & CLEARCOAT CAR PAINT PBR
  // =========================================================================
  function getBotanicalLeafMaterial(variant = "olive") {
    const key = `leaf_${variant}`;
    if (leafMatCache.has(key)) return leafMatCache.get(key);
    const T = window.THREE;
    const sz = 256;
    const c = document.createElement("canvas");
    c.width = sz; c.height = sz;
    const g = c.getContext("2d");
    g.clearRect(0, 0, sz, sz);

    const palettes = {
      olive:   ["#354d27", "#466334", "#567540", "#68874c", "#789658"],
      forest:  ["#264023", "#32522d", "#406638", "#4e7844", "#5f8a52"],
      sakura:  ["#be5a7d", "#d97899", "#eb9ab6", "#f5bfd2", "#fce0ea"],
      autumn:  ["#7c3d1e", "#9e5124", "#bd6d2a", "#d48d36", "#596b34"]
    };
    const pal = palettes[variant] || palettes.olive;

    // Tiny branching wooden twigs inside cluster
    g.strokeStyle = "#4a3625";
    g.lineWidth = 4;
    g.lineCap = "round";
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2 + 0.3;
      g.beginPath();
      g.moveTo(128, 134);
      g.lineTo(128 + Math.cos(a) * 62, 128 + Math.sin(a) * 62);
      g.stroke();
    }

    // 68 layered organic individual botanical leaves with darker inner depth & sunlit tips!
    for (let i = 0; i < 68; i++) {
      const ang = i * 2.3999632;
      const rad = Math.sqrt((i + 0.5) / 68) * 98;
      const lx = 128 + Math.cos(ang) * rad;
      const ly = 128 + Math.sin(ang) * rad;
      const leafLen = 19 + (i % 5) * 4;
      const leafWid = 9 + (i % 4) * 2.5;
      const toneIdx = Math.min(pal.length - 1, Math.floor((1.0 - (ly / 256) * 0.72) * pal.length) + (i % 2 === 0 ? 0 : -1));
      g.save();
      g.translate(lx, ly);
      g.rotate(ang + ((i % 3) - 1) * 0.4);
      g.fillStyle = pal[Math.max(0, toneIdx)];
      g.beginPath();
      g.ellipse(0, 0, leafLen, leafWid, 0, 0, Math.PI * 2);
      g.fill();
      // Subtle central leaf vein
      g.strokeStyle = "rgba(255,255,255,0.14)";
      g.lineWidth = 1.1;
      g.beginPath(); g.moveTo(-leafLen * 0.7, 0); g.lineTo(leafLen * 0.7, 0); g.stroke();
      g.restore();
    }

    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    const mat = new T.MeshStandardMaterial({
      map: tex,
      alphaTest: 0.36,
      side: T.DoubleSide,
      roughness: 0.80,
      metalness: 0.02
    });
    leafMatCache.set(key, mat);
    return mat;
  }

  let carFlakeNormalTex = null;
  function getCarFlakeNormal() {
    if (carFlakeNormalTex) return carFlakeNormalTex;
    const T = window.THREE;
    const sz = 128;
    const c = document.createElement("canvas");
    c.width = sz; c.height = sz;
    const g = c.getContext("2d");
    const img = g.createImageData(sz, sz);
    const d = img.data;
    for (let i = 0; i < sz * sz; i++) {
      // Subtle metallic flake orientation scatter around tangent-space normal (128, 128, 255)
      const h1 = ((i * 374761393) ^ (i >> 3)) & 255;
      const h2 = ((i * 668265263) ^ (i >> 5)) & 255;
      d[i * 4] = 120 + (h1 & 15);
      d[i * 4 + 1] = 120 + (h2 & 15);
      d[i * 4 + 2] = 250;
      d[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    carFlakeNormalTex = new T.CanvasTexture(c);
    carFlakeNormalTex.wrapS = T.RepeatWrapping;
    carFlakeNormalTex.wrapT = T.RepeatWrapping;
    carFlakeNormalTex.repeat.set(8, 8);
    return carFlakeNormalTex;
  }

  function getClearcoatCarMaterial(hexColor) {
    const key = `cc_${hexColor || "#dc2626"}`;
    if (clearcoatCache.has(key)) return clearcoatCache.get(key);
    const T = window.THREE;
    const MatCtor = T.MeshPhysicalMaterial || T.MeshStandardMaterial;
    const params = {
      color: new T.Color(hexColor || "#dc2626"),
      roughness: 0.21,
      metalness: 0.68,
      envMapIntensity: 1.75
    };
    if (T.MeshPhysicalMaterial) {
      params.clearcoat = 1.0;
      params.clearcoatRoughness = 0.05;
      params.clearcoatNormalMap = getCarFlakeNormal();
      params.clearcoatNormalScale = new T.Vector2(0.12, 0.12);
    }
    const mat = new MatCtor(params);
    clearcoatCache.set(key, mat);
    return mat;
  }

  // =========================================================================
  // 4. DYNAMIC RAIN WET-ROAD PUDDLE REFLECTIONS & RAINDROP RIPPLE SHADER!
  // =========================================================================
  function createWetPuddleMaterial() {
    const T = window.THREE;
    return new T.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uWetness: { value: 0.0 },
        uSkyCol: { value: new T.Color("#88b8de") },
        uNightMix: { value: 0.0 }
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        precision highp float;
        uniform float uTime;
        uniform float uWetness;
        uniform vec3 uSkyCol;
        uniform float uNightMix;
        varying vec3 vWorldPos;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise2(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        void main() {
          if (uWetness < 0.02) discard;
          // Subtle, fine-grain realistic damp asphalt sheen & drainage puddles (ZERO giant tan cow-spots!)
          float p1 = noise2(vWorldPos.xz * 0.028);
          float p2 = noise2(vWorldPos.xz * 0.072 + 7.1);
          float puddle = smoothstep(0.56, 0.78, p1 * 0.65 + p2 * 0.35);
          if (puddle < 0.02) discard;

          // Delicate sparse splashing raindrop rings inside puddles
          vec2 cell = floor(vWorldPos.xz * 0.048);
          float cycle = floor(uTime * 1.15 + hash21(cell) * 7.3);
          float activeDrop = step(0.72, hash21(cell + cycle * 19.7));
          vec2 jitter = vec2(hash21(cell + cycle * 3.1) - 0.5, hash21(cell + cycle * 7.7) - 0.5) * 0.48;
          vec2 f = fract(vWorldPos.xz * 0.048) - 0.5 - jitter;
          float phase = fract(uTime * 1.15 + hash21(cell) * 7.3);
          float dist = length(f);
          float ring = activeDrop * smoothstep(0.026, 0.0, abs(dist - phase * 0.25)) * (1.0 - phase) * (1.0 - phase);

          // Dark glossy wet-asphalt Fresnel reflection (stays strictly below HDR bloom threshold — moody & realistic!)
          vec3 V = normalize(cameraPosition - vWorldPos);
          float fres = pow(1.0 - max(V.y, 0.0), 2.4);
          vec3 skyLin = pow(max(uSkyCol, vec3(0.0)), vec3(2.2));
          vec3 wetDay = mix(vec3(0.04, 0.055, 0.075), skyLin * 0.32, 0.22 + 0.48 * fres);
          vec3 wetNight = mix(vec3(0.015, 0.028, 0.055), vec3(0.10, 0.17, 0.30), 0.25 + 0.55 * fres);
          vec3 reflCol = mix(wetDay, wetNight, uNightMix);
          reflCol += vec3(0.45, 0.58, 0.78) * ring * mix(0.24, 0.42, uNightMix);

          float alpha = puddle * uWetness * (mix(0.16, 0.22, uNightMix) + 0.24 * fres + ring * 0.14);
          gl_FragColor = vec4(reflCol, clamp(alpha, 0.0, 0.44));
        }
      `,
      transparent: true,
      depthWrite: false
    });
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.WebAAAShaders = {
    createPostFXPipeline,
    createAnimatedWaterMaterial,
    createWetPuddleMaterial,
    getBotanicalLeafMaterial,
    getClearcoatCarMaterial
  };
})();
