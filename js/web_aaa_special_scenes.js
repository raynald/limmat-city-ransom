// Global City Ransom — Production Web-AAA 3D Special & Legacy Scenes Engine
// Converts ALL 12 Special Arenas (Mount Titlis & Lake Tahoe Ski Resorts + Live 3D Gondolas/Chairlifts,
// First Cliff Paragliding, Hallenbad 50m Olympic Pool, Prime Tower 18F/35F, Meiringen Air Base,
// KKW Leibstadt Nuclear Plant, Gotthard Fortress Bunker, Thun Battle City Tank Arena,
// Zürich Botanical Zombie Lawn Defense, and The Great Wall of China) into True Web-AAA 3D!
(function () {
  "use strict";

  const matCache = new Map();
  const texMatCache = new Map();
  let geos = null;
  let assetsHooked = false;

  function ensureAssetsHook() {
    if (assetsHooked) return;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    if (!Assets) return;
    assetsHooked = true;
    Assets.onTexturesReady(() => { matCache.clear(); texMatCache.clear(); });
  }

  function ensureGeos() {
    const T = window.THREE;
    ensureAssetsHook();
    if (geos || !T) return;
    geos = {
      box: new T.BoxGeometry(1, 1, 1),
      cyl8: new T.CylinderGeometry(0.5, 0.5, 1, 8),
      cyl12: new T.CylinderGeometry(0.5, 0.5, 1, 12),
      cyl16: new T.CylinderGeometry(0.5, 0.5, 1, 16),
      cone: new T.ConeGeometry(0.5, 1, 8),
      cone4: new T.ConeGeometry(0.707, 1, 4),
      sphere: new T.SphereGeometry(0.5, 12, 10),
      plane: new T.PlaneGeometry(1, 1),
      torus: new T.TorusGeometry(1.0, 0.11, 10, 28),
      ring: new T.RingGeometry(0.72, 1.0, 24)
    };
    geos.plane.rotateX(-Math.PI * 0.5);
    geos.cone4.rotateY(Math.PI * 0.25);
    geos.ring.rotateX(-Math.PI * 0.5);

    // Sculpted True Hyperbolic Cooling Tower LatheGeometry (KKW Leibstadt!)
    if (T.LatheGeometry && T.Vector2) {
      const pts = [];
      for (let i = 0; i <= 16; i++) {
        const u = i / 16; // 0 = base, 1 = top rim
        const y = u;
        const r = 0.52 + 0.48 * Math.pow((u - 0.72) * 1.38, 2);
        pts.push(new T.Vector2(r, y));
      }
      geos.coolingTower = new T.LatheGeometry(pts, 28);
    }
  }

  function getMat(color, opts = {}) {
    const T = window.THREE;
    const surf = opts.surface || "";
    const rep = opts.rep || 2;
    const key = `sp_${surf}_${rep}_${color}_${opts.rough ?? 0.74}_${opts.metal ?? 0.08}_${opts.emissive || ""}_${opts.ei || 0}_${opts.op ?? 1}_${opts.ds ? 1 : 0}`;
    if (matCache.has(key)) return matCache.get(key);
    const p = {
      color: new T.Color(color || "#94a3b8"),
      roughness: typeof opts.rough === "number" ? opts.rough : 0.74,
      metalness: typeof opts.metal === "number" ? opts.metal : 0.08
    };
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    if (Assets && surf) {
      const diff = Assets.getTexture(surf, "diff", rep, rep);
      const nor = Assets.getTexture(surf, "nor", rep, rep);
      const rgh = Assets.getTexture(surf, "rough", rep, rep);
      if (diff) p.map = diff;
      if (nor) {
        p.normalMap = nor;
        p.normalScale = new T.Vector2(1.05, 1.05);
      }
      if (rgh) p.roughnessMap = rgh;
      p.roughness = 0.90;
      p.metalness = 0.04;
    } else if (Assets && !opts.emissive && (opts.rough === undefined || opts.rough >= 0.78) && (opts.metal === undefined || opts.metal <= 0.15)) {
      // Subtle real photographic mineral micro-relief on matte concrete/stone/earth blocks across ALL 12 special arenas!
      const nor = Assets.getTexture("concrete", "nor", 2, 2);
      if (nor) {
        p.normalMap = nor;
        p.normalScale = new T.Vector2(0.45, 0.45);
      }
    }
    if (opts.emissive) {
      p.emissive = new T.Color(opts.emissive);
      p.emissiveIntensity = typeof opts.ei === "number" ? opts.ei : 0.9;
    }
    if (typeof opts.op === "number" && opts.op < 1) {
      p.transparent = true;
      p.opacity = opts.op;
    }
    if (opts.ds) p.side = T.DoubleSide;
    const m = new T.MeshStandardMaterial(p);
    matCache.set(key, m);
    return m;
  }

  function getCanvasMat(key, w, h, drawFn, opts = {}) {
    const T = window.THREE;
    if (texMatCache.has(key)) return texMatCache.get(key);
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    drawFn(c.getContext("2d"), w, h);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    if (opts.repeatX || opts.repeatY) {
      tex.wrapS = T.RepeatWrapping;
      tex.wrapT = T.RepeatWrapping;
      tex.repeat.set(opts.repeatX || 1, opts.repeatY || 1);
    }
    const mat = new T.MeshStandardMaterial({
      map: tex,
      roughness: typeof opts.rough === "number" ? opts.rough : 0.80,
      metalness: typeof opts.metal === "number" ? opts.metal : 0.06,
      emissive: opts.emissive ? new T.Color(opts.emissive) : new T.Color("#000000"),
      emissiveMap: opts.emissive ? tex : null,
      emissiveIntensity: opts.ei || 0
    });
    texMatCache.set(key, mat);
    return mat;
  }

  function addBox(parent, w, h, d, x, y, z, mat, cast = true, recv = true) {
    const T = window.THREE;
    const m = new T.Mesh(geos.box, mat);
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = recv;
    parent.add(m);
    return m;
  }

  function addCyl(parent, rTop, rBot, h, x, y, z, mat, segs = 12) {
    const T = window.THREE;
    const geo = rTop === rBot ? (segs >= 14 ? geos.cyl16 : geos.cyl12) : new T.CylinderGeometry(rTop, rBot, h, segs);
    const m = new T.Mesh(geo, mat);
    if (rTop === rBot) m.scale.set(rTop * 2, h, rTop * 2);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function addTree(parent, x, z, isPine, scale, variant) {
    if (window.ZCR && window.ZCR.WebAAAModels && window.ZCR.WebAAAModels.buildBotanicalTree3D) {
      window.ZCR.WebAAAModels.buildBotanicalTree3D(parent, x, z, { isPine, scale, variant });
      return;
    }
    const T = window.THREE;
    addCyl(parent, 3 * scale, 4.5 * scale, 26 * scale, x, 13 * scale, z, getMat("#5c4330", { rough: 0.92 }), 8);
    const c = new T.Mesh(geos.cone, getMat("#314a2b", { rough: 0.88 }));
    c.scale.set(34 * scale, 48 * scale, 34 * scale);
    c.position.set(x, 42 * scale, z);
    c.castShadow = true;
    parent.add(c);
  }

  function addSignboard(parent, title, bg, fg, x, y, z, w = 180, h = 24, helpers) {
    const T = window.THREE;
    const mat = helpers && helpers.getStoreSignMaterial
      ? helpers.getStoreSignMaterial(title, bg, fg)
      : getCanvasMat(`sgn_${title}_${bg}`, 384, 64, (g, cw, ch) => {
          g.fillStyle = bg || "#0284c7"; g.fillRect(0, 0, cw, ch);
          g.fillStyle = fg || "#ffffff"; g.font = "900 26px system-ui, sans-serif";
          g.textAlign = "center"; g.textBaseline = "middle";
          g.fillText(String(title || "").slice(0, 26), cw * 0.5, ch * 0.5);
        }, { emissive: "#ffffff", ei: 0.35, rough: 0.3 });
    const m = new T.Mesh(new T.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }

  function addExitPortalArch(parent, zone, helpers) {
    const Z = window.ZCR || {};
    const meta = Z.getSpecialArenaHostMeta ? Z.getSpecialArenaHostMeta(zone.id) : null;
    if (!meta) return;
    const ex = meta.exitDoorX || 120;
    const ez = (meta.wallZ || 390) - 8;
    const acc = meta.accentColor || "#0284c7";
    addBox(parent, 12, 86, 14, ex - 42, 43, ez, getMat("#334155", { metal: 0.55, rough: 0.4 }));
    addBox(parent, 12, 86, 14, ex + 42, 43, ez, getMat("#334155", { metal: 0.55, rough: 0.4 }));
    addBox(parent, 98, 16, 18, ex, 86, ez, getMat(acc, { emissive: acc, ei: 0.55, rough: 0.35 }));
    addBox(parent, 70, 74, 4, ex, 37, ez - 2, getMat("#bae6fd", { emissive: "#38bdf8", ei: 0.65, op: 0.45 }), false, false);
    addSignboard(parent, meta.exitLabel || "EXIT", acc, "#fef08a", ex, 86, ez + 9.5, 132, 20, helpers);
  }

  function addAlpineMountainBackdrop(parent, width, baseZ, opts = {}) {
    const T = window.THREE;
    const count = Math.max(6, Math.ceil(width / 460) + 2);
    const style = opts.noSnow ? "yan_mountain" : (opts.style || "alpine");
    for (let i = -1; i <= count; i++) {
      const mx = i * 460 + ((i * 83) % 130);
      const mh = (opts.baseH || 360) + ((i * 117) % 210);
      const mw = 540 + ((i * 97) % 210);
      const mz = baseZ - 260 - ((i * 61) % 180);
      if (window.ZCR && window.ZCR.WebAAAModels && window.ZCR.WebAAAModels.buildRealisticMountain3D) {
        window.ZCR.WebAAAModels.buildRealisticMountain3D(parent, {
          wx: mx,
          wz: mz,
          baseY: (opts.baseY || 0) - 22,
          baseW: mw,
          baseD: mw * 0.84,
          peakH: mh,
          style: i % 3 === 1 && !opts.noSnow ? "matterhorn" : style,
          noSnow: Boolean(opts.noSnow),
          isSnowBase: Boolean(opts.isSnowBase),
          skipTrees: true,
          castShadow: false,
          segs: 32,
          seed: Math.abs(i * 131 + 41)
        });
      } else {
        const peak = new T.Mesh(geos.cone4, getMat(opts.rockCol || "#5b697a", { rough: 0.90 }));
        peak.scale.set(mw, mh, mw * 0.82);
        peak.position.set(mx, (opts.baseY || 0) + mh * 0.5 - 30, mz);
        peak.rotation.y = (i * 0.55);
        parent.add(peak);
      }
    }
  }

  function addCatenaryCable(parent, x0, x1, z, kind, Z, mat) {
    const T = window.THREE;
    const steps = 28;
    const dx = (x1 - x0) / steps;
    const up = new T.Vector3(0, 1, 0);
    for (let i = 0; i < steps; i++) {
      const ax = x0 + i * dx, bx = ax + dx;
      const ay = Z.getSkiCableHeightAt ? Z.getSkiCableHeightAt(kind, ax) : 140;
      const by = Z.getSkiCableHeightAt ? Z.getSkiCableHeightAt(kind, bx) : 140;
      const p1 = new T.Vector3(ax, ay, z);
      const p2 = new T.Vector3(bx, by, z);
      const dir = p2.clone().sub(p1);
      const len = dir.length();
      const seg = new T.Mesh(geos.cyl8, mat);
      seg.scale.set(2.2, len + 0.8, 2.2);
      seg.position.copy(p1).addScaledVector(dir, 0.5);
      seg.quaternion.setFromUnitVectors(up, dir.normalize());
      parent.add(seg);
    }
  }

  // =========================================================================
  // 1. ALPINE SKI RESORT 3D (ZONE 8: MOUNT TITLIS 3,020M & ZONE 144: LAKE TAHOE!)
  // =========================================================================
  function buildSkiResort3D(zone, isNight, helpers) {
    const T = window.THREE;
    const Z = window.ZCR || {};
    const grp = new T.Group();
    const zw = zone.width || 3400;
    const isTahoe = Boolean(zone.isTahoeSkiZone);
    const layout = Z.SKI_RESORT_LAYOUT;

    // 1. Groomed Sunlit Corduroy Snow Piste Texture (crisp ski tracks & sunlit powder — never blinding white!)
    const snowMat = getCanvasMat("ski_corduroy_snow", 512, 512, (g, w, h) => {
      g.fillStyle = "#dce8f2";
      g.fillRect(0, 0, w, h);
      // Groomed piste corduroy ribs
      g.fillStyle = "rgba(148, 178, 206, 0.22)";
      for (let y = 0; y < h; y += 12) g.fillRect(0, y, w, 4);
      // Sparkling ski carving arcs & windblown drift variation
      g.strokeStyle = "rgba(186, 214, 238, 0.42)";
      g.lineWidth = 3;
      for (let i = 0; i < 16; i++) {
        g.beginPath();
        g.moveTo(0, i * 32 + 12);
        g.bezierCurveTo(w * 0.33, i * 32 + 28, w * 0.66, i * 32 - 6, w, i * 32 + 14);
        g.stroke();
      }
      for (let i = 0; i < 420; i++) {
        g.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.45)" : "rgba(140,170,198,0.18)";
        g.fillRect((i * 89) % w, (i * 53) % h, 4, 2);
      }
    }, { repeatX: 12, repeatY: 4, rough: 0.78, metal: 0.04 });

    const ground = new T.Mesh(geos.plane, snowMat);
    ground.scale.set(zw + 1200, 1, 1600);
    ground.position.set(zw * 0.5, 0, 560);
    ground.receiveShadow = true;
    grp.add(ground);

    // North Alpine Mountain Panorama + Sparkling Animated GLSL Lake Tahoe (for Zone 144!)
    addAlpineMountainBackdrop(grp, zw, 220, { rockCol: isTahoe ? "#5a6778" : "#516072", snowCol: "#e8f2fa", baseH: 360, isSnowBase: true });
    if (isTahoe && helpers && helpers.sharedWaterMat) {
      const lake = new T.Mesh(geos.plane, helpers.sharedWaterMat);
      lake.scale.set(zw + 2200, 1, 760);
      lake.position.set(zw * 0.5, -14, 1110);
      grp.add(lake);
      addBox(grp, zw + 1800, 18, 28, zw * 0.5, -6, 738, getMat("#c5d7e8", { rough: 0.82 }), false, true);
    }

    // Alpine Pine Forest & Wooden Piste Safety Fences
    for (let tx = 80; tx < zw - 80; tx += 195) {
      if (Math.abs(tx - 680) < 160 || Math.abs(tx - 340) < 120 || Math.abs(tx - 3080) < 120) continue;
      addTree(grp, tx, 315 + ((tx * 13) % 36), true, 1.05 + ((tx % 3) * 0.14), "forest");
      if (tx % 390 < 195) addTree(grp, tx + 60, 755, true, 0.92, "forest");
    }
    const fenceWood = getMat("#784c2c", { rough: 0.88 });
    for (let fx = 160; fx < zw - 120; fx += 90) {
      addBox(grp, 4, 22, 4, fx, 11, 728, fenceWood);
      addBox(grp, 90, 3.5, 2.5, fx + 45, 17, 728, getMat("#f97316", { rough: 0.65 }), false, false);
    }

    // Swiss Timber Ski Chalet Lodge (x = 680, Gipfel-Hütte / Palisades Lodge)
    const lodgeX = 680, lodgeZ = 330;
    addBox(grp, 196, 84, 96, lodgeX, 42, lodgeZ, getMat("#7a4b2a", { rough: 0.84 }));
    addBox(grp, 198, 22, 98, lodgeX, 11, lodgeZ, getMat("#8f959c", { rough: 0.85 }));
    const chRoof = new T.Mesh(geos.cone4, getMat("#e8f2fa", { rough: 0.72 }));
    chRoof.scale.set(228, 48, 128); chRoof.position.set(lodgeX, 108, lodgeZ); chRoof.castShadow = true; grp.add(chRoof);
    addBox(grp, 46, 48, 6, lodgeX, 24, lodgeZ + 49, getMat("#f5d78e", { emissive: "#e5a93c", ei: isNight ? 1.5 : 0.65 }));
    for (const wx of [-56, 56]) addBox(grp, 28, 24, 6, lodgeX + wx, 52, lodgeZ + 49, getMat("#fde68a", { emissive: "#f59e0b", ei: isNight ? 1.5 : 0.5 }));
    addSignboard(grp, isTahoe ? "PALISADES TAHOE LODGE" : "GIPFEL-HÜTTE 3,020M", isTahoe ? "#1d4ed8" : "#dc2626", "#ffffff", lodgeX, 74, lodgeZ + 51, 184, 22, helpers);

    // Interactive 3D Ski & Snowboard Rental Rack (x = 520, z = 422)
    if (layout && layout.skiRack) {
      const rx = layout.skiRack.x, rz = layout.skiRack.z - 16;
      addBox(grp, 64, 4, 18, rx, 2, rz, fenceWood);
      addBox(grp, 60, 26, 4, rx, 15, rz, fenceWood);
      const skiCols = ["#dc2626", "#0284c7", "#facc15", "#16a34a", "#ec4899"];
      for (let i = 0; i < 5; i++) {
        const sk = addBox(grp, 4.5, 34, 2.2, rx - 22 + i * 11, 18, rz + 3, getMat(skiCols[i], { rough: 0.25, metal: 0.35 }));
        sk.rotation.x = -0.18;
      }
      addSignboard(grp, "RENT SKIS [E]", "#0284c7", "#fde047", rx, 39, rz + 2, 86, 16, helpers);
    }

    // === LIVE 3D GONDOLA (TITLIS ROTAIR / HEAVENLY) + 4-SEAT CHAIRLIFT (ICE FLYER / KT-22) ===
    const steelMat = getMat("#475569", { metal: 0.72, rough: 0.32 });
    const cableMat = getMat("#1e293b", { metal: 0.85, rough: 0.25 });
    const accCol = isTahoe ? "#1d4ed8" : "#dc2626";
    const gondolaCabins = [];
    const chairCarriers = [];
    let playerGondola = null;
    let playerChair = null;
    const slalomFlagMeshes = [];

    if (layout) {
      // 1. Gondola Valley & Summit Boarding Terminals + Steel Lattice Pylons + Catenary Cables!
      const gCfg = layout.gondola;
      for (const st of gCfg.stations) {
        addBox(grp, 128, 72, 68, st.x, 36, gCfg.z, getMat("#e2e8f0", { rough: 0.45, metal: 0.25 }));
        addBox(grp, 138, 12, 76, st.x, 76, gCfg.z, getMat(accCol, { rough: 0.35, metal: 0.3 }));
        addBox(grp, 74, 52, 72, st.x, 26, gCfg.z, getMat("#1e293b", { rough: 0.5 }));
        addSignboard(grp, st.id === "gondola_valley" ? (isTahoe ? "HEAVENLY GONDOLA" : "TITLIS ROTAIR") : "SUMMIT STATION", accCol, "#ffffff", st.x, 76, gCfg.z + 39, 130, 18, helpers);
      }
      for (let pi = 0; pi < gCfg.pylons.length; pi++) {
        const px = gCfg.pylons[pi];
        const ph = (Z.getSkiCableHeightAt ? Z.getSkiCableHeightAt("gondola", px) : 190) + 6;
        addCyl(grp, 5, 9, ph, px, ph * 0.5, gCfg.z, steelMat, 8);
        addBox(grp, 12, 7, 46, px, ph - 4, gCfg.z, steelMat);
      }
      addCatenaryCable(grp, gCfg.valleyX, gCfg.summitX, gCfg.cableZUp, "gondola", Z, cableMat);
      addCatenaryCable(grp, gCfg.valleyX, gCfg.summitX, gCfg.cableZDown, "gondola", Z, cableMat);

      const makeGondolaCabin = (isHero) => {
        const cg = new T.Group();
        addCyl(cg, 1.5, 1.5, 22, 0, -11, 0, steelMat, 6);
        // Panoramic revolving Rotair/Heavenly Gondola Cabin!
        addCyl(cg, 19, 17, 16, 0, -30, 0, getMat(isHero ? "#facc15" : accCol, { rough: 0.25, metal: 0.45, emissive: isHero ? "#eab308" : null, ei: 0.5 }), 12);
        addCyl(cg, 18, 18, 14, 0, -24, 0, getMat("#bae6fd", { rough: 0.1, metal: 0.7, op: 0.72 }), 12);
        addCyl(cg, 20, 19, 4, 0, -17, 0, getMat("#f8fafc", { rough: 0.3 }), 12);
        grp.add(cg);
        return cg;
      };
      for (let i = 0; i < 8; i++) gondolaCabins.push({ mesh: makeGondolaCabin(false), phase: i / 8, dir: i % 2 === 0 ? 1 : -1 });
      playerGondola = makeGondolaCabin(true);
      playerGondola.visible = false;

      // 2. Detachable 4-Seat Chairlift Stations, Towers, Catenary Cables & Carriers!
      const cCfg = layout.chairlift;
      for (const st of cCfg.stations) {
        addBox(grp, 96, 56, 52, st.x, 28, cCfg.z, getMat("#cbd5e1", { rough: 0.5 }));
        addBox(grp, 106, 9, 58, st.x, 60, cCfg.z, getMat("#0284c7", { rough: 0.35 }));
        addSignboard(grp, isTahoe ? "KT-22 CHAIRLIFT" : "ICE FLYER LIFT", "#0284c7", "#ffffff", st.x, 60, cCfg.z + 30, 102, 16, helpers);
      }
      for (const tx of cCfg.towers) {
        const th = (Z.getSkiCableHeightAt ? Z.getSkiCableHeightAt("chairlift", tx) : 126) + 5;
        addCyl(grp, 3.8, 6.2, th, tx, th * 0.5, cCfg.z, steelMat, 8);
        addBox(grp, 8, 5, 36, tx, th - 3, cCfg.z, steelMat);
      }
      addCatenaryCable(grp, cCfg.bottomX, cCfg.topX, cCfg.cableZUp, "chairlift", Z, cableMat);
      addCatenaryCable(grp, cCfg.bottomX, cCfg.topX, cCfg.cableZDown, "chairlift", Z, cableMat);

      const makeChair = (isHero) => {
        const cg = new T.Group();
        addCyl(cg, 1.2, 1.2, 20, 0, -10, 0, steelMat, 6);
        addBox(cg, 24, 3.5, 14, 0, -21, 0, getMat(isHero ? "#facc15" : "#0284c7", { rough: 0.35, emissive: isHero ? "#eab308" : null, ei: 0.5 }));
        addBox(cg, 24, 12, 3, 0, -15, -6, getMat("#1e293b", { rough: 0.6 }));
        grp.add(cg);
        return cg;
      };
      for (let i = 0; i < 10; i++) chairCarriers.push({ mesh: makeChair(false), phase: i / 10, dir: i % 2 === 0 ? 1 : -1 });
      playerChair = makeChair(true);
      playerChair.visible = false;

      // 3. Interactive Slalom Gates (turn glowing HDR emerald when carved through!) + Piste Signs + Snow Cannons!
      for (const sg of layout.slalomGates || []) {
        addCyl(grp, 1.6, 1.6, 36, sg.x, 18, sg.z - 22, getMat(sg.color, { rough: 0.35 }), 6);
        addCyl(grp, 1.6, 1.6, 36, sg.x, 18, sg.z + 22, getMat(sg.color, { rough: 0.35 }), 6);
        const flag = addBox(grp, 2.2, 12, 42, sg.x, 29, sg.z, getMat(sg.color, { emissive: sg.color, ei: 0.35, rough: 0.4 }), false, false);
        slalomFlagMeshes.push({ id: sg.id, flag, baseCol: sg.color });
      }
      for (const ps of layout.pisteSigns || []) {
        addCyl(grp, 1.5, 1.5, 28, ps.x, 14, ps.z, steelMat, 6);
        addCyl(grp, 9, 9, 2.5, ps.x, 28, ps.z, getMat(ps.color, { rough: 0.35 }), 12).rotation.x = Math.PI * 0.5;
      }
      for (const sc of layout.snowCannons || []) {
        addBox(grp, 18, 12, 16, sc.x, 6, sc.z, getMat("#facc15", { rough: 0.35, metal: 0.4 }));
        const bar = addCyl(grp, 4.5, 6.5, 26, sc.x, 19, sc.z - 4, getMat("#1e293b", { metal: 0.6 }), 10);
        bar.rotation.x = -0.65;
      }
    }

    addExitPortalArch(grp, zone, helpers);

    return {
      group: grp,
      lightingMode: "outdoor",
      update(game, timeMs, Zref) {
        if (!layout) return;
        const tSec = (timeMs || 0) * 0.001;
        const gCfg = layout.gondola;
        const cCfg = layout.chairlift;
        for (const gc of gondolaCabins) {
          const u = ((gc.phase + tSec * 0.022 * gc.dir) % 1 + 1) % 1;
          const gx = gCfg.valleyX + (gCfg.summitX - gCfg.valleyX) * u;
          const gy = Zref.getSkiCableHeightAt ? Zref.getSkiCableHeightAt("gondola", gx) : 160;
          gc.mesh.position.set(gx, gy, gc.dir > 0 ? gCfg.cableZUp : gCfg.cableZDown);
          gc.mesh.rotation.y = tSec * 0.55; // Revolving 360° Titlis Rotair!
        }
        for (const cc of chairCarriers) {
          const u = ((cc.phase + tSec * 0.028 * cc.dir) % 1 + 1) % 1;
          const cx = cCfg.bottomX + (cCfg.topX - cCfg.bottomX) * u;
          const cy = Zref.getSkiCableHeightAt ? Zref.getSkiCableHeightAt("chairlift", cx) : 115;
          cc.mesh.position.set(cx, cy, cc.dir > 0 ? cCfg.cableZUp : cCfg.cableZDown);
        }
        const ride = game && game.activeSkiLiftRide;
        if (playerGondola) {
          playerGondola.visible = Boolean(ride && ride.kind === "gondola" && game.player);
          if (playerGondola.visible) {
            playerGondola.position.set(game.player.x, (game.player.y || 86) + 28, game.player.z);
            playerGondola.rotation.y = tSec * 0.7;
          }
        }
        if (playerChair) {
          playerChair.visible = Boolean(ride && ride.kind === "chairlift" && game.player);
          if (playerChair.visible) {
            playerChair.position.set(game.player.x, (game.player.y || 74) + 22, game.player.z);
          }
        }
        const cleared = (game && game.slalomCleared) || {};
        for (const sf of slalomFlagMeshes) {
          const ok = Boolean(cleared[sf.id]);
          sf.flag.material = getMat(ok ? "#22c55e" : sf.baseCol, { emissive: ok ? "#22c55e" : sf.baseCol, ei: ok ? 2.1 : 0.35, rough: 0.35 });
        }
      }
    };
  }

  // =========================================================================
  // 2. FIRST CLIFF PARAGLIDING ARENA 3D (ZONE 9 — 2,450M GRINDELWALD!)
  // =========================================================================
  function buildParaglideCliff3D(zone, isNight, helpers) {
    const T = window.THREE;
    const grp = new T.Group();
    const zw = zone.width || 2450;
    const cliffX = zone.cliffLaunchX || 740;

    // 1. Rocky Alpine Cliff Launch Plateau (x = 0..740)
    const grassMat = getMat("#4e6d3d", { rough: 0.90 });
    const rockMat = getMat("#5a626e", { rough: 0.92 });
    addBox(grp, cliffX + 180, 240, 620, cliffX * 0.5 - 90, -120, 560, rockMat, false, true);
    addBox(grp, cliffX + 180, 6, 560, cliffX * 0.5 - 90, -2, 560, grassMat, false, true);

    // First Cliff Walk Tissot Steel Catwalk & Launch Ramp at cliffX!
    addBox(grp, 96, 5, 190, cliffX - 24, 2, 550, getMat("#cbd5e1", { metal: 0.55, rough: 0.45 }), true, true);
    addBox(grp, 12, 6, 220, cliffX + 20, 3, 550, getMat("#facc15", { emissive: "#eab308", ei: 0.85 }));
    // Animated Red/White Windsock on Cliff Edge
    addCyl(grp, 1.8, 2.2, 58, cliffX - 18, 29, 430, getMat("#94a3b8", { metal: 0.7 }), 6);
    const windsock = addCyl(grp, 2.2, 5.2, 24, cliffX - 4, 54, 430, getMat("#ef4444", { emissive: "#ef4444", ei: 0.4 }), 8);
    windsock.rotation.z = -Math.PI * 0.44;

    // Paraglider Wing Shop Chalet (x = 490)
    addBox(grp, 152, 72, 82, 490, 36, 332, getMat("#7a4b2a", { rough: 0.85 }));
    const r = new T.Mesh(geos.cone4, getMat("#8e4934", { rough: 0.82 }));
    r.scale.set(174, 38, 108); r.position.set(490, 90, 332); grp.add(r);
    addSignboard(grp, "PARAGLIDER WING SHOP", "#0284c7", "#ffffff", 490, 62, 374, 148, 20, helpers);

    // 2. Deep Grindelwald Valley Abyss Floor (y = -215!) with Alpine Meadows, Winding River & Trees!
    const valFloor = new T.Mesh(geos.plane, getMat("#3e5d34", { rough: 0.92 }));
    valFloor.scale.set(zw + 1600, 1, 2400);
    valFloor.position.set(zw * 0.5 + 400, -215, 560);
    grp.add(valFloor);
    if (helpers && helpers.sharedWaterMat) {
      const valRiv = new T.Mesh(geos.plane, helpers.sharedWaterMat);
      valRiv.scale.set(zw + 1400, 1, 220);
      valRiv.position.set(zw * 0.5 + 400, -213, 620);
      grp.add(valRiv);
    }
    addAlpineMountainBackdrop(grp, zw + 600, 140, { baseY: -200, baseH: 520, rockCol: "#4f5e70" });
    for (let tx = 80; tx < cliffX - 80; tx += 150) addTree(grp, tx, 330, true, 0.95, "forest");

    // 3. Glowing Animated 3D Upright Vertical Sky Hoops soaring across the Alpine Chasm!
    const thermals = [];
    for (let i = 0; i < 6; i++) {
      const rx = cliffX + 240 + i * 270;
      const rz = 490 + ((i % 3) * 68);
      const baseY = 66 + (i % 2) * 28;
      const ring = new T.Mesh(geos.torus, getMat("#38bdf8", { emissive: "#38bdf8", ei: 2.2, op: 0.85 }));
      ring.rotation.y = Math.PI * 0.5;
      ring.scale.set(48, 48, 48);
      ring.position.set(rx, baseY, rz);
      grp.add(ring);
      thermals.push({ mesh: ring, baseY, phase: i * 1.1 });
    }
    addExitPortalArch(grp, zone, helpers);

    return {
      group: grp,
      lightingMode: "outdoor",
      update(game, timeMs) {
        const t = (timeMs || 0) * 0.0022;
        windsock.rotation.y = Math.sin(t * 2.4) * 0.25;
        const gRings = (game && game.airRings) || [];
        for (let i = 0; i < thermals.length; i++) {
          const th = thermals[i];
          const passed = Boolean(gRings[i] && gRings[i].passed);
          th.mesh.position.y = (gRings[i] ? gRings[i].y : th.baseY) + Math.sin(t + th.phase) * 10;
          th.mesh.rotation.x = t * 0.8 + th.phase;
          th.mesh.rotation.y = Math.PI * 0.5;
          th.mesh.rotation.z = 0;
          th.mesh.material = getMat(passed ? "#22c55e" : "#38bdf8", { emissive: passed ? "#22c55e" : "#38bdf8", ei: passed ? 1.8 : 2.2, op: 0.78 });
        }
      }
    };
  }

  // =========================================================================
  // 3. HALLENBAD OERLIKON 50M OLYMPIC POOL 3D (ZONE 33!)
  // =========================================================================
  function buildHallenbadPool3D(zone, isNight, helpers) {
    const T = window.THREE;
    const grp = new T.Group();
    const zw = zone.width || 2850;
    const wz = zone.waterZStart || 492;

    // 1. Warm Non-Slip Terrazzo Pool Deck (z = 340..492 & South Edge z = 710..860)
    const deckMat = getCanvasMat("pool_deck_tile", 256, 256, (g, w, h) => {
      g.fillStyle = "#c8cfd6"; g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(71, 85, 105, 0.22)"; g.lineWidth = 2;
      for (let i = 0; i <= w; i += 32) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke();
        g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke();
      }
    }, { repeatX: 18, repeatY: 3, rough: 0.65 });
    addBox(grp, zw + 400, 16, 200, zw * 0.5, -8, wz - 100, deckMat, false, true);
    addBox(grp, zw + 400, 16, 220, zw * 0.5, -8, 825, deckMat, false, true);

    // 2. Olympic 50m Recessed Mosaic Pool Basin + Crystal Animated GLSL Water!
    const basinMat = getMat("#0e7490", { rough: 0.42 });
    addBox(grp, zw + 200, 8, 228, zw * 0.5, -36, wz + 114, basinMat, false, true);
    // Crisp White Ceramic Pool Coping Lip
    addBox(grp, zw + 200, 4, 10, zw * 0.5, 1.5, wz - 2, getMat("#f1f5f9", { rough: 0.35 }), false, true);
    addBox(grp, zw + 200, 4, 10, zw * 0.5, 1.5, wz + 224, getMat("#f1f5f9", { rough: 0.35 }), false, true);

    const poolWaterMat = (helpers && helpers.sharedWaterMat) || getMat("#06b6d4", { rough: 0.12, metal: 0.35, op: 0.85 });
    const waterMesh = new T.Mesh(geos.plane, poolWaterMat);
    waterMesh.scale.set(zw + 200, 1, 222);
    waterMesh.position.set(zw * 0.5, 0.8, wz + 111);
    grp.add(waterMesh);

    // Floating Red / White / Blue Competition Lane Divider Buoys + 8 Starting Blocks!
    const buoyCols = ["#dc2626", "#f8fafc", "#0284c7", "#f8fafc"];
    for (let li = 1; li <= 4; li++) {
      const lz = wz + li * 44;
      for (let bx = 180; bx < zw - 120; bx += 56) {
        const bm = getMat(buoyCols[(bx / 56 + li) % buoyCols.length], { rough: 0.3 });
        addBox(grp, 34, 4.2, 4.2, bx, 2.2, lz, bm, false, false);
      }
      // Olympic Starting Block at West Pool Edge!
      addBox(grp, 24, 16, 18, 150, 8, lz - 22, getMat("#e2e8f0", { rough: 0.35 }));
      addBox(grp, 26, 3, 20, 150, 17, lz - 22, getMat("#0284c7", { rough: 0.4 }));
    }

    // 3m / 5m / 10m Iconic Multi-Tier Olympic Concrete Diving Tower (East End!)
    const divX = zw - 220;
    addBox(grp, 28, 128, 36, divX, 64, wz + 110, getMat("#cbd5e1", { rough: 0.6 }));
    for (const [dh, dLen] of [[42, 62], [78, 72], [118, 84]]) {
      addBox(grp, dLen, 5, 22, divX - dLen * 0.42, dh, wz + 110, getMat("#e2e8f0", { rough: 0.4 }));
      addBox(grp, dLen, 1.5, 18, divX - dLen * 0.42, dh + 3, wz + 110, getMat("#0284c7", { rough: 0.5 }));
    }

    // Natatorium North Architectural Ceramic-Tile Wall, Panoramic Windows, Warm Acoustic Wood Ribs & Swim Desk!
    const tileWallMat = getCanvasMat("pool_wall_tile", 256, 256, (g, w, h) => {
      g.fillStyle = "#d5dfe8"; g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(100, 116, 139, 0.22)"; g.lineWidth = 2;
      for (let i = 0; i <= w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
      g.fillStyle = "#0284c7"; g.fillRect(0, h - 22, w, 12);
    }, { repeatX: 16, repeatY: 2, rough: 0.58 });
    addBox(grp, zw + 800, 186, 28, zw * 0.5, 93, 336, tileWallMat, false, true);
    // Surrounding architectural deck skirt so zero void shows outside pool hall
    const hallSkirt = new T.Mesh(geos.plane, getMat("#9aa6b4", { rough: 0.82 }));
    hallSkirt.scale.set(zw + 1800, 1, 2200); hallSkirt.position.set(zw * 0.5, -24, 560); grp.add(hallSkirt);
    for (let wx = 260; wx < zw - 200; wx += 280) {
      addBox(grp, 180, 96, 8, wx, 114, 349, getMat("#bae6fd", { emissive: "#7dd3fc", ei: isNight ? 0.35 : 0.72, rough: 0.14 }), false, false);
      addBox(grp, 16, 192, 26, wx - 135, 96, 352, getMat("#94a3b8", { rough: 0.55 }));
      addBox(grp, 14, 14, 380, wx - 135, 190, 530, getMat("#9a6b3e", { rough: 0.72 }), false, false);
    }
    // Swiss-German & Swim School Desk (x = 980)
    addBox(grp, 210, 74, 24, 980, 37, 354, getMat("#0284c7", { rough: 0.4 }));
    addBox(grp, 176, 38, 28, 980, 26, 362, getMat("#fef3c7", { emissive: "#fde68a", ei: 0.35 }));
    addSignboard(grp, "HALLENBAD • SWIM & SWISS DESK", "#0369a1", "#fef08a", 980, 82, 367, 216, 24, helpers);

    addExitPortalArch(grp, zone, helpers);
    return { group: grp, lightingMode: "indoor_bright", update() {} };
  }

  // =========================================================================
  // 4. PRIME TOWER 18F CYBER DECK & 35F CLOUDS TOP CAFÉ 3D (ZONES 19 & 20!)
  // =========================================================================
  function buildPrimeTowerInterior3D(zone, isNight, helpers) {
    const T = window.THREE;
    const grp = new T.Group();
    const zw = zone.width || 1850;
    const isCyber = zone.id === 19 || zone.theme === "prime_interior";

    // High-Rise Polished Architectural Floor
    const floorMat = getCanvasMat(isCyber ? "prime_cyber_floor" : "prime_clouds_floor", 256, 256, (g, w, h) => {
      g.fillStyle = isCyber ? "#1c2636" : "#5e4938";
      g.fillRect(0, 0, w, h);
      g.strokeStyle = isCyber ? "rgba(34, 211, 238, 0.25)" : "rgba(255, 238, 204, 0.14)";
      g.lineWidth = 2;
      for (let i = 0; i <= w; i += 64) {
        g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke();
        g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke();
      }
    }, { repeatX: 12, repeatY: 4, rough: isCyber ? 0.35 : 0.50, metal: isCyber ? 0.35 : 0.12 });
    addBox(grp, zw + 200, 14, 420, zw * 0.5, -7, 540, floorMat, false, true);

    // Panoramic Emerald-Glass Curtain Wall looking out over Zürich-West Skyline far below!
    const mullionMat = getMat("#1e293b", { metal: 0.72, rough: 0.32 });
    const glassMat = getMat("#10b981", { rough: 0.1, metal: 0.65, op: 0.24 });
    addBox(grp, zw + 200, 190, 6, zw * 0.5, 95, 344, glassMat, false, false);
    for (let gx = 40; gx <= zw; gx += 160) addBox(grp, 8, 196, 16, gx, 98, 346, mullionMat);
    addBox(grp, zw + 200, 18, 24, zw * 0.5, 9, 348, getMat("#334155", { rough: 0.55 }));

    // Distant Zürich Skyline Towers (with Real Lit Glass Curtain-Wall Facades!) & City Floor far below Prime Tower!
    const cityFloor = new T.Mesh(geos.plane, getMat(isCyber || isNight ? "#0d1526" : "#4b5563", { rough: 0.92 }));
    cityFloor.scale.set(zw + 2800, 1, 2600); cityFloor.position.set(zw * 0.5, -245, 220); grp.add(cityFloor);
    const skyGlassA = helpers && helpers.getFacadePBRMaterial ? helpers.getFacadePBRMaterial("modern_glass", isNight || isCyber) : getMat("#334155");
    const skyGlassB = helpers && helpers.getFacadePBRMaterial ? helpers.getFacadePBRMaterial("champagne_glass", isNight || isCyber) : getMat("#475569");
    const skyCap = getMat("#1e293b", { rough: 0.8 });
    for (let i = 0; i < 18; i++) {
      const bx = -220 + i * 145, bh = 190 + ((i * 73) % 240);
      const fm = i % 2 === 0 ? skyGlassA : skyGlassB;
      const tb = new T.Mesh(geos.box, [fm, fm, skyCap, skyCap, fm, fm]);
      tb.scale.set(78, bh, 78);
      tb.position.set(bx, bh * 0.5 - 245, 55 - (i % 3) * 110);
      grp.add(tb);
    }

    let holoCore = null;
    if (isCyber) {
      // Floor 18 Quantum Cyber Server Racks + Glowing Cyan Holo Data Core!
      for (let sx = 280; sx < zw - 220; sx += 240) {
        addBox(grp, 64, 112, 34, sx, 56, 372, getMat("#0f172a", { metal: 0.65, rough: 0.3 }));
        for (let ly = 24; ly <= 96; ly += 18) {
          addBox(grp, 52, 4, 36, sx, ly, 372, getMat("#22d3ee", { emissive: "#22d3ee", ei: 2.1 }), false, false);
        }
      }
      holoCore = new T.Mesh(geos.torus, getMat("#22d3ee", { emissive: "#22d3ee", ei: 2.4 }));
      holoCore.scale.set(36, 36, 36);
      holoCore.position.set(zw * 0.5, 78, 430);
      grp.add(holoCore);
      addSignboard(grp, "PRIME TOWER 18F • CYBER DECK", "#0e7490", "#e0f2fe", zw * 0.5, 146, 358, 240, 24, helpers);
    } else {
      // Floor 35 CLOUDS Luxury Sky Bar & Lounge (x = 1180)!
      addBox(grp, 240, 88, 36, 1180, 44, 372, getMat("#29201a", { rough: 0.5 }));
      addBox(grp, 210, 46, 8, 1180, 52, 391, getMat("#f59e0b", { emissive: "#f59e0b", ei: 0.9 }));
      addBox(grp, 220, 28, 22, 1180, 14, 412, getMat("#3f3126"));
      addBox(grp, 226, 4, 26, 1180, 29, 412, getMat("#e2d9cb", { rough: 0.35 }));
      addSignboard(grp, "CLOUDS 35TH FLOOR CAFÉ & BAR", "#b45309", "#fef08a", 1180, 102, 392, 230, 24, helpers);
      for (const tx of [480, 740, 1480]) {
        addCyl(grp, 22, 22, 3, tx, 22, 432, getMat("#e5dfd3", { rough: 0.4 }), 14);
        addCyl(grp, 3, 3, 22, tx, 11, 432, getMat("#334155", { metal: 0.7 }), 8);
        const cndl = new T.Mesh(geos.sphere, getMat("#fde047", { emissive: "#f59e0b", ei: 2.0 }));
        cndl.scale.set(6, 7, 6); cndl.position.set(tx, 27, 432); grp.add(cndl);
      }
    }

    // 3D Glass & Chrome Sky-Elevator Portal Doors for Floor 18 <-> Floor 35!
    for (const ev of zone.elevators || []) {
      const ex = ev.x || 1560;
      addBox(grp, 74, 104, 18, ex, 52, 366, getMat("#334155", { metal: 0.78, rough: 0.25 }));
      addBox(grp, 56, 86, 6, ex, 43, 376, getMat("#38bdf8", { emissive: "#0284c7", ei: 1.2, op: 0.55 }), false, false);
      addSignboard(grp, `🛗 LIFT -> FL.${ev.floorLabel || "35"}`, "#0369a1", "#fde047", ex, 114, 376, 128, 18, helpers);
    }

    addExitPortalArch(grp, zone, helpers);
    return {
      group: grp,
      lightingMode: isCyber ? "cyber" : "outdoor",
      update(game, timeMs) {
        if (holoCore) {
          holoCore.rotation.y = (timeMs || 0) * 0.0018;
          holoCore.rotation.x = Math.sin((timeMs || 0) * 0.0012) * 0.45;
        }
      }
    };
  }

  // =========================================================================
  // 5. MEIRINGEN SWISS AIR FORCE BASE 3D (ZONE 69 — 6,800PX JET GAUNTLET!)
  // =========================================================================
  function buildAirBase3D(zone, isNight, helpers) {
    const T = window.THREE;
    const grp = new T.Group();
    const zw = zone.width || 6800;

    // 1. Sector 1 Military Runway Tarmac (x = 0..1100) + Canyon Floor (x = 1100..6800)
    const rwyMat = getCanvasMat("airbase_rwy", 512, 256, (g, w, h) => {
      g.fillStyle = "#262f3b"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#f8fafc";
      g.fillRect(0, 12, w, 5); g.fillRect(0, h - 17, w, 5);
      for (let x = 20; x < w; x += 64) g.fillRect(x, h * 0.5 - 3, 36, 6);
    }, { repeatX: 4, repeatY: 1, rough: 0.84 });
    addBox(grp, 1200, 14, 460, 560, -7, 540, rwyMat, false, true);

    // Alpine Haslital Granite Cliffs + Rock-Cut Swiss Cavern Jet Hangars!
    addBox(grp, 1200, 260, 140, 560, 130, 250, getMat("#525c69", { rough: 0.92 }));
    for (const hx of [280, 620, 920]) {
      addBox(grp, 150, 86, 20, hx, 43, 322, getMat("#1e293b", { rough: 0.6 }));
      addBox(grp, 160, 12, 24, hx, 92, 322, getMat("#dc2626", { emissive: "#dc2626", ei: 0.45 }));
      addSignboard(grp, "SWISS AIR FORCE • F/A-18", "#991b1b", "#ffffff", hx, 92, 335, 144, 18, helpers);
    }
    // Spinning ATC Radar Dome
    addCyl(grp, 12, 16, 120, 460, 60, 300, getMat("#cbd5e1", { rough: 0.45 }), 10);
    const radar = new T.Mesh(geos.sphere, getMat("#f8fafc", { rough: 0.3 }));
    radar.scale.set(42, 42, 42); radar.position.set(460, 136, 300); grp.add(radar);

    // Sectors 2–3 Sweeping Alpine Canyon Floor (y = -110) + Pine Ridges + Mountain Peaks!
    const canFloor = new T.Mesh(geos.plane, getMat("#426038", { rough: 0.92 }));
    canFloor.scale.set(zw + 1200, 1, 2200);
    canFloor.position.set(zw * 0.5 + 400, -110, 560);
    grp.add(canFloor);
    if (helpers && helpers.sharedWaterMat) {
      const aare = new T.Mesh(geos.plane, helpers.sharedWaterMat);
      aare.scale.set(zw + 800, 1, 180);
      aare.position.set(zw * 0.5 + 500, -108, 610);
      grp.add(aare);
    }
    addAlpineMountainBackdrop(grp, zw + 800, 120, { baseY: -100, baseH: 480, rockCol: "#4a596a" });

    // Sculpted 3D Parked FREE Swiss F/A-18 Hornet Fighter Jet on Runway (hides automatically once player takes off!)
    const parkedJet = new T.Group();
    parkedJet.position.set(515, 10, 540);
    const jetGrey = getMat("#64748b", { metal: 0.58, rough: 0.34 });
    const jetRed = getMat("#dc2626", { rough: 0.42 });
    addBox(parkedJet, 64, 10, 14, 0, 6, 0, jetGrey);
    addBox(parkedJet, 20, 7, 10, 36, 5, 0, getMat("#1e293b", { rough: 0.35 }));
    addBox(parkedJet, 24, 3.5, 58, -2, 6, 0, jetGrey);
    addBox(parkedJet, 14, 3, 28, -26, 7, 0, jetGrey);
    addBox(parkedJet, 12, 16, 2.5, -24, 15, -7, jetRed);
    addBox(parkedJet, 12, 16, 2.5, -24, 15, 7, jetRed);
    const canopy = new T.Mesh(geos.sphere, getMat("#38bdf8", { emissive: "#0284c7", ei: 0.85, metal: 0.8, rough: 0.12 }));
    canopy.scale.set(22, 9, 10); canopy.position.set(14, 12, 0); parkedJet.add(canopy);
    grp.add(parkedJet);

    // Pool of LIVE 3D Glowing HDR Aerial Boost Rings synced 1:1 with game.airRings!
    const ringPool = [];
    for (let i = 0; i < 8; i++) {
      const rm = new T.Mesh(geos.torus, getMat("#38bdf8", { emissive: "#38bdf8", ei: 2.3 }));
      rm.scale.set(52, 52, 52);
      rm.rotation.y = Math.PI * 0.5;
      rm.visible = false;
      grp.add(rm);
      ringPool.push(rm);
    }
    addExitPortalArch(grp, zone, helpers);

    return {
      group: grp,
      lightingMode: "outdoor",
      update(game, timeMs) {
        parkedJet.visible = !(game && game.player && game.player.inFighterJet);
        const rings = (game && game.airRings) || [];
        for (let i = 0; i < ringPool.length; i++) {
          const m = ringPool[i];
          const r = rings[i];
          if (!r) { m.visible = false; continue; }
          m.visible = true;
          m.position.set(r.x, r.y || 118, r.z || 545);
          m.rotation.x = (timeMs || 0) * (r.passed ? 0.005 : 0.002) + i;
          m.material = getMat(r.passed ? "#22c55e" : "#38bdf8", { emissive: r.passed ? "#22c55e" : "#38bdf8", ei: r.passed ? 1.8 : 2.5 });
        }
      }
    };
  }

  // =========================================================================
  // 6. KKW LEIBSTADT NUCLEAR POWER PLANT 3D (ZONE 71 — HYPERBOLIC COOLING TOWER!)
  // =========================================================================
  function buildNuclearPlant3D(zone, isNight, helpers) {
    const T = window.THREE;
    const grp = new T.Group();
    const zw = zone.width || 2860;

    // Industrial Reinforced Concrete Tank Combat Courtyard with Yellow/Black Hazard Borders!
    const yardMat = getCanvasMat("nuke_yard", 256, 256, (g, w, h) => {
      g.fillStyle = "#5b646e"; g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(15,23,42,0.18)"; g.lineWidth = 2;
      for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
    }, { repeatX: 16, repeatY: 4, rough: 0.86 });
    addBox(grp, zw + 600, 14, 520, zw * 0.5, -7, 540, yardMat, false, true);
    addBox(grp, zw + 400, 2, 10, zw * 0.5, 1, 386, getMat("#eab308", { rough: 0.55 }), false, true);
    addBox(grp, zw + 400, 2, 10, zw * 0.5, 1, 704, getMat("#eab308", { rough: 0.55 }), false, true);

    // Surrounding Aargau Green Meadow & Woodland Valley (eliminates sky void behind courtyard!)
    const valleyGrass = new T.Mesh(geos.plane, getMat("#4e6d3d", { rough: 0.92 }));
    valleyGrass.scale.set(zw + 2600, 1, 2600);
    valleyGrass.position.set(zw * 0.5, -14, 340);
    grp.add(valleyGrass);
    for (let tx = 80; tx < zw - 80; tx += 220) {
      if (Math.abs(tx - 640) < 170 || Math.abs(tx - 1380) < 170) continue;
      addTree(grp, tx, 285, true, 1.0, "forest");
    }

    // Rhine River shimmering along South Perimeter!
    if (helpers && helpers.sharedWaterMat) {
      const rhine = new T.Mesh(geos.plane, helpers.sharedWaterMat);
      rhine.scale.set(zw + 1600, 1, 640);
      rhine.position.set(zw * 0.5, -4, 1045);
      grp.add(rhine);
    }

    // ICONIC TWIN 3D HYPERBOLIC COOLING TOWERS (LatheGeometry — framed right from spawn!) + Rising Steam Plumes!
    const towerXs = [640, 1380];
    const towerZ = 185;
    const concMat = getMat("#b8bec4", { rough: 0.84 });
    const steamPuffs = [];
    const steamMat = getMat("#f1f5f9", { rough: 0.95, op: 0.72 });
    for (let ti = 0; ti < towerXs.length; ti++) {
      const tx = towerXs[ti];
      const th = ti === 0 ? 290 : 330;
      const tr = ti === 0 ? 128 : 148;
      if (geos.coolingTower) {
        const ct = new T.Mesh(geos.coolingTower, concMat);
        ct.scale.set(tr, th, tr);
        ct.position.set(tx, -10, towerZ);
        ct.castShadow = true; ct.receiveShadow = true;
        grp.add(ct);
      } else {
        addCyl(grp, tr * 0.55, tr * 0.85, th, tx, th * 0.5 - 10, towerZ, concMat, 20);
      }
      for (let i = 0; i < 4; i++) {
        const sp = new T.Mesh(geos.sphere, steamMat);
        sp.position.set(tx, th + i * 24, towerZ);
        grp.add(sp);
        steamPuffs.push({ mesh: sp, tx, baseH: th - 8, phase: (i / 4) + ti * 0.33 });
      }
    }

    // Domed Reactor Containment Vessel + Turbine Hall + High-Voltage Substation!
    const rx = 1020, rz = 235;
    addCyl(grp, 88, 90, 128, rx, 60, rz, getMat("#cbd2d9", { rough: 0.72 }), 20);
    const dome = new T.Mesh(geos.sphere, getMat("#94a3b8", { rough: 0.65, metal: 0.25 }));
    dome.scale.set(176, 118, 176); dome.position.set(rx, 124, rz); dome.castShadow = true; grp.add(dome);
    addBox(grp, 420, 96, 120, 2020, 48, 255, getMat("#64748b", { rough: 0.68, metal: 0.28 }));
    addSignboard(grp, "KKW LEIBSTADT • REACTOR SECTOR", "#ca8a04", "#090d16", rx, 76, rz + 92, 224, 24, helpers);
    // High-Voltage Pylons
    for (const px of [340, 1700, 2520]) {
      addCyl(grp, 3.5, 11, 148, px, 74, 336, getMat("#64748b", { metal: 0.75 }), 4);
      addBox(grp, 64, 5, 5, px, 126, 336, getMat("#94a3b8", { metal: 0.75 }));
      const bcn = new T.Mesh(geos.sphere, getMat("#ef4444", { emissive: "#ef4444", ei: 2.2 }));
      bcn.scale.set(8, 8, 8); bcn.position.set(px, 152, 336); grp.add(bcn);
    }

    // Parked FREE Swiss Panzer 87 Battle Tank at KKW Leibstadt Depot (hides when boarded!)
    const parkedNucTank = new T.Group();
    parkedNucTank.position.set(zone.tankDepotX || 600, 0, 545);
    const oliveM = getMat("#3f5a36", { rough: 0.62, metal: 0.35 });
    addBox(parkedNucTank, 62, 16, 36, 0, 12, 0, oliveM);
    addBox(parkedNucTank, 66, 10, 8, 0, 6, -18, getMat("#1e293b", { rough: 0.8 }));
    addBox(parkedNucTank, 66, 10, 8, 0, 6, 18, getMat("#1e293b", { rough: 0.8 }));
    addBox(parkedNucTank, 34, 12, 24, -2, 24, 0, oliveM);
    addBox(parkedNucTank, 44, 4.2, 4.2, 28, 25, 0, getMat("#1f2937", { metal: 0.72, rough: 0.3 }));
    grp.add(parkedNucTank);

    // 3 Live Interactive 3D Nuclear Reactor Control Consoles (Amber Locked -> Blazing Emerald Secured!)
    const nucConMeshes = [];
    for (const con of zone.nuclearConsoles || []) {
      const cg = new T.Group();
      cg.position.set(con.x, 0, 404);
      addBox(cg, 34, 44, 24, 0, 22, 0, getMat("#1e293b", { metal: 0.65, rough: 0.35 }));
      const scr = addBox(cg, 26, 16, 4, 0, 34, 12.5, getMat("#f59e0b", { emissive: "#f59e0b", ei: 2.3 }), false, false);
      const bcn = new T.Mesh(geos.sphere, getMat("#f59e0b", { emissive: "#f59e0b", ei: 2.4 }));
      bcn.scale.set(10, 10, 10); bcn.position.set(0, 52, 0); cg.add(bcn);
      grp.add(cg);
      nucConMeshes.push({ id: con.id, scr, bcn });
    }

    addExitPortalArch(grp, zone, helpers);
    return {
      group: grp,
      lightingMode: "outdoor",
      update(game, timeMs) {
        parkedNucTank.visible = !(game && game.player && game.player.inTank);
        const nucOp = game && game.story && game.story.specialOps ? game.story.specialOps.nuclear : null;
        for (const cm of nucConMeshes) {
          const ok = Boolean(nucOp && (nucOp.completed || (nucOp.consolesSecured && nucOp.consolesSecured.has(cm.id))));
          const col = ok ? "#22c55e" : "#f59e0b";
          cm.scr.material = getMat(col, { emissive: col, ei: 2.3 });
          cm.bcn.material = getMat(col, { emissive: col, ei: 2.5 });
          cm.bcn.position.y = 52 + Math.sin((timeMs || 0) * 0.005) * 4;
        }
        const t = (timeMs || 0) * 0.00028;
        for (const sp of steamPuffs) {
          const u = (sp.phase + t) % 1;
          sp.mesh.position.set(sp.tx + u * 80, sp.baseH + u * 155, towerZ - u * 30);
          const sc = 72 + u * 92;
          sp.mesh.scale.set(sc, sc * 0.65, sc);
        }
      }
    };
  }

  // =========================================================================
  // 7. GOTTHARD ALPINE FORTRESS BUNKER 3D (ZONE 72 — ANIMATED BLAST GATES!)
  // =========================================================================
  function buildGotthardBunker3D(zone, isNight, helpers) {
    const T = window.THREE;
    const grp = new T.Group();
    const zw = zone.width || 2880;

    // Concrete Tactical Tunnel Floor with Yellow Guidance Stripes
    const flMat = getCanvasMat("bunker_floor", 256, 256, (g, w, h) => {
      g.fillStyle = "#3f4752"; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 240; i++) {
        g.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.06)";
        g.fillRect((i * 47) % w, (i * 31) % h, 5, 4);
      }
    }, { repeatX: 16, repeatY: 4, rough: 0.85 });
    addBox(grp, zw + 400, 14, 420, zw * 0.5, -7, 546, flMat, false, true);
    addBox(grp, zw + 300, 1.5, 6, zw * 0.5, 0.8, 412, getMat("#f59e0b", { rough: 0.55 }), false, true);
    addBox(grp, zw + 300, 1.5, 6, zw * 0.5, 0.8, 682, getMat("#f59e0b", { rough: 0.55 }), false, true);

    // Carved Alpine Granite Wall + Heavy Concrete Vault Arch Ribs + Warm Amber Cage Lights!
    addBox(grp, zw + 400, 210, 96, zw * 0.5, 105, 336, getMat("#363d47", { rough: 0.92 }));
    for (let rx = 180; rx < zw - 80; rx += 220) {
      addBox(grp, 24, 214, 34, rx, 107, 378, getMat("#4e5662", { rough: 0.85 }));
      addBox(grp, 24, 22, 340, rx, 206, 535, getMat("#4e5662", { rough: 0.85 }), false, false);
      const lamp = new T.Mesh(geos.sphere, getMat("#fde68a", { emissive: "#f59e0b", ei: 2.3 }));
      lamp.scale.set(12, 10, 12); lamp.position.set(rx + 110, 168, 392); grp.add(lamp);
    }
    addSignboard(grp, "SCHWEIZER RÉDUIT • GOTTHARD FORTRESS", "#b45309", "#fef08a", 640, 142, 386, 260, 24, helpers);

    // LIVE ANIMATED 3D ARMORED BLAST BULKHEAD DOORS (gate1@1290, gate2@2040)!
    const gateMeshes = [];
    const hazardMat = getCanvasMat("bunker_blast_door", 256, 256, (g, w, h) => {
      g.fillStyle = "#334155"; g.fillRect(0, 0, w, h);
      g.strokeStyle = "#1e293b"; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
      g.fillStyle = "#eab308";
      for (let i = -h; i < w + h; i += 36) {
        g.beginPath(); g.moveTo(i, h - 42); g.lineTo(i + 18, h - 42); g.lineTo(i - 6, h); g.lineTo(i - 24, h); g.closePath(); g.fill();
      }
    }, { rough: 0.5, metal: 0.6 });

    for (const gt of zone.bunkerGates || []) {
      // Heavy Steel Door Frame Pillars
      addBox(grp, 28, 178, 34, gt.x, 89, 392, getMat("#1e293b", { metal: 0.7 }));
      addBox(grp, 28, 178, 34, gt.x, 89, 706, getMat("#1e293b", { metal: 0.7 }));
      addBox(grp, 32, 26, 348, gt.x, 184, 549, getMat("#1e293b", { metal: 0.7 }));
      // Sliding Armored Blast Door Leaf
      const leaf = addBox(grp, 18, 164, 306, gt.x, 82, 549, hazardMat, true, true);
      // Security Override Console Terminal just West of Gate!
      const cx = gt.consoleX || (gt.x - 75);
      addBox(grp, 26, 44, 24, cx, 22, 412, getMat("#1e293b", { metal: 0.6 }));
      const led = addBox(grp, 18, 14, 6, cx, 36, 425, getMat("#ef4444", { emissive: "#ef4444", ei: 2.2 }), false, false);
      gateMeshes.push({ id: gt.id, leaf, led });
    }

    // Live 3D Deep Redoubt Command Terminal at end of Bunker Vault (x = bunkerTerminalX || 2620)!
    const termX = zone.bunkerTerminalX || 2620;
    const termGrp = new T.Group();
    termGrp.position.set(termX, 0, 412);
    addBox(termGrp, 58, 44, 30, 0, 22, 0, getMat("#1e293b", { metal: 0.72, rough: 0.3 }));
    const termScr = addBox(termGrp, 44, 22, 4, 0, 38, 15.5, getMat("#facc15", { emissive: "#eab308", ei: 2.2 }), false, false);
    const termOrb = new T.Mesh(geos.sphere, getMat("#facc15", { emissive: "#f59e0b", ei: 2.6 }));
    termOrb.scale.set(13, 13, 13); termOrb.position.set(0, 62, 0); termGrp.add(termOrb);
    grp.add(termGrp);

    addExitPortalArch(grp, zone, helpers);
    return {
      group: grp,
      lightingMode: "bunker",
      update(game, timeMs) {
        const anims = (game && game.bunkerGateAnims) || {};
        for (const gm of gateMeshes) {
          const openF = Math.max(0, Math.min(1, anims[gm.id] || 0));
          gm.leaf.position.y = 82 + openF * 158;
          gm.leaf.visible = openF < 0.98;
          gm.led.material = getMat(openF > 0.5 ? "#22c55e" : "#ef4444", { emissive: openF > 0.5 ? "#22c55e" : "#ef4444", ei: 2.2 });
        }
        const bDone = Boolean(game && game.story && game.story.specialOps && game.story.specialOps.bunker && game.story.specialOps.bunker.completed);
        const tCol = bDone ? "#22c55e" : "#facc15";
        termScr.material = getMat(tCol, { emissive: tCol, ei: 2.2 });
        termOrb.material = getMat(tCol, { emissive: tCol, ei: 2.5 });
        termOrb.position.y = 62 + Math.sin((timeMs || 0) * 0.005) * 4.5;
      }
    };
  }

  // =========================================================================
  // 8. THUN BATTLE CITY TANK ARENA 3D (ZONE 140 — DESTRUCTIBLE BRICK WALLS!)
  // =========================================================================
  function buildTankBattle3D(zone, isNight, helpers) {
    const T = window.THREE;
    const grp = new T.Group();
    const zw = zone.width || 3600;

    // Armored Tank Proving Ground Dirt & Tread-Tracked Turf
    const dirtMat = getCanvasMat("tank_arena_dirt", 256, 256, (g, w, h) => {
      g.fillStyle = "#5c6648"; g.fillRect(0, 0, w, h);
      g.fillStyle = "rgba(82, 66, 44, 0.32)";
      g.fillRect(0, 44, w, 46); g.fillRect(0, 156, w, 52);
      for (let i = 0; i < 360; i++) {
        g.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.04)" : "rgba(20,18,12,0.08)";
        g.fillRect((i * 73) % w, (i * 41) % h, 5, 3);
      }
    }, { repeatX: 18, repeatY: 4, rough: 0.92 });
    addBox(grp, zw + 600, 14, 520, zw * 0.5, -7, 548, dirtMat, false, true);
    // Surrounding Bernese Alpine Proving-Ground Meadow Skirt (zero floating void!)
    const tankSkirt = new T.Mesh(geos.plane, getMat("#465f38", { rough: 0.94 }));
    tankSkirt.scale.set(zw + 2400, 1, 2600); tankSkirt.position.set(zw * 0.5, -14, 548); grp.add(tankSkirt);

    // Concrete Fortified Retaining Walls & Alpine Proving Ground Forest
    addBox(grp, zw + 400, 56, 26, zw * 0.5, 28, 356, getMat("#64748b", { rough: 0.84 }));
    addBox(grp, zw + 400, 32, 18, zw * 0.5, 16, 738, getMat("#475569", { rough: 0.86 }));
    for (let tx = 140; tx < zw - 120; tx += 220) {
      addTree(grp, tx, 310, true, 1.05, "forest");
      if (tx % 440 < 220) addTree(grp, tx + 90, 770, true, 0.9, "forest");
    }
    addAlpineMountainBackdrop(grp, zw, 160, { baseH: 340, rockCol: "#556474" });

    // Classic Battle City Golden Eagle HQ Bunker Monument (West Base x = 165)!
    addBox(grp, 74, 46, 74, 165, 23, 550, getMat("#991b1b", { rough: 0.82 }));
    addBox(grp, 48, 54, 48, 165, 27, 550, getMat("#1e293b", { metal: 0.65 }));
    const eagle = new T.Mesh(geos.sphere, getMat("#facc15", { emissive: "#eab308", ei: 1.5, metal: 0.75 }));
    eagle.scale.set(28, 22, 28); eagle.position.set(165, 62, 550); grp.add(eagle);
    addSignboard(grp, "THUN PANZER 87 • BATTLE CITY", "#ea580c", "#ffffff", 480, 78, 370, 220, 24, helpers);

    // Indestructible Riveted Steel Cover Blocks (synced with zone platforms!)
    const steelBlockMat = getCanvasMat("tank_steel_block", 128, 128, (g, w, h) => {
      g.fillStyle = "#94a3b8"; g.fillRect(0, 0, w, h);
      g.strokeStyle = "#334155"; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8);
      g.fillStyle = "#e2e8f0"; g.fillRect(14, 14, w - 28, h - 28);
      g.strokeStyle = "#475569"; g.lineWidth = 4; g.strokeRect(14, 14, w - 28, h - 28);
    }, { rough: 0.35, metal: 0.75 });
    for (const [sx, sz] of [[1700, 515], [2560, 575]]) {
      addBox(grp, 84, 54, 48, sx, 27, sz, steelBlockMat, true, true);
    }

    // Parked FREE Swiss Panzer 87 Battle Tank at Thun Proving Ground (hides once player rolls out!)
    const parkedBattleTank = new T.Group();
    parkedBattleTank.position.set(zone.tankDepotX || 460, 0, 548);
    const oliveT = getMat("#3f5a36", { rough: 0.62, metal: 0.35 });
    addBox(parkedBattleTank, 62, 16, 36, 0, 12, 0, oliveT);
    addBox(parkedBattleTank, 66, 10, 8, 0, 6, -18, getMat("#1e293b", { rough: 0.8 }));
    addBox(parkedBattleTank, 66, 10, 8, 0, 6, 18, getMat("#1e293b", { rough: 0.8 }));
    addBox(parkedBattleTank, 34, 12, 24, -2, 24, 0, oliveT);
    addBox(parkedBattleTank, 44, 4.2, 4.2, 28, 25, 0, getMat("#1f2937", { metal: 0.72, rough: 0.3 }));
    grp.add(parkedBattleTank);

    addExitPortalArch(grp, zone, helpers);
    return {
      group: grp,
      lightingMode: "outdoor",
      update(game) {
        parkedBattleTank.visible = !(game && game.player && game.player.inTank);
      }
    };
  }

  // =========================================================================
  // 9. ZÜRICH BOTANICAL LAWN DEFENSE 3D (ZONE 141 — PLANTS VS ZOMBIES 3D!)
  // =========================================================================
  function buildZombieLawn3D(zone, isNight, helpers) {
    const T = window.THREE;
    const grp = new T.Group();
    const zw = zone.width || 3200;

    // 1. Iconic Checkerboard Mowed Emerald Garden Turf (starts cleanly in front of house porch x=430..zw-200) + Surrounding Park Lawn Skirt!
    const parkSkirt = new T.Mesh(geos.plane, getMat("#426934", { rough: 0.92 }));
    parkSkirt.scale.set(zw + 2600, 1, 2600); parkSkirt.position.set(zw * 0.5, -12, 560); grp.add(parkSkirt);
    const lawnMat = getCanvasMat("pvz_checker_lawn", 256, 256, (g, w, h) => {
      const sz = 64;
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          g.fillStyle = (r + c) % 2 === 0 ? "#4c8a38" : "#3f782e";
          g.fillRect(c * sz, r * sz, sz, sz);
        }
      }
    }, { repeatX: 14, repeatY: 3, rough: 0.90 });
    const lawnW = zw - 580;
    addBox(grp, lawnW, 14, 340, 430 + lawnW * 0.5, -7, 560, lawnMat, false, true);
    // Cobblestone Zombie Approach Street on East Edge & Patio Deck on West!
    addBox(grp, 420, 14, 400, 220, -6, 560, getMat("#c5bdb0", { rough: 0.78 }), false, true);
    addBox(grp, 520, 14, 440, zw - 120, -6, 560, getMat("#4c5159", { rough: 0.85 }), false, true);

    // Cozy Swiss Timber Chalet Porch (Left Side x = 180) — REAL Sculpted Alpine Chalet .GLB + Fallback!
    const fbCh = new T.Group();
    addBox(fbCh, 220, 128, 320, 130, 64, 560, getMat("#8a5c38", { rough: 0.84 }));
    const chaletRoofMat = helpers && helpers.getRoofPBRMaterial ? helpers.getRoofPBRMaterial("terracotta_tile") : getMat("#8e4934", { rough: 0.82 });
    const chRoof = new T.Mesh(geos.cone4, chaletRoofMat);
    chRoof.scale.set(270, 66, 360); chRoof.position.set(130, 160, 560); chRoof.castShadow = true; fbCh.add(chRoof);
    addBox(fbCh, 12, 68, 46, 242, 34, 560, getMat("#fde68a", { emissive: "#f59e0b", ei: 0.65 }));
    for (const wz of [470, 650]) addBox(fbCh, 10, 32, 36, 242, 74, wz, getMat("#fef3c7", { emissive: "#f59e0b", ei: 0.55 }));
    grp.add(fbCh);
    const AssetsCh = window.ZCR && window.ZCR.WebAAAAssets;
    if (AssetsCh && AssetsCh.attachLazyModel) {
      AssetsCh.attachLazyModel(grp, "swiss_chalet", { x: 130, y: 0, z: 560, scale: 1.45, rotY: Math.PI * 0.5, fallbackGrp: fbCh });
    }
    // Stone Garden Wall & Glass Conservatory Dome along North Edge
    addBox(grp, zw, 38, 18, zw * 0.5, 19, 378, getMat("#c2bdb4", { rough: 0.84 }));
    for (let px = 440; px < zw - 180; px += 48) addBox(grp, 6, 26, 4, px, 13, 728, getMat("#f1f5f9", { rough: 0.75 }));
    const dome = new T.Mesh(geos.sphere, getMat("#bae6fd", { rough: 0.14, metal: 0.45, op: 0.68 }));
    dome.scale.set(280, 145, 180); dome.position.set(1480, 48, 250); grp.add(dome);
    addSignboard(grp, "ZÜRICH BOTANICAL LAWN DEFENSE", "#15803d", "#fef08a", 960, 72, 388, 236, 24, helpers);
    for (let tx = 480; tx < zw - 220; tx += 360) addTree(grp, tx, 330, false, 1.0, "olive");

    // 2. LIVE 3D POOLS FOR PLANTS, LAWNMOWERS & SUN ORBS!
    const plantPool = [];
    for (let i = 0; i < 14; i++) {
      const pg = new T.Group();
      const plotRing = new T.Mesh(geos.ring, getMat("#4ade80", { emissive: "#22c55e", ei: 1.5, ds: true }));
      plotRing.scale.set(24, 24, 1); plotRing.position.y = 1.6;
      const soil = addCyl(pg, 18, 20, 4, 0, 2, 0, getMat("#5c3d24", { rough: 0.95 }), 12);
      const stem = addCyl(pg, 3.5, 4.5, 22, 0, 13, 0, getMat("#16a34a", { rough: 0.6 }), 8);
      const head = new T.Mesh(geos.sphere, getMat("#22c55e", { rough: 0.4 }));
      head.scale.set(22, 22, 22); head.position.set(0, 28, 0);
      const snout = addCyl(pg, 5.5, 4.5, 16, 12, 28, 0, getMat("#16a34a", { rough: 0.4 }), 10);
      snout.rotation.z = Math.PI * 0.5;
      pg.add(plotRing, head);
      pg.userData = { plotRing, soil, stem, head, snout };
      pg.visible = false;
      grp.add(pg);
      plantPool.push(pg);
    }

    const mowerPool = [];
    for (let i = 0; i < 4; i++) {
      const mg = new T.Group();
      addBox(mg, 32, 12, 24, 0, 9, 0, getMat("#dc2626", { rough: 0.28, metal: 0.45 }));
      addBox(mg, 14, 12, 14, 2, 18, 0, getMat("#1e293b", { metal: 0.7 }));
      const hdl = addBox(mg, 24, 2.5, 20, -18, 24, 0, getMat("#cbd5e1", { metal: 0.8 }));
      hdl.rotation.z = 0.6;
      mg.visible = false;
      grp.add(mg);
      mowerPool.push(mg);
    }

    const sunPool = [];
    for (let i = 0; i < 8; i++) {
      const sg = new T.Mesh(geos.sphere, getMat("#fde047", { emissive: "#facc15", ei: 2.5 }));
      sg.scale.set(22, 22, 22);
      sg.visible = false;
      grp.add(sg);
      sunPool.push(sg);
    }

    addExitPortalArch(grp, zone, helpers);

    return {
      group: grp,
      lightingMode: "outdoor",
      update(game, timeMs) {
        const t = (timeMs || 0) * 0.004;
        const plants = (game && game.lawnPlants) || [];
        for (let i = 0; i < plantPool.length; i++) {
          const pg = plantPool[i];
          const pl = plants[i];
          if (!pl) { pg.visible = false; continue; }
          pg.visible = true;
          pg.position.set(pl.x, 0, pl.z);
          const u = pg.userData;
          const isEmpty = pl.kind === "empty";
          u.plotRing.visible = isEmpty;
          u.stem.visible = !isEmpty && pl.kind !== "wallnut";
          u.head.visible = !isEmpty;
          u.snout.visible = pl.kind === "peashooter" || pl.kind === "snowpea";
          if (isEmpty) {
            const pSc = 22 + Math.sin(t * 1.6 + i) * 3;
            u.plotRing.scale.set(pSc, pSc, 1);
          } else if (pl.kind === "sunflower") {
            u.head.material = getMat("#facc15", { emissive: "#eab308", ei: 1.1, rough: 0.35 });
            u.head.scale.set(24, 24, 14);
            u.head.position.set(0, 29 + Math.sin(t + i) * 2.5, 0);
          } else if (pl.kind === "snowpea") {
            const rec = (pl.shootAnim || 0) > 0 ? -4 : 0;
            u.head.material = getMat("#38bdf8", { emissive: "#0ea5e9", ei: 1.1, rough: 0.25 });
            u.snout.material = getMat("#7dd3fc", { emissive: "#38bdf8", ei: 1.3 });
            u.head.scale.set(22, 22, 22);
            u.head.position.set(rec, 28, 0);
            u.snout.position.set(12 + rec, 28, 0);
          } else if (pl.kind === "wallnut") {
            u.head.material = getMat("#a16207", { rough: 0.78 });
            u.head.scale.set(28, 34, 26);
            u.head.position.set(0, 18, 0);
          } else {
            const rec = (pl.shootAnim || 0) > 0 ? -4 : 0;
            u.head.material = getMat("#22c55e", { rough: 0.35 });
            u.snout.material = getMat("#16a34a", { rough: 0.35 });
            u.head.scale.set(22, 22, 22);
            u.head.position.set(rec, 28, 0);
            u.snout.position.set(12 + rec, 28, 0);
          }
        }
        const mowers = (game && game.lawnmowers) || [];
        for (let i = 0; i < mowerPool.length; i++) {
          const mg = mowerPool[i], mw = mowers[i];
          if (!mw || mw.done) { mg.visible = false; continue; }
          mg.visible = true;
          mg.position.set(mw.x, 0, mw.z);
        }
        const suns = (game && game.sunOrbs) || [];
        for (let i = 0; i < sunPool.length; i++) {
          const sg = sunPool[i], sun = suns[i];
          if (!sun) { sg.visible = false; continue; }
          sg.visible = true;
          sg.position.set(sun.x, Math.max(18, sun.y || 26) + Math.sin(t * 2 + i) * 4, sun.z);
        }
      }
    };
  }

  // =========================================================================
  // 10. THE GREAT WALL OF CHINA — BADALING & MUTIANYU 3D (ZONE 153 — 4,800PX!)
  // =========================================================================
  function buildGreatWall3D(zone, isNight, helpers) {
    const T = window.THREE;
    const grp = new T.Group();
    const zw = zone.width || 4800;

    // 1. REAL Photographed Ming Dynasty Granite Battlement Roadway (z = 388..684)
    const AssetsGW = window.ZCR && window.ZCR.WebAAAAssets;
    const gwDiff = AssetsGW && AssetsGW.getTexture("cobble", "diff", 24, 3);
    const stoneMat = gwDiff
      ? new T.MeshStandardMaterial({
          color: new T.Color("#b4b0a6"),
          map: gwDiff,
          normalMap: AssetsGW.getTexture("cobble", "nor", 24, 3) || null,
          normalScale: new T.Vector2(1.25, 1.25),
          roughnessMap: AssetsGW.getTexture("cobble", "rough", 24, 3) || null,
          roughness: 0.92, metalness: 0.04
        })
      : getCanvasMat("great_wall_stone", 256, 256, (g, w, h) => {
          g.fillStyle = "#8a877e"; g.fillRect(0, 0, w, h);
          const rw = 64, rh = 32;
          for (let r = 0; r < 8; r++) {
            const off = (r % 2) * 32;
            for (let c = -1; c <= 4; c++) {
              const tones = ["#8f8c83", "#827f76", "#969288", "#7b786f"];
              g.fillStyle = tones[(r * 7 + c * 3 + 16) % tones.length];
              g.fillRect(c * rw + off + 1, r * rh + 1, rw - 2, rh - 2);
            }
          }
        }, { repeatX: 24, repeatY: 3, rough: 0.88 });
    const wallSideMat = getMat("#928e84", { surface: "cobble", rep: 6 });

    // Elevated Great Wall Masonry Causeway resting atop a steep mountain spine!
    addBox(grp, zw + 600, 140, 326, zw * 0.5, -70, 536, wallSideMat, false, true);
    addBox(grp, zw + 600, 6, 308, zw * 0.5, -2, 536, stoneMat, false, true);

    // Authentic 3D Crenellated Stone Merlons along BOTH North & South Rampart Edges!
    const merlonMat = getMat("#a8a49a", { surface: "concrete", rep: 3 });
    addBox(grp, zw + 400, 18, 16, zw * 0.5, 9, 382, merlonMat, true, true);
    addBox(grp, zw + 400, 14, 14, zw * 0.5, 7, 692, merlonMat, true, true);
    for (let mx = 40; mx < zw - 20; mx += 52) {
      addBox(grp, 32, 22, 16, mx, 27, 382, merlonMat, true, true);
      addBox(grp, 30, 16, 14, mx, 20, 692, merlonMat, true, false);
    }

    // 7 Multi-Story Ming Dynasty Beacon Watchtowers (烽火台) + Arched Arrow Slits + Crimson Imperial Silk Banners!
    const roofTileMat = getMat("#5a626d", { surface: "roof_slate", rep: 3 });
    const slitMat = getMat(isNight ? "#fef08a" : "#18202c", { emissive: isNight ? "#f59e0b" : null, ei: 1.1, rough: 0.4 });
    const redMat = getMat("#a82424", { surface: "plaster", rep: 2, emissive: isNight ? "#991b1b" : null, ei: 0.35 });
    const banners = [];
    for (let ti = 0; ti < 7; ti++) {
      const tx = 420 + ti * 680;
      addBox(grp, 164, 96, 94, tx, 48, 330, wallSideMat, true, true);
      // Authentic Ming Watchtower arched brick arrow embrasures!
      for (const sx of [-44, 0, 44]) {
        addBox(grp, 18, 28, 4, tx + sx, 52, 378, slitMat, false, false);
        addBox(grp, 14, 18, 4, tx + sx, 126, 368, slitMat, false, false);
      }
      addBox(grp, 174, 14, 102, tx, 98, 330, merlonMat);
      addBox(grp, 134, 48, 72, tx, 126, 330, redMat);
      const pagRoof = new T.Mesh(geos.cone4, roofTileMat);
      pagRoof.scale.set(184, 36, 112); pagRoof.position.set(tx, 166, 330); pagRoof.castShadow = true; grp.add(pagRoof);
      // Warm Beacon Fire Brazier glowing on Watchtower Roof!
      const braz = new T.Mesh(geos.sphere, getMat("#f97316", { emissive: "#fb923c", ei: isNight ? 2.5 : 1.1 }));
      braz.scale.set(16, 18, 16); braz.position.set(tx, 190, 330); grp.add(braz);
      // Tall Flagpole + Fluttering Crimson War Banner
      addCyl(grp, 1.8, 2.2, 66, tx + 68, 128, 372, getMat("#451a03"), 6);
      const bnr = addBox(grp, 26, 38, 2, tx + 82, 142, 372, redMat, false, false);
      banners.push({ mesh: bnr, phase: ti * 0.9 });
    }

    // Tea & Jade Pavilion Shop (x = 1620)
    addSignboard(grp, "万里长城好汉茶坊 • TEA PAVILION", "#991b1b", "#fde047", 1620, 74, 379, 224, 24, helpers);

    // Rolling Emerald Yan Mountain Range & Real Photographed Grass Valleys on BOTH sides of the Wall!
    const valleyFloor = new T.Mesh(geos.plane, getMat("#52704a", { surface: "grass", rep: 14 }));
    valleyFloor.scale.set(zw + 1800, 1, 2600);
    valleyFloor.position.set(zw * 0.5, -138, 540);
    grp.add(valleyFloor);
    addAlpineMountainBackdrop(grp, zw + 600, 120, { baseY: -130, baseH: 380, rockCol: "#3a5a3a", noSnow: true });
    for (let tx = 140; tx < zw - 120; tx += 260) {
      addTree(grp, tx, 270, true, 1.1, "forest");
      addTree(grp, tx + 120, 765, false, 1.0, "autumn");
    }

    // 3 Interactive 3D Ming Dynasty Signal Fire Beacons (烽火台) prominently positioned on the Great Wall Battlement Deck for OP GREAT WALL!
    const gwBeacons = [];
    for (const [bi, bx] of [[1, 1100], [2, 2460], [3, 3820]]) {
      const bg = new T.Group();
      bg.position.set(bx, 0, 448);
      addCyl(bg, 18, 22, 20, 0, 10, 0, getMat("#78716c", { rough: 0.85 }), 10);
      addCyl(bg, 15, 12, 8, 0, 22, 0, getMat("#292524", { metal: 0.5, rough: 0.45 }), 10);
      const flame = new T.Mesh(geos.cone, getMat("#f97316", { emissive: "#fb923c", ei: 3.2 }));
      flame.scale.set(22, 44, 22); flame.position.set(0, 44, 0);
      const innerFlame = new T.Mesh(geos.sphere, getMat("#fef08a", { emissive: "#fde047", ei: 3.6 }));
      innerFlame.scale.set(16, 20, 16); innerFlame.position.set(0, 34, 0);
      const unlitRing = new T.Mesh(geos.ring, getMat("#fde047", { emissive: "#f59e0b", ei: 2.0, ds: true }));
      unlitRing.scale.set(28, 1, 28); unlitRing.position.set(0, 2, 0);
      bg.add(flame, innerFlame, unlitRing);
      grp.add(bg);
      gwBeacons.push({ id: bi, flame, innerFlame, unlitRing });
    }

    addExitPortalArch(grp, zone, helpers);
    return {
      group: grp,
      lightingMode: "outdoor",
      update(game, timeMs) {
        const t = (timeMs || 0) * 0.004;
        for (const b of banners) b.mesh.rotation.y = Math.sin(t + b.phase) * 0.28;
        const litSet = game && game.story && game.story.specialOps && game.story.specialOps.greatWall && game.story.specialOps.greatWall.beaconsLit;
        for (const bk of gwBeacons) {
          const isLit = Boolean(litSet && litSet.has(bk.id));
          bk.flame.visible = isLit;
          bk.innerFlame.visible = isLit;
          bk.unlitRing.visible = !isLit;
          if (isLit) {
            const fl = 1 + Math.sin(t * 4.5 + bk.id) * 0.16;
            bk.flame.scale.set(24 * fl, 52 * fl, 24 * fl);
          } else {
            const pulse = 26 + Math.sin(t * 2.4 + bk.id) * 4;
            bk.unlitRing.scale.set(pulse, 1, pulse);
          }
        }
      }
    };
  }

  // =========================================================================
  // MASTER ROUTER: BUILDS THE RIGHT 3D WORLD FOR ANY OF THE 12 SPECIAL ARENAS!
  // =========================================================================
  function buildSpecialArena3D(zone, isNight, helpers) {
    ensureGeos();
    const Z = window.ZCR || {};
    const cfg = Z.getSpecialArenaConfig ? Z.getSpecialArenaConfig(zone.id) : null;
    const kind = (cfg && cfg.kind) || (
      zone.isSkiZone ? (zone.isTahoeSkiZone ? "tahoe_ski" : "ski_peak")
      : zone.isParaglideZone ? "paraglide"
      : zone.isIndoorPool ? "hallenbad"
      : zone.id === 19 ? "prime_cyber"
      : zone.id === 20 ? "prime_clouds"
      : zone.isAirBaseZone ? "air_base"
      : zone.isNuclearPlantZone ? "nuclear_plant"
      : zone.isBunkerZone ? "swiss_bunker"
      : zone.isTankBattleZone ? "tank_battle"
      : zone.isZombieLawnZone ? "zombie_lawn"
      : zone.isGreatWallZone ? "great_wall"
      : null
    );
    if (!kind) return null;

    if (kind === "ski_peak" || kind === "tahoe_ski") return buildSkiResort3D(zone, isNight, helpers);
    if (kind === "paraglide") return buildParaglideCliff3D(zone, isNight, helpers);
    if (kind === "hallenbad") return buildHallenbadPool3D(zone, isNight, helpers);
    if (kind === "prime_cyber" || kind === "prime_clouds") return buildPrimeTowerInterior3D(zone, isNight, helpers);
    if (kind === "air_base") return buildAirBase3D(zone, isNight, helpers);
    if (kind === "nuclear_plant") return buildNuclearPlant3D(zone, isNight, helpers);
    if (kind === "swiss_bunker") return buildGotthardBunker3D(zone, isNight, helpers);
    if (kind === "tank_battle") return buildTankBattle3D(zone, isNight, helpers);
    if (kind === "zombie_lawn") return buildZombieLawn3D(zone, isNight, helpers);
    if (kind === "great_wall") return buildGreatWall3D(zone, isNight, helpers);
    return null;
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.WebAAASpecialScenes = {
    buildSpecialArena3D
  };
})();
