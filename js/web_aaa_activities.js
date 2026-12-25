// Global City Ransom — AAA 3D Underwater Scuba Reef, NBA 2K Basketball Court & EA Sports FC Football Stadium Engine!
(function () {
  "use strict";

  const matCache = new Map();
  let geos = null;

  function ensureGeos() {
    const T = window.THREE;
    if (geos || !T) return;
    geos = {
      box: new T.BoxGeometry(1, 1, 1),
      sphere: new T.SphereGeometry(0.5, 16, 12),
      cyl: new T.CylinderGeometry(0.5, 0.5, 1, 14),
      cone: new T.ConeGeometry(0.5, 1, 12),
      plane: new T.PlaneGeometry(1, 1),
      torus: new T.TorusGeometry(0.5, 0.08, 10, 24)
    };
  }

  function getMat(color, opts = {}) {
    const T = window.THREE;
    const key = `act_${color}_${opts.rough ?? 0.55}_${opts.metal ?? 0.12}_${opts.emissive || ""}_${opts.ei || 0}_${opts.op ?? 1}_${opts.ds ? 1 : 0}_${opts.basic ? 1 : 0}`;
    if (matCache.has(key)) return matCache.get(key);
    const p = { color: new T.Color(color || "#ffffff") };
    if (typeof opts.op === "number" && opts.op < 1) {
      p.transparent = true;
      p.opacity = opts.op;
      if (opts.depthWrite === false) p.depthWrite = false;
    }
    if (opts.ds) p.side = T.DoubleSide;
    let m;
    if (opts.basic) {
      m = new T.MeshBasicMaterial(p);
    } else {
      p.roughness = typeof opts.rough === "number" ? opts.rough : 0.55;
      p.metalness = typeof opts.metal === "number" ? opts.metal : 0.12;
      if (opts.emissive) {
        p.emissive = new T.Color(opts.emissive);
        p.emissiveIntensity = typeof opts.ei === "number" ? opts.ei : 1.0;
      }
      m = new T.MeshStandardMaterial(p);
    }
    matCache.set(key, m);
    return m;
  }

  function mkBox(parent, w, h, d, x, y, z, mat, cast = true, recv = true) {
    const m = new window.THREE.Mesh(geos.box, mat);
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = recv;
    parent.add(m);
    return m;
  }

  // =========================================================================
  // 1. 🤿 3D UNDERWATER SCUBA DIVING REEF WORLD (1ST-PERSON MASK & 3RD-PERSON DIVER!)
  // =========================================================================
  function createScubaScene3D() {
    const T = window.THREE;
    ensureGeos();
    const root = new T.Group();
    root.visible = false;

    const biomeGrp = new T.Group();
    root.add(biomeGrp);

    // Animated Undulating Sandy Coral Seabed (920 x 920 underwater ocean floor!)
    const bedGeo = new T.PlaneGeometry(980, 980, 36, 36);
    bedGeo.rotateX(-Math.PI * 0.5);
    const pos = bedGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const y = Math.sin(x * 0.018) * 6.5 + Math.cos(z * 0.022) * 5.5 + Math.sin((x + z) * 0.04) * 2.2;
      pos.setY(i, y);
    }
    bedGeo.computeVertexNormals();
    const seabed = new T.Mesh(bedGeo, getMat("#d6c49e", { rough: 0.90, metal: 0.02 }));
    seabed.receiveShadow = true;
    root.add(seabed);

    // Shimmering Overhead Water Surface (seen from underwater looking up toward the sun!)
    const surfGeo = new T.PlaneGeometry(1100, 1100, 16, 16);
    surfGeo.rotateX(Math.PI * 0.5);
    const waterCeiling = new T.Mesh(surfGeo, getMat("#38bdf8", { emissive: "#7dd3fc", ei: 1.45, op: 0.42, ds: true, rough: 0.1 }));
    waterCeiling.position.y = 215;
    root.add(waterCeiling);

    // Shimmering Diagonal Underwater Sun God-Ray Light Shafts (Soft Alpha-Feathered Additive Texture — Zero Hard Polygon Edges!)
    const godRays = [];
    const rayCv = document.createElement("canvas");
    rayCv.width = 128; rayCv.height = 256;
    const rg = rayCv.getContext("2d");
    const rGradH = rg.createLinearGradient(0, 0, 128, 0);
    rGradH.addColorStop(0.0, "rgba(186, 230, 253, 0)");
    rGradH.addColorStop(0.32, "rgba(186, 230, 253, 0.45)");
    rGradH.addColorStop(0.50, "rgba(224, 242, 254, 0.85)");
    rGradH.addColorStop(0.68, "rgba(186, 230, 253, 0.45)");
    rGradH.addColorStop(1.0, "rgba(186, 230, 253, 0)");
    rg.fillStyle = rGradH;
    rg.fillRect(0, 0, 128, 256);
    rg.globalCompositeOperation = "destination-in";
    const rGradV = rg.createLinearGradient(0, 0, 0, 256);
    rGradV.addColorStop(0.0, "rgba(255, 255, 255, 0.95)");
    rGradV.addColorStop(0.55, "rgba(255, 255, 255, 0.48)");
    rGradV.addColorStop(1.0, "rgba(255, 255, 255, 0)");
    rg.fillStyle = rGradV;
    rg.fillRect(0, 0, 128, 256);
    const rayTex = new T.CanvasTexture(rayCv);
    const rayMat = new T.MeshBasicMaterial({
      map: rayTex,
      transparent: true,
      opacity: 0.22,
      blending: T.AdditiveBlending,
      depthWrite: false,
      side: T.DoubleSide
    });
    for (let i = 0; i < 12; i++) {
      const planeW = 46 + (i % 4) * 18;
      const beam = new T.Mesh(new T.PlaneGeometry(planeW, 245), rayMat);
      beam.position.set(Math.cos(i * 1.35) * (95 + (i % 4) * 75), 112, Math.sin(i * 1.65) * (95 + (i % 3) * 80));
      beam.rotation.y = (i * 0.72) % Math.PI;
      beam.rotation.z = 0.20;
      root.add(beam);
      godRays.push(beam);
    }

    // Rising Translucent Air Bubbles Pool (Reef vents + diver regulator stream!)
    const bubbles = [];
    const bubMat = getMat("#e0f2fe", { emissive: "#bae6fd", ei: 1.1, op: 0.55, rough: 0.05 });
    for (let i = 0; i < 48; i++) {
      const b = new T.Mesh(geos.sphere, bubMat);
      const sc = 1.4 + (i % 4) * 0.85;
      b.scale.setScalar(sc);
      b.position.set(((i * 97) % 600) - 300, (i * 17) % 200, ((i * 131) % 600) - 300);
      b.userData = { speed: 0.45 + (i % 5) * 0.16, phase: i * 0.7 };
      root.add(b);
      bubbles.push(b);
    }

    // Animated 3D Marine Wildlife: 18 Tropical Fish, 2 Manta Rays, 2 Green Sea Turtles, 1 Reef Shark!
    const wildlife = [];
    const fishColors = ["#f97316", "#2563eb", "#facc15", "#ec4899", "#22d3ee", "#fb7185"];
    for (let fi = 0; fi < 18; fi++) {
      const fg = new T.Group();
      const col = fishColors[fi % fishColors.length];
      const fBody = new T.Mesh(geos.sphere, getMat(col, { rough: 0.3, emissive: col, ei: 0.25 }));
      fBody.scale.set(9.5, 5.2, 3.2);
      const fStripe = mkBox(fg, 2.2, 4.8, 3.5, 0.5, 0, 0, getMat("#ffffff"), false, false);
      const fTail = new T.Mesh(geos.cone, getMat(col, { rough: 0.35 }));
      fTail.scale.set(4.5, 5.2, 1.4);
      fTail.rotation.z = -Math.PI * 0.5;
      fTail.position.set(-6.5, 0, 0);
      fg.add(fBody, fStripe, fTail);
      fg.userData = {
        kind: "fish",
        tail: fTail,
        cx: Math.cos(fi * 0.9) * (110 + (fi % 4) * 52),
        cz: Math.sin(fi * 1.1) * (110 + (fi % 3) * 60),
        cy: 34 + (fi % 6) * 20,
        rad: 48 + (fi % 5) * 18,
        speed: 0.48 + (fi % 4) * 0.15,
        phase: fi * 1.15
      };
      root.add(fg);
      wildlife.push(fg);
    }

    // 2 Graceful Gliding 3D Manta Rays
    for (let mi = 0; mi < 2; mi++) {
      const mg = new T.Group();
      const mMat = getMat("#1e293b", { rough: 0.35, metal: 0.15 });
      const bellyMat = getMat("#e2e8f0", { rough: 0.5 });
      const body = new T.Mesh(geos.sphere, mMat); body.scale.set(22, 4.5, 16);
      const wingL = new T.Group();
      const wlMesh = mkBox(wingL, 18, 1.8, 22, 0, 0, -11, mMat, false, false);
      wlMesh.rotation.y = 0.28;
      const wingR = new T.Group();
      const wrMesh = mkBox(wingR, 18, 1.8, 22, 0, 0, 11, mMat, false, false);
      wrMesh.rotation.y = -0.28;
      const tail = mkBox(mg, 26, 1.2, 1.2, -22, 0, 0, mMat, false, false);
      const belly = mkBox(mg, 14, 1.2, 12, 0, -1.8, 0, bellyMat, false, false);
      mg.add(body, wingL, wingR, tail, belly);
      mg.userData = { kind: "manta", wingL, wingR, cx: mi === 0 ? 40 : -90, cz: mi === 0 ? -50 : 90, cy: 96 + mi * 28, rad: 165, speed: 0.24, phase: mi * 3.14 };
      root.add(mg);
      wildlife.push(mg);
    }

    // 2 Swimming 3D Green Sea Turtles
    for (let ti = 0; ti < 2; ti++) {
      const tg = new T.Group();
      const shMat = getMat("#15803d", { rough: 0.52 });
      const skMat = getMat("#4d7c0f", { rough: 0.62 });
      const shell = new T.Mesh(geos.sphere, shMat); shell.scale.set(18, 7.5, 14);
      const head = new T.Mesh(geos.sphere, skMat); head.scale.set(6, 4.5, 5); head.position.set(11, 0.8, 0);
      const finL = mkBox(tg, 5.5, 1.4, 13, 3, -0.5, -9, skMat, false, false);
      const finR = mkBox(tg, 5.5, 1.4, 13, 3, -0.5, 9, skMat, false, false);
      tg.add(shell, head, finL, finR);
      tg.userData = { kind: "turtle", finL, finR, cx: ti === 0 ? -65 : 85, cz: ti === 0 ? 35 : -75, cy: 62 + ti * 24, rad: 118, speed: 0.28, phase: ti * 2.4 };
      root.add(tg);
      wildlife.push(tg);
    }

    // 1 Sleek 3D Reef Shark patrolling deeper edge!
    {
      const sg = new T.Group();
      const shM = getMat("#475569", { rough: 0.34, metal: 0.18 });
      const bM = getMat("#e2e8f0", { rough: 0.45 });
      const fuse = new T.Mesh(geos.sphere, shM); fuse.scale.set(42, 10.5, 10);
      const belly = new T.Mesh(geos.sphere, bM); belly.scale.set(32, 6, 8); belly.position.set(0, -2.5, 0);
      const dorsal = new T.Mesh(geos.cone, shM); dorsal.scale.set(8, 12, 2.2); dorsal.position.set(-2, 8.5, 0); dorsal.rotation.z = 0.25;
      const tailGrp = new T.Group();
      tailGrp.position.set(-21, 0, 0);
      const tFin = new T.Mesh(geos.cone, shM); tFin.scale.set(9, 16, 2.2); tFin.rotation.z = -0.35; tFin.position.set(-5, 2, 0);
      tailGrp.add(tFin);
      sg.add(fuse, belly, dorsal, tailGrp);
      sg.userData = { kind: "shark", tailGrp, cx: 0, cz: -40, cy: 112, rad: 235, speed: 0.22, phase: 1.2 };
      root.add(sg);
      wildlife.push(sg);
    }

    // 3D Sunken Treasure Chests Pool
    const chestMeshes = [];
    for (let ci = 0; ci < 5; ci++) {
      const cg = new T.Group();
      mkBox(cg, 24, 13, 16, 0, 6.5, 0, getMat("#78350f", { rough: 0.72 }), true, true);
      mkBox(cg, 25, 2.5, 17, 0, 12, 0, getMat("#eab308", { metal: 0.82, rough: 0.22 }), false, false);
      const lid = mkBox(cg, 24, 6, 16, 0, 15.5, 0, getMat("#92400e", { rough: 0.68 }), true, false);
      const glow = new T.Mesh(geos.sphere, getMat("#fde047", { emissive: "#facc15", ei: 3.2, op: 0.78 }));
      glow.scale.set(11, 11, 11); glow.position.set(0, 16, 0);
      cg.add(lid, glow);
      cg.userData = { lid, glow };
      root.add(cg);
      chestMeshes.push(cg);
    }

    // 3rd-Person Diver Rig (reuses WebAAACharacters!)
    let diverRig = null;
    if (window.ZCR && window.ZCR.WebAAACharacters) {
      diverRig = window.ZCR.WebAAACharacters.createRiggedActor3D();
      root.add(diverRig);
    }

    root.userData = { biomeGrp, builtBiome: "", seabed, waterCeiling, godRays, bubbles, wildlife, chestMeshes, diverRig };
    return root;
  }

  function rebuildScubaBiome(root, biome) {
    const T = window.THREE;
    const u = root.userData;
    const g = u.biomeGrp;
    while (g.children.length) g.remove(g.children[0]);

    const isCoral = biome === "tropical_coral";
    const isMed = biome === "mediterranean";
    const isAlpine = biome === "alpine_crystal";
    u.seabed.material = getMat(isAlpine ? "#64748b" : isCoral ? "#e6d5ad" : "#c7b897", { rough: 0.88 });
    u.waterCeiling.material = getMat(isAlpine ? "#2dd4bf" : isCoral ? "#22d3ee" : "#38bdf8", { emissive: isCoral ? "#67e8f9" : "#7dd3fc", ei: 1.5, op: 0.44, ds: true });

    const coralCols = isCoral
      ? ["#f43f5e", "#f97316", "#a855f7", "#eab308", "#ec4899", "#14b8a6"]
      : isMed ? ["#d97706", "#0d9488", "#ea580c", "#64748b"]
      : isAlpine ? ["#475569", "#64748b", "#334155", "#15803d"]
      : ["#ca8a04", "#15803d", "#0f766e", "#f97316"];

    // Sculpted 3D Reef Boulders, Colorful Staghorn & Brain Corals, and Swaying Kelp Forest Fronds!
    const kelps = [];
    for (let i = 0; i < 42; i++) {
      const ang = i * 2.39996;
      const dist = 62 + Math.sqrt(i) * 54;
      const rx = Math.cos(ang) * dist;
      const rz = Math.sin(ang) * dist;
      const rockH = 12 + (i % 5) * 8;
      const rock = new T.Mesh(geos.sphere, getMat(isAlpine ? "#475569" : "#57534e", { rough: 0.92 }));
      rock.scale.set(26 + (i % 4) * 12, rockH, 24 + (i % 3) * 10);
      rock.position.set(rx, rockH * 0.32, rz);
      g.add(rock);

      if (isCoral || isMed || !isAlpine) {
        const cCol = coralCols[i % coralCols.length];
        const cMat = getMat(cCol, { rough: 0.45, emissive: cCol, ei: 0.25 });
        if (i % 2 === 0) {
          // Multi-Branch Staghorn Coral / Pacific Sea Fan Cluster
          for (let bi = 0; bi < 4; bi++) {
            const br = new T.Mesh(geos.cyl, cMat);
            br.scale.set(3.4, 16 + bi * 3, 3.4);
            br.position.set(rx + Math.cos(bi * 1.6) * 7, rockH * 0.65 + 7, rz + Math.sin(bi * 1.6) * 7);
            br.rotation.set(Math.sin(bi) * 0.35, bi, Math.cos(bi) * 0.35);
            g.add(br);
          }
        } else {
          // Sculpted Brain Coral / Glowing Sea Anemone Dome
          const dome = new T.Mesh(geos.sphere, cMat);
          dome.scale.set(16, 12, 16);
          dome.position.set(rx + 4, rockH * 0.62 + 4, rz - 3);
          g.add(dome);
        }
      }
      // Swaying Multi-Frond 3D Kelp / Seagrass Clusters
      if (i % 2 === 1) {
        const kH = isAlpine ? 34 : isCoral ? 44 : 74;
        const kelpGrp = new T.Group();
        kelpGrp.position.set(rx - 8, 2, rz + 8);
        const kMat = getMat(isCoral ? "#10b981" : "#15803d", { rough: 0.62, ds: true });
        mkBox(kelpGrp, 3.2, kH, 1.0, 0, kH * 0.5, 0, kMat, false, false);
        for (let fi = 0; fi < 4; fi++) {
          const leaf = mkBox(kelpGrp, 10, 2.2, 4.5, (fi % 2 === 0 ? 5 : -5), 14 + fi * (kH * 0.20), 0, kMat, false, false);
          leaf.rotation.z = fi % 2 === 0 ? 0.35 : -0.35;
        }
        kelpGrp.userData = { phase: i * 0.85 };
        g.add(kelpGrp);
        kelps.push(kelpGrp);
      }
    }
    u.kelps = kelps;
    u.builtBiome = biome;
  }

  function syncScubaScene3D(root, scene, camera, scuba, player, timeMs) {
    if (!root || !scuba || !camera) return;
    const u = root.userData;
    const biome = (scuba.site && scuba.site.biome) || "tropical_coral";
    if (u.builtBiome !== biome) rebuildScubaBiome(root, biome);

    const t = (timeMs || 0) * 0.001;
    const fogCol = (scuba.site && scuba.site.fogCol) || "#085b73";
    scene.background.set(fogCol);
    if (scene.fog) { scene.fog.color.set(fogCol); scene.fog.density = 0.0022; }

    // Animate Soft Feathered Sun God-Rays, Kelp & Bubbles
    for (let i = 0; i < u.godRays.length; i++) {
      u.godRays[i].rotation.y = (i * 0.72) + Math.sin(t * 0.35 + i) * 0.18;
      u.godRays[i].material.opacity = 0.18 + Math.sin(t * 1.1 + i * 1.4) * 0.06;
    }
    if (u.kelps) {
      for (let i = 0; i < u.kelps.length; i++) {
        u.kelps[i].rotation.z = Math.sin(t * 1.5 + u.kelps[i].userData.phase) * 0.16;
      }
    }
    for (let i = 0; i < u.bubbles.length; i++) {
      const b = u.bubbles[i];
      b.position.y += b.userData.speed;
      b.position.x += Math.sin(t * 2.2 + b.userData.phase) * 0.16;
      if (b.position.y > 210) {
        b.position.y = 8;
        b.position.x = scuba.x + ((i * 73) % 360) - 180;
        b.position.z = scuba.z + ((i * 109) % 360) - 180;
      }
    }

    // Animate Schools of Tropical Fish, Flapping Manta Rays, Turtles & Reef Shark!
    for (let i = 0; i < u.wildlife.length; i++) {
      const w = u.wildlife[i], wu = w.userData;
      const ang = t * wu.speed + wu.phase;
      const nx = wu.cx + Math.cos(ang) * wu.rad;
      const nz = wu.cz + Math.sin(ang) * wu.rad * 0.85;
      const ny = wu.cy + Math.sin(ang * 2.1) * 9.0;
      const vx = -Math.sin(ang) * wu.rad;
      const vz = Math.cos(ang) * wu.rad * 0.85;
      w.position.set(nx, ny, nz);
      w.rotation.y = -Math.atan2(vz, vx);
      if (wu.kind === "fish" && wu.tail) wu.tail.rotation.y = Math.sin(t * 12 + wu.phase) * 0.38;
      if (wu.kind === "manta") {
        const fl = Math.sin(t * 2.8 + wu.phase) * 0.34;
        wu.wingL.rotation.x = fl; wu.wingR.rotation.x = -fl;
      }
      if (wu.kind === "turtle") {
        const fl = Math.sin(t * 3.6 + wu.phase) * 0.42;
        wu.finL.rotation.x = fl; wu.finR.rotation.x = -fl;
      }
      if (wu.kind === "shark" && wu.tailGrp) wu.tailGrp.rotation.y = Math.sin(t * 4.5) * 0.34;
    }

    // Sync Sunken Treasure Chests
    const chests = scuba.chests || [];
    for (let i = 0; i < u.chestMeshes.length; i++) {
      const cm = u.chestMeshes[i], ch = chests[i];
      if (!ch) { cm.visible = false; continue; }
      cm.visible = true;
      cm.position.set(ch.x, ch.y || 4, ch.z);
      cm.userData.lid.rotation.x = ch.opened ? -0.95 : 0;
      cm.userData.lid.position.y = ch.opened ? 18 : 15.5;
      cm.userData.glow.visible = !ch.opened;
      if (!ch.opened) cm.userData.glow.scale.setScalar(10 + Math.sin(t * 4 + i) * 2.5);
    }

    // Sync Camera (Amazing 1st-Person Underwater Dive Mask View OR 3rd-Person Diver Chase View!)
    const isFP = Boolean(scuba.firstPerson);
    const fx = Math.cos(scuba.yaw || 0), fz = Math.sin(scuba.yaw || 0);
    const pitch = Math.max(-0.68, Math.min(0.68, scuba.pitch || 0));
    if (u.diverRig) {
      u.diverRig.visible = !isFP;
      if (!isFP && window.ZCR && window.ZCR.WebAAACharacters) {
        window.ZCR.WebAAACharacters.updateRiggedActor3D(u.diverRig, {
          ...player, isPlayer: true, isScubaDiving: true,
          x: scuba.x, y: scuba.y, z: scuba.z, roadWy: 0,
          vx: fx * (scuba.speed || 0.2), vz: fz * (scuba.speed || 0.2),
          facing: fx >= 0 ? 1 : -1, state: "walk"
        }, { playerLevel: (player && player.level) || 1 }, timeMs);
        u.diverRig.rotation.y = -(scuba.yaw || 0);
        u.diverRig.rotation.z = -0.78 + pitch * 0.5;
      }
    }
    camera.fov += ((isFP ? 72 : 56) - camera.fov) * 0.16;
    camera.near = 1.5;
    if (isFP) {
      const bob = Math.sin(t * 2.1) * 0.8;
      camera.position.set(scuba.x, scuba.y + 8 + bob, scuba.z);
      camera.lookAt(
        scuba.x + fx * Math.cos(pitch) * 180,
        scuba.y + 8 + Math.sin(pitch) * 180,
        scuba.z + fz * Math.cos(pitch) * 180
      );
    } else {
      camera.position.set(scuba.x - fx * 118, Math.min(205, scuba.y + 44), scuba.z - fz * 118);
      camera.lookAt(scuba.x + fx * 48, scuba.y + 12, scuba.z + fz * 48);
    }
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();
  }

  // =========================================================================
  // 2. 🏀 3D NBA 2K-STYLE PRO BASKETBALL ARENA (HARDWOOD COURT, GLASS HOOPS & 3v3!)
  // =========================================================================
  function createBasketballCourtMat(homeName, accent) {
    const T = window.THREE;
    const cv = document.createElement("canvas");
    cv.width = 1024; cv.height = 600;
    const g = cv.getContext("2d");
    // Varnished Maple Hardwood Planks
    g.fillStyle = "#d9a05b";
    g.fillRect(0, 0, 1024, 600);
    for (let y = 0; y < 600; y += 16) {
      g.fillStyle = (y / 16) % 2 === 0 ? "rgba(180, 118, 52, 0.22)" : "rgba(255, 224, 178, 0.16)";
      g.fillRect(0, y, 1024, 15);
    }
    // Sideline Arena Apron
    g.fillStyle = "#1e293b";
    g.fillRect(0, 0, 1024, 34); g.fillRect(0, 566, 1024, 34);
    g.fillRect(0, 0, 44, 600); g.fillRect(980, 0, 44, 600);
    // Painted Keys (Left & Right)
    g.fillStyle = accent || "#1d4ed8";
    g.fillRect(44, 210, 175, 180);
    g.fillRect(805, 210, 175, 180);
    // Crisp White Court Lines, Center Circle & 3-Point Arcs!
    g.strokeStyle = "#ffffff";
    g.lineWidth = 6;
    g.strokeRect(44, 34, 936, 532);
    g.beginPath(); g.moveTo(512, 34); g.lineTo(512, 566); g.stroke();
    g.beginPath(); g.arc(512, 300, 68, 0, Math.PI * 2); g.fillStyle = accent || "#1d4ed8"; g.fill(); g.stroke();
    g.strokeRect(44, 210, 175, 180);
    g.strokeRect(805, 210, 175, 180);
    g.beginPath(); g.arc(219, 300, 62, -Math.PI * 0.5, Math.PI * 0.5); g.stroke();
    g.beginPath(); g.arc(805, 300, 62, Math.PI * 0.5, Math.PI * 1.5); g.stroke();
    // 3-Point Arcs
    g.beginPath(); g.arc(96, 300, 218, -1.18, 1.18); g.stroke();
    g.beginPath(); g.arc(928, 300, 218, Math.PI - 1.18, Math.PI + 1.18); g.stroke();
    // Center Court Team Emblem
    g.fillStyle = "#fde047";
    g.font = "900 28px system-ui, sans-serif";
    g.textAlign = "center";
    g.fillText((homeName || "PRO 2K").slice(0, 10), 512, 310);
    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    return new T.MeshStandardMaterial({ map: tex, roughness: 0.24, metalness: 0.08 });
  }

  function createBasketballArena3D() {
    const T = window.THREE;
    ensureGeos();
    const root = new T.Group();
    root.visible = false;

    const court = new T.Mesh(new T.PlaneGeometry(660, 390), createBasketballCourtMat("ALL-STARS", "#1d4ed8"));
    court.rotation.x = -Math.PI * 0.5;
    court.receiveShadow = true;
    root.add(court);

    // Arena Floor Surround & Tiered Stadium Crowd Bleachers!
    const surround = mkBox(root, 1040, 4, 720, 0, -2.5, 0, getMat("#0f172a", { rough: 0.8 }), false, true);
    const fanCols = ["#ef4444", "#3b82f6", "#facc15", "#22c55e", "#f8fafc", "#a855f7"];
    for (const sideZ of [-235, 235]) {
      for (let tier = 0; tier < 4; tier++) {
        const tz = sideZ + Math.sign(sideZ) * tier * 24;
        mkBox(root, 780, 14, 22, 0, 7 + tier * 14, tz, getMat("#1e293b", { rough: 0.72 }), false, true);
        for (let fx = -340; fx <= 340; fx += 28) {
          const fc = fanCols[Math.abs(Math.round(fx + tier * 17)) % fanCols.length];
          mkBox(root, 10, 14, 8, fx, 21 + tier * 14, tz, getMat(fc, { rough: 0.75 }), false, false);
        }
      }
      // Glowing Courtside LED Sponsor Ribbon!
      mkBox(root, 640, 14, 4, 0, 7, sideZ > 0 ? 202 : -202, getMat("#0284c7", { emissive: "#38bdf8", ei: 1.4 }), false, false);
    }

    // Twin Authentic 3D Basketball Hoops (Padded Stanchion, Tempered Glass Backboard, Orange Rim & White Mesh Net!)
    const nets = [];
    for (const sideX of [-294, 294]) {
      const sgn = Math.sign(sideX);
      const hg = new T.Group();
      hg.position.set(sideX, 0, 0);
      mkBox(hg, 16, 86, 16, sgn * 32, 43, 0, getMat("#1e293b", { rough: 0.45 }), true, false);
      mkBox(hg, 38, 9, 9, sgn * 14, 82, 0, getMat("#334155", { metal: 0.65 }), false, false);
      // Tempered Glass Backboard + Crimson Shooter's Square!
      mkBox(hg, 3.2, 42, 62, -sgn * 2, 86, 0, getMat("#e0f2fe", { op: 0.48, rough: 0.08, metal: 0.5 }), false, false);
      mkBox(hg, 4.0, 44, 3.0, -sgn * 2, 86, -31, getMat("#f8fafc"), false, false);
      mkBox(hg, 4.0, 44, 3.0, -sgn * 2, 86, 31, getMat("#f8fafc"), false, false);
      mkBox(hg, 4.0, 3.0, 62, -sgn * 2, 107, 0, getMat("#f8fafc"), false, false);
      mkBox(hg, 4.0, 3.0, 62, -sgn * 2, 65, 0, getMat("#f8fafc"), false, false);
      mkBox(hg, 4.2, 14, 18, -sgn * 3, 76, 0, getMat("#dc2626", { emissive: "#ef4444", ei: 0.6 }), false, false);
      // Breakaway Orange Rim + White Mesh Net
      const rim = new T.Mesh(geos.torus, getMat("#f97316", { metal: 0.5, rough: 0.3 }));
      rim.rotation.x = Math.PI * 0.5;
      rim.scale.set(17, 17, 17);
      rim.position.set(-sgn * 13, 68, 0);
      const net = new T.Mesh(new T.CylinderGeometry(8.2, 5.2, 16, 10, 1, true), getMat("#f8fafc", { op: 0.72, ds: true }));
      net.position.set(-sgn * 13, 59, 0);
      hg.add(rim, net);
      root.add(hg);
      nets.push(net);
    }

    // Sculpted 3D Textured Orange Basketball + Soft Shadow
    const ball = new T.Mesh(geos.sphere, getMat("#ea580c", { rough: 0.42, metal: 0.05 }));
    ball.scale.set(10.5, 10.5, 10.5);
    ball.castShadow = true;
    const ballSh = new T.Mesh(geos.plane, getMat("#050914", { op: 0.42, basic: true, depthWrite: false }));
    ballSh.rotation.x = -Math.PI * 0.5;
    ballSh.scale.set(14, 14, 1);
    ballSh.position.y = 0.8;
    root.add(ball, ballSh);

    // 6 Articulated 3D Players (3 Home vs 3 Away)
    const playerRigs = [];
    if (window.ZCR && window.ZCR.WebAAACharacters) {
      for (let i = 0; i < 6; i++) {
        const rig = window.ZCR.WebAAACharacters.createRiggedActor3D();
        root.add(rig);
        playerRigs.push(rig);
      }
    }

    // Active-Player Golden Floor Halo Ring (NBA 2K Signature Under-Player Indicator!)
    const activeHalo = new T.Mesh(new T.RingGeometry(15, 20, 28), getMat("#fde047", { emissive: "#facc15", ei: 1.8, ds: true, basic: true }));
    activeHalo.rotation.x = -Math.PI * 0.5;
    activeHalo.position.y = 1.1;
    root.add(activeHalo);

    root.userData = { court, surround, nets, ball, ballSh, playerRigs, activeHalo, lastVenueKey: "" };
    return root;
  }

  function syncBasketballArena3D(root, scene, camera, bb, timeMs) {
    if (!root || !bb || !camera) return;
    const u = root.userData;
    const vKey = `${bb.venueInfo && bb.venueInfo.home}_${bb.venueInfo && bb.venueInfo.homeCol}`;
    if (u.lastVenueKey !== vKey && bb.venueInfo) {
      u.court.material = createBasketballCourtMat(bb.venueInfo.home, bb.venueInfo.homeCol);
      u.lastVenueKey = vKey;
    }
    scene.background.set("#0a0f1d");
    if (scene.fog) { scene.fog.color.set("#0a0f1d"); scene.fog.density = 0.00018; }

    // Sync 3D Players (Full Upright Athletic Stance — hp: 100 & isPlayer: true so ZERO knockdown/karate headband/combat HP bar!)
    const allP = bb.players || [];
    for (let i = 0; i < u.playerRigs.length; i++) {
      const rig = u.playerRigs[i], pl = allP[i];
      if (!pl) { rig.visible = false; continue; }
      rig.visible = true;
      window.ZCR.WebAAACharacters.updateRiggedActor3D(rig, {
        ...pl,
        isPlayer: true,
        outfitId: null,
        roadWy: 0,
        hp: 100,
        maxHp: 100,
        state: pl.shootTimer > 0 ? "special" : (Math.hypot(pl.vx, pl.vz) > 0.3 ? "run" : "idle")
      }, {}, timeMs);
      if (rig.userData && rig.userData.badge) rig.userData.badge.visible = false;
      if (pl.isUser) {
        u.activeHalo.position.set(pl.x, 1.2, pl.z);
      }
    }

    // Sync 3D Basketball & Net Ripple
    const b = bb.ball;
    u.ball.position.set(b.x, Math.max(5.5, b.y), b.z);
    u.ball.rotation.x += (b.vz || 0) * 0.05;
    u.ball.rotation.z -= (b.vx || 0) * 0.05;
    u.ballSh.position.set(b.x, 0.9, b.z);
    for (let ni = 0; ni < u.nets.length; ni++) {
      const sw = bb.netRipple && bb.netRipple[ni] > 0 ? Math.sin((timeMs || 0) * 0.04) * 0.25 : 0;
      u.nets[ni].scale.set(1 + Math.abs(sw) * 0.5, 1 - sw * 0.4, 1 + Math.abs(sw) * 0.5);
    }

    // Authentic NBA 2K Wide Broadcast Camera (Frames BOTH Glass Backboards, Hoops & Full 3v3 Court!)
    const targetX = Math.max(-110, Math.min(110, b.x * 0.44));
    const targetZ = Math.max(-34, Math.min(34, b.z * 0.28));
    camera.fov += (48 - camera.fov) * 0.16;
    camera.near = 10;
    camera.position.set(targetX, 265, 448 + targetZ * 0.45);
    camera.lookAt(targetX, 28, targetZ);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();
  }

  // =========================================================================
  // 3. ⚽ 3D EA SPORTS FC / FIFA-STYLE FOOTBALL STADIUM (STRIPED PITCH, GOALS & 4v4!)
  // =========================================================================
  function createFootballPitchMat() {
    const T = window.THREE;
    const cv = document.createElement("canvas");
    cv.width = 1024; cv.height = 600;
    const g = cv.getContext("2d");
    // Alternating Mowed Lush Emerald Stadium Turf Stripes!
    for (let x = 0; x < 1024; x += 64) {
      g.fillStyle = ((x / 64) % 2 === 0) ? "#16803c" : "#157336";
      g.fillRect(x, 0, 64, 600);
    }
    // Crisp White Stadium Pitch Markings
    g.strokeStyle = "rgba(255, 255, 255, 0.92)";
    g.lineWidth = 5;
    g.strokeRect(36, 30, 952, 540);
    g.beginPath(); g.moveTo(512, 30); g.lineTo(512, 570); g.stroke();
    g.beginPath(); g.arc(512, 300, 74, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(512, 300, 6, 0, Math.PI * 2); g.fillStyle = "#ffffff"; g.fill();
    // Penalty Boxes & 6-Yard Boxes
    g.strokeRect(36, 140, 148, 320);
    g.strokeRect(36, 215, 56, 170);
    g.strokeRect(840, 140, 148, 320);
    g.strokeRect(932, 215, 56, 170);
    g.beginPath(); g.arc(154, 300, 56, -0.92, 0.92); g.stroke();
    g.beginPath(); g.arc(870, 300, 56, Math.PI - 0.92, Math.PI + 0.92); g.stroke();
    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    return new T.MeshStandardMaterial({ map: tex, roughness: 0.82, metalness: 0.02 });
  }

  function createFootballStadium3D() {
    const T = window.THREE;
    ensureGeos();
    const root = new T.Group();
    root.visible = false;

    const pitch = new T.Mesh(new T.PlaneGeometry(980, 580), createFootballPitchMat());
    pitch.rotation.x = -Math.PI * 0.5;
    pitch.receiveShadow = true;
    root.add(pitch);

    mkBox(root, 1380, 4, 960, 0, -2.6, 0, getMat("#14532d", { rough: 0.9 }), false, true);

    // Stadium Grandstands, Digital LED Pitchside Ad Boards & 4 Corner Floodlight Towers!
    const fanCols = ["#ef4444", "#2563eb", "#facc15", "#f8fafc", "#10b981"];
    for (const sideZ of [-340, 340]) {
      mkBox(root, 960, 18, 4, 0, 9, sideZ > 0 ? 304 : -304, getMat("#0f172a", { emissive: "#16a34a", ei: 0.7 }), false, false);
      for (let tier = 0; tier < 5; tier++) {
        const tz = sideZ + Math.sign(sideZ) * tier * 26;
        mkBox(root, 1080, 16, 24, 0, 12 + tier * 16, tz, getMat("#1e293b", { rough: 0.78 }), false, true);
        for (let fx = -480; fx <= 480; fx += 34) {
          const fc = fanCols[Math.abs(Math.round(fx + tier * 23)) % fanCols.length];
          mkBox(root, 11, 14, 9, fx, 26 + tier * 16, tz, getMat(fc, { rough: 0.75 }), false, false);
        }
      }
    }
    for (const [lx, lz] of [[-520, -330], [520, -330], [-520, 330], [520, 330]]) {
      mkBox(root, 14, 210, 14, lx, 105, lz, getMat("#475569", { metal: 0.7 }), false, false);
      mkBox(root, 44, 22, 16, lx, 212, lz, getMat("#fef9c3", { emissive: "#ffffff", ei: 2.6 }), false, false);
    }

    // Twin Authentic 3D Stadium Football Goals (White Posts, Crossbar & Net Cage!)
    const goalNets = [];
    const postMat = getMat("#f8fafc", { metal: 0.5, rough: 0.25 });
    const netMat = getMat("#f8fafc", { op: 0.38, ds: true });
    for (const sideX of [-456, 456]) {
      const sgn = Math.sign(sideX);
      const gg = new T.Group();
      gg.position.set(sideX, 0, 0);
      mkBox(gg, 4.5, 50, 4.5, 0, 25, -62, postMat, true, false);
      mkBox(gg, 4.5, 50, 4.5, 0, 25, 62, postMat, true, false);
      mkBox(gg, 4.5, 4.5, 128, 0, 50, 0, postMat, true, false);
      const netCage = mkBox(gg, 34, 48, 124, sgn * 17, 24, 0, netMat, false, false);
      root.add(gg);
      goalNets.push(netCage);
    }

    // Sculpted 3D Classic Black/White Soccer Ball + Shadow
    const ball = new T.Mesh(geos.sphere, getMat("#f8fafc", { rough: 0.32 }));
    ball.scale.set(10, 10, 10);
    ball.castShadow = true;
    const patch = mkBox(ball, 0.55, 0.55, 1.04, 0, 0, 0, getMat("#111827"), false, false);
    const patch2 = mkBox(ball, 1.04, 0.55, 0.55, 0, 0, 0, getMat("#111827"), false, false);
    ball.add(patch, patch2);
    const ballSh = new T.Mesh(geos.plane, getMat("#050914", { op: 0.42, basic: true, depthWrite: false }));
    ballSh.rotation.x = -Math.PI * 0.5;
    ballSh.scale.set(13, 13, 1);
    ballSh.position.y = 0.8;
    root.add(ball, ballSh);

    // 8 Articulated 3D Footballers (Home 4 incl. GK vs Away 4 incl. GK)
    const playerRigs = [];
    if (window.ZCR && window.ZCR.WebAAACharacters) {
      for (let i = 0; i < 8; i++) {
        const rig = window.ZCR.WebAAACharacters.createRiggedActor3D();
        root.add(rig);
        playerRigs.push(rig);
      }
    }

    const activeHalo = new T.Mesh(new T.RingGeometry(15, 20, 28), getMat("#4ade80", { emissive: "#22c55e", ei: 1.8, ds: true, basic: true }));
    activeHalo.rotation.x = -Math.PI * 0.5;
    activeHalo.position.y = 1.2;
    root.add(activeHalo);

    root.userData = { pitch, goalNets, ball, ballSh, playerRigs, activeHalo };
    return root;
  }

  function syncFootballStadium3D(root, scene, camera, fb, timeMs) {
    if (!root || !fb || !camera) return;
    const u = root.userData;
    scene.background.set("#0f223d");
    if (scene.fog) { scene.fog.color.set("#0f223d"); scene.fog.density = 0.00014; }

    const allP = fb.players || [];
    for (let i = 0; i < u.playerRigs.length; i++) {
      const rig = u.playerRigs[i], pl = allP[i];
      if (!pl) { rig.visible = false; continue; }
      rig.visible = true;
      window.ZCR.WebAAACharacters.updateRiggedActor3D(rig, {
        ...pl,
        isPlayer: true,
        outfitId: null,
        roadWy: 0,
        hp: 100,
        maxHp: 100,
        state: pl.kickTimer > 0 ? "kick" : (Math.hypot(pl.vx, pl.vz) > 0.35 ? "run" : "idle")
      }, {}, timeMs);
      if (rig.userData && rig.userData.badge) rig.userData.badge.visible = false;
      if (pl.isUser) u.activeHalo.position.set(pl.x, 1.2, pl.z);
    }

    const b = fb.ball;
    u.ball.position.set(b.x, Math.max(5.2, b.y), b.z);
    u.ball.rotation.x += (b.vz || 0) * 0.06;
    u.ball.rotation.z -= (b.vx || 0) * 0.06;
    u.ballSh.position.set(b.x, 0.9, b.z);

    // Authentic EA Sports FC Wide Tele-Broadcast Camera (Frames Attacking Goal, Diving GK & Penalty Box!)
    const targetX = Math.max(-245, Math.min(245, b.x * 0.78));
    const targetZ = Math.max(-68, Math.min(68, b.z * 0.38));
    camera.fov += (50 - camera.fov) * 0.16;
    camera.near = 10;
    camera.position.set(targetX, 325, 538 + targetZ * 0.45);
    camera.lookAt(targetX, 20, targetZ);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.WebAAAActivities = {
    createScubaScene3D,
    syncScubaScene3D,
    createBasketballArena3D,
    syncBasketballArena3D,
    createFootballStadium3D,
    syncFootballStadium3D
  };
})();
