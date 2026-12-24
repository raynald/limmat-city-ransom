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
  // 2. ANIMATED REFLECTIVE GLSL WATER SHADER (RIPPLES + FRESNEL + SUN GLINTS!)
  // =========================================================================
  function createAnimatedWaterMaterial() {
    const T = window.THREE;
    return new T.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSunDir: { value: new T.Vector3(-0.55, 0.78, 0.35).normalize() },
        uDeepCol: { value: new T.Color("#0c3b59") },
        uShallowCol: { value: new T.Color("#1f6e8c") },
        uSkyCol: { value: new T.Color("#9bc8e8") },
        uSunCol: { value: new T.Color("#fff5dc") },
        uFogColor: { value: new T.Color("#c5d9e8") },
        uFogDensity: { value: 0.00009 },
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
        uniform vec3 uSunDir;
        uniform vec3 uDeepCol;
        uniform vec3 uShallowCol;
        uniform vec3 uSkyCol;
        uniform vec3 uSunCol;
        uniform vec3 uFogColor;
        uniform float uFogDensity;
        uniform float uNightMix;
        varying vec3 vWorldPos;

        // Multi-octave animated wave height gradient for crisp water normal ripples!
        vec3 waveNormal(vec2 p, float t) {
          float dx = 0.0, dz = 0.0;
          // Wave 1 (broad swell)
          float w1 = p.x * 0.042 + p.y * 0.028 + t * 1.15;
          dx += cos(w1) * 0.042 * 0.55; dz += cos(w1) * 0.028 * 0.55;
          // Wave 2 (cross chop)
          float w2 = p.x * -0.068 + p.y * 0.056 - t * 1.55;
          dx += cos(w2) * -0.068 * 0.42; dz += cos(w2) * 0.056 * 0.42;
          // Wave 3 (fine capillary ripple)
          float w3 = p.x * 0.145 + p.y * -0.118 + t * 2.4;
          dx += cos(w3) * 0.145 * 0.22; dz += cos(w3) * -0.118 * 0.22;
          // Wave 4 (sparkle micro-ripple)
          float w4 = p.x * -0.23 + p.y * -0.19 - t * 3.1;
          dx += cos(w4) * -0.23 * 0.12; dz += cos(w4) * -0.19 * 0.12;
          return normalize(vec3(-dx * 1.9, 1.0, -dz * 1.9));
        }

        vec3 toLin(vec3 c) { return pow(max(c, vec3(0.0)), vec3(2.2)); }

        void main() {
          vec3 N = waveNormal(vWorldPos.xz, uTime);
          vec3 V = normalize(cameraPosition - vWorldPos);
          vec3 L = normalize(uSunDir);

          // Convert sRGB color uniforms into Linear HDR space so PostFX ACES + sRGB matches scene PBR perfectly!
          vec3 deepLin = toLin(uDeepCol);
          vec3 shallowLin = toLin(uShallowCol);
          vec3 skyLin = toLin(uSkyCol);
          vec3 sunLin = toLin(uSunCol);
          vec3 fogLin = toLin(uFogColor);

          // Physically accurate Schlick Fresnel reflection (grazing angle reflects sky; steep angle shows teal depth)
          float NdotV = max(dot(N, V), 0.0);
          float fresnel = 0.04 + 0.96 * pow(1.0 - NdotV, 4.0);

          // Subtle caustic depth variation & animated sunlit wave crest sheen across river/lake!
          float caustic = 0.5 + 0.5 * sin(vWorldPos.x * 0.022 + uTime * 0.85) * cos(vWorldPos.z * 0.026 - uTime * 0.72);
          float rippleCrest = smoothstep(0.18, 0.42, length(N.xz));
          vec3 waterBase = mix(deepLin, shallowLin, caustic * 0.52 + (1.0 - NdotV) * 0.30);
          waterBase += shallowLin * rippleCrest * 0.35;
          vec3 skyRefl = skyLin * (0.82 + 0.34 * N.x + 0.24 * N.z);

          // Night shimmering city reflections on water (HDR intensity triggers genuine water bloom!)
          if (uNightMix > 0.05) {
            float cityGlint = pow(max(0.0, sin(vWorldPos.x * 0.055 + N.x * 9.0) * cos(vWorldPos.z * 0.045 + N.z * 9.0)), 5.0);
            vec3 neonCol = mix(vec3(1.0, 0.52, 0.08), vec3(0.08, 0.58, 1.0), fract(vWorldPos.x * 0.004));
            skyRefl += neonCol * cityGlint * uNightMix * 1.45;
          }

          vec3 col = mix(waterBase, skyRefl, clamp(fresnel * 0.76 + rippleCrest * 0.14, 0.16, 0.88));

          // Crisp sparkling HDR sun specular glints across ripples!
          vec3 H = normalize(L + V);
          float spec = pow(max(dot(N, H), 0.0), 84.0);
          float broadSpec = pow(max(dot(N, H), 0.0), 18.0) * 0.26;
          col += sunLin * (spec * 2.25 + broadSpec) * (1.0 - uNightMix * 0.62);

          // Distance atmospheric exponential fog matching scene.fog
          float dist = length(cameraPosition - vWorldPos);
          float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
          col = mix(col, fogLin, clamp(fogFactor, 0.0, 1.0));

          gl_FragColor = vec4(col, 1.0);
        }
      `,
      transparent: false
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
