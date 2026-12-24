// Global City Ransom — True Articulated 3D Hierarchical Rigged Characters, Mounts, Mechs, Tanks & Jets!
// Replaces flat 2D sprite cutouts in 3D mode with real 360°-viewable articulated 3D skeletal rigs
// preserving all 26 Canton Hero palettes/weapons/crests, 17+ enemy archetypes, beasts, mounts & vehicles!
(function () {
  "use strict";

  const matCache = new Map();
  let geos = null;
  let badgeCanvas = null;
  let fabricEpoch = 0;
  let assetsHooked = false;

  function ensureAssetsHook() {
    if (assetsHooked) return;
    const Assets = window.ZCR && window.ZCR.WebAAAAssets;
    if (!Assets) return;
    assetsHooked = true;
    Assets.onTexturesReady(() => {
      matCache.clear();
      fabricEpoch++;
    });
  }

  function ensureGeos() {
    const T = window.THREE;
    ensureAssetsHook();
    if (geos || !T) return;
    geos = {
      box: new T.BoxGeometry(1, 1, 1),
      sphere: new T.SphereGeometry(0.5, 16, 12),
      cyl8: T.CapsuleGeometry ? new T.CapsuleGeometry(0.46, 0.55, 6, 12) : new T.CylinderGeometry(0.5, 0.5, 1, 12),
      cyl12: new T.CylinderGeometry(0.5, 0.5, 1, 14),
      torsoCap: T.CapsuleGeometry ? new T.CapsuleGeometry(0.46, 0.42, 6, 14) : new T.BoxGeometry(1, 1, 1),
      cone: new T.ConeGeometry(0.5, 1, 12),
      plane: new T.PlaneGeometry(1, 1),
      wheel: new T.CylinderGeometry(0.5, 0.5, 1, 16)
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
      // Realistic matte human skin (eliminates plastic Playmobil specular highlight!)
      p.roughness = 0.84;
      p.metalness = 0.0;
      p.envMapIntensity = 0.36;
    } else if (Assets && (fab === "cotton" || fab === "denim" || fab === "leather")) {
      const nor = Assets.getTexture(fab, "nor", 2, 2);
      const rgh = Assets.getTexture(fab, "rough", 2, 2);
      if (nor) {
        p.normalMap = nor;
        p.normalScale = new T.Vector2(fab === "denim" ? 1.1 : 0.9, fab === "denim" ? 1.1 : 0.9);
      }
      if (rgh) p.roughnessMap = rgh;
      p.roughness = fab === "leather" ? 0.72 : 0.95;
      p.metalness = fab === "leather" ? 0.05 : 0.0;
      p.envMapIntensity = fab === "leather" ? 0.65 : 0.35;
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
      // Crisp Golden Scene Leader / Boss Crown
      g.fillStyle = "#facc15";
      g.strokeStyle = "#78350f";
      g.lineWidth = 2.5;
      g.beginPath();
      g.moveTo(58, 22); g.lineTo(62, 6); g.lineTo(72, 15); g.lineTo(80, 4);
      g.lineTo(88, 15); g.lineTo(98, 6); g.lineTo(102, 22); g.closePath();
      g.fill(); g.stroke();
    }
    // Level Tag
    const lvCol = lv > playerLevel + 1 ? "#f87171" : lv === playerLevel ? "#fde047" : "#4ade80";
    g.font = "900 16px system-ui, sans-serif";
    g.textAlign = "center";
    g.lineWidth = 4;
    g.strokeStyle = "#090d16";
    const lvTxt = ent.isBoss ? `★ BOSS Lv.${lv}` : isLead ? `👑 Lv.${lv}` : `Lv.${lv}`;
    g.strokeText(lvTxt, 80, isLead ? 36 : 24);
    g.fillStyle = lvCol;
    g.fillText(lvTxt, 80, isLead ? 36 : 24);
    // Crisp HP Bar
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
  // 1. TRUE HIERARCHICAL ARTICULATED 3D HUMAN + MOUNT + MECH + TANK + JET RIG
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
    shadow.scale.set(28, 1, 20);
    root.add(shadow);

    // --- A. HUMAN SKELETAL HIERARCHY (Faces local +X!) ---
    const humanGrp = new T.Group();
    const pelvis = new T.Group();
    pelvis.position.set(0, 17, 0);
    humanGrp.add(pelvis);

    const torsoGrp = new T.Group();
    pelvis.add(torsoGrp);

    const skinM = getMat("#f3c7a6", { rough: 0.65 });
    const shirtM = getMat("#1d4ed8", { rough: 0.55 });
    const pantsM = getMat("#1e293b", { rough: 0.72 });
    const accentM = getMat("#facc15", { rough: 0.35, metal: 0.35 });
    const hairM = getMat("#1e293b", { rough: 0.78 });
    const bootM = getMat("#111827", { rough: 0.62 });
    const eyeM = getMat("#090d16", { rough: 0.2 });

    // Sculpted Smooth Anatomical Athletic Upper Torso + Jacket Collar + Waist Belt + Shoulder Pads + Flowing Hero Cape!
    const chest = mkMesh(geos.torsoCap, shirtM, 8.2, 13.0, 11.8, 0, 6.6, 0, true);
    const belt = mkMesh(geos.cyl12, accentM, 8.3, 2.2, 11.4, 0, 1.2, 0);
    const crest = mkMesh(geos.box, accentM, 1.4, 5.2, 5.2, 3.9, 7.6, 0, false);
    const shL = mkMesh(geos.sphere, accentM, 4.6, 4.2, 4.6, 0, 11.6, -6.6);
    const shR = mkMesh(geos.sphere, accentM, 4.6, 4.2, 4.6, 0, 11.6, 6.6);
    const cape = mkMesh(geos.box, accentM, 1.4, 15.5, 10.6, -4.4, 3.2, 0);
    cape.rotation.z = -0.18;
    cape.visible = false;
    torsoGrp.add(chest, belt, crest, shL, shR, cape);

    // Sculpted 3D Head + Eyes + Hair + Optional Headband / Crown / Helmet!
    const headGrp = new T.Group();
    headGrp.position.set(0, 13.8, 0);
    const head = mkMesh(geos.sphere, skinM, 8.2, 8.6, 7.8, 0, 3.8, 0, true);
    const eyeL = mkMesh(geos.box, eyeM, 1.2, 1.5, 1.4, 3.7, 4.2, -1.8, false);
    const eyeR = mkMesh(geos.box, eyeM, 1.2, 1.5, 1.4, 3.7, 4.2, 1.8, false);
    const hairCap = mkMesh(geos.sphere, hairM, 8.8, 5.4, 8.4, -0.5, 6.6, 0);
    const headband = mkMesh(geos.box, getMat("#dc2626", { emissive: "#dc2626", ei: 0.3 }), 8.8, 1.8, 8.4, 0, 6.2, 0, false);
    const bandTail = mkMesh(geos.box, getMat("#dc2626"), 6.5, 1.4, 2.2, -6.2, 5.6, 0, false);
    bandTail.rotation.z = -0.35;
    const crown = mkMesh(geos.cone, getMat("#facc15", { metal: 0.72, rough: 0.22, emissive: "#eab308", ei: 0.65 }), 6.8, 5.2, 6.8, 0, 10.6, 0);
    const helmet = mkMesh(geos.sphere, getMat("#334155", { metal: 0.55, rough: 0.32 }), 9.4, 6.6, 9.0, 0, 6.4, 0);
    const visor = mkMesh(geos.box, getMat("#38bdf8", { emissive: "#38bdf8", ei: 1.5, rough: 0.1 }), 2.2, 2.2, 7.2, 3.8, 4.6, 0, false);
    headband.visible = false; bandTail.visible = false; crown.visible = false; helmet.visible = false; visor.visible = false;
    headGrp.add(head, eyeL, eyeR, hairCap, headband, bandTail, crown, helmet, visor);
    torsoGrp.add(headGrp);

    // Articulated Left & Right Arms (Shoulder Pivots!) + 3D Weapon / Shield / Briefcase!
    const armL = new T.Group();
    armL.position.set(0, 11.4, -7.2);
    const uArmL = mkMesh(geos.cyl8, shirtM, 3.2, 7.2, 3.2, 0, -3.4, 0);
    const fArmL = mkMesh(geos.cyl8, skinM, 2.8, 6.2, 2.8, 0, -8.8, 0);
    const handL = mkMesh(geos.sphere, skinM, 3.2, 3.2, 3.2, 0, -12.2, 0);
    const shieldL = mkMesh(geos.box, accentM, 2.2, 10.5, 8.8, 2.8, -8.5, -1.6);
    shieldL.visible = false;
    armL.add(uArmL, fArmL, handL, shieldL);

    const armR = new T.Group();
    armR.position.set(0, 11.4, 7.2);
    const uArmR = mkMesh(geos.cyl8, shirtM, 3.2, 7.2, 3.2, 0, -3.4, 0);
    const fArmR = mkMesh(geos.cyl8, skinM, 2.8, 6.2, 2.8, 0, -8.8, 0);
    const handR = mkMesh(geos.sphere, skinM, 3.2, 3.2, 3.2, 0, -12.2, 0);
    // 3D Held Weapon (Sword Blade / Arcane Staff + Glowing HDR Orb / Briefcase!)
    const weaponBlade = mkMesh(geos.box, getMat("#e2e8f0", { metal: 0.85, rough: 0.15, emissive: "#38bdf8", ei: 1.4 }), 18, 2.4, 1.2, 9.5, -11.6, 0);
    const staffOrb = mkMesh(geos.sphere, getMat("#fde047", { emissive: "#fde047", ei: 2.2 }), 5.2, 5.2, 5.2, 18.5, -11.6, 0, false);
    const propBag = mkMesh(geos.box, getMat("#78350f", { rough: 0.65 }), 7.0, 5.8, 2.8, 1.2, -14.2, 0);
    weaponBlade.visible = false; staffOrb.visible = false; propBag.visible = false;
    armR.add(uArmR, fArmR, handR, weaponBlade, staffOrb, propBag);
    torsoGrp.add(armL, armR);

    // Articulated Left & Right Legs (Smooth Anatomical Capsules + Sneakers!)
    const legL = new T.Group();
    legL.position.set(0, 0, -3.1);
    const thighL = mkMesh(geos.cyl8, pantsM, 4.5, 8.4, 4.5, 0, -4.4, 0, true);
    const shinL = mkMesh(geos.cyl8, pantsM, 3.7, 7.6, 3.7, 0, -11.6, 0, true);
    const bootL = mkMesh(geos.torsoCap, bootM, 6.8, 3.6, 4.2, 1.2, -15.4, 0, true);
    legL.add(thighL, shinL, bootL);

    const legR = new T.Group();
    legR.position.set(0, 0, 3.1);
    const thighR = mkMesh(geos.cyl8, pantsM, 4.5, 8.4, 4.5, 0, -4.4, 0, true);
    const shinR = mkMesh(geos.cyl8, pantsM, 3.7, 7.6, 3.7, 0, -11.6, 0, true);
    const bootR = mkMesh(geos.torsoCap, bootM, 6.8, 3.6, 4.2, 1.2, -15.4, 0, true);
    legR.add(thighR, shinR, bootR);

    pelvis.add(legL, legR);

    // --- B. OPTIONAL ATTACHMENTS: ALPINE SKIS, PARAGLIDER WING, PUBLIBIKE / HORSE MOUNT ---
    const skisGrp = new T.Group();
    skisGrp.add(
      mkMesh(geos.box, getMat("#dc2626", { rough: 0.25, metal: 0.35 }), 36, 1.2, 2.6, 2, 1.0, -3.4),
      mkMesh(geos.box, getMat("#dc2626", { rough: 0.25, metal: 0.35 }), 36, 1.2, 2.6, 2, 1.0, 3.4)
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

    const bikeGrp = new T.Group();
    const bw1 = mkMesh(geos.wheel, getMat("#111827"), 12, 12, 2.4, 13, 6, 0);
    const bw2 = mkMesh(geos.wheel, getMat("#111827"), 12, 12, 2.4, -13, 6, 0);
    const bFrame = mkMesh(geos.box, getMat("#0284c7", { metal: 0.65, rough: 0.25 }), 26, 3.5, 3.0, 0, 11, 0);
    const bBar = mkMesh(geos.box, getMat("#facc15"), 2.6, 12, 12, 11, 18, 0);
    bikeGrp.add(bw1, bw2, bFrame, bBar);
    bikeGrp.visible = false;
    humanGrp.add(bikeGrp);

    root.add(humanGrp);

    // --- C. 3D ARTICULATED QUADRUPED BEAST / MOUNT RIG (Bear, Wolf, Dog, Horse, Boar, Eagle!) ---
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

    const badge = createOverheadBadge();
    root.add(badge);

    // Optional Real Rigged .GLB Armored Soldier / SWAT Troop Slot (lazily instantiated via SkeletonUtils.clone!)
    const glbSoldierHost = new T.Group();
    glbSoldierHost.visible = false;
    root.add(glbSoldierHost);

    root.userData = {
      shadow, humanGrp, glbSoldierHost, glbSoldierReady: false, glbSoldierMixer: null, glbSoldierActions: null, glbActiveClip: "", lastTimeMs: 0,
      pelvis, torsoGrp, headGrp,
      chest, belt, crest, shL, shR, cape,
      head, hairCap, headband, bandTail, crown, helmet, visor,
      armL, uArmL, fArmL, handL, shieldL,
      armR, uArmR, fArmR, handR, weaponBlade, staffOrb, propBag,
      legL, thighL, shinL, bootL,
      legR, thighR, shinR, bootR,
      skisGrp, wingGrp, bikeGrp, bw1, bw2,
      beastGrp, bBody, bHead, bSnout, bTail, bLegs,
      mechGrp, mTorso, mArmL, mArmR, mLegL, mLegR,
      tankGrp, tHull, tTurret,
      jetGrp, jBurner,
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
    const isJet = Boolean(ent.inFighterJet || ent.isFighterJet || ent.style === "jet");
    const isMech = Boolean(ent.inRobot || ent.style === "robot");
    const isBeast = Boolean(ent.isBeast || opts.isBeast);

    u.humanGrp.visible = !isTank && !isJet && !isMech && !isBeast;
    if (u.glbSoldierHost) u.glbSoldierHost.visible = false;
    u.beastGrp.visible = isBeast;
    u.mechGrp.visible = isMech;
    u.tankGrp.visible = isTank;
    u.jetGrp.visible = isJet;

    const wx = ent.x || 0;
    const wz = ent.z || 0;
    const wy = (ent.roadWy || 0) + Math.max(0, ent.y || 0);
    rig.position.set(wx, wy, wz);

    // Smooth 360° 3D facing direction from velocity or explicit facing!
    const vx = ent.vx || 0, vz = ent.vz || 0;
    const spd = Math.hypot(vx, vz);
    let targetYaw = (ent.facing || 1) >= 0 ? 0 : Math.PI;
    if (spd > 0.35 && !ent.state?.includes("punch") && !ent.state?.includes("kick")) {
      targetYaw = -Math.atan2(vz, vx);
    }
    let dYaw = targetYaw - u.smoothYaw;
    while (dYaw > Math.PI) dYaw -= Math.PI * 2;
    while (dYaw < -Math.PI) dYaw += Math.PI * 2;
    u.smoothYaw += dYaw * 0.25;
    rig.rotation.y = u.smoothYaw;

    // Ground Contact Shadow Scaling
    const shSc = isTank ? 56 : isJet ? 44 : isMech ? 40 : isBeast ? 30 : isCiv ? 22 : (ent.isBoss ? 34 : ent.isSceneLeader ? 30 : 24);
    u.shadow.scale.set(shSc, 1, shSc * 0.72);
    u.shadow.position.y = Math.max(0.85, -wy + 0.85);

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

    // === HUMAN SKELETAL PALETTE & EQUIPMENT SYNC (Zero Per-Frame Material Allocations!) ===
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
    const shirtCol = isZombie ? "#4d5e48" : (ent.shirt || (isPlayer ? "#1d4ed8" : isMatrix ? "#0f172a" : isKarate ? "#f1f5f9" : isNinja ? "#1e1b4b" : "#334155"));
    const pantsCol = ent.pants || (isKarate ? "#f8fafc" : isMatrix ? "#0f172a" : "#1e293b");
    const skinCol  = isZombie ? "#84a973" : (ent.skin || "#f3c7a6");
    const hairCol  = ent.hair || (isNPC ? "#e2e8f0" : "#271b12");
    const accCol   = ent.accent || (isPlayer ? "#facc15" : ent.isSceneLeader ? "#dc2626" : isKarate ? "#111827" : "#64748b");
    const isLead   = Boolean(ent.isSceneLeader || ent.isBoss);
    const isModernHuman = Boolean(isPlayer && !ent.isMedieval);
    const hasHelmet = Boolean(isSoldier || isKnight || isViking);
    const hasWeapon = Boolean((isPlayer && ent.weapon) || isLead || isAxe || isKnight || isSamurai || isViking);
    const hasCape = Boolean((!isModernHuman && isPlayer) || ent.isBoss || isKnight || isViking);

    const stKey = `e${fabricEpoch}_${shirtCol}_${pantsCol}_${skinCol}_${hairCol}_${accCol}_${isPlayer ? 1 : 0}_${isModernHuman ? 1 : 0}_${isLead ? 1 : 0}_${isKarate ? 1 : 0}_${isBoxer ? 1 : 0}_${isMatrix ? 1 : 0}_${hasHelmet ? 1 : 0}_${hasWeapon ? 1 : 0}_${hasCape ? 1 : 0}_${isCiv ? (ent.kind || "c") : ""}`;
    if (u.lastStyleKey !== stKey) {
      const sM = getMat(shirtCol, { fabric: (isMatrix || isSoldier) ? "leather" : "cotton" });
      const pM = getMat(pantsCol, { fabric: isKarate ? "cotton" : "denim" });
      const skM = getMat(skinCol, { fabric: "skin" });
      const hM = getMat(hairCol, { rough: 0.88, metal: 0.0 });
      const aM = getMat(accCol, { rough: 0.42, metal: 0.34 });
      const bootLeather = getMat("#18181b", { fabric: "leather" });
      const gloveM = isBoxer ? getMat("#dc2626", { fabric: "leather" }) : skM;
      u.chest.material = sM; u.uArmL.material = sM; u.uArmR.material = sM;
      u.thighL.material = pM; u.shinL.material = pM; u.thighR.material = pM; u.shinR.material = pM;
      u.bootL.material = bootLeather; u.bootR.material = bootLeather;
      u.head.material = skM; u.fArmL.material = skM; u.fArmR.material = skM;
      u.handL.material = gloveM; u.handR.material = gloveM;
      const hSc = isBoxer ? 5.0 : 3.2;
      u.handL.scale.set(hSc, hSc, hSc); u.handR.scale.set(hSc, hSc, hSc);
      u.hairCap.material = hM;
      u.belt.material = isKarate ? getMat("#111827", { fabric: "cotton" }) : isModernHuman ? getMat("#1e293b", { fabric: "leather" }) : aM;
      u.belt.visible = Boolean(!isCiv);
      u.crest.material = aM;
      u.crest.visible = Boolean((!isModernHuman && isPlayer) || isLead || isKnight);
      u.shL.material = aM; u.shR.material = aM;
      u.cape.material = getMat(isPlayer ? accCol : isKnight ? "#b91c1c" : accCol, { fabric: "cotton" });
      // IMPORTANT: Three.js checks `object.visible === false` — MUST ALWAYS pass strict Boolean!
      u.cape.visible = Boolean(hasCape);
      u.shL.visible = Boolean((!isModernHuman && isPlayer) || isLead || hasHelmet || isSamurai);
      u.shR.visible = Boolean((!isModernHuman && isPlayer) || isLead || hasHelmet || isSamurai);
      u.headband.visible = Boolean(isKarate || isLead || isNinja);
      u.bandTail.visible = Boolean(isKarate || isLead || isNinja);
      u.crown.visible = Boolean(isLead);
      u.helmet.visible = Boolean(hasHelmet);
      u.visor.visible = Boolean(hasHelmet || isMatrix || (isModernHuman && ent.heroId === "sora"));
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

    // Realistic Calibrated City Proportions (Civilian ~36u, Hero ~41u, Regular Foe ~42u, Scene Leader ~49u, Boss ~56u!)
    const baseScale =
      isCiv ? 0.90
      : isNPC ? 0.98
      : isPlayer ? (ent.ultTimer > 0 ? 1.24 : 1.04)
      : ent.isBoss ? 1.38
      : ent.isSceneLeader ? 1.20
      : 1.04;
    u.humanGrp.scale.setScalar(baseScale);

    // Optional Skis / Paraglider / PubliBike attachments
    const onBike = Boolean(ent.microRide === "publibike" || ent.microRide === "escooter");
    u.skisGrp.visible = Boolean(ent.onSkis);
    u.wingGrp.visible = Boolean(ent.isParagliding);
    u.bikeGrp.visible = onBike;
    const rideLift = onBike ? 11 : 0;
    if (onBike && moving) { u.bw1.rotation.z -= 0.28; u.bw2.rotation.z -= 0.28; }

    // === SMOOTH 3D ACTION-MOVIE SKELETAL KINEMATICS ===
    u.pelvis.rotation.set(0, 0, 0);
    u.torsoGrp.rotation.set(0, 0, 0);
    u.headGrp.rotation.set(0, 0, 0);
    u.armL.rotation.set(0, 0, 0);
    u.armR.rotation.set(0, 0, 0);
    u.legL.rotation.set(0, 0, 0);
    u.legR.rotation.set(0, 0, 0);

    if (st === "knockdown" || st === "dead" || (ent.hp !== undefined && ent.hp <= 0 && !isCiv && !isNPC)) {
      // Grounded Knockdown Pose (zero cartoonish spin-flip!)
      u.pelvis.position.set(0, 4.5, 0);
      u.pelvis.rotation.z = Math.PI * 0.48;
      u.armL.rotation.z = 0.4; u.armR.rotation.z = -0.35;
    } else if (st === "punch" || st === "uppercut") {
      // Action-Movie Forward Straight Punch / Weapon Slash (Hip Twist + Forward Lunge!)
      const pPhase = Math.sin(t * 3.8);
      u.pelvis.position.set(2.5, 16.2 + rideLift, 0);
      u.torsoGrp.rotation.y = 0.58;
      u.torsoGrp.rotation.z = -0.18;
      u.armR.rotation.z = 1.48 + pPhase * 0.22;
      u.armL.rotation.z = -0.45;
      u.legL.rotation.z = 0.42; u.legR.rotation.z = -0.38;
    } else if (st === "kick") {
      // High Athletic Martial-Arts Roundhouse Kick!
      u.pelvis.position.set(1.5, 17.5 + rideLift, 0);
      u.torsoGrp.rotation.z = 0.26;
      u.torsoGrp.rotation.y = -0.48;
      u.legR.rotation.z = 1.42;
      u.legL.rotation.z = -0.15;
      u.armL.rotation.z = 0.55; u.armR.rotation.z = -0.65;
    } else if (st === "special" || st === "air_slam") {
      // Dramatic Hero Skill Cast / Spinning Ultimate Flourish!
      u.pelvis.position.set(0, 18.2 + rideLift, 0);
      u.torsoGrp.rotation.y = Math.sin(t * 4.5) * 0.85;
      u.armR.rotation.z = 2.15;
      u.armL.rotation.z = 1.75;
      u.cape.rotation.z = -0.58;
    } else if (st === "hurt") {
      u.pelvis.position.set(-2.5, 16.5 + rideLift, 0);
      u.torsoGrp.rotation.z = 0.34;
      u.armL.rotation.z = 0.4; u.armR.rotation.z = 0.4;
    } else if (moving) {
      // Natural Athletic Running / Walking Stride + Opposite Arm Swing!
      const freq = isCiv ? 1.05 : 1.45;
      const swing = Math.sin(t * freq) * (isCiv ? 0.52 : 0.72);
      const bob = Math.abs(Math.sin(t * freq)) * (isCiv ? 1.4 : 2.2);
      u.pelvis.position.set(0, 17.0 + bob + rideLift, 0);
      u.torsoGrp.rotation.z = isCiv ? -0.06 : -0.14;
      u.torsoGrp.rotation.y = swing * 0.16;
      u.legL.rotation.z = swing;
      u.legR.rotation.z = -swing;
      u.armL.rotation.z = -swing * 0.85;
      u.armR.rotation.z = swing * 0.85;
      if (u.cape.visible) u.cape.rotation.z = -0.25 - Math.abs(swing) * 0.35;
    } else {
      // Breathing Idle / Martial Arts Guard Stance!
      const breath = Math.sin(t * 0.45) * 0.65;
      u.pelvis.position.set(0, 17.0 + breath + rideLift, 0);
      if (!isCiv && !isNPC) {
        u.torsoGrp.rotation.y = 0.24;
        u.armL.rotation.z = 0.68 + breath * 0.06;
        u.armR.rotation.z = 0.82 - breath * 0.06;
        u.legL.rotation.z = 0.16; u.legR.rotation.z = -0.16;
      } else {
        u.armL.rotation.z = 0.06; u.armR.rotation.z = -0.06;
      }
      if (u.cape.visible) u.cape.rotation.z = -0.16 + breath * 0.05;
    }

    if (isZombie && st !== "knockdown" && st !== "dead") {
      // Classic outstretched shambling zombie arms!
      u.armL.rotation.z = 1.35 + Math.sin(t) * 0.12;
      u.armR.rotation.z = 1.30 - Math.sin(t) * 0.12;
      u.torsoGrp.rotation.z = -0.20;
    }

    u.badge.position.set(0, 44 * baseScale + rideLift, 0);
    updateOverheadBadge(u.badge, ent, opts.playerLevel);
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.WebAAACharacters = {
    createRiggedActor3D,
    updateRiggedActor3D
  };
})();
