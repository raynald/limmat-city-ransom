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
    if (opts.rotY) rawScene.rotation.y = opts.rotY;
    rawScene.updateMatrixWorld(true);
    const box = new T.Box3().setFromObject(rawScene);
    const size = new T.Vector3();
    const center = new T.Vector3();
    box.getSize(size);
    box.getCenter(center);

    let sc = 1.0;
    if (opts.targetLengthX && size.x > 0.001) sc = opts.targetLengthX / size.x;
    else if (opts.targetHeightY && size.y > 0.001) sc = opts.targetHeightY / size.y;
    else if (opts.targetWidthX && size.x > 0.001) sc = opts.targetWidthX / size.x;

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
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            if (m && typeof m.envMapIntensity === "number") {
              m.envMapIntensity = opts.envMapIntensity ?? 1.25;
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
    onTexturesReady,
    onModelsReady,
    onHDRIReady,
    isTexturesReady: () => coreReady,
    isModelsReady: () => modelsReady,
    getStatus
  };
})();
