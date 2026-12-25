// Global City Ransom — True Articulated 3D Anatomical Rigged Characters, Mounts, Mechs, Tanks & Jets!
// Sculpted anatomical LatheGeometry human bodies, painted facial & tailored clothing PBR textures,
// 2-bone elbow/knee/ankle skeletal kinematics, layered hairstyles, and zero-GC cached materials.
(function () {
  "use strict";

  const matCache = new Map();
  const faceMatCache = new Map();
  const torsoMatCache = new Map();
  let geos = null;
  let hairTex = null;
  let fabricEpoch = 0;
  let assetsHooked = false;

  function ensureAssetsHook() {
    if (assetsHooked) return;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    if (!Assets) return;
    assetsHooked = true;
    Assets.onTexturesReady(() => {
      matCache.clear();
      torsoMatCache.clear();
      fabricEpoch++;
    });
  }

  // Helper: build a smooth LatheGeometry starting at phi = -PI/2 so u = 0.5 aligns cleanly to local +X (front)!
  function makeLathe(profilePts, segs = 16, sx = 1, sy = 1, sz = 1) {
    const T = window.THREE;
    const v2 = profilePts.map(([r, y]) => new T.Vector2(Math.max(0.001, r), y));
    const g = new T.LatheGeometry(v2, segs, -Math.PI * 0.5, Math.PI * 2);
    if (sx !== 1 || sy !== 1 || sz !== 1) g.scale(sx, sy, sz);
    g.computeVertexNormals();
    return g;
  }

  // Subtle hair-strand roughness/albedo variation canvas texture (shared once)
  function getHairStrandTexture() {
    if (hairTex || typeof document === "undefined") return hairTex;
    const T = window.THREE;
    const cv = document.createElement("canvas");
    cv.width = 64; cv.height = 64;
    const g = cv.getContext("2d");
    g.fillStyle = "#e2e2e2";
    g.fillRect(0, 0, 64, 64);
    for (let x = 0; x < 64; x += 2) {
      const v = 195 + ((x * 37) % 52);
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(x, 0, 1.5, 64);
    }
    hairTex = new T.CanvasTexture(cv);
    hairTex.wrapS = T.RepeatWrapping;
    hairTex.wrapT = T.RepeatWrapping;
    hairTex.repeat.set(3, 2);
    hairTex.colorSpace = T.SRGBColorSpace;
    return hairTex;
  }

  function ensureGeos() {
    const T = window.THREE;
    ensureAssetsHook();
    if (geos || !T) return;

    // 1. Sculpted Anatomical Head (evenly spaced in Y from 0.0 chin -> 6.6 crown so UV v is linear with height!)
    const anatHead = makeLathe([
      [0.01, 0.00],
      [1.35, 0.55],
      [2.15, 1.32],
      [2.60, 2.08],
      [2.84, 2.85],
      [2.94, 3.62],
      [2.92, 4.40],
      [2.72, 5.18],
      [2.10, 5.92],
      [0.01, 6.60]
    ], 22, 1.06, 1.0, 0.90);

    // 2. Sculpted Layered Hair Crown Cap (sits cleanly above forehead hairline & hugs sides/nape!)
    const anatHairCap = makeLathe([
      [2.74, 3.90],
      [3.04, 4.55],
      [3.12, 5.25],
      [2.72, 6.02],
      [1.70, 6.62],
      [0.01, 6.88]
    ], 18, 1.07, 1.0, 0.94);

    // 3. Sculpted Neck (smooth sternocleidomastoid taper from collar into skull base)
    const anatNeck = makeLathe([
      [1.92, -0.7],
      [1.62, 0.0],
      [1.46, 0.85],
      [1.54, 1.65]
    ], 14, 1.04, 1.0, 0.96);

    // 4. Sculpted Athletic V-Tapered Torso (y = 0 waist -> y = 12.6 collarbone; wider in Z shoulders, trim depth in X!)
    const anatTorso = makeLathe([
      [0.01, -0.2],
      [3.52, 0.0],
      [3.64, 1.8],
      [3.88, 3.8],
      [4.28, 6.2],
      [4.66, 8.6],
      [4.78, 10.4],
      [4.25, 11.7],
      [2.60, 12.45],
      [0.01, 12.65]
    ], 20, 0.77, 1.0, 1.16);

    // 5. Sculpted Pelvis / Hips Block (smooth trouser waist-to-hip transition)
    const anatPelvis = makeLathe([
      [0.01, -2.2],
      [3.22, -1.9],
      [3.66, -0.7],
      [3.64, 0.8],
      [3.48, 1.9],
      [0.01, 2.0]
    ], 18, 0.78, 1.0, 1.14);

    // 5b. Tailored Flared Coat / Trench Skirt (flows seamlessly from waist y=1.6 down to mid-thigh y=-8.2 — NO bubble!)
    const anatCoatSkirt = makeLathe([
      [4.35, -8.2],
      [4.22, -5.6],
      [3.98, -2.6],
      [3.72, 0.0],
      [3.55, 1.6]
    ], 18, 0.80, 1.0, 1.18);

    // 6. Sculpted Jacket Collar Ring
    const anatCollar = makeLathe([
      [2.68, 0.0],
      [2.42, 0.85],
      [2.08, 1.50],
      [1.82, 1.40]
    ], 16, 0.96, 1.0, 1.06);

    // 7. Sculpted Seamless Upper Arm (rounded dome ends — zero pinched crease or puppet ball!)
    const anatUpperArm = makeLathe([
      [0.01, 1.35],
      [1.15, 1.10],
      [1.76, 0.45],
      [1.84, -0.55],
      [1.68, -2.4],
      [1.50, -4.4],
      [1.34, -5.75],
      [0.95, -6.30],
      [0.01, -6.55]
    ], 14, 1.0, 1.0, 0.95);

    // 8. Sculpted Seamless Forearm (tucked cleanly inside elbow — zero exposed specular dome!)
    const anatForearm = makeLathe([
      [0.01, 0.40],
      [1.08, 0.20],
      [1.24, -0.35],
      [1.34, -1.45],
      [1.20, -3.2],
      [1.00, -5.45],
      [0.01, -5.65]
    ], 14, 1.0, 1.0, 0.92);

    // 9. Sculpted Seamless Thigh (tapers smoothly down over knee joint — zero bulging puppet knee balls!)
    const anatThigh = makeLathe([
      [0.01, 1.65],
      [1.55, 1.30],
      [2.24, 0.45],
      [2.32, -1.2],
      [2.14, -4.1],
      [1.86, -6.8],
      [1.70, -8.35],
      [1.45, -8.85],
      [0.01, -9.05]
    ], 16, 1.03, 1.0, 0.96);

    // 10. Sculpted Seamless Calf / Shin (tucked smoothly inside thigh at knee — zero exposed horizontal rim!)
    const anatCalf = makeLathe([
      [0.01, 0.45],
      [1.25, 0.25],
      [1.54, -0.35],
      [1.74, -2.15],
      [1.62, -4.35],
      [1.34, -6.6],
      [1.18, -8.15],
      [0.01, -8.35]
    ], 16, 1.02, 1.0, 0.95);

    // 11. Sculpted Athletic Sneaker / Dress Shoe Upper (origin at ankle; sole sits at y = -2.6!)
    const anatShoe = new T.SphereGeometry(1, 14, 10);
    anatShoe.scale(3.05, 1.18, 1.52);
    anatShoe.translate(0.95, -1.22, 0);
    anatShoe.computeVertexNormals();

    // 12. Sculpted Contoured Palm (ergonomic flattened hand instead of sphere ball)
    const anatHand = new T.SphereGeometry(1, 10, 8);
    anatHand.scale(1.18, 1.52, 0.78);
    anatHand.computeVertexNormals();

    geos = {
      box: new T.BoxGeometry(1, 1, 1),
      sphere: new T.SphereGeometry(0.5, 16, 12),
      cyl8: T.CapsuleGeometry ? new T.CapsuleGeometry(0.46, 0.55, 6, 12) : new T.CylinderGeometry(0.5, 0.5, 1, 12),
      cyl12: new T.CylinderGeometry(0.5, 0.5, 1, 14),
      torsoCap: T.CapsuleGeometry ? new T.CapsuleGeometry(0.46, 0.42, 6, 14) : new T.BoxGeometry(1, 1, 1),
      cone: new T.ConeGeometry(0.5, 1, 12),
      plane: new T.PlaneGeometry(1, 1),
      wheel: new T.CylinderGeometry(0.5, 0.5, 1, 16),
      anatHead, anatHairCap, anatNeck, anatTorso, anatPelvis, anatCoatSkirt, anatCollar,
      anatUpperArm, anatForearm, anatThigh, anatCalf, anatShoe, anatHand
    };
    geos.wheel.rotateX(Math.PI * 0.5);
    geos.plane.rotateX(-Math.PI * 0.5);
  }

  function getMat(color, opts = {}) {
    const T = window.THREE;
    const fab = opts.fabric || "";
    const key = `ch_${fabricEpoch}_${fab}_${color}_${opts.rough ?? 0.68}_${opts.metal ?? 0.08}_${opts.emissive || ""}_${opts.ei || 0}_${opts.op ?? 1}`;
    if (matCache.has(key)) return matCache.get(key);
    const p = {
      color: new T.Color(color || "#e2e8f0"),
      roughness: typeof opts.rough === "number" ? opts.rough : 0.72,
      metalness: typeof opts.metal === "number" ? opts.metal : 0.06
    };
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    if (fab === "skin") {
      p.roughness = 0.80;
      p.metalness = 0.0;
      p.envMapIntensity = 0.34;
    } else if (fab === "hair") {
      const ht = getHairStrandTexture();
      if (ht) p.map = ht;
      p.roughness = 0.64;
      p.metalness = 0.05;
      p.envMapIntensity = 0.52;
    } else if (fab === "cotton" || fab === "denim" || fab === "leather") {
      if (Assets) {
        const nor = Assets.getTexture(fab, "nor", 2, 2);
        const rgh = Assets.getTexture(fab, "rough", 2, 2);
        if (nor) {
          p.normalMap = nor;
          p.normalScale = new T.Vector2(fab === "denim" ? 0.9 : 0.75, fab === "denim" ? 0.9 : 0.75);
        }
        if (rgh) p.roughnessMap = rgh;
      }
      // Strictly matte non-plastic fabric/denim (eliminates doll/puppet specular glare on limbs!)
      p.roughness = fab === "leather" ? 0.72 : 0.95;
      p.metalness = fab === "leather" ? 0.04 : 0.0;
      p.envMapIntensity = fab === "leather" ? 0.45 : 0.22;
    }
    if (opts.emissive) {
      p.emissive = new T.Color(opts.emissive);
      p.emissiveIntensity = typeof opts.ei === "number" ? opts.ei : 1.0;
    }
    if (typeof opts.op === "number" && opts.op < 1) {
      p.transparent = true;
      p.opacity = opts.op;
    }
    const m = new T.MeshStandardMaterial(p);
    matCache.set(key, m);
    return m;
  }

  // Painted Anatomical 256×128 Face Material mapped to anatHead (u = 0.5 is exact +X front center!)
  function getFaceMaterial(skinCol, hairCol, mood, irisIdx) {
    const T = window.THREE;
    const key = `face_${skinCol}_${hairCol}_${mood}_${irisIdx}`;
    if (faceMatCache.has(key)) return faceMatCache.get(key);
    if (typeof document === "undefined") return getMat(skinCol, { fabric: "skin" });

    const cv = document.createElement("canvas");
    cv.width = 256; cv.height = 128;
    const g = cv.getContext("2d");

    // 1. Natural warm skin base with subtle facial ambient occlusion (chin, brow bone, hairline)
    g.fillStyle = skinCol || "#f3c7a6";
    g.fillRect(0, 0, 256, 128);

    const chinAO = g.createLinearGradient(0, 96, 0, 128);
    chinAO.addColorStop(0, "rgba(65, 28, 16, 0)");
    chinAO.addColorStop(1, "rgba(65, 28, 16, 0.24)");
    g.fillStyle = chinAO;
    g.fillRect(0, 96, 256, 32);

    // Subtle rosy cheek warmth (not clown blush!)
    if (mood !== "zombie") {
      for (const cx of [109, 147]) {
        const rg = g.createRadialGradient(cx, 72, 1, cx, 72, 14);
        rg.addColorStop(0, "rgba(220, 95, 85, 0.14)");
        rg.addColorStop(1, "rgba(220, 95, 85, 0)");
        g.fillStyle = rg;
        g.fillRect(cx - 14, 58, 28, 28);
      }
    }

    // Subtle facial hairline shading at top & back nape
    const topShade = g.createLinearGradient(0, 0, 0, 32);
    topShade.addColorStop(0, hairCol || "#271b12");
    topShade.addColorStop(0.55, "rgba(30,20,14,0.22)");
    topShade.addColorStop(1, "rgba(30,20,14,0)");
    g.fillStyle = topShade;
    g.fillRect(0, 0, 256, 32);

    // 2. Expressive Eyebrows (centered around u = 0.5 -> x = 128; eye centers at 112 & 144, clear of upper hairline!)
    const browCol = mood === "zombie" ? "#2f3e2e" : (hairCol || "#1e1b18");
    const fierce = mood === "fighter" || mood === "boss";
    g.strokeStyle = browCol;
    g.lineWidth = fierce ? 3.5 : 2.8;
    g.lineCap = "round";
    // Left eyebrow (x = 104..120)
    g.beginPath();
    g.moveTo(104, fierce ? 45 : 46);
    g.quadraticCurveTo(112, fierce ? 42 : 41.5, 120, fierce ? 48 : 45.5);
    g.stroke();
    // Right eyebrow (x = 136..152)
    g.beginPath();
    g.moveTo(152, fierce ? 45 : 46);
    g.quadraticCurveTo(144, fierce ? 42 : 41.5, 136, fierce ? 48 : 45.5);
    g.stroke();

    // 3. Sculpted Almond Eyes (crisp readable sclera + iris + pupil + lash line + catchlight!)
    const irisPal = ["#3b2618", "#1e3a5f", "#2d4c2b", "#4a3222", "#1f2937"];
    const irisCol = mood === "zombie" ? "#d9f99d" : irisPal[irisIdx % irisPal.length];
    for (const ex of [112, 144]) {
      g.fillStyle = "rgba(55, 25, 18, 0.18)";
      g.beginPath();
      g.ellipse(ex, 56, 9.2, 5.4, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = mood === "zombie" ? "#ecfccb" : "#ffffff";
      g.beginPath();
      g.ellipse(ex, 56.5, 7.6, 4.4, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = irisCol;
      g.beginPath();
      g.arc(ex, 56.8, 3.6, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#090d16";
      g.beginPath();
      g.arc(ex, 56.8, 2.0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(ex - 1.2, 55.4, 1.15, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "#181210";
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(ex - 8.0, 56.2);
      g.quadraticCurveTo(ex, 50.6, ex + 8.0, 56.2);
      g.stroke();
    }

    // 4. Subtle Nose Shadow & Nostrils (reinforces 3D nose bridge!)
    g.fillStyle = "rgba(85, 42, 26, 0.24)";
    g.beginPath();
    g.ellipse(128, 71.5, 4.8, 2.2, 0, 0, Math.PI * 2);
    g.fill();

    // 5. Natural Mouth / Lips
    if (mood === "zombie") {
      g.strokeStyle = "#293524";
      g.lineWidth = 2.8;
      g.beginPath();
      g.moveTo(119, 85);
      g.quadraticCurveTo(128, 82, 137, 86);
      g.stroke();
    } else if (mood === "civ" || mood === "npc") {
      g.fillStyle = "rgba(182, 82, 74, 0.68)";
      g.beginPath();
      g.ellipse(128, 84.5, 7.6, 2.6, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "rgba(105, 44, 38, 0.78)";
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(119.5, 83.6);
      g.quadraticCurveTo(128, 88.2, 136.5, 83.6);
      g.stroke();
    } else {
      g.fillStyle = "rgba(164, 76, 68, 0.56)";
      g.beginPath();
      g.ellipse(128, 84.8, 7.2, 2.3, 0, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = "rgba(88, 36, 30, 0.82)";
      g.lineWidth = 1.7;
      g.beginPath();
      g.moveTo(120, 84.8);
      g.quadraticCurveTo(128, 83.8, 136, 84.8);
      g.stroke();
    }

    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    const mat = new T.MeshStandardMaterial({
      map: tex,
      roughness: 0.78,
      metalness: 0.0,
      envMapIntensity: 0.34
    });
    faceMatCache.set(key, mat);
    return mat;
  }

  // Tailored Layered Clothing Canvas Texture mapped to anatTorso (u = 0.5 is center-front chest!)
  function getTorsoClothingMaterial(shirtCol, accCol, styleMode, skinCol) {
    const T = window.THREE;
    const key = `torso_${fabricEpoch}_${shirtCol}_${accCol}_${styleMode}_${skinCol}`;
    if (torsoMatCache.has(key)) return torsoMatCache.get(key);
    if (typeof document === "undefined") return getMat(shirtCol, { fabric: "cotton" });

    const cv = document.createElement("canvas");
    cv.width = 256; cv.height = 128;
    const g = cv.getContext("2d");

    // Base jacket / shirt color with natural ambient crease shading
    g.fillStyle = shirtCol || "#1d4ed8";
    g.fillRect(0, 0, 256, 128);

    // Subtle natural chest/waist shading so torso has sculpted depth even in flat shade
    const shade = g.createLinearGradient(0, 0, 0, 128);
    shade.addColorStop(0, "rgba(255,255,255,0.10)");
    shade.addColorStop(0.55, "rgba(0,0,0,0.02)");
    shade.addColorStop(1, "rgba(0,0,0,0.22)");
    g.fillStyle = shade;
    g.fillRect(0, 0, 256, 128);

    // Side seam lines (underarms at u = 0.25 & 0.75 -> x = 64 & 192)
    g.strokeStyle = "rgba(0,0,0,0.18)";
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(64, 18); g.lineTo(64, 124);
    g.moveTo(192, 18); g.lineTo(192, 124);
    g.stroke();

    if (styleMode === "karate") {
      // Crisp crossed martial-arts Gi wrap lapels!
      g.fillStyle = skinCol || "#f3c7a6";
      g.beginPath();
      g.moveTo(112, 0); g.lineTo(144, 0); g.lineTo(128, 42); g.closePath();
      g.fill();
      g.strokeStyle = "rgba(15, 23, 42, 0.55)";
      g.lineWidth = 3.2;
      g.beginPath();
      g.moveTo(112, 0); g.lineTo(138, 108);
      g.moveTo(144, 0); g.lineTo(123, 42);
      g.stroke();
    } else if (styleMode === "boxer") {
      // Athletic singlet / championship tank cutout + vertical racing stripes
      g.fillStyle = skinCol || "#f3c7a6";
      g.beginPath();
      g.moveTo(106, 0); g.lineTo(150, 0); g.quadraticCurveTo(128, 36, 106, 0);
      g.fill();
      g.fillStyle = accCol || "#facc15";
      g.fillRect(102, 12, 4, 112);
      g.fillRect(150, 12, 4, 112);
    } else if (styleMode === "suit" || styleMode === "luxury") {
      // Tailored Blazer / Matrix Suit / Luxury Trench with crisp undershirt V, tie/lapels & buttons!
      g.fillStyle = styleMode === "suit" ? "#f8fafc" : "#f1f5f9";
      g.beginPath();
      g.moveTo(114, 0); g.lineTo(142, 0); g.lineTo(128, 56); g.closePath();
      g.fill();
      // Necktie or luxury trim
      g.fillStyle = styleMode === "suit" ? "#0f172a" : (accCol || "#d97706");
      g.beginPath();
      g.moveTo(125, 4); g.lineTo(131, 4); g.lineTo(132, 46); g.lineTo(128, 54); g.lineTo(124, 46); g.closePath();
      g.fill();
      // Tailored lapels
      g.strokeStyle = "rgba(0,0,0,0.34)";
      g.lineWidth = 2.6;
      g.beginPath();
      g.moveTo(114, 0); g.lineTo(104, 24); g.lineTo(128, 58);
      g.moveTo(142, 0); g.lineTo(152, 24); g.lineTo(128, 58);
      g.moveTo(128, 58); g.lineTo(128, 126);
      g.stroke();
      // Coat buttons
      g.fillStyle = accCol || "#cbd5e1";
      for (const by of [68, 86, 104]) {
        g.beginPath(); g.arc(122, by, 2.3, 0, Math.PI * 2); g.fill();
        if (styleMode === "luxury") { g.beginPath(); g.arc(134, by, 2.3, 0, Math.PI * 2); g.fill(); }
      }
    } else {
      // Sleek Modern Streetwear Jacket / Hoodie over crisp inner tee (Heroes, Pedestrians & NPCs!)
      g.fillStyle = "#e2e8f0";
      g.beginPath();
      g.moveTo(116, 0); g.lineTo(140, 0); g.lineTo(137, 124); g.lineTo(119, 124); g.closePath();
      g.fill();
      // Subtle jacket zipper / collar piping
      g.strokeStyle = "rgba(15, 23, 42, 0.45)";
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(116, 0); g.lineTo(119, 124);
      g.moveTo(140, 0); g.lineTo(137, 124);
      g.stroke();
      // Crisp accent chest stripe / pocket welt
      g.fillStyle = accCol || "#38bdf8";
      g.globalAlpha = 0.65;
      g.fillRect(94, 34, 16, 3.5);
      g.fillRect(146, 34, 16, 3.5);
      g.globalAlpha = 1;
      // Waist hem ribbing
      g.fillStyle = "rgba(15, 23, 42, 0.28)";
      g.fillRect(0, 116, 256, 12);
    }

    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;

    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    const isLeather = styleMode === "suit" || styleMode === "puffer";
    const fabKey = isLeather ? "leather" : "cotton";
    const p = {
      map: tex,
      roughness: isLeather ? 0.64 : 0.88,
      metalness: isLeather ? 0.08 : 0.02,
      envMapIntensity: isLeather ? 0.56 : 0.34
    };
    if (Assets) {
      const nor = Assets.getTexture(fabKey, "nor", 2, 2);
      if (nor) {
        p.normalMap = nor;
        p.normalScale = new T.Vector2(0.75, 0.75);
      }
    }
    const mat = new T.MeshStandardMaterial(p);
    torsoMatCache.set(key, mat);
    return mat;
  }

  function mkMesh(geo, mat, sx, sy, sz, px, py, pz, cast = false) {
    const T = window.THREE;
    const m = new T.Mesh(geo, mat);
    m.scale.set(sx, sy, sz);
    m.position.set(px, py, pz);
    m.castShadow = cast;
    m.receiveShadow = true;
    return m;
  }

  // Lightweight Overhead Crisp Lv + HP Bar + Golden Crown Sprite (only shown for enemies / bosses!)
  function createOverheadBadge() {
    const T = window.THREE;
    const cv = document.createElement("canvas");
    cv.width = 160; cv.height = 56;
    const ctx = cv.getContext("2d");
    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const spr = new T.Sprite(mat);
    spr.scale.set(42, 15, 1);
    spr.visible = false;
    spr.userData = { cv, ctx, tex, lastKey: "" };
    return spr;
  }

  function updateOverheadBadge(spr, ent, playerLevel = 1) {
    if (!spr) return;
    if (!ent || ent.isPlayer || ent.harmless || !ent.hp || ent.hp <= 0) {
      spr.visible = false;
      return;
    }
    const lv = Math.max(1, Math.round(ent.level || playerLevel || 1));
    const maxHp = Math.max(1, ent.maxHp || ent.hp || 100);
    const hpRatio = Math.max(0, Math.min(1, (ent.hp || 0) / maxHp));
    const bucketHp = Math.round(hpRatio * 40);
    const isLead = Boolean(ent.isSceneLeader || ent.isBoss);
    const key = `${lv}_${bucketHp}_${isLead ? 1 : 0}_${ent.isBoss ? 1 : 0}`;
    spr.visible = true;
    const u = spr.userData;
    if (u.lastKey === key) return;
    u.lastKey = key;
    const g = u.ctx;
    g.clearRect(0, 0, 160, 56);
    if (isLead) {
      g.fillStyle = "#facc15";
      g.strokeStyle = "#78350f";
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(58, 22); g.lineTo(62, 6); g.lineTo(72, 15); g.lineTo(80, 4);
      g.lineTo(88, 15); g.lineTo(98, 6); g.lineTo(102, 22); g.closePath();
      g.fill(); g.stroke();
    }
    const lvCol = lv > playerLevel + 1 ? "#f87171" : lv === playerLevel ? "#fde047" : "#4ade80";
    g.font = "900 16px system-ui, sans-serif";
    g.textAlign = "center";
    g.lineWidth = 4;
    g.strokeStyle = "#090d16";
    const lvTxt = ent.isBoss ? `★ BOSS Lv.${lv}` : isLead ? `👑 Lv.${lv}` : `Lv.${lv}`;
    g.strokeText(lvTxt, 80, isLead ? 36 : 24);
    g.fillStyle = lvCol;
    g.fillText(lvTxt, 80, isLead ? 36 : 24);
    const barY = isLead ? 42 : 30;
    const barW = ent.isBoss ? 124 : isLead ? 104 : 84;
    const barX = 80 - barW * 0.5;
    g.fillStyle = "rgba(9, 13, 22, 0.88)";
    g.fillRect(barX - 2, barY - 2, barW + 4, 12);
    g.fillStyle = hpRatio > 0.45 ? "#ef4444" : "#f97316";
    g.fillRect(barX, barY, Math.round(barW * hpRatio), 8);
    g.strokeStyle = isLead ? "#facc15" : "#475569";
    g.lineWidth = 1.6;
    g.strokeRect(barX - 1, barY - 1, barW + 2, 10);
    u.tex.needsUpdate = true;
  }

  // =========================================================================
  // 1. TRUE 2-BONE ARTICULATED ANATOMICAL 3D HUMAN + MOUNT/MECH/TANK/JET RIG
  // =========================================================================
  function createRiggedActor3D() {
    const T = window.THREE;
    ensureGeos();
    const root = new T.Group();

    // Soft Feathered Radial Contact Shadow
    const shMat = (window.ZCR && window.ZCR.WebAAAModels && window.ZCR.WebAAAModels.getSoftShadowMaterial)
      ? window.ZCR.WebAAAModels.getSoftShadowMaterial()
      : new T.MeshBasicMaterial({ color: 0x050914, transparent: true, opacity: 0.38, depthWrite: false });
    const shadow = new T.Mesh(geos.plane, shMat);
    shadow.position.y = 0.85;
    shadow.scale.set(26, 1, 19);
    root.add(shadow);

    // --- A. ANATOMICAL 2-BONE HUMAN SKELETON (Faces local +X, height ~40.5u!) ---
    const humanGrp = new T.Group();
    const pelvis = new T.Group();
    pelvis.position.set(0, 19.0, 0);
    humanGrp.add(pelvis);

    const skinM = getMat("#f3c7a6", { fabric: "skin" });
    const shirtM = getMat("#1d4ed8", { fabric: "cotton" });
    const pantsM = getMat("#1e293b", { fabric: "denim" });
    const accentM = getMat("#facc15", { rough: 0.38, metal: 0.35 });
    const hairM = getMat("#1e293b", { fabric: "hair" });
    const bootM = getMat("#18181b", { fabric: "leather" });
    const soleM = getMat("#f1f5f9", { rough: 0.78, metal: 0.02 });
    const buckleM = getMat("#cbd5e1", { metal: 0.85, rough: 0.22 });

    // Sculpted Hips / Pelvis + Slim Waistband & Metallic Buckle
    const pelvisMesh = mkMesh(geos.anatPelvis, pantsM, 1, 1, 1, 0, 0.2, 0, true);
    const belt = mkMesh(geos.cyl12, accentM, 6.2, 1.35, 8.6, 0, 1.5, 0, false);
    const beltBuckle = mkMesh(geos.box, buckleM, 0.8, 1.45, 1.85, 3.0, 1.5, 0, false);
    pelvis.add(pelvisMesh, belt, beltBuckle);

    // Spine / Upper Torso Pivot (sits naturally on pelvis at y = 1.4!)
    const torsoGrp = new T.Group();
    torsoGrp.position.set(0, 1.4, 0);
    pelvis.add(torsoGrp);

    // Sculpted V-Tapered Anatomical Jacket/Shirt Torso + Tailored Collar + Optional Armor Pads & Cape
    const chest = mkMesh(geos.anatTorso, shirtM, 1, 1, 1, 0, 0, 0, true);
    const collar = mkMesh(geos.anatCollar, shirtM, 1, 1, 1, 0, 11.45, 0, false);
    const crest = mkMesh(geos.box, accentM, 0.65, 3.4, 3.4, 3.65, 7.6, 0, false);
    const shL = mkMesh(geos.sphere, accentM, 4.4, 3.8, 4.4, 0, 10.6, -5.6);
    const shR = mkMesh(geos.sphere, accentM, 4.4, 3.8, 4.4, 0, 10.6, 5.6);
    const cape = mkMesh(geos.box, accentM, 1.1, 16.5, 10.2, -3.9, 3.0, 0, false);
    cape.rotation.z = -0.18;
    cape.visible = false;
    torsoGrp.add(chest, collar, crest, shL, shR, cape);

    // Luxury Boutique Outfit Accessories (Tailored Scarf, Flared Trench Coat Skirt & Scuba Air Cylinder)
    const luxuryScarf = mkMesh(geos.anatCollar, getMat("#f97316", { fabric: "cotton" }), 1.24, 1.45, 1.24, 0.1, 11.0, 0, false);
    const coatSkirt = mkMesh(geos.anatCoatSkirt, shirtM, 1, 1, 1, 0, 0.1, 0, true);
    const scubaTank = new T.Group();
    scubaTank.add(
      mkMesh(geos.cyl12, getMat("#facc15", { metal: 0.55, rough: 0.28 }), 4.2, 12.5, 4.2, -5.1, 6.8, 0, true),
      mkMesh(geos.cyl8, getMat("#334155", { metal: 0.8 }), 2.0, 2.2, 2.0, -5.1, 13.8, 0, false)
    );
    luxuryScarf.visible = false; coatSkirt.visible = false; scubaTank.visible = false;
    torsoGrp.add(luxuryScarf, coatSkirt, scubaTank);

    // --- Sculpted Anatomical Neck + Head + Painted Face + Nose + Ears + Layered Hair ---
    const headGrp = new T.Group();
    headGrp.position.set(0, 12.4, 0);

    const neck = mkMesh(geos.anatNeck, skinM, 1, 1, 1, 0, 0, 0, true);
    const head = mkMesh(geos.anatHead, skinM, 1, 1, 1, 0.15, 1.15, 0, true);
    // Subtle 3D sculpted nose bridge & ears (grounds facial silhouette from side & 3/4 angles!)
    const nose = mkMesh(geos.cone, skinM, 0.95, 1.35, 0.82, 3.25, 4.15, 0, false);
    nose.rotation.z = -Math.PI * 0.44;
    const earL = mkMesh(geos.sphere, skinM, 0.92, 1.55, 0.52, -0.1, 4.45, -2.75, false);
    const earR = mkMesh(geos.sphere, skinM, 0.92, 1.55, 0.52, -0.1, 4.45, 2.75, false);

    // Layered Sculpted Hair Assembly (framed cleanly ABOVE eyebrows — NEVER covers eyes!)
    const hairGrp = new T.Group();
    hairGrp.position.set(0.12, 1.15, 0);
    const hairCap = mkMesh(geos.anatHairCap, hairM, 1, 1, 1, -0.10, 0.06, 0, true);
    const hairBangs = mkMesh(geos.sphere, hairM, 2.2, 1.25, 4.7, 1.95, 5.95, 0.18, false);
    hairBangs.rotation.z = -0.22;
    hairBangs.rotation.y = 0.14;
    const hairBack = mkMesh(geos.sphere, hairM, 2.8, 3.8, 4.6, -1.85, 3.55, 0, true);
    const hairPonytail = mkMesh(geos.cyl8, hairM, 1.55, 4.6, 1.55, -3.2, 2.85, 0, true);
    hairPonytail.rotation.z = -0.35;
    hairPonytail.visible = false;
    hairGrp.add(hairCap, hairBangs, hairBack, hairPonytail);

    // Optional Headgear (Headband, Crown, Helmet, Visor, Sunglasses, Luxury Hat, Scuba Mask)
    const headband = mkMesh(geos.cyl12, getMat("#dc2626", { emissive: "#dc2626", ei: 0.25 }), 6.5, 1.2, 5.7, 0.15, 5.75, 0, false);
    const bandTail = mkMesh(geos.box, getMat("#dc2626"), 5.5, 1.1, 1.6, -4.8, 5.2, 0, false);
    bandTail.rotation.z = -0.32;
    const crown = mkMesh(geos.cone, getMat("#facc15", { metal: 0.72, rough: 0.22, emissive: "#eab308", ei: 0.55 }), 5.6, 4.2, 5.6, 0.1, 9.2, 0, false);
    const helmet = mkMesh(geos.sphere, getMat("#334155", { metal: 0.55, rough: 0.32 }), 7.4, 5.6, 6.8, 0.05, 5.8, 0, true);
    const visor = mkMesh(geos.box, getMat("#38bdf8", { emissive: "#38bdf8", ei: 1.4, rough: 0.1 }), 1.5, 1.65, 5.4, 3.15, 4.75, 0, false);
    const sunglasses = mkMesh(geos.box, getMat("#090d16", { metal: 0.85, rough: 0.12 }), 1.4, 1.55, 5.5, 3.2, 4.75, 0, false);
    const fashionHat = new T.Group();
    fashionHat.add(
      mkMesh(geos.cyl12, getMat("#18181b", { rough: 0.6 }), 10.6, 0.9, 10.6, 0.1, 7.1, 0, false),
      mkMesh(geos.cyl12, getMat("#18181b", { rough: 0.6 }), 6.4, 3.5, 6.4, 0.1, 8.9, 0, false)
    );
    const scubaMask = mkMesh(geos.box, getMat("#22d3ee", { emissive: "#0ea5e9", ei: 0.8, op: 0.78, rough: 0.1 }), 1.6, 2.8, 5.8, 3.3, 4.75, 0, false);
    headband.visible = false; bandTail.visible = false; crown.visible = false; helmet.visible = false; visor.visible = false;
    sunglasses.visible = false; fashionHat.visible = false; scubaMask.visible = false;

    headGrp.add(neck, head, nose, earL, earR, hairGrp, headband, bandTail, crown, helmet, visor, sunglasses, fashionHat, scubaMask);
    torsoGrp.add(headGrp);

    // --- TRUE 2-BONE ARTICULATED ARMS (Tucked Seamless Shoulders + Recessed Joint Fillers — ZERO Puppet Balls!) ---
    const armL = new T.Group();
    armL.position.set(0, 10.6, -5.05);
    const deltL = mkMesh(geos.sphere, shirtM, 3.35, 3.35, 3.35, 0, -0.15, 0.55, true);
    const uArmL = mkMesh(geos.anatUpperArm, shirtM, 1, 1, 1, 0, 0, 0, true);
    const elbowL = new T.Group();
    elbowL.position.set(0, -5.75, 0);
    const elbCapL = mkMesh(geos.sphere, shirtM, 2.0, 2.0, 1.95, 0, 0, 0, false);
    const fArmL = mkMesh(geos.anatForearm, skinM, 1, 1, 1, 0, 0, 0, true);
    const cuffL = mkMesh(geos.cyl12, shirtM, 2.32, 0.80, 2.20, 0, -4.65, 0, false);
    const handL = mkMesh(geos.anatHand, skinM, 1, 1, 1, 0.15, -6.1, 0, true);
    const shieldL = mkMesh(geos.box, accentM, 2.0, 9.8, 8.2, 2.2, -3.5, -1.6, true);
    shieldL.visible = false;
    elbowL.add(elbCapL, fArmL, cuffL, handL, shieldL);
    armL.add(deltL, uArmL, elbowL);

    const armR = new T.Group();
    armR.position.set(0, 10.6, 5.05);
    const deltR = mkMesh(geos.sphere, shirtM, 3.35, 3.35, 3.35, 0, -0.15, -0.55, true);
    const uArmR = mkMesh(geos.anatUpperArm, shirtM, 1, 1, 1, 0, 0, 0, true);
    const elbowR = new T.Group();
    elbowR.position.set(0, -5.75, 0);
    const elbCapR = mkMesh(geos.sphere, shirtM, 2.0, 2.0, 1.95, 0, 0, 0, false);
    const fArmR = mkMesh(geos.anatForearm, skinM, 1, 1, 1, 0, 0, 0, true);
    const cuffR = mkMesh(geos.cyl12, shirtM, 2.32, 0.80, 2.20, 0, -4.65, 0, false);
    const handR = mkMesh(geos.anatHand, skinM, 1, 1, 1, 0.15, -6.1, 0, true);

    // Handheld Weapons, Briefcase & CS Firearms attached cleanly to Right Hand inside elbowR!
    const weaponBlade = mkMesh(geos.box, getMat("#e2e8f0", { metal: 0.85, rough: 0.15, emissive: "#38bdf8", ei: 1.4 }), 17, 2.1, 1.0, 8.8, -6.0, 0, true);
    const staffOrb = mkMesh(geos.sphere, getMat("#fde047", { emissive: "#fde047", ei: 2.2 }), 4.8, 4.8, 4.8, 17.5, -6.0, 0, false);
    const propBag = mkMesh(geos.box, getMat("#78350f", { fabric: "leather" }), 6.8, 5.4, 2.4, 0.6, -8.8, 0, true);
    weaponBlade.visible = false; staffOrb.visible = false; propBag.visible = false;

    const csGunGrp = new T.Group();
    csGunGrp.position.set(0.6, -6.1, 0);
    const csGunBody = mkMesh(geos.box, getMat("#1f2937", { metal: 0.68, rough: 0.34 }), 14, 2.8, 2.0, 5.0, 0.2, 0);
    const csGunBarrel = mkMesh(geos.cyl8, getMat("#111827", { metal: 0.82, rough: 0.24 }), 1.2, 12.0, 1.2, 15.0, 0.5, 0);
    csGunBarrel.rotation.z = Math.PI * 0.5;
    const csGunStock = mkMesh(geos.box, getMat("#78350f", { rough: 0.65 }), 7.5, 2.6, 1.8, -4.5, -0.4, 0);
    const csGunMag = mkMesh(geos.box, getMat("#18181b", { metal: 0.5, rough: 0.45 }), 2.2, 5.8, 1.4, 6.2, -3.2, 0);
    csGunMag.rotation.z = 0.22;
    const csGunScope = mkMesh(geos.cyl8, getMat("#0f172a", { metal: 0.72, rough: 0.25 }), 1.7, 7.8, 1.7, 5.2, 2.8, 0);
    csGunScope.rotation.z = Math.PI * 0.5;
    const csGunFlash = mkMesh(geos.sphere, getMat("#fef08a", { emissive: "#fb923c", ei: 3.4, op: 0.92 }), 6.5, 6.5, 6.5, 22.0, 0.5, 0, false);
    csGunFlash.visible = false;
    csGunGrp.add(csGunBody, csGunBarrel, csGunStock, csGunMag, csGunScope, csGunFlash);
    csGunGrp.visible = false;

    elbowR.add(elbCapR, fArmR, cuffR, handR, weaponBlade, staffOrb, propBag, csGunGrp);
    armR.add(deltR, uArmR, elbowR);
    torsoGrp.add(armL, armR);

    // --- TRUE 2-BONE ARTICULATED LEGS (Seamless Overlapping Thigh/Calf — ZERO Bulging Puppet Knee Balls!) ---
    const legL = new T.Group();
    legL.position.set(0, -0.2, -2.42);
    const hipCapL = mkMesh(geos.sphere, pantsM, 3.6, 3.5, 3.5, 0, 0.25, 0.2, false);
    const thighL = mkMesh(geos.anatThigh, pantsM, 1, 1, 1, 0, 0, 0, true);
    const kneeL = new T.Group();
    kneeL.position.set(0, -8.25, 0);
    const kneeCapL = mkMesh(geos.sphere, pantsM, 2.45, 2.40, 2.40, 0, 0, 0, false);
    const shinL = mkMesh(geos.anatCalf, pantsM, 1, 1, 1, 0, 0, 0, true);
    const ankleL = new T.Group();
    ankleL.position.set(0, -8.1, 0);
    const bootL = mkMesh(geos.anatShoe, bootM, 1, 1, 1, 0, 0, 0, true);
    const soleL = mkMesh(geos.box, soleM, 6.1, 0.72, 3.05, 0.95, -2.18, 0, false);
    ankleL.add(bootL, soleL);
    kneeL.add(kneeCapL, shinL, ankleL);
    legL.add(hipCapL, thighL, kneeL);

    const legR = new T.Group();
    legR.position.set(0, -0.2, 2.42);
    const hipCapR = mkMesh(geos.sphere, pantsM, 3.6, 3.5, 3.5, 0, 0.25, -0.2, false);
    const thighR = mkMesh(geos.anatThigh, pantsM, 1, 1, 1, 0, 0, 0, true);
    const kneeR = new T.Group();
    kneeR.position.set(0, -8.25, 0);
    const kneeCapR = mkMesh(geos.sphere, pantsM, 2.45, 2.40, 2.40, 0, 0, 0, false);
    const shinR = mkMesh(geos.anatCalf, pantsM, 1, 1, 1, 0, 0, 0, true);
    const ankleR = new T.Group();
    ankleR.position.set(0, -8.1, 0);
    const bootR = mkMesh(geos.anatShoe, bootM, 1, 1, 1, 0, 0, 0, true);
    const soleR = mkMesh(geos.box, soleM, 6.1, 0.72, 3.05, 0.95, -2.18, 0, false);
    ankleR.add(bootR, soleR);
    kneeR.add(kneeCapR, shinR, ankleR);
    legR.add(hipCapR, thighR, kneeR);

    pelvis.add(legL, legR);

    // --- B. OPTIONAL ATTACHMENTS: ALPINE SKIS, PARAGLIDER WING, PUBLIBIKE / E-SCOOTER / HYDRO / RAFT ---
    const skisGrp = new T.Group();
    skisGrp.add(
      mkMesh(geos.box, getMat("#dc2626", { rough: 0.25, metal: 0.35 }), 36, 1.2, 2.6, 2, 1.0, -3.0),
      mkMesh(geos.box, getMat("#dc2626", { rough: 0.25, metal: 0.35 }), 36, 1.2, 2.6, 2, 1.0, 3.0)
    );
    skisGrp.visible = false;
    humanGrp.add(skisGrp);

    const wingGrp = new T.Group();
    wingGrp.position.set(0, 48, 0);
    const canopy = mkMesh(geos.box, getMat("#ef4444", { rough: 0.45, emissive: "#dc2626", ei: 0.25 }), 24, 4.2, 68, 0, 8, 0);
    const wingTipL = mkMesh(geos.box, getMat("#facc15"), 22, 3.8, 12, 0, 5, -34); wingTipL.rotation.x = 0.45;
    const wingTipR = mkMesh(geos.box, getMat("#facc15"), 22, 3.8, 12, 0, 5, 34); wingTipR.rotation.x = -0.45;
    wingGrp.add(canopy, wingTipL, wingTipR);
    wingGrp.visible = false;
    humanGrp.add(wingGrp);

    // Sculpted 3D PubliBike / City Rental Bicycle
    const bikeGrp = new T.Group();
    const bw1 = mkMesh(geos.wheel, getMat("#0f172a", { rough: 0.88 }), 13, 13, 2.4, 13, 6.5, 0);
    const bw2 = mkMesh(geos.wheel, getMat("#0f172a", { rough: 0.88 }), 13, 13, 2.4, -13, 6.5, 0);
    const br1 = mkMesh(geos.wheel, getMat("#e2e8f0", { metal: 0.8, rough: 0.22 }), 8.2, 8.2, 2.7, 13, 6.5, 0, false);
    const br2 = mkMesh(geos.wheel, getMat("#e2e8f0", { metal: 0.8, rough: 0.22 }), 8.2, 8.2, 2.7, -13, 6.5, 0, false);
    const bFrameMat = getMat("#0ea5e9", { metal: 0.65, rough: 0.25 });
    const bFrame = mkMesh(geos.box, bFrameMat, 25, 2.8, 2.6, 0, 10.6, 0);
    const bSeatPost = mkMesh(geos.box, bFrameMat, 2.4, 10, 2.4, -3.4, 13, 0);
    const bFork = mkMesh(geos.box, bFrameMat, 2.4, 13.5, 2.4, 9.8, 13.5, 0);
    const bSeat = mkMesh(geos.box, getMat("#111827"), 6, 2.0, 3.8, -3.6, 18.2, 0);
    const bBar = mkMesh(geos.box, getMat("#cbd5e1", { metal: 0.75 }), 2.4, 2.0, 14, 9.8, 21.0, 0);
    const bBasket = mkMesh(geos.box, getMat("#334155", { metal: 0.5 }), 6.5, 5.2, 7.6, 14.2, 17.8, 0);
    bikeGrp.add(bw1, bw2, br1, br2, bFrame, bSeatPost, bFork, bSeat, bBar, bBasket);
    bikeGrp.visible = false;
    humanGrp.add(bikeGrp);

    // Sculpted 3D Electric Kick-Scooter
    const scooterGrp = new T.Group();
    const sw1 = mkMesh(geos.wheel, getMat("#0f172a", { rough: 0.88 }), 6.8, 6.8, 2.4, 10, 3.4, 0);
    const sw2 = mkMesh(geos.wheel, getMat("#0f172a", { rough: 0.88 }), 6.8, 6.8, 2.4, -10, 3.4, 0);
    const sMat = getMat("#14b8a6", { metal: 0.55, rough: 0.28 });
    const sDeck = mkMesh(geos.box, sMat, 21, 2.2, 5.6, 0, 4.8, 0);
    const sStem = mkMesh(geos.box, sMat, 2.4, 21, 2.4, 9.2, 14.8, 0);
    sStem.rotation.z = 0.16;
    const sBar = mkMesh(geos.box, getMat("#111827"), 2.4, 2.0, 12.5, 7.6, 25.0, 0);
    const sLamp = mkMesh(geos.box, getMat("#fef9c3", { emissive: "#fde047", ei: 1.6 }), 2.0, 2.4, 3.0, 9.8, 24.0, 0, false);
    scooterGrp.add(sw1, sw2, sDeck, sStem, sBar, sLamp);
    scooterGrp.visible = false;
    humanGrp.add(scooterGrp);

    // Sculpted 3D Hydro-Flyboard + Twin Pressurized Water-Jet Columns
    const hydroGrp = new T.Group();
    const hBoard = mkMesh(geos.box, getMat("#0ea5e9", { metal: 0.45, rough: 0.25 }), 12.0, 2.2, 16.5, 0, 0.8, 0);
    const hTrim = mkMesh(geos.box, getMat("#0f172a", { metal: 0.55, rough: 0.35 }), 13.0, 1.2, 17.5, 0, -0.4, 0);
    const hNozL = mkMesh(geos.cyl8, getMat("#cbd5e1", { metal: 0.78, rough: 0.22 }), 3.2, 3.6, 3.2, 0, -2.2, -4.8);
    const hNozR = mkMesh(geos.cyl8, getMat("#cbd5e1", { metal: 0.78, rough: 0.22 }), 3.2, 3.6, 3.2, 0, -2.2, 4.8);
    const jetMat = getMat("#e0f2fe", { emissive: "#38bdf8", ei: 1.5, op: 0.78, rough: 0.15 });
    const hJetL = mkMesh(geos.cyl8, jetMat, 2.8, 24, 2.8, 0, -14, -4.8, false);
    const hJetR = mkMesh(geos.cyl8, jetMat, 2.8, 24, 2.8, 0, -14, 4.8, false);
    const hSpray = mkMesh(geos.cyl8, getMat("#f0f9ff", { emissive: "#bae6fd", ei: 0.9, op: 0.65 }), 18, 1.4, 18, 0, -25, 0, false);
    hydroGrp.add(hBoard, hTrim, hNozL, hNozR, hJetL, hJetR, hSpray);
    hydroGrp.visible = false;
    humanGrp.add(hydroGrp);

    // Sculpted 3D Inflatable River Raft / Limmatböötle Dinghy + Paddle
    const raftGrp = new T.Group();
    const raftTubeM = getMat("#f97316", { rough: 0.42, metal: 0.08 });
    const raftTrimM = getMat("#fde047", { rough: 0.42 });
    const raftFloorM = getMat("#1e3a8a", { rough: 0.65 });
    raftGrp.add(
      mkMesh(geos.box, raftFloorM, 42, 3.2, 24, 0, 3.0, 0, true),
      mkMesh(geos.cyl8, raftTubeM, 8.2, 46, 8.2, 0, 6.8, -12.5, true).rotateZ(Math.PI * 0.5),
      mkMesh(geos.cyl8, raftTubeM, 8.2, 46, 8.2, 0, 6.8, 12.5, true).rotateZ(Math.PI * 0.5),
      mkMesh(geos.cyl8, raftTubeM, 8.2, 26, 8.2, 22, 7.2, 0, true).rotateX(Math.PI * 0.5),
      mkMesh(geos.cyl8, raftTubeM, 8.2, 26, 8.2, -22, 6.8, 0, true).rotateX(Math.PI * 0.5),
      mkMesh(geos.box, raftTrimM, 36, 1.4, 2.0, 0, 10.6, -12.5, false),
      mkMesh(geos.box, raftTrimM, 36, 1.4, 2.0, 0, 10.6, 12.5, false),
      mkMesh(geos.box, getMat("#78350f", { rough: 0.7 }), 8.5, 2.0, 22, 0, 8.6, 0, false)
    );
    const paddleR = new T.Group();
    paddleR.position.set(4, 15, 12);
    paddleR.add(
      mkMesh(geos.cyl8, getMat("#b45309"), 1.2, 24, 1.2, 0, -6, 4, false),
      mkMesh(geos.box, getMat("#eab308"), 5.2, 9.5, 1.2, 0, -18, 4, false)
    );
    const raftWake = new T.Group();
    raftWake.add(
      mkMesh(geos.cyl8, getMat("#e0f2fe", { emissive: "#7dd3fc", ei: 0.55, op: 0.32 }), 18, 0.6, 22, -26, 0.9, 0, false),
      mkMesh(geos.cyl8, getMat("#bae6fd", { emissive: "#38bdf8", ei: 0.45, op: 0.22 }), 24, 0.5, 30, -40, 0.8, 0, false),
      mkMesh(geos.cyl8, getMat("#e0f2fe", { emissive: "#38bdf8", ei: 0.35, op: 0.13 }), 30, 0.4, 38, -56, 0.7, 0, false)
    );
    raftGrp.add(paddleR, raftWake);
    raftGrp.visible = false;
    humanGrp.add(raftGrp);

    root.add(humanGrp);

    // --- C. 3D ARTICULATED QUADRUPED BEAST / MOUNT RIG ---
    const beastGrp = new T.Group();
    const bBody = mkMesh(geos.box, getMat("#78350f", { rough: 0.84 }), 26, 12, 13, 0, 14, 0);
    const bHead = mkMesh(geos.box, getMat("#5c2a0d", { rough: 0.84 }), 11, 9, 9.5, 15, 18, 0);
    const bSnout = mkMesh(geos.box, getMat("#291a10"), 5, 4.5, 5, 21, 16.5, 0);
    const bTail = mkMesh(geos.cyl8, getMat("#5c2a0d"), 2.4, 10, 2.4, -14, 17, 0); bTail.rotation.z = 0.65;
    const bLegs = [];
    for (const [lx, lz] of [[9, -5], [9, 5], [-9, -5], [-9, 5]]) {
      const bl = mkMesh(geos.cyl8, getMat("#451a03"), 3.6, 12, 3.6, lx, 6, lz);
      bLegs.push(bl); beastGrp.add(bl);
    }
    beastGrp.add(bBody, bHead, bSnout, bTail);
    beastGrp.visible = false;
    root.add(beastGrp);

    // --- D. 3D ARTICULATED ZÜRICH ROBOT MECH RIG ---
    const mechGrp = new T.Group();
    const mechSteel = getMat("#475569", { metal: 0.72, rough: 0.28 });
    const mechRed = getMat("#dc2626", { metal: 0.55, rough: 0.3 });
    const mechCore = mkMesh(geos.sphere, getMat("#38bdf8", { emissive: "#38bdf8", ei: 2.4 }), 8, 8, 8, 9, 36, 0, false);
    const mTorso = mkMesh(geos.box, mechRed, 18, 22, 24, 0, 36, 0);
    const mHead = mkMesh(geos.box, mechSteel, 11, 9, 13, 2, 50, 0);
    const mVisor = mkMesh(geos.box, getMat("#38bdf8", { emissive: "#38bdf8", ei: 2.2 }), 2, 3.5, 11, 8, 50, 0, false);
    const mArmL = mkMesh(geos.box, mechSteel, 24, 7, 7, 10, 34, -16);
    const mArmR = mkMesh(geos.box, mechSteel, 24, 7, 7, 10, 34, 16);
    const mLegL = mkMesh(geos.box, mechSteel, 9, 24, 9, 0, 12, -8);
    const mLegR = mkMesh(geos.box, mechSteel, 9, 24, 9, 0, 12, 8);
    mechGrp.add(mTorso, mechCore, mHead, mVisor, mArmL, mArmR, mLegL, mLegR);
    mechGrp.visible = false;
    root.add(mechGrp);

    // --- E. 3D SWISS PANZER 87 BATTLE TANK RIG ---
    const tankGrp = new T.Group();
    const tankGreen = getMat("#3f5a36", { rough: 0.65, metal: 0.35 });
    const tankDark = getMat("#1e293b", { rough: 0.85 });
    const tHull = mkMesh(geos.box, tankGreen, 56, 15, 34, 0, 12, 0);
    const tTrackL = mkMesh(geos.box, tankDark, 60, 11, 8, 0, 6, -16);
    const tTrackR = mkMesh(geos.box, tankDark, 60, 11, 8, 0, 6, 16);
    const tTurret = new T.Group();
    tTurret.position.set(-2, 22, 0);
    tTurret.add(
      mkMesh(geos.box, tankGreen, 28, 12, 24, 0, 3, 0),
      mkMesh(geos.cyl8, getMat("#334155", { metal: 0.72, rough: 0.3 }), 3.2, 36, 3.2, 28, 4, 0).rotateZ(Math.PI * 0.5)
    );
    tankGrp.add(tHull, tTrackL, tTrackR, tTurret);
    tankGrp.visible = false;
    root.add(tankGrp);

    // --- F. 3D SWISS F/A-18 FIGHTER JET RIG ---
    const jetGrp = new T.Group();
    const jetGray = getMat("#94a3b8", { metal: 0.65, rough: 0.25 });
    const jetRed = getMat("#dc2626", { metal: 0.4, rough: 0.35 });
    const jFuse = mkMesh(geos.cyl12, jetGray, 10, 64, 10, 0, 14, 0); jFuse.rotation.z = Math.PI * 0.5;
    const jNose = mkMesh(geos.cone, getMat("#475569", { metal: 0.7 }), 10, 22, 10, 42, 14, 0); jNose.rotation.z = -Math.PI * 0.5;
    const jCockpit = mkMesh(geos.sphere, getMat("#0ea5e9", { metal: 0.9, rough: 0.08 }), 18, 7, 8, 14, 19, 0);
    const jWing = mkMesh(geos.box, jetGray, 20, 2.2, 58, -4, 13, 0);
    const jTailL = mkMesh(geos.box, jetRed, 14, 14, 2, -26, 21, -7); jTailL.rotation.x = -0.25;
    const jTailR = mkMesh(geos.box, jetRed, 14, 14, 2, -26, 21, 7); jTailR.rotation.x = 0.25;
    const jBurner = mkMesh(geos.cone, getMat("#38bdf8", { emissive: "#38bdf8", ei: 2.8 }), 7, 18, 7, -38, 14, 0); jBurner.rotation.z = Math.PI * 0.5;
    jetGrp.add(jFuse, jNose, jCockpit, jWing, jTailL, jTailR, jBurner);
    jetGrp.visible = false;
    root.add(jetGrp);

    // --- G. 3D QUADCOPTER HUNTER COMBAT DRONE RIG ---
    const droneGrp = new T.Group();
    const drBodyMat = getMat("#1e293b", { metal: 0.72, rough: 0.26 });
    const drArmMat = getMat("#334155", { metal: 0.78, rough: 0.24 });
    const drCore = mkMesh(geos.box, drBodyMat, 16, 6.5, 13, 0, 14, 0, true);
    const drEye = mkMesh(geos.sphere, getMat("#ef4444", { emissive: "#ef4444", ei: 2.8 }), 5.2, 5.2, 5.2, 8.2, 13.5, 0, false);
    const drCanopy = mkMesh(geos.sphere, getMat("#38bdf8", { emissive: "#0ea5e9", ei: 1.6, metal: 0.85, rough: 0.12 }), 10, 4.5, 9, 0, 17.5, 0, false);
    const drArm1 = mkMesh(geos.box, drArmMat, 34, 2.0, 2.6, 0, 15.2, 0); drArm1.rotation.y = Math.PI * 0.25;
    const drArm2 = mkMesh(geos.box, drArmMat, 34, 2.0, 2.6, 0, 15.2, 0); drArm2.rotation.y = -Math.PI * 0.25;
    const drRotors = [];
    const rotMat = getMat("#38bdf8", { emissive: "#38bdf8", ei: 1.6, op: 0.52 });
    for (const [rx, rz] of [[12, 12], [12, -12], [-12, 12], [-12, -12]]) {
      droneGrp.add(mkMesh(geos.cyl8, drArmMat, 3.2, 3.5, 3.2, rx, 16.5, rz, false));
      const rd = mkMesh(geos.cyl12, rotMat, 12.5, 0.6, 12.5, rx, 18.4, rz, false);
      drRotors.push(rd); droneGrp.add(rd);
    }
    droneGrp.add(drCore, drEye, drCanopy, drArm1, drArm2);
    droneGrp.visible = false;
    root.add(droneGrp);

    const badge = createOverheadBadge();
    root.add(badge);

    // Optional Real Rigged .GLB Armored Soldier / SWAT Troop Slot
    const glbSoldierHost = new T.Group();
    glbSoldierHost.visible = false;
    root.add(glbSoldierHost);

    root.userData = {
      shadow, humanGrp, glbSoldierHost, glbSoldierReady: false, glbSoldierMixer: null, glbSoldierActions: null, glbActiveClip: "", lastTimeMs: 0,
      pelvis, pelvisMesh, belt, beltBuckle, torsoGrp, headGrp,
      chest, collar, crest, shL, shR, cape,
      neck, head, nose, earL, earR, hairGrp, hairCap, hairBangs, hairBack, hairPonytail,
      headband, bandTail, crown, helmet, visor, sunglasses, fashionHat, scubaMask, luxuryScarf, coatSkirt, scubaTank,
      armL, deltL, uArmL, elbowL, elbCapL, fArmL, cuffL, handL, shieldL,
      armR, deltR, uArmR, elbowR, elbCapR, fArmR, cuffR, handR, weaponBlade, staffOrb, propBag,
      csGunGrp, csGunBody, csGunBarrel, csGunStock, csGunMag, csGunScope, csGunFlash, lastCsGunKey: "",
      legL, hipCapL, thighL, kneeL, kneeCapL, shinL, ankleL, bootL, soleL,
      legR, hipCapR, thighR, kneeR, kneeCapR, shinR, ankleR, bootR, soleR,
      skisGrp, wingGrp, bikeGrp, bw1, bw2, scooterGrp, sw1, sw2, hydroGrp, hJetL, hJetR, hSpray, raftGrp, paddleR, raftWake,
      beastGrp, bBody, bHead, bSnout, bTail, bLegs,
      mechGrp, mTorso, mArmL, mArmR, mLegL, mLegR,
      tankGrp, tHull, tTurret,
      jetGrp, jBurner,
      droneGrp, drRotors,
      badge, lastStyleKey: "", smoothYaw: 0
    };
    return root;
  }

  function ensureGlbSoldierAttached(u) {
    if (u.glbSoldierReady) return true;
    const T = window.THREE;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    const tpl = Assets && Assets.getModelTemplate("soldier");
    if (!tpl || !tpl.scene || !T || !T.SkeletonUtils || !T.SkeletonUtils.clone) return false;
    try {
      const cloned = T.SkeletonUtils.clone(tpl.scene);
      u.glbSoldierHost.add(cloned);
      const mixer = new T.AnimationMixer(cloned);
      const actions = {};
      for (const clip of (tpl.animations || [])) {
        if (clip && clip.name) actions[clip.name.toLowerCase()] = mixer.clipAction(clip);
      }
      if (actions.idle) actions.idle.play();
      u.glbSoldierMixer = mixer;
      u.glbSoldierActions = actions;
      u.glbActiveClip = "idle";
      u.glbSoldierReady = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  function updateRiggedActor3D(rig, ent, opts = {}, timeMs = 0) {
    const u = rig.userData;
    const isPlayer = Boolean(ent.isPlayer);
    const isCiv = Boolean(opts.isCivilian || ent.harmless);
    const isNPC = Boolean(opts.isNPC);
    const isTank = Boolean(ent.inTank || ent.isEnemyTank || ent.style === "tank");
    const isJet = Boolean(ent.inFighterJet || ent.isFighterJet || ent.style === "jet" || ent.beastKind === "enemy_jet");
    const isDrone = Boolean(ent.beastKind === "enemy_drone" || ent.style === "enemy_drone" || ent.beastKind === "sky_gunship" || ent.style === "sky_gunship");
    const isMech = Boolean(ent.inRobot || ent.style === "robot");
    const isBeast = Boolean(!isDrone && !isJet && !isTank && (ent.isBeast || opts.isBeast));

    u.humanGrp.visible = !isTank && !isJet && !isMech && !isBeast && !isDrone;
    if (u.glbSoldierHost) u.glbSoldierHost.visible = false;
    u.beastGrp.visible = isBeast;
    u.mechGrp.visible = isMech;
    u.tankGrp.visible = isTank;
    u.jetGrp.visible = isJet;
    if (u.droneGrp) u.droneGrp.visible = isDrone;

    const wx = ent.x || 0;
    const wz = ent.z || 0;
    const wy = (ent.roadWy || 0) + Math.max(0, ent.y || 0);
    rig.position.set(wx, wy, wz);

    // Smooth 360° 3D facing direction from velocity, CS aiming yaw, or explicit facing!
    const vx = ent.vx || 0, vz = ent.vz || 0;
    const spd = Math.hypot(vx, vz);
    let targetYaw = (ent.facing || 1) >= 0 ? 0 : Math.PI;
    if (isPlayer && ent.equippedGunId && typeof ent.aimYaw === "number" && Number.isFinite(ent.aimYaw)) {
      targetYaw = -ent.aimYaw;
    } else if (spd > 0.35 && !ent.state?.includes("punch") && !ent.state?.includes("kick")) {
      targetYaw = -Math.atan2(vz, vx);
    }
    let dYaw = targetYaw - u.smoothYaw;
    while (dYaw > Math.PI) dYaw -= Math.PI * 2;
    while (dYaw < -Math.PI) dYaw += Math.PI * 2;
    u.smoothYaw += dYaw * (isPlayer && ent.equippedGunId ? 0.55 : 0.24);
    rig.rotation.y = u.smoothYaw;

    // Ground Contact Shadow Scaling
    const shSc = isTank ? 56 : isJet ? 44 : isMech ? 40 : isBeast ? 30 : isCiv ? 21 : (ent.isBoss ? 33 : ent.isSceneLeader ? 29 : 23);
    u.shadow.scale.set(shSc, 1, shSc * 0.72);
    u.shadow.position.y = Math.max(0.85, -wy + 0.85);

    const entSeed = Math.abs(Math.round((ent.id || 0) * 13 + (ent.heroId ? String(ent.heroId).charCodeAt(0) : 7)));
    const t = (timeMs || 0) * 0.008 + ((ent.id || 0) * 1.7);
    const moving = spd > 0.18 || ent.state === "walk" || ent.state === "run";
    const st = ent.state || "idle";

    if (isTank) {
      const col = isPlayer ? "#3f5a36" : "#4b5563";
      u.tHull.material = getMat(col, { rough: 0.62, metal: 0.38 });
      u.tTurret.rotation.y = ent.tankTurretAngle || 0;
      u.badge.position.set(0, 48, 0);
      updateOverheadBadge(u.badge, ent, opts.playerLevel);
      return;
    }
    if (isJet) {
      u.jetGrp.rotation.x = Math.sin(t * 0.4) * 0.12;
      u.jBurner.scale.set(7, 15 + Math.sin(t * 6) * 5, 7);
      u.badge.position.set(0, 44, 0);
      updateOverheadBadge(u.badge, ent, opts.playerLevel);
      return;
    }
    if (isDrone && u.droneGrp) {
      u.droneGrp.rotation.x = Math.sin(t * 0.9) * 0.10;
      u.droneGrp.rotation.z = Math.cos(t * 0.8) * 0.08;
      if (u.drRotors) {
        for (let i = 0; i < u.drRotors.length; i++) u.drRotors[i].rotation.y = (timeMs || 0) * 0.04 * (i % 2 === 0 ? 1 : -1);
      }
      u.badge.position.set(0, 34, 0);
      updateOverheadBadge(u.badge, ent, opts.playerLevel);
      return;
    }
    if (isMech) {
      const stride = moving ? Math.sin(t * 1.1) * 0.45 : 0;
      u.mLegL.rotation.z = stride; u.mLegR.rotation.z = -stride;
      u.mArmL.rotation.z = -stride * 0.5 + (st === "punch" ? 0.6 : 0);
      u.mArmR.rotation.z = stride * 0.5 + (st === "punch" || st === "special" ? 0.8 : 0);
      u.badge.position.set(0, 68, 0);
      updateOverheadBadge(u.badge, ent, opts.playerLevel);
      return;
    }
    if (isBeast) {
      const bk = ent.beastKind || "wolf";
      const bCol = bk === "bear" ? "#5c3416" : bk === "wolf" ? "#64748b" : bk === "boar" ? "#452719" : bk === "swan" ? "#f8fafc" : "#8c5628";
      const bSc = bk === "bear" ? 1.35 : bk === "dog" ? 0.72 : 1.0;
      u.beastGrp.scale.setScalar(bSc);
      u.bBody.material = getMat(bCol, { rough: 0.85 });
      u.bHead.material = getMat(bCol, { rough: 0.85 });
      const stride = moving ? Math.sin(t * 1.8) * 0.55 : 0;
      for (let i = 0; i < 4; i++) u.bLegs[i].rotation.z = (i % 2 === 0 ? stride : -stride);
      u.bTail.rotation.x = Math.sin(t * 2.5) * 0.35;
      u.badge.position.set(0, 34 * bSc, 0);
      updateOverheadBadge(u.badge, ent, opts.playerLevel);
      return;
    }

    // === HUMAN SKELETAL PALETTE, FACE, TAILORED CLOTHING & HAIR SYNC (Zero Per-Frame Allocations!) ===
    const isZombie = Boolean(ent.isZombie || ent.style === "zombie");
    const isBoxer = Boolean(ent.isBoxer || ent.style === "boxer");
    const isMatrix = Boolean(ent.isMatrixAgent || ent.isCyberEnforcer || ent.style === "matrix" || ent.style === "agent");
    const isKnight = Boolean(ent.isKnight || ent.style === "knight");
    const isSamurai = Boolean(ent.isSamurai || ent.style === "samurai" || ent.style === "samurai_ronin");
    const isNinja = Boolean(ent.isNinja || ent.style === "street_ninja");
    const isViking = Boolean(ent.isViking || ent.style === "viking");
    const isSoldier = Boolean(ent.isSoldier || ent.style === "soldier" || ent.style === "swat" || ent.style === "biker" || ent.style === "cyber");
    const isAxe = Boolean(ent.isAxeGang || ent.style === "axe");
    const isKarate = Boolean(!isPlayer && !isCiv && !isNPC && !isZombie && !isBoxer && !isMatrix && !isKnight && !isSamurai && !isSoldier && !isAxe && (ent.isKarate || !ent.style || ent.style === "karate" || ent.style === "dojo"));
    const outfitSpec = (isPlayer && ent.outfitId && window.ZCR && window.ZCR.OUTFIT_CATALOG) ? window.ZCR.OUTFIT_CATALOG[ent.outfitId] : null;
    const shirtCol = outfitSpec ? outfitSpec.shirt : (isZombie ? "#4d5e48" : (ent.shirt || (isPlayer ? "#1d4ed8" : isMatrix ? "#0f172a" : isKarate ? "#f1f5f9" : isNinja ? "#1e1b4b" : "#334155")));
    const pantsCol = outfitSpec ? outfitSpec.pants : (ent.pants || (isKarate ? "#f8fafc" : isMatrix ? "#0f172a" : "#1e293b"));
    const skinCol  = isZombie ? "#84a973" : (ent.skin || "#f3c7a6");
    const hairCol  = ent.hair || (isNPC ? "#cbd5e1" : "#271b12");
    const accCol   = outfitSpec ? outfitSpec.accent : (ent.accent || (isPlayer ? "#facc15" : ent.isSceneLeader ? "#dc2626" : isKarate ? "#111827" : "#64748b"));
    const bootCol  = outfitSpec && outfitSpec.boots ? outfitSpec.boots : (isMatrix || isNPC ? "#111827" : "#1f2937");
    const isLead   = Boolean(ent.isSceneLeader || ent.isBoss);
    const isModernHuman = Boolean(isPlayer && !ent.isMedieval);
    const hasHelmet = Boolean(isSoldier || isKnight || isViking);
    const hasWeapon = Boolean((isPlayer && ent.weapon) || isLead || isAxe || isKnight || isSamurai || isViking);
    const hasCape = Boolean((!isModernHuman && isPlayer && !outfitSpec) || ent.isBoss || isKnight || isViking);
    const isLongSleeve = Boolean(!isBoxer && (isMatrix || isSoldier || isNinja || isNPC || (outfitSpec && (outfitSpec.coat || outfitSpec.puffer)) || (!isKarate && (entSeed % 3 !== 0))));
    const hairVariant = entSeed % 4; // 0: swept modern, 1: textured quiff, 2: long layered, 3: sleek ponytail
    const mood = isZombie ? "zombie" : ent.isBoss ? "boss" : (isCiv ? "civ" : isNPC ? "npc" : "fighter");
    const torsoStyle = isKarate ? "karate" : isBoxer ? "boxer" : isMatrix ? "suit" : (outfitSpec && outfitSpec.puffer) ? "puffer" : (outfitSpec && outfitSpec.coat) ? "luxury" : "street";

    const stKey = `v2_e${fabricEpoch}_${outfitSpec ? outfitSpec.id : ""}_${shirtCol}_${pantsCol}_${bootCol}_${skinCol}_${hairCol}_${accCol}_${torsoStyle}_${mood}_${hairVariant}_${isLongSleeve ? 1 : 0}_${isPlayer ? 1 : 0}_${isModernHuman ? 1 : 0}_${isLead ? 1 : 0}_${isBoxer ? 1 : 0}_${isMatrix ? 1 : 0}_${hasHelmet ? 1 : 0}_${hasWeapon ? 1 : 0}_${hasCape ? 1 : 0}_${isCiv ? (ent.kind || "c") : ""}`;
    if (u.lastStyleKey !== stKey) {
      const sM = getMat(shirtCol, { fabric: (isMatrix || isSoldier || (outfitSpec && outfitSpec.puffer)) ? "leather" : "cotton" });
      const tM = getTorsoClothingMaterial(shirtCol, accCol, torsoStyle, skinCol);
      const pM = getMat(pantsCol, { fabric: isKarate ? "cotton" : "denim" });
      const skM = getMat(skinCol, { fabric: "skin" });
      const faceM = getFaceMaterial(skinCol, hairCol, mood, entSeed % 5);
      const hM = getMat(hairCol, { fabric: "hair" });
      const aM = getMat(accCol, { rough: 0.42, metal: 0.34 });
      const bootLeather = getMat(bootCol, { fabric: "leather" });
      const gloveM = isBoxer ? getMat("#dc2626", { fabric: "leather" }) : skM;

      u.chest.material = tM;
      u.collar.material = sM;
      u.collar.visible = !isBoxer;
      const puffW = outfitSpec && outfitSpec.puffer ? 1.15 : 1.0;
      u.chest.scale.set(puffW, 1.0, puffW);

      u.pelvisMesh.material = pM;
      u.hipCapL.material = pM; u.hipCapR.material = pM;
      u.thighL.material = pM; u.thighR.material = pM;
      u.kneeCapL.material = pM; u.kneeCapR.material = pM;
      u.shinL.material = pM; u.shinR.material = pM;
      u.bootL.material = bootLeather; u.bootR.material = bootLeather;
      u.soleL.visible = Boolean(!isMatrix && !isKnight);
      u.soleR.visible = Boolean(!isMatrix && !isKnight);

      u.deltL.material = isBoxer ? skM : sM;
      u.deltR.material = isBoxer ? skM : sM;
      u.uArmL.material = isBoxer ? skM : sM;
      u.uArmR.material = isBoxer ? skM : sM;
      u.elbCapL.material = isLongSleeve ? sM : skM;
      u.elbCapR.material = isLongSleeve ? sM : skM;
      u.fArmL.material = isLongSleeve ? sM : skM;
      u.fArmR.material = isLongSleeve ? sM : skM;
      u.cuffL.visible = isLongSleeve;
      u.cuffR.visible = isLongSleeve;
      u.cuffL.material = sM;
      u.cuffR.material = sM;

      u.neck.material = skM;
      u.head.material = faceM;
      u.nose.material = skM;
      u.earL.material = skM;
      u.earR.material = skM;

      u.handL.material = gloveM; u.handR.material = gloveM;
      const hSc = isBoxer ? 1.55 : 1.0;
      u.handL.scale.set(hSc, hSc, hSc); u.handR.scale.set(hSc, hSc, hSc);

      u.hairCap.material = hM;
      u.hairBangs.material = hM;
      u.hairBack.material = hM;
      u.hairPonytail.material = hM;
      u.hairGrp.visible = !hasHelmet;
      if (!hasHelmet) {
        u.hairBangs.visible = hairVariant !== 2;
        u.hairBangs.scale.set(hairVariant === 1 ? 2.5 : 2.1, hairVariant === 1 ? 1.5 : 1.15, 4.6);
        u.hairBack.scale.set(2.8, hairVariant === 2 ? 5.2 : 3.6, hairVariant === 2 ? 5.0 : 4.5);
        u.hairBack.position.set(-1.85, hairVariant === 2 ? 2.8 : 3.6, 0);
        u.hairPonytail.visible = hairVariant === 3 && (isCiv || isNPC || isPlayer);
      }

      u.belt.material = isKarate ? getMat("#111827", { fabric: "cotton" }) : outfitSpec ? aM : isModernHuman ? getMat("#1e293b", { fabric: "leather" }) : aM;
      u.belt.visible = Boolean(!isCiv || entSeed % 2 === 0);
      u.beltBuckle.visible = Boolean(u.belt.visible && !isKarate);
      u.crest.material = aM;
      u.crest.visible = Boolean((!isModernHuman && isPlayer) || isKnight);
      u.shL.material = aM; u.shR.material = aM;
      u.cape.material = getMat(isPlayer ? accCol : isKnight ? "#b91c1c" : accCol, { fabric: "cotton" });
      u.cape.visible = Boolean(hasCape);
      u.shL.visible = Boolean((!isModernHuman && isPlayer && !outfitSpec) || hasHelmet || isSamurai);
      u.shR.visible = Boolean((!isModernHuman && isPlayer && !outfitSpec) || hasHelmet || isSamurai);
      u.headband.visible = Boolean(isKarate || isNinja);
      u.bandTail.visible = Boolean(isKarate || isNinja);
      u.crown.visible = Boolean(isLead);
      u.helmet.visible = Boolean(hasHelmet);
      u.visor.visible = Boolean(hasHelmet || isMatrix || (isModernHuman && ent.heroId === "sora" && !outfitSpec));
      if (u.sunglasses) u.sunglasses.visible = Boolean((outfitSpec && outfitSpec.sunglasses) || isMatrix);
      if (u.fashionHat) {
        u.fashionHat.visible = Boolean(outfitSpec && outfitSpec.hat);
        if (outfitSpec && outfitSpec.hat) {
          const hm = getMat(outfitSpec.hat, { rough: 0.55 });
          u.fashionHat.children.forEach((c) => { c.material = hm; });
        }
      }
      if (u.luxuryScarf) {
        u.luxuryScarf.visible = Boolean(outfitSpec && outfitSpec.scarf);
        if (outfitSpec && outfitSpec.scarf) u.luxuryScarf.material = getMat(outfitSpec.scarf, { fabric: "cotton" });
      }
      if (u.coatSkirt) {
        u.coatSkirt.visible = Boolean(outfitSpec && outfitSpec.coat);
        if (outfitSpec && outfitSpec.coat) u.coatSkirt.material = sM;
      }
      u.weaponBlade.visible = Boolean(hasWeapon);
      u.staffOrb.visible = false;
      u.shieldL.visible = Boolean((!isModernHuman && isPlayer) || isKnight);
      u.shieldL.material = aM;
      u.propBag.visible = Boolean(isCiv && (ent.kind === "commuter" || ent.kind === "shopper"));
      if (isCiv && ent.kind === "shopper") u.propBag.material = getMat(accCol, { fabric: "leather" });
      u.lastStyleKey = stKey;
    }

    // Use real rigged Mixamo .GLB Armored Soldier for SWAT / Military / Cyber enemies when loaded!
    const useGlbSoldier = Boolean(!isPlayer && !isCiv && !isNPC && isSoldier && st !== "knockdown" && st !== "dead" && ensureGlbSoldierAttached(u));
    if (u.glbSoldierHost) {
      u.glbSoldierHost.visible = useGlbSoldier;
      if (useGlbSoldier) {
        u.humanGrp.visible = false;
        const sBase = ent.isBoss ? 1.32 : ent.isSceneLeader ? 1.18 : 1.04;
        u.glbSoldierHost.scale.setScalar(sBase);
        const dtS = u.lastTimeMs > 0 ? Math.max(0.001, Math.min(0.05, (timeMs - u.lastTimeMs) * 0.001)) : 0.016;
        const targetClip = spd > 2.2 ? "run" : moving ? "walk" : "idle";
        if (u.glbSoldierActions && u.glbActiveClip !== targetClip && u.glbSoldierActions[targetClip]) {
          const prev = u.glbSoldierActions[u.glbActiveClip];
          const next = u.glbSoldierActions[targetClip];
          if (prev) prev.fadeOut(0.15);
          next.reset().fadeIn(0.15).play();
          u.glbActiveClip = targetClip;
        }
        if (u.glbSoldierMixer) u.glbSoldierMixer.update(dtS);
        u.lastTimeMs = timeMs || 0;
        u.badge.position.set(0, 46 * sBase, 0);
        updateOverheadBadge(u.badge, ent, opts.playerLevel);
        return;
      }
    }
    u.lastTimeMs = timeMs || 0;

    // Realistic Calibrated City Proportions (Civilian ~37u, Hero ~42u, Regular Foe ~42u, Scene Leader ~49u, Boss ~56u!)
    const baseScale =
      isCiv ? 0.91
      : isNPC ? 0.98
      : isPlayer ? (ent.ultTimer > 0 ? 1.24 : 1.03)
      : ent.isBoss ? 1.36
      : ent.isSceneLeader ? 1.18
      : 1.03;
    u.humanGrp.scale.setScalar(baseScale);

    // Optional Skis / Paraglider / Hydro-Flyboard / PubliBike / E-Scooter / River Raft / Scuba Gear attachments
    const onBike = ent.microRide === "publibike";
    const onScooter = ent.microRide === "escooter";
    const onRaft = Boolean(ent.riverCraft);
    const isScuba = Boolean(ent.isScubaDiving);
    const onHydro = Boolean(ent.isHydroflying && wy > 3);
    u.skisGrp.visible = Boolean(ent.onSkis && !onRaft && !isScuba);
    u.wingGrp.visible = Boolean(ent.isParagliding);
    if (ent.isParagliding && u.wingGrp) {
      const pitchGoal = (ent.paraPitch || 0) * 0.24;
      const rollGoal = Math.max(-0.22, Math.min(0.22, -(ent.vz || 0) * 0.025));
      u.wingGrp.rotation.z += (pitchGoal - u.wingGrp.rotation.z) * 0.18;
      u.wingGrp.rotation.x += (rollGoal - u.wingGrp.rotation.x) * 0.18;
    }
    u.bikeGrp.visible = onBike;
    if (u.scooterGrp) u.scooterGrp.visible = onScooter;
    if (u.raftGrp) {
      u.raftGrp.visible = onRaft;
      if (onRaft) {
        const bob = Math.sin(t * 2.2) * 0.9;
        u.raftGrp.position.y = bob;
        if (u.paddleR) u.paddleR.rotation.z = Math.sin(t * (moving ? 4.2 : 1.1)) * 0.55;
        if (u.raftWake) {
          u.raftWake.visible = moving;
          if (moving) {
            const wPulse = 0.92 + Math.sin(t * 5.2) * 0.12;
            u.raftWake.scale.set(wPulse, 1, 0.95 + Math.cos(t * 4.6) * 0.10);
          }
        }
      }
    }
    if (u.scubaTank) u.scubaTank.visible = isScuba;
    if (u.scubaMask) u.scubaMask.visible = isScuba;
    if (u.hydroGrp) {
      u.hydroGrp.visible = onHydro;
      if (onHydro) {
        const jetLen = Math.max(6, wy / Math.max(0.5, baseScale));
        const pulse = 1.0 + Math.sin(t * 7.0) * 0.14;
        u.hJetL.scale.set(2.8 * pulse, jetLen, 2.8 * pulse);
        u.hJetL.position.y = -2.2 - jetLen * 0.5;
        u.hJetR.scale.set(2.8 * pulse, jetLen, 2.8 * pulse);
        u.hJetR.position.y = -2.2 - jetLen * 0.5;
        u.hSpray.position.y = -jetLen + 0.8;
        u.hSpray.scale.set(17 * pulse, 1.4, 17 * pulse);
      }
    }
    const rideLift = onBike ? 11 : onScooter ? 5.5 : 0;
    if (onBike && moving) { u.bw1.rotation.z -= 0.28; u.bw2.rotation.z -= 0.28; }
    if (onScooter && moving && u.sw1 && u.sw2) { u.sw1.rotation.z -= 0.42; u.sw2.rotation.z -= 0.42; }

    // === FLUID 2-BONE ANATOMICAL HUMAN KINEMATICS (Real Knee/Elbow/Ankle Flex + Head Stabilization!) ===
    u.pelvis.rotation.set(0, 0, 0);
    u.torsoGrp.rotation.set(0, 0, 0);
    u.headGrp.rotation.set(0, 0, 0);
    u.armL.rotation.set(0, 0, 0); u.elbowL.rotation.set(0, 0, 0);
    u.armR.rotation.set(0, 0, 0); u.elbowR.rotation.set(0, 0, 0);
    u.legL.rotation.set(0, 0, 0); u.kneeL.rotation.set(0, 0, 0); u.ankleL.rotation.set(0, 0, 0);
    u.legR.rotation.set(0, 0, 0); u.kneeR.rotation.set(0, 0, 0); u.ankleR.rotation.set(0, 0, 0);

    if (st === "knockdown" || st === "dead" || (ent.hp !== undefined && ent.hp <= 0 && !isCiv && !isNPC)) {
      // Natural Supine Knockdown Pose (relaxed bent knee & elbows — zero stiff puppet log!)
      u.pelvis.position.set(0, 4.2, 0);
      u.pelvis.rotation.z = Math.PI * 0.48;
      u.torsoGrp.rotation.z = -0.06;
      u.headGrp.rotation.y = 0.22;
      u.armL.rotation.set(0.32, 0, 0.35); u.elbowL.rotation.z = 0.65;
      u.armR.rotation.set(-0.28, 0, -0.25); u.elbowR.rotation.z = 0.48;
      u.legL.rotation.z = 0.28; u.kneeL.rotation.z = -0.52;
      u.legR.rotation.z = -0.08; u.kneeR.rotation.z = -0.18;
    } else if (st === "punch" || st === "uppercut") {
      // Kinetic Straight Punch / Weapon Strike (Hip-Shoulder Whip + Straight Extension + Guard Hand!)
      const pPhase = Math.sin(t * 3.6);
      u.pelvis.position.set(2.4, 18.0 + rideLift, 0);
      u.torsoGrp.rotation.y = 0.60;
      u.torsoGrp.rotation.z = -0.18;
      u.headGrp.rotation.y = -0.52;
      u.headGrp.rotation.z = 0.14;
      u.armR.rotation.set(0.08, 0, 1.48 + pPhase * 0.14);
      u.elbowR.rotation.z = 0.08;
      u.armL.rotation.set(-0.24, 0, 0.16);
      u.elbowL.rotation.z = 1.62;
      u.legL.rotation.z = 0.48; u.kneeL.rotation.z = -0.44; u.ankleL.rotation.z = -0.04;
      u.legR.rotation.z = -0.44; u.kneeR.rotation.z = -0.16; u.ankleR.rotation.z = 0.35;
    } else if (st === "kick") {
      // High Athletic Martial-Arts Roundhouse Kick (Chambered Plant Knee + Tight Bent Guard Arms!)
      u.pelvis.position.set(1.4, 18.8 + rideLift, 0);
      u.torsoGrp.rotation.z = 0.24;
      u.torsoGrp.rotation.y = -0.46;
      u.headGrp.rotation.y = 0.38;
      u.headGrp.rotation.z = -0.18;
      u.legR.rotation.z = 1.44; u.kneeR.rotation.z = -0.14; u.ankleR.rotation.z = -0.25;
      u.legL.rotation.z = -0.12; u.kneeL.rotation.z = -0.16; u.ankleL.rotation.z = 0.24;
      u.armL.rotation.set(-0.18, 0, 0.48); u.elbowL.rotation.z = 1.38;
      u.armR.rotation.set(0.18, 0, -0.24); u.elbowR.rotation.z = 1.22;
    } else if (st === "special" || st === "air_slam") {
      // Hero Skill Cast / Dynamic Martial Flourish!
      u.pelvis.position.set(0, 19.6 + rideLift, 0);
      u.torsoGrp.rotation.y = Math.sin(t * 4.2) * 0.78;
      u.torsoGrp.rotation.z = -0.10;
      u.armR.rotation.set(-0.22, 0, 1.85); u.elbowR.rotation.z = 0.42;
      u.armL.rotation.set(0.22, 0, 1.48); u.elbowL.rotation.z = 0.55;
      u.legL.rotation.z = 0.28; u.kneeL.rotation.z = -0.36;
      u.legR.rotation.z = -0.26; u.kneeR.rotation.z = -0.24;
      u.cape.rotation.z = -0.58;
    } else if (st === "hurt") {
      u.pelvis.position.set(-2.2, 18.2 + rideLift, 0);
      u.torsoGrp.rotation.z = 0.30;
      u.headGrp.rotation.z = 0.16;
      u.armL.rotation.set(0.22, 0, 0.26); u.elbowL.rotation.z = 0.92;
      u.armR.rotation.set(-0.22, 0, 0.26); u.elbowR.rotation.z = 0.92;
      u.legL.rotation.z = 0.16; u.kneeL.rotation.z = -0.32;
      u.legR.rotation.z = -0.14; u.kneeR.rotation.z = -0.26;
    } else if (onRaft) {
      // Seated Limmatböötle / River Rafting Posture with Bent Knees & Rhythmic Paddling Elbows!
      const stroke = Math.sin(t * (moving ? 4.2 : 1.1));
      u.pelvis.position.set(0, 13.0 + Math.sin(t * 2.2) * 0.9, 0);
      u.torsoGrp.rotation.z = -0.14 + stroke * 0.08;
      u.torsoGrp.rotation.y = stroke * 0.22;
      u.headGrp.rotation.y = -stroke * 0.16;
      u.armR.rotation.set(0.10, 0, 0.78 + stroke * 0.36); u.elbowR.rotation.z = 0.58;
      u.armL.rotation.set(-0.10, 0, 0.64 - stroke * 0.28); u.elbowL.rotation.z = 0.66;
      u.legL.rotation.z = 1.24; u.kneeL.rotation.z = -1.12;
      u.legR.rotation.z = 1.24; u.kneeR.rotation.z = -1.12;
    } else if (ent.onSkis && !onBike && !onScooter) {
      // Authentic Downhill Alpine Ski Crouch (Bent Knees + Edge-Carve Lean + Forward Poles!)
      const lean = Math.max(-0.42, Math.min(0.42, ent.skiLean || 0));
      u.pelvis.position.set(0, 16.4 + rideLift, 0);
      u.pelvis.rotation.x = lean;
      u.torsoGrp.rotation.z = -0.36;
      u.headGrp.rotation.z = 0.28;
      u.armL.rotation.set(0.18, 0, 0.52); u.elbowL.rotation.z = 0.88;
      u.armR.rotation.set(-0.18, 0, 0.52); u.elbowR.rotation.z = 0.88;
      u.legL.rotation.z = 0.50; u.kneeL.rotation.z = -0.82; u.ankleL.rotation.z = 0.32;
      u.legR.rotation.z = 0.50; u.kneeR.rotation.z = -0.82; u.ankleR.rotation.z = 0.32;
    } else if (onBike) {
      // Authentic Seated Cycling Posture: Bent Elbows Gripping Handlebars + Bent Knees Pedaling!
      const pedPhase = moving ? t * 1.9 : 0;
      const roadBob = moving ? Math.sin(pedPhase * 2) * 0.22 : Math.sin(t * 0.45) * 0.14;
      const steerMicro = moving ? Math.sin(pedPhase) * 0.025 : 0;
      u.pelvis.position.set(-2.6, 19.6 + roadBob, 0);
      u.torsoGrp.rotation.z = -0.28;
      u.headGrp.rotation.z = 0.22;
      u.armL.rotation.set(0.08, 0, 0.88 + steerMicro); u.elbowL.rotation.z = 0.32;
      u.armR.rotation.set(-0.08, 0, 0.88 - steerMicro); u.elbowR.rotation.z = 0.32;
      if (moving) {
        const sL = Math.sin(pedPhase), cL = Math.cos(pedPhase);
        u.legL.rotation.z = 0.76 + sL * 0.42; u.kneeL.rotation.z = -0.82 - cL * 0.36; u.ankleL.rotation.z = 0.14;
        u.legR.rotation.z = 0.76 - sL * 0.42; u.kneeR.rotation.z = -0.82 + cL * 0.36; u.ankleR.rotation.z = 0.14;
      } else {
        u.legL.rotation.z = 0.68; u.kneeL.rotation.z = -0.74;
        u.legR.rotation.z = 0.18; u.kneeR.rotation.z = -0.24;
      }
      if (u.cape.visible) u.cape.rotation.z = moving ? -0.45 - Math.abs(Math.sin(pedPhase)) * 0.15 : -0.18;
    } else if (onScooter) {
      // Authentic Upright E-Scooter Stance: Bent Elbows Gripping T-Bar + Flexed Knees on Deck!
      const vibe = moving ? Math.sin(t * 3.2) * 0.20 : Math.sin(t * 0.45) * 0.14;
      u.pelvis.position.set(-1.6, 22.0 + vibe, 0);
      u.torsoGrp.rotation.z = -0.10;
      u.headGrp.rotation.z = 0.08;
      u.armL.rotation.set(0.08, 0, 0.68); u.elbowL.rotation.z = 0.38;
      u.armR.rotation.set(-0.08, 0, 0.68); u.elbowR.rotation.z = 0.38;
      u.legL.rotation.z = 0.26; u.kneeL.rotation.z = -0.24;
      u.legR.rotation.z = -0.12; u.kneeR.rotation.z = -0.14;
      if (u.cape.visible) u.cape.rotation.z = moving ? -0.42 : -0.15;
    } else if (moving) {
      // Natural Biomechanical Human Walk / Athletic Run Stride (Knee Lift, Heel Strike, Bent Elbows, Hip Sway, Head Stabilization!)
      const freq = isCiv ? 0.96 : Math.min(1.52, 0.98 + spd * 0.14);
      const wAmt = isCiv ? 0.62 : Math.max(0.50, Math.min(1.12, spd / 2.7));
      const ph = t * freq;
      const s = Math.sin(ph);
      const c = Math.cos(ph - 0.35);
      const bob = Math.abs(s) * (isCiv ? 0.85 : 1.35) * wAmt;
      u.pelvis.position.set(0, 18.8 + bob + rideLift, 0);
      u.pelvis.rotation.x = s * 0.045 * wAmt;
      u.torsoGrp.rotation.z = -(isCiv ? 0.05 : 0.14 * wAmt);
      u.torsoGrp.rotation.y = s * 0.15 * wAmt;
      u.headGrp.rotation.z = -u.torsoGrp.rotation.z * 0.72;
      u.headGrp.rotation.y = -u.torsoGrp.rotation.y * 0.65;
      // Legs: smooth hip swing + realistic swing-through knee bend + leveling ankle
      u.legL.rotation.z = s * 0.62 * wAmt;
      u.kneeL.rotation.z = -0.10 - Math.max(0, c) * 0.86 * wAmt;
      u.ankleL.rotation.z = -(u.legL.rotation.z + u.kneeL.rotation.z) * 0.42;
      u.legR.rotation.z = -s * 0.62 * wAmt;
      u.kneeR.rotation.z = -0.10 - Math.max(0, -c) * 0.86 * wAmt;
      u.ankleR.rotation.z = -(u.legR.rotation.z + u.kneeR.rotation.z) * 0.42;
      // Arms: opposite natural swing with bent elbows (more bend on forward upswing!)
      u.armL.rotation.set(0.09, 0, -s * 0.52 * wAmt);
      u.elbowL.rotation.z = 0.26 + Math.max(0, -s) * 0.64 * wAmt;
      u.armR.rotation.set(-0.09, 0, s * 0.52 * wAmt);
      u.elbowR.rotation.z = 0.26 + Math.max(0, s) * 0.64 * wAmt;
      if (u.cape.visible) u.cape.rotation.z = -0.22 - Math.abs(s) * 0.32;
    } else {
      // Natural Breathing Idle / Athletic Boxing-MMA Guard Stance (Never Stiff Wooden Doll!)
      const breath = Math.sin(t * 0.42);
      if (!isCiv && !isNPC && !opts.relaxedPose) {
        u.pelvis.position.set(0, 18.2 + breath * 0.38 + rideLift, 0);
        u.torsoGrp.rotation.y = 0.34;
        u.torsoGrp.rotation.z = -0.08;
        u.headGrp.rotation.y = -0.28;
        u.headGrp.rotation.z = 0.06;
        u.legL.rotation.z = 0.26; u.kneeL.rotation.z = -0.28; u.ankleL.rotation.z = 0.02;
        u.legR.rotation.z = -0.24; u.kneeR.rotation.z = -0.18; u.ankleR.rotation.z = 0.34;
        u.armL.rotation.set(-0.18, 0, 0.54 + breath * 0.05); u.elbowL.rotation.z = 1.28;
        u.armR.rotation.set(0.22, 0, 0.36 - breath * 0.05); u.elbowR.rotation.z = 1.48;
      } else {
        // Relaxed contrapposto civilian/shopkeeper stance with gentle breathing & curious head glance!
        u.pelvis.position.set(0, 18.85 + breath * 0.24 + rideLift, 0);
        u.pelvis.rotation.x = 0.024;
        u.torsoGrp.rotation.z = -0.02;
        u.headGrp.rotation.y = Math.sin(t * 0.16) * 0.18;
        u.headGrp.rotation.z = Math.sin(t * 0.22) * 0.03;
        u.legL.rotation.z = 0.06; u.kneeL.rotation.z = -0.12; u.ankleL.rotation.z = 0.06;
        u.legR.rotation.z = -0.05; u.kneeR.rotation.z = -0.06; u.ankleR.rotation.z = 0.10;
        u.armL.rotation.set(0.09, 0, 0.04 + breath * 0.02); u.elbowL.rotation.z = 0.22;
        u.armR.rotation.set(-0.09, 0, -0.03 - breath * 0.02); u.elbowR.rotation.z = 0.24;
      }
      if (u.cape.visible) u.cape.rotation.z = -0.16 + breath * 0.04;
    }

    // Sync 3rd-Person Held Counter-Strike Firearm / Grenade / Medkit / Street Tool!
    const eqGun = isPlayer ? (ent.equippedGunId || "") : "";
    const eqTool = isPlayer ? (ent.equippedToolId || "") : "";
    const hasCsHeld = Boolean(eqGun || eqTool);
    if (u.csGunGrp) {
      u.csGunGrp.visible = Boolean(hasCsHeld && !onBike && !onScooter);
      if (u.csGunGrp.visible) {
        u.weaponBlade.visible = false;
        const gKey = eqGun || eqTool;
        if (u.lastCsGunKey !== gKey) {
          u.lastCsGunKey = gKey;
          const isPistol = gKey === "glock18" || gKey === "deagle";
          const isAwp = gKey === "awp";
          const isAk = gKey === "ak47";
          const isM4 = gKey === "m4a1s";
          const isMp5 = gKey === "mp5";
          const isGren = gKey === "he_grenade";
          const isMed = gKey === "medkit";
          const isKnife = gKey === "knife";
          const isMeleeTool = Boolean(!eqGun && eqTool);
          if (isGren) {
            u.csGunBody.material = getMat("#3f6212", { rough: 0.6 });
            u.csGunBody.scale.set(3.8, 4.4, 3.8); u.csGunBody.position.set(1.5, 0, 0);
            u.csGunBarrel.visible = false; u.csGunStock.visible = false; u.csGunMag.visible = false; u.csGunScope.visible = false;
          } else if (isMed) {
            u.csGunBody.material = getMat("#f8fafc", { rough: 0.4 });
            u.csGunBody.scale.set(5.5, 4.4, 6.2); u.csGunBody.position.set(2.2, 0, 0);
            u.csGunBarrel.visible = false; u.csGunStock.visible = false; u.csGunMag.visible = false;
            u.csGunScope.visible = true; u.csGunScope.material = getMat("#dc2626", { rough: 0.3 });
            u.csGunScope.scale.set(3.2, 0.8, 3.2); u.csGunScope.position.set(2.2, 2.4, 0);
          } else if (isKnife || isMeleeTool) {
            const col = gKey === "baseball_bat" ? "#b45309" : gKey === "crowbar" ? "#dc2626" : gKey === "steel_pipe" ? "#64748b" : gKey === "katana_tool" ? "#e2e8f0" : gKey === "toblerone" ? "#eab308" : "#cbd5e1";
            const len = gKey === "katana_tool" ? 20 : gKey === "baseball_bat" || gKey === "steel_pipe" || gKey === "skipole" ? 16 : isKnife ? 9.5 : 13;
            u.csGunBody.material = getMat(col, { metal: gKey === "baseball_bat" || gKey === "toblerone" ? 0.1 : 0.82, rough: 0.25 });
            u.csGunBody.scale.set(len, 1.8, 1.6); u.csGunBody.position.set(len * 0.45, 0.4, 0);
            u.csGunBarrel.visible = false; u.csGunStock.visible = false; u.csGunMag.visible = false; u.csGunScope.visible = false;
          } else {
            const bodyCol = isAwp ? "#4d6b3b" : gKey === "deagle" ? "#e2e8f0" : "#1f2937";
            const bLen = isAwp ? 16 : isAk || isM4 ? 13 : isMp5 ? 10 : 6.8;
            u.csGunBody.material = getMat(bodyCol, { metal: gKey === "deagle" ? 0.86 : 0.52, rough: gKey === "deagle" ? 0.18 : 0.36 });
            u.csGunBody.scale.set(bLen, isPistol ? 2.4 : 2.9, 1.9);
            u.csGunBody.position.set(isPistol ? 3.2 : 4.6, 0.2, 0);
            u.csGunBarrel.visible = !isPistol;
            u.csGunBarrel.material = getMat("#111827", { metal: 0.82, rough: 0.24 });
            const barLen = isAwp ? 16 : isM4 ? 13.5 : isAk ? 11.5 : 9.0;
            u.csGunBarrel.scale.set(isM4 || isMp5 ? 1.55 : 1.15, barLen, isM4 || isMp5 ? 1.55 : 1.15);
            u.csGunBarrel.position.set(bLen * 0.5 + barLen * 0.45 + 1.5, 0.5, 0);
            u.csGunStock.visible = !isPistol;
            u.csGunStock.material = getMat(isAk ? "#854d0e" : isAwp ? "#4d6b3b" : "#18181b", { rough: isAk ? 0.62 : 0.48 });
            u.csGunStock.scale.set(isMp5 ? 4.8 : 7.5, 2.6, 1.8);
            u.csGunStock.position.set(-4.2, -0.3, 0);
            u.csGunMag.visible = !isPistol;
            u.csGunMag.material = getMat(isAk ? "#713f12" : "#18181b", { metal: 0.45, rough: 0.45 });
            u.csGunMag.scale.set(2.1, isAk ? 6.2 : isAwp ? 3.6 : 5.2, 1.3);
            u.csGunMag.position.set(5.8, -3.1, 0);
            u.csGunScope.visible = isAwp || isM4;
            u.csGunScope.material = getMat("#0f172a", { metal: 0.72, rough: 0.22 });
            u.csGunScope.scale.set(isAwp ? 1.8 : 1.3, isAwp ? 9.2 : 4.2, isAwp ? 1.8 : 1.3);
            u.csGunScope.position.set(5.0, 2.7, 0);
          }
        }
        const flashOn = Boolean(eqGun && (ent.gunMuzzleTimer || 0) > 0);
        u.csGunFlash.visible = flashOn;
        if (flashOn) {
          const isLong = eqGun === "awp" || eqGun === "m4a1s" || eqGun === "ak47";
          u.csGunFlash.position.set(eqGun === "awp" ? 26 : isLong ? 22 : eqGun === "mp5" ? 17 : 8.5, 0.5, 0);
          const fSc = (eqGun === "awp" ? 9.5 : eqGun === "deagle" ? 7.8 : eqGun === "m4a1s" || eqGun === "mp5" ? 3.8 : 6.2) * (0.85 + Math.random() * 0.35);
          u.csGunFlash.scale.set(fSc, fSc, fSc);
        }
      }
    }

    // Tactical Two-Handed Counter-Strike Aiming Stance with Natural Bent Support Elbow!
    if (isPlayer && eqGun && !onBike && !onScooter && st !== "knockdown" && st !== "dead") {
      const kick = Math.min(0.42, (ent.gunRecoilKick || 0) * 0.14);
      const reloadTilt = (ent.gunReloadTimer || 0) > 0 ? -0.58 : 0;
      u.torsoGrp.rotation.y = 0.26;
      u.headGrp.rotation.y = -0.24;
      u.armR.rotation.set(0.14, 0, 1.28 + kick + reloadTilt);
      u.elbowR.rotation.z = 0.28;
      u.armL.rotation.set(-0.34, 0, 0.88 + kick * 0.55 + reloadTilt * 0.4);
      u.elbowL.rotation.z = 0.88;
    }

    if (isZombie && st !== "knockdown" && st !== "dead") {
      // Hunched Shambling Zombie Posture with Crooked Elbows!
      u.torsoGrp.rotation.z = -0.24;
      u.headGrp.rotation.z = 0.14;
      u.armL.rotation.set(0.10, 0, 1.18 + Math.sin(t) * 0.12); u.elbowL.rotation.z = 0.32;
      u.armR.rotation.set(-0.10, 0, 1.12 - Math.sin(t) * 0.12); u.elbowR.rotation.z = 0.36;
    }

    u.badge.position.set(0, 45 * baseScale + rideLift, 0);
    updateOverheadBadge(u.badge, ent, opts.playerLevel);
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.WebAAACharacters = {
    createRiggedActor3D,
    updateRiggedActor3D
  };
})();
