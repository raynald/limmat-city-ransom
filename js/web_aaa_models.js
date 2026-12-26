// Global City Ransom — Production Web-AAA High-Poly Sculpted 3D Assets:
// • Bevelled Curved Automotive ExtrudeGeometry Vehicles with Clearcoat Paint & Multi-Spoke Wheels
// • Botanical Branching 3D Trees with Alpha-Cutout Leaf Cards & Dappled Shadows (Zero Spheres!)
// • 3D Projecting Parisian/Barcelona/Swiss Balconies, Cornices & Structural Facade Relief
// • Ornate Volumetric-Halo Streetlamps, Sidewalk Bistro Cafés, Tokyo Vending Machines & NYC Hydrants
(function () {
  "use strict";

  const geoCache = {};
  const matCache = new Map();
  const depthMatCache = new Map();
  let glowHaloTex = null;
  let softShadowTex = null;
  let sharedCarGlassMat = null;

  function getCarGlassMat() {
    const T = window.THREE;
    if (sharedCarGlassMat) return sharedCarGlassMat;
    sharedCarGlassMat = T.MeshPhysicalMaterial
      ? new T.MeshPhysicalMaterial({ color: new T.Color("#0e1c2f"), roughness: 0.06, metalness: 0.85, clearcoat: 1.0, clearcoatRoughness: 0.04, envMapIntensity: 1.6 })
      : getMat("#0e1c2f", { rough: 0.08, metal: 0.88 });
    return sharedCarGlassMat;
  }

  function getMat(color, opts = {}) {
    const T = window.THREE;
    const key = `m_${color}_${opts.rough ?? 0.72}_${opts.metal ?? 0.08}_${opts.emissive || ""}_${opts.ei || 0}_${opts.op ?? 1}_${opts.ds ? 1 : 0}_${opts.add ? 1 : 0}`;
    if (matCache.has(key)) return matCache.get(key);
    const params = {
      color: new T.Color(color || "#94a3b8"),
      roughness: typeof opts.rough === "number" ? opts.rough : 0.72,
      metalness: typeof opts.metal === "number" ? opts.metal : 0.08
    };
    if (opts.emissive) {
      params.emissive = new T.Color(opts.emissive);
      params.emissiveIntensity = typeof opts.ei === "number" ? opts.ei : 0.8;
    }
    if (typeof opts.op === "number" && opts.op < 1) {
      params.transparent = true;
      params.opacity = opts.op;
    }
    if (opts.ds) params.side = T.DoubleSide;
    if (opts.add) {
      params.transparent = true;
      params.blending = T.AdditiveBlending;
      params.depthWrite = false;
    }
    const m = new T.MeshStandardMaterial(params);
    matCache.set(key, m);
    return m;
  }

  function getGlowHaloMaterial(hexColor, opacity = 0.55) {
    const T = window.THREE;
    const key = `halo_${hexColor}_${opacity}`;
    if (matCache.has(key)) return matCache.get(key);
    if (!glowHaloTex) {
      const c = document.createElement("canvas");
      c.width = 128; c.height = 128;
      const g = c.getContext("2d");
      const grad = g.createRadialGradient(64, 64, 4, 64, 64, 62);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.28, "rgba(255,244,200,0.65)");
      grad.addColorStop(0.65, "rgba(255,220,140,0.18)");
      grad.addColorStop(1, "rgba(255,200,100,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 128, 128);
      glowHaloTex = new T.CanvasTexture(c);
      glowHaloTex.colorSpace = T.SRGBColorSpace;
    }
    const mat = new T.MeshBasicMaterial({
      map: glowHaloTex,
      color: new T.Color(hexColor || "#fde68a"),
      transparent: true,
      opacity,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide
    });
    matCache.set(key, mat);
    return mat;
  }

  function getSoftShadowMaterial() {
    const T = window.THREE;
    if (matCache.has("soft_shadow_disc")) return matCache.get("soft_shadow_disc");
    if (!softShadowTex) {
      const c = document.createElement("canvas");
      c.width = 128; c.height = 128;
      const g = c.getContext("2d");
      const grad = g.createRadialGradient(64, 64, 10, 64, 64, 60);
      grad.addColorStop(0, "rgba(6, 10, 20, 0.52)");
      grad.addColorStop(0.58, "rgba(6, 10, 20, 0.28)");
      grad.addColorStop(1, "rgba(6, 10, 20, 0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 128, 128);
      softShadowTex = new T.CanvasTexture(c);
    }
    const mat = new T.MeshBasicMaterial({
      map: softShadowTex,
      transparent: true,
      depthWrite: false
    });
    matCache.set("soft_shadow_disc", mat);
    return mat;
  }

  function getVendingMachineMat(isNight) {
    const T = window.THREE;
    const key = `vend_${isNight ? "N" : "D"}`;
    if (matCache.has(key)) return matCache.get(key);
    const c = document.createElement("canvas");
    c.width = 128; c.height = 192;
    const g = c.getContext("2d");
    g.fillStyle = "#e2e8f0";
    g.fillRect(0, 0, 128, 192);
    g.fillStyle = "#dc2626";
    g.fillRect(0, 0, 128, 26);
    g.fillStyle = "#ffffff";
    g.font = "900 14px system-ui, sans-serif";
    g.textAlign = "center";
    g.fillText("COLD • HOT", 64, 18);
    // Illuminated drink rows
    g.fillStyle = "#fef9c3";
    g.fillRect(10, 32, 108, 86);
    const cols = ["#dc2626", "#16a34a", "#0284c7", "#f59e0b", "#7c3aed", "#ec4899"];
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 6; i++) {
        g.fillStyle = cols[(i + r * 2) % cols.length];
        g.fillRect(16 + i * 16, 40 + r * 26, 10, 18);
      }
      g.fillStyle = "#334155";
      g.fillRect(12, 60 + r * 26, 104, 3);
    }
    // Dispenser chute & coin slot
    g.fillStyle = "#1e293b";
    g.fillRect(16, 136, 76, 36);
    g.fillStyle = "#0284c7";
    g.fillRect(98, 130, 18, 28);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({
      map: tex,
      emissive: new T.Color("#ffffff"),
      emissiveMap: tex,
      emissiveIntensity: isNight ? 1.15 : 0.25,
      roughness: 0.28,
      metalness: 0.35
    });
    matCache.set(key, mat);
    return mat;
  }

  function ensureSharedModels() {
    const T = window.THREE;
    if (geoCache.ready || !T) return;
    geoCache.ready = true;
    geoCache.box = new T.BoxGeometry(1, 1, 1);
    geoCache.cyl8 = new T.CylinderGeometry(0.5, 0.5, 1, 8);
    geoCache.cyl12 = new T.CylinderGeometry(0.5, 0.5, 1, 12);
    geoCache.cyl16 = new T.CylinderGeometry(0.5, 0.5, 1, 16);
    geoCache.cone = new T.ConeGeometry(0.5, 1, 8);
    geoCache.sphere = new T.SphereGeometry(0.5, 10, 8);
    geoCache.leafCard = new T.PlaneGeometry(1, 1);
    geoCache.wheel = new T.CylinderGeometry(0.5, 0.5, 1, 16);
    geoCache.wheel.rotateX(Math.PI * 0.5);
    geoCache.slashArc = new T.TorusGeometry(1.0, 0.14, 6, 20, Math.PI * 0.82);

    // Helper: Build centered bevelled ExtrudeGeometry from normalized 2D side silhouette (facing +X, Y up, Z width)
    const makeProfile = (pts, depth, bevel = 1.4) => {
      const sh = new T.Shape();
      sh.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]);
      sh.closePath();
      const geo = new T.ExtrudeGeometry(sh, {
        depth,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel * 0.88,
        bevelSegments: 4,
        curveSegments: 8
      });
      geo.translate(0, 0, -depth * 0.5);
      geo.computeVertexNormals();
      return geo;
    };

    // 1. High-Poly Sculpted Wide-Stance Aerodynamic Sports Sedan / EV Body (L=94, W=36.2, low grounded stance Y=5.4..22.8, sleek W:H=1.12!)
    geoCache.sedanBody = makeProfile([
      [-45.8, 5.4], [-47.2, 11.2], [-46.4, 18.8], [-43.4, 22.4], [-31, 23.0], [19, 23.2], [38.5, 20.8], [45.2, 16.8], [46.8, 10.8], [45.2, 5.4],
      [36.5, 5.4], [34.5, 13.4], [24.5, 13.4], [22.5, 5.4], [-22.5, 5.4], [-24.5, 13.4], [-34.5, 13.4], [-36.5, 5.4]
    ], 32.4, 1.85);

    // 1b. High-Poly Sculpted Sleek Fastback Glass Greenhouse (athletic tapered cabin width 27.3 showing muscular rear haunches!)
    geoCache.sedanCabin = makeProfile([
      [-31.5, 21.8], [-17.8, 32.2], [9.5, 32.2], [23.8, 21.8]
    ], 24.4, 1.45);

    // 2. High-Poly Sculpted Wide-Stance Modern SUV / Crossover Body (L=95, W=36.9, muscular grounded stance & crisp rear fascia!)
    geoCache.suvBody = makeProfile([
      [-46.2, 5.8], [-47.5, 13.0], [-46.8, 22.0], [-44.2, 25.2], [-34, 25.8], [21, 25.8], [41.5, 23.2], [46.5, 17.8], [47.4, 10.8], [45.4, 5.8],
      [36.5, 5.8], [34.5, 14.0], [24.5, 14.0], [22.5, 5.8], [-22.5, 5.8], [-24.5, 14.0], [-34.5, 14.0], [-36.5, 5.8]
    ], 33.2, 1.85);

    // 2b. Sculpted SUV Curved Glass Greenhouse
    geoCache.suvCabin = makeProfile([
      [-40, 24.0], [-34, 38.0], [14, 38.0], [25, 24.0]
    ], 25.4, 1.3);

    // 3. Sculpted European Delivery Sprinter Van Body (L=104, W=31, aerodynamic short nose!)
    geoCache.vanCabNose = makeProfile([
      [28, 8], [28, 49], [36, 48], [46, 30], [51, 22], [52, 11], [49, 8]
    ], 27.6, 1.4);

    // 3b. Sculpted Van Cargo Rear Shell (bevelled aerodynamic edges)
    geoCache.vanCargo = makeProfile([
      [-51, 9], [-51, 49], [31, 49], [31, 9]
    ], 28.4, 1.3);

    // 4. Tesla Cybertruck Sharp Angular Brushed-Stainless Wedge Silhouette!
    geoCache.cyberBody = makeProfile([
      [-48, 9], [-49, 24], [-46, 26], [30, 26], [49, 20.5], [50, 12], [46, 9],
      [36, 9], [34, 15.5], [25, 15.5], [23, 9], [-23, 9], [-25, 15.5], [-34, 15.5], [-36, 9]
    ], 27.6, 0.75);
    geoCache.cyberCabin = makeProfile([
      [-45, 25.5], [5, 44.5], [38, 25.5]
    ], 24.4, 0.65);

    // 5. Iconic Tall London Black Cab Hackney Silhouette!
    geoCache.londonCabCabin = makeProfile([
      [-36, 25.5], [-32, 46.5], [14, 46.5], [22, 25.5]
    ], 23.2, 1.35);
  }

  // =========================================================================
  // 1. HIGH-POLY SCULPTED CLEARCOAT 3D VEHICLES (SEDAN, SUV, SPRINTER VAN!)
  // =========================================================================
  function createSculptedCarMesh3D() {
    const T = window.THREE;
    ensureSharedModels();
    const g = new T.Group();

    const clearcoatDefault = (window.ZCR && window.ZCR.WebAAAShaders && window.ZCR.WebAAAShaders.getClearcoatCarMaterial)
      ? window.ZCR.WebAAAShaders.getClearcoatCarMaterial("#dc2626")
      : getMat("#dc2626", { rough: 0.22, metal: 0.58 });

    const glassMat = getCarGlassMat();

    const darkTrim = getMat("#111827", { rough: 0.65, metal: 0.25 });
    const chromeMat = getMat("#e2e8f0", { rough: 0.14, metal: 0.92 });

    const bodyMesh = new T.Mesh(geoCache.sedanBody, clearcoatDefault);
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;

    const cabinMesh = new T.Mesh(geoCache.sedanCabin, glassMat);
    cabinMesh.castShadow = true;

    const roofCap = new T.Mesh(geoCache.box, clearcoatDefault);
    roofCap.castShadow = true;

    // Sprinter Van dedicated cargo livery panel overlay
    const vanPanelL = new T.Mesh(new T.PlaneGeometry(76, 33), getMat("#f8fafc", { rough: 0.35 }));
    const vanPanelR = new T.Mesh(new T.PlaneGeometry(76, 33), getMat("#f8fafc", { rough: 0.35 }));
    vanPanelL.visible = false;
    vanPanelR.visible = false;

    // Underbody shadow skirt + chrome radiator grille + wing mirrors
    const skirt = new T.Mesh(geoCache.box, darkTrim);
    const grille = new T.Mesh(geoCache.box, chromeMat);
    const mirL = new T.Mesh(geoCache.box, darkTrim);
    const mirR = new T.Mesh(geoCache.box, darkTrim);

    // High-HDR Projecting LED Headlights & AAA Recessed Automotive Rear Light Assembly (Smoked Housing + Razor LED Strip + Outer Brake Pods + Reverse Pips + CHMSL + Carbon Diffuser + Twin Exhausts + Trunk Lip Spoiler!)
    const hlMat = getMat("#fffde7", { emissive: "#fef08a", ei: 2.3, rough: 0.1 });
    const hlL = new T.Mesh(geoCache.box, hlMat);
    const hlR = new T.Mesh(geoCache.box, hlMat);
    const smokedGlassMat = getMat("#0b0f18", { rough: 0.12, metal: 0.65 });
    const carbonDiffMat = getMat("#151b26", { rough: 0.48, metal: 0.34 });
    const tlHousing = new T.Mesh(geoCache.box, smokedGlassMat);
    const tlBar = new T.Mesh(geoCache.box, getMat("#dc2626", { emissive: "#dc2626", ei: 1.15, rough: 0.12 }));
    const tlPodL = new T.Mesh(geoCache.box, getMat("#ef4444", { emissive: "#ef4444", ei: 1.45, rough: 0.10 }));
    const tlPodR = new T.Mesh(geoCache.box, getMat("#ef4444", { emissive: "#ef4444", ei: 1.45, rough: 0.10 }));
    const revL = new T.Mesh(geoCache.box, getMat("#cbd5e1", { rough: 0.25 }));
    const revR = new T.Mesh(geoCache.box, getMat("#cbd5e1", { rough: 0.25 }));
    const chmslBar = new T.Mesh(geoCache.box, getMat("#991b1b", { emissive: "#dc2626", ei: 0.7, rough: 0.15 }));
    const rearSpoiler = new T.Mesh(geoCache.box, carbonDiffMat);
    const rearDiffuser = new T.Mesh(geoCache.box, carbonDiffMat);
    const exhaustL = new T.Mesh(geoCache.cyl12, chromeMat);
    exhaustL.rotation.z = Math.PI * 0.5;
    const exhaustR = new T.Mesh(geoCache.cyl12, chromeMat);
    exhaustR.rotation.z = Math.PI * 0.5;

    // Flush 3D Bumper License Plates + Recessed Dark Housing Frames!
    const plateFrameMat = getMat("#090d16", { rough: 0.72, metal: 0.25 });
    const plateFrameF = new T.Mesh(geoCache.box, plateFrameMat);
    const plateFrameR = new T.Mesh(geoCache.box, plateFrameMat);
    const plateF = new T.Mesh(new T.PlaneGeometry(17.4, 5.0), getMat("#ffffff", { rough: 0.28 }));
    plateF.rotation.y = Math.PI * 0.5;
    const plateR = new T.Mesh(new T.PlaneGeometry(17.4, 5.0), getMat("#ffffff", { rough: 0.28 }));
    plateR.rotation.y = -Math.PI * 0.5;

    // Authentic 3D Hood & Rear Trunk Car Brand Emblem Decals (BMW, Mercedes, Audi, Porsche, Tesla, VW, BYD, Xiaomi, NIO, Toyota, Hyundai, Mini!)
    const hoodBadge = new T.Mesh(new T.PlaneGeometry(14.5, 14.5), getMat("#ffffff", { op: 0.01 }));
    hoodBadge.rotation.order = "YXZ";
    hoodBadge.rotation.x = -Math.PI * 0.5;
    hoodBadge.visible = false;
    const rearBadge = new T.Mesh(new T.PlaneGeometry(5.6, 5.6), getMat("#ffffff", { op: 0.01 }));
    rearBadge.rotation.y = -Math.PI * 0.5;
    rearBadge.visible = false;

    // Authentic 3D Side-Door Liveries (Swiss Mobility, Zipcar, Waymo, NYC/Global Taxi Checker!)
    const doorDecalL = new T.Mesh(new T.PlaneGeometry(42, 11.5), getMat("#ffffff", { op: 0.01 }));
    doorDecalL.visible = false;
    const doorDecalR = new T.Mesh(new T.PlaneGeometry(42, 11.5), getMat("#ffffff", { op: 0.01 }));
    doorDecalR.rotation.y = Math.PI;
    doorDecalR.visible = false;

    // Rooftop Special Modules: Illuminated TAXI Sign, Waymo Spinning LiDAR Dome & NIO Aquila 3-Pod LiDAR!
    const taxiSign = new T.Mesh(geoCache.box, getMat("#facc15", { emissive: "#fde047", ei: 1.9, rough: 0.25 }));
    taxiSign.scale.set(6.5, 5.0, 14.5);
    taxiSign.visible = false;
    const waymoLidar = new T.Group();
    const wlBase = new T.Mesh(geoCache.box, darkTrim); wlBase.scale.set(16, 2.4, 18); wlBase.position.set(0, 1.2, 0);
    const wlDome = new T.Mesh(geoCache.cyl12, darkTrim); wlDome.scale.set(11.5, 6.2, 11.5); wlDome.position.set(0, 5.2, 0);
    const wlRing = new T.Mesh(geoCache.cyl12, getMat("#2dd4bf", { emissive: "#14b8a6", ei: 2.2 })); wlRing.scale.set(12.2, 1.8, 12.2); wlRing.position.set(0, 6.0, 0);
    waymoLidar.add(wlBase, wlDome, wlRing);
    waymoLidar.visible = false;
    const nioLidar = new T.Mesh(geoCache.box, darkTrim);
    nioLidar.scale.set(5.2, 2.4, 9.5);
    nioLidar.visible = false;

    // 4 Realistic Wide-Stance Multi-Spoke Wheels with Dark Tires, Brushed Alloy Rims & Performance Calipers
    const tireMat = getMat("#0b0f17", { rough: 0.88, metal: 0.04 });
    const caliperMat = getMat("#dc2626", { rough: 0.35, metal: 0.45 });
    const wheels = [];
    for (let i = 0; i < 4; i++) {
      const wg = new T.Group();
      const tire = new T.Mesh(geoCache.wheel, tireMat);
      tire.scale.set(13.8, 13.8, 7.2);
      const rim = new T.Mesh(geoCache.wheel, chromeMat);
      rim.scale.set(9.0, 9.0, 7.5);
      const spoke1 = new T.Mesh(geoCache.box, darkTrim);
      spoke1.scale.set(8.0, 1.6, 7.8);
      const spoke2 = new T.Mesh(geoCache.box, darkTrim);
      spoke2.scale.set(1.6, 8.0, 7.8);
      const cal = new T.Mesh(geoCache.box, caliperMat);
      cal.scale.set(2.4, 4.2, 5.8);
      cal.position.set(i < 2 ? -2.8 : 2.8, 0.5, 0);
      wg.add(tire, rim, spoke1, spoke2, cal);
      wheels.push(wg);
      g.add(wg);
    }

    // Dedicated Sleek 3D Bicycle + Rider sub-group (replaces shrunken car blob for cyclists!)
    const bikeGrp = new T.Group();
    const bFrameMat = getMat("#0284c7", { rough: 0.28, metal: 0.65 });
    const bWheel1 = new T.Mesh(geoCache.wheel, tireMat); bWheel1.scale.set(11, 11, 2.2); bWheel1.position.set(9.5, 5.5, 0);
    const bWheel2 = new T.Mesh(geoCache.wheel, tireMat); bWheel2.scale.set(11, 11, 2.2); bWheel2.position.set(-9.5, 5.5, 0);
    const bRim1 = new T.Mesh(geoCache.wheel, chromeMat); bRim1.scale.set(7.5, 7.5, 2.4); bRim1.position.set(9.5, 5.5, 0);
    const bRim2 = new T.Mesh(geoCache.wheel, chromeMat); bRim2.scale.set(7.5, 7.5, 2.4); bRim2.position.set(-9.5, 5.5, 0);
    const bBar = new T.Mesh(geoCache.box, bFrameMat); bBar.scale.set(18, 2.2, 2.0); bBar.position.set(0, 11, 0);
    const bFork = new T.Mesh(geoCache.box, bFrameMat); bFork.scale.set(2.0, 12, 2.0); bFork.position.set(7.5, 11, 0); bFork.rotation.z = 0.25;
    const bHandle = new T.Mesh(geoCache.box, darkTrim); bHandle.scale.set(2.0, 1.8, 10.5); bHandle.position.set(6.8, 17, 0);
    const bTorso = new T.Mesh(geoCache.box, getMat("#f97316", { rough: 0.6 })); bTorso.scale.set(8.5, 13, 8.5); bTorso.position.set(-1.5, 20, 0); bTorso.rotation.z = -0.28; bTorso.castShadow = true;
    const bHead = new T.Mesh(geoCache.sphere, getMat("#f3c7a6", { rough: 0.6 })); bHead.scale.set(6.5, 7.0, 6.5); bHead.position.set(1.2, 29, 0);
    const bHelmet = new T.Mesh(geoCache.sphere, getMat("#1e293b", { rough: 0.35, metal: 0.25 })); bHelmet.scale.set(7.4, 4.6, 7.2); bHelmet.position.set(1.2, 31.2, 0);
    bikeGrp.add(bWheel1, bWheel2, bRim1, bRim2, bBar, bFork, bHandle, bTorso, bHead, bHelmet);
    bikeGrp.visible = false;

    // Soft Ground-Contact AO Shadow Skirt (grounds every car & van firmly onto asphalt!)
    const contactShadow = new T.Mesh(new T.PlaneGeometry(1, 1), getSoftShadowMaterial());
    contactShadow.rotation.x = -Math.PI * 0.5;
    contactShadow.position.set(0, 0.72, 0);
    contactShadow.scale.set(112, 42, 1);

    // Optional Real Sculpted .GLB Car, Sports, SUV, Taxi, Sprinter Van & Bicycle Containers (lazily populated!)
    const glbSedanHost = new T.Group();
    glbSedanHost.visible = false;
    const glbTruckHost = new T.Group();
    glbTruckHost.visible = false;
    const glbSuvHost = new T.Group();
    glbSuvHost.visible = false;
    const glbBmwHost = new T.Group();
    glbBmwHost.visible = false;
    const glbPorscheHost = new T.Group();
    glbPorscheHost.visible = false;
    const glbTeslaHost = new T.Group();
    glbTeslaHost.visible = false;
    const glbNycTaxiHost = new T.Group();
    glbNycTaxiHost.visible = false;
    const glbSprinterHost = new T.Group();
    glbSprinterHost.visible = false;
    const glbBikeHost = new T.Group();
    glbBikeHost.visible = false;

    // Twin 3D Nitro Turbo Afterburner Exhaust Flames (electric cyan + fiery gold cones shooting from tailpipes during [SHIFT] Boost!)
    const nitroGrp = new T.Group();
    const nOuterMat = getMat("#38bdf8", { emissive: "#0ea5e9", ei: 3.4, op: 0.84, add: true });
    const nInnerMat = getMat("#fef9c3", { emissive: "#fde047", ei: 4.0, op: 0.94, add: true });
    const nOuterL = new T.Mesh(geoCache.cone, nOuterMat);
    nOuterL.rotation.z = Math.PI * 0.5;
    nOuterL.scale.set(4.4, 17.5, 4.4);
    nOuterL.position.set(-8.5, 0, -10.2);
    const nInnerL = new T.Mesh(geoCache.cone, nInnerMat);
    nInnerL.rotation.z = Math.PI * 0.5;
    nInnerL.scale.set(2.3, 11.0, 2.3);
    nInnerL.position.set(-5.2, 0, -10.2);
    const nOuterR = new T.Mesh(geoCache.cone, nOuterMat);
    nOuterR.rotation.z = Math.PI * 0.5;
    nOuterR.scale.set(4.4, 17.5, 4.4);
    nOuterR.position.set(-8.5, 0, 10.2);
    const nInnerR = new T.Mesh(geoCache.cone, nInnerMat);
    nInnerR.rotation.z = Math.PI * 0.5;
    nInnerR.scale.set(2.3, 11.0, 2.3);
    nInnerR.position.set(-5.2, 0, 10.2);
    nitroGrp.add(nOuterL, nInnerL, nOuterR, nInnerR);
    nitroGrp.visible = false;

    g.add(contactShadow, glbSedanHost, glbTruckHost, glbSuvHost, glbBmwHost, glbPorscheHost, glbTeslaHost, glbNycTaxiHost, glbSprinterHost, glbBikeHost, bodyMesh, cabinMesh, roofCap, vanPanelL, vanPanelR, skirt, grille, mirL, mirR, hlL, hlR, tlHousing, tlBar, tlPodL, tlPodR, revL, revR, chmslBar, rearSpoiler, rearDiffuser, exhaustL, exhaustR, plateFrameF, plateFrameR, plateF, plateR, hoodBadge, rearBadge, doorDecalL, doorDecalR, taxiSign, waymoLidar, nioLidar, nitroGrp, bikeGrp);
    g.userData = {
      contactShadow, glbSedanHost, glbTruckHost, glbSuvHost, glbBmwHost, glbPorscheHost, glbTeslaHost, glbNycTaxiHost, glbSprinterHost, glbBikeHost,
      glbSedanReady: false, glbSedanBodyMeshes: [], glbSedanWheels: [],
      glbTruckReady: false, glbTruckBodyMeshes: [], glbSuvReady: false, glbBmwReady: false,
      glbPorscheReady: false, glbTeslaReady: false, glbNycTaxiReady: false, glbSprinterReady: false, glbBikeReady: false,
      bodyMesh, cabinMesh, roofCap, vanPanelL, vanPanelR,
      skirt, grille, mirL, mirR, hlL, hlR, tlHousing, tlBar, tlPodL, tlPodR, revL, revR, chmslBar, rearSpoiler, rearDiffuser, exhaustL, exhaustR,
      plateFrameF, plateFrameR, plateF, plateR,
      hoodBadge, rearBadge, doorDecalL, doorDecalR, taxiSign, waymoLidar, nioLidar, nitroGrp,
      wheels, bikeGrp, bikeTorso: bTorso,
      lastShape: "sedan", lastColKey: "", lastPlateKey: "", lastBrandKey: "", lastDoorKey: ""
    };
    return g;
  }

  function ensureGlbSedanAttached(u) {
    if (u.glbSedanReady) return true;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    const tpl = Assets && Assets.getModelTemplate("ferrari");
    if (!tpl || !tpl.scene) return false;
    const clone = tpl.scene.clone(true);
    const bodyMeshes = [];
    const wheels = [];
    clone.traverse((o) => {
      if (o.isMesh && o.material) {
        const nm = String(o.material.name || "").toLowerCase();
        if (nm === "body_color" || nm.includes("body_color")) {
          bodyMeshes.push(o);
        }
      }
      const onm = String(o.name || "").toLowerCase();
      if (onm === "wheel_fl" || onm === "wheel_fr" || onm === "wheel_rl" || onm === "wheel_rr") {
        wheels.push(o);
      }
    });
    u.glbSedanHost.add(clone);
    u.glbSedanBodyMeshes = bodyMeshes;
    u.glbSedanWheels = wheels;
    u.glbSedanReady = true;
    return true;
  }

  function ensureGlbTruckAttached(u) {
    if (u.glbTruckReady) return true;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    const tpl = Assets && Assets.getModelTemplate("delivery_truck");
    if (!tpl || !tpl.scene) return false;
    const clone = tpl.scene.clone(true);
    u.glbTruckHost.add(clone);
    u.glbTruckReady = true;
    return true;
  }

  function ensureGlbSuvAttached(u) {
    if (u.glbSuvReady) return true;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    const tpl = Assets && Assets.getModelTemplate("suv_gclass");
    if (!tpl || !tpl.scene) return false;
    const clone = tpl.scene.clone(true);
    u.glbSuvHost.add(clone);
    u.glbSuvReady = true;
    return true;
  }

  function ensureGlbBmwAttached(u) {
    if (u.glbBmwReady) return true;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    const tpl = Assets && Assets.getModelTemplate("sedan_bmw");
    if (!tpl || !tpl.scene) return false;
    const clone = tpl.scene.clone(true);
    u.glbBmwHost.add(clone);
    u.glbBmwReady = true;
    return true;
  }

  function ensureLazyVehicleAttached(u, key, hostField, readyField) {
    if (u[readyField]) return true;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    if (!Assets) return false;
    const tpl = Assets.getModelTemplate(key);
    if (tpl && tpl.scene) {
      u[hostField].add(tpl.scene.clone(true));
      u[readyField] = true;
      return true;
    }
    if (Assets.requestModel) Assets.requestModel(key);
    return false;
  }

  function updateSculptedCarMesh3D(g, v, Z, helpers) {
    ensureSharedModels();
    const u = g.userData;
    const kindStr = String(v.kind || "sedan");
    const brandStr = String(v.brand || "").toLowerCase();
    const carStyleStr = String(v.carStyle || v.style || "").toLowerCase();
    const isVan = kindStr.startsWith("van");
    const isCyc = kindStr === "cyclist";
    const isCyber = carStyleStr === "cybertruck" || brandStr === "cybertruck";
    const isLondonCab = carStyleStr === "london_cab" || brandStr === "london_cab";
    const isWaymo = kindStr === "waymo_civ" || carStyleStr === "waymo" || brandStr === "waymo";
    const isTaxi = kindStr === "taxi" || carStyleStr === "taxi" || isLondonCab || brandStr === "nyc_cab";
    const isSuper = carStyleStr === "supercar" || carStyleStr === "coupe" || brandStr === "ferrari" || brandStr === "lamborghini" || brandStr === "porsche";
    const isSuv = !isCyber && !isLondonCab && (kindStr === "suv" || isWaymo || isTaxi);
    const shapeKind = isCyc ? "cyclist" : isVan ? "van" : isCyber ? "cybertruck" : isLondonCab ? "london_cab" : isSuv ? "suv" : "sedan";

    const L = isCyc ? 28 : isVan ? 104 : isCyber ? 100 : isSuv || isLondonCab ? 95 : 94;
    const W = isCyc ? 10 : isVan ? 31 : isCyber ? 31 : isSuv || isLondonCab ? 36.8 : 36.0;
    const col = v.bodyCol || v.color || (
      kindStr === "van_post" || kindStr === "van_dhl" || kindStr === "van_laposte" ? "#facc15"
      : kindStr === "van_migros" ? "#f97316"
      : kindStr === "van_ups" ? "#5c3317"
      : kindStr === "van_jd" || kindStr === "van_royalmail" ? "#dc2626"
      : kindStr === "van_sf" ? "#111827"
      : kindStr === "van_amazon" ? "#334155"
      : kindStr === "van_coop" ? "#f8fafc"
      : isCyber ? "#cbd5e1"
      : isLondonCab ? "#111827"
      : "#dc2626"
    );

    // Swap sculpted geometry only when archetype changes (0 allocations per frame!)
    if (u.lastShape !== shapeKind) {
      if (shapeKind === "van") {
        u.bodyMesh.geometry = geoCache.vanCargo;
        u.cabinMesh.geometry = geoCache.vanCabNose;
      } else if (shapeKind === "cybertruck") {
        u.bodyMesh.geometry = geoCache.cyberBody;
        u.cabinMesh.geometry = geoCache.cyberCabin;
      } else if (shapeKind === "london_cab") {
        u.bodyMesh.geometry = geoCache.suvBody;
        u.cabinMesh.geometry = geoCache.londonCabCabin;
      } else if (shapeKind === "suv") {
        u.bodyMesh.geometry = geoCache.suvBody;
        u.cabinMesh.geometry = geoCache.suvCabin;
      } else {
        u.bodyMesh.geometry = geoCache.sedanBody;
        u.cabinMesh.geometry = geoCache.sedanCabin;
      }
      u.lastShape = shapeKind;
    }

    // Real sculpted .GLB vehicle fleet: Porsche 911, Ferrari supercar, Mercedes G-Class SUV, BMW E30, Tesla Model 3, NYC Yellow Checker Cab, Mercedes Sprinter van & City Bicycle!
    // Keeps Mobility/Zipcar rental cars, Waymos, Cybertrucks, London Cabs, and Migros/Coop/Post branded delivery vans on their branded bodies!
    const isCivOk = !isCyber && !isWaymo && !isLondonCab && !v.isPlayerCar && !v.isBayCar;
    const isMercedesCiv = isCivOk && !isTaxi && brandStr === "mercedes";
    const isPorscheCiv = isCivOk && !isTaxi && brandStr === "porsche";
    const isNycTaxiCiv = !isWaymo && !isLondonCab && !v.isPlayerCar && !v.isBayCar && (brandStr === "nyc_cab" || (isTaxi && shapeKind !== "van" && String(v.country || "").toUpperCase() === "US"));
    const useGlbPorsche = isPorscheCiv && ensureLazyVehicleAttached(u, "porsche_911", "glbPorscheHost", "glbPorscheReady");
    const useGlbSedan = !useGlbPorsche && shapeKind === "sedan" && isSuper && !v.isPlayerCar && !v.isBayCar && ensureGlbSedanAttached(u);
    const useGlbNycTaxi = !useGlbPorsche && !useGlbSedan && isNycTaxiCiv && ensureLazyVehicleAttached(u, "nyc_taxi", "glbNycTaxiHost", "glbNycTaxiReady");
    const useGlbSuv = !useGlbPorsche && !useGlbSedan && !useGlbNycTaxi && (shapeKind === "suv" || isMercedesCiv) && isCivOk && !isTaxi && ensureGlbSuvAttached(u);
    const useGlbBmw = !useGlbPorsche && !useGlbSedan && !useGlbNycTaxi && !useGlbSuv && shapeKind === "sedan" && !isSuper && isCivOk && !isTaxi && (brandStr === "bmw" || ((v.rbTurnSeed || 0) % 3 === 0)) && ensureGlbBmwAttached(u);
    const useGlbTesla = !useGlbPorsche && !useGlbSedan && !useGlbNycTaxi && !useGlbSuv && !useGlbBmw && shapeKind === "sedan" && !isSuper && isCivOk && !isTaxi && ensureLazyVehicleAttached(u, "modern_sedan", "glbTeslaHost", "glbTeslaReady");
    const useGlbSprinter = shapeKind === "van" && kindStr === "van" && ((v.rbTurnSeed || 0) % 2 === 0) && ensureLazyVehicleAttached(u, "van_sprinter", "glbSprinterHost", "glbSprinterReady");
    const useGlbTruck = !useGlbSprinter && shapeKind === "van" && kindStr === "van" && ensureGlbTruckAttached(u);
    const useGlbBike = isCyc && ensureLazyVehicleAttached(u, "bicycle", "glbBikeHost", "glbBikeReady");
    const anyGlbCar = useGlbSedan || useGlbPorsche || useGlbNycTaxi || useGlbBmw || useGlbSuv || useGlbTesla || useGlbSprinter || useGlbTruck;

    const colKey = `${shapeKind}_${kindStr}_${col}_${useGlbSedan ? 1 : 0}_${useGlbTruck ? 1 : 0}_${useGlbSuv ? 1 : 0}_${useGlbBmw ? 1 : 0}_${useGlbPorsche ? 1 : 0}_${useGlbTesla ? 1 : 0}_${useGlbNycTaxi ? 1 : 0}_${useGlbSprinter ? 1 : 0}`;
    if (u.lastColKey !== colKey) {
      const paintMat = (window.ZCR && window.ZCR.WebAAAShaders && window.ZCR.WebAAAShaders.getClearcoatCarMaterial)
        ? window.ZCR.WebAAAShaders.getClearcoatCarMaterial(col)
        : getMat(col, { rough: 0.22, metal: 0.58 });
      u.bodyMesh.material = paintMat;
      u.roofCap.material = paintMat;
      if (useGlbSedan && u.glbSedanBodyMeshes && u.glbSedanBodyMeshes.length) {
        for (let bi = 0; bi < u.glbSedanBodyMeshes.length; bi++) {
          u.glbSedanBodyMeshes[bi].material = paintMat;
        }
      }
      if (isVan) {
        u.cabinMesh.material = paintMat;
        if (helpers && helpers.getVanSideMaterial) {
          const vSide = helpers.getVanSideMaterial(kindStr, col);
          u.vanPanelL.material = vSide;
          u.vanPanelR.material = vSide;
        }
      } else {
        u.cabinMesh.material = getCarGlassMat();
      }
      u.lastColKey = colKey;
    }

    const showProcCar = !isCyc && !anyGlbCar;
    if (u.glbSedanHost) u.glbSedanHost.visible = useGlbSedan;
    if (u.glbTruckHost) u.glbTruckHost.visible = useGlbTruck;
    if (u.glbSuvHost) u.glbSuvHost.visible = useGlbSuv;
    if (u.glbBmwHost) u.glbBmwHost.visible = useGlbBmw;
    if (u.glbPorscheHost) u.glbPorscheHost.visible = useGlbPorsche;
    if (u.glbTeslaHost) u.glbTeslaHost.visible = useGlbTesla;
    if (u.glbNycTaxiHost) u.glbNycTaxiHost.visible = useGlbNycTaxi;
    if (u.glbSprinterHost) u.glbSprinterHost.visible = useGlbSprinter;
    if (u.glbBikeHost) u.glbBikeHost.visible = useGlbBike;
    u.skirt.visible = showProcCar;
    u.grille.visible = showProcCar;
    u.mirL.visible = showProcCar;
    u.mirR.visible = showProcCar;
    u.vanPanelL.visible = isVan && !useGlbTruck && !useGlbSprinter;
    u.vanPanelR.visible = isVan && !useGlbTruck && !useGlbSprinter;
    u.bodyMesh.visible = showProcCar;
    u.cabinMesh.visible = showProcCar;
    if (u.bikeGrp) u.bikeGrp.visible = isCyc && !useGlbBike;
    if (u.contactShadow) {
      u.contactShadow.scale.set(isCyc ? 34 : isVan ? 124 : 112, isCyc ? 16 : isVan ? 44 : 42, 1);
    }

    if (isCyc) {
      u.roofCap.visible = false;
      if (u.bikeTorso) u.bikeTorso.material = getMat(col || "#f97316", { rough: 0.58 });
    } else if (anyGlbCar) {
      u.roofCap.visible = false;
    } else if (isVan) {
      u.bodyMesh.scale.set(1, 1, 1); u.bodyMesh.position.set(0, 0, 0);
      u.cabinMesh.scale.set(1, 1, 1); u.cabinMesh.position.set(0, 0, 0);
      u.roofCap.visible = true;
      // Sleek tinted van windshield on sloped cab nose
      u.roofCap.material = getMat("#0e1c2f", { rough: 0.06, metal: 0.88 });
      u.roofCap.scale.set(2.4, 17, 25); u.roofCap.position.set(41.5, 38.5, 0); u.roofCap.rotation.z = 0.44;
      // Side company livery decals cleanly flush against bevelled cargo body
      u.vanPanelL.position.set(-10, 29, 15.8); u.vanPanelL.rotation.y = 0;
      u.vanPanelR.position.set(-10, 29, -15.8); u.vanPanelR.rotation.y = Math.PI;
      u.skirt.scale.set(100, 4.5, 29); u.skirt.position.set(0, 7.5, 0);
      u.grille.scale.set(2.4, 8, 17); u.grille.position.set(53.4, 16, 0);
      u.mirL.scale.set(3, 5.5, 3.8); u.mirL.position.set(36, 34, -16.5);
      u.mirR.scale.set(3, 5.5, 3.8); u.mirR.position.set(36, 34, 16.5);
    } else {
      u.bodyMesh.scale.set(1, 1, 1); u.bodyMesh.position.set(0, 0, 0);
      u.cabinMesh.scale.set(1, 1, 1); u.cabinMesh.position.set(0, 0, 0);
      u.roofCap.visible = true;
      u.roofCap.rotation.z = 0;
      if (isCyber) {
        u.roofCap.visible = false;
        u.skirt.scale.set(96, 4.5, 29); u.skirt.position.set(0, 7.6, 0);
        u.grille.scale.set(2.2, 3.0, 26.5); u.grille.position.set(50.2, 20.5, 0);
        u.mirL.scale.set(3, 3.2, 3.8); u.mirL.position.set(16, 28, -16.0);
        u.mirR.scale.set(3, 3.2, 3.8); u.mirR.position.set(16, 28, 16.0);
      } else if (isLondonCab) {
        u.roofCap.scale.set(46, 2.2, 22.0); u.roofCap.position.set(-9, 47.0, 0);
        u.skirt.scale.set(92, 4.5, 27.5); u.skirt.position.set(0, 7.2, 0);
        u.grille.scale.set(2.8, 10.0, 12.5); u.grille.position.set(48.6, 17.5, 0);
        u.mirL.scale.set(3, 3.8, 4); u.mirL.position.set(18, 30, -15.6);
        u.mirR.scale.set(3, 3.8, 4); u.mirR.position.set(18, 30, 15.6);
      } else if (isSuv) {
        u.roofCap.scale.set(48, 1.8, 24.4); u.roofCap.position.set(-10, 38.6, 0);
        u.skirt.scale.set(92, 4.0, 34.4); u.skirt.position.set(0, 6.2, 0);
        u.grille.scale.set(2.4, 7.0, 19); u.grille.position.set(49.0, 15.2, 0);
        u.mirL.scale.set(3, 3.2, 4.4); u.mirL.position.set(16, 26.2, -19.2);
        u.mirR.scale.set(3, 3.2, 4.4); u.mirR.position.set(16, 26.2, 19.2);
      } else {
        u.roofCap.scale.set(27, 1.6, 23.4); u.roofCap.position.set(-4.0, 32.8, 0);
        u.skirt.scale.set(90, 3.8, 33.6); u.skirt.position.set(0, 5.8, 0);
        u.grille.scale.set(2.4, 5.6, 18.5); u.grille.position.set(48.2, 13.8, 0);
        u.mirL.scale.set(3, 2.8, 4.2); u.mirL.position.set(14, 23.6, -18.8);
        u.mirR.scale.set(3, 2.8, 4.2); u.mirR.position.set(14, 23.6, 18.8);
      }
    }

    const frontX = isVan ? 53.5 : isCyber ? 50.6 : (isSuv || isLondonCab) ? 49.0 : 48.2;
    const rearX = isVan ? -52.8 : isCyber ? -49.8 : (isSuv || isLondonCab) ? -49.0 : -48.2;
    const lightY = isVan ? 17 : isCyber ? 20.5 : (isSuv || isLondonCab) ? 17.6 : 16.0;
    u.hlL.visible = showProcCar; u.hlR.visible = showProcCar; u.tlBar.visible = showProcCar;
    const showCarRearDetail = showProcCar && !isVan;
    if (u.tlHousing) u.tlHousing.visible = showProcCar;
    if (u.tlPodL) u.tlPodL.visible = showCarRearDetail && !isCyber;
    if (u.tlPodR) u.tlPodR.visible = showCarRearDetail && !isCyber;
    if (u.revL) u.revL.visible = showCarRearDetail && !isCyber;
    if (u.revR) u.revR.visible = showCarRearDetail && !isCyber;
    if (u.chmslBar) u.chmslBar.visible = showCarRearDetail && !isCyber;
    if (u.rearSpoiler) u.rearSpoiler.visible = showCarRearDetail && !isCyber && !isLondonCab;
    if (u.rearDiffuser) u.rearDiffuser.visible = showCarRearDetail;
    if (u.exhaustL) u.exhaustL.visible = showCarRearDetail && !isCyber;
    if (u.exhaustR) u.exhaustR.visible = showCarRearDetail && !isCyber;

    if (isCyber) {
      // Cybertruck unmistakable full-width razor LED front lightbar!
      u.hlL.scale.set(2.4, 2.6, 26.0); u.hlL.position.set(frontX, lightY, 0);
      u.hlR.visible = false;
    } else {
      u.hlL.scale.set(2.8, 3.8, 7.6); u.hlL.position.set(frontX, lightY, -W * 0.34);
      u.hlR.scale.set(2.8, 3.8, 7.6); u.hlR.position.set(frontX, lightY, W * 0.34);
    }

    // AAA Recessed Smoked-Glass Taillight Channel + Razor-Thin Modern LED Lightbar + Bright Outer Brake Pods + Reverse Pips!
    const tlY = isVan ? 16.5 : isCyber ? 21.6 : (isSuv || isLondonCab) ? 18.8 : 16.4;
    if (u.tlHousing) {
      u.tlHousing.scale.set(1.8, isCyber ? 2.4 : 2.9, W * 0.86);
      u.tlHousing.position.set(rearX + 0.4, tlY, 0);
    }
    u.tlBar.scale.set(1.2, isCyber ? 1.5 : 1.05, W * 0.80);
    u.tlBar.position.set(rearX - 0.15, tlY, 0);
    const brkCol = v.braking ? "#ff1f1f" : "#dc2626";
    const brkEi = v.braking ? 3.4 : 1.05;
    const tlBarMat = getMat(brkCol, { emissive: brkCol, ei: brkEi, rough: 0.10 });
    const tlPodMat = getMat(v.braking ? "#ff3b30" : "#ef4444", { emissive: v.braking ? "#ff2a2a" : "#dc2626", ei: v.braking ? 3.8 : 1.55, rough: 0.08 });
    u.tlBar.material = tlBarMat;
    if (showCarRearDetail && !isCyber) {
      u.tlPodL.scale.set(1.6, 2.4, 6.8); u.tlPodL.position.set(rearX - 0.15, tlY, -W * 0.32); u.tlPodL.material = tlPodMat;
      u.tlPodR.scale.set(1.6, 2.4, 6.8); u.tlPodR.position.set(rearX - 0.15, tlY, W * 0.32); u.tlPodR.material = tlPodMat;
      const revMat = v.reversing
        ? getMat("#ffffff", { emissive: "#f8fafc", ei: 2.8, rough: 0.08 })
        : getMat("#94a3b8", { rough: 0.25, metal: 0.35 });
      u.revL.scale.set(1.3, 0.95, 2.8); u.revL.position.set(rearX - 0.25, tlY - 0.65, -W * 0.21); u.revL.material = revMat;
      u.revR.scale.set(1.3, 0.95, 2.8); u.revR.position.set(rearX - 0.25, tlY - 0.65, W * 0.21); u.revR.material = revMat;
      // Sleek 3rd Brake Light Strip (CHMSL) tucked cleanly at top of rear fastback glass!
      u.chmslBar.scale.set(1.4, 1.0, 8.8);
      u.chmslBar.position.set(isSuv || isLondonCab ? -34.2 : -18.2, isSuv || isLondonCab ? 37.2 : 31.6, 0);
      u.chmslBar.material = getMat(v.braking ? "#ff1f1f" : "#7f1d1d", { emissive: "#ef4444", ei: v.braking ? 3.5 : 0.45, rough: 0.12 });
    }
    if (showCarRearDetail) {
      if (u.rearSpoiler && u.rearSpoiler.visible) {
        u.rearSpoiler.scale.set(3.4, 1.4, W * 0.86);
        u.rearSpoiler.position.set(isSuv ? -44.2 : -43.4, isSuv ? 25.6 : 22.8, 0);
      }
      // Sculpted Wide Matte-Carbon Aerodynamic Rear Diffuser closing the gap beneath the bumper cleanly down to y = 4.2!
      u.rearDiffuser.scale.set(5.4, 4.0, W * 0.88);
      u.rearDiffuser.position.set(rearX + 2.2, 6.2, 0);
      if (u.exhaustL && u.exhaustL.visible) {
        u.exhaustL.scale.set(2.3, 3.6, 2.9); u.exhaustL.position.set(rearX + 0.1, 6.3, -W * 0.285);
        u.exhaustR.scale.set(2.3, 3.6, 2.9); u.exhaustR.position.set(rearX + 0.1, 6.3, W * 0.285);
      }
    }

    const wx = isVan ? 34 : 29.5;
    const wz = isVan ? W * 0.46 : W * 0.465;
    const wSc = isVan ? 1.06 : 1.0;
    const wpos = [[wx, 6.9 * wSc, -wz], [wx, 6.9 * wSc, wz], [-wx, 6.9 * wSc, -wz], [-wx, 6.9 * wSc, wz]];
    const wPhase = -(v.wheelPhase || 0);
    const frontSteerYaw = -(v.steerAngle || 0) * 0.44;
    for (let i = 0; i < 4; i++) {
      u.wheels[i].visible = showProcCar;
      u.wheels[i].scale.setScalar(wSc);
      u.wheels[i].position.set(wpos[i][0], wpos[i][1], wpos[i][2]);
      u.wheels[i].rotation.order = "YXZ";
      u.wheels[i].rotation.y = i < 2 ? frontSteerYaw : 0;
      u.wheels[i].rotation.z = wPhase;
    }
    if (useGlbSedan && u.glbSedanWheels && u.glbSedanWheels.length) {
      for (let wi = 0; wi < u.glbSedanWheels.length; wi++) {
        u.glbSedanWheels[wi].rotation.x = wPhase;
      }
    }

    // === 1. AUTHENTIC BUMPER-EMBEDDED REGIONAL LICENSE PLATES (PROUD OUTSIDE BUMPER + RECESSED FRAME!) ===
    u.plateF.visible = !isCyc;
    u.plateR.visible = !isCyc;
    if (u.plateFrameF) u.plateFrameF.visible = !isCyc;
    if (u.plateFrameR) u.plateFrameR.visible = !isCyc;
    if (!isCyc) {
      let pSpec = v.plateSpec || null;
      if (!pSpec && Z.buildAuthenticPlateSpec) {
        pSpec = Z.buildAuthenticPlateSpec(v.plate || "ZH", {
          plateBg: v.plateBg,
          plateFg: v.plateFg,
          country: v.country,
          isEV: Boolean(v.isEV || brandStr === "tesla" || brandStr === "cybertruck" || brandStr === "byd" || brandStr === "nio" || brandStr === "xiaomi" || isWaymo),
          isCommercial: Boolean(isVan || isTaxi),
          seed: Math.abs(Math.round(v.plateSeed || v.rbTurnSeed || 17))
        });
      }
      const pStyle = (pSpec && pSpec.style) || "ch";
      const isShortPlate = pStyle.startsWith("us_") || pStyle.startsWith("ca_") || pStyle.startsWith("jp_") || pStyle === "hk" || pStyle === "ae_dxb";
      const plSx = isShortPlate ? 0.84 : 1.0;
      const plSy = isShortPlate ? 1.18 : 1.0;
      const plW = (useGlbSedan ? 13.8 : 17.4) * plSx;
      const plH = (useGlbSedan ? 4.0 : 5.0) * plSy;
      let pfx, pfy, prx, pry;
      if (useGlbSedan) {
        // Snugly recessed onto Ferrari coupe front bumper nose & rear fascia (zero floating gap!)
        pfx = 44.8; pfy = 8.0;
        prx = -46.2; pry = 12.6;
      } else if (useGlbSuv || useGlbBmw || useGlbPorsche || useGlbTesla || useGlbNycTaxi) {
        pfx = 47.4; pfy = useGlbSuv ? 11.4 : useGlbNycTaxi ? 9.6 : 8.8;
        prx = -47.4; pry = useGlbSuv ? 13.0 : useGlbNycTaxi ? 11.2 : 10.6;
      } else if (useGlbTruck || useGlbSprinter) {
        // Proud outside Delivery Truck / Mercedes Sprinter GLB front & rear bumper (L=102 -> ±51.0!)
        pfx = 52.0; pfy = 11.2;
        prx = -52.0; pry = 12.0;
      } else {
        pfx = frontX + 1.1; pfy = isCyber ? 12.6 : 9.8;
        prx = rearX - 1.1; pry = isCyber ? 14.2 : (isSuv || isLondonCab) ? 11.8 : 10.6;
      }
      const glbPlMul = useGlbSedan ? 0.79 : 1.0;
      u.plateF.scale.set(plSx * glbPlMul, plSy * glbPlMul, 1);
      u.plateR.scale.set(plSx * glbPlMul, plSy * glbPlMul, 1);
      u.plateF.position.set(pfx, pfy, 0);
      u.plateR.position.set(prx, pry, 0);
      if (u.plateFrameF) {
        u.plateFrameF.scale.set(1.0, plH + 1.0, plW + 1.2);
        u.plateFrameF.position.set(pfx - 0.65, pfy, 0);
      }
      if (u.plateFrameR) {
        u.plateFrameR.scale.set(1.0, plH + 1.0, plW + 1.2);
        u.plateFrameR.position.set(prx + 0.65, pry, 0);
      }
      const pKey = `${pStyle}_${(pSpec && pSpec.text) || (v.plate || "ZH")}_${isShortPlate ? 1 : 0}`;
      if (u.lastPlateKey !== pKey && pSpec && helpers && helpers.getPlateMaterial) {
        u.plateF.material = helpers.getPlateMaterial(pSpec, true);
        u.plateR.material = helpers.getPlateMaterial(pSpec, false);
        u.lastPlateKey = pKey;
      }
    }

    // === 2. AUTHENTIC 3D HOOD & REAR TRUNK CAR BRAND EMBLEMS (BMW, MERCEDES, AUDI, PORSCHE, TESLA, BYD, XIAOMI, NIO, TOYOTA, HYUNDAI, MINI!) ===
    const showEmblem = showProcCar && !isVan && !isCyber && Boolean(brandStr) && brandStr !== "mobility" && brandStr !== "zipcar" && brandStr !== "waymo" && brandStr !== "nyc_cab" && brandStr !== "london_cab";
    if (u.hoodBadge && u.rearBadge) {
      u.hoodBadge.visible = showEmblem;
      u.rearBadge.visible = showEmblem;
      if (showEmblem && helpers && helpers.getBrandBadgeMaterial) {
        const bKey = brandStr;
        if (u.lastBrandKey !== bKey) {
          u.hoodBadge.material = helpers.getBrandBadgeMaterial(brandStr, true);
          u.rearBadge.material = helpers.getBrandBadgeMaterial(brandStr, false);
          u.lastBrandKey = bKey;
        }
        const hoodY = isSuv || isLondonCab ? 25.8 : 23.4;
        u.hoodBadge.position.set(32.5, hoodY, 0);
        u.hoodBadge.rotation.z = -Math.PI * 0.5;
        u.hoodBadge.scale.setScalar(brandStr === "mini" ? 1.45 : 0.85);
        // Cleanly tucked on the upper rear fascia right above the smoked LED taillight channel & below the trunk lip spoiler!
        u.rearBadge.position.set(rearX + 0.5, isSuv || isLondonCab ? 22.4 : 19.8, 0);
      }
    }

    // === 3. AUTHENTIC 3D SIDE-DOOR LIVERIES (SWISS MOBILITY, ZIPCAR, WAYMO, TAXI CHECKER!) & ROOFTOP MODULES ===
    const doorKey = !showProcCar || isVan ? "" : (
      isWaymo ? "waymo"
      : (brandStr === "nyc_cab" ? "nyc_cab" : isTaxi ? "taxi" : "")
      || (brandStr === "mobility" ? "mobility" : brandStr === "zipcar" ? "zipcar" : v.carShareBrand ? `carshare:${v.carShareBrand}` : "")
    );
    if (u.doorDecalL && u.doorDecalR) {
      u.doorDecalL.visible = Boolean(doorKey);
      u.doorDecalR.visible = Boolean(doorKey);
      if (doorKey && helpers && helpers.getDoorLiveryMaterial) {
        if (u.lastDoorKey !== doorKey) {
          const dMat = helpers.getDoorLiveryMaterial(doorKey);
          u.doorDecalL.material = dMat;
          u.doorDecalR.material = dMat;
          u.lastDoorKey = doorKey;
        }
        const doorZ = (isSuv || isLondonCab ? 18.6 : 18.2);
        const doorY = (isSuv || isLondonCab ? 16.5 : 15.2);
        u.doorDecalL.position.set(-2, doorY, doorZ);
        u.doorDecalR.position.set(-2, doorY, -doorZ);
      }
    }
    if (u.taxiSign) {
      u.taxiSign.visible = showProcCar && isTaxi;
      if (u.taxiSign.visible) {
        u.taxiSign.position.set(isLondonCab ? 12 : -4, isLondonCab ? 49.5 : 41.2, 0);
      }
    }
    if (u.waymoLidar) {
      u.waymoLidar.visible = showProcCar && isWaymo;
      if (u.waymoLidar.visible) {
        u.waymoLidar.position.set(-6, 39.4, 0);
        u.waymoLidar.rotation.y = (v.wheelPhase || 0) * 0.45;
      }
    }
    if (u.nioLidar) {
      u.nioLidar.visible = showProcCar && brandStr === "nio";
      if (u.nioLidar.visible) {
        u.nioLidar.position.set(9.5, isSuv ? 39.8 : 34.4, 0);
      }
    }
    // Twin Blazing Nitro Exhaust Afterburner Flames aligned cleanly with twin brushed-chrome tailpipes when [SHIFT] Turbo Boost is Active!
    if (u.nitroGrp) {
      const showNitro = Boolean(v.boosting && !isCyc);
      u.nitroGrp.visible = showNitro;
      if (showNitro) {
        const flicker = 0.82 + Math.abs(Math.sin((performance.now ? performance.now() : 0) * 0.048)) * 0.56;
        u.nitroGrp.position.set(rearX - 0.8, 6.3, 0);
        u.nitroGrp.scale.set(flicker, 0.88 + flicker * 0.16, 0.88 + flicker * 0.16);
      }
    }

    const ang = typeof v.renderAngle === "number" ? v.renderAngle : (typeof v.angle === "number" ? v.angle : 0);
    const elevNow = v.isPlayerCar
      ? (v.altY || 0)
      : (Z.getOpenWorldRoadElevation ? Z.getOpenWorldRoadElevation(v.x, v.z, v.axis || null) : (v.altY || 0));
    let slopePitch = 0;
    if (Z.getOpenWorldRoadElevation && !isCyc) {
      const fx = Math.cos(ang), fz = Math.sin(ang);
      const yF = Z.getOpenWorldRoadElevation(v.x + fx * 22, v.z + fz * 22, v.axis || null);
      const yB = Z.getOpenWorldRoadElevation(v.x - fx * 22, v.z - fz * 22, v.axis || null);
      slopePitch = Math.max(-0.42, Math.min(0.42, Math.atan2(yF - yB, 44)));
    }
    g.position.set(v.x, elevNow, v.z);
    g.rotation.order = "YXZ";
    g.rotation.y = -(ang + (v.driftAngle || 0));
    g.rotation.z = slopePitch + (v.accelPitch || 0);
    g.rotation.x = v.bodyRoll || 0;
  }

  // =========================================================================
  // 2. REAL BOTANICAL BRANCHING 3D TREES WITH ALPHA-CUTOUT LEAF CARDS!
  //    (Casts crisp dappled leaf shadows — zero cartoon sphere balls!)
  // =========================================================================
  function getLeafDepthMaterial(variant, leafMat) {
    const T = window.THREE;
    if (depthMatCache.has(variant)) return depthMatCache.get(variant);
    const dm = new T.MeshDepthMaterial({
      depthPacking: T.RGBADepthPacking,
      map: leafMat.map,
      alphaTest: 0.36
    });
    depthMatCache.set(variant, dm);
    return dm;
  }

  function buildBotanicalTree3D(parent, x, z, opts = {}) {
    const T = window.THREE;
    ensureSharedModels();
    const s = opts.scale || 1.0;
    const isPine = Boolean(opts.isPine);
    const variant = opts.variant || "olive";
    const barkMat = getMat("#4e3a29", { rough: 0.94, metal: 0.02 });
    const seed = Math.abs(Math.round(x * 0.17 + z * 0.23));

    // Square Granite Tree Pit + Rich Dark Soil Base on Urban Sidewalks!
    if (s >= 0.85) {
      const pit = new T.Mesh(geoCache.box, getMat("#a8a49c", { rough: 0.85 }));
      pit.scale.set(27 * s, 2.2, 27 * s); pit.position.set(x, 1.1, z); pit.receiveShadow = true; parent.add(pit);
      const soil = new T.Mesh(geoCache.box, getMat("#3e3429", { rough: 0.96 }));
      soil.scale.set(21 * s, 2.5, 21 * s); soil.position.set(x, 1.25, z); soil.receiveShadow = true; parent.add(soil);
    }

    const leafMat = (window.ZCR && window.ZCR.WebAAAShaders && window.ZCR.WebAAAShaders.getBotanicalLeafMaterial)
      ? window.ZCR.WebAAAShaders.getBotanicalLeafMaterial(isPine ? "forest" : variant)
      : getMat("#4a6638", { rough: 0.85 });
    const leafDepthMat = leafMat.map ? getLeafDepthMaterial(isPine ? "forest" : variant, leafMat) : null;

    if (isPine) {
      // Sculpted Alpine Conifer: Tapered Bark Trunk + Tiered Angled Evergreen Bough Cards!
      const trunk = new T.Mesh(geoCache.cyl8, barkMat);
      trunk.scale.set(5.2 * s, 58 * s, 5.2 * s);
      trunk.position.set(x, 29 * s, z);
      trunk.castShadow = true;
      parent.add(trunk);

      const tiers = [
        { y: 24, r: 25, n: 4, tilt: 0.42 },
        { y: 42, r: 19, n: 3, tilt: 0.34 },
        { y: 58, r: 13, n: 3, tilt: 0.24 }
      ];
      for (let ti = 0; ti < tiers.length; ti++) {
        const t = tiers[ti];
        for (let i = 0; i < t.n; i++) {
          const ang = (i / t.n) * Math.PI * 2 + ti * 0.72 + (seed % 5) * 0.2;
          const card = new T.Mesh(geoCache.leafCard, leafMat);
          if (leafDepthMat) card.customDepthMaterial = leafDepthMat;
          card.scale.set(t.r * 1.65 * s, t.r * 1.38 * s, 1);
          card.position.set(x + Math.cos(ang) * t.r * 0.35 * s, t.y * s, z + Math.sin(ang) * t.r * 0.35 * s);
          card.rotation.order = "YXZ";
          card.rotation.y = ang;
          card.rotation.x = Math.PI * 0.5 - t.tilt;
          card.castShadow = ti === 0;
          card.receiveShadow = true;
          parent.add(card);
        }
      }
      return;
    }

    // Authentic Deciduous Urban Boulevard Tree (Linden / London Plane / Sakura / Maple):
    // 1. Tapered Wooden Trunk + 3 Spreading Primary Branches!
    const trunkH = 30 * s;
    const trunk = new T.Mesh(geoCache.cyl8, barkMat);
    trunk.scale.set(6.2 * s, trunkH, 6.2 * s);
    trunk.position.set(x, trunkH * 0.5, z);
    trunk.castShadow = true;
    parent.add(trunk);

    const branchCount = 3;
    for (let bi = 0; bi < branchCount; bi++) {
      const a = (bi / branchCount) * Math.PI * 2 + (seed % 7) * 0.4;
      const bLen = (18 + (bi % 2) * 4) * s;
      const br = new T.Mesh(geoCache.cyl8, barkMat);
      br.scale.set(2.8 * s, bLen, 2.8 * s);
      br.position.set(x + Math.cos(a) * 6.5 * s, (27 + (bi % 2) * 3) * s, z + Math.sin(a) * 6.5 * s);
      br.rotation.order = "YXZ";
      br.rotation.y = -a;
      br.rotation.z = -0.62;
      br.castShadow = false;
      parent.add(br);
    }

    // 2. 8 Lush Criss-Crossing Botanical Alpha-Cutout Leaf-Card Clusters (all batched into 1 GPU InstancedMesh per chunk!)
    const cards = [
      [13, 42, 0, 30, 0.0, 0.42],
      [6, 44, 12, 29, 1.05, 0.40],
      [-7, 43, 11, 29, 2.10, 0.44],
      [-13, 42, 0, 30, 3.14, 0.42],
      [-7, 44, -11, 29, 4.18, 0.40],
      [7, 43, -11, 29, 5.24, 0.44],
      [4, 54, 4, 28, 0.6, 1.06],
      [-4, 53, -4, 28, 2.8, 1.04]
    ];
    const yawOff = (seed % 11) * 0.55;
    for (let i = 0; i < cards.length; i++) {
      const [ox, oy, oz, sz, ry, rx] = cards[i];
      const cosY = Math.cos(yawOff), sinY = Math.sin(yawOff);
      const rxPos = ox * cosY - oz * sinY;
      const rzPos = ox * sinY + oz * cosY;
      const card = new T.Mesh(geoCache.leafCard, leafMat);
      if (leafDepthMat) card.customDepthMaterial = leafDepthMat;
      card.scale.set(sz * s, sz * s, 1);
      card.position.set(x + rxPos * s, oy * s, z + rzPos * s);
      card.rotation.order = "YXZ";
      card.rotation.y = ry + yawOff;
      card.rotation.x = rx;
      card.castShadow = i < 4;
      card.receiveShadow = true;
      parent.add(card);
    }
  }

  // =========================================================================
  // 3. 3D PROJECTING ARCHITECTURAL RELIEF (BALCONIES, CORNICES & MULLION FINS!)
  // =========================================================================
  function addArchitecturalExtrusions3D(parent, px, pz, pw, pd, pH, opts = {}) {
    const T = window.THREE;
    ensureSharedModels();
    const arch = opts.arch || "swiss_alpine";
    const cx = px + pw * 0.5;
    const cz = pz + pd * 0.5;
    const frontZ = pz + pd;
    const backZ = pz;

    if (arch === "paris_haussmann" || arch === "mediterranean_eixample") {
      // Authentic Continuous 3D Stone Balcony Slabs + Wrought-Iron Railings projecting out over the boulevard!
      const stoneMat = getMat(arch === "paris_haussmann" ? "#dfd8c5" : "#d8c8b0", { rough: 0.78 });
      const ironMat = getMat("#222933", { rough: 0.45, metal: 0.72 });
      const levels = pH >= 140 ? [pH * 0.42, pH * 0.76] : [pH * 0.56];
      for (const by of levels) {
        if (by < 48 || by > pH - 14) continue;
        for (const [bz, dir] of [[frontZ + 2.4, 1], [backZ - 2.4, -1]]) {
          const slab = new T.Mesh(geoCache.box, stoneMat);
          slab.scale.set(pw - 8, 2.6, 5.2);
          slab.position.set(cx, by, bz);
          slab.castShadow = false; slab.receiveShadow = true;
          parent.add(slab);
          const railTop = new T.Mesh(geoCache.box, ironMat);
          railTop.scale.set(pw - 10, 1.4, 1.4);
          railTop.position.set(cx, by + 7.2, bz + dir * 2.0);
          parent.add(railTop);
          const railMid = new T.Mesh(geoCache.box, ironMat);
          railMid.scale.set(pw - 10, 5.8, 0.8);
          railMid.position.set(cx, by + 4.0, bz + dir * 2.0);
          parent.add(railMid);
        }
      }
      // Projecting Upper Crown Stone Cornice
      const cornice = new T.Mesh(geoCache.box, stoneMat);
      cornice.scale.set(pw + 5.5, 4.2, pd + 5.5);
      cornice.position.set(cx, pH - 2, cz);
      cornice.castShadow = false;
      parent.add(cornice);
    } else if (arch === "swiss_alpine" || arch === "nordic_europe") {
      // Projecting Classical Stone Floor Belt Course + Roofline Cornice Ledge
      const trimMat = getMat("#d6d0c4", { rough: 0.76 });
      if (pH >= 96) {
        const belt = new T.Mesh(geoCache.box, trimMat);
        belt.scale.set(pw + 3.2, 2.8, pd + 3.2);
        belt.position.set(cx, pH * 0.58, cz);
        parent.add(belt);
      }
    } else if ((arch === "north_american_metro" || arch === "east_asia_metro") && pH >= 130 && pw >= 60) {
      // Sculptural Vertical Curtain-Wall Architectural Pilasters / Fins casting crisp oblique raking shadows!
      const finMat = getMat(arch === "north_american_metro" ? "#9ca3af" : "#cbd5e1", { rough: 0.35, metal: 0.65 });
      const nFins = Math.min(5, Math.max(2, Math.floor(pw / 34)));
      for (let fi = 1; fi <= nFins; fi++) {
        const fx = px + (fi / (nFins + 1)) * pw;
        const fin = new T.Mesh(geoCache.box, finMat);
        fin.scale.set(2.4, pH - 36, 3.2);
        fin.position.set(fx, 36 + (pH - 36) * 0.5, frontZ + 1.4);
        fin.castShadow = true;
        parent.add(fin);
      }
    }
  }

  // =========================================================================
  // 4. ORNATE VOLUMETRIC STREETLAMPS (POLY HAVEN CC0 .GLTF!) & STREET FURNITURE
  // =========================================================================
  function buildOrnateStreetlamp3D(parent, x, z, isNight, arch = "swiss_alpine") {
    const T = window.THREE;
    ensureSharedModels();
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    const lampTpl = Assets && Assets.getModelTemplate("street_lamp");
    if (lampTpl && lampTpl.scene) {
      const lampClone = lampTpl.scene.clone(true);
      lampClone.position.set(x, 0, z);
      parent.add(lampClone);
      if (isNight) {
        const bulbMat = getMat("#fff8d6", { emissive: "#fde047", ei: 2.9, rough: 0.12 });
        const bulb = new T.Mesh(geoCache.sphere, bulbMat);
        bulb.scale.set(6.5, 8.0, 6.5);
        bulb.position.set(x, 65, z);
        parent.add(bulb);
        const cone = new T.Mesh(geoCache.cone, getMat("#fde68a", { emissive: "#fbbf24", ei: 0.9, op: 0.10, add: true }));
        cone.scale.set(48, 64, 48);
        cone.position.set(x, 34, z);
        parent.add(cone);
        const pool = new T.Mesh(geoCache.leafCard, getGlowHaloMaterial("#fde68a", 0.34));
        pool.rotation.x = -Math.PI * 0.5;
        pool.scale.set(92, 92, 1);
        pool.position.set(x, 1.0, z);
        parent.add(pool);
      }
      return;
    }
    const poleMat = getMat(arch === "paris_haussmann" ? "#263b32" : "#2d3748", { rough: 0.38, metal: 0.78 });
    // Cast-iron fluted base pedestal + slender tall mast + graceful cantilevered arm
    const base = new T.Mesh(geoCache.cyl8, poleMat);
    base.scale.set(6.5, 14, 6.5); base.position.set(x, 7, z); base.castShadow = true; parent.add(base);
    const pole = new T.Mesh(geoCache.cyl8, poleMat);
    pole.scale.set(2.8, 66, 2.8); pole.position.set(x, 40, z); pole.castShadow = true; parent.add(pole);
    const arm = new T.Mesh(geoCache.box, poleMat);
    arm.scale.set(2.4, 2.4, 16); arm.position.set(x, 72, z + 7); parent.add(arm);
    const cap = new T.Mesh(geoCache.cone, poleMat);
    cap.scale.set(11, 5, 11); cap.position.set(x, 74, z + 14); parent.add(cap);

    // Warm Sodium / LED Luminaire Globe (triggers subtle HDR Bloom at Dusk/Night!)
    const bulbMat = getMat("#fff8d6", { emissive: "#fde047", ei: isNight ? 2.8 : 0.25, rough: 0.15 });
    const bulb = new T.Mesh(geoCache.sphere, bulbMat);
    bulb.scale.set(8.5, 8.5, 8.5);
    bulb.position.set(x, 69.5, z + 14);
    parent.add(bulb);

    // Volumetric Dusk/Night Atmospheric Light Halo Cone + Soft Ground Light Pool!
    if (isNight) {
      const cone = new T.Mesh(geoCache.cone, getMat("#fde68a", { emissive: "#fbbf24", ei: 0.9, op: 0.11, add: true }));
      cone.scale.set(48, 66, 48);
      cone.position.set(x, 36, z + 14);
      parent.add(cone);
      const pool = new T.Mesh(geoCache.leafCard, getGlowHaloMaterial("#fde68a", 0.34));
      pool.rotation.x = -Math.PI * 0.5;
      pool.scale.set(92, 92, 1);
      pool.position.set(x, 1.0, z + 14);
      parent.add(pool);
    }
  }

  function getJpBladeSignMat(label, bgCol, fgCol, isNight) {
    const T = window.THREE;
    const key = `jpblade_${label}_${bgCol}_${isNight ? "N" : "D"}`;
    if (matCache.has(key)) return matCache.get(key);
    const c = document.createElement("canvas");
    c.width = 64; c.height = 192;
    const g = c.getContext("2d");
    g.fillStyle = bgCol || "#dc2626";
    g.fillRect(0, 0, 64, 192);
    g.strokeStyle = "#ffffff"; g.lineWidth = 4; g.strokeRect(4, 4, 56, 184);
    g.fillStyle = fgCol || "#ffffff";
    g.font = '900 32px "Hiragino Sans", "PingFang SC", sans-serif';
    g.textAlign = "center"; g.textBaseline = "middle";
    const chars = Array.from(label || "喫茶");
    chars.forEach((ch, idx) => g.fillText(ch, 32, 36 + idx * 42));
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({
      map: tex,
      emissive: new T.Color("#ffffff"),
      emissiveMap: tex,
      emissiveIntensity: isNight ? 1.45 : 0.35,
      roughness: 0.28,
      metalness: 0.15
    });
    matCache.set(key, mat);
    return mat;
  }

  function addStreetFurniture3D(parent, ox, oz, arch, isNight, isTokyoArea = false, zone = null, regionId = "") {
    const T = window.THREE;
    ensureSharedModels();
    const country = (zone && zone.country) || "";
    const isLondon = country === "GB" || regionId === "city_28" || /LONDON/i.test((zone && zone.name) || "");
    const isChina = country === "CN" || country === "HK" || regionId === "city_24";

    // 1. Real Photorealistic Poly Haven Cast-Iron Boulevard Streetlamps (with volumetric cones at Dusk/Night!)
    for (const lx of [ox + 260, ox + 492, ox + 845, ox + 1090]) {
      buildOrnateStreetlamp3D(parent, lx, oz + 308, isNight, arch);
    }

    // 1b. Real Photorealistic Poly Haven Painted Wooden Boulevard Park Benches!
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    const benchTpl = Assets && Assets.getModelTemplate("park_bench");
    if (benchTpl && benchTpl.scene) {
      for (const bx of [ox + 412, ox + 935]) {
        const bClone = benchTpl.scene.clone(true);
        bClone.position.set(bx, 0, oz + 296);
        parent.add(bClone);
      }
    }

    // 2. Authentic Sidewalk Bistro Café Tables & Striped Umbrellas along European Boulevards!
    if (arch === "paris_haussmann" || arch === "mediterranean_eixample" || arch === "swiss_alpine" || arch === "nordic_europe") {
      const umbCol = arch === "paris_haussmann" ? "#991b1b" : arch === "mediterranean_eixample" ? "#c2410c" : "#1e40af";
      const tableMat = getMat("#e8e2d5", { rough: 0.45 });
      const ironMat = getMat("#1e293b", { metal: 0.72, rough: 0.4 });
      for (const cx of [ox + 185, ox + 345]) {
        const cz = oz + 292;
        const post = new T.Mesh(geoCache.cyl8, ironMat);
        post.scale.set(1.8, 36, 1.8); post.position.set(cx, 18, cz); parent.add(post);
        const tbl = new T.Mesh(geoCache.cyl12, tableMat);
        tbl.scale.set(18, 2.2, 18); tbl.position.set(cx, 15, cz); tbl.castShadow = true; parent.add(tbl);
        const umb = new T.Mesh(geoCache.cone, getMat(umbCol, { rough: 0.72 }));
        umb.scale.set(42, 11, 42); umb.position.set(cx, 38, cz); umb.castShadow = true; parent.add(umb);
        for (const chx of [-12, 12]) {
          const ch = new T.Mesh(geoCache.box, ironMat);
          ch.scale.set(7, 10, 7); ch.position.set(cx + chx, 5, cz + 2); ch.castShadow = true; parent.add(ch);
        }
      }
    }

    // 3. Google Street View City-Signature Iconic Sidewalk Landmarks & Furniture!
    if (isLondon) {
      // Iconic Glossy Crimson London K6 Telephone Box + Underground Roundel Totem!
      const k6Red = getMat("#dc241f", { rough: 0.24, metal: 0.35 });
      const k6Glass = getMat(isNight ? "#fef08a" : "#1e293b", { rough: 0.12, metal: 0.65, emissive: isNight ? "#f59e0b" : null, ei: 0.85 });
      for (const kx of [ox + 455, ox + 995]) {
        const box = new T.Mesh(geoCache.box, k6Red); box.scale.set(15, 36, 15); box.position.set(kx, 18, oz + 306); box.castShadow = true; parent.add(box);
        const pane = new T.Mesh(geoCache.box, k6Glass); pane.scale.set(11, 22, 15.8); pane.position.set(kx, 21, oz + 306); parent.add(pane);
        const dome = new T.Mesh(geoCache.sphere, k6Red); dome.scale.set(15.5, 7, 15.5); dome.position.set(kx, 37, oz + 306); parent.add(dome);
      }
    } else if (arch === "paris_haussmann") {
      // Iconic Forest-Green Parisian "Colonne Morris" Advertising Column with Scalloped Dome!
      const morGreen = getMat("#1c4034", { rough: 0.42, metal: 0.55 });
      const posterDrum = getMat("#e8dfc8", { rough: 0.65, emissive: isNight ? "#fef3c7" : null, ei: 0.35 });
      for (const mx of [ox + 455, ox + 995]) {
        const base = new T.Mesh(geoCache.cyl12, morGreen); base.scale.set(18, 12, 18); base.position.set(mx, 6, oz + 306); base.castShadow = true; parent.add(base);
        const drum = new T.Mesh(geoCache.cyl12, posterDrum); drum.scale.set(15, 34, 15); drum.position.set(mx, 29, oz + 306); drum.castShadow = true; parent.add(drum);
        const cap = new T.Mesh(geoCache.cone, morGreen); cap.scale.set(22, 16, 22); cap.position.set(mx, 54, oz + 306); cap.castShadow = true; parent.add(cap);
      }
    } else if (arch === "swiss_alpine") {
      // Authentic Carved Limestone Swiss Street Fountain (Brunnen) + Iconic Swiss Post Yellow Mailbox!
      const stoneF = getMat("#b8b2a6", { rough: 0.84 });
      const waterF = getMat("#0ea5e9", { rough: 0.14, metal: 0.35 });
      const fx = ox + 1005, fz = oz + 300;
      const basin = new T.Mesh(geoCache.box, stoneF); basin.scale.set(28, 12, 18); basin.position.set(fx, 6, fz); basin.castShadow = true; parent.add(basin);
      const wat = new T.Mesh(geoCache.box, waterF); wat.scale.set(22, 1.5, 12); wat.position.set(fx, 11.6, fz); parent.add(wat);
      const col = new T.Mesh(geoCache.cyl8, stoneF); col.scale.set(6, 30, 6); col.position.set(fx - 10, 15, fz); col.castShadow = true; parent.add(col);
      // Iconic Yellow Swiss Post Letterbox
      const mbPost = new T.Mesh(geoCache.cyl8, getMat("#334155", { metal: 0.7 })); mbPost.scale.set(2.2, 18, 2.2); mbPost.position.set(ox + 455, 9, oz + 318); parent.add(mbPost);
      const mbBox = new T.Mesh(geoCache.box, getMat("#ffcc00", { rough: 0.32, metal: 0.25 })); mbBox.scale.set(10, 13, 8); mbBox.position.set(ox + 455, 22, oz + 318); mbBox.castShadow = true; parent.add(mbBox);
    }

    if (isTokyoArea || arch === "east_asia_metro") {
      const vMat = getVendingMachineMat(isNight);
      const sideMat = getMat("#cbd5e1", { rough: 0.35, metal: 0.45 });
      for (const vx of [ox + 210, ox + 1020]) {
        const vm = new T.Mesh(geoCache.box, [sideMat, sideMat, sideMat, sideMat, vMat, sideMat]);
        vm.scale.set(22, 34, 15);
        vm.position.set(vx, 17, oz + 290);
        vm.castShadow = true; vm.receiveShadow = true;
        parent.add(vm);
      }
      if (isTokyoArea) {
        // Iconic Projecting Vertical Glowing Japanese Kanji Blade Signs (突き出し看板)!
        const jpSpecs = [["ラーメン", "#dc2626", "#fef08a"], ["喫茶店", "#0284c7", "#ffffff"], ["居酒屋", "#f59e0b", "#111827"], ["薬局", "#16a34a", "#ffffff"]];
        jpSpecs.forEach(([txt, bg, fg], idx) => {
          const sx = ox + (idx < 2 ? 145 + idx * 170 : 880 + (idx - 2) * 165);
          const sMat = getJpBladeSignMat(txt, bg, fg, isNight);
          const sign = new T.Mesh(geoCache.box, [sMat, sMat, sideMat, sideMat, sMat, sMat]);
          sign.scale.set(3.5, 42, 13);
          sign.position.set(sx, 78, oz + 280);
          parent.add(sign);
        });
      } else if (isChina) {
        // Glowing Traditional Red-Gold Boulevard Lanterns (Shanghai / Beijing / Hangzhou / HK)!
        const lanMat = getMat("#dc2626", { emissive: "#ef4444", ei: isNight ? 2.2 : 0.45, rough: 0.4 });
        const goldCap = getMat("#facc15", { metal: 0.65, rough: 0.3 });
        for (const lx of [ox + 260, ox + 492, ox + 845, ox + 1090]) {
          const lan = new T.Mesh(geoCache.sphere, lanMat); lan.scale.set(9.5, 12, 9.5); lan.position.set(lx, 54, oz + 314); parent.add(lan);
          const cap = new T.Mesh(geoCache.cyl8, goldCap); cap.scale.set(5, 2.5, 5); cap.position.set(lx, 60.5, oz + 314); parent.add(cap);
        }
      }
    } else if (arch === "north_american_metro") {
      const hydMat = getMat("#b91c1c", { rough: 0.38, metal: 0.55 });
      for (const hx of [ox + 455, ox + 880]) {
        const body = new T.Mesh(geoCache.cyl8, hydMat);
        body.scale.set(6.5, 16, 6.5); body.position.set(hx, 8, oz + 322); body.castShadow = true; parent.add(body);
        const cap = new T.Mesh(geoCache.sphere, hydMat);
        cap.scale.set(7.2, 5.5, 7.2); cap.position.set(hx, 16.5, oz + 322); parent.add(cap);
      }
      // Iconic Classic NYC Dark-Green Subway Entrance Globe-Lamp Post!
      const gPost = new T.Mesh(geoCache.cyl8, getMat("#14532d", { metal: 0.65, rough: 0.35 }));
      gPost.scale.set(3.2, 42, 3.2); gPost.position.set(ox + 995, 21, oz + 312); gPost.castShadow = true; parent.add(gPost);
      const gGlobe = new T.Mesh(geoCache.sphere, getMat("#dcfce7", { emissive: "#4ade80", ei: isNight ? 2.4 : 0.55, rough: 0.15 }));
      gGlobe.scale.set(10, 10, 10); gGlobe.position.set(ox + 995, 45, oz + 312); parent.add(gGlobe);
    }

    // 4. Sleek Charcoal Steel Sidewalk Safety Bollards near Crosswalks
    const bolMat = getMat("#334155", { rough: 0.35, metal: 0.78 });
    const refMat = getMat("#f8fafc", { emissive: isNight ? "#e2e8f0" : null, ei: 0.6 });
    for (const bx of [ox + 472, ox + 486, ox + 834, ox + 848]) {
      const b = new T.Mesh(geoCache.cyl8, bolMat);
      b.scale.set(3.0, 14, 3.0); b.position.set(bx, 7, oz + 325); b.castShadow = true; parent.add(b);
      const r = new T.Mesh(geoCache.cyl8, refMat);
      r.scale.set(3.2, 2.0, 3.2); r.position.set(bx, 11.5, oz + 325); parent.add(r);
    }
  }

  // =========================================================================
  // 5. HDR BLOOM 3D COMBAT SLASH ARCS (MAKES EVERY COMBO POP LIKE A 3A RPG!)
  // =========================================================================
  function createSlashArcMesh3D() {
    const T = window.THREE;
    ensureSharedModels();
    const m = new T.Mesh(
      geoCache.slashArc,
      new T.MeshBasicMaterial({
        color: new T.Color("#38bdf8"),
        transparent: true,
        opacity: 0.88,
        blending: T.AdditiveBlending,
        depthWrite: false,
        side: T.DoubleSide
      })
    );
    m.visible = false;
    return m;
  }

  // =========================================================================
  // 6. REALISTIC SCULPTED 3D RIDGED-MULTIFRACTAL ALPINE MOUNTAINS!
  //    (Physically-inspired glacial arêtes, cirques, rock strata normal maps,
  //     slope-driven exposed granite cliffs, natural snowfields & foothill pines — ZERO fake cones!)
  // =========================================================================
  let mountainNormalTex = null;

  function getMountainRockNormalMap() {
    const T = window.THREE;
    if (mountainNormalTex) return mountainNormalTex;
    const sz = 256;
    const hC = document.createElement("canvas");
    hC.width = sz; hC.height = sz;
    const g = hC.getContext("2d");
    g.fillStyle = "#808080";
    g.fillRect(0, 0, sz, sz);
    // Layered Alpine metamorphic rock strata + scree fracture noise
    for (let y = 0; y < sz; y += 3) {
      const wave = Math.sin(y * 0.24) * 28 + Math.cos(y * 0.61) * 14;
      const v = Math.max(20, Math.min(235, Math.round(128 + wave)));
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(0, y, sz, 3);
    }
    for (let i = 0; i < 1600; i++) {
      const x = (i * 97) % sz, y = (i * 53) % sz;
      const v = i % 2 === 0 ? 190 : 62;
      g.fillStyle = `rgba(${v},${v},${v},0.32)`;
      g.fillRect(x, y, 2 + (i % 6), 1 + (i % 3));
    }
    // Convert heightmap to tangent-space RGB normal map via 3x3 Sobel
    const src = g.getImageData(0, 0, sz, sz).data;
    const outC = document.createElement("canvas");
    outC.width = sz; outC.height = sz;
    const oCtx = outC.getContext("2d");
    const outImg = oCtx.createImageData(sz, sz);
    const dst = outImg.data;
    const sample = (x, y) => src[(((y + sz) % sz) * sz + ((x + sz) % sz)) * 4] / 255;
    for (let y = 0; y < sz; y++) {
      for (let x = 0; x < sz; x++) {
        const tl = sample(x - 1, y - 1), tc = sample(x, y - 1), tr = sample(x + 1, y - 1);
        const ml = sample(x - 1, y),                             mr = sample(x + 1, y);
        const bl = sample(x - 1, y + 1), bc = sample(x, y + 1), br = sample(x + 1, y + 1);
        const dx = (tr + 2 * mr + br - (tl + 2 * ml + bl)) * 2.6;
        const dy = (bl + 2 * bc + br - (tl + 2 * tc + tr)) * 2.6;
        const inv = 1 / Math.hypot(dx, dy, 1.0);
        const idx = (y * sz + x) * 4;
        dst[idx]     = Math.round((-dx * inv * 0.5 + 0.5) * 255);
        dst[idx + 1] = Math.round((dy * inv * 0.5 + 0.5) * 255);
        dst[idx + 2] = Math.round((inv * 0.5 + 0.5) * 255);
        dst[idx + 3] = 255;
      }
    }
    oCtx.putImageData(outImg, 0, 0);
    mountainNormalTex = new T.CanvasTexture(outC);
    mountainNormalTex.wrapS = T.RepeatWrapping;
    mountainNormalTex.wrapT = T.RepeatWrapping;
    mountainNormalTex.repeat.set(5, 5);
    return mountainNormalTex;
  }

  function hash2D(ix, iz, seed) {
    let n = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 1442695041);
    n = (n ^ (n >>> 13)) * 1274126177;
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function valueNoise2D(x, z, seed) {
    const ix = Math.floor(x), iz = Math.floor(z);
    const fx = x - ix, fz = z - iz;
    const ux = fx * fx * (3 - 2 * fx);
    const uz = fz * fz * (3 - 2 * fz);
    const a = hash2D(ix, iz, seed), b = hash2D(ix + 1, iz, seed);
    const c = hash2D(ix, iz + 1, seed), d = hash2D(ix + 1, iz + 1, seed);
    return (a + (b - a) * ux) + ((c + (d - c) * ux) - (a + (b - a) * ux)) * uz;
  }

  function ridgedFbm2D(x, z, seed, octaves = 5) {
    let sum = 0, amp = 0.54, freq = 1.0, weight = 1.0, norm = 0;
    for (let o = 0; o < octaves; o++) {
      let n = valueNoise2D(x * freq, z * freq, seed + o * 101) * 2.0 - 1.0;
      n = 1.0 - Math.abs(n);
      n = n * n * weight;
      weight = Math.max(0.18, Math.min(1.0, n * 1.65));
      sum += n * amp;
      norm += amp;
      freq *= 2.12;
      amp *= 0.48;
    }
    return sum / Math.max(0.001, norm);
  }

  function fbm2D(x, z, seed, octaves = 4) {
    let sum = 0, amp = 0.5, freq = 1.0, norm = 0;
    for (let o = 0; o < octaves; o++) {
      sum += valueNoise2D(x * freq, z * freq, seed + o * 73) * amp;
      norm += amp;
      freq *= 2.05;
      amp *= 0.5;
    }
    return sum / Math.max(0.001, norm);
  }

  function buildRealisticMountain3D(parent, opts = {}) {
    const T = window.THREE;
    ensureSharedModels();
    const wx = opts.wx || 0;
    const wz = opts.wz || 0;
    const baseY = opts.baseY || 0;
    const baseW = Math.max(160, opts.baseW || 520);
    const baseD = Math.max(120, opts.baseD || 420);
    const peakH = Math.max(110, opts.peakH || 360);
    const style = String(opts.style || "alpine").toLowerCase();
    const seed = Math.abs(Math.round(opts.seed || (wx * 0.37 + wz * 0.61 + peakH * 1.3))) | 1;
    const segs = opts.segs || 40;

    const isMatterhorn = style === "matterhorn";
    const isJura = style === "jura" || style === "uetliberg";
    const isBayHills = style === "bay_hills" || style === "mission_peak";
    const isBayRedwood = style === "bay_redwood";
    const isYan = style === "yan_mountain" || style === "great_wall";
    const isSnowy = !opts.noSnow && !isJura && !isBayHills && !isBayRedwood && !isYan;

    // Realistic Geological Aspect Ratio: Even the Matterhorn is ~0.85 height-to-width, NEVER a thin 3:1 icicle needle!
    const footSpan = Math.min(baseW, baseD) * 0.65 + Math.max(baseW, baseD) * 0.35;
    const maxNaturalH = footSpan * (isMatterhorn ? 0.88 : isJura || isBayHills ? 0.44 : isYan ? 0.68 : 0.74);
    const effPeakH = Math.max(95, Math.min(peakH, maxNaturalH));

    // Footprints extend organically slightly wider while outer edge sinks cleanly BELOW ground (zero rectangular apron!)
    const meshW = baseW * 1.28;
    const meshD = baseD * 1.22;
    const geo = new T.PlaneGeometry(meshW, meshD, segs, segs);
    geo.rotateX(-Math.PI * 0.5);

    const pos = geo.attributes.position;
    const vCount = pos.count;

    // Multi-peak Alpine Massif Lobes (broad majestic geological shoulders + sharp glacial arête ridges!)
    const lobes = isMatterhorn
      ? [
          { cx: 0.03, cz: -0.04, rx: 0.74, rz: 0.72, h: 1.00, sharp: 1.12 },
          { cx: -0.34, cz: 0.14, rx: 0.54, rz: 0.50, h: 0.64, sharp: 0.96 },
          { cx: 0.34, cz: 0.12, rx: 0.52, rz: 0.50, h: 0.58, sharp: 1.00 },
          { cx: -0.06, cz: -0.30, rx: 0.52, rz: 0.46, h: 0.70, sharp: 1.05 }
        ]
      : [
          { cx: ((seed % 5) - 2) * 0.05, cz: (((seed >> 2) % 5) - 2) * 0.04, rx: 0.78, rz: 0.74, h: 1.00, sharp: isJura || isBayHills ? 0.72 : 0.95 },
          { cx: -0.36, cz: 0.10, rx: 0.58, rz: 0.56, h: 0.74, sharp: isJura || isBayHills ? 0.70 : 0.92 },
          { cx: 0.35, cz: -0.08, rx: 0.56, rz: 0.56, h: 0.68, sharp: isJura || isBayHills ? 0.72 : 0.94 },
          { cx: 0.06, cz: 0.30, rx: 0.54, rz: 0.48, h: 0.52, sharp: 0.85 }
        ];

    let maxY = 1;
    let summitLocalX = 0, summitLocalZ = 0;
    const rawH = new Float32Array(vCount);

    for (let i = 0; i < vCount; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const nx = lx / (meshW * 0.5); // -1..1
      const nz = lz / (meshD * 0.5); // -1..1

      // Domain warp breaks geometric ellipses into natural tectonic mountain footprints!
      const warpX = (fbm2D(nx * 2.2 + 4.1, nz * 2.2 + 1.7, seed, 3) - 0.5) * 0.34;
      const warpZ = (fbm2D(nx * 2.2 - 2.3, nz * 2.2 + 5.9, seed + 17, 3) - 0.5) * 0.34;
      const wxN = nx + warpX;
      const wzN = nz + warpZ;

      // Soft perimeter fade sinks outer boundary cleanly BELOW the terrain floor (eliminates ALL rectangular aprons!)
      const edgeDist = Math.max(Math.abs(nx), Math.abs(nz));
      const borderFade = Math.max(0, Math.min(1, (0.98 - edgeDist) / 0.28));
      const borderSmooth = borderFade * borderFade * (3 - 2 * borderFade);

      let baseElev = 0;
      for (const lb of lobes) {
        const dx = (wxN - lb.cx) / lb.rx;
        const dz = (wzN - lb.cz) / lb.rz;
        const d = Math.hypot(dx, dz);
        if (d < 1.05) {
          const t = Math.max(0, 1.0 - d / 1.05);
          const profile = Math.pow(t, lb.sharp) * (0.58 + 0.42 * t);
          baseElev = Math.max(baseElev, profile * lb.h);
        }
      }

      // Carve authentic knife-edge arêtes, glacial cirques & rock couloirs with 5-octave Ridged Multifractal noise!
      const ridge = ridgedFbm2D(nx * 2.9 + 3.2, nz * 2.9 - 1.4, seed + 31, 5);
      const fineCrag = ridgedFbm2D(nx * 6.8 - 1.1, nz * 6.8 + 2.8, seed + 89, 3);
      const ang = Math.atan2(wzN, wxN);
      const areteCount = isMatterhorn ? 4 : 5;
      const arete = 0.5 + 0.5 * Math.cos(ang * areteCount + (seed % 7) * 0.6 + ridge * 1.4);

      const ridgeAmp = isJura || isBayHills ? 0.24 : 0.42;
      const modulated = baseElev * (1.0 - ridgeAmp + ridgeAmp * (ridge * 0.72 + arete * 0.28) + (fineCrag - 0.5) * 0.14);
      const finalY = Math.max(0, modulated * borderSmooth * effPeakH);

      pos.setY(i, finalY);
      rawH[i] = finalY;
      if (finalY > maxY) {
        maxY = finalY;
        summitLocalX = lx;
        summitLocalZ = lz;
      }
    }

    // Re-normalize peak height cleanly and tuck flat zero-height outer margin -4.5 units UNDER the valley floor!
    const normScale = maxY > 5 ? (effPeakH / maxY) : 1.0;
    for (let i = 0; i < vCount; i++) {
      const yVal = rawH[i] * normScale;
      const sink = yVal < 6.0 ? (1.0 - yVal / 6.0) * 5.0 : 0.0;
      pos.setY(i, yVal - sink);
      rawH[i] = yVal;
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();

    // Physically-Driven Slope + Elevation + Aspect Vertex Coloring (CONVERTED TO LINEAR HDR SPACE for Three.js r128!)
    const norm = geo.attributes.normal;
    const colors = new Float32Array(vCount * 3);
    const mkLinCol = (hex) => {
      const c = new T.Color(hex);
      if (c.convertSRGBToLinear) c.convertSRGBToLinear();
      return c;
    };
    const isSnowBase = Boolean(opts.isSnowBase);
    const colValley     = mkLinCol(isSnowBase ? "#dce8f2" : isBayHills ? "#6d7d4d" : isYan ? "#365332" : "#556e41");
    const colForest     = mkLinCol(isSnowBase ? "#b8cbd9" : isBayHills ? "#596a3a" : isBayRedwood ? "#243e22" : isYan ? "#284727" : "#2f4a28");
    const colMeadow     = mkLinCol(isSnowBase ? "#d0dfec" : isBayHills ? "#8f854e" : "#536e3d");
    const colScree      = mkLinCol(isBayHills ? "#7c7263" : "#5f646b");
    const colRock       = mkLinCol(isJura ? "#6e7270" : isBayHills ? "#72675a" : "#444a54");
    const colDarkCliff  = mkLinCol("#2b313a");
    const colSnow       = mkLinCol("#f2f7fc");
    const colShadowSnow = mkLinCol("#c5d9eb");
    const tmpCol = new T.Color();

    for (let i = 0; i < vCount; i++) {
      const y = rawH[i];
      const hFrac = y / Math.max(1, effPeakH);
      const ny = norm.getY(i); // 1.0 = flat horizontal, 0.0 = vertical cliff wall!
      const nxN = norm.getX(i);
      const lx = pos.getX(i), lz = pos.getZ(i);
      const patchNoise = fbm2D(lx * 0.014, lz * 0.014, seed + 211, 3);

      // 1. Base biome transition: Valley meadow -> Alpine spruce forest / scree -> Weathered dark granite rock
      if (hFrac < 0.07) {
        tmpCol.copy(colValley);
      } else if (hFrac < 0.28) {
        const u = (hFrac - 0.07) / 0.21;
        tmpCol.copy(colValley).lerp(patchNoise > 0.52 ? colMeadow : colForest, u);
      } else if (hFrac < 0.48) {
        const u = (hFrac - 0.28) / 0.20;
        tmpCol.copy(colForest).lerp(colScree, u);
        if (ny < 0.80) tmpCol.lerp(colRock, Math.min(1, (0.80 - ny) * 3.5));
      } else {
        tmpCol.copy(colRock);
      }

      // 2. Steep Alpine cliff walls expose rugged dark stratified granite/slate rock (snow slides off sheer rock!)
      if (ny < 0.72 && hFrac > 0.08) {
        const cliffMix = Math.min(1, (0.72 - ny) * 3.6);
        tmpCol.lerp(patchNoise > 0.48 ? colRock : colDarkCliff, cliffMix);
      }

      // 3. Natural Glacial Snowfields & Wind-Carved Snowy Arêtes contrasting starkly against dark granite cliffs!
      if (isSnowy) {
        const snowLine = (isSnowBase ? 0.14 : 0.36) + (patchNoise - 0.5) * 0.14 + (nxN > 0 ? 0.05 : -0.04);
        const altFactor = Math.max(0, Math.min(1, (hFrac - snowLine) / 0.22));
        // Gentle ridges, saddles & high summits hold bright snow; steep rock walls stay dramatic dark granite!
        const slopeHold = Math.max(0, Math.min(1, (ny - (0.56 - hFrac * 0.16)) / 0.22));
        const snowWeight = Math.max(0, Math.min(1, altFactor * (0.14 + 0.86 * slopeHold)));
        if (snowWeight > 0.02) {
          const targetSnow = nxN < -0.15 ? colShadowSnow : colSnow;
          tmpCol.lerp(targetSnow, snowWeight);
        }
      } else if (isJura && hFrac > 0.56 && ny < 0.72) {
        tmpCol.lerp(colScree, 0.45);
      }

      colors[i * 3] = tmpCol.r;
      colors[i * 3 + 1] = tmpCol.g;
      colors[i * 3 + 2] = tmpCol.b;
    }
    geo.setAttribute("color", new T.BufferAttribute(colors, 3));

    const mtnMat = new T.MeshStandardMaterial({
      vertexColors: true,
      normalMap: getMountainRockNormalMap(),
      normalScale: new T.Vector2(1.15, 1.15),
      roughness: 0.90,
      metalness: 0.03
    });

    const mesh = new T.Mesh(geo, mtnMat);
    mesh.position.set(wx, baseY, wz);
    mesh.castShadow = opts.castShadow !== false;
    mesh.receiveShadow = true;
    parent.add(mesh);

    // Scatter organic Alpine spruce trees on lower green mountain foothills!
    if (!opts.skipTrees && baseW >= 240 && !isBayHills) {
      const treeCount = Math.min(8, Math.max(3, Math.floor(baseW / 120)));
      for (let ti = 0; ti < treeCount; ti++) {
        const ang = (ti / treeCount) * Math.PI * 2 + (seed % 7) * 0.5;
        const rad = 0.52 + ((ti * 19 + seed) % 10) * 0.02;
        const tx = wx + Math.cos(ang) * meshW * 0.40 * rad;
        const tz = wz + Math.sin(ang) * meshD * 0.40 * rad;
        buildBotanicalTree3D(parent, tx, tz, { isPine: true, scale: 0.85 + (ti % 3) * 0.14, variant: "forest" });
      }
    }

    // Authentic Iconic Summit Structures (e.g. Uetliberg Lookout Tower / Sphinx Observatory / Mission Peak Pole!)
    if (opts.observatory) {
      const sx = wx + summitLocalX, sz = wz + summitLocalZ, sy = baseY + effPeakH - 6;
      const obs = new T.Mesh(geoCache.cyl8, getMat("#cbd5e1", { metal: 0.65, rough: 0.35 }));
      obs.scale.set(14, 52, 14); obs.position.set(sx, sy + 26, sz); obs.castShadow = true; parent.add(obs);
      const deck = new T.Mesh(geoCache.cyl12, getMat("#334155", { metal: 0.7 }));
      deck.scale.set(24, 7, 24); deck.position.set(sx, sy + 46, sz); parent.add(deck);
      const bcn = new T.Mesh(geoCache.sphere, getMat("#ef4444", { emissive: "#ef4444", ei: 2.2 }));
      bcn.scale.set(6, 6, 6); bcn.position.set(sx, sy + 56, sz); parent.add(bcn);
    } else if (opts.summitPole) {
      const sx = wx + summitLocalX, sz = wz + summitLocalZ, sy = baseY + effPeakH - 4;
      const pole = new T.Mesh(geoCache.cyl8, getMat("#64748b", { metal: 0.75, rough: 0.3 }));
      pole.scale.set(5, 36, 5); pole.position.set(sx, sy + 18, sz); pole.castShadow = true; parent.add(pole);
    }

    return mesh;
  }

  // =========================================================================
  // 7. SEAMLESS CONTINUOUS LOFTED 3D CURVED HIGHWAY RIBBON GEOMETRY!
  //    (Eliminates all jagged segment gaps & notches on Swiss S-curve & L-turn viaducts!)
  // =========================================================================
  function buildLoftedQuadStrip(ptsA, ptsB, uLens, vRepeat = 1, mat, cast = true, recv = true) {
    const T = window.THREE;
    const n = ptsA.length;
    const positions = new Float32Array(n * 2 * 3);
    const uvs = new Float32Array(n * 2 * 2);
    const indices = [];
    for (let i = 0; i < n; i++) {
      const a = ptsA[i], b = ptsB[i];
      positions[i * 6]     = a.x; positions[i * 6 + 1] = a.y; positions[i * 6 + 2] = a.z;
      positions[i * 6 + 3] = b.x; positions[i * 6 + 4] = b.y; positions[i * 6 + 5] = b.z;
      const u = uLens[i] * vRepeat;
      uvs[i * 4]     = u; uvs[i * 4 + 1] = 0;
      uvs[i * 4 + 2] = u; uvs[i * 4 + 3] = 1;
      if (i < n - 1) {
        const i0 = i * 2, i1 = i0 + 1, i2 = i0 + 2, i3 = i0 + 3;
        indices.push(i0, i1, i2, i1, i3, i2);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(positions, 3));
    geo.setAttribute("uv", new T.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const m = new T.Mesh(geo, mat);
    m.castShadow = cast;
    m.receiveShadow = recv;
    return m;
  }

  function buildCurvedHighwayRibbon3D(parent, clPts, deckThick, mats) {
    const T = window.THREE;
    if (!clPts || clPts.length < 2) return;
    const n = clPts.length;
    const uLens = new Float32Array(n);
    const rights = [];
    for (let i = 0; i < n; i++) {
      const pPrev = clPts[Math.max(0, i - 1)];
      const pNext = clPts[Math.min(n - 1, i + 1)];
      let tx = pNext.x - pPrev.x;
      let tz = pNext.z - pPrev.z;
      const len = Math.hypot(tx, tz) || 1;
      tx /= len; tz /= len;
      // Right-hand horizontal perpendicular vector in XZ plane: (tx, tz) -> (-tz, tx)
      rights.push({ x: -tz, z: tx });
      if (i > 0) {
        const d = Math.hypot(clPts[i].x - clPts[i - 1].x, clPts[i].z - clPts[i - 1].z, clPts[i].y - clPts[i - 1].y);
        uLens[i] = uLens[i - 1] + d;
      }
    }

    const offsetPts = (latOff, yOff) => clPts.map((p, i) => ({
      x: p.x + rights[i].x * (typeof latOff === "function" ? latOff(p) : latOff),
      y: p.y + yOff,
      z: p.z + rights[i].z * (typeof latOff === "function" ? latOff(p) : latOff)
    }));

    // 1. Seamless Continuous Top Motorway Asphalt Surface (arc-length continuous lane markings!)
    const topL = offsetPts((p) => -p.halfW, 0);
    const topR = offsetPts((p) => p.halfW, 0);
    const botL = offsetPts((p) => -p.halfW, -deckThick);
    const botR = offsetPts((p) => p.halfW, -deckThick);

    const uvScale = 1 / 256;
    parent.add(buildLoftedQuadStrip(topL, topR, uLens, uvScale, mats.topMat, false, true));
    // 2. Seamless Concrete Deck Underside & Left/Right Vertical Box-Girder Sides
    parent.add(buildLoftedQuadStrip(botR, botL, uLens, uvScale, mats.botMat, true, false));
    parent.add(buildLoftedQuadStrip(botL, topL, uLens, uvScale, mats.sideMat, true, true));
    parent.add(buildLoftedQuadStrip(topR, botR, uLens, uvScale, mats.sideMat, true, true));

    // 3. Seamless Continuous Left & Right Concrete Crash Barriers + Continuous Yellow Top Trim!
    const barH = 11, barW = 7;
    for (const side of [-1, 1]) {
      const outer = (p) => side * p.halfW;
      const inner = (p) => side * (p.halfW - barW);
      const bOutBot = offsetPts(outer, 0);
      const bOutTop = offsetPts(outer, barH);
      const bInBot  = offsetPts(inner, 0);
      const bInTop  = offsetPts(inner, barH);
      if (side < 0) {
        parent.add(buildLoftedQuadStrip(bOutBot, bOutTop, uLens, uvScale, mats.barrierMat, true, true));
        parent.add(buildLoftedQuadStrip(bInTop, bInBot, uLens, uvScale, mats.barrierMat, false, true));
        parent.add(buildLoftedQuadStrip(bOutTop, bInTop, uLens, uvScale, mats.trimMat, false, false));
      } else {
        parent.add(buildLoftedQuadStrip(bOutTop, bOutBot, uLens, uvScale, mats.barrierMat, true, true));
        parent.add(buildLoftedQuadStrip(bInBot, bInTop, uLens, uvScale, mats.barrierMat, false, true));
        parent.add(buildLoftedQuadStrip(bInTop, bOutTop, uLens, uvScale, mats.trimMat, false, false));
      }
    }
  }

  window.ZCR = window.ZCR || {};
  // Fast Analytic 3D Mountain Elevation Sampler matching buildRealisticMountain3D() — used for solid paraglider/player mountain collision & ridge lift!
  function sampleMountainHeightAt(wxQuery, wzQuery, opts = {}) {
    const wx = opts.wx || 0;
    const wz = opts.wz || 0;
    const baseY = opts.baseY || 0;
    const baseW = Math.max(160, opts.baseW || 520);
    const baseD = Math.max(120, opts.baseD || 420);
    const peakH = Math.max(110, opts.peakH || 360);
    const meshW = baseW * 1.28;
    const meshD = baseD * 1.22;
    const lx = wxQuery - wx;
    const lz = wzQuery - wz;
    const halfW = meshW * 0.5;
    const halfD = meshD * 0.5;
    if (Math.abs(lx) >= halfW || Math.abs(lz) >= halfD) return 0;

    const style = String(opts.style || "alpine").toLowerCase();
    const seed = Math.abs(Math.round(opts.seed || (wx * 0.37 + wz * 0.61 + peakH * 1.3))) | 1;
    const isMatterhorn = style === "matterhorn";
    const isJura = style === "jura" || style === "uetliberg";
    const isBayHills = style === "bay_hills" || style === "mission_peak";
    const isYan = style === "yan_mountain" || style === "great_wall";

    const footSpan = Math.min(baseW, baseD) * 0.65 + Math.max(baseW, baseD) * 0.35;
    const maxNaturalH = footSpan * (isMatterhorn ? 0.88 : isJura || isBayHills ? 0.44 : isYan ? 0.68 : 0.74);
    const effPeakH = Math.max(95, Math.min(peakH, maxNaturalH));

    const nx = lx / halfW;
    const nz = lz / halfD;
    const edgeDist = Math.max(Math.abs(nx), Math.abs(nz));
    const borderFade = Math.max(0, Math.min(1, (0.98 - edgeDist) / 0.28));
    if (borderFade <= 0.001) return 0;
    const borderSmooth = borderFade * borderFade * (3 - 2 * borderFade);

    const warpX = (fbm2D(nx * 2.2 + 4.1, nz * 2.2 + 1.7, seed, 3) - 0.5) * 0.34;
    const warpZ = (fbm2D(nx * 2.2 - 2.3, nz * 2.2 + 5.9, seed + 17, 3) - 0.5) * 0.34;
    const wxN = nx + warpX;
    const wzN = nz + warpZ;

    const lobes = isMatterhorn
      ? [
          { cx: 0.03, cz: -0.04, rx: 0.74, rz: 0.72, h: 1.00, sharp: 1.12 },
          { cx: -0.34, cz: 0.14, rx: 0.54, rz: 0.50, h: 0.64, sharp: 0.96 },
          { cx: 0.34, cz: 0.12, rx: 0.52, rz: 0.50, h: 0.58, sharp: 1.00 },
          { cx: -0.06, cz: -0.30, rx: 0.52, rz: 0.46, h: 0.70, sharp: 1.05 }
        ]
      : [
          { cx: ((seed % 5) - 2) * 0.05, cz: (((seed >> 2) % 5) - 2) * 0.04, rx: 0.78, rz: 0.74, h: 1.00, sharp: isJura || isBayHills ? 0.72 : 0.95 },
          { cx: -0.36, cz: 0.10, rx: 0.58, rz: 0.56, h: 0.74, sharp: isJura || isBayHills ? 0.70 : 0.92 },
          { cx: 0.35, cz: -0.08, rx: 0.56, rz: 0.56, h: 0.68, sharp: isJura || isBayHills ? 0.72 : 0.94 },
          { cx: 0.06, cz: 0.30, rx: 0.54, rz: 0.48, h: 0.52, sharp: 0.85 }
        ];

    let baseElev = 0;
    for (const lb of lobes) {
      const dx = (wxN - lb.cx) / lb.rx;
      const dz = (wzN - lb.cz) / lb.rz;
      const d = Math.hypot(dx, dz);
      if (d < 1.05) {
        const t = Math.max(0, 1.0 - d / 1.05);
        const profile = Math.pow(t, lb.sharp) * (0.58 + 0.42 * t);
        baseElev = Math.max(baseElev, profile * lb.h);
      }
    }
    if (baseElev <= 0.001) return 0;

    const ridge = ridgedFbm2D(nx * 2.9 + 3.2, nz * 2.9 - 1.4, seed + 31, 5);
    const fineCrag = ridgedFbm2D(nx * 6.8 - 1.1, nz * 6.8 + 2.8, seed + 89, 3);
    const ang = Math.atan2(wzN, wxN);
    const areteCount = isMatterhorn ? 4 : 5;
    const arete = 0.5 + 0.5 * Math.cos(ang * areteCount + (seed % 7) * 0.6 + ridge * 1.4);

    const ridgeAmp = isJura || isBayHills ? 0.24 : 0.42;
    const modulated = baseElev * (1.0 - ridgeAmp + ridgeAmp * (ridge * 0.72 + arete * 0.28) + (fineCrag - 0.5) * 0.14);
    // Account for buildRealisticMountain3D's peak re-normalization (~1.16x typical crest boost) so paragliders never clip rock ridges!
    const yScaled = Math.min(effPeakH + 6, Math.max(0, modulated * borderSmooth * effPeakH * 1.18));
    return yScaled > 1.5 ? baseY + yScaled : 0;
  }

  window.ZCR.WebAAAModels = {
    createSculptedCarMesh3D,
    updateSculptedCarMesh3D,
    buildBotanicalTree3D,
    addArchitecturalExtrusions3D,
    buildOrnateStreetlamp3D,
    addStreetFurniture3D,
    createSlashArcMesh3D,
    getSoftShadowMaterial,
    buildRealisticMountain3D,
    sampleMountainHeightAt,
    buildCurvedHighwayRibbon3D
  };
})();
