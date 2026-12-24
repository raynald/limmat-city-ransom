// Global City Ransom — GTA-Class Open-World Systems:
// • 360° Arcade Drift Driving Physics (Throttle, Steer, [Space] Handbrake Drift, Suspension Roll/Pitch, Sparks & Tire Smoke!)
// • [G] Car Hijacking / Commandeering of ANY Civilian Vehicle on the Street!
// • Destructible 3D Street Props (Fire Hydrant Water Geysers, Flying Bollards & Café Bistro Tables!)
// • 5-Star GTA Local Police Wanted System (STADTPOLIZEI, NYPD, POLICE NATIONALE, 警視庁, 上海公安, MET POLICE, POLIZEI!)
// • 3★+ 3D Police Pursuit Helicopter with Spinning Rotors & Sweeping Volumetric Searchlight Cone!
(function () {
  "use strict";

  const matCache = new Map();
  let geos = null;

  function ensureGeos() {
    const T = window.THREE;
    if (geos || !T) return;
    geos = {
      box: new T.BoxGeometry(1, 1, 1),
      cyl8: new T.CylinderGeometry(0.5, 0.5, 1, 8),
      cyl12: new T.CylinderGeometry(0.5, 0.5, 1, 12),
      cone: new T.ConeGeometry(0.5, 1, 10),
      sphere: new T.SphereGeometry(0.5, 10, 8)
    };
  }

  function getMat(color, opts = {}) {
    const T = window.THREE;
    const key = `gta_${color}_${opts.rough ?? 0.5}_${opts.metal ?? 0.3}_${opts.emissive || ""}_${opts.ei || 0}_${opts.op ?? 1}_${opts.add ? 1 : 0}`;
    if (matCache.has(key)) return matCache.get(key);
    const p = {
      color: new T.Color(color || "#ffffff"),
      roughness: typeof opts.rough === "number" ? opts.rough : 0.5,
      metalness: typeof opts.metal === "number" ? opts.metal : 0.3
    };
    if (opts.emissive) {
      p.emissive = new T.Color(opts.emissive);
      p.emissiveIntensity = typeof opts.ei === "number" ? opts.ei : 1.5;
    }
    if (typeof opts.op === "number" && opts.op < 1) {
      p.transparent = true;
      p.opacity = opts.op;
    }
    if (opts.add) {
      p.transparent = true;
      p.blending = T.AdditiveBlending;
      p.depthWrite = false;
    }
    const m = new T.MeshStandardMaterial(p);
    matCache.set(key, m);
    return m;
  }

  // City-Authentic Local Police Agency Liveries & Siren Profiles!
  function getLocalPoliceAgency(zone) {
    const ctry = String((zone && zone.country) || "CH").toUpperCase();
    const city = String((zone && (zone.city || zone.name)) || "").toUpperCase();
    if (ctry === "US") return { name: /NEW YORK|MANHATTAN/i.test(city) ? "NYPD" : "SFPD", body: "#0f172a", roof: "#f8fafc", stripe: "#2563eb", siren: "us", plate: /NEW YORK/i.test(city) ? "NY" : "CA" };
    if (ctry === "FR") return { name: "POLICE NATIONALE", body: "#f8fafc", roof: "#f8fafc", stripe: "#1d4ed8", siren: "eu", plate: "FR" };
    if (ctry === "JP") return { name: "警視庁 TOKYO", body: "#0f172a", roof: "#f8fafc", stripe: "#dc2626", siren: "jp", plate: "JP" };
    if (ctry === "CN" || ctry === "HK") return { name: "公安 POLICE", body: "#f8fafc", roof: "#1e3a8a", stripe: "#1d4ed8", siren: "us", plate: "SH" };
    if (ctry === "GB") return { name: "MET POLICE", body: "#f8fafc", roof: "#facc15", stripe: "#0284c7", siren: "eu", plate: "UK" };
    if (ctry === "DE") return { name: "POLIZEI", body: "#cbd5e1", roof: "#1d4ed8", stripe: "#2563eb", siren: "eu", plate: "DE" };
    return { name: "STADTPOLIZEI", body: "#f8fafc", roof: "#f97316", stripe: "#0284c7", siren: "eu", plate: "ZH" };
  }

  function ensureGTAState(game) {
    if (!game) return;
    if (typeof game.wantedStars !== "number") game.wantedStars = 0;
    if (typeof game.wantedHeat !== "number") game.wantedHeat = 0;
    if (typeof game.wantedDecayTimer !== "number") game.wantedDecayTimer = 0;
    if (!Array.isArray(game.policeCars)) game.policeCars = [];
    if (!Array.isArray(game.flyingProps)) game.flyingProps = [];
    if (!Array.isArray(game.waterGeysers)) game.waterGeysers = [];
    if (!Array.isArray(game.driftSparks)) game.driftSparks = [];
    if (!game.policeHeli) game.policeHeli = { active: false, x: 0, y: 245, z: 0, yaw: 0, sweepPhase: 0 };
  }

  function addWantedHeat(game, amount, reason, zone, audio, addFloatText) {
    ensureGTAState(game);
    const prevStars = game.wantedStars || 0;
    game.wantedHeat = Math.min(500, (game.wantedHeat || 0) + amount);
    game.wantedStars = Math.min(5, Math.floor(game.wantedHeat / 85) + (game.wantedHeat >= 25 ? 1 : 0));
    game.wantedDecayTimer = 600; // 10 seconds out of sight before stars start cooling down!
    if (game.wantedStars > prevStars) {
      const ag = getLocalPoliceAgency(zone);
      if (audio && audio.sfxPoliceSiren) audio.sfxPoliceSiren(ag.siren);
      if (addFloatText) {
        const stars = "★".repeat(game.wantedStars);
        addFloatText(`🚨 ${stars} WANTED • ${ag.name} PURSUIT! (${reason})`, 640, 178, "#ef4444");
      }
    }
  }

  // =========================================================================
  // 1. GTA CAR HIJACKING ([G] NEAR ANY CIVILIAN CAR / SUV / VAN!)
  // =========================================================================
  function tryHijackNearbyCar(game, Z, audio, addFloatText) {
    ensureGTAState(game);
    const p = game.player;
    if (!p || !game.openWorldMode || p.inMobilityCar || p.inTank || p.inFighterJet || p.inRobot || p.inWater) return false;
    const civs = game.civVehicles || [];
    let bestIdx = -1, bestDist = 118;
    for (let i = 0; i < civs.length; i++) {
      const v = civs[i];
      if (!v || v.kind === "cyclist") continue;
      const d = Math.hypot(v.x - p.x, v.z - p.z);
      if (d < bestDist) { bestDist = d; bestIdx = i; }
    }
    if (bestIdx < 0) return false;

    const car = civs.splice(bestIdx, 1)[0];
    const ang = typeof car.renderAngle === "number" ? car.renderAngle : (typeof car.angle === "number" ? car.angle : 0);
    p.inMobilityCar = true;
    p.x = car.x;
    p.z = car.z;
    p.gtaCar = {
      kind: car.kind || "sedan",
      bodyCol: car.bodyCol || car.color || "#dc2626",
      plate: car.plate || "ZH",
      rbTurnSeed: car.rbTurnSeed || 42,
      angle: ang,
      speed: 0,
      steer: 0,
      driftSlip: 0,
      drifting: false,
      pitch: 0,
      roll: 0,
      hp: 160,
      maxHp: 160,
      wheelPhase: 0
    };
    const zone = Z.getActiveZone ? Z.getActiveZone() : null;
    if (audio && audio.sfxCarDoor) audio.sfxCarDoor();
    addWantedHeat(game, 55, "VEHICLE HIJACKED", zone, audio, addFloatText);
    if (addFloatText) addFloatText("🚗 HIJACKED! [WASD] DRIVE • [SPACE] DRIFT • [G] EXIT", 640, 154, "#fde047");
    return true;
  }

  // =========================================================================
  // 2. FULL 360° GTA ARCADE DRIFT DRIVING PHYSICS + DESTRUCTIBLE PROPS!
  // =========================================================================
  function updatePlayerDrivePhysics(game, keys, Z, audio, addFloatText) {
    ensureGTAState(game);
    const p = game.player;
    if (!p || !p.inMobilityCar) return false;
    if (!p.gtaCar) {
      const pAng = p.mobilityAxis === "z" ? (p.facing >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5) : (p.facing >= 0 ? 0 : Math.PI);
      p.gtaCar = {
        kind: "sedan", bodyCol: "#dc2626", plate: "ZH", rbTurnSeed: 88,
        angle: pAng, speed: 0, steer: 0, driftSlip: 0, drifting: false,
        pitch: 0, roll: 0, hp: 180, maxHp: 180, wheelPhase: 0
      };
    }
    const c = p.gtaCar;
    const hasK = (k) => (keys && typeof keys.has === "function") ? keys.has(k) : Boolean(keys && keys[k]);
    const throttle = (hasK("KeyW") || hasK("ArrowUp") ? 1 : 0) - (hasK("KeyS") || hasK("ArrowDown") ? 1 : 0);
    const steerIn  = (hasK("KeyD") || hasK("ArrowRight") ? 1 : 0) - (hasK("KeyA") || hasK("ArrowLeft") ? 1 : 0);
    const handbrake = hasK("Space");
    const nitro = hasK("ShiftLeft") || hasK("ShiftRight");
    c.nitro = Boolean(nitro && throttle > 0 && Math.abs(c.speed) > 3.0);

    // Arcade GTA Acceleration, [SHIFT] Nitro Turbo Boost, Reverse & Aerodynamic Drag
    const baseMaxFwd = c.kind && c.kind.startsWith("van") ? 11.8 : 14.8;
    const maxFwd = c.nitro ? baseMaxFwd * 1.32 : baseMaxFwd;
    const maxRev = -5.6;
    if (throttle > 0) c.speed = Math.min(maxFwd, c.speed + (handbrake ? 0.14 : c.nitro ? 0.52 : 0.34));
    else if (throttle < 0) c.speed = Math.max(maxRev, c.speed - 0.42);
    else c.speed *= handbrake ? 0.92 : 0.962;
    if (Math.abs(c.speed) < 0.06 && throttle === 0) c.speed = 0;

    // Speed-Responsive Steering + Handbrake Drift Slip!
    const dirSign = c.speed >= -0.1 ? 1 : -1;
    const spdFactor = Math.min(1, Math.abs(c.speed) / 3.8);
    const turnRate = (handbrake ? 0.068 : 0.044) * spdFactor;
    c.angle += steerIn * turnRate * dirSign;

    // Drift Lateral Slip Angle & Suspension Pitch/Roll
    const targetDrift = (handbrake && Math.abs(c.speed) > 4.5 && steerIn !== 0) ? steerIn * 0.36 : 0;
    c.driftSlip += (targetDrift - c.driftSlip) * 0.16;
    c.drifting = Math.abs(c.driftSlip) > 0.12 && Math.abs(c.speed) > 4.2;

    const targetPitch = throttle > 0 ? 0.055 : throttle < 0 ? -0.065 : 0;
    const targetRoll = -steerIn * Math.min(1, Math.abs(c.speed) / 8) * (c.drifting ? 0.14 : 0.08);
    c.pitch += (targetPitch - c.pitch) * 0.16;
    c.roll += (targetRoll - c.roll) * 0.16;
    c.wheelPhase = (c.wheelPhase || 0) + c.speed * 0.12;

    const moveAng = c.angle - c.driftSlip;
    const nextX = p.x + Math.cos(moveAng) * c.speed;
    const nextZ = p.z + Math.sin(moveAng) * c.speed;

    // Building Collision & Elastic Bumper Bounce + Sparks!
    let finalX = nextX, finalZ = nextZ;
    if (Z.resolveOpenWorldBuildingCollision && Z.ZONES) {
      const res = Z.resolveOpenWorldBuildingCollision(p.x, p.z, nextX, nextZ, Z.ZONES, 28);
      if (Math.hypot(res.x - nextX, res.z - nextZ) > 3 && Math.abs(c.speed) > 3.5) {
        c.hp = Math.max(20, c.hp - Math.round(Math.abs(c.speed) * 1.4));
        c.speed *= -0.35;
        if (audio && audio.sfxHit) audio.sfxHit(true);
        for (let si = 0; si < 6; si++) {
          game.driftSparks.push({
            x: p.x + Math.cos(c.angle) * 32, y: (p.roadWy || 0) + 12, z: p.z + Math.sin(c.angle) * 32,
            vx: (Math.random() - 0.5) * 9, vy: 2 + Math.random() * 5, vz: (Math.random() - 0.5) * 9,
            col: "#fde047", life: 22, isSmoke: false
          });
        }
      }
      finalX = res.x; finalZ = res.z;
    }

    const bounds = Z.getActiveOpenWorldBounds ? Z.getActiveOpenWorldBounds() : { worldW: 24320, worldH: 12480 };
    p.x = Math.max(60, Math.min(bounds.worldW - 60, finalX));
    p.z = Math.max(60, Math.min(bounds.worldH - 60, finalZ));
    p.facing = Math.cos(c.angle) >= 0 ? 1 : -1;
    p.mobilityAxis = Math.abs(Math.cos(c.angle)) >= Math.abs(Math.sin(c.angle)) ? "x" : "z";
    p.roadWy = Z.getOpenWorldRoadElevation ? Z.getOpenWorldRoadElevation(p.x, p.z, p.mobilityAxis) : 0;

    // Continuous Engine RPM & Tire Drift Screech Audio + Tire Smoke / Sparks!
    if (audio && audio.tickEngineAndDrift) {
      audio.tickEngineAndDrift(Math.abs(c.speed) / maxFwd, c.drifting);
    }
    if (c.drifting || c.nitro) {
      const rx = p.x - Math.cos(c.angle) * 32, rz = p.z - Math.sin(c.angle) * 32;
      game.driftSparks.push({
        x: rx + (Math.random() - 0.5) * (c.nitro ? 8 : 14), y: (p.roadWy || 0) + (c.nitro ? 9 : 5), z: rz + (Math.random() - 0.5) * (c.nitro ? 8 : 14),
        vx: -Math.cos(c.angle) * (c.nitro ? 3.5 : 0.5) + (Math.random() - 0.5) * 2.0,
        vy: c.nitro ? 0.6 : (1.0 + Math.random() * 1.4),
        vz: -Math.sin(c.angle) * (c.nitro ? 3.5 : 0.5) + (Math.random() - 0.5) * 2.0,
        col: c.nitro ? "#38bdf8" : (Math.random() < 0.35 ? "#facc15" : "#cbd5e1"),
        life: c.nitro ? 16 : 26,
        isSmoke: !c.nitro
      });
    }
    // Engine Damage Dark Smoke when Vehicle HP < 65!
    if ((c.hp || 160) < 65 && Math.random() < 0.35) {
      const fx = p.x + Math.cos(c.angle) * 26, fz = p.z + Math.sin(c.angle) * 26;
      game.driftSparks.push({ x: fx, y: (p.roadWy || 0) + 18, z: fz, vx: (Math.random() - 0.5), vy: 2.2, vz: (Math.random() - 0.5), col: "#475569", life: 30, isSmoke: true });
    }

    // Solid Car-vs-Civilian-Car Collision Bounce + Sparks + "HIT & RUN" Wanted Heat (NEVER ghost through traffic!)
    if ((c._carHitCd || 0) > 0) c._carHitCd--;
    if (Math.abs(c.speed) > 3.2 && !(c._carHitCd > 0)) {
      const zoneC = Z.getActiveZone ? Z.getActiveZone() : null;
      for (const cv of game.civVehicles || []) {
        if (!cv || cv.kind === "cyclist") continue;
        if (Math.abs((p.roadWy || 0) - (cv.altY || 0)) >= 22) continue;
        const dC = Math.hypot(cv.x - p.x, cv.z - p.z);
        if (dC < 56) {
          const pushAng = Math.atan2(cv.z - p.z, cv.x - p.x);
          cv.x += Math.cos(pushAng) * 18; cv.z += Math.sin(pushAng) * 18;
          c.speed *= 0.45;
          c.hp = Math.max(15, c.hp - 6);
          c._carHitCd = 18;
          if (audio && audio.sfxHit) audio.sfxHit(true);
          for (let si = 0; si < 5; si++) {
            game.driftSparks.push({ x: (p.x + cv.x) * 0.5, y: (p.roadWy || 0) + 14, z: (p.z + cv.z) * 0.5, vx: (Math.random() - 0.5) * 9, vy: 2.5 + Math.random() * 4, vz: (Math.random() - 0.5) * 9, col: "#fde047", life: 20, isSmoke: false });
          }
          addWantedHeat(game, 24, "HIT & RUN", zoneC, audio, addFloatText);
          break;
        }
      }
    }

    // Ramming Enemies at High Speed -> Cinematic Hit + Wanted Stars!
    if (Math.abs(c.speed) > 5.2) {
      const zone = Z.getActiveZone ? Z.getActiveZone() : null;
      for (const e of game.enemies || []) {
        if (!e || e.hp <= 0 || (e._ramCd || 0) > 0) continue;
        if (Math.hypot(e.x - p.x, e.z - p.z) < 48) {
          const dmg = Math.round(24 + Math.abs(c.speed) * 3.8);
          e.hp = Math.max(0, e.hp - dmg);
          e.state = e.hp <= 0 ? "knockdown" : "hurt";
          e.vx = Math.cos(c.angle) * 10; e.vz = Math.sin(c.angle) * 10;
          e._ramCd = 28;
          if (audio && audio.sfxHit) audio.sfxHit(true);
          if (addFloatText) addFloatText(`💥 -${dmg} CAR RAM!`, 640, 260, "#f97316");
          addWantedHeat(game, 35, "STREET RAMMING", zone, audio, addFloatText);
        }
      }
      // Smash Destructible Street Props along North & South Sidewalks (Hydrants -> Water Geyser! Bollards & Café Chairs -> Flying Spin!)
      const TW = Z.OPEN_WORLD_TILE_W || 1280, TH = Z.OPEN_WORLD_TILE_H || 1040;
      const ox = Math.floor(p.x / TW) * TW, oz = Math.floor(p.z / TH) * TH;
      const localX = p.x - ox, localZ = p.z - oz;
      if ((localZ > 258 && localZ < 355) || (localZ > 685 && localZ < 765)) {
        const hitHydrant = Math.abs(localX - 455) < 42 || Math.abs(localX - 880) < 42 || Math.abs(localX - 640) < 38;
        const hitBollard = Math.abs(localX - 479) < 36 || Math.abs(localX - 841) < 36;
        const hitCafe = Math.abs(localX - 185) < 44 || Math.abs(localX - 345) < 44 || Math.abs(localX - 1020) < 44;
        if ((hitHydrant || hitBollard || hitCafe) && !game.flyingProps.some((fp) => Math.hypot(fp.originX - p.x, fp.originZ - p.z) < 60)) {
          const kind = hitHydrant ? "hydrant" : hitCafe ? "umbrella" : "bollard";
          game.flyingProps.push({
            kind, originX: p.x, originZ: p.z,
            x: p.x, y: (p.roadWy || 0) + 12, z: p.z,
            vx: Math.cos(c.angle) * (8 + Math.abs(c.speed) * 0.6),
            vy: 8 + Math.random() * 5,
            vz: Math.sin(c.angle) * (8 + Math.abs(c.speed) * 0.6),
            rx: 0, rz: 0, life: 160
          });
          if (hitHydrant) {
            game.waterGeysers.push({ x: p.x, y: p.roadWy || 0, z: p.z, life: 360 });
            if (audio && audio.sfxWaterSplash) audio.sfxWaterSplash();
          } else if (audio && audio.sfxHit) {
            audio.sfxHit(false);
          }
          addWantedHeat(game, 18, "PROPERTY DESTRUCTION", zone, audio, addFloatText);
        }
      }
    }
    return true;
  }

  // =========================================================================
  // 3. 5-STAR LOCAL POLICE PURSUIT AI, PURSUIT HELICOPTER & PHYSICS PROPS TICK
  // =========================================================================
  function tickGTASystems(game, Z, audio, timeMs) {
    ensureGTAState(game);
    const p = game.player;
    if (!p || !game.openWorldMode || (Z.isSpecialArenaActive && Z.isSpecialArenaActive())) {
      game.policeCars.length = 0;
      game.policeHeli.active = false;
      return;
    }

    // Decay ram cooldowns
    for (const e of game.enemies || []) if (e && e._ramCd > 0) e._ramCd--;

    // Tick Flying Destructible Props (3D parabolic trajectory + pavement bounce!)
    for (let i = game.flyingProps.length - 1; i >= 0; i--) {
      const fp = game.flyingProps[i];
      fp.x += fp.vx; fp.z += fp.vz; fp.y += fp.vy;
      fp.vy -= 0.45;
      if (fp.y < 4) { fp.y = 4; fp.vy *= -0.42; fp.vx *= 0.78; fp.vz *= 0.78; }
      fp.rx += 0.24; fp.rz += 0.19;
      fp.life--;
      if (fp.life <= 0) game.flyingProps.splice(i, 1);
    }

    // Tick Hydrant Water Geysers & Drift Sparks/Smoke
    for (let i = game.waterGeysers.length - 1; i >= 0; i--) {
      game.waterGeysers[i].life--;
      if (game.waterGeysers[i].life <= 0) game.waterGeysers.splice(i, 1);
    }
    for (let i = game.driftSparks.length - 1; i >= 0; i--) {
      const sp = game.driftSparks[i];
      sp.x += sp.vx; sp.y += sp.vy; sp.z += sp.vz;
      if (!sp.isSmoke) sp.vy -= 0.26;
      sp.life--;
      if (sp.life <= 0) game.driftSparks.splice(i, 1);
    }

    // Tick Wanted Star Decay & Police Escalation!
    const stars = game.wantedStars || 0;
    if (stars > 0) {
      if (game.wantedDecayTimer > 0) game.wantedDecayTimer--;
      else {
        game.wantedHeat = Math.max(0, game.wantedHeat - 1.2);
        game.wantedStars = game.wantedHeat < 20 ? 0 : Math.min(5, Math.floor(game.wantedHeat / 85) + 1);
      }
    }

    const zone = Z.getActiveZone ? Z.getActiveZone() : null;
    const agency = getLocalPoliceAgency(zone);
    const desiredCruisers = stars > 0 ? Math.min(4, stars) : 0;

    // Spawn Local Police Cruisers around the perimeter when Wanted!
    while (game.policeCars.length < desiredCruisers) {
      const ang = (game.policeCars.length * 1.57) + ((timeMs || 0) * 0.001);
      const dist = 420 + game.policeCars.length * 115;
      game.policeCars.push({
        id: `pol_${Math.random().toString(36).slice(2, 7)}`,
        x: p.x + Math.cos(ang) * dist,
        z: p.z + Math.sin(ang) * dist,
        angle: ang + Math.PI,
        speed: 8.5,
        agency,
        wheelPhase: 0
      });
    }
    if (game.policeCars.length > desiredCruisers) game.policeCars.length = desiredCruisers;

    // Smart Corner-Rounding Police Cruiser Pursuit AI + Live PIT/Ram Impact + Siren Pulses!
    for (let i = 0; i < game.policeCars.length; i++) {
      const pc = game.policeCars[i];
      if ((pc.ramCd || 0) > 0) pc.ramCd--;
      const dx = p.x - pc.x, dz = p.z - pc.z;
      const d = Math.hypot(dx, dz) || 1;
      let desiredAng = Math.atan2(dz, dx);
      if ((pc.avoidTimer || 0) > 0) {
        pc.avoidTimer--;
        desiredAng += (pc.avoidDir || 1) * 1.18;
      }
      let da = desiredAng - pc.angle;
      while (da > Math.PI) da -= Math.PI * 2;
      while (da < -Math.PI) da += Math.PI * 2;
      pc.angle += Math.max(-0.095, Math.min(0.095, da));
      const targetSpd = d > 95 ? (9.2 + stars * 1.15) : (p.inMobilityCar ? 6.5 : 2.2);
      pc.speed += (targetSpd - pc.speed) * 0.10;
      const prevPx = pc.x, prevPz = pc.z;
      const nx = pc.x + Math.cos(pc.angle) * pc.speed;
      const nz = pc.z + Math.sin(pc.angle) * pc.speed;
      if (Z.resolveOpenWorldBuildingCollision && Z.ZONES) {
        const res = Z.resolveOpenWorldBuildingCollision(pc.x, pc.z, nx, nz, Z.ZONES, 28);
        pc.x = res.x; pc.z = res.z;
        // If a city block or rail fence blocked our step, smoothly steer around the corner!
        if (Math.hypot(pc.x - prevPx, pc.z - prevPz) < pc.speed * 0.42 && (pc.avoidTimer || 0) <= 0) {
          pc.avoidTimer = 28;
          pc.avoidDir = ((i % 2 === 0) ? 1 : -1) * (Math.random() < 0.25 ? -1 : 1);
        }
      } else {
        pc.x = nx; pc.z = nz;
      }
      // Police Cruiser PIT / Ram Impact against Player Car!
      if (d < 56 && pc.speed > 4.5 && !(pc.ramCd > 0) && p.inMobilityCar && p.gtaCar) {
        pc.ramCd = 42;
        p.gtaCar.hp = Math.max(15, (p.gtaCar.hp || 160) - 10);
        p.gtaCar.driftSlip += (i % 2 === 0 ? 0.22 : -0.22);
        pc.speed *= 0.35;
        if (audio && audio.sfxHit) audio.sfxHit(true);
        for (let si = 0; si < 6; si++) {
          game.driftSparks.push({ x: (p.x + pc.x) * 0.5, y: (pc.altY || 0) + 16, z: (p.z + pc.z) * 0.5, vx: (Math.random() - 0.5) * 10, vy: 2.5 + Math.random() * 4, vz: (Math.random() - 0.5) * 10, col: "#fde047", life: 22, isSmoke: false });
        }
      }
      pc.wheelPhase += pc.speed * 0.12;
      pc.altY = Z.getOpenWorldRoadElevation ? Z.getOpenWorldRoadElevation(pc.x, pc.z, null) : 0;
      if (d < 480) game.wantedDecayTimer = Math.max(game.wantedDecayTimer, 240);
      if (d < 1650 && i === 0 && audio && audio.tickPoliceSiren) audio.tickPoliceSiren(agency.siren, d);
    }

    // 3★+ Police Pursuit Helicopter with Volumetric Searchlight (Low Tactical Hover Visible in Frame!)
    const heli = game.policeHeli;
    heli.active = stars >= 3;
    if (heli.active) {
      if (!heli.x && !heli.z) { heli.x = p.x - 220; heli.z = p.z - 160; }
      const orbitX = p.x + Math.cos((timeMs || 0) * 0.00095) * 135;
      const orbitZ = p.z + Math.sin((timeMs || 0) * 0.00095) * 135;
      heli.x += (orbitX - heli.x) * 0.048;
      heli.z += (orbitZ - heli.z) * 0.048;
      heli.y = 114 + Math.sin((timeMs || 0) * 0.0025) * 8;
      heli.yaw = Math.atan2(p.z - heli.z, p.x - heli.x);
      heli.sweepPhase = (timeMs || 0) * 0.003;
    }
  }

  // =========================================================================
  // 4. 3D POLICE CRUISER (FLASHING HDR LIGHTBAR), PURSUIT HELICOPTER & GEYSERS!
  // =========================================================================
  function createPoliceCruiserMesh3D() {
    const T = window.THREE;
    ensureGeos();
    const g = (window.ZCR && window.ZCR.WebAAAModels && window.ZCR.WebAAAModels.createSculptedCarMesh3D)
      ? window.ZCR.WebAAAModels.createSculptedCarMesh3D()
      : new T.Group();
    // Flush Roof Police Siren Lightbar + Bold Hood/Side Police Livery Stripe (Alternating Blazing HDR Red & Blue Bloom!)
    const hoodStripe = new T.Mesh(geos.box, getMat("#1d4ed8", { rough: 0.25, metal: 0.35 }));
    hoodStripe.scale.set(22, 1.2, 23); hoodStripe.position.set(27, 25.8, 0);
    const barBase = new T.Mesh(geos.box, getMat("#0f172a", { metal: 0.75 }));
    barBase.scale.set(9.5, 3.2, 20.5); barBase.position.set(-4, 40.4, 0);
    const ledRed = new T.Mesh(geos.box, getMat("#ff2020", { emissive: "#ff1e1e", ei: 4.5 }));
    ledRed.scale.set(8.5, 4.4, 9.2); ledRed.position.set(-4, 42.0, -5.2);
    const ledBlue = new T.Mesh(geos.box, getMat("#2563eb", { emissive: "#38bdf8", ei: 4.5 }));
    ledBlue.scale.set(8.5, 4.4, 9.2); ledBlue.position.set(-4, 42.0, 5.2);
    // Volumetric Flashing Halo Spheres around Lightbar!
    const haloR = new T.Mesh(geos.sphere, getMat("#ef4444", { emissive: "#ef4444", ei: 2.8, op: 0.32, add: true }));
    haloR.scale.set(36, 26, 36); haloR.position.set(-4, 43, -7);
    const haloB = new T.Mesh(geos.sphere, getMat("#3b82f6", { emissive: "#38bdf8", ei: 2.8, op: 0.32, add: true }));
    haloB.scale.set(36, 26, 36); haloB.position.set(-4, 43, 7);
    g.add(hoodStripe, barBase, ledRed, ledBlue, haloR, haloB);
    g.userData.policeLights = { ledRed, ledBlue, haloR, haloB };
    return g;
  }

  function updatePoliceCruiserMesh3D(g, pc, Z, timeMs, helpers) {
    if (window.ZCR && window.ZCR.WebAAAModels && window.ZCR.WebAAAModels.updateSculptedCarMesh3D) {
      window.ZCR.WebAAAModels.updateSculptedCarMesh3D(g, {
        x: pc.x, z: pc.z, altY: pc.altY || 0, angle: pc.angle, renderAngle: pc.angle,
        kind: "sedan", bodyCol: (pc.agency && pc.agency.body) || "#0f172a",
        plate: (pc.agency && pc.agency.plate) || "ZH", rbTurnSeed: 911, wheelPhase: pc.wheelPhase, braking: false
      }, Z, helpers);
    }
    const pl = g.userData.policeLights;
    if (pl) {
      const flash = Math.floor((timeMs || 0) / 140) % 2 === 0;
      pl.ledRed.visible = flash;
      pl.haloR.visible = flash;
      pl.ledBlue.visible = !flash;
      pl.haloB.visible = !flash;
    }
  }

  function createPoliceHeliMesh3D() {
    const T = window.THREE;
    ensureGeos();
    const g = new T.Group();
    const dark = getMat("#0f172a", { rough: 0.3, metal: 0.65 });
    const white = getMat("#f8fafc", { rough: 0.3, metal: 0.4 });
    const glass = getMat("#38bdf8", { rough: 0.08, metal: 0.85, op: 0.72 });
    // Sculpted Police Helicopter Fuselage, Bubble Nose, Tail Boom & Landing Skids!
    const body = new T.Mesh(geos.sphere, dark); body.scale.set(56, 24, 24); g.add(body);
    const stripe = new T.Mesh(geos.box, white); stripe.scale.set(36, 5, 25); stripe.position.set(2, -1, 0); g.add(stripe);
    const nose = new T.Mesh(geos.sphere, glass); nose.scale.set(24, 18, 21); nose.position.set(18, 2, 0); g.add(nose);
    const boom = new T.Mesh(geos.cyl8, dark); boom.rotation.z = Math.PI * 0.5; boom.scale.set(6, 54, 6); boom.position.set(-46, 3, 0); g.add(boom);
    const fin = new T.Mesh(geos.box, getMat("#1d4ed8", { rough: 0.35 })); fin.scale.set(12, 18, 2.5); fin.position.set(-72, 10, 0); g.add(fin);
    for (const s of [-10, 10]) {
      const skid = new T.Mesh(geos.cyl8, getMat("#94a3b8", { metal: 0.8 })); skid.rotation.z = Math.PI * 0.5; skid.scale.set(2, 42, 2); skid.position.set(2, -14, s); g.add(skid);
    }
    // Spinning Main Rotor & Tail Rotor!
    const mainRotor = new T.Group(); mainRotor.position.set(0, 16, 0);
    const b1 = new T.Mesh(geos.box, getMat("#1e293b", { metal: 0.7 })); b1.scale.set(116, 1.4, 4.5);
    const b2 = new T.Mesh(geos.box, getMat("#1e293b", { metal: 0.7 })); b2.scale.set(4.5, 1.4, 116);
    mainRotor.add(b1, b2);
    const tailRotor = new T.Mesh(geos.box, getMat("#e2e8f0")); tailRotor.scale.set(2.2, 22, 2.5); tailRotor.position.set(-72, 11, 3.5);
    // Volumetric Sweeping Searchlight Beam Cone (casts a bright beam down onto the player from low hover!)
    const beam = new T.Mesh(geos.cone, getMat("#fef9c3", { emissive: "#fde68a", ei: 1.6, op: 0.16, add: true }));
    beam.scale.set(96, 145, 96);
    beam.position.set(24, -72, 0);
    beam.rotation.z = 0.26;
    const strobe = new T.Mesh(geos.sphere, getMat("#ef4444", { emissive: "#ef4444", ei: 3.6 }));
    strobe.scale.set(7.5, 7.5, 7.5); strobe.position.set(-72, 20, 0);
    const bellyBlue = new T.Mesh(geos.sphere, getMat("#38bdf8", { emissive: "#38bdf8", ei: 3.2 }));
    bellyBlue.scale.set(6.5, 6.5, 6.5); bellyBlue.position.set(14, -12, 0);
    g.add(mainRotor, tailRotor, beam, strobe, bellyBlue);
    g.userData = { mainRotor, tailRotor, beam, strobe };
    g.visible = false;
    return g;
  }

  function createWaterGeyserMesh3D() {
    const T = window.THREE;
    ensureGeos();
    const g = new T.Group();
    const jet = new T.Mesh(geos.cyl12, getMat("#bae6fd", { emissive: "#38bdf8", ei: 0.9, op: 0.72 }));
    jet.scale.set(9, 78, 9); jet.position.set(0, 39, 0);
    const spray = new T.Mesh(geos.sphere, getMat("#e0f2fe", { emissive: "#7dd3fc", ei: 1.1, op: 0.65 }));
    spray.scale.set(28, 18, 28); spray.position.set(0, 76, 0);
    g.add(jet, spray);
    g.userData = { jet, spray };
    g.visible = false;
    return g;
  }

  window.ZCR = window.ZCR || {};
  window.ZCR.WebAAAGTA = {
    getLocalPoliceAgency,
    ensureGTAState,
    addWantedHeat,
    tryHijackNearbyCar,
    updatePlayerDrivePhysics,
    tickGTASystems,
    createPoliceCruiserMesh3D,
    updatePoliceCruiserMesh3D,
    createPoliceHeliMesh3D,
    createWaterGeyserMesh3D
  };
})();
