// Global City Ransom — Full 3D Architectural Train Stations & Monumental Global Landmarks Engine
// Restores EVERY real-life Swiss & Global Train Station (Zürich HB, Bahnhof Enge, Stadelhofen, Basel SBB,
// Luzern, Bern, Genève Cornavin, Zug, Aarau, Chur, Interlaken Ost, St. Moritz, Tokyo JR, Grand Central,
// London St Pancras, Paris Gare, Shanghai/Beijing HSR, SF Ferry Building/BART/Caltrain) AND ALL 60+
// Monumental Swiss, Bay Area & World Landmarks directly in Three.js 3D!
(function () {
  "use strict";

  const matCache = new Map();
  let geos = null;
  let assetsHooked = false;

  function ensureAssetsHook() {
    if (assetsHooked) return;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    if (!Assets) return;
    assetsHooked = true;
    Assets.onTexturesReady(() => matCache.clear());
  }

  function ensureGeos() {
    const T = window.THREE;
    ensureAssetsHook();
    if (geos || !T) return;
    geos = {
      box: new T.BoxGeometry(1, 1, 1),
      cyl8: new T.CylinderGeometry(0.5, 0.5, 1, 8),
      cyl16: new T.CylinderGeometry(0.5, 0.5, 1, 16),
      cone: new T.ConeGeometry(0.5, 1, 10),
      cone4: new T.ConeGeometry(0.707, 1, 4),
      sphere: new T.SphereGeometry(0.5, 14, 10),
      torus: new T.TorusGeometry(0.5, 0.14, 10, 28),
      halfArch: new T.TorusGeometry(0.5, 0.11, 8, 16, Math.PI)
    };
    geos.cone4.rotateY(Math.PI * 0.25);
  }

  function getMat(color, opts = {}) {
    const T = window.THREE;
    const surf = opts.surface || "";
    const rep = opts.rep || 2;
    const key = `lm_${surf}_${rep}_${color}_${opts.rough ?? 0.68}_${opts.metal ?? 0.15}_${opts.emissive || ""}_${opts.ei || 0}_${opts.op ?? 1}`;
    if (matCache.has(key)) return matCache.get(key);
    const p = {
      color: new T.Color(color || "#cbd5e1"),
      roughness: typeof opts.rough === "number" ? opts.rough : 0.72,
      metalness: typeof opts.metal === "number" ? opts.metal : 0.10
    };
    // Bind REAL Poly Haven CC0 Photographic PBR Maps to EVERY Train Station & Monumental Landmark!
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    if (Assets && surf) {
      const slugMap = {
        sandstone: "plaster",
        limestone: "plaster",
        granite: "concrete",
        concrete: "concrete",
        brick: "brick",
        slate: "roof_slate",
        clay_roof: "roof_clay",
        cobble: "cobble",
        pavers: "pavers"
      };
      const slug = slugMap[surf];
      if (slug) {
        const diff = Assets.getTexture(slug, "diff", rep, rep);
        const nor = Assets.getTexture(slug, "nor", rep, rep);
        const rgh = Assets.getTexture(slug, "rough", rep, rep);
        if (diff) p.map = diff;
        if (nor) {
          p.normalMap = nor;
          p.normalScale = new T.Vector2(surf === "brick" || surf === "clay_roof" ? 1.35 : 1.05, surf === "brick" || surf === "clay_roof" ? 1.35 : 1.05);
        }
        if (rgh) p.roughnessMap = rgh;
        p.roughness = surf === "slate" ? 0.86 : 0.92;
        p.metalness = surf === "slate" ? 0.08 : 0.03;
        p.envMapIntensity = 0.72;
      }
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

  function addCyl(parent, rt, rb, h, x, y, z, mat, seg = 12) {
    const T = window.THREE;
    const geo = seg === 16 ? geos.cyl16 : geos.cyl8;
    const m = new T.Mesh(geo, mat);
    m.scale.set(Math.max(rt, rb) * 2, h, Math.max(rt, rb) * 2);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function addSBBClock(parent, x, y, z, radius = 11, isNight = false) {
    const T = window.THREE;
    const rim = new T.Mesh(geos.cyl16, getMat("#1e293b", { metal: 0.7 }));
    rim.rotation.x = Math.PI * 0.5;
    rim.scale.set(radius * 2.2, 2.5, radius * 2.2);
    rim.position.set(x, y, z);
    const face = new T.Mesh(geos.cyl16, getMat("#ffffff", { emissive: isNight ? "#f8fafc" : null, ei: 0.9 }));
    face.rotation.x = Math.PI * 0.5;
    face.scale.set(radius * 1.9, 2.8, radius * 1.9);
    face.position.set(x, y, z + 0.4);
    const handH = addBox(parent, radius * 0.16, radius * 0.72, 1.4, x, y + radius * 0.2, z + 2.0, getMat("#090d16"), false, false);
    const handM = addBox(parent, radius * 0.65, radius * 0.14, 1.4, x + radius * 0.22, y, z + 2.1, getMat("#090d16"), false, false);
    // Iconic Swiss SBB red lollipop second hand!
    const sec = new T.Mesh(geos.sphere, getMat("#dc2626", { emissive: "#ef4444", ei: 0.8 }));
    sec.scale.set(radius * 0.34, radius * 0.34, 2.0);
    sec.position.set(x - radius * 0.38, y + radius * 0.32, z + 2.2);
    parent.add(rim, face, sec);
    return { rim, face, handH, handM, sec };
  }

  function addSign(parent, text, bg, fg, x, y, z, w, h, helpers) {
    const T = window.THREE;
    const sMat = helpers && helpers.getStoreSignMaterial
      ? helpers.getStoreSignMaterial(text, bg, fg)
      : getMat(bg, { emissive: bg, ei: 0.35 });
    const m = new T.Mesh(new T.PlaneGeometry(w, h), sMat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }

  // =========================================================================
  // 1. ALL REAL-LIFE 3D SWISS & GLOBAL RAILWAY STATIONS (NE BLOCK `b.hasStop`)
  // =========================================================================
  function buildRealStation3D(parent, style, bx, bz, bw, bd, bh, opts = {}, helpers = {}) {
    const T = window.THREE;
    ensureGeos();
    const grp = new T.Group();
    const cx = bx + bw * 0.5;
    const cz = bz + bd * 0.5;
    const frontZ = bz + bd;
    const isNight = Boolean(opts.isNight);
    const lbl = opts.stationLabel || "STATION";

    const sandMat = getMat("#d4be96", { surface: "sandstone", rep: 2 });
    const sandDark = getMat("#a8906a", { surface: "sandstone", rep: 2 });
    const creamMat = getMat("#ebe0c8", { surface: "limestone", rep: 2 });
    const granMat = getMat("#9b958d", { surface: "granite", rep: 2 });
    const winDark = getMat(isNight ? "#fef08a" : "#1d2a3a", { rough: 0.14, metal: 0.55, emissive: isNight ? "#f59e0b" : null, ei: isNight ? 1.15 : 0 });
    const slateMat = getMat("#5a6573", { surface: "slate", rep: 3 });
    const copperMat = getMat("#2e7d67", { rough: 0.45, metal: 0.42 });
    const glassArch = getMat("#bae6fd", { rough: 0.08, metal: 0.65, op: 0.56, emissive: isNight ? "#fef08a" : null, ei: isNight ? 0.45 : 0 });
    const warmHall = getMat(isNight ? "#fde68a" : "#2b3847", { emissive: isNight ? "#f59e0b" : null, ei: isNight ? 1.55 : 0.0, rough: 0.18, metal: 0.48 });
    const sbbBlue = getMat("#004b93", { rough: 0.36 });
    const steelWhite = getMat("#e2e8f0", { rough: 0.32, metal: 0.55 });
    const brickRed = getMat("#b44a3a", { surface: "brick", rep: 3 });
    const tileRed = getMat("#d8b09e", { surface: "clay_roof", rep: 3 });

    if (style === "zurich_hb") {
      // === ZÜRICH HAUPTBAHNHOF (1871 Jakob Friedrich Wanner — Authentic Google Street View Neo-Renaissance Sandstone Triumphal Arch!) ===
      // 1. Rusticated Dark Granite Base Plinth + Warm Honey-Sandstone Headhouse Wings
      addBox(grp, bw - 6, 20, bd - 24, cx, 10, cz + 2, granMat);
      addBox(grp, bw - 8, 76, bd - 28, cx, 58, cz + 2, sandMat);
      addBox(grp, bw - 2, 6, bd - 22, cx, 20, cz + 2, sandDark); // Plinth ledge
      addBox(grp, bw - 2, 6, bd - 22, cx, 54, cz + 2, sandDark); // Mid belt cornice
      addBox(grp, bw - 2, 8, bd - 20, cx, 96, cz + 2, creamMat); // Grand projecting upper entablature cornice
      // Crisp dark Neo-Renaissance arched windows on BOTH main wings (strictly outside corner pavilions — ZERO occlusion!)
      for (const wx of [bx + 84, bx + 108, bx + bw - 108, bx + bw - 84]) {
        addBox(grp, 14, 22, 3, wx, 36, frontZ - 10.6, winDark, false, false);
        addBox(grp, 18, 3.5, 4.5, wx, 48, frontZ - 10.2, creamMat, false, false);
        addBox(grp, 14, 26, 3, wx, 72, frontZ - 10.6, winDark, false, false);
        const wArch = new T.Mesh(geos.halfArch, creamMat);
        wArch.scale.set(14, 11, 5); wArch.position.set(wx, 83, frontZ - 10.0); grp.add(wArch);
      }
      // Steep Authentic Slate Mansard Roof + Twin Corner Neo-Renaissance Pavilions WITH Proud Front Windows & Copper Cresting!
      addBox(grp, bw - 14, 20, bd - 32, cx, 108, cz + 2, slateMat);
      for (const px of [bx + 36, bx + bw - 36]) {
        addBox(grp, 64, 116, bd - 22, px, 58, cz + 2, sandMat);
        addBox(grp, 68, 6, bd - 18, px, 54, cz + 2, sandDark);
        addBox(grp, 68, 6, bd - 18, px, 114, cz + 2, creamMat);
        // Proud 2-tier twin arched Neo-Renaissance windows directly on each corner pavilion front face!
        for (const pwo of [-14, 14]) {
          addBox(grp, 14, 22, 3.2, px + pwo, 36, frontZ - 7.8, winDark, false, false);
          addBox(grp, 14, 26, 3.2, px + pwo, 76, frontZ - 7.8, winDark, false, false);
          const pArch = new T.Mesh(geos.halfArch, creamMat);
          pArch.scale.set(14, 10, 4.8); pArch.position.set(px + pwo, 88, frontZ - 7.4); grp.add(pArch);
        }
        const cap = new T.Mesh(geos.cone4, slateMat);
        cap.scale.set(70, 34, bd - 18); cap.position.set(px, 134, cz + 2); grp.add(cap);
        addBox(grp, 24, 4, 6, px, 152, cz + 2, copperMat, false, false);
      }
      // 2. MONUMENTAL CENTRAL TRIUMPHAL ARCH PAVILION (3 TRUE ROUNDED STONE ARCHES + PAIRED CORINTHIAN COLUMNS!)
      addBox(grp, 148, 128, 36, cx, 64, frontZ - 16, creamMat);
      addBox(grp, 154, 8, 40, cx, 126, frontZ - 16, sandDark);
      // Paired Fluted Stone Columns standing PROUD in front of the 3 Grand Triumphal Arches!
      for (const px of [-66, -58, -24, -18, 18, 24, 58, 66]) {
        addCyl(grp, 3.4, 3.8, 92, cx + px, 48, frontZ + 5.8, creamMat, 10);
      }
      // Sculpted Attic Pediment & Stone Balustrade Crown
      addBox(grp, 116, 22, 26, cx, 138, frontZ - 12, creamMat);
      const ped = new T.Mesh(geos.cone4, sandDark);
      ped.scale.set(122, 22, 30); ped.position.set(cx, 158, frontZ - 12); grp.add(ped);
      // 3 Deep Recessed Semicircular Arched Entrance Portals with Carved Arch Voussoirs & Dark Wrought-Iron Glass Doors!
      const archInnerMat = getMat(isNight ? "#f59e0b" : "#15202e", { emissive: isNight ? "#f59e0b" : null, ei: isNight ? 1.55 : 0.0, rough: 0.16, metal: 0.62 });
      for (const ax of [-41, 0, 41]) {
        const aW = ax === 0 ? 30 : 24;
        const aH = ax === 0 ? 58 : 48;
        addBox(grp, aW, aH, 4, cx + ax, aH * 0.5, frontZ + 3.2, archInnerMat, false, false);
        const archRing = new T.Mesh(geos.halfArch, sandDark);
        archRing.scale.set(aW + 5, aW * 0.88, 6.5);
        archRing.position.set(cx + ax, aH, frontZ + 4.4);
        grp.add(archRing);
        // Semicircular dark glass fanlight filling the arch tympanum
        const fan = new T.Mesh(geos.cyl16, archInnerMat);
        fan.rotation.x = Math.PI * 0.5;
        fan.scale.set(aW - 1, 3.8, aW * 0.74);
        fan.position.set(cx + ax, aH, frontZ + 3.0);
        grp.add(fan);
      }
      // 3. Soaring Barrel-Vaulted Glass & Dark-Iron Wanner Hall Train Shed behind the Headhouse!
      const vault = new T.Mesh(geos.cyl16, glassArch);
      vault.rotation.z = Math.PI * 0.5;
      vault.scale.set(68, bw - 38, 68);
      vault.position.set(cx, 108, bz + 26);
      grp.add(vault);
      for (let rx = bx + 44; rx <= bx + bw - 44; rx += 38) {
        const rib = new T.Mesh(geos.cyl16, getMat("#1e293b", { metal: 0.78 }));
        rib.rotation.z = Math.PI * 0.5;
        rib.scale.set(70, 4.5, 70);
        rib.position.set(rx, 108, bz + 26);
        grp.add(rib);
      }
      // 4. Official SBB Station Clock + "SBB • ZÜRICH HB" Blue Fascia Sign + Bronze Alfred Escher Fountain Monument!
      addSBBClock(grp, cx, 138, frontZ + 4.2, 12.5, isNight);
      addBox(grp, 174, 22, 5, cx, 106, frontZ + 5.2, sbbBlue, false, false);
      addSign(grp, "SBB • ZÜRICH HB", "#004b93", "#ffffff", cx, 106, frontZ + 8.4, 168, 19, helpers);
      addCyl(grp, 20, 22, 6, cx - 102, 3, frontZ + 20, granMat, 12);
      addBox(grp, 18, 22, 18, cx - 102, 15, frontZ + 20, sandDark);
      addCyl(grp, 4.2, 5.2, 22, cx - 102, 36, frontZ + 20, getMat("#3f362c", { metal: 0.72, rough: 0.35 }), 8);

    } else if (style === "zurich_enge") {
      // === BAHNHOF ZÜRICH ENGE (1927 Otto & Werner Pfister — UNOBSTRUCTED Semicircular Ticino-Granite 11-Column Colonnade Arcade + Curved Hipped Terracotta Roof!) ===
      // Slim low granite back station hall strictly at rear (ZERO clipping into semicircular front drum & roof!)
      addBox(grp, bw - 28, 62, 46, cx, 31, bz + 26, granMat);
      addBox(grp, bw - 24, 14, 50, cx, 68, bz + 26, tileRed);
      // Signature Recessed Curved Semicircular Ticino-Granite Core Drum + Deep Warm-Lit Arched Loggia!
      const drumR = Math.min(bw * 0.45, 116);
      const drumCz = bz + 62;
      const innerDrum = new T.Mesh(geos.cyl16, getMat("#6b655e", { rough: 0.80 }));
      innerDrum.scale.set(drumR * 1.56, 62, drumR * 0.96);
      innerDrum.position.set(cx, 31, drumCz);
      innerDrum.castShadow = true; innerDrum.receiveShadow = true; grp.add(innerDrum);
      // Curved Stone Cornice Ring Above the Open 11-Column Semicircular Colonnade!
      const corniceRing = new T.Mesh(geos.cyl16, getMat("#c9c2b6", { rough: 0.70 }));
      corniceRing.scale.set(drumR * 2.02, 12, drumR * 1.30);
      corniceRing.position.set(cx, 62, drumCz);
      corniceRing.castShadow = true; grp.add(corniceRing);
      // Warm Glowing Arched Portal Recessed Inside the Semicircular Gallery!
      addBox(grp, 68, 42, 8, cx, 21, drumCz + drumR * 0.44, warmHall, false, false);
      // 11 Unobstructed Cylindrical Ticino-Granite Arcade Columns Sweeping Boldly Around Tessinerplatz!
      for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI;
        const colX = cx - Math.cos(a) * (drumR * 0.94);
        const colZ = drumCz + Math.sin(a) * (drumR * 0.60);
        addCyl(grp, 4.6, 5.2, 56, colX, 28, colZ, getMat("#ddd6ca", { rough: 0.66 }), 10);
      }
      // Unmistakable Curved Hipped Terracotta-Red Tile Roof Rising Proudly ABOVE the Colonnade (ZERO clipping!)
      const cRoof = new T.Mesh(geos.cone, tileRed);
      cRoof.scale.set(drumR * 2.16, 48, drumR * 1.42);
      cRoof.position.set(cx, 91, drumCz);
      cRoof.castShadow = true; grp.add(cRoof);
      // Central Clock Dormer + Iconic SBB Clock + "SBB • BAHNHOF ENGE" Blue Fascia!
      const frontArcZ = drumCz + drumR * 0.64;
      addBox(grp, 44, 24, 18, cx, 78, frontArcZ - 6, getMat("#c9c2b6", { rough: 0.70 }));
      addSBBClock(grp, cx, 78, frontArcZ + 4, 10.5, isNight);
      addBox(grp, 174, 20, 4, cx, 62, frontArcZ + 2, sbbBlue, false, false);
      addSign(grp, "SBB • BAHNHOF ENGE", "#004b93", "#ffffff", cx, 62, frontArcZ + 5, 168, 18, helpers);

    } else if (style === "zurich_stadelhofen") {
      // === BAHNHOF STADELHOFEN (1990 Santiago Calatrava — Sculptural White-Steel Ribbed Inclined Glass Canopy!) ===
      addBox(grp, bw - 20, 44, bd - 32, cx, 22, cz - 8, getMat("#cbd5e1", { rough: 0.55 }));
      // Slanted Translucent Glass & Steel Ribbed Spine Canopy!
      const canopy = addBox(grp, bw - 10, 6, 78, cx, 66, cz + 12, glassArch, true, false);
      canopy.rotation.x = 0.24;
      for (let rx = bx + 22; rx <= bx + bw - 22; rx += 28) {
        const rib = addBox(grp, 4.2, 68, 7.5, rx, 36, cz + 22, steelWhite, true, false);
        rib.rotation.x = -0.32;
        const strut = addBox(grp, 3.6, 56, 5.5, rx, 56, cz - 6, steelWhite, false, false);
        strut.rotation.x = 0.44;
      }
      addSBBClock(grp, cx, 48, frontZ - 4, 9.5, isNight);
      addSign(grp, "SBB • STADELHOFEN", "#004b93", "#ffffff", cx, 84, frontZ - 4, 168, 18, helpers);

    } else if (style === "basel_sbb") {
      // === BASEL SBB (1907 Cream-Ochre Neo-Baroque Limestone Palace + Twin Copper Cupolas!) ===
      addBox(grp, bw - 10, 86, bd - 24, cx, 43, cz + 4, creamMat);
      addBox(grp, bw - 16, 22, bd - 30, cx, 96, cz + 4, tileRed);
      for (const tx of [bx + 46, bx + bw - 46]) {
        addBox(grp, 48, 112, 48, tx, 56, frontZ - 26, sandMat);
        const dome = new T.Mesh(geos.sphere, copperMat);
        dome.scale.set(44, 34, 44); dome.position.set(tx, 122, frontZ - 26); grp.add(dome);
        addCyl(grp, 1.8, 3, 22, tx, 145, frontZ - 26, copperMat, 8);
      }
      addBox(grp, 96, 62, 14, cx, 31, frontZ - 6, warmHall, false, false);
      addSBBClock(grp, cx, 82, frontZ + 2, 11.5, isNight);
      addSign(grp, "BASEL SBB • SNCF", "#004b93", "#ffffff", cx, 102, frontZ + 2, 174, 19, helpers);

    } else if (style === "luzern") {
      // === LUZERN BAHNHOF (Calatrava Winged White Glass Portico + Freestanding 1896 Sandstone Torbogen Arch!) ===
      addBox(grp, bw - 18, 72, bd - 44, cx, 36, bz + (bd - 44) * 0.5 + 4, glassArch);
      const wingRoof = addBox(grp, bw - 6, 8, 92, cx, 82, cz - 2, steelWhite);
      wingRoof.rotation.x = -0.14;
      // Famous Freestanding 1896 Sandstone Triumphal Torbogen Arch in front!
      addBox(grp, 22, 68, 18, cx - 34, 34, frontZ - 12, sandMat);
      addBox(grp, 22, 68, 18, cx + 34, 34, frontZ - 12, sandMat);
      addBox(grp, 96, 22, 20, cx, 74, frontZ - 12, sandMat);
      const tTop = new T.Mesh(geos.sphere, copperMat);
      tTop.scale.set(34, 24, 22); tTop.position.set(cx, 94, frontZ - 12); grp.add(tTop);
      addSBBClock(grp, cx, 74, frontZ - 1, 9.5, isNight);
      addSign(grp, "SBB • LUZERN HB", "#004b93", "#ffffff", cx, 108, frontZ - 10, 162, 18, helpers);

    } else if (style === "bern") {
      // === BERN HB (Berner Sandstein + Sweeping Translucent Turquoise Glass "Baldachin" Wave Canopy on Y-Columns!) ===
      addBox(grp, bw - 14, 88, bd - 44, cx, 44, bz + (bd - 44) * 0.5 + 4, getMat("#b8aa8f", { rough: 0.78 }));
      const baldMat = getMat("#22d3ee", { rough: 0.12, metal: 0.35, op: 0.58, emissive: isNight ? "#06b6d4" : null, ei: 0.65 });
      addBox(grp, bw + 4, 8, 68, cx, 66, frontZ - 26, baldMat, false, false);
      for (let xC = bx + 36; xC <= bx + bw - 36; xC += 74) {
        addCyl(grp, 4, 4.5, 62, xC, 31, frontZ - 22, steelWhite, 8);
      }
      addSBBClock(grp, cx, 84, frontZ - 24, 11, isNight);
      addSign(grp, "SBB • BERN HB", "#004b93", "#ffffff", cx, 104, frontZ - 24, 158, 18, helpers);

    } else if (style === "geneva" || style === "lausanne" || style === "stgallen" || style === "neuchatel" || style === "fribourg" || style === "schaffhausen" || style === "swiss_heritage_sandstone") {
      // === CLASSIC SWISS LIMESTONE / ART DECO / JUGENDSTIL CFF/SBB PALACE STATIONS (Genève Cornavin, Lausanne, St. Gallen, Solothurn, etc.) ===
      addBox(grp, bw - 12, 86, bd - 22, cx, 43, cz + 4, creamMat);
      for (let px = bx + 28; px <= bx + bw - 28; px += 34) {
        addBox(grp, 8, 86, 6, px, 43, frontZ - 7, sandMat);
      }
      addBox(grp, bw - 8, 14, bd - 20, cx, 93, cz + 4, style === "stgallen" || style === "lausanne" ? copperMat : slateMat);
      addBox(grp, 74, 48, 8, cx, 24, frontZ - 6, warmHall, false, false);
      addSBBClock(grp, cx, 68, frontZ - 3, 10.5, isNight);
      addSign(grp, lbl.slice(0, 22), "#004b93", "#ffffff", cx, 108, frontZ - 3, 178, 19, helpers);

    } else if (style === "zug" || style === "aarau" || style === "chur" || style === "zurich_oerlikon") {
      // === CONTEMPORARY ARCHITECTURAL SWISS STATIONS (Zug LED Cube, Aarau Sky-Blue Cloud Roof, Chur Postautodeck Vault, Oerlikon Teal Canopies!) ===
      addBox(grp, bw - 16, 64, bd - 26, cx, 32, cz + 2, getMat("#334155", { rough: 0.42, metal: 0.45 }));
      addBox(grp, bw - 22, 46, bd - 20, cx, 28, cz + 4, glassArch, false, false);
      if (style === "zug") {
        // Luminous LED Light-Art Cube on top of Zug Station!
        addBox(grp, 96, 48, 56, cx, 88, cz + 4, getMat("#38bdf8", { emissive: "#0ea5e9", ei: isNight ? 1.8 : 0.75, op: 0.85 }));
      } else if (style === "aarau") {
        // Sky-blue inflatable ETFE "Wolke" Cloud Roof!
        const cloud = new T.Mesh(geos.sphere, getMat("#7dd3fc", { rough: 0.25, emissive: "#38bdf8", ei: isNight ? 0.9 : 0.3 }));
        cloud.scale.set(bw, 36, bd); cloud.position.set(cx, 76, cz + 4); grp.add(cloud);
      } else if (style === "chur") {
        const chVault = new T.Mesh(geos.cyl16, glassArch);
        chVault.rotation.z = Math.PI * 0.5;
        chVault.scale.set(52, bw - 14, 52); chVault.position.set(cx, 74, cz + 4); grp.add(chVault);
      } else {
        addBox(grp, bw + 6, 8, bd - 8, cx, 68, cz + 4, getMat("#14b8a6", { emissive: "#0d9488", ei: isNight ? 1.1 : 0.35, op: 0.78 }));
      }
      addSBBClock(grp, cx, 52, frontZ - 2, 9.5, isNight);
      addSign(grp, lbl.slice(0, 22), "#004b93", "#ffffff", cx, 118, frontZ - 2, 178, 19, helpers);

    } else if (style === "interlaken_ost" || style === "st_moritz" || style === "zermatt" || style === "swiss_rhb_alpine") {
      // === ALPINE SWISS TIMBER & STONE RAILWAY STATIONS (Interlaken Ost, St. Moritz RhB Clock Tower, Zermatt MGB!) ===
      addBox(grp, bw - 20, 68, bd - 26, cx, 34, cz + 4, getMat("#e7dec8", { rough: 0.76 }));
      addBox(grp, bw - 10, 12, bd - 18, cx, 72, cz + 4, getMat("#5c3a21", { rough: 0.72 }));
      const roof = new T.Mesh(geos.cone4, tileRed);
      roof.scale.set(bw - 6, 36, bd - 12); roof.position.set(cx, 94, cz + 4); grp.add(roof);
      // Iconic Corner Alpine Clock Tower (Uhrturm)
      addBox(grp, 34, 116, 34, bx + 36, 58, frontZ - 24, creamMat);
      const spire = new T.Mesh(geos.cone4, copperMat);
      spire.scale.set(36, 32, 36); spire.position.set(bx + 36, 132, frontZ - 24); grp.add(spire);
      addSBBClock(grp, bx + 36, 98, frontZ - 5, 9.5, isNight);
      addSign(grp, lbl.slice(0, 22), style === "st_moritz" || style === "zermatt" ? "#b91c1c" : "#004b93", "#ffffff", cx + 18, 56, frontZ - 6, 168, 18, helpers);

    } else if (style === "sf_ferry_bart") {
      // === SAN FRANCISCO FERRY BUILDING (1898 Sandstone Arcade + Slender Iconic 245ft Clock Tower!) ===
      addBox(grp, bw - 8, 66, bd - 24, cx, 33, cz + 4, creamMat);
      for (let ax = bx + 28; ax <= bx + bw - 28; ax += 32) {
        addBox(grp, 16, 36, 6, ax, 18, frontZ - 7, warmHall, false, false);
      }
      addBox(grp, 42, 235, 42, cx, 118, cz + 4, creamMat);
      const fCap = new T.Mesh(geos.cone4, copperMat);
      fCap.scale.set(44, 34, 44); fCap.position.set(cx, 252, cz + 4); grp.add(fCap);
      addSBBClock(grp, cx, 186, cz + 27, 15, isNight);
      addSign(grp, "SF FERRY BUILDING", "#0284c7", "#ffffff", cx, 78, frontZ - 5, 178, 19, helpers);

    } else if (style === "paris_gare_de_lyon") {
      // === PARIS GARE DE LYON (1900 Marius Toudoire Belle Époque Masterpiece — Iconic 67m Tour de l'Horloge Corner Clock Tower, Sweeping Glass Lunette Arches & PLM Coats of Arms!) ===
      const parisStone = getMat("#efe7d4", { surface: "limestone", rep: 2 });
      const parisTrim = getMat("#d6c7a8", { surface: "sandstone", rep: 2 });
      const ironDark = getMat("#1e293b", { metal: 0.78, rough: 0.34 });
      const goldMat = getMat("#d97706", { metal: 0.72, rough: 0.28, emissive: isNight ? "#f59e0b" : null, ei: isNight ? 0.55 : 0 });
      // 1. Main Belle Époque Cut-Limestone Facade + Steep Charcoal-Slate Mansard Roof & Corner Pavilions
      addBox(grp, bw - 8, 92, bd - 24, cx, 46, cz + 2, parisStone);
      addBox(grp, bw - 2, 6, bd - 20, cx, 50, cz + 2, parisTrim);
      addBox(grp, bw - 2, 8, bd - 18, cx, 92, cz + 2, parisTrim);
      addBox(grp, bw - 14, 20, bd - 30, cx, 106, cz + 2, slateMat);
      // Ornate Sculpted Central Roof Pavilion & Flanking Mansard Dormers
      addBox(grp, 94, 24, 24, cx - 12, 114, frontZ - 14, parisStone);
      const cDom = new T.Mesh(geos.cone4, slateMat);
      cDom.scale.set(98, 24, 28); cDom.position.set(cx - 12, 138, frontZ - 14); grp.add(cDom);
      addBox(grp, 36, 4, 4, cx - 12, 151, frontZ - 14, goldMat, false, false);
      // 2. Three Sweeping Belle Époque Glass-and-Iron Lunette Entrance Arches + Painted PLM Coats of Arms (Lyon, Marseille, Nice!)
      const plmCols = ["#dc2626", "#0284c7", "#eab308", "#16a34a"];
      for (let i = 0; i < 3; i++) {
        const ax = cx - 78 + i * 58;
        const aW = i === 1 ? 42 : 34;
        const aH = i === 1 ? 56 : 48;
        addBox(grp, aW, aH, 4, ax, aH * 0.5, frontZ - 8.5, warmHall, false, false);
        const lun = new T.Mesh(geos.cyl16, glassArch);
        lun.rotation.x = Math.PI * 0.5; lun.scale.set(aW, 4, aW * 0.85); lun.position.set(ax, aH, frontZ - 8.2); grp.add(lun);
        const ring = new T.Mesh(geos.halfArch, parisTrim);
        ring.scale.set(aW + 6, aW * 0.9, 6); ring.position.set(ax, aH, frontZ - 7.4); grp.add(ring);
        // Sculpted PLM City Coat-of-Arms Shield above arch pier
        addBox(grp, 10, 13, 3.5, ax + aW * 0.5 + 8, 74, frontZ - 7.5, getMat(plmCols[i % plmCols.length], { rough: 0.4 }), false, false);
      }
      // 3. Dark Wrought-Iron & Glass Barrel-Vaulted Train Shed rising behind the limestone palace
      const shed = new T.Mesh(geos.cyl16, glassArch);
      shed.rotation.z = Math.PI * 0.5; shed.scale.set(72, bw - 34, 72); shed.position.set(cx - 8, 102, bz + 24); grp.add(shed);
      for (let rx = bx + 36; rx <= bx + bw - 54; rx += 36) {
        const rib = new T.Mesh(geos.cyl16, ironDark);
        rib.rotation.z = Math.PI * 0.5; rib.scale.set(74, 4, 74); rib.position.set(rx, 102, bz + 24); grp.add(rib);
      }
      // 4. UNMISTAKABLE 67m CORNER TOUR DE L'HORLOGE (France's "Big Ben" — Square Belfry Clock Tower with 4 Giant 6.5m Illuminated Clock Dials + Steep Slate Dome Spire!)
      const tx = bx + bw - 34;
      const tz = frontZ - 26;
      addBox(grp, 46, 178, 46, tx, 89, tz, parisStone);
      // Corner pilasters, stone balcony balustrades & ornate corbel cornices
      for (const oxP of [-21, 21]) {
        for (const ozP of [-21, 21]) {
          addBox(grp, 6, 174, 6, tx + oxP, 87, tz + ozP, parisTrim, false, false);
        }
      }
      addBox(grp, 54, 7, 54, tx, 94, tz, parisTrim);
      addBox(grp, 56, 8, 56, tx, 136, tz, parisTrim);
      addBox(grp, 54, 7, 54, tx, 178, tz, parisTrim);
      // Four giant glowing 6.5m clock faces on all 4 sides of the Tour de l'Horloge!
      const clkFaceMat = getMat("#fef9c3", { emissive: "#fef08a", ei: isNight ? 1.85 : 0.45, rough: 0.18 });
      const clkRimMat = getMat("#1e293b", { metal: 0.72, rough: 0.25 });
      for (const [dx, dz, rotY] of [[0, 24.2, 0], [0, -24.2, Math.PI], [24.2, 0, Math.PI * 0.5], [-24.2, 0, -Math.PI * 0.5]]) {
        const rim = new T.Mesh(geos.cyl16, clkRimMat);
        rim.rotation.x = Math.PI * 0.5; rim.rotation.z = rotY;
        rim.scale.set(28, 3.2, 28); rim.position.set(tx + dx, 157, tz + dz); grp.add(rim);
        const fc = new T.Mesh(geos.cyl16, clkFaceMat);
        fc.rotation.x = Math.PI * 0.5; fc.rotation.z = rotY;
        fc.scale.set(24, 3.6, 24); fc.position.set(tx + dx, 157, tz + dz); grp.add(fc);
      }
      // Upper arched belfry lantern + steep curved slate dome spire + gilded finial!
      addBox(grp, 36, 24, 36, tx, 192, tz, parisStone);
      addBox(grp, 14, 18, 38, tx, 192, tz, winDark, false, false);
      addBox(grp, 38, 18, 14, tx, 192, tz, winDark, false, false);
      const tSpire = new T.Mesh(geos.cone4, slateMat);
      tSpire.scale.set(44, 46, 44); tSpire.position.set(tx, 227, tz); grp.add(tSpire);
      addCyl(grp, 1.2, 2.2, 18, tx, 256, tz, goldMat, 6);
      // 5. Classic Green Hector Guimard Art Nouveau Métro Entrance Arch on forecourt + SNCF Fascia
      const guimard = getMat("#15803d", { metal: 0.55, rough: 0.35 });
      addCyl(grp, 2.0, 2.4, 24, bx + 42, 12, frontZ + 4, guimard, 6);
      addCyl(grp, 2.0, 2.4, 24, bx + 76, 12, frontZ + 4, guimard, 6);
      addBox(grp, 38, 4, 3, bx + 59, 25, frontZ + 4, guimard, false, false);
      addSign(grp, "GARE DE LYON • TGV", "#1e3a8a", "#fde047", cx - 22, 84, frontZ - 5, 174, 18, helpers);

    } else if (style === "paris_gare_du_nord") {
      // === PARIS GARE DU NORD (1865 Jacques-Ignace Hittorff — Monumental Beaux-Arts Triumphal Arch, 3 Colossal Iron-and-Glass Bays & 23 Crown City Statues!) ===
      const parisStone = getMat("#ede5d2", { surface: "limestone", rep: 2 });
      const parisTrim = getMat("#cfc0a2", { surface: "sandstone", rep: 2 });
      const ironDark = getMat("#1e293b", { metal: 0.78, rough: 0.34 });
      addBox(grp, bw - 6, 98, bd - 24, cx, 49, cz + 2, parisStone);
      addBox(grp, bw, 8, bd - 18, cx, 98, cz + 2, parisTrim);
      // Central Giant Triumphal Arch Pediment + Paired Fluted Ionic Pilasters!
      addBox(grp, 118, 124, 34, cx, 62, frontZ - 14, parisStone);
      const ped = new T.Mesh(geos.cone4, parisTrim);
      ped.scale.set(124, 26, 36); ped.position.set(cx, 136, frontZ - 14); grp.add(ped);
      // Three colossal glazed iron-and-glass arch bays exposing the train shed!
      for (const [ax, aW, aH] of [[-78, 46, 62], [0, 62, 74], [78, 46, 62]]) {
        addBox(grp, aW, aH, 4.5, cx + ax, aH * 0.5, frontZ + 2.5, warmHall, false, false);
        const archG = new T.Mesh(geos.cyl16, glassArch);
        archG.rotation.x = Math.PI * 0.5; archG.scale.set(aW, 4.2, aW * 0.78); archG.position.set(cx + ax, aH, frontZ + 2.6); grp.add(archG);
        const stoneA = new T.Mesh(geos.halfArch, parisTrim);
        stoneA.scale.set(aW + 7, aW * 0.84, 7); stoneA.position.set(cx + ax, aH, frontZ + 3.4); grp.add(stoneA);
      }
      // Paired Ionic Stone Pilasters across the facade
      for (const px of [-108, -50, -38, 38, 50, 108]) {
        addCyl(grp, 3.6, 4.0, 94, cx + px, 48, frontZ + 4.2, parisStone, 8);
      }
      // Iconic Row of Sculpted Stone City Statues (Paris at the apex + European capitals along the balustrade!)
      addCyl(grp, 3.5, 4.5, 18, cx, 156, frontZ - 12, parisStone, 8);
      for (const sx of [-98, -72, -46, -24, 24, 46, 72, 98]) {
        addCyl(grp, 2.8, 3.6, 15, cx + sx, (Math.abs(sx) < 55 ? 131 : 109), frontZ - 6, parisStone, 6);
      }
      // Twin massive iron-and-glass pitched train sheds behind
      const shed = new T.Mesh(geos.cyl16, glassArch);
      shed.rotation.z = Math.PI * 0.5; shed.scale.set(74, bw - 26, 74); shed.position.set(cx, 104, bz + 22); grp.add(shed);
      for (let rx = bx + 36; rx <= bx + bw - 36; rx += 34) {
        const rib = new T.Mesh(geos.cyl16, ironDark);
        rib.rotation.z = Math.PI * 0.5; rib.scale.set(76, 4.2, 76); rib.position.set(rx, 104, bz + 22); grp.add(rib);
      }
      addSBBClock(grp, cx, 118, frontZ + 4.5, 12, isNight);
      addSign(grp, "GARE DU NORD • EUROSTAR", "#1e3a8a", "#fde047", cx, 98, frontZ + 6, 194, 19, helpers);

    } else if (style === "intl_paris_metro") {
      // === PARIS HAUSSMANN LIMESTONE + AUTHENTIC HECTOR GUIMARD ART NOUVEAU GREEN MÉTROPOLITAIN PORTAL ===
      addBox(grp, bw - 10, 92, bd - 24, cx, 46, cz + 2, creamMat);
      addBox(grp, bw - 4, 6, bd - 20, cx, 92, cz + 2, sandDark);
      addBox(grp, bw - 14, 18, bd - 28, cx, 101, cz + 2, slateMat);
      for (const ax of [-82, -40, 0, 40, 82]) {
        addBox(grp, 24, 46, 4, cx + ax, 25, frontZ - 8.5, ax === 0 ? warmHall : winDark, false, false);
        addBox(grp, 20, 22, 4, cx + ax, 68, frontZ - 8.5, winDark, false, false);
      }
      // Iconic Green Cast-Iron Guimard Métro Arch + Amber Tulip Lamps
      const gMat = getMat("#15803d", { metal: 0.58, rough: 0.34 });
      const amberBulb = getMat("#fb923c", { emissive: "#f97316", ei: isNight ? 2.4 : 0.7 });
      addCyl(grp, 2.2, 2.8, 34, cx - 32, 17, frontZ + 3, gMat, 6);
      addCyl(grp, 2.2, 2.8, 34, cx + 32, 17, frontZ + 3, gMat, 6);
      addBox(grp, 68, 5, 4, cx, 35, frontZ + 3, gMat, false, false);
      for (const gx of [-32, 32]) {
        const lamp = new T.Mesh(geos.sphere, amberBulb);
        lamp.scale.set(6, 7, 6); lamp.position.set(cx + gx, 39, frontZ + 3); grp.add(lamp);
      }
      addSign(grp, "MÉTROPOLITAIN", "#15803d", "#fef08a", cx, 39, frontZ + 5.5, 96, 13, helpers);
      addSign(grp, lbl.slice(0, 22), "#0f766e", "#fef08a", cx, 112, frontZ - 5, 184, 19, helpers);

    } else if (style === "london_st_pancras" || style === "intl_london_tube") {
      // === LONDON ST PANCRAS INTERNATIONAL (1868 Sir George Gilbert Scott Victorian High Gothic Red-Brick Palace + 270ft Gothic Clock Tower + Barlow Iron-Glass Train Shed!) ===
      const gothicBrick = getMat("#9e3329", { surface: "brick", rep: 3 });
      const stoneBand = getMat("#ece2cf", { surface: "limestone", rep: 2 });
      const ironDark = getMat("#1e293b", { metal: 0.76, rough: 0.36 });
      // Polychromatic Red-Brick Gothic Facade + Cream Limestone Horizontal Banding + Steep Slate Roof
      addBox(grp, bw - 8, 96, bd - 24, cx, 48, cz + 2, gothicBrick);
      for (const yB of [26, 56, 86, 96]) addBox(grp, bw - 4, 4.5, bd - 20, cx, yB, cz + 2, stoneBand);
      addBox(grp, bw - 14, 22, bd - 30, cx, 108, cz + 2, slateMat);
      // Pointed Gothic Lancet Arched Windows + Dormer Gables
      for (const wx of [-88, -56, -24, 24, 56, 88]) {
        addBox(grp, 14, 26, 3.5, cx + wx, 40, frontZ - 8.5, winDark, false, false);
        addBox(grp, 14, 24, 3.5, cx + wx, 72, frontZ - 8.5, winDark, false, false);
        const lancet = new T.Mesh(geos.cone4, stoneBand);
        lancet.scale.set(18, 12, 5); lancet.position.set(cx + wx, 89, frontZ - 8.0); grp.add(lancet);
      }
      // Grand Pointed Gothic Central Porte-Cochère + Ornate Gable & Corner Bartizan Turrets
      addBox(grp, 68, 118, 28, cx - 10, 59, frontZ - 14, gothicBrick);
      const cGab = new T.Mesh(geos.cone4, slateMat);
      cGab.scale.set(72, 42, 32); cGab.position.set(cx - 10, 138, frontZ - 14); grp.add(cGab);
      addBox(grp, 38, 48, 5, cx - 10, 24, frontZ + 1, warmHall, false, false);
      // Soaring Asymmetrical 270ft St Pancras Gothic Clock Tower (Right Wing) with Slate Spire & Corner Pinnacles!
      const tx = bx + bw - 34;
      const tz = frontZ - 24;
      addBox(grp, 42, 168, 42, tx, 84, tz, gothicBrick);
      for (const yT of [58, 98, 132, 166]) addBox(grp, 46, 5, 46, tx, yT, tz, stoneBand);
      for (const oxP of [-18, 18]) {
        for (const ozP of [-18, 18]) {
          const pin = new T.Mesh(geos.cone4, stoneBand);
          pin.scale.set(10, 26, 10); pin.position.set(tx + oxP, 181, tz + ozP); grp.add(pin);
        }
      }
      const sp = new T.Mesh(geos.cone4, slateMat);
      sp.scale.set(42, 64, 42); sp.position.set(tx, 200, tz); grp.add(sp);
      addSBBClock(grp, tx, 149, tz + 22, 13, isNight);
      // Famous William Barlow Single-Span Vaulted Iron & Glass Train Shed rising behind!
      const barlow = new T.Mesh(geos.cyl16, glassArch);
      barlow.rotation.z = Math.PI * 0.5; barlow.scale.set(82, bw - 32, 82); barlow.position.set(cx - 10, 104, bz + 22); grp.add(barlow);
      for (let rx = bx + 32; rx <= bx + bw - 54; rx += 34) {
        const rib = new T.Mesh(geos.cyl16, ironDark);
        rib.rotation.z = Math.PI * 0.5; rib.scale.set(84, 4, 84); rib.position.set(rx, 104, bz + 22); grp.add(rib);
      }
      // Iconic Red/Blue London Underground Roundel
      const rRing = new T.Mesh(geos.torus, getMat("#dc2626", { emissive: "#ef4444", ei: isNight ? 1.2 : 0.25 }));
      rRing.scale.set(19, 19, 14); rRing.position.set(cx - 10, 74, frontZ + 2); grp.add(rRing);
      addBox(grp, 28, 5.5, 4, cx - 10, 74, frontZ + 3, getMat("#1d4ed8", { emissive: "#2563eb", ei: 0.6 }), false, false);
      addSign(grp, "ST PANCRAS INT'L", "#1d4ed8", "#ffffff", cx - 10, 106, frontZ + 2, 174, 18, helpers);

    } else if (style === "berlin_hbf") {
      // === BERLIN HAUPTBAHNHOF (2006 gmp Architekten — Crossing East-West Glass Barrel Vault + Twin 46m Horizontal Glass Office Bow-Bridges "Bügelbauten"!) ===
      const steelM = getMat("#cbd5e1", { metal: 0.72, rough: 0.28 });
      const glassB = getMat("#93c5fd", { rough: 0.08, metal: 0.72, op: 0.62, emissive: isNight ? "#38bdf8" : null, ei: isNight ? 0.42 : 0 });
      const dbRed = getMat("#dc2626", { emissive: "#dc2626", ei: isNight ? 0.9 : 0.2 });
      // Transparent Glazed Multi-Level Concourse Core
      addBox(grp, bw - 12, 74, bd - 24, cx, 37, cz + 2, glassB, false, false);
      // Primary East-West Soaring Curved Glass & Steel Barrel Vault
      const ewVault = new T.Mesh(geos.cyl16, glassB);
      ewVault.rotation.z = Math.PI * 0.5; ewVault.scale.set(78, bw + 6, 78); ewVault.position.set(cx, 74, cz + 2); grp.add(ewVault);
      for (let rx = bx + 16; rx <= bx + bw - 16; rx += 34) {
        const rib = new T.Mesh(geos.cyl16, steelM);
        rib.rotation.z = Math.PI * 0.5; rib.scale.set(80, 3.8, 80); rib.position.set(rx, 74, cz + 2); grp.add(rib);
      }
      // Perpendicular North-South Glass Spine Vault
      const nsVault = new T.Mesh(geos.cyl16, glassB);
      nsVault.rotation.x = Math.PI * 0.5; nsVault.scale.set(66, bd + 8, 66); nsVault.position.set(cx, 72, cz + 2); grp.add(nsVault);
      // Iconic Twin Towering 46m Horizontal Steel-and-Glass Office Bow-Bridges ("Bügelbauten") Spanning Over the Vault!
      for (const oxB of [-46, 46]) {
        addBox(grp, 16, 152, 24, cx + oxB, 76, bz + 26, steelM);
        addBox(grp, 16, 152, 24, cx + oxB, 76, frontZ - 22, steelM);
        addBox(grp, 18, 44, bd - 18, cx + oxB, 134, cz + 2, getMat("#e2e8f0", { metal: 0.62, rough: 0.22 }));
        addBox(grp, 20, 34, bd - 24, cx + oxB, 134, cz + 2, winDark, false, false);
      }
      addBox(grp, 26, 22, 4, cx, 108, frontZ - 4, dbRed, false, false);
      addSign(grp, "DB • BERLIN HBF", "#dc2626", "#ffffff", cx, 90, frontZ - 4, 174, 19, helpers);

    } else if (style === "frankfurt_hbf") {
      // === FRANKFURT HAUPTBAHNHOF (1888 Hermann Eggert Neo-Renaissance Sandstone Triumphal Arch + Bronze Atlas Globe Statue + 3 Parallel Iron-Glass Train Sheds!) ===
      const ironDark = getMat("#1e293b", { metal: 0.78, rough: 0.34 });
      const bronzeMat = getMat("#44403c", { metal: 0.82, rough: 0.32 });
      addBox(grp, bw - 6, 94, bd - 28, cx, 47, cz + 6, sandMat);
      addBox(grp, bw, 7, bd - 22, cx, 50, cz + 6, sandDark);
      addBox(grp, bw, 8, bd - 20, cx, 94, cz + 6, creamMat);
      // Central Monumental Neo-Renaissance Triumphal Arch + Pediment + Iconic Bronze Atlas Carrying the Celestial Globe!
      addBox(grp, 114, 122, 34, cx, 61, frontZ - 14, creamMat);
      addBox(grp, 56, 66, 5, cx, 33, frontZ + 2, warmHall, false, false);
      const cArch = new T.Mesh(geos.halfArch, sandDark);
      cArch.scale.set(62, 52, 7); cArch.position.set(cx, 66, frontZ + 3); grp.add(cArch);
      const ped = new T.Mesh(geos.cone4, sandDark);
      ped.scale.set(118, 22, 34); ped.position.set(cx, 133, frontZ - 14); grp.add(ped);
      // Iconic Bronze Atlas Statue Holding the Globe on top of Frankfurt Hbf!
      addCyl(grp, 4.5, 5.5, 16, cx, 149, frontZ - 12, bronzeMat, 8);
      const atlasGlobe = new T.Mesh(geos.sphere, getMat("#d97706", { metal: 0.78, rough: 0.26 }));
      atlasGlobe.scale.set(16, 16, 16); atlasGlobe.position.set(cx, 164, frontZ - 12); grp.add(atlasGlobe);
      // Three Colossal Parallel Barrel-Vaulted Glass & Dark-Iron Train Sheds Rising Behind the Stone Front!
      for (const vx of [-76, 0, 76]) {
        const vlt = new T.Mesh(geos.cyl16, glassArch);
        vlt.rotation.x = Math.PI * 0.5; vlt.scale.set(66, bd - 32, 66); vlt.position.set(cx + vx, 102, bz + 34); grp.add(vlt);
        const fRib = new T.Mesh(geos.cyl16, ironDark);
        fRib.rotation.x = Math.PI * 0.5; fRib.scale.set(68, 5, 68); fRib.position.set(cx + vx, 102, bz + 54); grp.add(fRib);
      }
      addSBBClock(grp, cx, 106, frontZ + 4, 11.5, isNight);
      addSign(grp, "DB • FRANKFURT HBF", "#dc2626", "#ffffff", cx, 84, frontZ + 5, 186, 19, helpers);

    } else if (style === "munich_hbf") {
      // === MÜNCHEN HAUPTBAHNHOF (Broad Glazed Modernist Concourse + Horizontal Steel Portal Canopy + Blue München Hbf / DB / S / U Signage!) ===
      const stoneM = getMat("#d6d3cd", { rough: 0.65 });
      addBox(grp, bw - 8, 86, bd - 26, cx, 43, cz + 2, stoneM);
      addBox(grp, bw - 18, 62, 6, cx, 36, frontZ - 10, glassArch, false, false);
      for (let mx = bx + 26; mx <= bx + bw - 26; mx += 28) {
        addBox(grp, 3.8, 66, 7, mx, 37, frontZ - 9, steelWhite, false, false);
      }
      // Sweeping cantilevered concourse roof canopy + multi-bay platform shed behind
      addBox(grp, bw + 6, 8, 56, cx, 88, frontZ - 14, steelWhite);
      for (const vx of [-68, 0, 68]) {
        const vlt = new T.Mesh(geos.cyl16, glassArch);
        vlt.rotation.x = Math.PI * 0.5; vlt.scale.set(58, bd - 34, 58); vlt.position.set(cx + vx, 92, bz + 28); grp.add(vlt);
      }
      addSBBClock(grp, cx - 78, 76, frontZ - 6, 9.5, isNight);
      addSign(grp, "DB • MÜNCHEN HBF", "#1e3a8a", "#ffffff", cx + 10, 78, frontZ - 6, 178, 19, helpers);

    } else if (style === "amsterdam_centraal") {
      // === AMSTERDAM CENTRAAL (1889 Pierre Cuypers Dutch Neo-Renaissance Red-Brick & Sandstone Palace + Twin Symmetrical Clock/Wind-Vane Towers!) ===
      const dutchBrick = getMat("#8f3228", { surface: "brick", rep: 3 });
      const sandTrim = getMat("#e8dec8", { surface: "sandstone", rep: 2 });
      const goldFin = getMat("#eab308", { metal: 0.8, rough: 0.25 });
      addBox(grp, bw - 6, 88, bd - 24, cx, 44, cz + 2, dutchBrick);
      for (const yB of [28, 58, 86]) addBox(grp, bw - 2, 5, bd - 20, cx, yB, cz + 2, sandTrim);
      addBox(grp, bw - 14, 20, bd - 28, cx, 98, cz + 2, slateMat);
      // Ornate Stepped Dutch Central Gable & Grand Portal
      addBox(grp, 86, 108, 28, cx, 54, frontZ - 14, dutchBrick);
      const gStep = new T.Mesh(geos.cone4, sandTrim);
      gStep.scale.set(82, 34, 28); gStep.position.set(cx, 125, frontZ - 14); grp.add(gStep);
      addBox(grp, 42, 46, 5, cx, 23, frontZ + 1, warmHall, false, false);
      // Twin Symmetrical Dutch Renaissance Clock & Wind-Vane Towers flanking the central gable!
      for (const [ti, tx] of [bx + 42, bx + bw - 42].entries()) {
        addBox(grp, 40, 126, 40, tx, 63, frontZ - 22, dutchBrick);
        addBox(grp, 44, 5, 44, tx, 94, frontZ - 22, sandTrim);
        addBox(grp, 44, 6, 44, tx, 124, frontZ - 22, sandTrim);
        const sp = new T.Mesh(geos.cone4, slateMat);
        sp.scale.set(44, 48, 44); sp.position.set(tx, 150, frontZ - 22); grp.add(sp);
        addCyl(grp, 1.2, 2, 16, tx, 180, frontZ - 22, goldFin, 6);
        addSBBClock(grp, tx, 110, frontZ - 1, 10.5, isNight);
      }
      // Grand Iron-Glass Train Shed Vault behind
      const aVault = new T.Mesh(geos.cyl16, glassArch);
      aVault.rotation.z = Math.PI * 0.5; aVault.scale.set(66, bw - 36, 66); aVault.position.set(cx, 96, bz + 20); grp.add(aVault);
      addSign(grp, "NS • AMSTERDAM CENTRAAL", "#1e3a8a", "#fde047", cx, 88, frontZ + 2, 192, 19, helpers);

    } else if (style === "milano_centrale") {
      // === MILANO CENTRALE (1931 Ulisse Stacchini Monumental Travertine Stone Palace — Colossal Towering Gallery Arches + 5 Sweeping Platform Vaults!) ===
      const travMat = getMat("#e2dcd0", { surface: "limestone", rep: 2 });
      const travDark = getMat("#bab1a0", { surface: "sandstone", rep: 2 });
      const ironDark = getMat("#1e293b", { metal: 0.78, rough: 0.34 });
      addBox(grp, bw - 4, 114, bd - 24, cx, 57, cz + 2, travMat);
      addBox(grp, bw + 2, 10, bd - 18, cx, 114, cz + 2, travDark);
      // Monumental Stepped Attic Crown with Sculpted Winged Relief Piers
      addBox(grp, 134, 34, 30, cx, 134, frontZ - 14, travMat);
      addBox(grp, 74, 20, 26, cx, 160, frontZ - 14, travDark);
      // Three Colossal Monumental Carriage-Gallery Portal Arches + Giant Rusticated Piers!
      for (const ax of [-72, 0, 72]) {
        const aW = ax === 0 ? 48 : 38;
        addBox(grp, aW, 74, 6, cx + ax, 37, frontZ - 8, warmHall, false, false);
        const mArch = new T.Mesh(geos.halfArch, travDark);
        mArch.scale.set(aW + 8, aW * 0.9, 8); mArch.position.set(cx + ax, 74, frontZ - 7); grp.add(mArch);
      }
      for (const px of [-106, -42, 42, 106]) {
        addBox(grp, 16, 114, 12, cx + px, 57, frontZ - 6, travDark);
      }
      // Five Sweeping Steel-and-Glass Vaults over the Tracks Behind!
      for (let i = -2; i <= 2; i++) {
        const vx = cx + i * 44;
        const rS = i === 0 ? 54 : 38;
        const vlt = new T.Mesh(geos.cyl16, glassArch);
        vlt.rotation.x = Math.PI * 0.5; vlt.scale.set(rS, bd - 32, rS); vlt.position.set(vx, 108, bz + 26); grp.add(vlt);
        const rib = new T.Mesh(geos.cyl16, ironDark);
        rib.rotation.x = Math.PI * 0.5; rib.scale.set(rS + 2, 4, rS + 2); rib.position.set(vx, 108, bz + 44); grp.add(rib);
      }
      addSBBClock(grp, cx, 134, frontZ + 2, 11.5, isNight);
      addSign(grp, "MILANO CENTRALE FS", "#14532d", "#ffffff", cx, 106, frontZ + 2, 188, 19, helpers);

    } else if (style === "roma_termini") {
      // === ROMA TERMINI (1950 Montuori "The Dinosaur" — Iconic Sweeping Cantilevered Curved White Travertine Canopy + Continuous Glass Curtain Wall + Ancient Servian Wall!) ===
      const travMat = getMat("#efe9dc", { surface: "limestone", rep: 2 });
      const ruinBrick = getMat("#a16244", { surface: "brick", rep: 2 });
      // Main Travertine Office Bar Behind
      addBox(grp, bw - 8, 92, bd - 44, cx, 46, bz + 28, travMat);
      for (let ry = 28; ry <= 78; ry += 16) {
        addBox(grp, bw - 14, 7, 3, cx, ry, bz + 52, winDark, false, false);
      }
      // Iconic "Dinosaur" Sweeping Cantilevered Curved Canopy Projecting Boldly Over Piazza dei Cinquecento!
      const dinoWave = addBox(grp, bw + 8, 12, 76, cx, 66, frontZ - 26, travMat);
      dinoWave.rotation.x = 0.12;
      const dinoLip = addBox(grp, bw + 10, 8, 28, cx, 58, frontZ + 12, travMat);
      dinoLip.rotation.x = -0.18;
      // Full-Width Continuous Modernist Glass Curtain Wall Under the Canopy!
      addBox(grp, bw - 12, 54, 8, cx, 27, frontZ - 14, warmHall, false, false);
      for (let mx = bx + 20; mx <= bx + bw - 20; mx += 26) {
        addBox(grp, 2.8, 56, 10, mx, 28, frontZ - 13, steelWhite, false, false);
      }
      // Authentic Ancient 6th-Century BC Terracotta-Stone Servian Wall Remnant on the Forecourt!
      addBox(grp, 58, 26, 14, bx + 44, 13, frontZ + 18, ruinBrick);
      addSign(grp, "ROMA TERMINI • FS", "#dc2626", "#ffffff", cx, 78, frontZ + 6, 176, 19, helpers);

    } else if (style === "madrid_atocha") {
      // === MADRID ATOCHA (1892 Palacio Red-Brick & Wrought-Iron Arched Train Shed + Iconic Indoor Tropical Palm-Tree Greenhouse Atrium!) ===
      const ironDark = getMat("#1e293b", { metal: 0.78, rough: 0.34 });
      const palmLeaf = getMat("#15803d", { rough: 0.72 });
      const palmTrunk = getMat("#78350f", { rough: 0.85 });
      // Flanking Red-Brick & Cream-Stone Classic 19th-Century Towers
      for (const tx of [bx + 34, bx + bw - 34]) {
        addBox(grp, 56, 98, bd - 24, tx, 49, cz + 2, brickRed);
        addBox(grp, 60, 6, bd - 20, tx, 54, cz + 2, creamMat);
        addBox(grp, 60, 8, bd - 20, tx, 96, cz + 2, creamMat);
        addBox(grp, 18, 28, 4, tx, 34, frontZ - 8.5, winDark, false, false);
        addBox(grp, 18, 24, 4, tx, 72, frontZ - 8.5, winDark, false, false);
      }
      // Colossal Central Wrought-Iron & Glass Barrel-Vaulted Shed Framing the Sunlit Tropical Palm Garden!
      const shed = new T.Mesh(geos.cyl16, glassArch);
      shed.rotation.x = Math.PI * 0.5; shed.scale.set(138, bd - 18, 128); shed.position.set(cx, 54, cz + 2); grp.add(shed);
      for (let rz = bz + 16; rz <= frontZ - 10; rz += 26) {
        const rib = new T.Mesh(geos.cyl16, ironDark);
        rib.rotation.x = Math.PI * 0.5; rib.scale.set(140, 4.2, 130); rib.position.set(cx, 54, rz); grp.add(rib);
      }
      // Iconic Lush Green Tropical Palm Tree Crowns Visibly Rising Inside Atocha's Glass Atrium!
      for (const px of [-36, -12, 14, 38]) {
        addCyl(grp, 2.5, 3.5, 42, cx + px, 21, frontZ - 20, palmTrunk, 6);
        const crown = new T.Mesh(geos.sphere, palmLeaf);
        crown.scale.set(24, 16, 24); crown.position.set(cx + px, 46, frontZ - 20); grp.add(crown);
      }
      addSBBClock(grp, cx, 114, frontZ - 6, 11, isNight);
      addSign(grp, "MADRID ATOCHA • AVE", "#7e22ce", "#ffffff", cx, 92, frontZ - 6, 184, 19, helpers);

    } else if (style === "lisboa_oriente") {
      // === LISBOA GARE DO ORIENTE (1998 Santiago Calatrava — Sculptural Forest of Branching White-Steel Gothic Rib-Trees & Translucent Glass Lattice!) ===
      const concBase = getMat("#e2e8f0", { rough: 0.62 });
      const calaGlass = getMat("#e0f2fe", { rough: 0.10, metal: 0.45, op: 0.62, emissive: isNight ? "#38bdf8" : null, ei: isNight ? 0.55 : 0 });
      addBox(grp, bw - 12, 34, bd - 24, cx, 17, cz + 2, concBase);
      // Colonnade of Sculptural White-Steel Calatrava Palm/Gothic Rib-Trees!
      for (let tx = bx + 38; tx <= bx + bw - 38; tx += 52) {
        addCyl(grp, 3.2, 4.4, 72, tx, 52, frontZ - 24, steelWhite, 8);
        addCyl(grp, 3.2, 4.4, 72, tx, 52, bz + 26, steelWhite, 8);
        // 4 Branching Gothic Steel Ribs fanning out into diamond glass tree canopies!
        for (const [dx, dz, rx, rz] of [[-16, 0, 0, 0.52], [16, 0, 0, -0.52], [0, -16, -0.52, 0], [0, 16, 0.52, 0]]) {
          const br = addBox(grp, 3.2, 46, 3.2, tx + dx, 84, frontZ - 24 + dz, steelWhite, false, false);
          br.rotation.set(rx, 0, rz);
        }
        const leafCap = new T.Mesh(geos.cone4, calaGlass);
        leafCap.scale.set(58, 22, 58); leafCap.position.set(tx, 108, cz + 2); grp.add(leafCap);
      }
      addBox(grp, bw + 4, 4, bd - 10, cx, 98, cz + 2, calaGlass, false, false);
      addSign(grp, "LISBOA ORIENTE • CP", "#0284c7", "#ffffff", cx, 42, frontZ - 6, 184, 19, helpers);

    } else if (style === "wien_hbf") {
      // === WIEN HAUPTBAHNHOF (2014 Theo Hotz — Iconic Folding Diamond-Faceted Rhombic Roof Canopy + Architectural Concrete & Glass Walls!) ===
      const wConc = getMat("#94a3b8", { rough: 0.55 });
      addBox(grp, bw - 12, 66, bd - 26, cx, 33, cz + 2, wConc);
      addBox(grp, bw - 20, 48, bd - 18, cx, 30, cz + 4, glassArch, false, false);
      // Signature Rhythmic Zig-Zag Folding Diamond-Shaped White & Glass Roof Canopies!
      for (let dx = bx + 26; dx <= bx + bw - 26; dx += 44) {
        const dFacet = new T.Mesh(geos.cone4, steelWhite);
        dFacet.scale.set(52, 28, bd + 4); dFacet.position.set(dx, 82, cz + 4); grp.add(dFacet);
      }
      addBox(grp, bw + 6, 6, bd - 8, cx, 68, cz + 4, getMat("#dc2626", { emissive: "#ef4444", ei: isNight ? 0.8 : 0.15 }));
      addSign(grp, "ÖBB • WIEN HBF", "#b91c1c", "#ffffff", cx, 56, frontZ - 4, 174, 19, helpers);

    } else if (style === "helsinki_central") {
      // === HELSINKI CENTRAL (1919 Eliel Saarinen Finnish Art Deco Pink-Granite Masterpiece — 4 Towering Lantern-Bearer Statues + Square Copper-Capped Clock Tower!) ===
      const pinkGran = getMat("#c49a8e", { surface: "granite", rep: 2 });
      const pinkDark = getMat("#9c7268", { surface: "granite", rep: 2 });
      const globeLit = getMat("#fffbeb", { emissive: "#fde047", ei: isNight ? 2.6 : 0.75 });
      addBox(grp, bw - 8, 92, bd - 24, cx, 46, cz + 2, pinkGran);
      // Monumental Semicircular Finnish Art Deco Arch Portal!
      addBox(grp, 74, 58, 6, cx - 12, 29, frontZ - 8, warmHall, false, false);
      const hArch = new T.Mesh(geos.halfArch, pinkDark);
      hArch.scale.set(82, 72, 9); hArch.position.set(cx - 12, 58, frontZ - 7); grp.add(hArch);
      // Iconic 4 Granite Lantern-Bearer Statues (Lyhdynkantajat) Holding Glowing White Globes!
      for (const lx of [-66, -48, 24, 42]) {
        addBox(grp, 10, 44, 10, cx - 12 + lx, 34, frontZ - 3, pinkDark);
        const orb = new T.Mesh(geos.sphere, globeLit);
        orb.scale.set(9.5, 9.5, 9.5); orb.position.set(cx - 12 + lx, 48, frontZ + 3.5); grp.add(orb);
      }
      // Soaring 48.5m Square Pink-Granite Clock Tower with Green Oxidized Copper Dome!
      const tx = bx + bw - 34;
      addBox(grp, 38, 168, 38, tx, 84, frontZ - 24, pinkGran);
      const cDom = new T.Mesh(geos.sphere, copperMat);
      cDom.scale.set(38, 36, 38); cDom.position.set(tx, 178, frontZ - 24); grp.add(cDom);
      addSBBClock(grp, tx, 146, frontZ - 4, 12, isNight);
      addSign(grp, "VR • HELSINKI CENTRAL", "#15803d", "#ffffff", cx - 12, 104, frontZ - 5, 184, 19, helpers);

    } else if (style === "copenhagen_h") {
      // === KØBENHAVN H (1911 Heinrich Wenck National Romantic Danish Red-Brick Palace + Twin Stepped Gables & Green-Copper Pyramidal Clock Spire!) ===
      const dkBrick = getMat("#99342a", { surface: "brick", rep: 3 });
      addBox(grp, bw - 8, 86, bd - 24, cx, 43, cz + 2, dkBrick);
      addBox(grp, bw - 12, 18, bd - 28, cx, 95, cz + 2, slateMat);
      for (const gx of [-64, 64]) {
        const gab = new T.Mesh(geos.cone4, dkBrick);
        gab.scale.set(62, 34, 28); gab.position.set(cx + gx, 106, frontZ - 14); grp.add(gab);
        addBox(grp, 28, 44, 5, cx + gx, 22, frontZ - 8, warmHall, false, false);
      }
      // Iconic Central Oxidized Green-Copper Clock Tower Spire!
      addBox(grp, 42, 124, 42, cx, 62, frontZ - 20, dkBrick);
      const spire = new T.Mesh(geos.cone4, copperMat);
      spire.scale.set(44, 58, 44); spire.position.set(cx, 152, frontZ - 20); grp.add(spire);
      addSBBClock(grp, cx, 108, frontZ + 2, 11.5, isNight);
      addSign(grp, "DSB • KØBENHAVN H", "#b91c1c", "#ffffff", cx, 84, frontZ + 3, 174, 19, helpers);

    } else if (style === "luxembourg_gare") {
      // === LUXEMBOURG GARE (1913 Moselle Neo-Baroque Sandstone Palace + Tall Asymmetric Corner Belfry Clock Tower with Green-Copper Onion Spire!) ===
      addBox(grp, bw - 8, 88, bd - 24, cx, 44, cz + 2, sandMat);
      addBox(grp, bw - 14, 18, bd - 28, cx, 96, cz + 2, slateMat);
      const cGab = new T.Mesh(geos.cone4, creamMat);
      cGab.scale.set(78, 30, 26); cGab.position.set(cx - 12, 112, frontZ - 14); grp.add(cGab);
      addBox(grp, 48, 48, 5, cx - 12, 24, frontZ - 8, warmHall, false, false);
      // Iconic Corner Belfry Tower with Green-Copper Onion Lantern Dome
      const tx = bx + bw - 34;
      addBox(grp, 38, 148, 38, tx, 74, frontZ - 24, creamMat);
      const onion = new T.Mesh(geos.sphere, copperMat);
      onion.scale.set(34, 30, 34); onion.position.set(tx, 160, frontZ - 24); grp.add(onion);
      const tip = new T.Mesh(geos.cone4, copperMat);
      tip.scale.set(20, 36, 20); tip.position.set(tx, 186, frontZ - 24); grp.add(tip);
      addSBBClock(grp, tx, 128, frontZ - 4, 11, isNight);
      addSign(grp, "CFL • GARE LUXEMBOURG", "#991b1b", "#fde047", cx - 12, 86, frontZ - 5, 184, 19, helpers);

    } else if (style === "intl_tokyo_jr") {
      // === TOKYO STATION MARUNOUCHI (1914 Kingo Tatsuno — Authentic Red-Brick Palace with Crisp White-Granite "Tatsuno" Bands + Twin North & South Octagonal Slate-Copper Domes!) ===
      const tokyoBrick = getMat("#a83b2e", { surface: "brick", rep: 3 });
      addBox(grp, bw - 6, 90, bd - 22, cx, 45, cz + 4, tokyoBrick);
      // Signature Tatsuno Horizontal White-Granite Stripes across the entire red-brick facade!
      for (const yS of [22, 46, 68, 88]) {
        addBox(grp, bw - 2, 4.5, bd - 18, cx, yS, cz + 4, creamMat);
      }
      addBox(grp, bw - 12, 14, bd - 26, cx, 97, cz + 4, slateMat);
      // 3 Tiers of White-Trimmed Arched Windows + Central Imperial Pediment Pavilion
      for (const wx of [-62, -38, 38, 62]) {
        addBox(grp, 12, 18, 3.5, cx + wx, 34, frontZ - 6.5, winDark, false, false);
        addBox(grp, 12, 18, 3.5, cx + wx, 58, frontZ - 6.5, winDark, false, false);
      }
      addBox(grp, 62, 108, 28, cx, 54, frontZ - 12, tokyoBrick);
      const impPed = new T.Mesh(geos.cone4, creamMat);
      impPed.scale.set(66, 20, 30); impPed.position.set(cx, 118, frontZ - 12); grp.add(impPed);
      addBox(grp, 36, 44, 5, cx, 22, frontZ + 2, warmHall, false, false);
      // Iconic Twin North & South Octagonal Slate-and-Copper Marunouchi Domes + Ornate Lantern Cupolas!
      for (const dx of [bx + 36, bx + bw - 36]) {
        addBox(grp, 56, 106, 56, dx, 53, cz + 4, tokyoBrick);
        addBox(grp, 60, 5, 60, dx, 104, cz + 4, creamMat);
        const dDome = new T.Mesh(geos.cyl, slateMat);
        dDome.scale.set(54, 24, 54); dDome.position.set(dx, 118, cz + 4); grp.add(dDome);
        const dCap = new T.Mesh(geos.cone, copperMat);
        dCap.scale.set(56, 30, 56); dCap.position.set(dx, 144, cz + 4); grp.add(dCap);
      }
      addSign(grp, "JR 東京駅 TOKYO STA", "#15803d", "#ffffff", cx, 94, frontZ + 4, 186, 20, helpers);

    } else if (style === "kyoto_station") {
      // === KYOTO STATION (1997 Hiroshi Hara — Futuristic Steel-Lattice "Matrix" Grid & Stepped Grand Glass Canyon Atrium!) ===
      const kSteel = getMat("#cbd5e1", { metal: 0.72, rough: 0.25 });
      const kGlass = getMat("#93c5fd", { rough: 0.08, metal: 0.72, op: 0.65, emissive: isNight ? "#38bdf8" : null, ei: isNight ? 0.5 : 0 });
      // Twin Flanking Sleek Glass Wings Framing the Dramatic Stepped Central Canyon!
      addBox(grp, 74, 118, bd - 20, bx + 42, 59, cz + 2, kGlass);
      addBox(grp, 74, 118, bd - 20, bx + bw - 42, 59, cz + 2, kGlass);
      // Stepped Grand Illuminating Staircase ("Daikaidan") rising inside the central atrium!
      for (let st = 0; st < 6; st++) {
        addBox(grp, 102, 14, 14, cx, 7 + st * 14, frontZ - 12 - st * 14, getMat(st % 2 === 0 ? "#64748b" : "#38bdf8", { emissive: isNight ? "#0284c7" : null, ei: 0.45 }));
      }
      // Iconic Overhead Steel-Lattice "Matrix" Space-Frame Skyway Spanning Across Both Wings!
      addBox(grp, bw + 4, 14, bd - 10, cx, 126, cz + 2, kGlass, false, false);
      for (let mx = bx + 12; mx <= bx + bw - 12; mx += 26) {
        addBox(grp, 3.5, 18, bd - 8, mx, 126, cz + 2, kSteel, false, false);
      }
      for (let mz = bz + 14; mz <= frontZ - 10; mz += 26) {
        addBox(grp, bw + 4, 3.5, 3.5, cx, 126, mz, kSteel, false, false);
      }
      addSign(grp, "JR 京都駅 KYOTO STA", "#0284c7", "#ffffff", cx, 98, frontZ - 2, 186, 20, helpers);

    } else if (style === "osaka_station" || style === "busan_station") {
      // === OSAKA STATION CITY / BUSAN KTX (Colossal Sweeping Floating Sky-Vault Glass & Silver-Steel Canopy!) ===
      const isBusan = style === "busan_station";
      addBox(grp, bw - 16, 68, bd - 26, cx, 34, cz + 2, getMat("#e2e8f0", { metal: 0.52, rough: 0.28 }));
      addBox(grp, bw - 24, 52, bd - 18, cx, 32, cz + 4, glassArch, false, false);
      const skyRoof = addBox(grp, bw + 14, 10, bd + 4, cx, 94, cz + 4, steelWhite);
      skyRoof.rotation.x = isBusan ? -0.14 : 0.10;
      for (let sx = bx + 28; sx <= bx + bw - 28; sx += 52) {
        addCyl(grp, 4, 4.5, 92, sx, 46, frontZ - 14, steelWhite, 8);
      }
      addSign(grp, isBusan ? "KTX 부산역 BUSAN STA" : "JR 大阪・新大阪 OSAKA", "#0284c7", "#ffffff", cx, 78, frontZ - 4, 192, 20, helpers);

    } else if (style === "seoul_station") {
      // === SEOUL STATION (1925 Culture Station Seoul 284 Red-Brick Byzantine Green-Copper Dome + Modern Glass KTX Terminal Behind!) ===
      const sBrick = getMat("#a53d32", { surface: "brick", rep: 3 });
      // Modern Sleek Blue-Glass KTX Terminal Hall Rising Behind
      addBox(grp, bw - 6, 98, 56, cx, 49, bz + 32, glassArch);
      addBox(grp, bw + 4, 8, 62, cx, 100, bz + 32, steelWhite);
      // Iconic 1925 Red-Brick & White-Granite Front Heritage Station Crowned by Green-Copper Byzantine Dome!
      addBox(grp, bw - 28, 74, 54, cx, 37, frontZ - 28, sBrick);
      addBox(grp, bw - 22, 6, 58, cx, 42, frontZ - 28, creamMat);
      addBox(grp, bw - 22, 6, 58, cx, 74, frontZ - 28, creamMat);
      addBox(grp, 48, 42, 6, cx, 21, frontZ, warmHall, false, false);
      // Signature Green-Copper Central Byzantine Dome + Twin Corner Cupolas
      const sDome = new T.Mesh(geos.sphere, copperMat);
      sDome.scale.set(66, 54, 62); sDome.position.set(cx, 96, frontZ - 28); grp.add(sDome);
      addCyl(grp, 2, 3, 20, cx, 128, frontZ - 28, copperMat, 8);
      for (const tx of [bx + 34, bx + bw - 34]) {
        const cD = new T.Mesh(geos.sphere, copperMat);
        cD.scale.set(26, 22, 26); cD.position.set(tx, 86, frontZ - 26); grp.add(cD);
      }
      addSign(grp, "KTX 서울역 SEOUL STA", "#0369a1", "#ffffff", cx, 66, frontZ + 2, 186, 19, helpers);

    } else if (style === "beijing_station") {
      // === BEIJING STATION / BEIJING WEST (1959 Chinese Imperial-Classical Palace — Double-Eaved Golden-Yellow Glazed Palace Roofs & Twin Square Clock Towers!) ===
      const bjStone = getMat("#e8e0cf", { surface: "limestone", rep: 2 });
      const impGold = getMat("#d97706", { surface: "clay_roof", rep: 2, metal: 0.25 });
      const impRed = getMat("#b91c1c", { emissive: "#dc2626", ei: isNight ? 1.1 : 0.25 });
      addBox(grp, bw - 6, 94, bd - 24, cx, 47, cz + 2, bjStone);
      // Symmetrical Classical Pilaster Colonnade + Grand Central Portal
      for (let px = bx + 28; px <= bx + bw - 28; px += 28) {
        addBox(grp, 6, 86, 6, px, 45, frontZ - 8, creamMat);
      }
      addBox(grp, 68, 52, 6, cx, 26, frontZ - 7, warmHall, false, false);
      // Iconic Double-Eaved Golden-Yellow Glazed Imperial Chinese Hip Roof (歇山顶)!
      const r1 = new T.Mesh(geos.cone4, impGold);
      r1.scale.set(bw + 4, 24, bd - 12); r1.position.set(cx, 104, cz + 2); grp.add(r1);
      const r2 = new T.Mesh(geos.cone4, impGold);
      r2.scale.set(bw * 0.62, 22, bd * 0.65); r2.position.set(cx, 122, cz + 2); grp.add(r2);
      // Iconic Twin Symmetrical Square Chinese Clock Towers with Yellow Glazed Pavilion Roofs!
      for (const tx of [bx + 42, bx + bw - 42]) {
        addBox(grp, 38, 134, 38, tx, 67, frontZ - 22, bjStone);
        const tRoof = new T.Mesh(geos.cone4, impGold);
        tRoof.scale.set(48, 28, 48); tRoof.position.set(tx, 146, frontZ - 22); grp.add(tRoof);
        addSBBClock(grp, tx, 114, frontZ - 2, 11, isNight);
      }
      addBox(grp, 128, 24, 5, cx, 104, frontZ - 5, impRed, false, false);
      addSign(grp, (opts.hsrSign || "北京站 BEIJING STA").slice(0, 20), "#b91c1c", "#fde047", cx, 104, frontZ - 2, 174, 20, helpers);

    } else if (style === "beijing_south_hsr" || style === "shanghai_south_ufo") {
      // === BEIJING SOUTH HSR / SHANGHAI SOUTH STATION (Iconic Giant Circular/Oval Glass-Steel UFO Dome Terminal!) ===
      const isBj = style === "beijing_south_hsr";
      const ufoDom = new T.Mesh(geos.sphere, steelWhite);
      ufoDom.scale.set(bw + 16, 76, bd + 8); ufoDom.position.set(cx, 62, cz + 2); grp.add(ufoDom);
      const glassRing = new T.Mesh(geos.cyl16, glassArch);
      glassRing.scale.set(bw - 6, 52, bd - 12); glassRing.position.set(cx, 28, cz + 2); grp.add(glassRing);
      const capRing = new T.Mesh(geos.torus, getMat(isBj ? "#dc2626" : "#0284c7", { metal: 0.65 }));
      capRing.rotation.x = Math.PI * 0.5; capRing.scale.set(bw * 0.55, bd * 0.52, 8); capRing.position.set(cx, 66, cz + 2); grp.add(capRing);
      addSign(grp, isBj ? "北京南站 BEIJING SOUTH" : "上海南站 SHANGHAI SOUTH", isBj ? "#b91c1c" : "#0284c7", "#ffffff", cx, 92, frontZ - 4, 200, 21, helpers);

    } else if (style === "hk_west_kowloon") {
      // === HONG KONG WEST KOWLOON HSR (Aedas Swooping Parametric Wave-Shell Metallic Roof + Green Rooftop Sky-Garden!) ===
      const waveSteel = getMat("#e2e8f0", { metal: 0.72, rough: 0.24 });
      const skyGarden = getMat("#16a34a", { rough: 0.80 });
      addBox(grp, bw - 14, 62, bd - 24, cx, 31, cz + 2, glassArch);
      // Swooping Parametric Curved Roof Wave + Green Public Sky-Corridor Terraces
      const wShell = new T.Mesh(geos.cyl16, waveSteel);
      wShell.rotation.z = Math.PI * 0.5; wShell.scale.set(66, bw + 10, bd * 0.85); wShell.position.set(cx, 72, cz + 2); grp.add(wShell);
      const wRoof = addBox(grp, bw + 6, 6, 56, cx, 88, cz - 4, skyGarden);
      wRoof.rotation.x = 0.22;
      for (let rx = bx + 20; rx <= bx + bw - 20; rx += 26) {
        const rib = addBox(grp, 3.6, 78, 5, rx, 44, frontZ - 14, waveSteel, false, false);
        rib.rotation.x = -0.26;
      }
      addSign(grp, "西九龍 WEST KOWLOON", "#b91c1c", "#ffffff", cx, 72, frontZ - 6, 192, 20, helpers);

    } else if (style === "intl_nyc_grand") {
      // === NYC GRAND CENTRAL TERMINAL (1913 Beaux-Arts Indiana Limestone — 3 Colossal 60ft Arched Windows, Paired Corinthian Columns & Tiffany Glass Clock Statuary Crown!) ===
      const nyStone = getMat("#dfd5be", { surface: "limestone", rep: 2 });
      const nyDark = getMat("#b8ac94", { surface: "sandstone", rep: 2 });
      addBox(grp, bw - 6, 108, bd - 22, cx, 54, cz + 4, nyStone);
      addBox(grp, bw + 2, 10, bd - 16, cx, 108, cz + 4, nyDark);
      // Elevated Park Avenue Stone Viaduct Balustrade Across Front Plinth
      addBox(grp, bw + 6, 18, 16, cx, 9, frontZ + 2, nyDark);
      // 3 Colossal 60ft Recessed Arched Windows Framed by Paired Corinthian Limestone Columns!
      for (const ax of [-70, 0, 70]) {
        addBox(grp, 42, 68, 6, cx + ax, 52, frontZ - 6, warmHall, false, false);
        const gArch = new T.Mesh(geos.halfArch, nyDark);
        gArch.scale.set(46, 42, 8); gArch.position.set(cx + ax, 84, frontZ - 5); grp.add(gArch);
      }
      for (const px of [-98, -92, -40, -34, 34, 40, 92, 98]) {
        addCyl(grp, 3.2, 3.6, 86, cx + px, 60, frontZ - 2, nyStone, 8);
      }
      // Iconic Tiffany Glass Clock + Jules-Félix Coutan "Transportation" Statuary Crown (Mercury, Hercules, Minerva) + American Eagle!
      addBox(grp, 84, 28, 22, cx, 126, frontZ - 10, nyStone);
      const stat = new T.Mesh(geos.cone4, nyDark);
      stat.scale.set(78, 26, 22); stat.position.set(cx, 150, frontZ - 10); grp.add(stat);
      addSBBClock(grp, cx, 128, frontZ + 2, 14.5, isNight);
      addSign(grp, "GRAND CENTRAL TERMINAL", "#1e3a8a", "#fde047", cx, 108, frontZ + 4, 198, 19, helpers);

    } else if (style === "toronto_union") {
      // === TORONTO UNION STATION (1927 Beaux-Arts Bedford Limestone Temple — Colossal Colonnade of Massive Unadorned Tuscan Columns!) ===
      const bedford = getMat("#ddd5c4", { surface: "limestone", rep: 2 });
      addBox(grp, bw - 6, 94, bd - 24, cx, 47, cz + 2, bedford);
      addBox(grp, bw + 2, 12, bd - 18, cx, 96, cz + 2, sandDark);
      addBox(grp, bw - 34, 68, 12, cx, 36, frontZ - 14, warmHall, false, false);
      // Iconic Front Street Row of Massive Unadorned Tuscan Limestone Columns!
      for (let colX = bx + 30; colX <= bx + bw - 30; colX += 24) {
        addCyl(grp, 4.4, 5.0, 76, colX, 42, frontZ - 4, bedford, 10);
      }
      addSign(grp, "UNION STATION • TORONTO", "#1e3a8a", "#fde047", cx, 96, frontZ - 2, 194, 19, helpers);

    } else if (style === "vancouver_waterfront") {
      // === VANCOUVER WATERFRONT CPR STATION (1914 Neoclassical Red-Brick & White-Limestone Ionic Portico + Classical Triangular Pediment!) ===
      addBox(grp, bw - 10, 88, bd - 24, cx, 44, cz + 2, brickRed);
      addBox(grp, bw - 4, 8, bd - 18, cx, 88, cz + 2, creamMat);
      for (let colX = bx + 34; colX <= bx + bw - 34; colX += 28) {
        addCyl(grp, 3.6, 4.0, 74, colX, 40, frontZ - 6, creamMat, 8);
      }
      const ped = new T.Mesh(geos.cone4, creamMat);
      ped.scale.set(118, 26, 30); ped.position.set(cx, 104, frontZ - 12); grp.add(ped);
      addSBBClock(grp, cx, 78, frontZ - 4, 10, isNight);
      addSign(grp, "WATERFRONT • SKYTRAIN", "#0369a1", "#ffffff", cx, 90, frontZ - 2, 188, 19, helpers);

    } else if (style === "sydney_central") {
      // === SYDNEY CENTRAL STATION (1906 Edwardian Sydney Honey-Sandstone + 75m Clock Tower + Modern Sculpted White-Aluminum & Glass Northern Concourse Vault!) ===
      const sydSand = getMat("#d8b98a", { surface: "sandstone", rep: 2 });
      addBox(grp, bw - 10, 86, bd - 28, cx, 43, cz + 4, sydSand);
      for (const ax of [-72, -32, 8, 48]) {
        addBox(grp, 24, 44, 5, cx + ax, 22, frontZ - 8, warmHall, false, false);
        const sArch = new T.Mesh(geos.halfArch, sandDark);
        sArch.scale.set(28, 22, 6); sArch.position.set(cx + ax, 44, frontZ - 7); grp.add(sArch);
      }
      // Modern Sculpted Vaulted Northern Concourse Roof behind
      const sVault = new T.Mesh(geos.cyl16, glassArch);
      sVault.rotation.z = Math.PI * 0.5; sVault.scale.set(62, bw - 36, 62); sVault.position.set(cx - 12, 94, bz + 26); grp.add(sVault);
      // Iconic 75m Sydney Central Square Sandstone Clock Tower + Oxidized Copper Cupola!
      const tx = bx + bw - 36;
      addBox(grp, 40, 174, 40, tx, 87, frontZ - 24, sydSand);
      const cup = new T.Mesh(geos.sphere, copperMat);
      cup.scale.set(36, 34, 36); cup.position.set(tx, 184, frontZ - 24); grp.add(cup);
      addSBBClock(grp, tx, 148, frontZ - 3, 12.5, isNight);
      addSign(grp, "SYDNEY CENTRAL • METRO", "#ea580c", "#ffffff", cx - 16, 78, frontZ - 5, 184, 19, helpers);

    } else if (style === "dubai_metro") {
      // === DUBAI METRO STATION (Iconic Futuristic Ribbed Champagne-Gold & Blue-Glass Seashell Capsule Pod!) ===
      const goldShell = getMat("#d4a853", { metal: 0.76, rough: 0.24 });
      const dGlass = getMat("#38bdf8", { rough: 0.08, metal: 0.78, op: 0.72, emissive: isNight ? "#0284c7" : null, ei: 0.65 });
      const pod = new T.Mesh(geos.sphere, goldShell);
      pod.scale.set(bw + 10, 88, bd - 10); pod.position.set(cx, 48, cz + 2); grp.add(pod);
      const podGlass = new T.Mesh(geos.cyl16, dGlass);
      podGlass.rotation.z = Math.PI * 0.5; podGlass.scale.set(56, bw - 14, 56); podGlass.position.set(cx, 46, frontZ - 14); grp.add(podGlass);
      addSign(grp, "DUBAI METRO • RTA", "#b91c1c", "#fde047", cx, 86, frontZ - 6, 178, 19, helpers);

    } else if (style === "singapore_mrt" || style === "barcelona_sants" || style === "honolulu_skyline" || style === "nordic_central" || style === "auckland_britomart") {
      // === TAILORED REGIONAL LANDMARK STATIONS (Singapore Tropical MRT, Barcelona Sants, Honolulu Timber Skyline, Oslo/Stockholm Nordic Central, Auckland Britomart!) ===
      if (style === "auckland_britomart" || style === "nordic_central") {
        const wallM = style === "auckland_britomart" ? creamMat : getMat("#d6b588", { surface: "sandstone", rep: 2 });
        addBox(grp, bw - 10, 88, bd - 24, cx, 44, cz + 2, wallM);
        addBox(grp, bw - 16, 20, bd - 28, cx, 98, cz + 2, style === "auckland_britomart" ? copperMat : slateMat);
        for (const ax of [-66, 0, 66]) addBox(grp, 36, 48, 5, cx + ax, 24, frontZ - 8, warmHall, false, false);
        addSBBClock(grp, cx, 78, frontZ - 5, 11, isNight);
        addSign(grp, lbl.slice(0, 22), "#0369a1", "#ffffff", cx, 112, frontZ - 5, 184, 19, helpers);
      } else {
        const roofC = style === "honolulu_skyline" ? getMat("#92400e", { rough: 0.65 }) : style === "singapore_mrt" ? getMat("#15803d", { rough: 0.55 }) : steelWhite;
        addBox(grp, bw - 14, 66, bd - 24, cx, 33, cz + 2, getMat("#e2e8f0", { rough: 0.45 }));
        addBox(grp, bw - 22, 48, bd - 18, cx, 30, cz + 4, glassArch, false, false);
        addBox(grp, bw + 12, 10, bd - 4, cx, 74, cz + 4, roofC);
        if (style === "singapore_mrt") {
          for (const gx of [-78, 78]) addBox(grp, 24, 52, 8, cx + gx, 30, frontZ - 6, getMat("#16a34a", { rough: 0.78 }), false, false);
        }
        addSign(grp, lbl.slice(0, 22), style === "singapore_mrt" ? "#15803d" : "#0284c7", "#ffffff", cx, 88, frontZ - 3, 186, 19, helpers);
      }

    } else if (style === "intl_shanghai_hub" || style === "intl_beijing_hub" || style === "intl_shanghai_hsr" || style === "intl_shanghai_maglev" || style === "intl_shanghai_metro" || style === "intl_beijing_subway" || style === "intl_cn_coach") {
      // === MODERN CHINESE HIGH-SPEED RAIL / MAGLEV / METRO TERMINALS (Sweeping Cantilevered Silver Mega-Wing Roof + Structural V-Columns + Glowing Chinese HSR Fascia!) ===
      addBox(grp, bw - 16, 68, bd - 24, cx, 34, cz + 2, getMat("#cbd5e1", { metal: 0.45, rough: 0.35 }));
      addBox(grp, bw - 22, 52, bd - 18, cx, 32, cz + 4, glassArch, false, false);
      for (let vx = bx + 36; vx <= bx + bw - 36; vx += 64) {
        const vL = addBox(grp, 4, 66, 5, vx - 8, 36, frontZ - 8, steelWhite, false, false); vL.rotation.z = -0.22;
        const vR = addBox(grp, 4, 66, 5, vx + 8, 36, frontZ - 8, steelWhite, false, false); vR.rotation.z = 0.22;
      }
      const wing = new T.Mesh(geos.cyl16, steelWhite);
      wing.rotation.z = Math.PI * 0.5;
      wing.scale.set(style === "intl_shanghai_maglev" ? 36 : 28, bw + 18, 122); wing.position.set(cx, 78, cz + 2); grp.add(wing);
      const hsrCol = style === "intl_beijing_hub" || style === "intl_beijing_subway" ? "#b91c1c" : style === "intl_shanghai_maglev" ? "#0f766e" : "#0284c7";
      addSign(grp, (opts.hsrSign || lbl).slice(0, 24), hsrCol, "#ffffff", cx, 96, frontZ - 2, 206, 21, helpers);

    } else if (style === "intl_shanghai_ancient") {
      // === ANCIENT JIANGNAN WATER-TOWN TIMBER & WHITE-WALL GATEHOUSE (Zhujiajiao / Yu Garden) ===
      addBox(grp, bw - 18, 62, bd - 26, cx, 31, cz + 4, getMat("#f8fafc", { rough: 0.78 }));
      const gRoof = new T.Mesh(geos.cone4, slateMat);
      gRoof.scale.set(bw + 4, 30, bd - 8); gRoof.position.set(cx, 76, cz + 4); grp.add(gRoof);
      addBox(grp, 64, 42, 8, cx, 21, frontZ - 7, brickRed, false, false);
      addSign(grp, lbl.slice(0, 22), "#7f1d1d", "#fde047", cx, 56, frontZ - 4, 168, 18, helpers);

    } else if (style === "lugano" || style === "bellinzona" || style === "locarno") {
      // === TICINO MEDITERRANEAN TERRACOTTA FFS STATIONS (Lugano, Bellinzona, Locarno) ===
      addBox(grp, bw - 12, 82, bd - 24, cx, 41, cz + 4, getMat("#d97757", { rough: 0.74 }));
      const tRoof = new T.Mesh(geos.cone4, tileRed);
      tRoof.scale.set(bw - 4, 26, bd - 16); tRoof.position.set(cx, 95, cz + 4); grp.add(tRoof);
      for (const ax of [-58, 0, 58]) addBox(grp, 32, 48, 8, cx + ax, 24, frontZ - 6, warmHall, false, false);
      addSBBClock(grp, cx, 68, frontZ - 3, 10, isNight);
      addSign(grp, lbl.slice(0, 22), "#004b93", "#ffffff", cx, 84, frontZ - 3, 174, 18, helpers);

    } else if (style === "montreux") {
      // === MONTREUX BELLE ÉPOQUE RIVIERA STATION (Ornate Turquoise/Gold Glass Canopies!) ===
      addBox(grp, bw - 12, 86, bd - 24, cx, 43, cz + 4, creamMat);
      addBox(grp, bw + 2, 10, 44, cx, 54, frontZ - 6, getMat("#14b8a6", { metal: 0.45, op: 0.75 }));
      addSBBClock(grp, cx, 78, frontZ - 4, 10.5, isNight);
      addSign(grp, lbl.slice(0, 22), "#0f766e", "#fde047", cx, 98, frontZ - 4, 174, 18, helpers);

    } else if (style === "zurich_hardbruecke" || style === "zurich_altstetten" || style === "zurich_szu") {
      // === ZÜRICH S-BAHN / SZU COMMUTER HUBS (Hardbrücke Viaduct, Altstetten Pavilion, SZU Orange-Red) ===
      const col = style === "zurich_szu" ? getMat("#ea580c", { rough: 0.52 }) : getMat("#64748b", { rough: 0.6 });
      addBox(grp, bw - 12, 62, bd - 26, cx, 31, cz + 4, col);
      addBox(grp, bw + 6, 10, bd - 12, cx, 68, cz + 4, steelWhite);
      addBox(grp, 92, 42, 8, cx, 21, frontZ - 6, warmHall, false, false);
      addSBBClock(grp, cx, 54, frontZ - 3, 9.5, isNight);
      addSign(grp, lbl.slice(0, 22), style === "zurich_szu" ? "#ea580c" : "#004b93", "#ffffff", cx, 82, frontZ - 3, 176, 18, helpers);

    } else if (style === "intl_modern_hub") {
      // === CONTEMPORARY INTERNATIONAL GLASS & STEEL CONCOURSE ===
      addBox(grp, bw - 14, 72, bd - 24, cx, 36, cz + 4, steelWhite);
      addBox(grp, bw - 22, 54, bd - 18, cx, 34, cz + 6, glassArch, false, false);
      addBox(grp, bw + 8, 9, bd - 10, cx, 78, cz + 4, getMat("#0284c7", { metal: 0.55 }));
      addSign(grp, lbl.slice(0, 22), "#0284c7", "#ffffff", cx, 92, frontZ - 2, 188, 19, helpers);

    } else {
      // === AUTHENTIC REGIONAL SBB / EUROPEAN GRAND / BART / CALTRAIN STATION ===
      const isUS = style === "bart_station" || style === "caltrain_station";
      const wallM = style === "caltrain_station" || style === "intl_euro_grand" ? creamMat : style === "bart_station" ? getMat("#475569", { metal: 0.4 }) : sandMat;
      const roofM = style === "caltrain_station" ? tileRed : isUS ? getMat("#0284c7", { metal: 0.5 }) : slateMat;
      addBox(grp, bw - 16, 78, bd - 26, cx, 39, cz + 2, wallM);
      addBox(grp, bw - 8, 12, bd - 18, cx, 82, cz + 2, roofM);
      for (const ax of [-82, -46, 46, 82]) {
        addBox(grp, 20, 32, 4, cx + ax, 38, frontZ - 9.5, winDark, false, false);
      }
      addBox(grp, 68, 44, 4, cx, 22, frontZ - 9.5, warmHall, false, false);
      addSBBClock(grp, cx, 64, frontZ - 6, 9.5, isNight);
      addSign(grp, lbl.slice(0, 22), isUS ? "#0284c7" : "#004b93", "#ffffff", cx, 96, frontZ - 6, 176, 18, helpers);
    }

    parent.add(grp);
    return grp;
  }

  // =========================================================================
  // 2. ALL 60+ MONUMENTAL SWISS, SILICON VALLEY & GLOBAL 3D LANDMARKS!
  // =========================================================================
  function buildMonumentalLandmark3D(parent, style, bx, bz, bw, bd, bh, opts = {}, helpers = {}) {
    const T = window.THREE;
    ensureGeos();
    const grp = new T.Group();
    const cx = bx + bw * 0.5;
    const cz = bz + bd * 0.5;
    const isNight = Boolean(opts.isNight);

    const sandMat = getMat("#dac6a2", { surface: "sandstone", rep: 2 });
    const granMat = getMat("#a09a92", { surface: "granite", rep: 2 });
    const creamMat = getMat("#f0e9d9", { surface: "limestone", rep: 2 });
    const whiteMat = getMat("#f2f4f6", { surface: "limestone", rep: 2 });
    const slateMat = getMat("#586372", { surface: "slate", rep: 3 });
    const copperMat = getMat("#2d8a70", { rough: 0.42, metal: 0.45 });
    const glassMat = getMat("#38bdf8", { rough: 0.08, metal: 0.82, emissive: isNight ? "#0284c7" : null, ei: isNight ? 0.65 : 0 });
    const warmGlow = getMat("#fef08a", { emissive: "#f59e0b", ei: isNight ? 1.8 : 0.4 });
    const brickRed = getMat("#b44a3a", { surface: "brick", rep: 3 });
    const orangeRed = getMat("#c23b22", { rough: 0.45, metal: 0.55 });
    const goldMat = getMat("#eab308", { metal: 0.75, rough: 0.22, emissive: isNight ? "#f59e0b" : null, ei: 0.6 });

    let matched = true;

    if (style === "paris_eiffel" || style === "eiffel_tower") {
      // Monumental 330m Parisian Bronze-Iron Lattice Tour Eiffel!
      const ironMat = getMat(isNight ? "#6e553e" : "#5a493c", { rough: 0.46, metal: 0.72, emissive: isNight ? "#9a5a18" : null, ei: 0.22 });
      const deckGlow = getMat(isNight ? "#fef08a" : "#7a6652", { rough: 0.35, metal: 0.5, emissive: isNight ? "#f59e0b" : null, ei: 0.95 });
      for (const [lx, lz] of [[-58, -48], [58, -48], [-58, 48], [58, 48]]) {
        const leg = addCyl(grp, 7, 16, 210, cx + lx * 0.66, 96, cz + lz * 0.66, ironMat, 8);
        leg.rotation.z = lx > 0 ? 0.28 : -0.28; leg.rotation.x = lz > 0 ? -0.24 : 0.24;
      }
      addBox(grp, 106, 12, 8, cx, 66, cz + 42, ironMat);
      addBox(grp, 106, 12, 8, cx, 66, cz - 42, ironMat);
      addBox(grp, 132, 14, 110, cx, 118, cz, ironMat);
      addBox(grp, 136, 4, 114, cx, 124, cz, deckGlow, false, false);
      addBox(grp, 82, 12, 70, cx, 216, cz, ironMat);
      addBox(grp, 86, 3.5, 74, cx, 222, cz, deckGlow, false, false);
      addCyl(grp, 6, 24, 250, cx, 342, cz, ironMat, 8);
      addBox(grp, 28, 12, 28, cx, 464, cz, ironMat);
      addBox(grp, 30, 4, 30, cx, 470, cz, deckGlow, false, false);
      addCyl(grp, 1.8, 4, 58, cx, 500, cz, getMat("#fde047", { emissive: "#fde047", ei: 1.8 }), 8);

    } else if (style === "opernhaus") {
      // === ZÜRICH OPERNHAUS (White Neo-Baroque Theater, Arched Colonnade, Triangular Pediment & Golden Rooftop Muses!) ===
      addBox(grp, bw - 14, 92, bd - 20, cx, 46, cz, whiteMat);
      addBox(grp, bw - 8, 8, bd - 14, cx, 94, cz, creamMat);
      addBox(grp, bw - 34, 34, bd - 44, cx, 112, cz - 10, slateMat);
      // Neo-Baroque Grand Central Portico & Columns
      addBox(grp, 122, 98, 26, cx, 49, bz + bd - 10, whiteMat);
      for (const px of [-46, -24, 0, 24, 46]) addCyl(grp, 4.2, 4.6, 72, cx + px, 38, bz + bd + 4, creamMat, 10);
      const ped = new T.Mesh(geos.cone4, whiteMat);
      ped.scale.set(130, 24, 30); ped.position.set(cx, 110, bz + bd - 6); grp.add(ped);
      // Golden rooftop Muses & Lyre sculptures
      for (const mx of [-24, 0, 24]) addCyl(grp, 3.5, 4.5, 16, cx + mx, 128, bz + bd - 6, goldMat, 8);
      for (const ax of [-34, 0, 34]) addBox(grp, 22, 44, 6, cx + ax, 24, bz + bd + 2, warmGlow, false, false);

    } else if (style === "eth_dome" || style === "eth_honggerberg") {
      // === ETH ZÜRICH HAUPTGEBÄUDE (Gottfried Semper Berner Sandstone Palace + Dark-Bronze Central Cupola!) ===
      addBox(grp, bw - 12, 96, bd - 18, cx, 48, cz, sandMat);
      addBox(grp, 118, 124, 88, cx, 62, cz, creamMat);
      // Semper's Iconic Dark-Bronze Central Cupola & Lantern!
      const cup = new T.Mesh(geos.sphere, getMat("#3f4e45", { metal: 0.62, rough: 0.34 }));
      cup.scale.set(92, 68, 82); cup.position.set(cx, 140, cz); grp.add(cup);
      addCyl(grp, 10, 12, 26, cx, 184, cz, copperMat, 12);
      for (const cxP of [-42, -21, 0, 21, 42]) addCyl(grp, 3.8, 4.2, 68, cx + cxP, 36, bz + bd - 6, creamMat, 8);

    } else if (style === "zurich" || style === "grossmunster") {
      // === ZÜRICH GROSSMÜNSTER (Romanesque Limestone Nave, Arched Belfries, Octagonal Ribbed Copper Cupolas & Gilded Finials!) ===
      const archWinG = getMat(isNight ? "#fef08a" : "#1e293b", { emissive: isNight ? "#f59e0b" : null, ei: 0.65, rough: 0.3 });
      const naveRoofG = getMat("#5c3a2d", { rough: 0.82 });
      const domeVerdG = getMat("#2f6f55", { rough: 0.42, metal: 0.48 });
      addBox(grp, bw - 34, 108, bd - 32, cx, 54, cz - 8, sandMat);
      addBox(grp, bw - 28, 12, bd - 26, cx, 112, cz - 8, naveRoofG);
      for (const tx of [cx - 58, cx + 58]) {
        const tz = cz + 14;
        addBox(grp, 46, 174, 46, tx, 87, tz, sandMat);
        for (const ly of [64, 120, 174]) addBox(grp, 52, 5, 52, tx, ly, tz, creamMat);
        for (const wy of [92, 148]) {
          addBox(grp, 11, 22, 48, tx - 9, wy, tz, archWinG, false, false);
          addBox(grp, 11, 22, 48, tx + 9, wy, tz, archWinG, false, false);
          addBox(grp, 48, 22, 11, tx, wy, tz - 9, archWinG, false, false);
          addBox(grp, 48, 22, 11, tx, wy, tz + 9, archWinG, false, false);
        }
        addCyl(grp, 19, 21, 32, tx, 192, tz, creamMat, 8);
        addCyl(grp, 14, 20, 16, tx, 216, tz, domeVerdG, 8);
        addCyl(grp, 5, 14, 16, tx, 232, tz, domeVerdG, 8);
        addCyl(grp, 1.0, 2.2, 26, tx, 252, tz, goldMat, 6);
      }

    } else if (style === "fraumuenster") {
      // === FRAUMÜNSTER ZÜRICH (Gothic Nave + Iconic Slender Green Copper Needle Spire!) ===
      addBox(grp, bw - 36, 78, bd - 26, cx, 39, cz, sandMat);
      addBox(grp, 42, 145, 42, cx, 72, cz, sandMat);
      const needle = new T.Mesh(geos.cone, copperMat);
      needle.scale.set(36, 155, 36); needle.position.set(cx, 222, cz); grp.add(needle);

    } else if (style === "prime_tower") {
      // === PRIME TOWER ZÜRICH (126m Chamfered Emerald-Blue Angled Glass Skyscraper!) ===
      const pMat = getMat("#0f766e", { rough: 0.12, metal: 0.78, emissive: isNight ? "#14b8a6" : null, ei: 0.55 });
      addBox(grp, 108, 340, 82, cx, 170, cz, pMat);
      addBox(grp, 128, 190, 88, cx + 12, 245, cz, pMat);
      addBox(grp, 130, 8, 90, cx + 12, 342, cz, getMat("#38bdf8", { emissive: "#38bdf8", ei: isNight ? 1.5 : 0.3 }));

    } else if (style === "roche_tower") {
      // === BASEL ROCHE TOWERS 1 & 2 (205m Stepped White Horizontal-Fin Swiss Supertall Giants!) ===
      for (const [rx, hMul] of [[cx - 64, 1.0], [cx + 68, 0.85]]) {
        const steps = 8;
        for (let i = 0; i < steps; i++) {
          const wS = 88 - i * 8;
          const yS = i * 48 * hMul;
          addBox(grp, wS, 46 * hMul, 66, rx - i * 4, yS + 23 * hMul, cz, whiteMat);
          addBox(grp, wS + 3, 3.5, 68, rx - i * 4, yS + 44 * hMul, cz, glassMat, false, false);
        }
      }

    } else if (style === "golden_gate") {
      // === GOLDEN GATE BRIDGE (Towering Twin Art Deco International Orange Towers + CONTINUOUS Sweeping Catenary Suspension Cables!) ===
      const deckY = 30;
      const topY = 328;
      const span = 196;
      for (const tx of [cx - 98, cx + 98]) {
        // Stepped Art Deco tapered tower legs + 4 horizontal portal struts!
        for (const lz of [-28, 28]) {
          addBox(grp, 18, 175, 18, tx, 87.5, cz + lz, orangeRed);
          addBox(grp, 14, 165, 14, tx, 255, cz + lz, orangeRed);
        }
        for (const sy of [95, 168, 238, 308]) addBox(grp, 14, 13, 66, tx, sy, cz, orangeRed);
      }
      // Smooth Continuous Sweeping Catenary Main Suspension Cables (tangent-aligned end-to-end — ZERO floating stair bricks!)
      const segs = 16;
      const cableAt = (u) => topY - 4 * u * (1 - u) * 146;
      for (const lz of [-28, 28]) {
        for (let si = 0; si < segs; si++) {
          const u0 = si / segs, u1 = (si + 1) / segs;
          const x0 = (cx - 98) + u0 * span, x1 = (cx - 98) + u1 * span;
          const y0 = cableAt(u0), y1 = cableAt(u1);
          const dx = x1 - x0, dy = y1 - y0;
          const segLen = Math.hypot(dx, dy) + 1.4;
          const seg = addBox(grp, segLen, 5.2, 5.2, (x0 + x1) * 0.5, (y0 + y1) * 0.5, cz + lz, orangeRed, false, false);
          seg.rotation.z = Math.atan2(dy, dx);
          // Crisp vertical steel suspender rope down to roadway truss
          if (si > 0 && si < segs && si % 2 === 0) {
            const ropeH = Math.max(10, y0 - deckY);
            addBox(grp, 1.8, ropeH, 1.8, x0, deckY + ropeH * 0.5, cz + lz, getMat("#e2e8f0", { metal: 0.75 }), false, false);
          }
        }
        // Backstay suspension cables descending cleanly from outer tower tops to anchorages!
        for (const [tx, dir] of [[cx - 98, -1], [cx + 98, 1]]) {
          const bxEnd = tx + dir * 72;
          const dx = bxEnd - tx, dy = deckY - topY;
          const bLen = Math.hypot(dx, dy);
          const bs = addBox(grp, bLen, 4.8, 4.8, (tx + bxEnd) * 0.5, (topY + deckY) * 0.5, cz + lz, orangeRed, false, false);
          bs.rotation.z = Math.atan2(dy, dx);
        }
      }
      addBox(grp, bw - 8, 12, 64, cx, deckY, cz, getMat("#475569", { surface: "concrete", rep: 3 }));

    } else if (style === "apple_park") {
      // === APPLE PARK CUPERTINO (Iconic Giant Circular Curved Glass Spaceship Ring + Central Forested Courtyard!) ===
      const ring = new T.Mesh(geos.torus, getMat("#e2e8f0", { rough: 0.14, metal: 0.65 }));
      ring.rotation.x = Math.PI * 0.5;
      ring.scale.set(220, 220, 160);
      ring.position.set(cx, 26, cz);
      ring.castShadow = true; grp.add(ring);
      const glassRing = new T.Mesh(geos.torus, glassMat);
      glassRing.rotation.x = Math.PI * 0.5;
      glassRing.scale.set(224, 224, 95);
      glassRing.position.set(cx, 24, cz); grp.add(glassRing);
      // Central green park courtyard trees inside the ring!
      addCyl(grp, 74, 74, 3, cx, 1.5, cz, getMat("#16a34a", { rough: 0.85 }), 16);
      for (let ti = 0; ti < 6; ti++) {
        const a = (ti / 6) * Math.PI * 2;
        const tr = new T.Mesh(geos.sphere, getMat("#15803d", { rough: 0.8 }));
        tr.scale.set(24, 22, 24); tr.position.set(cx + Math.cos(a) * 34, 18, cz + Math.sin(a) * 34); grp.add(tr);
      }

    } else if (style === "googleplex") {
      // === GOOGLE GRADIENT CANOPY & BAY VIEW (Iconic Undulating White Dragonscale Tent Roof + Warm Lit Clerestory!) ===
      addBox(grp, bw - 18, 38, bd - 24, cx, 19, cz, glassMat);
      const canopyMat = getMat("#f8fafc", { rough: 0.32, metal: 0.22 });
      // Signature Multi-Bay Sculpted White Dragonscale Canopy Peaks!
      for (const ox of [-92, 0, 92]) {
        for (const oz of [-40, 40]) {
          const pk = new T.Mesh(geos.cone4, canopyMat);
          pk.scale.set(112, 34, 92); pk.position.set(cx + ox, 54, cz + oz); pk.castShadow = true; grp.add(pk);
          addBox(grp, 78, 8, 6, cx + ox, 38, cz + oz + 36, warmGlow, false, false);
        }
      }
      // Iconic Google 4-color accent banners on plaza
      const gCols = ["#4285f4", "#ea4335", "#fbbc05", "#34a853"];
      for (let gi = 0; gi < 4; gi++) addBox(grp, 24, 6, 6, cx - 54 + gi * 36, 42, bz + bd - 6, getMat(gCols[gi], { emissive: gCols[gi], ei: 0.7 }), false, false);

    } else if (style === "salesforce_tower" || style === "sf_ai_tower") {
      // === SAN FRANCISCO SALESFORCE TOWER (1,070 ft Tapering Curved Crystal Obelisk + Glowing LED Art Crown!) ===
      for (let i = 0; i < 8; i++) {
        const r = 46 * (1 - i * 0.065);
        addCyl(grp, r * 0.94, r, 52, cx, 26 + i * 50, cz, glassMat, 16);
      }
      addCyl(grp, 16, 28, 54, cx, 434, cz, getMat("#38bdf8", { emissive: "#38bdf8", ei: isNight ? 2.2 : 0.7 }), 16);

    } else if (style === "london_bigben") {
      // === LONDON ELIZABETH TOWER (BIG BEN) & HOUSES OF PARLIAMENT (Gothic Vertical Fluting + Gold Trim + 4-Sided Clock Faces!) ===
      const gothDark = getMat(isNight ? "#fef08a" : "#1e293b", { rough: 0.25, metal: 0.45, emissive: isNight ? "#f59e0b" : null, ei: 1.0 });
      addBox(grp, bw - 18, 76, bd - 24, cx - 24, 38, cz, sandMat);
      for (let gx = bx + 22; gx <= cx + 42; gx += 26) {
        addBox(grp, 11, 44, 3, gx, 40, bz + bd - 10, gothDark, false, false);
        addBox(grp, 4, 78, 4, gx - 11, 39, bz + bd - 10, creamMat, false, false);
      }
      addBox(grp, 56, 268, 56, cx + 82, 134, cz, sandMat);
      // Vertical Gothic limestone mullions & dark lancet window slits running up Elizabeth Tower shaft!
      for (const ox of [-18, -6, 6, 18]) {
        addBox(grp, 3.2, 200, 60, cx + 82 + ox, 108, cz, creamMat, false, false);
        addBox(grp, 60, 200, 3.2, cx + 82, 108, cz + ox, creamMat, false, false);
      }
      for (const wy of [64, 118, 170]) {
        addBox(grp, 42, 22, 58, cx + 82, wy, cz, gothDark, false, false);
        addBox(grp, 58, 22, 42, cx + 82, wy, cz, gothDark, false, false);
      }
      addBox(grp, 64, 52, 64, cx + 82, 232, cz, creamMat);
      addBox(grp, 68, 5, 68, cx + 82, 205, cz, goldMat, false, false);
      addBox(grp, 68, 5, 68, cx + 82, 259, cz, goldMat, false, false);
      addSBBClock(grp, cx + 82, 232, cz + 33, 19, isNight);
      const bRoof = new T.Mesh(geos.cone4, slateMat);
      bRoof.scale.set(62, 92, 62); bRoof.position.set(cx + 82, 304, cz); grp.add(bRoof);
      addCyl(grp, 1.8, 3, 30, cx + 82, 356, cz, goldMat, 8);

    } else if (style === "london_tower_bridge") {
      for (const tx of [cx - 88, cx + 88]) {
        addBox(grp, 42, 200, 42, tx, 100, cz, sandMat);
        const tr = new T.Mesh(geos.cone4, slateMat);
        tr.scale.set(44, 48, 44); tr.position.set(tx, 224, cz); grp.add(tr);
      }
      addBox(grp, 176, 12, 18, cx, 164, cz, getMat("#38bdf8", { metal: 0.6 }));
      addBox(grp, bw - 12, 10, 48, cx, 32, cz, getMat("#38bdf8", { metal: 0.5 }));

    } else if (style === "nyc_empire") {
      // === NYC EMPIRE STATE BUILDING (Art Deco Stepped Limestone & Glowing Spire!) ===
      addBox(grp, 148, 92, 112, cx, 46, cz, creamMat);
      addBox(grp, 102, 185, 82, cx, 184, cz, sandMat);
      addBox(grp, 68, 98, 58, cx, 325, cz, creamMat);
      addBox(grp, 36, 48, 36, cx, 398, cz, getMat("#cbd5e1", { metal: 0.65 }));
      addCyl(grp, 2, 7, 118, cx, 478, cz, getMat("#fef08a", { emissive: "#fde047", ei: isNight ? 2.0 : 0.4 }), 8);

    } else if (style === "barcelona_sagrada") {
      // === GAUDÍ'S SAGRADA FAMÍLIA (8 Sculpted Tapered Stone Spires + Central Tower of Jesus!) ===
      addBox(grp, bw - 24, 96, bd - 24, cx, 48, cz, getMat("#d6b98c", { rough: 0.78 }));
      const spireCoords = [[-78, -32, 250], [-42, -32, 285], [42, -32, 285], [78, -32, 250], [-62, 32, 240], [-22, 32, 275], [22, 32, 275], [62, 32, 240]];
      for (const [sx, sz, sh] of spireCoords) {
        const sp = new T.Mesh(geos.cone, getMat("#c9a677", { rough: 0.75 }));
        sp.scale.set(22, sh, 22); sp.position.set(cx + sx, sh * 0.5 + 32, cz + sz); grp.add(sp);
        const top = new T.Mesh(geos.sphere, goldMat);
        top.scale.set(9, 9, 9); top.position.set(cx + sx, sh + 34, cz + sz); grp.add(top);
      }
      const jesus = new T.Mesh(geos.cone, getMat("#d9b683", { rough: 0.72 }));
      jesus.scale.set(38, 355, 38); jesus.position.set(cx, 210, cz); grp.add(jesus);
      const star = new T.Mesh(geos.sphere, getMat("#fef08a", { emissive: "#fde047", ei: 2.2 }));
      star.scale.set(16, 16, 16); star.position.set(cx, 392, cz); grp.add(star);

    } else if (style === "rome_colosseum") {
      // === ROME COLOSSEUM (3-Tier Curved Travertine Amphitheater with Arched Windows!) ===
      for (let tier = 0; tier < 3; tier++) {
        const r = 116 - tier * 3;
        const ring = new T.Mesh(geos.torus, getMat("#d6c29f", { rough: 0.8 }));
        ring.rotation.x = Math.PI * 0.5;
        ring.scale.set(r * 1.9, r * 1.5, 92);
        ring.position.set(cx, 22 + tier * 36, cz);
        ring.castShadow = true; grp.add(ring);
      }
      addCyl(grp, 72, 72, 4, cx, 2, cz, getMat("#b89c72", { rough: 0.9 }), 16);

    } else if (style === "dubai_burj") {
      // === DUBAI BURJ KHALIFA (Soaring 600u Y-Shaped Stepped Silver-Glass Spire!) ===
      const bMat = getMat("#cbd5e1", { rough: 0.14, metal: 0.85, emissive: isNight ? "#38bdf8" : null, ei: 0.45 });
      for (let i = 0; i < 11; i++) {
        const wS = 112 * Math.pow(0.84, i);
        addCyl(grp, wS * 0.44, wS * 0.50, 56, cx, 28 + i * 48, cz, bMat, 8);
      }
      addCyl(grp, 1.5, 4, 115, cx, 575, cz, getMat("#ffffff", { emissive: "#38bdf8", ei: 2.2 }), 8);

    } else if (style === "singapore_mbs") {
      // === MARINA BAY SANDS (3 Sloping Towers Crowned by Cantilevered SkyPark Ship Deck!) ===
      for (const tx of [-92, 0, 92]) {
        const t1 = addBox(grp, 42, 275, 58, cx + tx, 138, cz, glassMat);
        t1.rotation.x = 0.08;
      }
      addBox(grp, 310, 18, 72, cx + 12, 284, cz, getMat("#e2e8f0", { metal: 0.65, rough: 0.25 }));
      addBox(grp, 240, 4, 34, cx + 12, 294, cz, getMat("#38bdf8", { emissive: "#38bdf8", ei: 1.4 }), false, false);

    } else if (style === "sydney_opera") {
      // === SYDNEY OPERA HOUSE (Sculpted White Overlapping Concrete Shell Sails!) ===
      addBox(grp, bw - 16, 24, bd - 20, cx, 12, cz, sandMat);
      for (const [ox, sz, sc] of [[-78, -10, 76], [-32, -8, 108], [26, -6, 94], [74, -4, 68]]) {
        const sail = new T.Mesh(geos.cone, whiteMat);
        sail.scale.set(sc * 0.72, sc * 1.35, sc * 0.95);
        sail.position.set(cx + ox, 24 + sc * 0.58, cz + sz);
        sail.rotation.z = -0.26; sail.castShadow = true; grp.add(sail);
      }

    } else if (style === "oslo_opera") {
      // === OSLO OPERA HOUSE (Sloping White Carrara Marble Roof Ramp + Leaning MUNCH Lambda!) ===
      addBox(grp, bw - 16, 22, bd - 20, cx, 11, cz, whiteMat);
      const ramp = addBox(grp, 195, 10, 138, cx - 24, 38, cz, whiteMat);
      ramp.rotation.x = 0.24;
      addBox(grp, 112, 68, 72, cx - 24, 58, cz - 26, getMat("#92400e", { rough: 0.58 }));
      // Leaning MUNCH Museum "Lambda" Aluminum Tower on East Wing!
      const munch = addBox(grp, 64, 215, 56, cx + 112, 108, cz, getMat("#94a3b8", { metal: 0.78, rough: 0.28 }));
      munch.rotation.z = -0.14;

    } else if (style === "tokyo_tower") {
      // === TOKYO TOWER (Iconic International Orange & White Lattice Spire!) ===
      for (const [lx, lz] of [[-48, -40], [48, -40], [-48, 40], [48, 40]]) {
        const l = addCyl(grp, 6, 13, 190, cx + lx * 0.6, 90, cz + lz * 0.6, orangeRed, 8);
        l.rotation.z = lx > 0 ? 0.25 : -0.25; l.rotation.x = lz > 0 ? -0.22 : 0.22;
      }
      addBox(grp, 86, 22, 74, cx, 164, cz, whiteMat);
      addCyl(grp, 7, 18, 225, cx, 284, cz, orangeRed, 8);
      addBox(grp, 34, 18, 34, cx, 326, cz, whiteMat);
      addCyl(grp, 2, 4, 72, cx, 428, cz, getMat("#fef08a", { emissive: "#f97316", ei: 1.6 }), 8);

    } else if (style === "seoul_tower" || style === "toronto_cn" || style === "auckland_sky") {
      // === N SEOUL TOWER / TORONTO CN TOWER / AUCKLAND SKY TOWER ===
      addCyl(grp, 14, 24, 340, cx, 170, cz, whiteMat, 12);
      addCyl(grp, 42, 34, 36, cx, 305, cz, style === "seoul_tower" ? getMat("#ef4444", { emissive: "#ef4444", ei: isNight ? 1.2 : 0.25 }) : glassMat, 16);
      addCyl(grp, 2, 5, 115, cx, 396, cz, getMat("#fef08a", { emissive: "#38bdf8", ei: 1.6 }), 8);

    } else if (style === "hongkong_boc") {
      // === HONG KONG BANK OF CHINA TOWER (I.M. Pei Diagonal Glass Triangular Prisms!) ===
      const hkMat = getMat("#0f2942", { rough: 0.12, metal: 0.82, emissive: isNight ? "#38bdf8" : null, ei: 0.65 });
      addBox(grp, 96, 180, 96, cx, 90, cz, hkMat);
      addBox(grp, 76, 290, 76, cx - 12, 145, cz - 10, hkMat);
      addBox(grp, 56, 390, 56, cx + 10, 195, cz + 10, hkMat);
      for (const mx of [-14, 14]) addCyl(grp, 1.5, 2.5, 88, cx + mx, 434, cz, whiteMat, 8);

    } else if (style === "berlin_brandenburg") {
      // === BERLIN BRANDENBURGER TOR (6 Classical Sandstone Columns + Bronze Quadriga Chariot!) ===
      addBox(grp, 186, 18, 42, cx, 88, cz, sandMat);
      addBox(grp, 112, 22, 36, cx, 108, cz, sandMat);
      for (let i = 0; i < 6; i++) addCyl(grp, 6.5, 7, 80, cx - 75 + i * 30, 40, cz, creamMat, 10);
      addBox(grp, 42, 24, 18, cx, 130, cz, copperMat);

    } else if (style === "helsinki_cathedral") {
      // === HELSINKI WHITE NEOCLASSICAL CATHEDRAL (Snow-White Portico + Green Copper Domes!) ===
      addBox(grp, 164, 92, 138, cx, 46, cz, whiteMat);
      const mainD = new T.Mesh(geos.sphere, copperMat); mainD.scale.set(68, 56, 68); mainD.position.set(cx, 128, cz); grp.add(mainD);
      for (const [dx, dz] of [[-52, -44], [52, -44], [-52, 44], [52, 44]]) {
        const sd = new T.Mesh(geos.sphere, copperMat); sd.scale.set(32, 28, 32); sd.position.set(cx + dx, 108, cz + dz); grp.add(sd);
      }

    } else if (style === "reykjavik_church") {
      // === REYKJAVÍK HALLGRÍMSKIRKJA (Stepped Basalt-Column Concrete Spire!) ===
      for (let s = -4; s <= 4; s++) {
        const hCol = 240 - Math.abs(s) * 38;
        addBox(grp, 18, hCol, 28, cx + s * 20, hCol * 0.5, cz, whiteMat);
      }

    } else if (style === "beijing_tiananmen") {
      // === BEIJING TIANANMEN IMPERIAL GATE (Crimson Wall + Twin Upturned Golden Imperial Roofs!) ===
      addBox(grp, bw - 16, 76, bd - 24, cx, 38, cz, brickRed);
      for (let i = -2; i <= 2; i++) addBox(grp, 24, 34, 6, cx + i * 44, 17, bz + bd - 10, getMat("#1e293b"), false, false);
      addBox(grp, bw - 26, 44, bd - 44, cx, 98, cz, brickRed);
      const r1 = new T.Mesh(geos.cone4, goldMat); r1.scale.set(bw - 8, 28, bd - 16); r1.position.set(cx, 132, cz); grp.add(r1);

    } else if (style === "brussels_atomium") {
      // === BRUSSELS ATOMIUM (9 Gleaming Steel Spheres & Connecting Tubes!) ===
      const atomMat = getMat("#e2e8f0", { metal: 0.92, rough: 0.12 });
      const pts = [[0, 145, 0], [0, 260, 0], [0, 34, 0], [-74, 195, -52], [74, 195, -52], [-74, 195, 52], [74, 195, 52], [-66, 86, 0], [66, 86, 0]];
      for (const [ax, ay, az] of pts) {
        const sp = new T.Mesh(geos.sphere, atomMat); sp.scale.set(34, 34, 34); sp.position.set(cx + ax, ay, cz + az); grp.add(sp);
      }
      addCyl(grp, 4, 4, 226, cx, 145, cz, atomMat, 8);

    } else if (style === "vancouver_sails") {
      // === VANCOUVER CANADA PLACE 5 WHITE TENSIONED SAILS ===
      addBox(grp, bw - 14, 36, bd - 22, cx, 18, cz, getMat("#0f766e", { rough: 0.35 }));
      for (let i = -2; i <= 2; i++) {
        const sail = new T.Mesh(geos.cone4, whiteMat);
        sail.scale.set(48, 86, 56); sail.position.set(cx + i * 54, 78, cz); grp.add(sail);
      }

    } else if (style === "frankfurt_mainhattan") {
      // === FRANKFURT MAINHATTAN (Commerzbank Triangular Skyscraper + Messeturm Pyramid!) ===
      addCyl(grp, 46, 52, 340, cx - 58, 170, cz, glassMat, 8);
      addBox(grp, 74, 290, 74, cx + 68, 145, cz, getMat("#b45309", { rough: 0.55 }));
      const pyr = new T.Mesh(geos.cone4, getMat("#e2e8f0", { metal: 0.6 }));
      pyr.scale.set(76, 62, 76); pyr.position.set(cx + 68, 321, cz); grp.add(pyr);

    } else if (style === "osaka_castle" || style === "kyoto_kiyomizu" || style === "kyoto_kinkakuji") {
      // === JAPANESE IMPERIAL CASTLE / GOLDEN PAVILION (Tiered Upturned Roofs + Gold Finials!) ===
      const wallM = style === "kyoto_kinkakuji" ? goldMat : whiteMat;
      const roofM = style === "osaka_castle" ? copperMat : slateMat;
      addBox(grp, 148, 42, 122, cx, 21, cz, getMat("#64748b", { rough: 0.82 }));
      for (let t = 0; t < 4; t++) {
        const wT = 112 - t * 22;
        addBox(grp, wT, 34, wT * 0.85, cx, 56 + t * 44, cz, wallM);
        const rf = new T.Mesh(geos.cone4, roofM);
        rf.scale.set(wT + 26, 18, wT * 0.85 + 24); rf.position.set(cx, 78 + t * 44, cz); grp.add(rf);
      }

    } else if (style === "munich_frauenkirche") {
      // === MUNICH FRAUENKIRCHE (Twin Red-Brick Gothic Towers + Copper Onion Domes!) ===
      addBox(grp, bw - 34, 86, bd - 24, cx, 43, cz - 8, brickRed);
      for (const tx of [cx - 58, cx + 58]) {
        addBox(grp, 42, 225, 42, tx, 112, cz + 14, brickRed);
        const onion = new T.Mesh(geos.sphere, copperMat); onion.scale.set(44, 48, 44); onion.position.set(tx, 242, cz + 14); grp.add(onion);
      }

    } else if (style === "bern" || style === "zug" || style === "basel" || style === "milan_duomo" || style === "vienna_stephansdom" || style === "stgallen" || style === "fribourg" || style === "lausanne") {
      // === EUROPEAN / SWISS CATHEDRAL & CLOCK TOWER MONUMENTS (Zytglogge, Basler Münster, Milan Duomo, Stephansdom!) ===
      const bodyM = style === "basel" ? brickRed : style === "milan_duomo" ? whiteMat : sandMat;
      addBox(grp, bw - 26, 92, bd - 24, cx, 46, cz, bodyM);
      addBox(grp, 48, 195, 48, cx, 97, cz + 10, bodyM);
      const sp = new T.Mesh(geos.cone, style === "milan_duomo" ? whiteMat : copperMat);
      sp.scale.set(46, 108, 46); sp.position.set(cx, 248, cz + 10); grp.add(sp);
      if (style === "bern" || style === "zug") addSBBClock(grp, cx, 146, cz + 35, 13, isNight);

    } else if (style === "cern_globe") {
      const gl = new T.Mesh(geos.sphere, getMat("#92400e", { rough: 0.65, emissive: isNight ? "#d97706" : null, ei: 0.45 }));
      gl.scale.set(148, 128, 148); gl.position.set(cx, 58, cz); grp.add(gl);

    } else if (style === "uetliberg_kulm") {
      addCyl(grp, 10, 14, 120, cx - 36, 60, cz, slateMat, 8);
      addCyl(grp, 5, 9, 265, cx + 42, 132, cz, orangeRed, 8);
      addCyl(grp, 18, 18, 14, cx + 42, 198, cz, whiteMat, 12);

    } else if (style === "jet_deau") {
      // Towering 140m Lake Geneva Jet d'Eau Sparkling Fountain Plume!
      const plume = new T.Mesh(geos.cone, getMat("#e0f2fe", { emissive: "#bae6fd", ei: 1.1, op: 0.78 }));
      plume.scale.set(48, 290, 48); plume.position.set(cx, 145, cz); grp.add(plume);

    } else if (style === "europaallee" || style === "hurlimann") {
      // === GOOGLE EUROPAALLEE & GOOGLE HÜRLIMANN-AREAL ZÜRICH ===
      if (style === "hurlimann") {
        addBox(grp, bw - 16, 98, bd - 22, cx, 49, cz, brickRed);
        addCyl(grp, 8, 11, 185, cx + 68, 92, cz - 14, brickRed, 10); // Historic Hürlimann Brewery Chimney!
        addSign(grp, "GOOGLE • HÜRLIMANN", "#1d4ed8", "#ffffff", cx - 22, 84, bz + bd - 8, 180, 20, helpers);
      } else {
        addBox(grp, bw - 12, 138, bd - 20, cx, 69, cz, sandMat);
        addBox(grp, bw - 16, 124, bd - 16, cx, 69, cz, glassMat, false, false);
        addSign(grp, "GOOGLE • EUROPAALLEE", "#0284c7", "#ffffff", cx, 118, bz + bd - 6, 196, 20, helpers);
      }

    } else if (style === "paris_louvre") {
      // === PARIS LOUVRE PALACE & I.M. PEI ILLUMINATED GLASS PYRAMID! ===
      addBox(grp, bw - 12, 84, 52, cx, 42, bz + 28, creamMat);
      addBox(grp, bw - 16, 18, 50, cx, 92, bz + 28, slateMat);
      const pyrGlass = getMat("#bae6fd", { rough: 0.08, metal: 0.65, op: 0.68, emissive: isNight ? "#fde047" : "#38bdf8", ei: isNight ? 1.1 : 0.25 });
      const pyr = new T.Mesh(geos.cone4, pyrGlass);
      pyr.scale.set(118, 86, 118); pyr.position.set(cx, 43, cz + 26); pyr.castShadow = true; grp.add(pyr);
      addSign(grp, "MUSÉE DU LOUVRE", "#1e293b", "#fde047", cx, 78, bz + 56, 152, 17, helpers);

    } else if (style === "paris_arc" || style === "madrid_alcala") {
      // === ARC DE TRIOMPHE DE L'ÉTOILE / PUERTA DE ALCALÁ ===
      addBox(grp, 56, 146, 68, cx - 54, 73, cz, creamMat);
      addBox(grp, 56, 146, 68, cx + 54, 73, cz, creamMat);
      addBox(grp, 168, 52, 72, cx, 138, cz, sandMat);
      addBox(grp, 176, 12, 78, cx, 168, cz, creamMat);

    } else if (style === "paris_sacre_coeur") {
      // === MONTMARTRE BASILIQUE DU SACRÉ-CŒUR (White Travertine Romano-Byzantine Domes!) ===
      addBox(grp, bw - 28, 78, bd - 28, cx, 39, cz, whiteMat);
      const mainD = new T.Mesh(geos.sphere, whiteMat); mainD.scale.set(74, 118, 74); mainD.position.set(cx, 124, cz); grp.add(mainD);
      for (const sx of [-58, 58]) {
        const sd = new T.Mesh(geos.sphere, whiteMat); sd.scale.set(42, 68, 42); sd.position.set(cx + sx, 102, cz + 14); grp.add(sd);
      }
      addCyl(grp, 16, 18, 165, cx, 115, cz - 42, whiteMat, 12);

    } else if (style === "paris_grande_arche") {
      // === LA DÉFENSE GRANDE ARCHE (Hollow White Carrara Marble & Glass Cube!) ===
      addBox(grp, 42, 220, 124, cx - 72, 110, cz, whiteMat);
      addBox(grp, 42, 220, 124, cx + 72, 110, cz, whiteMat);
      addBox(grp, 186, 36, 124, cx, 204, cz, whiteMat);
      addBox(grp, 186, 16, 124, cx, 8, cz, whiteMat);

    } else if (style === "nvidia_hq" || style === "meta_hq" || style === "tesla_hq" || style === "hz_alibaba_xixi" || style === "hz_deepseek_wulin" || style === "hz_netease_lotus") {
      // === SILICON VALLEY & HANGZHOU GLOBAL TECH HQs (NVIDIA, Meta, Tesla, Alibaba, DeepSeek, NetEase!) ===
      const acc = style === "nvidia_hq" ? "#76b900" : style === "tesla_hq" ? "#dc2626" : style === "hz_alibaba_xixi" ? "#f97316" : style === "hz_deepseek_wulin" ? "#2563eb" : "#0284c7";
      const lblTech = style === "nvidia_hq" ? "NVIDIA ENDEAVOR HQ" : style === "meta_hq" ? "META • 1 HACKER WAY" : style === "tesla_hq" ? "TESLA ENGINEERING HQ" : style === "hz_alibaba_xixi" ? "ALIBABA XIXI CAMPUS" : style === "hz_deepseek_wulin" ? "DEEPSEEK AI • HANGZHOU" : "NETEASE CAMPUS";
      addBox(grp, bw - 14, 72, bd - 22, cx, 36, cz, glassMat);
      const roofTri = new T.Mesh(geos.cone4, whiteMat);
      roofTri.scale.set(bw - 8, 28, bd - 16); roofTri.position.set(cx, 86, cz); grp.add(roofTri);
      addBox(grp, bw - 10, 6, bd - 18, cx, 74, cz, getMat(acc, { emissive: acc, ei: 1.1 }), false, false);
      addSign(grp, lblTech, acc, "#ffffff", cx, 62, bz + bd - 8, 196, 20, helpers);

    } else if (style === "hoover_tower" || style === "berkeley_campanile" || style === "hmb_lighthouse") {
      // === STANFORD HOOVER TOWER / UC BERKELEY SATHER CAMPANILE / HMB LIGHTHOUSE ===
      addBox(grp, bw - 34, 48, bd - 32, cx, 24, cz, creamMat);
      addBox(grp, 46, 235, 46, cx, 118, cz, style === "berkeley_campanile" ? whiteMat : sandMat);
      const topR = new T.Mesh(geos.cone4, style === "hoover_tower" ? brickRed : style === "hmb_lighthouse" ? orangeRed : slateMat);
      topR.scale.set(48, 46, 48); topR.position.set(cx, 258, cz); grp.add(topR);

    } else if (style === "barcelona_casa_batllo" || style === "barcelona_park_guell" || style === "barcelona_torre_glories" || style === "barcelona_camp_nou") {
      // === BARCELONA GAUDÍ MASTERPIECES & TORRE GLÒRIES / CAMP NOU ===
      if (style === "barcelona_torre_glories") {
        addCyl(grp, 42, 48, 240, cx, 120, cz, getMat("#0284c7", { rough: 0.14, metal: 0.72, emissive: isNight ? "#dc2626" : "#0284c7", ei: isNight ? 1.1 : 0.3 }), 16);
        const cap = new T.Mesh(geos.sphere, getMat("#dc2626", { emissive: "#ef4444", ei: isNight ? 1.4 : 0.4 }));
        cap.scale.set(84, 112, 84); cap.position.set(cx, 248, cz); grp.add(cap);
      } else if (style === "barcelona_camp_nou") {
        const bowl = new T.Mesh(geos.torus, getMat("#1d4ed8", { rough: 0.45 }));
        bowl.rotation.x = Math.PI * 0.5; bowl.scale.set(210, 175, 110); bowl.position.set(cx, 38, cz); grp.add(bowl);
        addBox(grp, 120, 4, 88, cx, 2, cz, getMat("#16a34a", { rough: 0.9 }));
      } else {
        addBox(grp, bw - 20, 122, bd - 24, cx, 61, cz, getMat("#38bdf8", { rough: 0.35 }));
        const dragon = new T.Mesh(geos.sphere, getMat("#f97316", { emissive: isNight ? "#eab308" : null, ei: 0.7 }));
        dragon.scale.set(bw - 14, 38, bd - 20); dragon.position.set(cx, 128, cz); grp.add(dragon);
      }

    } else if (style === "shanghai_disneyland" || style === "shanghai_legoland" || style === "shanghai_yuyuan" || style === "shanghai_zhujiajiao" || style === "shanghai_jingan" || style === "shanghai_bund" || style === "shanghai_expo") {
      // === SHANGHAI ICONIC LANDMARKS (Disneyland Castle, LEGOLAND, Yu Garden / Zhujiajiao, Jing'an Temple, The Bund, China Art Museum!) ===
      if (style === "shanghai_disneyland") {
        addBox(grp, 152, 88, 118, cx, 44, cz, getMat("#f8e8dc", { rough: 0.5 }));
        for (const [tx, tz, th] of [[-58, 22, 165], [58, 22, 165], [-32, -26, 205], [32, -26, 205], [0, 0, 265]]) {
          addCyl(grp, 16, 18, th, cx + tx, th * 0.5, cz + tz, creamMat, 12);
          const sp = new T.Mesh(geos.cone, getMat("#2563eb", { metal: 0.35 }));
          sp.scale.set(38, 68, 38); sp.position.set(cx + tx, th + 32, cz + tz); grp.add(sp);
        }
      } else if (style === "shanghai_expo") {
        // Inverted Crimson Tiered Pyramid (China Art Museum / Expo Pavilion)
        for (let i = 0; i < 4; i++) addBox(grp, 96 + i * 32, 24, 86 + i * 24, cx, 44 + i * 24, cz, brickRed);
      } else if (style === "shanghai_jingan") {
        addBox(grp, bw - 22, 68, bd - 24, cx, 34, cz, getMat("#92400e", { rough: 0.6 }));
        const gR = new T.Mesh(geos.cone4, goldMat); gR.scale.set(bw - 12, 48, bd - 14); gR.position.set(cx, 92, cz); grp.add(gR);
      } else if (style === "shanghai_yuyuan" || style === "shanghai_zhujiajiao") {
        for (const [px, pz, ph] of [[-54, -10, 62], [54, 10, 74]]) {
          addBox(grp, 86, ph, 72, cx + px, ph * 0.5, cz + pz, whiteMat);
          const rJ = new T.Mesh(geos.cone4, slateMat); rJ.scale.set(106, 28, 90); rJ.position.set(cx + px, ph + 14, cz + pz); grp.add(rJ);
        }
      } else if (style === "shanghai_legoland") {
        const lCols = ["#dc2626", "#facc15", "#2563eb", "#16a34a"];
        for (let i = 0; i < 4; i++) addBox(grp, 56, 86 + (i % 2) * 54, 56, cx - 84 + i * 56, 43 + (i % 2) * 27, cz, getMat(lCols[i], { rough: 0.35 }));
      } else {
        // The Bund Heritage Granite Clock Tower + Art Deco Green Pyramid Roof!
        addBox(grp, bw - 14, 108, bd - 22, cx, 54, cz, granMat);
        addBox(grp, 58, 198, 58, cx, 99, cz + 12, granMat);
        addSBBClock(grp, cx, 168, cz + 42, 16, isNight);
        const bPyr = new T.Mesh(geos.cone4, copperMat); bPyr.scale.set(62, 54, 62); bPyr.position.set(cx, 224, cz + 12); grp.add(bPyr);
      }

    } else if (style === "beijing_birdsnest" || style === "beijing_tiantan" || style === "beijing_great_wall") {
      // === BEIJING BIRD'S NEST / TEMPLE OF HEAVEN / GREAT WALL WATCHTOWER ===
      if (style === "beijing_tiantan") {
        addCyl(grp, 86, 94, 24, cx, 12, cz, whiteMat, 16);
        for (let t = 0; t < 3; t++) {
          const rT = 76 - t * 18;
          addCyl(grp, rT * 0.85, rT * 0.85, 24, cx, 36 + t * 34, cz, brickRed, 16);
          const cb = new T.Mesh(geos.cone, getMat("#1d4ed8", { rough: 0.35 }));
          cb.scale.set(rT * 2.2, 24, rT * 2.2); cb.position.set(cx, 54 + t * 34, cz); grp.add(cb);
        }
      } else if (style === "beijing_great_wall") {
        addBox(grp, bw, 46, 56, cx, 23, cz, granMat);
        addBox(grp, 74, 112, 74, cx, 56, cz, granMat);
        for (let i = -3; i <= 3; i++) addBox(grp, 16, 14, 10, cx + i * 34, 52, cz + 26, sandMat);
      } else {
        const nest = new T.Mesh(geos.torus, getMat("#94a3b8", { metal: 0.78, rough: 0.32 }));
        nest.rotation.x = Math.PI * 0.5; nest.scale.set(220, 170, 125); nest.position.set(cx, 44, cz); grp.add(nest);
        addCyl(grp, 84, 84, 34, cx, 24, cz, brickRed, 16);
      }

    } else if (style === "osaka_dotonbori" || style === "osaka_umeda_sky" || style === "kyoto_fushimi_inari" || style === "busan_haeundae_lct" || style === "hawaii_diamond_head" || style === "frankfurt_ecb" || style === "nb_east_cbd_409") {
      // === GLOBAL ASIAN / PACIFIC / FRANKFURT SIGNATURE LANDMARKS ===
      if (style === "osaka_umeda_sky") {
        addBox(grp, 56, 260, 56, cx - 64, 130, cz, glassMat);
        addBox(grp, 56, 260, 56, cx + 64, 130, cz, glassMat);
        addBox(grp, 196, 24, 86, cx, 256, cz, whiteMat);
      } else if (style === "kyoto_fushimi_inari") {
        for (let ti = -3; ti <= 3; ti++) {
          addCyl(grp, 4.5, 5, 76, cx + ti * 28, 38, cz - 28, orangeRed, 8);
          addCyl(grp, 4.5, 5, 76, cx + ti * 28, 38, cz + 28, orangeRed, 8);
          addBox(grp, 10, 8, 82, cx + ti * 28, 76, cz, orangeRed);
        }
      } else if (style === "hawaii_diamond_head") {
        const cr = new T.Mesh(geos.cone, getMat("#3f6212", { rough: 0.88 }));
        cr.scale.set(260, 165, 200); cr.position.set(cx, 82, cz); grp.add(cr);
      } else {
        // Supertall Glass Landmarks (Busan LCT 411m, Frankfurt ECB, Ningbo 409m, Osaka Dotonbori)
        addBox(grp, 74, 340, 68, cx - 42, 170, cz, glassMat);
        addBox(grp, 64, 285, 62, cx + 48, 142, cz, getMat("#0284c7", { rough: 0.14, metal: 0.78 }));
        addBox(grp, 168, 12, 8, cx, 98, bz + bd - 6, getMat("#f43f5e", { emissive: "#f43f5e", ei: 1.8 }), false, false);
      }

    } else if (style === "kapellbruecke" || style === "chillon" || style === "landesmuseum" || style === "bellinzona" || style === "thun" || style === "munot" || style === "sion" || style === "einsiedeln" || style === "tell_monument" || style === "lugano" || style === "lucerne" || style === "chur_cathedral" || style === "aarau_solothurn" || style === "interlaken_harder" || style === "amsterdam_gables" || style === "copenhagen_nyhavn" || style === "stockholm_cityhall" || style === "dublin_spire" || style === "lisbon_belem") {
      // === HERITAGE EUROPEAN & SWISS CASTLES, CANAL HOUSES & TOWERS ===
      if (style === "amsterdam_gables" || style === "copenhagen_nyhavn") {
        const cols = ["#dc2626", "#eab308", "#0284c7", "#16a34a", "#9333ea"];
        for (let i = 0; i < 5; i++) {
          const hG = 92 + (i % 3) * 22;
          addBox(grp, 42, hG, bd - 24, bx + 28 + i * 44, hG * 0.5, cz, getMat(cols[i], { rough: 0.65 }));
          const gTop = new T.Mesh(geos.cone4, slateMat); gTop.scale.set(42, 26, bd - 24); gTop.position.set(bx + 28 + i * 44, hG + 13, cz); grp.add(gTop);
        }
      } else if (style === "dublin_spire") {
        addCyl(grp, 1.5, 9, 340, cx, 170, cz, getMat("#f8fafc", { metal: 0.95, rough: 0.08, emissive: "#fef08a", ei: isNight ? 1.2 : 0.2 }), 12);
      } else if (style === "kapellbruecke" || style === "lucerne") {
        // Lucerne Iconic Octagonal Wasserturm + Covered Timber Chapel Bridge!
        addCyl(grp, 34, 38, 124, cx, 62, cz, sandMat, 8);
        const wtRoof = new T.Mesh(geos.cone, getMat("#991b1b", { rough: 0.72 }));
        wtRoof.scale.set(84, 62, 84); wtRoof.position.set(cx, 154, cz); grp.add(wtRoof);
        const br = addBox(grp, 220, 18, 22, cx, 18, cz + 42, getMat("#78350f", { rough: 0.75 }));
        br.rotation.y = 0.22;
      } else {
        // Fairytale Swiss Castle / Heritage Abbey / Stockholm City Hall Tower!
        addBox(grp, bw - 26, 86, bd - 24, cx, 43, cz, style === "stockholm_cityhall" ? brickRed : sandMat);
        addBox(grp, 44, 178, 44, cx - 44, 89, cz + 8, style === "stockholm_cityhall" ? brickRed : creamMat);
        const sp = new T.Mesh(geos.cone, style === "stockholm_cityhall" ? goldMat : getMat("#991b1b", { rough: 0.65 }));
        sp.scale.set(48, 74, 48); sp.position.set(cx - 44, 214, cz + 8); grp.add(sp);
        addCyl(grp, 20, 22, 128, cx + 52, 64, cz - 6, sandMat, 12);
        const t2 = new T.Mesh(geos.cone, copperMat); t2.scale.set(46, 52, 46); t2.position.set(cx + 52, 152, cz - 6); grp.add(t2);
      }

    } else {
      matched = false;
    }

    if (!matched) return null;
    parent.add(grp);
    return grp;
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.WebAAALandmarks = {
    buildRealStation3D,
    buildMonumentalLandmark3D
  };
})();
