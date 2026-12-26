// Global City Ransom — Photorealistic CC0 Real-Asset Pipeline (v10.0.0)
// Manages 100% Offline Bundled Poly Haven CC0 1K Photographic PBR Maps, Float .hdr Environment Skies,
// and Sculpted 3D .glb/.gltf Models (Vehicles, Cast-Iron Streetlamps, Park Benches & Rigged SWAT Troops).
(function () {
  "use strict";

  const TEX_NAMES = [
    "asphalt", "pavers", "cobble", "plaster", "concrete", "brick",
    "roof_clay", "roof_slate", "gravel", "grass", "denim", "cotton", "leather"
  ];

  // Raw HTMLImageElement cache (used by 2D canvas pattern compositors for zero-seam urban roads & facades!)
  const images = {};
  // Shared GPU THREE.Texture cache (RepeatWrapping, anisotropy=4, zero per-chunk duplication!)
  const gpuTex = {};
  // CanvasPattern cache per (ctxWeakId -> slug)
  const scaledCanvasCache = {};

  // Float HDRI PMREM & equirectangular sky caches
  const hdriPmremCache = {};
  const hdriEqCache = {};
  const hdriPending = {};

  // Preloaded GLB/glTF 3D model templates
  const modelTemplates = {};
  const modelPending = {};

  const isFileProtocol = typeof window !== "undefined" && window.location && window.location.protocol === "file:";
  let initialized = false;
  let coreTexLoaded = 0;
  let coreTexTotal = 0;
  let coreReady = false;
  let modelsReady = false;
  const texReadyCallbacks = [];
  const modelReadyCallbacks = [];
  const hdriReadyCallbacks = [];

  function fireList(list, arg) {
    for (let i = 0; i < list.length; i++) {
      try { list[i](arg); } catch (e) { console.warn("[WebAAAAssets] Callback error:", e); }
    }
  }

  function makeGpuTex(img, isColor, repX = 1, repY = 1) {
    const T = window.THREE;
    if (!T || !img) return null;
    const t = new T.Texture(img);
    t.wrapS = T.RepeatWrapping;
    t.wrapT = T.RepeatWrapping;
    if (repX !== 1 || repY !== 1) t.repeat.set(repX, repY);
    t.colorSpace = isColor ? T.SRGBColorSpace : T.NoColorSpace;
    t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  }

  // Helper: downscale a 1K photographic image onto an offscreen canvas of exact target size (e.g. 256x256)
  // so createPattern() in 1024x832 road chunks & 512x512 facades tiles at true real-world architectural scale!
  function getTiledTileCanvas(slug, kind, tilePx = 256) {
    const key = `${slug}_${kind}_${tilePx}`;
    if (scaledCanvasCache[key]) return scaledCanvasCache[key];
    const img = images[`${slug}_${kind}`];
    if (!img || !img.complete || !img.naturalWidth) return null;
    const cv = document.createElement("canvas");
    cv.width = tilePx;
    cv.height = tilePx;
    const ctx = cv.getContext("2d");
    ctx.drawImage(img, 0, 0, tilePx, tilePx);
    scaledCanvasCache[key] = cv;
    return cv;
  }

  function getImage(slug, kind = "diff") {
    const img = images[`${slug}_${kind}`];
    return (img && img.complete && img.naturalWidth > 0) ? img : null;
  }

  function getTexture(slug, kind = "diff", repX = 1, repY = 1) {
    const baseKey = `${slug}_${kind}`;
    const cacheKey = `${baseKey}_${repX}_${repY}`;
    if (gpuTex[cacheKey]) return gpuTex[cacheKey];
    const img = getImage(slug, kind);
    if (!img) return null;
    const t = makeGpuTex(img, kind === "diff", repX, repY);
    if (t) gpuTex[cacheKey] = t;
    return t;
  }

  function preloadTextures() {
    const coreSet = new Set(["asphalt", "pavers", "plaster", "concrete", "brick", "roof_clay", "roof_slate", "gravel", "grass", "denim", "cotton", "leather", "cobble"]);
    const channels = ["diff", "nor", "rough"];
    coreTexTotal = TEX_NAMES.length * channels.length;
    coreTexLoaded = 0;

    for (const slug of TEX_NAMES) {
      for (const ch of channels) {
        const key = `${slug}_${ch}`;
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          images[key] = img;
          // Prime default 1x1 GPU texture lazily when requested
          coreTexLoaded++;
          if (!coreReady && coreTexLoaded >= coreTexTotal) {
            coreReady = true;
            fireList(texReadyCallbacks, true);
          }
        };
        img.onerror = () => {
          coreTexLoaded++;
          if (!coreReady && coreTexLoaded >= coreTexTotal) {
            coreReady = true;
            fireList(texReadyCallbacks, true);
          }
        };
        img.src = `assets/textures/${slug}_${ch}.jpg`;
      }
    }
  }

  // =========================================================================
  // 2. TRUE FLOATING-POINT .HDR HDRI ENVIRONMENT SKY LOADER (RGBELoader + PMREM)
  // =========================================================================
  function loadHDRI(phase, pmremGen, onLoaded) {
    if (isFileProtocol) return null;
    const T = window.THREE;
    const key = (phase === "night" || phase === "dusk") ? phase : "day";
    if (hdriPmremCache[key]) {
      if (onLoaded) onLoaded(hdriPmremCache[key], hdriEqCache[key], key);
      return hdriPmremCache[key];
    }
    if (!T || !T.RGBELoader || !pmremGen) return null;
    if (hdriPending[key]) {
      if (onLoaded) hdriPending[key].push(onLoaded);
      return null;
    }
    hdriPending[key] = onLoaded ? [onLoaded] : [];

    const loader = new T.RGBELoader();
    if (T.HalfFloatType) loader.setDataType(T.HalfFloatType);
    loader.load(
      `assets/hdri/${key}.hdr`,
      (hdrTex) => {
        try {
          hdrTex.mapping = T.EquirectangularReflectionMapping;
          const rt = pmremGen.fromEquirectangular(hdrTex);
          hdriPmremCache[key] = rt.texture;
          hdriEqCache[key] = hdrTex;
          const cbs = hdriPending[key] || [];
          delete hdriPending[key];
          for (const cb of cbs) {
            try { cb(rt.texture, hdrTex, key); } catch (e) { console.warn("[WebAAAAssets] HDRI cb:", e); }
          }
          fireList(hdriReadyCallbacks, { phase: key, envMap: rt.texture, eqTex: hdrTex });
        } catch (err) {
          console.warn("[WebAAAAssets] PMREM build failed for", key, err);
          delete hdriPending[key];
        }
      },
      undefined,
      (err) => {
        console.warn("[WebAAAAssets] Failed to load HDRI", key, err);
        delete hdriPending[key];
      }
    );
    return null;
  }

  // =========================================================================
  // 3. REAL SCULPTED .GLB / .GLTF 3D MODEL PRELOADER (Vehicles, Props, Troops)
  // =========================================================================
  function createGLTFLoader() {
    const T = window.THREE;
    if (!T || !T.GLTFLoader) return null;
    const gltfLoader = new T.GLTFLoader();
    if (T.DRACOLoader) {
      const draco = new T.DRACOLoader();
      draco.setDecoderPath("js/draco/");
      draco.setDecoderConfig({ type: "wasm" });
      gltfLoader.setDRACOLoader(draco);
    }
    return gltfLoader;
  }

  // Normalize any loaded GLTF scene to exact target dimensions, centered on X/Z, resting cleanly at Y=0!
  function normalizeTemplate(rawScene, opts = {}) {
    const T = window.THREE;
    const holder = new T.Group();
    if (opts.hideMatNames && opts.hideMatNames.length) {
      const ban = opts.hideMatNames.map((s) => String(s).toLowerCase());
      const toRemove = [];
      rawScene.traverse((obj) => {
        if (obj.isMesh && obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          if (mats.some((m) => m && ban.includes(String(m.name || "").toLowerCase()))) {
            toRemove.push(obj);
          }
        }
      });
      for (const rm of toRemove) {
        if (rm.parent) rm.parent.remove(rm);
      }
    }
    if (opts.rotX) rawScene.rotation.x = opts.rotX;
    if (opts.rotY) rawScene.rotation.y = opts.rotY;
    if (opts.rotZ) rawScene.rotation.z = opts.rotZ;
    rawScene.updateMatrixWorld(true);
    let box = new T.Box3().setFromObject(rawScene);
    const size = new T.Vector3();
    box.getSize(size);

    // Auto-align long horizontal axis along +X (ideal for downloaded cars, vans, buses, trams, and airplanes!)
    if (opts.alignLongAxisX && size.z > size.x * 1.08) {
      rawScene.rotation.y += (opts.longAxisRotSign || 1) * Math.PI * 0.5;
      rawScene.updateMatrixWorld(true);
      box = new T.Box3().setFromObject(rawScene);
      box.getSize(size);
    }

    let sc = 1.0;
    if (opts.targetLengthX && size.x > 0.001) sc = opts.targetLengthX / size.x;
    else if (opts.targetHeightY && size.y > 0.001) sc = opts.targetHeightY / size.y;
    else if (opts.targetWidthX && size.x > 0.001) sc = opts.targetWidthX / size.x;
    else if (opts.targetMaxSpanXZ && Math.max(size.x, size.z) > 0.001) sc = opts.targetMaxSpanXZ / Math.max(size.x, size.z);
    if (opts.maxHeightY && size.y * sc > opts.maxHeightY && size.y > 0.001) {
      sc = opts.maxHeightY / size.y;
    }
    if (opts.maxSpanXZ && Math.max(size.x, size.z) * sc > opts.maxSpanXZ && Math.max(size.x, size.z) > 0.001) {
      sc = opts.maxSpanXZ / Math.max(size.x, size.z);
    }

    const sx = opts.scaleX ? opts.scaleX * sc : sc;
    const sy = opts.scaleY ? opts.scaleY * sc : sc;
    const sz = opts.scaleZ ? opts.scaleZ * sc : sc;
    rawScene.scale.multiply(new T.Vector3(sx, sy, sz));
    rawScene.updateMatrixWorld(true);

    const box2 = new T.Box3().setFromObject(rawScene);
    const center2 = new T.Vector3();
    box2.getCenter(center2);
    rawScene.position.x -= center2.x;
    rawScene.position.z -= center2.z;
    rawScene.position.y -= box2.min.y;
    rawScene.updateMatrixWorld(true);

    rawScene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = opts.castShadow !== false;
        obj.receiveShadow = true;
        if (opts.overrideMaterial) {
          obj.material = opts.overrideMaterial;
        } else if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (m && typeof m.envMapIntensity === "number") {
              m.envMapIntensity = opts.envMapIntensity ?? 1.15;
            }
          }
        }
      }
    });
    holder.add(rawScene);
    return holder;
  }

  function preloadModels() {
    const T = window.THREE;
    const loader = createGLTFLoader();
    if (!loader) return;

    const specs = [
      {
        key: "ferrari",
        url: "assets/models/ferrari.glb",
        onLoad: (gltf) => {
          const root = gltf.scene;
          // Verify front-to-rear wheel axis so the coupe ALWAYS drives forward along +X!
          root.updateMatrixWorld(true);
          let rotY = -Math.PI * 0.5;
          const wFL = root.getObjectByName("wheel_fl");
          const wRL = root.getObjectByName("wheel_rl");
          if (wFL && wRL) {
            const pF = new T.Vector3(), pR = new T.Vector3();
            wFL.getWorldPosition(pF);
            wRL.getWorldPosition(pR);
            const dz = pF.z - pR.z;
            const dx = pF.x - pR.x;
            if (Math.abs(dz) > Math.abs(dx)) {
              // If front is at -Z, rotY(-PI/2) maps -Z -> +X; if front is at +Z, rotY(+PI/2) maps +Z -> +X!
              rotY = dz < 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            } else {
              rotY = dx < 0 ? Math.PI : 0;
            }
          }
          // Upgrade glass & trim materials for photorealistic HDRI reflections
          root.traverse((o) => {
            if (!o.isMesh || !o.material) return;
            const nm = String(o.material.name || "").toLowerCase();
            if (nm.includes("glass_gray")) {
              o.material = new T.MeshPhysicalMaterial({
                color: new T.Color("#0f1b2b"),
                metalness: 0.25,
                roughness: 0.05,
                clearcoat: 1.0,
                clearcoatRoughness: 0.03,
                envMapIntensity: 1.85,
                transparent: true,
                opacity: 0.86
              });
              o.material.name = "Glass_Gray";
            } else if (nm.includes("taillight")) {
              o.material = new T.MeshStandardMaterial({
                color: new T.Color("#b91c1c"),
                emissive: new T.Color("#dc2626"),
                emissiveIntensity: 1.25,
                roughness: 0.14,
                metalness: 0.1
              });
              o.material.name = "Taillight_Glass";
            } else if (nm.includes("projector") || nm.includes("led")) {
              o.material = new T.MeshStandardMaterial({
                color: new T.Color("#fffde7"),
                emissive: new T.Color("#fef08a"),
                emissiveIntensity: 2.1,
                roughness: 0.08,
                metalness: 0.1
              });
              o.material.name = "Projector_Glass";
            }
          });
          // Match game sedan footprint cleanly (L=92, W=30)
          const norm = normalizeTemplate(root, { rotY, targetLengthX: 92, scaleZ: 0.78, scaleY: 1.15, envMapIntensity: 1.45 });
          return { scene: norm, animations: gltf.animations || [] };
        }
      },
      {
        key: "delivery_truck",
        url: "assets/models/delivery_truck.glb",
        onLoad: (gltf) => {
          const root = gltf.scene;
          root.updateMatrixWorld(true);
          const norm = normalizeTemplate(root, { rotY: 0, targetLengthX: 102, scaleZ: 0.82, scaleY: 1.04, envMapIntensity: 1.15 });
          return { scene: norm, animations: gltf.animations || [] };
        }
      },
      {
        key: "street_lamp",
        url: "assets/models/street_lamp/model.gltf",
        onLoad: (gltf) => {
          const root = gltf.scene;
          const norm = normalizeTemplate(root, { targetHeightY: 76, envMapIntensity: 1.1 });
          return { scene: norm, animations: [] };
        }
      },
      {
        key: "park_bench",
        url: "assets/models/park_bench/model.gltf",
        onLoad: (gltf) => {
          const root = gltf.scene;
          const norm = normalizeTemplate(root, { targetWidthX: 38, envMapIntensity: 0.95 });
          return { scene: norm, animations: [] };
        }
      },
      {
        key: "soldier",
        url: "assets/models/soldier.glb",
        onLoad: (gltf) => {
          const root = gltf.scene;
          // Mixamo Soldier faces -Z natively -> rotate -PI/2 around Y so it faces +X (same as WebAAACharacters!)
          const norm = normalizeTemplate(root, { rotY: -Math.PI * 0.5, targetHeightY: 42, envMapIntensity: 1.15 });
          return { scene: norm, animations: gltf.animations || [] };
        }
      },
      {
        key: "suv_gclass",
        url: "assets/models/real/suv_gclass.glb",
        onLoad: (gltf) => {
          const norm = normalizeTemplate(gltf.scene, { alignLongAxisX: true, targetLengthX: 94, maxHeightY: 44, envMapIntensity: 1.25 });
          return { scene: norm, animations: [] };
        }
      },
      {
        key: "sedan_bmw",
        url: "assets/models/real/sedan_bmw.glb",
        onLoad: (gltf) => {
          const norm = normalizeTemplate(gltf.scene, { alignLongAxisX: true, targetLengthX: 92, maxHeightY: 36, envMapIntensity: 1.25 });
          return { scene: norm, animations: [] };
        }
      }
    ];

    let doneCount = 0;
    for (const sp of specs) {
      modelPending[sp.key] = true;
      loader.load(
        sp.url,
        (gltf) => {
          try {
            modelTemplates[sp.key] = sp.onLoad(gltf);
          } catch (e) {
            console.warn("[WebAAAAssets] Model normalize error:", sp.key, e);
          }
          delete modelPending[sp.key];
          doneCount++;
          if (doneCount >= specs.length) {
            modelsReady = true;
            fireList(modelReadyCallbacks, true);
          } else if (sp.key === "street_lamp" || sp.key === "park_bench") {
            fireList(modelReadyCallbacks, sp.key);
          }
        },
        undefined,
        (err) => {
          console.warn("[WebAAAAssets] Failed to load model:", sp.url, err);
          delete modelPending[sp.key];
          doneCount++;
          if (doneCount >= specs.length) {
            modelsReady = true;
            fireList(modelReadyCallbacks, true);
          }
        }
      );
    }
  }

  function init() {
    if (initialized) return;
    initialized = true;
    if (typeof window === "undefined" || typeof Image === "undefined") return;
    if (isFileProtocol) {
      // Browsers block local file:// fetch/XHR and taint file:// <img> pixels for WebGL/getImageData (origin: null).
      // Gracefully skip external asset fetches so double-clicking index.html renders 100% cleanly in procedural 3D PBR!
      // Serving via GitHub Pages (https://*.github.io) or local HTTP (http://127.0.0.1:8766) loads all photographic PBR/HDRI/.glb assets automatically.
      console.info("[Global City Ransom] Opened via file:// — using zero-CORS procedural 3D PBR fallback. Open via GitHub Pages (https://) or http://127.0.0.1:8766 for full photographic 1K textures, Float HDRI skies & .glb 3D models.");
      return;
    }
    preloadTextures();
    preloadModels();
  }

  function onTexturesReady(cb) {
    if (coreReady) { try { cb(true); } catch (_) {} return; }
    texReadyCallbacks.push(cb);
  }

  function onModelsReady(cb) {
    if (modelsReady) { try { cb(true); } catch (_) {} return; }
    modelReadyCallbacks.push(cb);
  }

  function onHDRIReady(cb) {
    hdriReadyCallbacks.push(cb);
  }

  // =========================================================================
  // 4. ON-DEMAND LAZY CC-BY / CC0 REAL .GLB LOADER (Statues, Landmarks, Planes, Transit)
  // Zero startup bloat: each asset streams ONLY when its city, plaza, or airport appears!
  // =========================================================================
  const lazyCallbacks = {};
  let sharedLazyLoader = null;

  const LAZY_MODEL_SPECS = {
    // Statues & Heritage Props
    statue_diane:    { url: "assets/models/real/statue_diane.glb",    norm: { targetHeightY: 34, envMapIntensity: 0.85 } },
    statue_apollo:   { url: "assets/models/real/statue_apollo.glb",   norm: { targetHeightY: 38, envMapIntensity: 0.95 } },
    stone_lion:      { url: "assets/models/real/stone_lion.glb",      norm: { targetHeightY: 16, envMapIntensity: 0.80 } },
    zurich_fountain: { url: "assets/models/real/zurich_fountain.glb", norm: { targetHeightY: 32, maxSpanXZ: 54, envMapIntensity: 0.90 } },
    // Global Monumental Landmarks (Europe, Americas, Asia, Oceania, Middle East)
    eiffel_tower:    { url: "assets/models/real/eiffel_tower.glb",    norm: { targetHeightY: 410, maxSpanXZ: 190, envMapIntensity: 1.25 } },
    arc_triomphe:    { url: "assets/models/real/arc_triomphe.glb",    norm: { targetHeightY: 165, maxSpanXZ: 220, envMapIntensity: 0.90 } },
    notre_dame:      { url: "assets/models/real/notre_dame.glb",      norm: { targetMaxSpanXZ: 235, maxHeightY: 205, envMapIntensity: 0.95 } },
    louvre_pyramid:  { url: "assets/models/real/louvre_pyramid.glb",  norm: { targetMaxSpanXZ: 126, maxHeightY: 88, envMapIntensity: 1.45 } },
    big_ben:         { url: "assets/models/real/big_ben.glb",         norm: { targetHeightY: 360, maxSpanXZ: 90, envMapIntensity: 1.00 } },
    london_eye:      { url: "assets/models/real/london_eye.glb",      norm: { targetHeightY: 255, maxSpanXZ: 255, envMapIntensity: 1.20 } },
    brandenburg:     { url: "assets/models/real/brandenburg.glb",     norm: { targetHeightY: 130, maxSpanXZ: 250, envMapIntensity: 0.95 } },
    colosseum:       { url: "assets/models/real/colosseum.glb",       norm: { targetMaxSpanXZ: 215, maxHeightY: 112, envMapIntensity: 0.90 } },
    pantheon_rome:   { url: "assets/models/real/pantheon_rome.glb",   norm: { targetMaxSpanXZ: 215, maxHeightY: 155, envMapIntensity: 0.90 } },
    trevi_fountain:  { url: "assets/models/real/trevi_fountain.glb",  norm: { targetMaxSpanXZ: 185, maxHeightY: 105, envMapIntensity: 0.95 } },
    swiss_chalet:    { url: "assets/models/real/swiss_chalet.glb",    norm: { targetMaxSpanXZ: 195, maxHeightY: 135, envMapIntensity: 0.90 } },
    statue_liberty:  { url: "assets/models/real/statue_liberty.glb",  norm: { targetHeightY: 265, maxSpanXZ: 140, envMapIntensity: 0.95 } },
    chrysler_bldg:   { url: "assets/models/real/chrysler_bldg.glb",   norm: { targetHeightY: 440, maxSpanXZ: 185, envMapIntensity: 1.25 } },
    empire_state:    { url: "assets/models/real/empire_state.glb",    norm: { targetHeightY: 480, maxSpanXZ: 175, envMapIntensity: 1.05 } },
    one_wtc:         { url: "assets/models/real/one_wtc.glb",         norm: { targetHeightY: 560, maxSpanXZ: 155, envMapIntensity: 1.35 } },
    golden_gate:     { url: "assets/models/real/golden_gate.glb",     norm: { alignLongAxisX: true, targetLengthX: 330, maxHeightY: 220, envMapIntensity: 1.10 } },
    cn_tower:        { url: "assets/models/real/cn_tower.glb",        norm: { targetHeightY: 430, maxSpanXZ: 120, envMapIntensity: 1.15 } },
    shanghai_tower:  { url: "assets/models/real/shanghai_tower.glb",  norm: { targetHeightY: 510, maxSpanXZ: 155, envMapIntensity: 1.35 } },
    shanghai_pearl:  { url: "assets/models/real/shanghai_pearl.glb",  norm: { targetHeightY: 425, maxSpanXZ: 165, envMapIntensity: 1.25 } },
    temple_heaven:   { url: "assets/models/real/temple_heaven.glb",   norm: { targetMaxSpanXZ: 220, maxHeightY: 165, envMapIntensity: 0.95 } },
    chinese_pagoda:  { url: "assets/models/real/great_wall.glb",      norm: { targetMaxSpanXZ: 195, maxHeightY: 195, envMapIntensity: 0.95 } },
    osaka_castle:    { url: "assets/models/real/osaka_castle.glb",    norm: { targetMaxSpanXZ: 215, maxHeightY: 215, envMapIntensity: 0.95 } },
    japanese_palace: { url: "assets/models/real/medieval_castle.glb", norm: { targetMaxSpanXZ: 215, maxHeightY: 145, envMapIntensity: 0.95 } },
    torii_gate:      { url: "assets/models/real/torii_gate.glb",      norm: { targetHeightY: 94, maxSpanXZ: 132, envMapIntensity: 0.95 } },
    sydney_opera:    { url: "assets/models/real/sydney_opera.glb",    norm: { hideMatNames: ["water", "material_9", "material_0"], targetMaxSpanXZ: 270, maxHeightY: 145, envMapIntensity: 1.25 } },
    burj_khalifa:    { url: "assets/models/real/burj_khalifa.glb",    norm: { targetHeightY: 530, maxSpanXZ: 155, envMapIntensity: 1.35 } },
    // Vehicles, Aircraft, Transit, Ferries & Helicopters
    airliner:        { url: "assets/models/real/airliner.glb",        norm: { alignLongAxisX: true, targetLengthX: 212, envMapIntensity: 1.35 } },
    helicopter:      { url: "assets/models/real/helicopter.glb",      norm: { rotY: Math.PI, targetLengthX: 78, maxHeightY: 28, envMapIntensity: 1.25 } },
    ferry_boat:      { url: "assets/models/real/ferry_boat.glb",      norm: { alignLongAxisX: true, targetLengthX: 66, maxHeightY: 26, envMapIntensity: 1.15 } },
    porsche_911:     { url: "assets/models/real/porsche_911.glb",     norm: { alignLongAxisX: true, targetLengthX: 92, maxHeightY: 34, envMapIntensity: 1.35 } },
    modern_sedan:    { url: "assets/models/real/modern_sedan.glb",    norm: { alignLongAxisX: true, targetLengthX: 92, maxHeightY: 35, envMapIntensity: 1.35 } },
    nyc_taxi:        { url: "assets/models/real/nyc_taxi.glb",        norm: { alignLongAxisX: true, targetLengthX: 94, maxHeightY: 36, envMapIntensity: 1.25 } },
    van_sprinter:    { url: "assets/models/real/van_sprinter.glb",    norm: { alignLongAxisX: true, targetLengthX: 102, maxHeightY: 46, envMapIntensity: 1.15 } },
    london_bus:      { url: "assets/models/real/london_bus.glb",      norm: { alignLongAxisX: true, targetLengthX: 162, maxHeightY: 84, envMapIntensity: 1.15 } },
    city_bus:        { url: "assets/models/real/city_bus.glb",        norm: { alignLongAxisX: true, targetLengthX: 162, maxHeightY: 64, envMapIntensity: 1.15 } },
    euro_tram:       { url: "assets/models/real/euro_tram.glb",       norm: { alignLongAxisX: true, targetLengthX: 144, maxHeightY: 72, envMapIntensity: 1.15 } },
    highspeed_train: { url: "assets/models/real/highspeed_train.glb", norm: { alignLongAxisX: true, targetLengthX: 460, maxHeightY: 62, envMapIntensity: 1.30 } },
    bicycle:         { url: "assets/models/real/bicycle.glb",         norm: { alignLongAxisX: true, targetLengthX: 30, maxHeightY: 20, envMapIntensity: 1.15 } }
  };

  function requestModel(key, onReady) {
    if (isFileProtocol) return null;
    if (modelTemplates[key]) {
      if (onReady) { try { onReady(modelTemplates[key]); } catch (_) {} }
      return modelTemplates[key];
    }
    const spec = LAZY_MODEL_SPECS[key];
    if (!spec) return null;
    if (!lazyCallbacks[key]) lazyCallbacks[key] = [];
    if (onReady) lazyCallbacks[key].push(onReady);
    if (modelPending[key]) return null;
    if (!sharedLazyLoader) sharedLazyLoader = createGLTFLoader();
    if (!sharedLazyLoader) return null;

    modelPending[key] = true;
    sharedLazyLoader.load(
      spec.url,
      (gltf) => {
        try {
          const norm = normalizeTemplate(gltf.scene, spec.norm || {});
          modelTemplates[key] = { scene: norm, animations: gltf.animations || [] };
        } catch (e) {
          console.warn("[WebAAAAssets] Lazy model normalize error:", key, e);
        }
        delete modelPending[key];
        const cbs = lazyCallbacks[key] || [];
        delete lazyCallbacks[key];
        if (modelTemplates[key]) {
          for (let i = 0; i < cbs.length; i++) {
            try { cbs[i](modelTemplates[key]); } catch (_) {}
          }
        }
      },
      undefined,
      (err) => {
        console.warn("[WebAAAAssets] Lazy model load failed:", key, err);
        delete modelPending[key];
        delete lazyCallbacks[key];
      }
    );
    return null;
  }

  // Zero-pop attachment helper: mounts real .glb immediately if cached, or swaps out `fallbackGrp` seamlessly the instant it arrives!
  function attachLazyModel(parent, key, opts = {}) {
    const T = window.THREE;
    if (!T || !parent) return null;
    const holder = new T.Group();
    holder.userData._skipChunkOptimize = true;
    if (opts.fallbackGrp) opts.fallbackGrp.userData._skipChunkOptimize = true;
    holder.position.set(opts.x || 0, opts.y || 0, opts.z || 0);
    if (opts.rotY) holder.rotation.y = opts.rotY;
    if (opts.rotX) holder.rotation.x = opts.rotX;
    if (opts.rotZ) holder.rotation.z = opts.rotZ;
    parent.add(holder);

    const mount = (tpl) => {
      if (!tpl || !tpl.scene) return;
      const clone = tpl.scene.clone(true);
      const sc = typeof opts.scale === "number" ? opts.scale : 1.0;
      if (sc !== 1.0 || opts.scaleX || opts.scaleY || opts.scaleZ) {
        clone.scale.set(opts.scaleX || sc, opts.scaleY || sc, opts.scaleZ || sc);
      }
      if (opts.overrideMat) {
        clone.traverse((o) => { if (o.isMesh) o.material = opts.overrideMat; });
      }
      if (opts.tintColor) {
        const tint = new T.Color(opts.tintColor);
        clone.traverse((o) => {
          if (o.isMesh && o.material && o.material.color) {
            o.material = o.material.clone();
            o.material.color.lerp(tint, opts.tintStrength ?? 0.55);
          }
        });
      }
      holder.add(clone);
      if (opts.fallbackGrp) opts.fallbackGrp.visible = false;
      if (opts.onAttached) { try { opts.onAttached(clone, holder); } catch (_) {} }
    };

    const existing = modelTemplates[key];
    if (existing) mount(existing);
    else requestModel(key, mount);
    return holder;
  }

  function getModelTemplate(key) {
    return modelTemplates[key] || null;
  }

  function getStatus() {
    return {
      initialized,
      coreReady,
      modelsReady,
      texturesLoaded: coreTexLoaded,
      texturesTotal: coreTexTotal,
      modelsLoaded: Object.keys(modelTemplates),
      hdrisLoaded: Object.keys(hdriPmremCache)
    };
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.WebAAAAssets = {
    init,
    getImage,
    getTexture,
    getTiledTileCanvas,
    loadHDRI,
    getModelTemplate,
    requestModel,
    attachLazyModel,
    onTexturesReady,
    onModelsReady,
    onHDRIReady,
    isTexturesReady: () => coreReady,
    isModelsReady: () => modelsReady,
    getStatus
  };
})();
