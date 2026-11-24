// Swiss City Ransom: Global Mission Impossible HD — Main Gameplay, Story Chapters, Elevators, TGV/United Flights & Combat
(function () {
  "use strict";

  const {
    audio,
    FONT_MONO,
    CITY_GROUPS,
    ZONES,
    SHOPS,
    TRANSIT_MODES,
    WEAPON_TYPES,
    HERO_SKILLS,
    ENEMY_TEMPLATES,
    KO_QUOTES,
    WATER_KO_QUOTES,
    SKI_KO_QUOTES,
    PARA_KO_QUOTES,
    TAUNT_QUOTES,
    FOXTRAIL_CLUES,
    getRouteTransportInfo,
    getLineRouteDetails,
    computeSwissFare,
    createStoryState,
    getCurrentMission,
    getZoneStoryNPC,
    drawMissionDossierModal,
    drawRect,
    drawRoundedBox,
    drawCrispText,
    drawSwissFlag,
    drawWeaponSprite,
    drawCoin,
    drawFighter,
    drawZoneWorld,
    drawCaptiveRoli,
    drawShopInterior,
    drawElevatorRideScene,
    drawTransitMenu,
    drawTransitRideScene
  } = window.ZCR;

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const VIEW_W = 1280;
  const VIEW_H = 720;
  const Z_MIN = 492;
  const Z_MAX = 692;

  function syncRetinaResolution() {
    const dpr = Math.min(2.5, window.devicePixelRatio || 1);
    const targetW = Math.round(VIEW_W * dpr);
    const targetH = Math.round(VIEW_H * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  syncRetinaResolution();
  window.addEventListener("resize", syncRetinaResolution);

  // --- INPUT STATE ---
  const keys = {};
  const justPressed = {};
  const lastDirTap = { left: 0, right: 0 };
  let dashIntent = 0;

  window.addEventListener("keydown", (e) => {
    const code = e.code;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "Tab"].includes(code)) {
      e.preventDefault();
    }
    if (!keys[code]) {
      justPressed[code] = true;
      const now = performance.now();
      if (code === "ArrowLeft" || code === "KeyA") {
        if (now - lastDirTap.left < 260) dashIntent = -1;
        lastDirTap.left = now;
      }
      if (code === "ArrowRight" || code === "KeyD") {
        if (now - lastDirTap.right < 260) dashIntent = 1;
        lastDirTap.right = now;
      }
    }
    keys[code] = true;
  });

  window.addEventListener("keyup", (e) => {
    keys[e.code] = false;
    if ((e.code === "ArrowLeft" || e.code === "KeyA") && dashIntent === -1) dashIntent = 0;
    if ((e.code === "ArrowRight" || e.code === "KeyD") && dashIntent === 1) dashIntent = 0;
  });

  // Header Buttons
  const btnMission = document.getElementById("btn-mission");
  const btnTransit = document.getElementById("btn-transit");
  const btnStats = document.getElementById("btn-stats");
  const btnCrt = document.getElementById("btn-crt");
  const btnMute = document.getElementById("btn-mute");
  const screenWrapper = document.getElementById("screen-wrapper");

  btnCrt.addEventListener("click", () => {
    const active = screenWrapper.classList.toggle("crt");
    btnCrt.classList.toggle("active", active);
    btnCrt.textContent = active ? "CRT: ON" : "CRT: OFF";
  });

  btnMute.addEventListener("click", () => {
    const muted = audio.toggleMute();
    btnMute.textContent = muted ? "SOUND: OFF [M]" : "SOUND: ON [M]";
  });

  btnMission.addEventListener("click", () => {
    if (game.mode === "street") {
      game.mode = "dossier";
      btnMission.classList.add("active");
      audio.sfxCursor();
    } else if (game.mode === "dossier") {
      game.mode = "street";
      btnMission.classList.remove("active");
      audio.sfxCursor();
    }
  });

  btnStats.addEventListener("click", () => {
    if (game.mode === "street") {
      game.mode = "stats";
      btnStats.classList.add("active");
      btnTransit.classList.remove("active");
      audio.sfxCursor();
    } else if (game.mode === "stats") {
      game.mode = "street";
      btnStats.classList.remove("active");
      audio.sfxCursor();
    }
  });

  btnTransit.addEventListener("click", () => {
    if (game.mode === "street") openTransitBoard("sbb");
    else if (game.mode === "transit_menu") closeTransitBoard();
  });

  // Mouse Click Support across Screens!
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    const my = ((e.clientY - rect.top) / rect.height) * VIEW_H;

    if (game.mode === "title") {
      startNewGame();
      return;
    }

    if (game.mode === "dossier") {
      game.mode = "street";
      btnMission.classList.remove("active");
      audio.sfxCursor();
      return;
    }

    if (game.mode === "transit_ride") {
      finishTransitRide();
      return;
    }

    if (game.mode === "elevator_ride") {
      finishElevatorRide();
      return;
    }

    if (game.mode === "street") {
      if (my >= 9 && my <= 55) {
        for (let i = 0; i < HERO_SKILLS.length; i++) {
          const sx = 520 + i * 114;
          if (mx >= sx && mx <= sx + 108) {
            castHeroSkill(i);
            return;
          }
        }
      }
    }

    if (game.mode === "transit_menu") {
      const ts = game.transitState;

      // Top bar: Halbtax / GA / EasyRide / Swisslos
      if (my >= 90 && my <= 140) {
        if (mx >= 58 && mx <= 336) return buySwissPassCard("halbtax");
        if (mx >= 348 && mx <= 626) return buySwissPassCard("ga");
        if (mx >= 638 && mx <= 924) return toggleEasyRide();
        if (mx >= 936 && mx <= 1222) return buyTransitSwisslos();
      }

      // Left Sidebar: 8 Region Tabs
      const tabStep = Math.floor(408 / CITY_GROUPS.length);
      const tabH = tabStep - 5;
      for (let cIdx = 0; cIdx < CITY_GROUPS.length; cIdx++) {
        const cy = 152 + cIdx * tabStep;
        if (mx >= 58 && mx <= 306 && my >= cy && my <= cy + tabH) {
          ts.cityTab = cIdx;
          ts.zoneRow = 0;
          ts.message = "";
          syncValidTransitMode();
          audio.sfxCursor();
          return;
        }
      }

      // Right Pane: Destination Rows
      const cityZones = getZonesInSelectedGroup();
      const rowStep = cityZones.length >= 7 ? Math.floor(408 / cityZones.length) : 64;
      const rowH = rowStep - 5;
      for (let rIdx = 0; rIdx < cityZones.length; rIdx++) {
        const ry = 152 + rIdx * rowStep;
        if (mx >= 322 && mx <= 1222 && my >= ry && my <= ry + rowH) {
          const already = ts.zoneRow === rIdx;
          ts.zoneRow = rIdx;
          syncValidTransitMode();
          if (already) confirmTransitSelection();
          else audio.sfxCursor();
          return;
        }
      }

      // Mode Pills
      const targetZ = cityZones[Math.min(ts.zoneRow, cityZones.length - 1)];
      const rInfo = getRouteTransportInfo(game.zoneIndex, targetZ.id);
      if (rInfo.validModes.length > 0 && my >= 574 && my <= 622) {
        const slotW = Math.min(215, Math.floor(868 / rInfo.validModes.length) - 8);
        for (let mIdx = 0; mIdx < rInfo.validModes.length; mIdx++) {
          const bx = 336 + mIdx * (slotW + 10);
          if (mx >= bx && mx <= bx + slotW) {
            ts.selectedMode = rInfo.validModes[mIdx];
            confirmTransitSelection();
            return;
          }
        }
      }

      if (mx >= 1006 && mx <= 1222 && my >= 644 && my <= 682) closeTransitBoard();
      return;
    }

    if (game.mode === "shop") {
      const shop = SHOPS[game.shopState.shopId];
      const count = shop.items.length + 1;
      const rowStep = count >= 6 ? 36 : 42;
      for (let idx = 0; idx < count; idx++) {
        const iy = 448 + idx * rowStep;
        if (mx >= 36 && mx <= 796 && my >= iy - 24 && my <= iy - 24 + (rowStep - 4)) {
          game.shopState.cursor = idx;
          confirmShopSelection();
          return;
        }
      }
    }
  });

  // --- GAME STATE ---
  let uidCounter = 1;

  const game = {
    mode: "title", // title | dossier | street | shop | transit_menu | transit_ride | elevator_ride | stats | victory
    zoneIndex: 0,
    camX: 0,
    bannerTimer: 0,
    fountainCooldown: 0,
    warnCooldown: 0,
    bossDefeated: false,
    story: createStoryState(),
    visitedCities: new Set(),
    caughtAirports: new Set(),
    clearedPrimeFloors: new Set(),
    transitionAlpha: 0,
    tram: { x: -560, dir: 1, speed: 4.8, waitTimer: 80, bellPlayed: false },
    shopState: { shopId: null, cursor: 0, message: "", talkTimer: 0, eatingAnim: 0 },
    transitState: { cityTab: 0, zoneRow: 0, selectedMode: "sbb", message: "" },
    transitRide: { mode: "sbb", targetZoneId: 0, fareToBill: 0, usedEasyRide: false, receiptText: "", timer: 0 },
    elevatorRide: { fromFloor: 1, toFloor: 18, targetZoneId: 19, timer: 0, totalTimer: 120 },
    player: null,
    enemies: [],
    coins: [],
    groundWeapons: [],
    thrownWeapons: [],
    chaosOrbs: [],
    spellBeams: [],
    particles: [],
    bubbles: [],
    floatTexts: []
  };

  function createPlayer() {
    return {
      isPlayer: true,
      name: "KUNIO",
      level: 1,
      xp: 0,
      xpNext: 60,
      completedTrainings: new Set(),
      x: 360,
      z: 550,
      y: 0,
      vx: 0,
      vz: 0,
      vy: 0,
      facing: 1,
      state: "idle",
      stateTimer: 0,
      invulnTimer: 0,
      blinkHide: false,
      weapon: null,
      bag: null,
      hasHalbtax: false,
      hasGA: false,
      easyRide: false,
      swimGear: false,
      skiGear: false,
      paraglideGear: false,
      learnedSwiss: false,
      zrhCourierMet: false,
      inWater: false,
      onSkis: false,
      isParagliding: false,
      _floorEnemiesLeft: 0,
      hp: 86,
      maxHp: 86,
      mp: 65,
      maxMp: 65,
      mpRegenTick: 0,
      skillCds: { mana_burn: 0, evasion: 0, entangle: 0, metamorphosis: 0 },
      evasionBuffTimer: 0,
      demonTimer: 0,
      demonMaxTimer: 900,
      chf: 65,
      shirt: "#dc2626",
      pants: "#1d4ed8",
      skin: "#f4c29f",
      hair: "#291d18",
      stats: { punch: 5, kick: 5, weapon: 6, throw: 5, agility: 7, defense: 5, strength: 5, will: 6 },
      skills: { stoneHands: false, dragonFeet: false, acroCircus: false, grandSlam: false },
      stoneHandsFx: false,
      dragonFeetFx: false,
      acroSpin: false,
      hitTargets: new Set()
    };
  }

  function grantPlayerLevelUp(levelsGained = 1) {
    const p = game.player;
    const prevLv = p.level;
    for (let i = 0; i < levelsGained; i++) {
      p.level++;
      p.maxHp += 12;
      p.hp = p.maxHp;
      p.maxMp += 18;
      p.mp = Math.min(p.maxMp, p.mp + 45);
      p.stats.punch += 1;
      p.stats.kick += 1;
      p.stats.strength += 1;
      p.stats.defense += 1;
      p.xpNext = Math.round(p.xpNext * 1.38);
    }
    audio.sfxLevelUp();
    let unlockMsg = `★ LEVEL UP! LV.${p.level} (+18 MAX MP)! ★`;
    if (prevLv < 6 && p.level >= 6) unlockMsg = `😈 LV.${p.level}! UNLOCKED [4] METAMORPHOSIS 恶魔变身大招!`;
    else if (prevLv < 4 && p.level >= 4) unlockMsg = `🌿 LV.${p.level}! UNLOCKED [3] ENTANGLING ROOTS 缠绕!`;
    else if (prevLv < 2 && p.level >= 2) unlockMsg = `🌀 LV.${p.level}! UNLOCKED [2] EVASION 闪避!`;
    addFloatText(unlockMsg, p.x - game.camX, p.z - p.y - 128, "#fde047");
  }

  function gainCombatXP(amount) {
    const p = game.player;
    p.xp += amount;
    while (p.xp >= p.xpNext) {
      p.xp -= p.xpNext;
      grantPlayerLevelUp(1);
    }
  }

  function advanceStoryChapter(nextChap, rewardChf = 0, rewardLevels = 0) {
    if (game.story.chapter >= nextChap) return;
    game.story.chapter = nextChap;
    if (rewardChf > 0) game.player.chf += rewardChf;
    if (rewardLevels > 0) grantPlayerLevelUp(rewardLevels);
    audio.sfxMissionComplete();
    // Open the next Mission Impossible Dossier Briefing!
    game.mode = "dossier";
    btnMission.classList.add("active");
  }

  function startNewGame() {
    audio.ensureContext();
    game.player = createPlayer();
    game.bossDefeated = false;
    game.story = createStoryState();
    game.visitedCities = new Set(["ZÜRICH"]);
    game.caughtAirports = new Set();
    game.clearedPrimeFloors = new Set();
    // Start right at Zürich HB next to Ambassador Keller!
    loadZone(0, 360);
    game.mode = "dossier"; // Present Chapter 1 Mission Briefing!
    btnMission.classList.add("active");
    audio.sfxMissionComplete();
    audio.playMusic("street");
  }

  function spawnEnemy(templateKey, x, z, inWater = false) {
    const tpl = ENEMY_TEMPLATES[templateKey];
    const isPara = Boolean(tpl.isParagliding);
    const pLv = game.player ? game.player.level : 1;

    // Challenging Enemy Level, Tougher HP/Attack, Enemy MP, and Steeper Level-Scaled XP & Dropped CHF!
    let scaledLv = tpl.level || 1;
    if (tpl.type === "boss") {
      scaledLv = Math.max(tpl.level, pLv + 3);
    } else if (tpl.isAirportCriminal) {
      scaledLv = Math.max(tpl.level, pLv + 2);
    } else if (pLv >= 2) {
      const tierBonus = tpl.level >= 3 ? 1 : 0;
      scaledLv = Math.max(tpl.level, pLv + tierBonus);
    }

    const lvGain = Math.max(0, scaledLv - (tpl.level || 1));
    const scaledHp = Math.round(tpl.hp * (1 + lvGain * 0.62 + Math.pow(lvGain, 1.28) * 0.14));
    const scaledDmg = Math.round(tpl.damage * (1 + lvGain * 0.34));
    const scaledXp = Math.round((tpl.xp || 24) * (1 + (scaledLv - 1) * 0.68 + Math.max(0, scaledLv - 4) * 0.25));
    const moneyMult = 1 + (scaledLv - 1) * 0.9 + Math.max(0, scaledLv - 5) * 0.55;
    const scaledCoins = [
      Math.round(tpl.coins[0] * moneyMult),
      Math.round(tpl.coins[1] * moneyMult)
    ];
    const maxMp = 30 + scaledLv * 14;

    return {
      id: uidCounter++,
      isPlayer: false,
      type: tpl.type,
      name: tpl.name,
      level: scaledLv,
      xp: scaledXp,
      isAirportCriminal: Boolean(tpl.isAirportCriminal),
      x,
      z,
      y: isPara ? 78 + Math.random() * 30 : 0,
      vx: 0,
      vz: 0,
      vy: 0,
      facing: -1,
      state: "idle",
      stateTimer: 0,
      aiCooldown: 24 + Math.floor(Math.random() * 32),
      hp: scaledHp,
      maxHp: scaledHp,
      mp: maxMp,
      maxMp,
      rootTimer: 0,
      rootDotTick: 0,
      speed: tpl.speed,
      damage: scaledDmg,
      coins: scaledCoins,
      shirt: tpl.shirt,
      pants: tpl.pants,
      hair: tpl.hair,
      skin: tpl.skin,
      style: tpl.style,
      scale: tpl.scale || 1,
      onSkis: Boolean(tpl.onSkis),
      isParagliding: isPara,
      inWater: Boolean(inWater || tpl.inWaterOnly),
      weapon: null,
      invulnTimer: 0,
      blinkHide: false
    };
  }

  function loadZone(index, spawnX, speakArrival = false) {
    const prevCity = game.zoneIndex !== undefined && ZONES[game.zoneIndex] ? ZONES[game.zoneIndex].city : null;
    game.zoneIndex = index;
    const zone = ZONES[index];
    const p = game.player;

    game.visitedCities.add(zone.city);
    if (speakArrival || (prevCity && prevCity !== zone.city) || zone.theme === "hallenbad") {
      audio.speakZoneArrival(zone);
    }
    p.x = zone.isParaglideZone ? Math.min(spawnX, 580) : spawnX;
    p.z = zone.hasSwimmableLake ? 545 : 580;
    p.y = 0;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.inWater = false;
    p.isParagliding = false;
    p.onSkis = Boolean(zone.isSkiZone && p.skiGear);
    p.state = "idle";

    game.camX = Math.max(0, Math.min(zone.width - VIEW_W, p.x - VIEW_W / 2));
    game.bannerTimer = 155;
    game.transitionAlpha = 0.75;

    game.enemies = [];
    game.coins = [];
    game.thrownWeapons = [];
    game.chaosOrbs = [];
    game.spellBeams = [];
    game.particles = [];
    game.bubbles = [];
    game.floatTexts = [];

    game.groundWeapons = (zone.initialWeapons || []).map((w) => ({
      id: uidCounter++,
      type: w.type,
      x: w.x,
      z: w.z
    }));

    // Don't re-populate a Prime Tower floor once you already cleared it!
    if (zone.isPrimeTower && game.clearedPrimeFloors.has(index)) {
      p._floorEnemiesLeft = 0;
      audio.playMusic(zone.music);
      return;
    }

    if (zone.isParaglideZone) {
      [1080, 1520, 1980].forEach((px, i) => {
        game.enemies.push(spawnEnemy("paraglider", px, 540 + i * 45, false));
      });
    } else if (zone.isPrimeTower) {
      // Prime Tower Floor-by-Floor Syndicate Squad!
      const floorPositions = [680, 1020, 1340];
      floorPositions.forEach((px, i) => {
        const gType = zone.gangTypes[i % zone.gangTypes.length];
        game.enemies.push(spawnEnemy(gType, px, 540 + (i % 2) * 55, false));
      });
    } else {
      const gangPool = zone.gangTypes;
      const positions = zone.hasBoss ? [820, 1180, 1480] : [720, 1180, 1640];
      positions.forEach((px, i) => {
        if (Math.abs(px - p.x) < 175) return;
        const gType = gangPool[i % gangPool.length];
        const maxLandZ = zone.hasSwimmableLake ? 572 : Z_MAX - 24;
        const pz = Z_MIN + 20 + ((i * 41) % Math.max(30, maxLandZ - Z_MIN - 20));
        game.enemies.push(spawnEnemy(gType, px, pz, false));
      });
    }

    // Spawn Airport Criminals (ZRH/BSL/GVA) OR Asia-Pacific Station Chiefs (Shanghai/Singapore/Tokyo/Sydney)!
    if (zone.airportCode && ["ZRH", "BSL", "GVA"].includes(zone.airportCode) && !game.caughtAirports.has(zone.airportCode)) {
      game.enemies.push(spawnEnemy("fugitive", 1780, 585, false));
    }
    if (zone.apacBossId && !game.story.apacCleared.has(zone.apacBossId)) {
      game.enemies.push(spawnEnemy("fugitive", 1720, 585, false));
    }

    if (zone.hasSwimmableLake && zone.waterEnemyCount) {
      for (let w = 0; w < zone.waterEnemyCount; w++) {
        game.enemies.push(spawnEnemy("diver", 620 + w * 580, 625 + (w % 2) * 35, true));
      }
    }

    if (zone.hasBoss && !game.bossDefeated) {
      game.enemies.push(spawnEnemy("boss", 1720, 590, false));
    }

    p._floorEnemiesLeft = game.enemies.filter((e) => !e.inWater).length;
    audio.playMusic(zone.music);
  }

  // --- HELPERS ---
  function addBubble(text, target, duration = 70, isKO = false) {
    game.bubbles.push({ text, x: target.x, z: target.z - (target.y || 0), timer: duration, isKO });
  }

  function addFloatText(text, x, y, color = "#fde047") {
    game.floatTexts.push({ text, x, y, vy: -1.2, timer: 56, color });
  }

  function addHitSparks(x, y, color = "#fef08a", count = 8) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 2.8 + Math.random() * 4.5;
      game.particles.push({ x, y, vx: Math.cos(angle) * spd, vy: Math.sin(angle) * spd, timer: 15 + Math.floor(Math.random() * 8), color });
    }
  }

  function dropCoins(x, z, minVal, maxVal, inWater = false) {
    let total = minVal + Math.floor(Math.random() * (maxVal - minVal + 1));
    while (total > 0) {
      let val = 1;
      if (total >= 1000) val = 1000;
      else if (total >= 500) val = 500;
      else if (total >= 200) val = 200;
      else if (total >= 100) val = 100;
      else if (total >= 50) val = 50;
      else if (total >= 20) val = 20;
      else if (total >= 10) val = 10;
      else if (total >= 5) val = 5;
      else if (total >= 2) val = 2;
      total -= val;
      game.coins.push({
        id: uidCounter++,
        value: val,
        inWater,
        x: x + (Math.random() * 46 - 23),
        z: Math.max(Z_MIN + 10, Math.min(Z_MAX - 10, z + (Math.random() * 34 - 17))),
        y: 18,
        vy: 6.0 + Math.random() * 3.0,
        vx: (Math.random() - 0.5) * 4.6
      });
    }
  }

  function findNearbyDoor() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];
    if (p.z > 605 || p.y > 12 || p.inWater || p.isParagliding) return null;
    for (const door of zone.doors) {
      if (Math.abs(p.x - door.x) <= 78) return door;
    }
    return null;
  }

  function findNearbyElevator() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];
    if (!zone.elevators || p.z > 615 || p.y > 12) return null;
    for (const elev of zone.elevators) {
      if (Math.abs(p.x - elev.x) <= 88) return elev;
    }
    return null;
  }

  function findNearbyStoryNPC() {
    const p = game.player;
    const npc = getZoneStoryNPC(game.zoneIndex, game.story, game.bossDefeated);
    if (!npc || p.inWater) return null;
    if (Math.abs(p.x - npc.x) <= 88 && Math.abs(p.z - npc.z) <= 75) return npc;
    return null;
  }

  function findNearbyFoxtrailPost() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];
    if (!zone.foxtrailPost || p.z > 615 || p.y > 12) return null;
    if (Math.abs(p.x - zone.foxtrailPost.x) <= 88) return zone.foxtrailPost;
    return null;
  }

  function findNearbyTransitStop() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];
    if (p.z > 608 || p.y > 12 || p.inWater || p.isParagliding) return null;
    for (const stop of zone.transitStops) {
      if (Math.abs(p.x - stop.x) <= 95) return stop;
    }
    return null;
  }

  function findNearbyFountain() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];
    if (p.z > 565 || p.y > 12 || p.inWater || p.isParagliding) return null;
    for (const prop of zone.props) {
      if (prop.type === "fountain" && Math.abs(p.x - prop.x) <= 66) return prop;
    }
    return null;
  }

  function findNearbyGroundWeapon() {
    const p = game.player;
    if (p.weapon || p.y > 12 || p.inWater || p.isParagliding) return null;
    let best = null;
    let bestDist = 66;
    for (const gw of game.groundWeapons) {
      const d = Math.hypot(p.x - gw.x, (p.z - gw.z) * 1.3);
      if (d < bestDist) {
        bestDist = d;
        best = gw;
      }
    }
    return best;
  }

  // --- PRIME TOWER ELEVATOR RIDE ---
  function startElevatorRide(elev) {
    const enemiesLeft = game.enemies.filter((e) => e.state !== "ko").length;
    if (elev.requireClear && enemiesLeft > 0) {
      audio.sfxError();
      addBubble(`DEFEAT ALL ${enemiesLeft} ENEMIES ON THIS FLOOR FIRST!`, game.player, 75);
      return;
    }

    const fromFl = ZONES[game.zoneIndex].towerFloor || 1;
    const toFl = ZONES[elev.targetZoneId].towerFloor || 1;
    audio.sfxElevatorDing();
    audio.playMusic("transit");
    game.mode = "elevator_ride";
    game.elevatorRide = {
      fromFloor: fromFl,
      toFloor: toFl,
      targetZoneId: elev.targetZoneId,
      timer: 105,
      totalTimer: 105
    };
  }

  function finishElevatorRide() {
    const er = game.elevatorRide;
    audio.sfxElevatorDing();
    const spawnX = er.toFloor > er.fromFloor ? 300 : 1480;
    loadZone(er.targetZoneId, spawnX);
    game.mode = "street";
    addBubble(`ARRIVED ON FLOOR ${er.toFloor}!`, game.player, 65);
  }

  function updateElevatorRide() {
    game.elevatorRide.timer--;
    if (
      game.elevatorRide.timer <= 0 ||
      justPressed["Space"] ||
      justPressed["Enter"] ||
      justPressed["KeyJ"] ||
      justPressed["KeyE"]
    ) {
      finishElevatorRide();
    }
  }

  // --- 2-PANE TRANSPORT & INTERNATIONAL FLIGHT APP ---
  function getZonesInSelectedGroup() {
    const group = CITY_GROUPS[game.transitState.cityTab];
    return ZONES.filter(group.filterFn);
  }

  function syncValidTransitMode() {
    const ts = game.transitState;
    const cityZones = getZonesInSelectedGroup();
    const targetZ = cityZones[Math.min(ts.zoneRow, cityZones.length - 1)];
    if (!targetZ) return;
    const rInfo = getRouteTransportInfo(game.zoneIndex, targetZ.id);
    if (rInfo.validModes.length > 0 && !rInfo.validModes.includes(ts.selectedMode)) {
      ts.selectedMode = rInfo.validModes[0];
    }
  }

  function openTransitBoard(defaultMode = "sbb", targetZoneOverride = null) {
    audio.sfxDoor();
    btnTransit.classList.add("active");
    btnStats.classList.remove("active");
    btnMission.classList.remove("active");

    // Smart auto-focus on the current Foxtrail / Mission target!
    let focusZoneId = targetZoneOverride;
    if (focusZoneId === null) {
      const chap = game.story.chapter;
      if (chap === 1) {
        if (game.story.foxStep === 0) focusZoneId = 28; // Stadelhofen
        else if (game.story.foxStep === 1) focusZoneId = 29; // Zoo Zürich
        else focusZoneId = game.zoneIndex === 0 ? 30 : 0; // HB -> Uetliberg!
      } else if (chap === 2) {
        focusZoneId = 4; // ZRH Airport
      } else if (chap === 3) {
        focusZoneId = 18; // Prime Tower Fl.1
      } else if (chap === 4) {
        focusZoneId = 21; // Paris
      } else if (chap === 5) {
        focusZoneId = game.zoneIndex === 22 ? 23 : 22; // SFO -> Silicon Valley
      } else if (chap === 6) {
        focusZoneId = 24; // Shanghai / APAC
      } else {
        focusZoneId = 5; // ETH Polyterrasse
      }
    }

    const targetZ = ZONES[focusZoneId] || ZONES[0];
    const cityTab = Math.max(0, CITY_GROUPS.findIndex((g) => g.filterFn(targetZ)));
    const cityZones = ZONES.filter(CITY_GROUPS[cityTab].filterFn);
    const zoneRow = Math.max(0, cityZones.findIndex((z) => z.id === targetZ.id));

    game.mode = "transit_menu";
    game.transitState = {
      cityTab,
      zoneRow,
      selectedMode: defaultMode,
      message: ""
    };
    syncValidTransitMode();
  }

  function closeTransitBoard() {
    btnTransit.classList.remove("active");
    game.mode = "street";
    audio.sfxCursor();
  }

  function rollSwisslosTicket(ticketType) {
    const r = Math.random();
    if (ticketType === "lotto") {
      // Swiss Lotto 6/42 + Lucky Star (1..6) — Cost CHF 25, Jackpot CHF 3,500!
      const pool = [];
      while (pool.length < 5) {
        const n = 1 + Math.floor(Math.random() * 42);
        if (!pool.includes(n)) pool.push(n);
      }
      pool.sort((a, b) => a - b);
      const star = 1 + Math.floor(Math.random() * 6);
      const balls = [...pool, star];

      if (r < 0.05) {
        return { type: "lotto", prize: 3500, balls, detail: "SWISSLOS MEGA JACKPOT!! ALL NUMBERS + LUCKY STAR!!" };
      }
      if (r < 0.15) {
        return { type: "lotto", prize: 850, balls, detail: "5 NUMBERS MATCHED — HUGE SWISS LOTTO WIN!" };
      }
      if (r < 0.32) {
        return { type: "lotto", prize: 220, balls, detail: "4 NUMBERS + LUCKY STAR — FIRST CLASS WIN!" };
      }
      if (r < 0.58) {
        return { type: "lotto", prize: 60, balls, detail: "3 NUMBERS + LUCKY STAR — NICE PAYOUT!" };
      }
      return { type: "lotto", prize: 0, balls, detail: "Only 1–2 numbers matched. Try Swiss Lotto again!" };
    }

    // Swisslos "Subito!" Scratch Card — Cost CHF 10, Jackpot CHF 600!
    if (r < 0.05) {
      return { type: "subito", prize: 600, symbols: ["🍀 CHF 600", "🍀 CHF 600", "🍀 CHF 600"], detail: "3x EDELWEISS — SUBITO! JACKPOT!!" };
    }
    if (r < 0.15) {
      return { type: "subito", prize: 150, symbols: ["🏔️ ALPS", "🏔️ ALPS", "🏔️ ALPS"], detail: "3x MATTERHORN — WON CHF 150!" };
    }
    if (r < 0.33) {
      return { type: "subito", prize: 50, symbols: ["🧀 GOLD", "🧀 GOLD", "🧀 GOLD"], detail: "3x GRUYÈRE — WON CHF 50!" };
    }
    if (r < 0.64) {
      return { type: "subito", prize: 20, symbols: ["🔔 BELL", "🔔 BELL", "🔔 BELL"], detail: "3x SWISS COWBELL — DOUBLED YOUR MONEY!" };
    }
    const missPool = [
      ["🔔 BELL", "🧀 GOLD", "🍀 CLOVER"],
      ["🏔️ ALPS", "🔔 BELL", "🧀 GOLD"],
      ["🍀 CLOVER", "🏔️ ALPS", "🔔 BELL"]
    ];
    return {
      type: "subito",
      prize: 0,
      symbols: missPool[Math.floor(Math.random() * missPool.length)],
      detail: "No 3-of-a-kind match — scratch another Subito card!"
    };
  }

  function buyTransitSwisslos() {
    const p = game.player;
    const ts = game.transitState;
    if (p.chf < 10) {
      ts.message = "Need CHF 10 for a SWISSLOS Subito! scratch card!";
      return audio.sfxError();
    }
    p.chf -= 10;
    const res = rollSwisslosTicket("subito");
    p.chf += res.prize;
    if (res.prize >= 150) audio.sfxMissionComplete();
    else if (res.prize > 0) audio.sfxBuyEat();
    else audio.sfxCursor();

    ts.message =
      res.prize > 0
        ? `🍀 SWISSLOS SUBITO WIN! [${res.symbols.join(" | ")}] -> +CHF ${res.prize}!!`
        : `🍀 SWISSLOS SUBITO: [${res.symbols.join(" | ")}] — No win (Press [L] to scratch again!)`;
  }

  function buySwissPassCard(cardType) {
    const p = game.player;
    const ts = game.transitState;
    if (cardType === "halbtax") {
      if (p.hasHalbtax) {
        ts.message = "SwissPass Halbtax is already active!";
        return audio.sfxError();
      }
      if (p.chf < 95) {
        ts.message = "Need CHF 95 for SwissPass Halbtax!";
        return audio.sfxError();
      }
      p.chf -= 95;
      p.hasHalbtax = true;
      audio.sfxBuyEat();
      ts.message = "HALBTAX ACTIVATED! 50% off SBB, Gondolas & discounted TGV Lyria!";
    } else if (cardType === "ga") {
      if (p.hasGA) {
        ts.message = "SwissPass GA is already active!";
        return audio.sfxError();
      }
      if (p.chf < 350) {
        ts.message = "Need CHF 350 for SwissPass GA Travelcard!";
        return audio.sfxError();
      }
      p.chf -= 350;
      p.hasGA = true;
      p.hasHalbtax = true;
      audio.sfxBuyEat();
      ts.message = "GA ACTIVATED! Unlimited FREE Swiss Rail/Trams/Buses + discounted TGV!";
    }
  }

  function toggleEasyRide() {
    const p = game.player;
    p.easyRide = !p.easyRide;
    audio.sfxEasyRide();
    game.transitState.message = p.easyRide
      ? "EASYRIDE ON ✓ — Auto-bills Rail/Tram/Bus fares on arrival!"
      : "EasyRide switched OFF.";
  }

  function startTransitJourney(destZoneId, chosenMode) {
    const p = game.player;
    const rInfo = getRouteTransportInfo(game.zoneIndex, destZoneId);

    if (rInfo.validModes.length === 0) {
      if (game.mode === "transit_menu") {
        game.transitState.message = rInfo.blockedReason || "Transfer required!";
      } else {
        addBubble(rInfo.blockedReason || "TRANSFER REQUIRED!", p, 85);
      }
      audio.sfxError();
      return;
    }

    const actualMode = rInfo.validModes.includes(chosenMode) ? chosenMode : rInfo.validModes[0];
    const fare = computeSwissFare(game.zoneIndex, destZoneId, actualMode, p);
    const isDirectPay = ["mobility", "taxi", "flight", "united"].includes(actualMode);

    if (p.chf < fare) {
      if (game.mode === "transit_menu") {
        game.transitState.message = `Need CHF ${fare} for ${TRANSIT_MODES[actualMode].name}! Defeat enemies or complete missions for CHF.`;
      } else {
        addBubble(`NEED CHF ${fare}!`, p, 80);
      }
      audio.sfxError();
      return;
    }

    const useEasy = p.easyRide && !isDirectPay;
    if (!useEasy) p.chf -= fare;

    const lineDetails = getLineRouteDetails(game.zoneIndex, destZoneId, actualMode);

    let receipt = "";
    if (actualMode === "united" || actualMode === "flight") {
      receipt = `${lineDetails.airlineName || "BOARDING PASS"}: CHF ${fare}`;
    } else if (actualMode === "tgv") {
      receipt = `${lineDetails.lineBadge || "HIGH-SPEED RAIL"}: CHF ${fare}`;
    } else if (actualMode === "mobility") {
      receipt = `MOBILITY CAR (${rInfo.roadKm} KM): CHF ${fare}`;
    } else if (actualMode === "taxi") {
      receipt = `TAXI METER (${rInfo.roadKm} KM): CHF ${fare}`;
    } else if (useEasy) {
      receipt = fare === 0 ? "EASYRIDE + GA: FREE" : `EASYRIDE AUTO-BILL: CHF ${fare}`;
    } else {
      receipt = fare === 0 ? "GA TRAVELCARD: FREE" : `TICKET PAID: CHF ${fare}`;
    }

    // ~2.3 seconds (138 ticks @ 60fps) per station so every intermediate stop is easy to read!
    const rideDuration = Math.max(380, lineDetails.stops.length * 138);

    btnTransit.classList.remove("active");
    game.mode = "transit_ride";
    game.transitRide = {
      mode: actualMode,
      fromZoneId: game.zoneIndex,
      targetZoneId: destZoneId,
      airlineKey: lineDetails.airlineKey || null,
      lineBadge: lineDetails.lineBadge,
      badgeColor: lineDetails.badgeColor,
      isSZU: Boolean(lineDetails.isSZU),
      stops: lineDetails.stops,
      lastChimeIdx: 0,
      paused: false,
      fareToBill: useEasy ? fare : 0,
      usedEasyRide: useEasy,
      receiptText: receipt,
      timer: rideDuration,
      totalTimer: rideDuration
    };
    if (useEasy) audio.sfxEasyRide();
    audio.sfxTransitDepart(actualMode);
    audio.playMusic("transit");
  }

  function confirmTransitSelection() {
    const cityZones = getZonesInSelectedGroup();
    const targetZ = cityZones[Math.min(game.transitState.zoneRow, cityZones.length - 1)];
    if (!targetZ) return;
    if (targetZ.id === game.zoneIndex) {
      game.transitState.message = "You are already here!";
      return audio.sfxError();
    }
    startTransitJourney(targetZ.id, game.transitState.selectedMode);
  }

  function updateTransitMenu() {
    const ts = game.transitState;
    const cityZones = getZonesInSelectedGroup();

    if (justPressed["KeyH"]) return buySwissPassCard("halbtax");
    if (justPressed["KeyG"]) return buySwissPassCard("ga");
    if (justPressed["KeyR"]) return toggleEasyRide();
    if (justPressed["KeyL"]) return buyTransitSwisslos();

    if (justPressed["ArrowLeft"] || justPressed["KeyA"]) {
      ts.cityTab = (ts.cityTab - 1 + CITY_GROUPS.length) % CITY_GROUPS.length;
      ts.zoneRow = 0;
      ts.message = "";
      syncValidTransitMode();
      audio.sfxCursor();
    }
    if (justPressed["ArrowRight"] || justPressed["KeyD"]) {
      ts.cityTab = (ts.cityTab + 1) % CITY_GROUPS.length;
      ts.zoneRow = 0;
      ts.message = "";
      syncValidTransitMode();
      audio.sfxCursor();
    }
    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      ts.zoneRow = (ts.zoneRow - 1 + cityZones.length) % cityZones.length;
      ts.message = "";
      syncValidTransitMode();
      audio.sfxCursor();
    }
    if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      ts.zoneRow = (ts.zoneRow + 1) % cityZones.length;
      ts.message = "";
      syncValidTransitMode();
      audio.sfxCursor();
    }

    if (justPressed["KeyQ"] || justPressed["BracketLeft"] || justPressed["BracketRight"]) {
      const targetZ = cityZones[Math.min(ts.zoneRow, cityZones.length - 1)];
      const rInfo = getRouteTransportInfo(game.zoneIndex, targetZ.id);
      if (rInfo.validModes.length > 1) {
        const idx = (rInfo.validModes.indexOf(ts.selectedMode) + 1) % rInfo.validModes.length;
        ts.selectedMode = rInfo.validModes[idx];
        ts.message = `Selected ${TRANSIT_MODES[ts.selectedMode].name}!`;
        audio.sfxCursor();
      }
    }

    if (justPressed["Escape"] || justPressed["KeyK"] || justPressed["KeyX"] || justPressed["KeyT"]) {
      closeTransitBoard();
      return;
    }
    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"] || justPressed["KeyE"]) {
      confirmTransitSelection();
    }
  }

  function finishTransitRide() {
    const ride = game.transitRide;
    const p = game.player;
    const destZone = ZONES[ride.targetZoneId];

    if (ride.usedEasyRide && ride.fareToBill > 0) {
      p.chf = Math.max(0, p.chf - ride.fareToBill);
    }

    const stopMatch =
      destZone.transitStops.find((s) => s.mode === ride.mode) || destZone.transitStops[0];
    const spawnX = stopMatch ? stopMatch.x : 440;

    p.hp = Math.min(p.maxHp, p.hp + 12);
    p.mp = Math.min(p.maxMp, (p.mp || 0) + 18);
    loadZone(destZone.id, spawnX, true);
    game.mode = "street";
    const voiceProf = audio.getCityVoiceProfile(destZone.city, destZone);
    addBubble(voiceProf.arrivalBubble, p, 85);
  }

  function updateTransitRide() {
    const r = game.transitRide;
    if (justPressed["KeyP"]) {
      r.paused = !r.paused;
      audio.sfxCursor();
    }

    if (!r.paused) {
      r.timer--;
    }

    // Chime softly as each real-life intermediate station arrives!
    if (r.stops && r.stops.length >= 2 && r.totalTimer > 0) {
      const progress = Math.max(0, Math.min(0.9999, 1 - r.timer / r.totalTimer));
      const idx = Math.min(r.stops.length - 1, Math.floor(progress * r.stops.length));
      if (idx > (r.lastChimeIdx || 0)) {
        r.lastChimeIdx = idx;
        audio.sfxCursor();
      }
    }

    if (
      r.timer <= 0 ||
      justPressed["Space"] ||
      justPressed["Enter"] ||
      justPressed["KeyJ"] ||
      justPressed["KeyE"]
    ) {
      finishTransitRide();
    }
  }

  function checkAdvanceChapter6() {
    const st = game.story;
    if (st.chapter === 6 && st.seoulDone && st.singaporeDone && st.apacCleared.size >= 2) {
      advanceStoryChapter(7, 1650, 1);
      return true;
    }
    return false;
  }

  // --- SHOPS & STORY TRIGGERS ---
  function enterShop(shopId) {
    const shop = SHOPS[shopId];
    if (!shop) return;
    audio.sfxDoor();
    audio.playMusic("shop");
    audio.speakShopWelcome(shop, ZONES[game.zoneIndex]);
    game.mode = "shop";
    game.shopState = {
      shopId,
      cursor: 0,
      message: shop.greeting,
      talkTimer: 90,
      eatingAnim: 0,
      swisslosResult: null
    };
  }

  function applyItemStats(item) {
    const p = game.player;
    const s = item.stats || {};
    const boosts = [];
    if (s.maxHp) {
      p.maxHp += s.maxHp;
      boosts.push(`MAX HP +${s.maxHp}`);
    }
    if (s.hp) {
      p.hp = Math.min(p.maxHp, p.hp + s.hp);
      boosts.push(s.hp >= 900 ? "FULL HP" : `HP +${s.hp}`);
    }
    if (s.maxMp) {
      p.maxMp += s.maxMp;
      boosts.push(`MAX MP +${s.maxMp}`);
    }
    if (s.mp) {
      p.mp = Math.min(p.maxMp, p.mp + s.mp);
      boosts.push(s.mp >= 900 ? "FULL MP" : `MP +${s.mp}`);
    }
    for (const key of ["punch", "kick", "weapon", "throw", "agility", "defense", "strength", "will"]) {
      if (s[key]) {
        p.stats[key] = Math.min(99, p.stats[key] + s[key]);
        boosts.push(`${key.toUpperCase().slice(0, 3)} +${s[key]}`);
      }
    }
    return boosts.join(", ");
  }

  function confirmShopSelection() {
    const ss = game.shopState;
    const shop = SHOPS[ss.shopId];
    const p = game.player;
    const choices = [...shop.items, { id: "_exit", isExit: true }];
    const choice = choices[ss.cursor];

    if (choice.isExit) {
      audio.sfxDoor();
      if (ZONES[game.zoneIndex].isSkiZone && p.skiGear) p.onSkis = true;
      game.mode = "street";
      audio.playMusic(ZONES[game.zoneIndex].music);
      return;
    }

    const alreadyOwned =
      (choice.skill && p.skills[choice.skill]) ||
      (choice.grantPass === "halbtax" && p.hasHalbtax) ||
      (choice.grantPass === "ga" && p.hasGA) ||
      (choice.grantGear && !choice.storyTrigger && p[choice.grantGear]) ||
      (choice.trainingId && p.completedTrainings.has(choice.trainingId));

    if (alreadyOwned) {
      ss.message = "Already completed / equipped!";
      ss.talkTimer = 65;
      return audio.sfxError();
    }

    if (choice.requireLearnedSwiss && !p.learnedSwiss) {
      ss.message = "Heiri only trusts true Schwiizerdütsch! Go to HALLENBAD OERLIKON first to Learn Swiss!";
      ss.talkTimer = 110;
      audio.speakText("Chum z'erst is Hallenbad Oerlikon go Schwiizerdütsch lerne!", "de-CH", "de-DE");
      return audio.sfxError();
    }

    if (choice.takeaway && p.bag) {
      ss.message = `Pocket holds ${p.bag.name}! Press [U] outside first.`;
      ss.talkTimer = 75;
      return audio.sfxError();
    }

    if (p.chf < choice.price) {
      ss.message = shop.poorQuote;
      ss.talkTimer = 85;
      return audio.sfxError();
    }

    p.chf -= choice.price;

    // --- 🍀 SWISSLOS SCRATCH CARD & SWISS LOTTO! ---
    if (choice.swisslosType) {
      const res = rollSwisslosTicket(choice.swisslosType);
      p.chf += res.prize;
      ss.swisslosResult = res;
      ss.talkTimer = 140;
      if (res.prize >= 150) {
        audio.sfxMissionComplete();
        ss.message = `🎉 JACKPOT!! +CHF ${res.prize}! (${res.detail})`;
      } else if (res.prize > 0) {
        audio.sfxBuyEat();
        ss.message = `🍀 SWISSLOS WINNER! +CHF ${res.prize}! (${res.detail})`;
      } else {
        audio.sfxCursor();
        ss.message = `🍀 ${res.detail}`;
      }
      return;
    }

    // --- STORY MISSION SHOP TRIGGERS! ---
    if (choice.storyTrigger === "learned_swiss") {
      p.learnedSwiss = true;
      p.swimGear = true;
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      const boostText = applyItemStats(choice);
      grantPlayerLevelUp(choice.grantLevels || 1);
      audio.speakText("Chuchichäschtli! Sackstarch, jetzt redisch Schwiizerdütsch für Interlaken!", "de-CH", "de-DE");
      ss.message = `CHUCHICHÄSCHTLI!! Learned Swiss-German + Swim Gear + LV.${p.level}! (${boostText}) -> Now go to INTERLAKEN!`;
      ss.talkTimer = 140;
      return;
    } else if (choice.storyTrigger === "interlaken_intel") {
      applyItemStats(choice);
      audio.speakText("Chuchichäschtli! Bravo, da isch s Dossier für de Prime Tower!", "de-CH", "de-DE");
      if (game.story.chapter <= 2) {
        advanceStoryChapter(3, 420, 1);
        return;
      }
      ss.message = shop.buyQuote;
      return;
    } else if (choice.storyTrigger === "ate_prime_tower") {
      applyItemStats(choice);
      if (game.story.chapter <= 3) {
        advanceStoryChapter(4, 480, 1);
        return;
      }
    } else if (choice.storyTrigger === "munich_intel") {
      applyItemStats(choice);
      if (!game.story.munichDone) {
        game.story.munichDone = true;
        p.chf += 420;
        audio.sfxMissionComplete();
        audio.speakText("O'zapft is! Der Kurier ist unterwegs nach Paris und London!", "de-DE", "de");
        ss.message = "🥨 MUNICH CIPHER SOLVED (+CHF 420)! Now travel via Paris / Eurostar or Fly to LONDON MI6!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 130;
      return;
    } else if (choice.storyTrigger === "paris_intel") {
      applyItemStats(choice);
      if (!game.story.parisDone) {
        game.story.parisDone = true;
        p.chf += 220;
        audio.sfxMissionComplete();
        audio.speakText("Direction Londres par l'Eurostar sous la Manche!", "fr-FR", "fr");
        ss.message = "🗼 PARIS EUROSTAR PASS (+CHF 220)! Hop the Eurostar 9014 to LONDON St Pancras!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 130;
      return;
    } else if (choice.storyTrigger === "london_intel") {
      applyItemStats(choice);
      game.story.munichDone = true;
      audio.speakText("Red alert from Whitehall! Ambassador Keller has been kidnapped! Fly to Canada at once!", "en-GB", "en");
      if (game.story.chapter <= 4) {
        // MI6 WHITEHALL FLASH! Wire CHF 1,500 for Transatlantic Flight to Toronto / Vancouver!
        advanceStoryChapter(5, 1500, 1);
        return;
      }
      ss.message = shop.buyQuote;
      return;
    } else if (choice.storyTrigger === "canada_intel") {
      applyItemStats(choice);
      if (!game.story.canadaDone) {
        game.story.canadaDone = true;
        p.chf += 650;
        grantPlayerLevelUp(1);
        audio.sfxMissionComplete();
        audio.speakText("Pacific relay decoded in Vancouver! Fly United Airlines south to San Francisco, eh!", "en-CA", "en-US");
        ss.message = "🍁 CANADA RELAY DECODED (+CHF 650, +1 LV)! Now fly UNITED (CHF 290) to SFO -> Silicon Valley!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 135;
      return;
    } else if (choice.storyTrigger === "attended_ai_conf") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      grantPlayerLevelUp(choice.grantLevels || 2);
      game.story.canadaDone = true;
      audio.speakText("Keynote complete! Signal traced across the Pacific to Seoul and Singapore!", "en-US", "en");
      if (game.story.chapter <= 5) {
        // Pacific Taskforce Grant: CHF 2,850 for realistic long-haul Seoul & Singapore flights!
        advanceStoryChapter(6, 2850, 0);
        return;
      }
    } else if (choice.storyTrigger === "seoul_intel") {
      applyItemStats(choice);
      if (!game.story.seoulDone) {
        game.story.seoulDone = true;
        p.chf += 950;
        grantPlayerLevelUp(1);
        audio.sfxMissionComplete();
        audio.speakText("대박! 남산 사이버 칩 해독 완료! 이제 싱가포르로 출발하세요!", "ko-KR", "ko");
        if (checkAdvanceChapter6()) return;
        ss.message = "🇰🇷 SEOUL CYBER-CHIP DECODED (+CHF 950, +1 LV)! Next: Recover Singapore's Merlion Microfilm & defeat 2 APAC Chiefs!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 135;
      return;
    } else if (choice.storyTrigger === "singapore_intel") {
      applyItemStats(choice);
      if (!game.story.singaporeDone) {
        game.story.singaporeDone = true;
        p.chf += 950;
        audio.sfxMissionComplete();
        audio.speakText("Shiok lah! Merlion microfilm recovered! Go defeat the Syndicate Chiefs!", "en-SG", "en-GB");
        if (checkAdvanceChapter6()) return;
        ss.message = `🇸🇬 SINGAPORE MICROFILM RECOVERED (+CHF 950)! Defeat ${Math.max(0, 2 - game.story.apacCleared.size)} more APAC Chief(s) & Seoul story!`;
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 135;
      return;
    }

    if (choice.grantLevels) {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      const boostText = applyItemStats(choice);
      grantPlayerLevelUp(choice.grantLevels);
      ss.message = `${shop.buyQuote} [NOW LV.${p.level}! ${boostText}]`;
      ss.talkTimer = 120;
      return;
    }

    audio.sfxBuyEat();

    if (choice.grantPass === "halbtax") {
      p.hasHalbtax = true;
      applyItemStats(choice);
      ss.message = "SwissPass Halbtax active! 50% off SBB, TGV to Paris & Gondolas!";
    } else if (choice.grantPass === "ga") {
      p.hasGA = true;
      p.hasHalbtax = true;
      applyItemStats(choice);
      ss.message = "SwissPass GA active!";
    } else if (choice.grantGear) {
      p[choice.grantGear] = true;
      if (choice.grantGear === "skiGear" && ZONES[game.zoneIndex].isSkiZone) p.onSkis = true;
      const boostText = applyItemStats(choice);
      ss.message = `${shop.buyQuote} (${boostText})`;
    } else if (choice.skill) {
      p.skills[choice.skill] = true;
      const boostText = applyItemStats(choice);
      ss.message = `${shop.buyQuote} (${choice.name} UNLOCKED! ${boostText})`;
    } else if (choice.takeaway) {
      p.bag = choice;
      ss.message = shop.buyQuote;
    } else {
      const boostText = applyItemStats(choice);
      ss.message = `${shop.buyQuote} [${boostText}]`;
      ss.eatingAnim = 80;
    }
    ss.talkTimer = 100;
  }

  function updateShop() {
    const ss = game.shopState;
    const shop = SHOPS[ss.shopId];
    const choicesCount = shop.items.length + 1;

    if (ss.talkTimer > 0) ss.talkTimer--;
    if (ss.eatingAnim > 0) ss.eatingAnim--;

    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      ss.cursor = (ss.cursor - 1 + choicesCount) % choicesCount;
      audio.sfxCursor();
    }
    if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      ss.cursor = (ss.cursor + 1) % choicesCount;
      audio.sfxCursor();
    }
    if (justPressed["Escape"] || justPressed["KeyK"] || justPressed["KeyX"]) {
      audio.sfxDoor();
      if (ZONES[game.zoneIndex].isSkiZone && game.player.skiGear) game.player.onSkis = true;
      game.mode = "street";
      audio.playMusic(ZONES[game.zoneIndex].music);
      return;
    }
    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"] || justPressed["KeyE"]) {
      confirmShopSelection();
    }
  }

  function useTakeawayBag() {
    const p = game.player;
    if (!p.bag) {
      addFloatText("POCKET EMPTY!", p.x - game.camX, p.z - p.y - 110, "#fca5a5");
      return audio.sfxError();
    }
    const item = p.bag;
    p.bag = null;
    const summary = applyItemStats(item);
    audio.sfxBuyEat();
    addBubble("EN GUETE!", p, 55);
    addFloatText(summary, p.x - game.camX, p.z - p.y - 125, "#4ade80");
  }

  // --- WARCRAFT III HERO SKILLS ([1] 抽魔法, [2] 闪避, [3] 缠绕, [4] 6级变身大招) ---
  function castHeroSkill(slotIdx) {
    const p = game.player;
    const sk = HERO_SKILLS[slotIdx];
    if (!sk || game.mode !== "street") return;

    if (p.level < sk.unlockLv) {
      audio.sfxError();
      addFloatText(`🔒 UNLOCKS AT LV.${sk.unlockLv}! (${sk.name})`, p.x - game.camX, p.z - p.y - 115, "#fca5a5");
      return;
    }

    if ((p.skillCds[sk.id] || 0) > 0) {
      audio.sfxError();
      const secs = ((p.skillCds[sk.id] || 0) / 60).toFixed(1);
      addFloatText(`${sk.name} COOLDOWN: ${secs}s`, p.x - game.camX, p.z - p.y - 115, "#fca5a5");
      return;
    }

    if (p.mp < sk.mpCost) {
      audio.sfxError();
      addFloatText(`NEED ${sk.mpCost} MP! (BUY 💙 MANA POTION AT SHOP!)`, p.x - game.camX, p.z - p.y - 115, "#7dd3fc");
      return;
    }

    p.mp -= sk.mpCost;
    p.skillCds[sk.id] = sk.cdTicks;
    const zone = ZONES[game.zoneIndex];

    if (sk.id === "mana_burn") {
      // [1] MANA BURN / 抽魔法: Fel beam drains enemy MP & deals bonus burn damage!
      audio.sfxManaBurn();
      p.state = "punch";
      p.stateTimer = 14;
      const beamEndX = p.x + p.facing * 270;
      game.spellBeams.push({
        x1: p.x + p.facing * 24,
        y1: p.z - p.y - 46,
        x2: beamEndX,
        y2: p.z - p.y - 46,
        color: "#a855f7",
        timer: 18
      });

      let hits = 0;
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        const dx = (e.x - p.x) * p.facing;
        const dz = Math.abs(e.z - p.z);
        if (dx >= -20 && dx <= 285 && dz <= 68 && hits < 2) {
          hits++;
          const drainCap = 42 + p.level * 7;
          const drained = Math.min(e.mp || 0, drainCap);
          e.mp = Math.max(0, (e.mp || 0) - drainCap);
          const burnDmg = Math.round(28 + p.level * 6 + drained * 0.9);
          game.spellBeams.push({
            x1: p.x + p.facing * 20,
            y1: p.z - p.y - 48,
            x2: e.x,
            y2: e.z - e.y - 52,
            color: "#4ade80",
            timer: 22
          });
          addFloatText(`🔥 -${drained} MP 抽魔法!`, e.x - game.camX, e.z - e.y - 108, "#c084fc");
          damageEnemy(e, burnDmg, p.facing * 10, drained >= 30);
        }
      }
      if (hits === 0) {
        addFloatText("🔥 MANA BURN 抽魔法!", p.x - game.camX, p.z - p.y - 108, "#c084fc");
      }
    } else if (sk.id === "evasion") {
      // [2] EVASION / 闪避: Blink shadow-dash + 100% dodge window!
      audio.sfxEvasion();
      p.evasionBuffTimer = 65;
      p.invulnTimer = Math.max(p.invulnTimer, 24);
      const nextX = p.x + p.facing * 155;
      const minX = zone.isParaglideZone && p.isParagliding ? zone.cliffLaunchX + 20 : 52;
      p.x = Math.max(minX, Math.min(zone.width - 52, nextX));
      addHitSparks(p.x - game.camX, p.z - p.y - 48, "#38bdf8", 12);
      addFloatText("🌀 EVASION DASH 闪避!", p.x - game.camX, p.z - p.y - 115, "#38bdf8");
    } else if (sk.id === "entangle") {
      // [3] ENTANGLING ROOTS / 缠绕: Immobilize nearby enemies for 3.8s + Nature DoT!
      audio.sfxEntangle();
      let rootedCount = 0;
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        const dx = (e.x - p.x) * p.facing;
        const dz = Math.abs(e.z - p.z);
        if (dx >= -110 && dx <= 320 && dz <= 95) {
          e.rootTimer = 228; // 3.8 seconds immobilized!
          e.rootDotTick = 30;
          e.vx = 0;
          if (e.state === "walk" || e.state === "punch" || e.state === "kick") e.state = "idle";
          rootedCount++;
          addHitSparks(e.x - game.camX, e.z - 12, "#22c55e", 10);
          addFloatText("🌿 ROOTED 缠绕!", e.x - game.camX, e.z - e.y - 108, "#4ade80");
        }
      }
      if (rootedCount === 0) {
        addFloatText("🌿 ENTANGLING ROOTS 缠绕!", p.x - game.camX, p.z - p.y - 112, "#4ade80");
      }
    } else if (sk.id === "metamorphosis") {
      // [4] LV.6 ULTIMATE: METAMORPHOSIS / 恶魔变身大招!
      audio.sfxMetamorphosis();
      p.demonTimer = p.demonMaxTimer; // 15 seconds of Demon Form!
      p.hp = Math.min(p.maxHp, p.hp + 65);
      p.invulnTimer = 45;
      addHitSparks(p.x - game.camX, p.z - p.y - 58, "#a855f7", 18);
      addHitSparks(p.x - game.camX, p.z - p.y - 58, "#4ade80", 14);
      addBubble("😈 METAMORPHOSIS! 恶魔变身!!", p, 110);
      addFloatText("😈 DEMON FORM (+65 HP & CHAOS FIREBALLS!)", p.x - game.camX, p.z - p.y - 132, "#4ade80");
    }
  }

  // --- COMBAT ---
  function performPlayerAttack(type) {
    const p = game.player;
    p.hitTargets.clear();

    // LV.6 DEMON HUNTER METAMORPHOSIS: Ranged Chaos Fireballs on [J] / [K]!
    if (p.demonTimer > 0 && !(type === "punch" && findNearbyGroundWeapon())) {
      p.state = type === "kick" ? "kick" : "punch";
      p.stateTimer = 13;
      audio.sfxChaosFireball();
      game.chaosOrbs.push({
        id: uidCounter++,
        x: p.x + p.facing * 42,
        z: p.z,
        y: (p.y || 0) + 46,
        vx: p.facing * 14.5,
        damage: 26 + p.level * 6 + Math.round((p.stats.punch + p.stats.kick) * 0.45),
        life: 44
      });
      return;
    }

    if (p.isParagliding) {
      p.state = type === "kick" ? "kick" : "punch";
      p.dragonFeetFx = type === "kick" && p.skills.dragonFeet;
      p.stoneHandsFx = type === "punch" && p.skills.stoneHands;
      p.stateTimer = 15;
      return audio.sfxParaglideWind();
    }

    if (p.y > 5) {
      p.state = "jumpkick";
      p.acroSpin = p.skills.acroCircus || p.onSkis;
      p.stateTimer = 22;
      return audio.sfxSwing();
    }

    if (type === "punch") {
      const gw = findNearbyGroundWeapon();
      if (gw) {
        p.weapon = gw.type;
        game.groundWeapons = game.groundWeapons.filter((w) => w.id !== gw.id);
        audio.sfxCursor();
        addFloatText(WEAPON_TYPES[gw.type].name, p.x - game.camX, p.z - 108, "#fde047");
        return;
      }
      p.state = "punch";
      p.stoneHandsFx = !p.weapon && p.skills.stoneHands;
      p.stateTimer = p.weapon && p.skills.grandSlam ? 10 : p.stoneHandsFx ? 16 : 13;
      if (p.inWater) audio.sfxSplash();
      else audio.sfxSwing();
    } else if (type === "kick") {
      if (p.weapon) {
        const wType = p.weapon;
        p.weapon = null;
        p.state = "punch";
        p.stateTimer = 12;
        audio.sfxSwing();
        game.thrownWeapons.push({
          id: uidCounter++,
          type: wType,
          x: p.x + p.facing * 36,
          z: p.z,
          y: 44,
          vx: p.facing * (13.5 + p.stats.throw * 0.3),
          angle: 0,
          damage: WEAPON_TYPES[wType].throwDamage + p.level * 3,
          hitSet: new Set()
        });
        return;
      }
      p.state = "kick";
      p.dragonFeetFx = p.skills.dragonFeet;
      p.stateTimer = p.dragonFeetFx ? 18 : 15;
      if (p.inWater) audio.sfxSplash();
      else audio.sfxSwing();
    }
  }

  function computePlayerScaledDamage(rawBase, enemy) {
    const p = game.player;
    const demonBoost = p.demonTimer > 0 ? 1.65 : 1.0;
    const levelMult = (1 + (p.level - 1) * 0.21) * demonBoost;
    let dmg = rawBase * levelMult;
    const diff = (enemy.level || 1) - p.level;
    if (diff > 0 && p.demonTimer <= 0) dmg *= Math.max(0.32, 1 - diff * 0.2);
    else if (diff < 0) dmg *= 1 + Math.min(0.22, Math.abs(diff) * 0.06);
    return Math.max(2, Math.round(dmg));
  }

  function checkPlayerAttackHits() {
    const p = game.player;
    if (p.state !== "punch" && p.state !== "kick" && p.state !== "jumpkick") return;

    if ((p.stoneHandsFx || p.dragonFeetFx) && (p.stateTimer === 11 || p.stateTimer === 6)) {
      p.hitTargets.clear();
    }

    let reach = p.isParagliding ? 92 : p.onSkis ? 84 : p.inWater ? 76 : 68;
    let rawDmg = 5;
    let knockback = 8.5;
    let knockdown = false;

    if (p.state === "punch") {
      if (p.weapon) {
        const wt = WEAPON_TYPES[p.weapon];
        reach = wt.range;
        rawDmg = wt.damage + p.stats.weapon * 0.45;
        knockback = 13;
        knockdown = true;
      } else {
        rawDmg = (p.stats.punch * 0.65 + p.stats.strength * 0.3) * (p.stoneHandsFx ? 0.65 : 1);
        knockback = p.stoneHandsFx ? 5.5 : 8.5;
      }
    } else if (p.state === "kick") {
      reach = p.isParagliding ? 96 : 80;
      rawDmg = (p.stats.kick * 0.72 + p.stats.strength * 0.3) * (p.dragonFeetFx ? 0.65 : 1);
      knockback = p.dragonFeetFx ? 7 : 11;
    } else if (p.state === "jumpkick") {
      reach = 86;
      rawDmg = p.stats.kick * 0.8 + p.stats.agility * 0.35 + (p.acroSpin ? 6 : 2);
      knockback = 15;
      knockdown = true;
    }

    for (const e of game.enemies) {
      if (e.state === "ko" || e.state === "down" || p.hitTargets.has(e.id)) continue;
      const dx = (e.x - p.x) * p.facing;
      const dz = Math.abs(e.z - p.z);
      const dy = Math.abs(e.y - p.y);
      if (dx >= -18 && dx <= reach && dz <= 46 && dy <= 76) {
        p.hitTargets.add(e.id);
        damageEnemy(e, computePlayerScaledDamage(rawDmg, e), p.facing * knockback, knockdown);
      }
    }
  }

  function damageEnemy(e, dmg, knockVx, forceDown = false) {
    const p = game.player;
    e.hp -= dmg;
    e.vx = knockVx;
    e.facing = knockVx > 0 ? -1 : 1;

    const sx = e.x - game.camX;
    const sy = e.z - e.y - (e.inWater ? 32 : 62);
    addHitSparks(sx, sy, e.inWater ? "#7dd3fc" : forceDown ? "#fb923c" : "#fef08a", 9);

    const armorNote = e.level >= p.level + 2 ? `-${dmg} (ARMORED!)` : `-${dmg}`;
    addFloatText(armorNote, sx, sy - 20, e.level >= p.level + 2 ? "#fca5a5" : "#fef08a");

    if (e.hp <= 0) {
      e.hp = 0;
      e.state = "ko";
      e.stateTimer = 46;
      e.vy = e.inWater || e.isParagliding ? 1.5 : 6.2;
      if (!e.isParagliding) e.y = 4;
      audio.sfxKO();

      const zone = ZONES[game.zoneIndex];
      const localProf = audio.getCityVoiceProfile(zone.city, zone);
      let quotePool = KO_QUOTES;
      if (e.inWater) quotePool = WATER_KO_QUOTES;
      else if (e.onSkis) quotePool = SKI_KO_QUOTES;
      else if (e.isParagliding) quotePool = PARA_KO_QUOTES;

      const useLocalBubble = !e.inWater && !e.onSkis && !e.isParagliding && Math.random() < 0.65;
      const quote =
        e.type === "boss"
          ? "IMPOSSIBLE!! THE AMBASSADOR IS FREE!!"
          : e.isAirportCriminal
          ? localProf.koBubble
          : useLocalBubble
          ? localProf.koBubble
          : quotePool[Math.floor(Math.random() * quotePool.length)];
      addBubble(quote, e, 78, true);
      audio.speakEnemyKO(zone);
    } else if ((forceDown || dmg >= 18) && !e.isParagliding) {
      e.state = "down";
      e.stateTimer = 36;
      e.vy = e.inWater ? 2.0 : 5.0;
      e.y = 4;
      audio.sfxHeavyHit();
    } else {
      e.state = "hurt";
      e.stateTimer = 14;
      audio.sfxPunch();
    }
  }

  function damagePlayer(rawDmg, dir) {
    const p = game.player;
    if (p.invulnTimer > 0 || game.mode !== "street") return;

    // WC3 Demon Hunter Passive & Active EVASION (闪避)!
    const passiveDodgeChance = p.level >= 2 ? Math.min(0.38, 0.22 + p.level * 0.016) : 0;
    if (p.evasionBuffTimer > 0 || (passiveDodgeChance > 0 && Math.random() < passiveDodgeChance)) {
      audio.sfxEvasion();
      p.invulnTimer = 16;
      addHitSparks(p.x - game.camX, p.z - p.y - 52, "#38bdf8", 7);
      addFloatText("🌀 MISS! 闪避!", p.x - game.camX, p.z - p.y - 84, "#38bdf8");
      return;
    }

    const demonArmor = p.demonTimer > 0 ? 0.65 : 1.0;
    const reduced = Math.max(3, Math.round((rawDmg - Math.floor(p.stats.defense * 0.35)) * demonArmor));
    p.hp = Math.max(0, p.hp - reduced);
    p.vx = dir * 7.5;
    p.facing = -dir;
    p.stoneHandsFx = false;
    p.dragonFeetFx = false;
    p.acroSpin = false;

    const sx = p.x - game.camX;
    const sy = p.z - p.y - 54;
    addHitSparks(sx, sy, "#f87171", 8);
    addFloatText(`-${reduced}`, sx, sy - 18, "#f87171");

    if (p.hp <= 0) {
      audio.sfxKO();
      p.chf = Math.max(15, Math.floor(p.chf * 0.8));
      p.hp = p.maxHp;
      p.invulnTimer = 95;
      loadZone(0, 360);
      addBubble("DIPLOMATIC MEDEVAC TO ZÜRICH HB!", p, 105);
      return;
    }

    p.state = "hurt";
    p.stateTimer = 14;
    p.invulnTimer = 34;
    audio.sfxPunch();
  }

  // --- STREET UPDATE ---
  function updateStreet() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];

    if (game.bannerTimer > 0) game.bannerTimer--;
    if (game.fountainCooldown > 0) game.fountainCooldown--;
    if (game.warnCooldown > 0) game.warnCooldown--;
    if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.045);

    p._floorEnemiesLeft = game.enemies.filter((e) => e.state !== "ko" && !e.inWater).length;
    p._foxStep = game.story.foxStep;

    // Tick Hero MP Regen, Skill Cooldowns, Evasion Buff & Lv.6 Demon Metamorphosis!
    for (const sk of HERO_SKILLS) {
      if ((p.skillCds[sk.id] || 0) > 0) p.skillCds[sk.id]--;
    }
    if (p.evasionBuffTimer > 0) p.evasionBuffTimer--;
    if (p.demonTimer > 0) {
      p.demonTimer--;
      if (p.demonTimer === 0) {
        addFloatText("DEMON FORM ENDED", p.x - game.camX, p.z - p.y - 115, "#cbd5e1");
      }
    }
    p.mpRegenTick = (p.mpRegenTick || 0) + 1;
    if (p.mpRegenTick >= 70) {
      p.mpRegenTick = 0;
      p.mp = Math.min(p.maxMp, p.mp + 1);
    }

    // Cast Warcraft III Hero Abilities [1..4]!
    if (justPressed["Digit1"]) castHeroSkill(0);
    if (justPressed["Digit2"]) castHeroSkill(1);
    if (justPressed["Digit3"]) castHeroSkill(2);
    if (justPressed["Digit4"]) castHeroSkill(3);

    if (justPressed["KeyB"]) {
      game.mode = "dossier";
      btnMission.classList.add("active");
      return audio.sfxCursor();
    }

    if (justPressed["Tab"] || justPressed["KeyI"]) {
      game.mode = "stats";
      btnStats.classList.add("active");
      return audio.sfxCursor();
    }

    if (justPressed["KeyT"]) {
      const stopHere = findNearbyTransitStop();
      return openTransitBoard(stopHere ? stopHere.mode : "sbb");
    }

    if (justPressed["KeyU"] || justPressed["KeyC"]) useTakeawayBag();

    const nearNPC = findNearbyStoryNPC();
    const nearFox = findNearbyFoxtrailPost();
    const nearElev = findNearbyElevator();
    const nearDoor = findNearbyDoor();
    const nearTransit = findNearbyTransitStop();
    const nearFountain = findNearbyFountain();

    const interactPressed =
      justPressed["KeyE"] || justPressed["Enter"] || justPressed["ArrowUp"] || justPressed["KeyW"];

    // 1. Story NPC Interaction (Ambassador Keller at HB or Agent Céline at ZRH!)
    if (nearNPC && (justPressed["KeyE"] || justPressed["Enter"])) {
      if (nearNPC.id === "agent_celine" && !p.zrhCourierMet) {
        p.zrhCourierMet = true;
        p.chf += 350;
        grantPlayerLevelUp(1);
        audio.sfxMissionComplete();
        audio.speakText("Merci Agent! Here is CHF 350 for your international operations!", "fr-CH", "fr-FR");
        addBubble("AGENT CÉLINE BONUS: +CHF 350 & +1 SKILL LV!", p, 115);
      } else {
        game.mode = "dossier";
        btnMission.classList.add("active");
        audio.sfxCursor();
      }
      return;
    }

    // 1b. 🦊 ZÜRICH FOXTRAIL CLUE POST INTERACTION!
    if (nearFox && interactPressed) {
      if (game.story.foxStep >= nearFox.id) {
        addBubble(`FOXTRAIL POST ${nearFox.id} ALREADY SOLVED!`, p, 65);
        audio.sfxCursor();
      } else if (nearFox.id > game.story.foxStep + 1) {
        addBubble(`SOLVE FOXTRAIL POST ${game.story.foxStep + 1} FIRST!`, p, 80);
        audio.sfxError();
      } else {
        game.story.foxStep = nearFox.id;
        audio.sfxMissionComplete();
        addFloatText(FOXTRAIL_CLUES[nearFox.id], p.x - game.camX, p.z - 135, "#fde047");
        if (nearFox.id === 1) {
          p.chf += 45;
          addBubble("CLUE 1 (+CHF 45): TAKE TRAM 6 TO ZOO ZÜRICH!", p, 110);
        } else if (nearFox.id === 2) {
          p.chf += 65;
          addBubble("CLUE 2 (+CHF 65): TAKE SZU S10 FROM HB TO UETLIBERG!", p, 110);
        } else if (nearFox.id === 3) {
          // Foxtrail Complete -> Advance to Chapter 2 (+CHF 250 Stipend)!
          advanceStoryChapter(2, 250, 1);
        }
      }
      return;
    }

    // 2. Prime Tower Elevator Interaction!
    if (nearElev && interactPressed) {
      startElevatorRide(nearElev);
      return;
    }

    // 3. Shop Doorway
    if (nearDoor && interactPressed) {
      enterShop(nearDoor.shopId);
      return;
    }

    // 4. Transit / Airport / SFO Taxi / Uetliberg SZU S10 Stop
    if (nearTransit && interactPressed) {
      if (nearTransit.directTargetZone !== undefined) {
        if (p.easyRide) startTransitJourney(nearTransit.directTargetZone, "gondola");
        else openTransitBoard("gondola", nearTransit.directTargetZone);
      } else if (nearTransit.directSBBZone !== undefined) {
        startTransitJourney(nearTransit.directSBBZone, "sbb");
      } else if (nearTransit.directTaxiZone !== undefined) {
        startTransitJourney(nearTransit.directTaxiZone, "taxi");
      } else {
        openTransitBoard(nearTransit.mode);
      }
      return;
    }

    if (nearFountain && justPressed["KeyE"] && game.fountainCooldown <= 0) {
      game.fountainCooldown = 180;
      p.hp = Math.min(p.maxHp, p.hp + 18);
      p.mp = Math.min(p.maxMp, p.mp + 24);
      audio.sfxBuyEat();
      addBubble("FRESH SWISS FOUNTAIN WATER!", p, 55);
      addFloatText("+18 HP / +24 MP", p.x - game.camX, p.z - 115, "#7dd3fc");
    }

    if (p.invulnTimer > 0) {
      p.invulnTimer--;
      p.blinkHide = Math.floor(p.invulnTimer / 3) % 2 === 1;
    } else {
      p.blinkHide = false;
    }

    if (p.stateTimer > 0) {
      p.stateTimer--;
      if (p.state === "punch" || p.state === "kick" || p.state === "jumpkick") checkPlayerAttackHits();
      if (p.stateTimer <= 0 && (p.y <= 0 || p.isParagliding)) {
        p.state = "idle";
        p.stoneHandsFx = false;
        p.dragonFeetFx = false;
        p.acroSpin = false;
      }
    }

    let inputDx = 0;
    let inputDz = 0;
    if (keys["ArrowLeft"] || keys["KeyA"]) inputDx -= 1;
    if (keys["ArrowRight"] || keys["KeyD"]) inputDx += 1;
    if (keys["ArrowUp"] || keys["KeyW"]) inputDz -= 1;
    if (keys["ArrowDown"] || keys["KeyS"]) inputDz += 1;

    const canControl =
      p.state !== "hurt" &&
      p.state !== "down" &&
      (p.y > 0 || p.isParagliding || (p.state !== "punch" && p.state !== "kick"));

    if (canControl) {
      const isRunning = inputDx !== 0 && (keys["ShiftLeft"] || keys["ShiftRight"] || dashIntent === inputDx);
      let baseSpd = (4.5 + p.stats.agility * 0.14) * (p.demonTimer > 0 ? 1.24 : 1);
      if (p.isParagliding) baseSpd *= 1.38;
      else if (zone.isSkiZone) baseSpd *= p.onSkis ? 1.65 : 0.46;
      else if (p.inWater) baseSpd *= 0.88;

      const canSprint = isRunning && !p.onSkis && !zone.isSkiZone && !p.isParagliding;
      const moveSpd = canSprint ? baseSpd * 1.52 : baseSpd;

      if (p.isParagliding) {
        p.vx += (inputDx * moveSpd - p.vx) * 0.18;
        p.vz = inputDz * (baseSpd * 0.75);
        if (inputDx !== 0) p.facing = inputDx;
        if (justPressed["Space"] || justPressed["KeyL"]) {
          p.y = Math.min(135, p.y + 24);
          audio.sfxParaglideWind();
        }
      } else if (p.y === 0) {
        if (p.onSkis) {
          p.vx += (inputDx * moveSpd - p.vx) * 0.18;
          p.vz = inputDz * (baseSpd * 0.68);
          if (Math.abs(p.vx) > 3.5 && Math.random() < 0.35) {
            addHitSparks(p.x - game.camX - p.facing * 18, p.z, "#ffffff", 2);
          }
        } else {
          p.vx = inputDx * moveSpd;
          p.vz = inputDz * (baseSpd * 0.72);
        }
        if (inputDx !== 0) p.facing = inputDx;
        if (inputDx !== 0 || inputDz !== 0) p.state = isRunning ? "run" : "walk";
        else if (p.state === "walk" || p.state === "run") p.state = "idle";
      } else if (inputDx !== 0) {
        p.vx = inputDx * moveSpd * 0.92;
        p.facing = inputDx;
      }

      if (!p.isParagliding && (justPressed["Space"] || justPressed["KeyL"]) && p.y === 0) {
        const jumpBase = p.onSkis ? 16.0 : zone.isSkiZone ? 9.5 : p.inWater ? 11.5 : 13.5;
        p.vy = jumpBase + p.stats.agility * 0.15;
        p.y = 2;
        p.state = "jump";
        if (p.inWater) audio.sfxSplash();
        else audio.sfxJump();
      }

      if (justPressed["KeyJ"] || justPressed["KeyZ"]) performPlayerAttack("punch");
      else if (justPressed["KeyK"] || justPressed["KeyX"]) performPlayerAttack("kick");
    } else if (p.y === 0 && !p.isParagliding) {
      p.vx *= p.onSkis ? 0.92 : 0.78;
      p.vz = 0;
    }

    let nextX = p.x + p.vx;
    let nextZ = Math.max(Z_MIN, Math.min(Z_MAX, p.z + p.vz));

    if (zone.isParaglideZone) {
      const cliffX = zone.cliffLaunchX || 740;
      if (nextX >= cliffX - 8 && !p.paraglideGear) {
        nextX = cliffX - 10;
        p.vx = 0;
        if (game.warnCooldown <= 0 && inputDx > 0) {
          game.warnCooldown = 90;
          audio.sfxError();
          addBubble("CLIFF DROP! BUY PARAGLIDER WING AT SHOP TO FLY!", p, 85);
        }
      } else if (p.paraglideGear) {
        const wasFlying = p.isParagliding;
        p.isParagliding = nextX >= cliffX;
        if (p.isParagliding && !wasFlying) {
          p.y = 85;
          p.vy = 0;
          audio.sfxParaglideWind();
        } else if (!p.isParagliding && wasFlying) {
          p.y = 0;
          p.vy = 0;
        }
        if (p.isParagliding) p.y += (85 - p.y) * 0.05;
      }
    }

    if (zone.hasSwimmableLake) {
      const waterLine = zone.waterZStart || 590;
      if (nextZ > waterLine - 4 && !p.swimGear) {
        nextZ = waterLine - 5;
        if (game.warnCooldown <= 0 && inputDz > 0) {
          game.warnCooldown = 95;
          audio.sfxError();
          addBubble("BUY SWIM GEAR AT LAKESIDE SHOP TO SWIM!", p, 85);
        }
      } else {
        const wasInWater = p.inWater;
        p.inWater = nextZ >= waterLine + 4;
        if (p.inWater !== wasInWater) audio.sfxSplash();
      }
    } else {
      p.inWater = false;
    }

    p.x = nextX;
    p.z = nextZ;

    if (zone.isSkiZone && zone.skiRamps && p.y === 0 && Math.abs(p.vx) > 3.2) {
      for (const ramp of zone.skiRamps) {
        if (Math.abs(p.x - ramp.x) < 26 && Math.abs(p.z - ramp.z) < 24) {
          p.vy = 18.5;
          p.y = 4;
          p.state = "jumpkick";
          p.acroSpin = true;
          p.stateTimer = 28;
          audio.sfxJump();
          addFloatText("SKI RAMP LAUNCH!!", p.x - game.camX, p.z - 90, "#38bdf8");
        }
      }
    }

    if (!p.isParagliding && (p.y > 0 || p.vy !== 0)) {
      p.y += p.vy;
      p.vy -= 0.82;
      if (p.y <= 0) {
        p.y = 0;
        p.vy = 0;
        p.acroSpin = false;
        if (p.state === "jump" || p.state === "jumpkick") {
          p.state = "idle";
          p.stateTimer = 0;
        }
      }
    }

    // Crosswalk Street Transitions
    if (
      zone.walkRight !== null &&
      zone.walkRight !== undefined &&
      !p.inWater &&
      ((p.x >= zone.width - 75 && inputDx >= 0) ||
        (p.x >= zone.width - 155 && (justPressed["KeyE"] || justPressed["Enter"])))
    ) {
      audio.sfxDoor();
      loadZone(zone.walkRight, 145);
      return;
    }

    if (
      zone.walkLeft !== null &&
      zone.walkLeft !== undefined &&
      !p.inWater &&
      ((p.x <= 75 && inputDx <= 0) ||
        (p.x <= 155 && (justPressed["KeyE"] || justPressed["Enter"])))
    ) {
      audio.sfxDoor();
      const prevId = zone.walkLeft;
      loadZone(prevId, ZONES[prevId].width - 145);
      return;
    }

    p.x = Math.max(42, Math.min(zone.width - 42, p.x));
    const targetCam = p.x - VIEW_W * 0.44;
    game.camX += (targetCam - game.camX) * 0.16;
    game.camX = Math.max(0, Math.min(zone.width - VIEW_W, game.camX));

    if (zone.hasStreetTram) {
      const t = game.tram;
      if (t.waitTimer > 0) {
        t.waitTimer--;
        t.bellPlayed = false;
      } else {
        t.x += t.speed * t.dir;
        if (!t.bellPlayed && Math.abs(t.x + 250 - p.x) < 390) {
          t.bellPlayed = true;
          audio.sfxTramBell();
        }
        if (t.dir === 1 && t.x > zone.width + 440) {
          t.dir = -1;
          t.waitTimer = 160;
        } else if (t.dir === -1 && t.x < -680) {
          t.dir = 1;
          t.waitTimer = 160;
        }
      }
    }

    // Thrown Weapons
    for (let i = game.thrownWeapons.length - 1; i >= 0; i--) {
      const tw = game.thrownWeapons[i];
      tw.x += tw.vx;
      tw.angle += 0.35;
      for (const e of game.enemies) {
        if (e.state === "ko" || tw.hitSet.has(e.id)) continue;
        if (Math.abs(tw.x - e.x) < 46 && Math.abs(tw.z - e.z) < 42) {
          tw.hitSet.add(e.id);
          damageEnemy(e, computePlayerScaledDamage(tw.damage, e), Math.sign(tw.vx) * 13.5, true);
        }
      }
      if (tw.x < game.camX - 100 || tw.x > game.camX + VIEW_W + 100) game.thrownWeapons.splice(i, 1);
    }

    // Update Lv.6 Demon Metamorphosis Ranged Chaos Fireballs (混沌火球)!
    for (let i = game.chaosOrbs.length - 1; i >= 0; i--) {
      const orb = game.chaosOrbs[i];
      orb.x += orb.vx;
      orb.life--;
      let exploded = orb.life <= 0 || orb.x < 40 || orb.x > zone.width - 40;
      if (!exploded) {
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          if (Math.abs(orb.x - e.x) < 48 && Math.abs(orb.z - e.z) < 52) {
            exploded = true;
            break;
          }
        }
      }
      if (exploded) {
        addHitSparks(orb.x - game.camX, orb.z - orb.y, "#4ade80", 12);
        addHitSparks(orb.x - game.camX, orb.z - orb.y, "#a855f7", 10);
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          if (Math.hypot(orb.x - e.x, orb.z - e.z) <= 92) {
            damageEnemy(e, computePlayerScaledDamage(orb.damage, e), Math.sign(orb.vx) * 14, true);
          }
        }
        game.chaosOrbs.splice(i, 1);
      }
    }

    for (let i = game.spellBeams.length - 1; i >= 0; i--) {
      if (--game.spellBeams[i].timer <= 0) game.spellBeams.splice(i, 1);
    }

    // Enemy AI
    let attackersCount = 0;
    for (let i = game.enemies.length - 1; i >= 0; i--) {
      const e = game.enemies[i];

      if (!e.isParagliding && (e.y > 0 || e.vy !== 0)) {
        e.y += e.vy;
        e.vy -= 0.78;
        if (e.y <= 0) {
          e.y = 0;
          e.vy = 0;
        }
      }

      if (e.state === "ko") {
        e.x += e.vx;
        e.vx *= 0.85;
        if (e.isParagliding) e.y = Math.max(0, e.y - 2.4);
        e.stateTimer--;
        e.blinkHide = e.stateTimer < 24 && Math.floor(e.stateTimer / 3) % 2 === 0;

        if (e.stateTimer <= 0) {
          if (e.isParagliding) {
            const paraCash = Math.round(45 * (1 + ((e.level || 1) - 1) * 0.65));
            p.chf += paraCash;
            audio.sfxCoin();
            addFloatText(`+CHF ${paraCash}`, e.x - game.camX, e.z - 95, "#4ade80");
          } else {
            dropCoins(e.x, e.z, e.coins[0], e.coins[1], e.inWater);
          }

          gainCombatXP(e.xp || 22);

          const bountyMult = 1 + Math.max(0, p.level - 3) * 0.15;
          if (e.isAirportCriminal && zone.airportCode && ["ZRH", "BSL", "GVA"].includes(zone.airportCode)) {
            game.caughtAirports.add(zone.airportCode);
            const bAmt = Math.round(450 * bountyMult);
            p.chf += bAmt;
            audio.sfxBountyArrest();
            addFloatText(`🚨 ${zone.airportCode} FUGITIVE BOUNTY! +CHF ${bAmt}!`, p.x - game.camX, p.z - 140, "#fde047");
          }

          // Asia-Pacific Station Chief Defeated (Mission 6: Seoul / Singapore / Shanghai / Tokyo / Sydney)!
          if (e.isAirportCriminal && zone.apacBossId) {
            game.story.apacCleared.add(zone.apacBossId);
            const cAmt = Math.round(1250 * bountyMult);
            p.chf += cAmt;
            audio.sfxBountyArrest();
            addFloatText(`★ ${zone.apacBossId} CHIEF DEFEATED! +CHF ${cAmt}! ★`, p.x - game.camX, p.z - 140, "#4ade80");
            if (game.story.chapter === 6 && game.story.seoulDone && game.story.singaporeDone && game.story.apacCleared.size >= 2) {
              setTimeout(() => checkAdvanceChapter6(), 900);
            }
          }

          const wasBoss = e.type === "boss";
          game.enemies.splice(i, 1);

          // Check if Prime Tower Floor was just cleared -> Unlock Elevator with a DING!
          if (zone.isPrimeTower && game.enemies.length === 0) {
            game.clearedPrimeFloors.add(game.zoneIndex);
            audio.sfxElevatorDing();
            addFloatText("🛗 DING! FLOOR CLEAR — ELEVATOR UNLOCKED!", p.x - game.camX, p.z - 145, "#4ade80");
          }

          if (wasBoss) {
            game.bossDefeated = true;
            game.story.chapter = 8;
            audio.sfxVictory();
            addBubble("AMBASSADOR KELLER IS RESCUED!!", p, 140);
            setTimeout(() => {
              if (game.bossDefeated) game.mode = "victory";
            }, 2200);
          }
        }
        continue;
      }

      if (e.state === "down" || e.state === "hurt") {
        const minX = e.isParagliding ? 800 : 90;
        e.x = Math.max(minX, Math.min(zone.width - 90, e.x + e.vx));
        e.vx *= 0.82;
        e.stateTimer--;
        if (e.stateTimer <= 0) e.state = "idle";
        continue;
      }

      // WC3 ENTANGLING ROOTS (缠绕): Rooted enemies are immobilized & take Nature DoT!
      if (e.rootTimer > 0) {
        e.rootTimer--;
        e.vx = 0;
        e.state = "idle";
        e.rootDotTick = (e.rootDotTick || 0) - 1;
        if (e.rootDotTick <= 0) {
          e.rootDotTick = 45;
          const dotDmg = Math.round(8 + p.level * 2.5);
          damageEnemy(e, dotDmg, 0, false);
        }
        continue;
      }

      if (zone.hasSwimmableLake && e.inWater !== p.inWater) {
        e.state = "walk";
        e.x += e.facing * (e.speed * 0.45);
        if (e.x < 220) e.facing = 1;
        if (e.x > zone.width - 220) e.facing = -1;
        continue;
      }

      if (zone.isParaglideZone && e.isParagliding && !p.isParagliding) {
        e.state = "walk";
        e.x += e.facing * (e.speed * 0.65);
        e.y = 85 + Math.sin(performance.now() * 0.004 + e.id) * 14;
        if (e.x < 860) e.facing = 1;
        if (e.x > zone.width - 160) e.facing = -1;
        continue;
      }

      if (e.state === "punch" || e.state === "kick") {
        e.stateTimer--;
        if (e.stateTimer === 7) {
          const dx = (p.x - e.x) * e.facing;
          const dz = Math.abs(p.z - e.z);
          const dy = Math.abs(p.y - e.y);
          if (dx >= -10 && dx <= 68 && dz <= 38 && dy <= 55) {
            let hitDmg = e.damage;
            if ((e.mp || 0) >= 24) {
              e.mp -= 14;
              hitDmg = Math.round(hitDmg * 1.25);
            }
            damagePlayer(hitDmg, e.facing);
          }
        }
        if (e.stateTimer <= 0) {
          e.state = "idle";
          e.aiCooldown = 28 + Math.floor(Math.random() * 26);
        }
        continue;
      }

      const distToPlayer = Math.hypot(p.x - e.x, p.z - e.z);
      if (distToPlayer > 860) {
        e.state = "idle";
        continue;
      }

      e.facing = p.x >= e.x ? 1 : -1;
      if (e.aiCooldown > 0) e.aiCooldown--;

      if (attackersCount < 2 || e.type === "boss" || e.onSkis || e.isParagliding || e.isAirportCriminal) {
        attackersCount++;
        if (e.isParagliding) e.y += (p.y - e.y) * 0.08;
        const targetX = p.x - e.facing * 52;
        const dx = targetX - e.x;
        const dz = p.z - e.z;

        if (Math.abs(dx) <= 26 && Math.abs(dz) <= 26) {
          e.state = "idle";
          if (e.aiCooldown <= 0) {
            e.state = Math.random() < 0.35 ? "kick" : "punch";
            e.stateTimer = e.onSkis || e.isParagliding ? 12 : 15;
          }
        } else {
          e.state = "walk";
          e.x += Math.sign(dx) * Math.min(Math.abs(dx), e.speed);
          if (e.isParagliding) e.x = Math.max(820, e.x);
          let nextEZ = e.z + Math.sign(dz) * Math.min(Math.abs(dz), e.speed * 0.72);
          if (zone.hasSwimmableLake) {
            const wl = zone.waterZStart || 590;
            nextEZ = e.inWater ? Math.max(wl + 8, Math.min(Z_MAX, nextEZ)) : Math.max(Z_MIN, Math.min(wl - 8, nextEZ));
          } else {
            nextEZ = Math.max(Z_MIN, Math.min(Z_MAX, nextEZ));
          }
          e.z = nextEZ;
        }
      } else {
        if (Math.abs(p.x - e.x) < 155) {
          e.x -= e.facing * e.speed * 0.6;
          e.state = "walk";
        } else {
          e.state = "idle";
        }
      }
    }

    // Respawn straggler on non-Prime-Tower streets so player never runs out of CHF
    if (game.enemies.length === 0 && !zone.hasBoss && !zone.isPrimeTower && Math.random() < 0.009) {
      if (zone.isParaglideZone) {
        game.enemies.push(spawnEnemy("paraglider", 1600, 580, false));
      } else {
        const spawnSide = p.x > zone.width / 2 ? game.camX - 60 : game.camX + VIEW_W + 60;
        const clampedX = Math.max(180, Math.min(zone.width - 180, spawnSide));
        const gType = zone.gangTypes[Math.floor(Math.random() * zone.gangTypes.length)];
        game.enemies.push(spawnEnemy(gType, clampedX, 550, false));
      }
    }

    for (let i = game.coins.length - 1; i >= 0; i--) {
      const c = game.coins[i];
      if (c.y > 0 || c.vy !== 0) {
        c.x += c.vx;
        c.y += c.vy;
        c.vy -= 0.68;
        if (c.y <= 0) {
          c.y = 0;
          c.vy = 0;
          c.vx = 0;
        }
      }
      if (c.y < 26 && Math.abs(p.x - c.x) < 48 && Math.abs(p.z - c.z) < 40) {
        p.chf += c.value;
        audio.sfxCoin();
        addFloatText(`+CHF ${c.value}`, c.x - game.camX, c.z - 52, "#4ade80");
        game.coins.splice(i, 1);
      }
    }

    for (let i = game.particles.length - 1; i >= 0; i--) {
      const pt = game.particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (--pt.timer <= 0) game.particles.splice(i, 1);
    }
    for (let i = game.bubbles.length - 1; i >= 0; i--) {
      if (--game.bubbles[i].timer <= 0) game.bubbles.splice(i, 1);
    }
    for (let i = game.floatTexts.length - 1; i >= 0; i--) {
      const ft = game.floatTexts[i];
      ft.y += ft.vy;
      if (--ft.timer <= 0) game.floatTexts.splice(i, 1);
    }
  }

  // --- HUD WITH LIVE MISSION IMPOSSIBLE TRACKER! ---
  function drawHUD() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];

    drawRect(ctx, 0, 0, VIEW_W, 64, "rgba(9, 13, 22, 0.93)");
    drawRect(ctx, 0, 64, VIEW_W, 2, "#334155");

    // 1. Skill Level Pill
    drawRoundedBox(ctx, 10, 10, 88, 44, 8, p.demonTimer > 0 ? "#581c87" : "#1e3a8a", p.demonTimer > 0 ? "#4ade80" : "#fde047", 2);
    drawCrispText(ctx, `LV.${p.level}`, 54, 32, { size: 18.5, align: "center", color: "#fde047" });
    drawRect(ctx, 18, 42, 72, 6, "#090d16");
    drawRect(ctx, 18, 42, Math.round(72 * Math.min(1, p.xp / p.xpNext)), 6, "#38bdf8");

    // 2. Dual Stacked HP (Stamina) & MP (Mana) Bars!
    drawRoundedBox(ctx, 106, 9, 162, 20, 5, "#1e293b", "#475569", 1.5);
    const hpRatio = Math.max(0, p.hp / p.maxHp);
    const barCol = hpRatio > 0.5 ? "#22c55e" : hpRatio > 0.25 ? "#eab308" : "#ef4444";
    if (hpRatio > 0) drawRoundedBox(ctx, 108, 11, Math.max(6, Math.round(158 * hpRatio)), 16, 4, barCol);
    drawCrispText(ctx, `HP ${p.hp}/${p.maxHp}`, 274, 24, { size: 13, color: "#f8fafc", family: FONT_MONO });

    drawRoundedBox(ctx, 106, 34, 162, 20, 5, "#0f172a", "#0284c7", 1.5);
    const mpRatio = Math.max(0, (p.mp || 0) / Math.max(1, p.maxMp || 65));
    if (mpRatio > 0) drawRoundedBox(ctx, 108, 36, Math.max(6, Math.round(158 * mpRatio)), 16, 4, "#0284c7");
    drawCrispText(ctx, `MP ${p.mp}/${p.maxMp}`, 274, 49, { size: 13, color: "#7dd3fc", family: FONT_MONO });

    // 3. CHF Wallet (+ Pocket [U] Badge)
    drawRoundedBox(ctx, 376, 10, 134, 44, 8, "#162033", "#22c55e", 1.5);
    drawCrispText(ctx, `CHF ${p.chf}`, 443, 33, { size: 17.5, align: "center", color: "#4ade80", family: FONT_MONO });
    drawCrispText(
      ctx,
      p.bag ? `[U] POCKET READY` : p.weapon ? `WPN: ${WEAPON_TYPES[p.weapon].name.split(" ")[0]}` : "WALLET",
      443,
      49,
      { size: 10.5, align: "center", color: p.bag ? "#fde047" : "#94a3b8", outline: null }
    );

    // 4. WARCRAFT III 4-SLOT HERO ABILITY BAR ([1] 抽魔法, [2] 闪避, [3] 缠绕, [4] 6级变身大招)!
    HERO_SKILLS.forEach((sk, idx) => {
      const sx = 520 + idx * 114;
      const unlocked = p.level >= sk.unlockLv;
      const cd = p.skillCds[sk.id] || 0;
      const enoughMp = p.mp >= sk.mpCost;
      const isDemonActive = sk.id === "metamorphosis" && p.demonTimer > 0;

      const bg = !unlocked
        ? "#0f172a"
        : isDemonActive
        ? "#581c87"
        : cd > 0 || !enoughMp
        ? "#1e293b"
        : "#172554";
      const border = !unlocked
        ? "#334155"
        : isDemonActive
        ? "#4ade80"
        : cd > 0
        ? "#64748b"
        : enoughMp
        ? sk.color
        : "#0284c7";

      drawRoundedBox(ctx, sx, 9, 108, 46, 8, bg, border, isDemonActive ? 2.5 : 2);
      drawCrispText(ctx, sk.short, sx + 54, 27, {
        size: 13.5,
        align: "center",
        color: !unlocked ? "#64748b" : isDemonActive ? "#4ade80" : "#ffffff",
        outline: null
      });

      let subLabel = `${sk.mpCost} MP`;
      let subCol = enoughMp ? "#7dd3fc" : "#f87171";
      if (!unlocked) {
        subLabel = `🔒 LV.${sk.unlockLv}`;
        subCol = "#64748b";
      } else if (isDemonActive) {
        subLabel = `😈 ${Math.ceil(p.demonTimer / 60)}s`;
        subCol = "#fde047";
      } else if (cd > 0) {
        subLabel = `CD ${(cd / 60).toFixed(1)}s`;
        subCol = "#cbd5e1";
      }
      drawCrispText(ctx, subLabel, sx + 54, 46, {
        size: 11.5,
        align: "center",
        family: FONT_MONO,
        color: subCol,
        outline: null
      });
    });

    // 5. Location + Country Flag + Street Minimap
    if (window.ZCR.drawCountryFlag && window.ZCR.getZoneCountryCode) {
      window.ZCR.drawCountryFlag(ctx, window.ZCR.getZoneCountryCode(zone), VIEW_W - 44, 7, 21);
    }
    drawCrispText(ctx, `${zone.shortName}`, VIEW_W - 52, 24, { size: 15, align: "right", color: "#fde047" });
    const mapX = VIEW_W - 284;
    const mapW = 266;
    drawRoundedBox(ctx, mapX, 34, mapW, 14, 7, "#1e293b", "#64748b", 1.5);
    for (const d of zone.doors) drawRect(ctx, mapX + (d.x / zone.width) * mapW - 2, 36, 4, 10, "#facc15");
    for (const s of zone.transitStops) drawRect(ctx, mapX + (s.x / zone.width) * mapW - 2, 36, 4, 10, "#38bdf8");
    const dotX = mapX + Math.max(6, Math.min(mapW - 6, (p.x / zone.width) * mapW));
    ctx.beginPath();
    ctx.arc(dotX, 41, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#ef4444";
    ctx.fill();

    // LIVE MISSION OBJECTIVE STRIP RIGHT UNDER HUD!
    if (!game.bossDefeated) {
      const m = getCurrentMission(game.story);
      const hintStr = m.hudHint({
        zoneIndex: game.zoneIndex,
        foxStep: game.story.foxStep,
        learnedSwiss: p.learnedSwiss,
        munichDone: game.story.munichDone,
        canadaDone: game.story.canadaDone,
        seoulDone: game.story.seoulDone,
        singaporeDone: game.story.singaporeDone,
        apacCleared: game.story.apacCleared
      });
      drawRect(ctx, 0, 66, VIEW_W, 28, "rgba(15, 23, 42, 0.86)");
      drawCrispText(ctx, `🎯 ${hintStr}`, VIEW_W / 2, 85, {
        size: 14.5,
        align: "center",
        color: game.story.chapter >= 5 ? "#fca5a5" : "#fde047",
        outline: null
      });
    }

    const boss = game.enemies.find((e) => e.type === "boss" && e.hp > 0);
    if (boss) {
      drawRoundedBox(ctx, 320, 100, 640, 38, 10, "#090d16", "#facc15", 2.5);
      drawRoundedBox(ctx, 326, 106, 628, 26, 6, "#450a0a");
      const bw = Math.max(6, Math.round(624 * (boss.hp / boss.maxHp)));
      drawRoundedBox(ctx, 328, 108, bw, 22, 5, "#dc2626");
      drawCrispText(ctx, `LV.${boss.level} BOSS: BIG UELI — DEFEAT HIM TO RESCUE AMBASSADOR KELLER!`, 640, 125, {
        size: 15,
        align: "center",
        color: "#fef08a"
      });
    }
  }

  function drawSpeechBubbles() {
    for (const b of game.bubbles) {
      const sx = b.x - game.camX;
      const sy = b.z - 122;
      if (sx < -150 || sx > VIEW_W + 150) continue;
      ctx.font = `700 16px ${window.ZCR.FONT_UI}`;
      const w = Math.max(90, ctx.measureText(b.text).width + 28);
      const bx = Math.max(12, Math.min(VIEW_W - w - 12, sx - w / 2));
      drawRoundedBox(ctx, bx, sy - 28, w, 34, 10, b.isKO ? "#fef08a" : "#ffffff", "#090d16", 2.5);
      drawCrispText(ctx, b.text, bx + w / 2, sy - 5, {
        size: 16,
        align: "center",
        color: b.isKO ? "#991b1b" : "#0f172a",
        outline: null
      });
    }
  }

  function drawStoryNPC(npc, time) {
    const sx = npc.x - game.camX;
    if (sx < -120 || sx > VIEW_W + 120) return;
    drawFighter(
      ctx,
      {
        x: npc.x,
        z: npc.z,
        y: 0,
        facing: game.player.x < npc.x ? -1 : 1,
        state: "idle",
        isPlayer: false,
        shirt: npc.shirt,
        pants: npc.pants,
        skin: npc.skin,
        hair: npc.hair,
        style: npc.style,
        hp: 0
      },
      game.camX,
      time
    );

    const bob = Math.sin(time * 0.008) * 5;
    drawRoundedBox(ctx, sx - 110, npc.z - 148 + bob, 220, 42, 10, "#facc15", "#090d16", 3);
    drawCrispText(ctx, `! ${npc.name}`, sx, npc.z - 129 + bob, {
      size: 14,
      align: "center",
      color: "#090d16",
      outline: null
    });
    drawCrispText(ctx, npc.role, sx, npc.z - 112 + bob, {
      size: 12.5,
      align: "center",
      color: "#991b1b",
      outline: null
    });
  }

  function drawStreetScene(time) {
    const zone = ZONES[game.zoneIndex];
    const nearDoor = findNearbyDoor();
    const nearTransit = findNearbyTransitStop();
    const nearFountain = findNearbyFountain();
    const storyNPC = getZoneStoryNPC(game.zoneIndex, game.story, game.bossDefeated);

    drawZoneWorld(ctx, zone, ZONES, game.camX, time, game.tram, nearDoor, nearTransit, nearFountain, game.player);

    const renderables = [];

    for (const gw of game.groundWeapons) {
      renderables.push({
        z: gw.z,
        draw: () => {
          const sx = gw.x - game.camX;
          ctx.fillStyle = "rgba(0,0,0,0.32)";
          ctx.beginPath();
          ctx.ellipse(sx, gw.z - 2, 24, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          drawWeaponSprite(ctx, gw.type, sx, gw.z - 10, 0);
        }
      });
    }

    for (const c of game.coins) {
      renderables.push({ z: c.z, draw: () => drawCoin(ctx, c, game.camX, time) });
    }

    if (storyNPC) {
      renderables.push({ z: storyNPC.z, draw: () => drawStoryNPC(storyNPC, time) });
    }

    if (zone.hasBoss) {
      renderables.push({
        z: 552,
        draw: () =>
          drawCaptiveRoli(ctx, 1980, 552, game.camX, game.bossDefeated, time, game.story.chapter >= 5)
      });
    }

    for (const e of game.enemies) {
      renderables.push({ z: e.z, draw: () => drawFighter(ctx, e, game.camX, time, game.player.level) });
    }

    renderables.push({ z: game.player.z, draw: () => drawFighter(ctx, game.player, game.camX, time, game.player.level) });

    for (const tw of game.thrownWeapons) {
      renderables.push({ z: tw.z + 1, draw: () => drawWeaponSprite(ctx, tw.type, tw.x - game.camX, tw.z - tw.y, tw.angle) });
    }

    for (const orb of game.chaosOrbs) {
      renderables.push({
        z: orb.z + 2,
        draw: () => {
          const ox = orb.x - game.camX;
          const oy = orb.z - orb.y;
          ctx.beginPath();
          ctx.arc(ox, oy, 18, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(168, 85, 247, 0.78)";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(ox, oy, 10, 0, Math.PI * 2);
          ctx.fillStyle = "#4ade80";
          ctx.fill();
        }
      });
    }

    renderables.sort((a, b) => a.z - b.z);
    for (const r of renderables) r.draw();

    // Draw WC3 Mana Burn Fel Beams!
    for (const bm of game.spellBeams) {
      ctx.save();
      ctx.strokeStyle = bm.color;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(bm.x1 - game.camX, bm.y1);
      ctx.lineTo((bm.x1 + bm.x2) / 2 - game.camX, bm.y1 - 12);
      ctx.lineTo(bm.x2 - game.camX, bm.y2);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    for (const pt of game.particles) drawRoundedBox(ctx, pt.x - 3, pt.y - 3, 7, 7, 2, pt.color);
    drawSpeechBubbles();
    for (const ft of game.floatTexts) drawCrispText(ctx, ft.text, ft.x, ft.y, { size: 20, align: "center", color: ft.color });

    drawHUD();

    if (game.transitionAlpha > 0) {
      ctx.fillStyle = `rgba(5, 7, 12, ${game.transitionAlpha})`;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }
  }

  function drawStatsOverlay(time) {
    drawStreetScene(time);
    ctx.fillStyle = "rgba(9, 13, 22, 0.92)";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    drawRoundedBox(ctx, 64, 38, VIEW_W - 128, VIEW_H - 76, 16, "#0f172a", "#fde047", 3);
    drawSwissFlag(ctx, 96, 62, 42);
    drawCrispText(ctx, "AGENT DOSSIER: SKILL LEVEL, GEAR & GLOBAL CAMPAIGN", 156, 92, {
      size: 25,
      color: "#fde047"
    });

    const p = game.player;
    const statsList = [
      ["STORY CHAPTER", `MISSION ${Math.min(7, game.story.chapter)} / 7`],
      ["HERO LEVEL", `LV.${p.level} (${p.xp}/${p.xpNext} XP)`],
      ["STAMINA (HP)", `${p.hp} / ${p.maxHp}`],
      ["MANA (MP)", `${p.mp} / ${p.maxMp}`],
      ["WC3 SKILLS", `1:抽魔法 • 2:${p.level >= 2 ? "闪避✓" : "Lv2"} • 3:${p.level >= 4 ? "缠绕✓" : "Lv4"} • 4:${p.level >= 6 ? "变身✓" : "Lv6"}`],
      ["WALLET", `CHF ${p.chf}.00`],
      ["SWISSPASS", p.hasGA ? "GA CARD ✓" : p.hasHalbtax ? "HALBTAX ✓" : "NONE"],
      ["PACIFIC CHIEFS", `${game.story.apacCleared.size} / 2`]
    ];

    statsList.forEach(([label, val], idx) => {
      const sy = 148 + idx * 46;
      drawCrispText(ctx, label, 102, sy, { size: 17.5, color: "#cbd5e1" });
      drawCrispText(ctx, String(val), 505, sy, { size: 17.5, align: "right", color: "#4ade80", family: FONT_MONO });
    });

    drawCrispText(ctx, "7-CHAPTER GLOBAL CAMPAIGN (40 CITIES & STATIONS):", 545, 148, { size: 18.5, color: "#38bdf8" });
    const chList = [
      "1. 🦊 ZÜRICH FOXTRAIL: Stadelhofen -> Zoo (Tram 6) -> Uetliberg (S10)",
      "2. HALLENBAD OERLIKON (Learn Swiss!) -> INTERLAKEN (SBB IC61)",
      "3. PRIME TOWER: Fight Floor 1 -> 18 -> 35 Elevator & Clouds Café",
      "4. EUROPE: MUNICH (EuroCity) -> PARIS -> LONDON MI6 (Eurostar)",
      "5. NORTH AMERICA: TORONTO & VANCOUVER -> United SFO -> SILICON VALLEY",
      "6. ASIA: SEOUL Cyber-Chip + SINGAPORE Microfilm + 2 APAC Chiefs",
      "7. FINALE: Return to ETH Polyterrasse & Rescue Ambassador Keller!"
    ];
    chList.forEach((c, i) => {
      const done = game.story.chapter > i + 1;
      const curr = game.story.chapter === i + 1;
      drawCrispText(ctx, (done ? "✓ " : curr ? "► " : "  ") + c, 545, 184 + i * 35, {
        size: 14.5,
        weight: "600",
        color: done ? "#4ade80" : curr ? "#fde047" : "#94a3b8",
        outline: null
      });
    });

    drawCrispText(ctx, "TRAINING HUBS: Google Zürich • Oerlikon Boxing • Roche Basel • CERN • CSCS • Tokyo Dojo", 545, 455, {
      size: 14,
      color: "#7dd3fc",
      outline: null
    });

    drawCrispText(ctx, "PRESS [TAB / ESC] TO RESUME   •   PRESS [B] FOR MISSION BRIEFING", VIEW_W / 2, 648, {
      size: 17.5,
      align: "center",
      color: "#fde047"
    });
  }

  function drawTitleScreen(time) {
    const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    grad.addColorStop(0, "#090d16");
    grad.addColorStop(0.55, "#991b1b");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    drawSwissFlag(ctx, 74, 42, 64);
    drawCrispText(ctx, "LIMMAT CITY RANSOM", 156, 94, { size: 52, color: "#fde047", outlineWidth: 7 });
    drawCrispText(ctx, "OPERATION EDELWEISS", 805, 92, { size: 28, color: "#ffffff", outlineWidth: 5 });
    drawCrispText(
      ctx,
      "ZÜRICH FOXTRAIL • HALLENBAD OERLIKON • INTERLAKEN • MUNICH • LONDON • TORONTO/VANCOUVER • SEOUL • SINGAPORE",
      640,
      138,
      { size: 14.5, align: "center", color: "#f8fafc" }
    );

    drawRoundedBox(ctx, 76, 168, 865, 315, 16, "rgba(15, 23, 42, 0.94)", "#facc15", 3);
    drawCrispText(ctx, "=== TOP SECRET: SWISS & WORLD MISSION CAMPAIGN ===", 508, 206, {
      size: 21.5,
      align: "center",
      color: "#fde047"
    });

    const lines = [
      "1. 🦊 ZÜRICH FOXTRAIL + Learn 'Schwiizerdütsch' at HALLENBAD OERLIKON for INTERLAKEN!",
      "2. RAID PRIME TOWER via Glass Elevators, then ride EuroCity to MUNICH & Eurostar to LONDON!",
      "3. TRACK KIDNAPPERS across TORONTO & VANCOUVER -> United SFO -> SILICON VALLEY!",
      "4. CRACK SEOUL Cyber-Chip & SINGAPORE Merlion Microfilm (+ Shanghai / Tokyo / Sydney)!",
      "5. LOCAL LANGUAGE VOICE-OVERS, National Flags, Swisslos & Dynamic High-Level Enemies!"
    ];
    lines.forEach((line, idx) => {
      drawCrispText(ctx, line, 100, 246 + idx * 40, { size: 17, weight: "600", color: "#f1f5f9" });
    });

    drawFighter(
      ctx,
      {
        x: 1065,
        z: 575,
        y: 0,
        facing: -1,
        state: Math.floor(time / 600) % 2 === 0 ? "punch" : "idle",
        isPlayer: true,
        shirt: "#dc2626",
        pants: "#1d4ed8",
        skin: "#f4c29f",
        hair: "#291d18",
        scale: 1.5,
        stoneHandsFx: Math.floor(time / 600) % 2 === 0
      },
      0,
      time
    );

    if (Math.floor(time / 450) % 2 === 0) {
      drawRoundedBox(ctx, 240, 565, 800, 62, 14, "#16a34a", "#ffffff", 3);
      drawCrispText(ctx, "CLICK OR PRESS [ENTER / SPACE / J] TO ACCEPT YOUR MISSION!", 640, 604, {
        size: 22,
        align: "center",
        color: "#ffffff"
      });
    }
  }

  function drawVictoryScreen(time) {
    drawStreetScene(time);
    ctx.fillStyle = "rgba(9, 13, 22, 0.9)";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    drawRoundedBox(ctx, 140, 86, VIEW_W - 280, 548, 18, "#0f172a", "#fde047", 4);
    drawSwissFlag(ctx, 608, 114, 64);
    drawCrispText(ctx, "MISSION ACCOMPLISHED! AMBASSADOR RESCUED!", 640, 220, {
      size: 31,
      align: "center",
      color: "#fde047"
    });

    const lines = [
      `Final Secret Agent Rank: SKILL LEVEL ${game.player.level}`,
      `Global Cities Visited: ${Array.from(game.visitedCities).join(" • ")}`,
      "",
      "From Zürich HB & Prime Tower's 35th Floor to Paris, Silicon Valley,",
      "Asia-Pacific, and back to ETH Polyterrasse — Ambassador Keller is free!"
    ];
    lines.forEach((l, i) => {
      drawCrispText(ctx, l, 640, 286 + i * 40, { size: 19, weight: "600", align: "center", color: "#f8fafc" });
    });

    drawCrispText(ctx, "[J / ENTER] FREE-ROAM THE GLOBE   •   [R] NEW CAMPAIGN", 640, 568, {
      size: 19,
      align: "center",
      color: "#4ade80"
    });
  }

  // --- MAIN LOOP ---
  let lastStep = performance.now();
  const STEP_MS = 1000 / 60;
  let accumulator = 0;

  function tick() {
    if (justPressed["KeyM"]) {
      const muted = audio.toggleMute();
      btnMute.textContent = muted ? "SOUND: OFF [M]" : "SOUND: ON [M]";
    }

    if (game.mode === "title") {
      if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
        startNewGame();
      }
    } else if (game.mode === "dossier") {
      if (
        justPressed["Enter"] ||
        justPressed["Space"] ||
        justPressed["KeyB"] ||
        justPressed["KeyJ"] ||
        justPressed["KeyE"] ||
        justPressed["Escape"]
      ) {
        game.mode = "street";
        btnMission.classList.remove("active");
        audio.sfxCursor();
      }
    } else if (game.mode === "street") {
      updateStreet();
    } else if (game.mode === "shop") {
      updateShop();
    } else if (game.mode === "transit_menu") {
      updateTransitMenu();
    } else if (game.mode === "transit_ride") {
      updateTransitRide();
    } else if (game.mode === "elevator_ride") {
      updateElevatorRide();
    } else if (game.mode === "stats") {
      if (justPressed["Tab"] || justPressed["KeyI"] || justPressed["Escape"] || justPressed["KeyK"] || justPressed["KeyX"]) {
        game.mode = "street";
        btnStats.classList.remove("active");
        audio.sfxCursor();
      }
    } else if (game.mode === "victory") {
      if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"]) {
        game.mode = "street";
        audio.playMusic("street");
      } else if (justPressed["KeyR"]) {
        startNewGame();
      }
    }

    for (const k in justPressed) delete justPressed[k];
  }

  function render(now) {
    syncRetinaResolution();
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);

    if (game.mode === "title") drawTitleScreen(now);
    else if (game.mode === "dossier") {
      drawStreetScene(now);
      drawMissionDossierModal(ctx, game.story, game.player, game.caughtAirports);
    } else if (game.mode === "street") drawStreetScene(now);
    else if (game.mode === "shop") drawShopInterior(ctx, SHOPS[game.shopState.shopId], game.shopState, game.player, now, ZONES[game.zoneIndex]);
    else if (game.mode === "transit_menu") {
      drawStreetScene(now);
      drawTransitMenu(ctx, game.transitState, game.zoneIndex, game.player, game.caughtAirports);
    } else if (game.mode === "transit_ride") {
      drawTransitRideScene(ctx, game.transitRide, now);
    } else if (game.mode === "elevator_ride") {
      drawElevatorRideScene(ctx, game.elevatorRide, now);
    } else if (game.mode === "stats") {
      drawStatsOverlay(now);
    } else if (game.mode === "victory") {
      drawVictoryScreen(now);
    }
  }

  function loop(now) {
    const delta = Math.min(100, now - lastStep);
    lastStep = now;
    accumulator += delta;
    while (accumulator >= STEP_MS) {
      tick();
      accumulator -= STEP_MS;
    }
    render(now);
    requestAnimationFrame(loop);
  }

  window.ZCR.game = game;
  window.ZCR.enterShop = enterShop;
  window.ZCR.openTransitBoard = openTransitBoard;
  window.ZCR.startTransitJourney = startTransitJourney;
  window.ZCR.startElevatorRide = startElevatorRide;
  window.ZCR.loadZone = loadZone;
  window.ZCR.castHeroSkill = castHeroSkill;
  window.ZCR.computePlayerScaledDamage = computePlayerScaledDamage;

  requestAnimationFrame(loop);
})();
