// Global City Ransom — Real-Time 3D Interactive Walk-In Store Interior Engine
// Renders bespoke 3D boutiques, bakeries, cafés, bistros, travel kiosks, luxury watch salons,
// tech labs, and martial arts dojos directly in WebGL when entering any shop ([E]),
// featuring a live animated 3D Shopkeeper waving & greeting your 3D Hero across a stocked 3D counter!
(function () {
  "use strict";

  const matCache = new Map();
  let geos = null;

  function ensureGeos() {
    const T = window.THREE;
    if (geos || !T) return;
    geos = {
      box: new T.BoxGeometry(1, 1, 1),
      cyl: new T.CylinderGeometry(0.5, 0.5, 1, 12),
      sphere: new T.SphereGeometry(0.5, 12, 10),
      cone: new T.ConeGeometry(0.5, 1, 10),
      torus: new T.TorusGeometry(0.5, 0.18, 8, 16)
    };
  }

  function getMat(color, opts = {}) {
    const T = window.THREE;
    const surf = opts.surface || "";
    const key = `sh_${surf}_${color}_${opts.rough ?? 0.6}_${opts.metal ?? 0.15}_${opts.emissive || ""}_${opts.ei || 0}_${opts.op ?? 1}`;
    if (matCache.has(key)) return matCache.get(key);
    const p = {
      color: new T.Color(color || "#ffffff"),
      roughness: typeof opts.rough === "number" ? opts.rough : 0.6,
      metalness: typeof opts.metal === "number" ? opts.metal : 0.15
    };
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    if (Assets && surf) {
      const diff = Assets.getTexture(surf, "diff", 3, 2);
      const nor = Assets.getTexture(surf, "nor", 3, 2);
      const rgh = Assets.getTexture(surf, "rough", 3, 2);
      if (diff) p.map = diff;
      if (nor) { p.normalMap = nor; p.normalScale = new T.Vector2(0.95, 0.95); }
      if (rgh) p.roughnessMap = rgh;
      p.roughness = 0.88; p.metalness = 0.04;
    }
    if (opts.emissive) {
      p.emissive = new T.Color(opts.emissive);
      p.emissiveIntensity = typeof opts.ei === "number" ? opts.ei : 1.2;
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

  function addCyl(parent, r, h, x, y, z, mat, cast = true) {
    const T = window.THREE;
    const m = new T.Mesh(geos.cyl, mat);
    m.scale.set(r * 2, h, r * 2);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }

  function getParquetFloorMat(theme) {
    const T = window.THREE;
    const key = `shop_fl_${theme}`;
    if (matCache.has(key)) return matCache.get(key);
    const c = document.createElement("canvas");
    c.width = 256; c.height = 256;
    const g = c.getContext("2d");
    const pal =
      theme === "tech" ? ["#1e293b", "#263449", "#0f172a"]
      : theme === "watch" ? ["#3b2c20", "#4d3a2a", "#2b1f16"]
      : theme === "kiosk" ? ["#cbd5e1", "#b8c4d4", "#94a3b8"]
      : theme === "dojo" ? ["#b6985e", "#a88b52", "#7a6337"]
      : ["#8c6239", "#7b532e", "#634020"];
    g.fillStyle = pal[0];
    g.fillRect(0, 0, 256, 256);
    if (theme === "kiosk" || theme === "tech") {
      for (let y = 0; y < 256; y += 64) {
        for (let x = 0; x < 256; x += 64) {
          g.fillStyle = ((x + y) / 64) % 2 === 0 ? pal[0] : pal[1];
          g.fillRect(x, y, 64, 64);
          g.strokeStyle = pal[2];
          g.lineWidth = 2;
          g.strokeRect(x, y, 64, 64);
        }
      }
    } else {
      for (let y = 0; y < 256; y += 32) {
        for (let x = 0; x < 256; x += 64) {
          const ox = (y / 32) % 2 === 0 ? 0 : 32;
          g.fillStyle = ((x + y) / 32) % 2 === 0 ? pal[0] : pal[1];
          g.fillRect((x + ox) % 256, y, 62, 30);
          g.strokeStyle = pal[2];
          g.lineWidth = 1.5;
          g.strokeRect((x + ox) % 256, y, 62, 30);
        }
      }
    }
    const tex = new T.CanvasTexture(c);
    tex.wrapS = T.RepeatWrapping; tex.wrapT = T.RepeatWrapping;
    tex.repeat.set(5, 4);
    tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({ map: tex, roughness: theme === "tech" || theme === "watch" ? 0.32 : 0.58, metalness: 0.08 });
    matCache.set(key, mat);
    return mat;
  }

  function getSignCanvasMat(title, sub, bgCol, fgCol) {
    const T = window.THREE;
    const key = `sh_sgn_${title}_${bgCol}`;
    if (matCache.has(key)) return matCache.get(key);
    const c = document.createElement("canvas");
    c.width = 512; c.height = 128;
    const g = c.getContext("2d");
    g.fillStyle = bgCol || "#1e293b";
    g.fillRect(0, 0, 512, 128);
    g.strokeStyle = "#facc15";
    g.lineWidth = 6;
    g.strokeRect(6, 6, 500, 116);
    g.fillStyle = fgCol || "#fef08a";
    g.font = "800 32px 'Avenir Next', sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    const tStr = String(title || "BOUTIQUE").slice(0, 28);
    g.fillText(tStr, 256, 48);
    g.fillStyle = "#e2e8f0";
    g.font = "600 18px 'Avenir Next', sans-serif";
    g.fillText(String(sub || "WELCOME • FRESH DAILY").slice(0, 38), 256, 92);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    const mat = new T.MeshStandardMaterial({ map: tex, emissive: new T.Color("#ffffff"), emissiveMap: tex, emissiveIntensity: 0.42, roughness: 0.35 });
    matCache.set(key, mat);
    return mat;
  }

  function classifyShopTheme(shop) {
    if (!shop) return "bakery";
    const s = `${shop.id || ""} ${shop.name || ""} ${shop.theme || ""} ${shop.keeperName || ""}`.toLowerCase();
    if (/tech|google|cern|lab|robot|cyber|apple|nvidia|tesla|pharma|clinic|hospital/.test(s)) return "tech";
    if (/watch|rolex|omega|patek|luxury|fashion|boutique|book|orell|miniso|gift/.test(s)) return "watch";
    if (/sbb|kiosk|swisslos|station|airport|ticket|foxtrail|pronto|mart|7-eleven|familymart/.test(s)) return "kiosk";
    if (/dojo|gym|martial|ski|sport|bike|surf|swim/.test(s)) return "dojo";
    if (/noodle|ramen|sushi|bistro|grill|fondue|döner|kebab|restaurant|bar|pub|izakaya|dim sum|xiaolongbao/.test(s)) return "bistro";
    return "bakery";
  }

  function createShopInteriorScene3D() {
    const T = window.THREE;
    ensureGeos();
    const root = new T.Group();
    root.visible = false;

    const roomGrp = new T.Group();
    root.add(roomGrp);

    // Warm cinematic interior key + cool rim fill lights (balanced for ACES HDR — rich warm wood, ZERO washed-out whites!)
    const warmKey = new T.PointLight(0xffd79a, 0.92, 540, 1.5);
    warmKey.position.set(14, 128, 56);
    const fillLight = new T.PointLight(0x93c5fd, 0.34, 440, 1.6);
    fillLight.position.set(-110, 92, 95);
    root.add(warmKey, fillLight);

    // Live Articulated 3D Shopkeeper & 3D Hero!
    let keeperRig = null;
    let heroRig = null;
    if (window.ZCR && window.ZCR.WebAAACharacters && window.ZCR.WebAAACharacters.createRiggedActor3D) {
      keeperRig = window.ZCR.WebAAACharacters.createRiggedActor3D();
      heroRig = window.ZCR.WebAAACharacters.createRiggedActor3D();
      root.add(keeperRig, heroRig);
    }

    root.userData = {
      roomGrp,
      warmKey,
      fillLight,
      keeperRig,
      heroRig,
      builtShopKey: "",
      pendants: []
    };
    return root;
  }

  function buildRoomGeometry(root, shop) {
    const T = window.THREE;
    ensureGeos();
    const u = root.userData;
    const g = u.roomGrp;
    while (g.children.length) g.remove(g.children[0]);
    u.pendants = [];

    const theme = classifyShopTheme(shop);
    const accent = (shop && shop.accentColor) || "#d97706";
    const wallCol =
      theme === "tech" ? "#1e293b"
      : theme === "watch" ? "#292524"
      : theme === "bistro" ? "#3b2820"
      : theme === "kiosk" ? "#cbd5e1"
      : theme === "dojo" ? "#d6c5a3"
      : "#d4c1a3";
    const trimCol =
      theme === "tech" ? "#0ea5e9"
      : theme === "watch" ? "#ca8a04"
      : theme === "bistro" ? "#b91c1c"
      : theme === "kiosk" ? "#dc2626"
      : "#5c3d24";

    const wallSurf = theme === "bistro" ? "brick" : (theme === "tech" || theme === "kiosk") ? "concrete" : "plaster";
    const wallMat = getMat(wallCol, { surface: wallSurf, rough: 0.82 });
    const trimMat = getMat(trimCol, { rough: 0.42, metal: theme === "tech" || theme === "watch" ? 0.55 : 0.15 });
    const woodMat = getMat("#6b4428", { rough: 0.62 });
    const counterBaseMat = getMat(theme === "tech" ? "#0f172a" : theme === "kiosk" ? "#b91c1c" : theme === "watch" ? "#1c1917" : "#5c3a21", { rough: 0.45 });
    const counterTopMat = getMat(theme === "tech" ? "#38bdf8" : "#f1ede4", { rough: 0.25, metal: theme === "tech" ? 0.4 : 0.08 });
    const glassMat = getMat("#bae6fd", { rough: 0.08, metal: 0.45, op: 0.34 });

    // 1. Floor, Back Wall, Side Walls, Wainscoting & Ceiling
    addBox(g, 420, 6, 260, 0, -3, 10, getParquetFloorMat(theme), false, true);
    addBox(g, 420, 175, 10, 0, 87, -96, wallMat, false, true);
    addBox(g, 420, 38, 12, 0, 19, -94, trimMat, false, true);
    addBox(g, 10, 175, 260, -205, 87, 10, wallMat, false, true);
    addBox(g, 10, 175, 260, 205, 87, 10, wallMat, false, true);
    addBox(g, 420, 8, 260, 0, 172, 10, getMat(theme === "tech" ? "#0f172a" : "#3f3832", { rough: 0.85 }), false, false);

    // 2. Back-Wall Glowing Shop Signboard & Menu Board (positioned cleanly below top header bar!)
    const sgnMesh = new T.Mesh(
      new T.PlaneGeometry(168, 30),
      getSignCanvasMat((shop && shop.name) || "LOCAL SHOP", (shop && shop.keeperName) ? `HOSTED BY ${shop.keeperName}` : "WELCOME!", accent, "#fef08a")
    );
    sgnMesh.position.set(-14, 92, -89.8);
    g.add(sgnMesh);
    addBox(g, 176, 36, 3, -14, 92, -91.5, trimMat, false, false);

    // 3. Stocked 3D Backwall Shelving Units (Real 3D Products — ZERO Flat Cards!)
    for (const sx of [-128, -22, 86]) {
      // Back shelf wooden frame
      addBox(g, 82, 74, 4, sx, 48, -89, woodMat, false, true);
      for (const sy of [26, 48, 70]) {
        addBox(g, 80, 3, 16, sx, sy, -82, woodMat, true, true);
        // Stock each shelf with actual 3D bottles, pastries, books, watches, or tech modules!
        for (let pi = -2; pi <= 2; pi++) {
          const px = sx + pi * 14;
          if (theme === "bakery" || theme === "bistro") {
            const pCol = ["#d97706", "#b45309", "#dc2626", "#16a34a", "#f59e0b"][(pi + 2 + Math.abs(sx)) % 5];
            if (sy === 26) {
              // 3D golden pretzels / bread loaves
              const loaf = new T.Mesh(geos.sphere, getMat("#d97706", { rough: 0.65 }));
              loaf.scale.set(10, 6.5, 7); loaf.position.set(px, sy + 4.5, -80); g.add(loaf);
            } else {
              // 3D colorful beverage bottles / jars
              addCyl(g, 3.2, 11, px, sy + 7, -80, getMat(pCol, { rough: 0.25, metal: 0.15 }));
              addCyl(g, 1.5, 3, px, sy + 13.5, -80, getMat("#f8fafc", { rough: 0.3 }));
            }
          } else if (theme === "watch") {
            addBox(g, 9, 4, 9, px, sy + 3.5, -80, getMat("#1e293b", { rough: 0.5 }));
            const dial = new T.Mesh(geos.torus, getMat("#facc15", { metal: 0.85, rough: 0.18, emissive: "#eab308", ei: 0.45 }));
            dial.scale.set(4.5, 4.5, 4.5); dial.position.set(px, sy + 7.5, -80); g.add(dial);
          } else if (theme === "tech") {
            const ledC = pi % 2 === 0 ? "#38bdf8" : "#4ade80";
            addBox(g, 10, 12, 8, px, sy + 7.5, -80, getMat("#0f172a", { metal: 0.6, rough: 0.3 }));
            addBox(g, 7, 2.5, 8.6, px, sy + 10, -80, getMat(ledC, { emissive: ledC, ei: 1.8 }), false, false);
          } else {
            const bCol = ["#dc2626", "#2563eb", "#16a34a", "#eab308", "#9333ea"][(pi + 2 + sy) % 5];
            addBox(g, 9, 13, 8, px, sy + 8, -80, getMat(bCol, { rough: 0.42 }));
          }
        }
      }
    }

    // 4. Sculpted Main 3D Front Counter, Glass Display Showcase, Espresso Machine & POS Terminal!
    addBox(g, 178, 28, 32, -26, 14, -8, counterBaseMat, true, true);
    addBox(g, 184, 3.6, 36, -26, 29.8, -8, counterTopMat, true, true);
    // Decorative wood vertical slats on counter front
    for (let cx = -108; cx <= 56; cx += 14) {
      addBox(g, 3, 24, 2, cx, 14, 9, trimMat, false, false);
    }

    // Glass Pastry / Watch / Goods Showcase perched on left side of counter!
    addBox(g, 58, 20, 26, -78, 41, -7, glassMat, false, false);
    addBox(g, 60, 2, 28, -78, 51.5, -7, getMat("#334155", { metal: 0.7 }), false, false);
    for (let gi = -1; gi <= 1; gi++) {
      const colG = theme === "watch" ? "#facc15" : theme === "tech" ? "#38bdf8" : "#d97706";
      const item = new T.Mesh(theme === "watch" ? geos.torus : geos.sphere, getMat(colG, { rough: 0.35, metal: theme === "watch" ? 0.8 : 0.1 }));
      item.scale.set(theme === "watch" ? 5.5 : 11, 6.5, 9);
      item.position.set(-78 + gi * 16, 35.5, -6);
      g.add(item);
    }

    // Chrome 3D Espresso Machine / POS Cash Register on right end of counter!
    addBox(g, 20, 16, 16, 36, 39.5, -10, getMat("#94a3b8", { metal: 0.82, rough: 0.2 }), true, true);
    addBox(g, 15, 9, 2, 36, 43, -1.5, getMat("#38bdf8", { emissive: "#0ea5e9", ei: 1.2 }), false, false);
    addCyl(g, 2.5, 5, 16, 34, -4, getMat("#f8fafc", { rough: 0.2 }));

    // 5. Warm Glowing Hanging 3D Pendant Chandeliers!
    for (const lx of [-102, -26, 52]) {
      addCyl(g, 0.9, 44, lx, 150, -6, getMat("#1e293b", { metal: 0.7 }), false);
      const shade = new T.Mesh(geos.cone, getMat(theme === "tech" ? "#0284c7" : "#b45309", { metal: 0.55, rough: 0.3 }));
      shade.scale.set(22, 12, 22); shade.position.set(lx, 126, -6); g.add(shade);
      const bulb = new T.Mesh(geos.sphere, getMat("#fef08a", { emissive: "#f59e0b", ei: 2.2 }));
      bulb.scale.set(8, 8, 8); bulb.position.set(lx, 119, -6); g.add(bulb);
      u.pendants.push(bulb);
    }

    // 6. Cozy Café Bistro Table & Potted Plant on Right Side!
    addCyl(g, 18, 3, 134, 24, 18, counterTopMat, true);
    addCyl(g, 2.5, 24, 134, 12, 18, getMat("#334155", { metal: 0.65 }), true);
    // Potted indoor botanical plant in corner
    addCyl(g, 10, 18, -158, 9, -48, getMat("#9a3412", { rough: 0.78 }), true);
    for (let li = 0; li < 4; li++) {
      const leaf = new T.Mesh(geos.sphere, getMat("#15803d", { rough: 0.72 }));
      leaf.scale.set(22, 16, 22);
      leaf.position.set(-158 + Math.cos(li * 1.6) * 8, 28 + li * 6, -48 + Math.sin(li * 1.6) * 8);
      g.add(leaf);
    }

    u.builtShopKey = `${(shop && shop.id) || "s"}_${theme}`;
  }

  function syncShopInterior3D(root, camera, shop, shopState, player, timeMs) {
    if (!root || !shop) return;
    const u = root.userData;
    const theme = classifyShopTheme(shop);
    const key = `${shop.id || "s"}_${theme}`;
    if (u.builtShopKey !== key) buildRoomGeometry(root, shop);

    const t = (timeMs || 0) * 0.001;
    // Cinematic eye-level store camera angled so the entire boutique — glowing back-wall shop sign, stocked shelves,
    // waving 3D Shopkeeper behind the counter, AND your 3D Hero standing right across the counter — sit 100% visible in y = 64..348!
    if (camera) {
      const swayX = Math.sin(t * 0.42) * 6;
      camera.position.set(22 + swayX, 66, 294);
      camera.lookAt(8, 2, -20);
    }

    // Animate 3D Shopkeeper standing behind counter — TURNING & WAVING HELLO to greet your Hero!
    if (u.keeperRig && window.ZCR && window.ZCR.WebAAACharacters) {
      const waving = Boolean((shopState && (shopState.talkTimer > 0 || shopState.eatingAnim > 0)) || (Math.sin(t * 0.9) > 0.10));
      const keeperEnt = {
        id: 9001,
        x: -28, z: -38, y: 0, roadWy: 0,
        facing: 1,
        state: "idle",
        hp: 0,
        shirt: shop.keeperApron || shop.keeperShirt || "#b91c1c",
        pants: "#1e293b",
        skin: "#e8b48a",
        hair: shop.keeperHair || "#291d18",
        accent: shop.accentColor || "#facc15"
      };
      window.ZCR.WebAAACharacters.updateRiggedActor3D(u.keeperRig, keeperEnt, { isNPC: true }, timeMs);
      u.keeperRig.rotation.y = -Math.PI * 0.34;
      const ku = u.keeperRig.userData;
      if (ku && ku.humanGrp) {
        ku.humanGrp.scale.setScalar(1.38);
        if (waving && ku.armR) {
          ku.armR.rotation.z = 2.45 + Math.sin(t * 9.5) * 0.36;
          ku.armL.rotation.z = 0.25;
          if (ku.headGrp) ku.headGrp.rotation.z = Math.sin(t * 4.2) * 0.08;
        }
      }
    }

    // Animate Player's 3D Hero standing UPRIGHT right across the counter in FULL VIEW, facing the Shopkeeper & cheering on purchase!
    if (u.heroRig && player && window.ZCR && window.ZCR.WebAAACharacters) {
      const cheering = Boolean(shopState && shopState.eatingAnim > 0);
      const heroEnt = {
        ...player,
        id: 9002,
        isPlayer: true,
        x: 78, z: -12, y: cheering ? Math.abs(Math.sin(t * 11)) * 10 : 0, roadWy: 0,
        vx: 0, vz: 0, facing: -1,
        inMobilityCar: false, inTank: false, inFighterJet: false, inRobot: false,
        state: cheering ? "special" : "idle",
        hp: 100, maxHp: 100
      };
      window.ZCR.WebAAACharacters.updateRiggedActor3D(u.heroRig, heroEnt, { playerLevel: player.level || 1 }, timeMs);
      u.heroRig.rotation.y = Math.PI * 0.86;
      const hu = u.heroRig.userData;
      if (hu && hu.humanGrp) hu.humanGrp.scale.setScalar(1.44);
      if (hu && hu.badge) hu.badge.visible = false;
    }
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.WebAAAShopInterior = {
    createShopInteriorScene3D,
    syncShopInterior3D,
    classifyShopTheme
  };
})();
