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
    WC3_RACES,
    WC3_HEROES,
    getLang,
    setLang,
    cycleLang,
    t,
    locText,
    getHeroById,
    syncDOMLanguage,
    drawHeroSelectScreen,
    computeAltarReviveCost,
    drawAltarReviveScreen,
    ENEMY_TEMPLATES,
    KO_QUOTES,
    WATER_KO_QUOTES,
    SKI_KO_QUOTES,
    PARA_KO_QUOTES,
    TAUNT_QUOTES,
    FOXTRAIL_CLUES,
    getRouteTransportInfo,
    getReachableCityGroups,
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
  const btnLang = document.getElementById("btn-lang");
  const btnMission = document.getElementById("btn-mission");
  const btnTransit = document.getElementById("btn-transit");
  const btnStats = document.getElementById("btn-stats");
  const btnCrt = document.getElementById("btn-crt");
  const btnMute = document.getElementById("btn-mute");
  const screenWrapper = document.getElementById("screen-wrapper");

  syncDOMLanguage();

  if (btnLang) {
    btnLang.addEventListener("click", () => {
      cycleLang();
      audio.sfxCursor();
    });
  }

  btnCrt.addEventListener("click", () => {
    const active = screenWrapper.classList.toggle("crt");
    btnCrt.classList.toggle("active", active);
    btnCrt.textContent = active ? t("btnCrtOn") : t("btnCrtOff");
  });

  btnMute.addEventListener("click", () => {
    const muted = audio.toggleMute();
    btnMute.textContent = muted ? t("btnSoundOff") : t("btnSoundOn");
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

    // Language Switcher Pills on Title & Hero Select Screens (top-right x: 936..1240, y: 18..68)
    if ((game.mode === "title" || game.mode === "hero_select") && my >= 18 && my <= 68 && mx >= 936 && mx <= 1248) {
      const langIds = ["en", "zh", "de"];
      const lIdx = Math.min(2, Math.floor((mx - 936) / 104));
      setLang(langIds[lIdx]);
      audio.sfxCursor();
      return;
    }

    if (game.mode === "title") {
      openHeroSelectNewGame();
      return;
    }

    if (game.mode === "hero_select") {
      for (let col = 0; col < WC3_RACES.length; col++) {
        const cx = 24 + col * 216;
        if (mx >= cx && mx <= cx + 206) {
          const raceHeroes = WC3_HEROES.filter((h) => h.race === WC3_RACES[col].id);
          for (let row = 0; row < raceHeroes.length; row++) {
            const hy = 130 + row * 116;
            if (my >= hy && my <= hy + 106) {
              const gIdx = WC3_HEROES.indexOf(raceHeroes[row]);
              if (game.heroSelectIndex === gIdx) {
                confirmHeroSelection();
              } else {
                game.heroSelectIndex = gIdx;
                audio.sfxCursor();
              }
              return;
            }
          }
        }
      }
      if (my >= 600 && my <= 662) {
        confirmHeroSelection();
      }
      return;
    }

    if (game.mode === "altar_revive") {
      const cost = computeAltarReviveCost(game.player.level);
      if (game.player.chf >= cost && my >= 496 && my <= 558 && mx >= 230 && mx <= 1050) {
        payAltarRevive();
      } else if (game.player.chf < cost) {
        if (game.player.chf >= 10 && my >= 518 && my <= 558 && mx >= 230 && mx <= 1050) {
          playAltarSwisslos();
        } else if (my >= 566 && my <= 610 && mx >= 230 && mx <= 1050) {
          useAltarEmergencyBailout();
        }
      }
      if (my >= 626 && my <= 662) {
        openHeroSelectNewGame();
      }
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
      const activeSkills = (game.player && game.player.heroSkills) || HERO_SKILLS;
      if (my >= 9 && my <= 55) {
        for (let i = 0; i < activeSkills.length; i++) {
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
      if (my >= 90 && my <= 140) {
        if (mx >= 58 && mx <= 336) return buySwissPassCard("halbtax");
        if (mx >= 348 && mx <= 626) return buySwissPassCard("ga");
        if (mx >= 638 && mx <= 924) return toggleEasyRide();
        if (mx >= 936 && mx <= 1222) return buyTransitSwisslos();
      }

      if (mx >= 1006 && mx <= 1222 && my >= 644 && my <= 682) return closeTransitBoard();

      const reachableGroups = getReachableCityGroups(game.zoneIndex);
      if (reachableGroups.length === 0) return;

      const tabStep = Math.min(68, Math.floor(408 / reachableGroups.length));
      const tabH = tabStep - 6;
      for (let cIdx = 0; cIdx < reachableGroups.length; cIdx++) {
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

      const targetZ = cityZones[Math.min(ts.zoneRow, cityZones.length - 1)];
      if (targetZ) {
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
      }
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
    mode: "title", // title | hero_select | altar_revive | dossier | street | shop | transit_menu | transit_ride | elevator_ride | stats | victory
    heroSelectIndex: 12, // Default: Demon Hunter (index 12 in 16 WC3 Heroes)
    altarState: { message: "" },
    zoneIndex: 1,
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
    summons: [],
    enemyOrbs: [],
    coins: [],
    groundWeapons: [],
    thrownWeapons: [],
    chaosOrbs: [],
    spellBeams: [],
    particles: [],
    bubbles: [],
    floatTexts: []
  };

  function applyHeroToPlayer(p, heroId, resetResources = false) {
    const hero = getHeroById(heroId);
    p.heroId = hero.id;
    p.heroStyle = hero.style;
    p.heroNameObj = hero.name;
    p.name = locText(hero.name);
    p.shirt = hero.shirt;
    p.pants = hero.pants;
    p.skin = hero.skin;
    p.hair = hero.hair;
    p.accent = hero.accent;
    p.passive = hero.passive;
    p.heroSkills = hero.skills;

    const lvBonusHp = Math.max(0, p.level - 1) * 12;
    const lvBonusMp = Math.max(0, p.level - 1) * 18;
    const prevHpRatio = p.maxHp > 0 ? p.hp / p.maxHp : 1;
    const prevMpRatio = p.maxMp > 0 ? p.mp / p.maxMp : 1;

    p.maxHp = hero.baseHp + lvBonusHp;
    p.maxMp = hero.baseMp + lvBonusMp;
    p.hp = resetResources ? p.maxHp : Math.max(12, Math.round(p.maxHp * prevHpRatio));
    p.mp = resetResources ? p.maxMp : Math.max(10, Math.round(p.maxMp * prevMpRatio));
    p.ultTimer = 0;
    p.ultKind = null;
    p.demonTimer = 0;
    p.invulnShieldTimer = 0;
    p.windWalkTimer = 0;
    p.frostArmorTimer = 0;
    p.searingTimer = 0;
    p.roarTimer = 0;
    if (!p.skillCds) p.skillCds = {};
    for (const sk of hero.skills) {
      const k = sk.kind || sk.id;
      if (p.skillCds[k] === undefined) p.skillCds[k] = 0;
    }
  }

  function createPlayer(heroId = "demon_hunter") {
    const p = {
      isPlayer: true,
      name: "Demon Hunter",
      heroId,
      heroStyle: "demonhunter",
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
      hp: 94,
      maxHp: 94,
      mp: 72,
      maxMp: 72,
      mpRegenTick: 0,
      hpRegenTick: 0,
      skillCds: {},
      evasionBuffTimer: 0,
      invulnShieldTimer: 0,
      windWalkTimer: 0,
      frostArmorTimer: 0,
      searingTimer: 0,
      roarTimer: 0,
      demonTimer: 0,
      demonMaxTimer: 900,
      ultTimer: 0,
      ultMaxTimer: 780,
      ultKind: null,
      reincarnationCd: 0,
      stunTimer: 0,
      rootTimer: 0,
      slowTimer: 0,
      ccImmuneTimer: 0,
      chf: 65,
      shirt: "#3b0764",
      pants: "#1e1b4b",
      skin: "#d8b4fe",
      hair: "#1e1b4b",
      accent: "#4ade80",
      stats: { punch: 5, kick: 5, weapon: 6, throw: 5, agility: 7, defense: 5, strength: 5, will: 6 },
      skills: { stoneHands: false, dragonFeet: false, acroCircus: false, grandSlam: false },
      stoneHandsFx: false,
      dragonFeetFx: false,
      acroSpin: false,
      hitTargets: new Set()
    };
    applyHeroToPlayer(p, heroId, true);
    return p;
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
    const hSkills = p.heroSkills || HERO_SKILLS;
    let unlockMsg = `★ LV.${p.level} (+18 MAX MP)! ★`;
    if (prevLv < 6 && p.level >= 6 && hSkills[3]) {
      unlockMsg = `★ LV.${p.level}! [4] ${locText(hSkills[3].name)}! ★`;
    } else if (prevLv < 4 && p.level >= 4 && hSkills[2]) {
      unlockMsg = `★ LV.${p.level}! [3] ${locText(hSkills[2].name)}! ★`;
    } else if (prevLv < 2 && p.level >= 2 && hSkills[1]) {
      unlockMsg = `★ LV.${p.level}! [2] ${locText(hSkills[1].name)}! ★`;
    }
    addFloatText(unlockMsg, p.x - game.camX, p.z - p.y - 128, "#fde047");
  }

  function openHeroSelectNewGame() {
    audio.ensureContext();
    audio.sfxCursor();
    game.mode = "hero_select";
  }

  function confirmHeroSelection() {
    const chosen = WC3_HEROES[game.heroSelectIndex] || WC3_HEROES[12];
    startNewGame(chosen.id);
  }

  function updateHeroSelect() {
    // 4 columns (Human=0..3, Orc=4..7, Undead=8..11, NightElf=12..15)
    let col = Math.floor(game.heroSelectIndex / 4);
    let row = game.heroSelectIndex % 4;
    if (justPressed["ArrowLeft"] || justPressed["KeyA"]) {
      col = (col + 3) % 4;
      game.heroSelectIndex = col * 4 + row;
      audio.sfxCursor();
    }
    if (justPressed["ArrowRight"] || justPressed["KeyD"]) {
      col = (col + 1) % 4;
      game.heroSelectIndex = col * 4 + row;
      audio.sfxCursor();
    }
    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      row = (row + 3) % 4;
      game.heroSelectIndex = col * 4 + row;
      audio.sfxCursor();
    }
    if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      row = (row + 1) % 4;
      game.heroSelectIndex = col * 4 + row;
      audio.sfxCursor();
    }
    if (justPressed["KeyL"]) {
      cycleLang();
      audio.sfxCursor();
    }
    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
      confirmHeroSelection();
    }
  }

  // --- ALTAR OF HEROES RESURRECTION HANDLERS (LEVEL-SCALED CHF COST!) ---
  function payAltarRevive() {
    const p = game.player;
    const cost = computeAltarReviveCost(p.level);
    if (p.chf < cost) {
      audio.sfxError();
      game.altarState.message = t("altarBrokeWarn", { cost, short: cost - p.chf });
      return false;
    }
    p.chf -= cost;
    p.hp = p.maxHp;
    p.mp = p.maxMp;
    p.stunTimer = 0;
    p.rootTimer = 0;
    p.slowTimer = 0;
    p.invulnTimer = 110;
    game.mode = "street";
    audio.sfxMetamorphosis();
    addBubble(t("altarRevivedMsg", { cost }), p, 105);
    return true;
  }

  function playAltarSwisslos() {
    const p = game.player;
    if (p.chf < 10) {
      audio.sfxError();
      return;
    }
    p.chf -= 10;
    const res = rollSwisslosTicket("subito");
    p.chf += res.prize;
    if (res.prize > 0) audio.sfxMissionComplete();
    else audio.sfxCursor();
    game.altarState.message =
      res.prize > 0
        ? `🍀 SWISSLOS +CHF ${res.prize}! (${res.symbols.join(" | ")})`
        : `🍀 [${res.symbols.join(" | ")}] — CHF 0`;
  }

  function useAltarEmergencyBailout() {
    const p = game.player;
    p.chf = 0;
    p.xp = Math.floor(p.xp * 0.5);
    p.hp = Math.max(25, Math.round(p.maxHp * 0.55));
    p.mp = Math.max(20, Math.round(p.maxMp * 0.5));
    p.stunTimer = 0;
    p.rootTimer = 0;
    p.slowTimer = 0;
    p.invulnTimer = 110;
    loadZone(1, 420); // Emergency bailout back to Bahnhofstrasse!
    game.mode = "street";
    audio.sfxDoor();
    addBubble(t("altarBailoutMsg"), p, 110);
  }

  function updateAltarRevive() {
    const p = game.player;
    const cost = computeAltarReviveCost(p.level);
    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
      payAltarRevive();
    } else if (justPressed["KeyL"] && p.chf < cost && p.chf >= 10) {
      playAltarSwisslos();
    } else if (justPressed["KeyB"] && p.chf < cost) {
      useAltarEmergencyBailout();
    } else if (justPressed["KeyR"]) {
      openHeroSelectNewGame();
    }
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

  function startNewGame(heroId) {
    audio.ensureContext();
    const chosenHero = heroId || (WC3_HEROES[game.heroSelectIndex] && WC3_HEROES[game.heroSelectIndex].id) || "demon_hunter";
    game.player = createPlayer(chosenHero);
    game.bossDefeated = false;
    game.story = createStoryState();
    game.visitedCities = new Set(["ZÜRICH"]);
    game.caughtAirports = new Set();
    game.clearedPrimeFloors = new Set();
    // Start right on ZÜRICH BAHNHOFSTRASSE (Zone 1) next to Ambassador Keller & Paradeplatz!
    loadZone(1, 420);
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

    // Assign Warcraft III Hero Abilities to Enemies based on Type & Level!
    let enemySkills = ["storm_bolt"];
    let skillBadge = "⚡";
    if (tpl.type === "boss") {
      enemySkills = ["shockwave", "mana_burn", "storm_bolt", "healing_wave", "bladestorm", "avatar"];
      skillBadge = "👑";
    } else if (tpl.isAirportCriminal) {
      enemySkills = scaledLv >= 4 ? ["wind_walk", "shockwave", "bladestorm"] : ["wind_walk", "shockwave"];
      skillBadge = "🌪️";
    } else if (templateKey === "suit" || templateKey === "diver") {
      enemySkills = scaledLv >= 3 ? ["mana_burn", "frost_nova"] : ["mana_burn"];
      skillBadge = "🔥";
    } else if (templateKey === "punk" || templateKey === "paraglider") {
      enemySkills = scaledLv >= 3 ? ["entangle", "healing_wave", "chain_lightning"] : ["entangle", "healing_wave"];
      skillBadge = "🌿";
    } else {
      enemySkills = scaledLv >= 3 ? ["storm_bolt", "shockwave"] : ["storm_bolt"];
      skillBadge = "⚡";
    }

    return {
      id: uidCounter++,
      isPlayer: false,
      type: tpl.type,
      name: tpl.name,
      level: scaledLv,
      xp: scaledXp,
      isAirportCriminal: Boolean(tpl.isAirportCriminal),
      enemySkills,
      skillBadge,
      skillCd: 55 + Math.floor(Math.random() * 55),
      mpRegenTick: 0,
      enemyAvatarTimer: 0,
      enemyBladestormTimer: 0,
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
      stunTimer: 0,
      hexTimer: 0,
      sleepTimer: 0,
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
    game.summons = [];
    game.enemyOrbs = [];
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

  // --- SIMPLIFIED, CONTEXT-AWARE TRANSPORT BOARD (ONLY REACHABLE DESTINATIONS!) ---
  function getZonesInSelectedGroup() {
    const reachableGroups = getReachableCityGroups(game.zoneIndex);
    if (reachableGroups.length === 0) return [];
    const group = reachableGroups[Math.min(game.transitState.cityTab || 0, reachableGroups.length - 1)];
    return group ? group.zones : [];
  }

  function syncValidTransitMode() {
    const ts = game.transitState;
    const cityZones = getZonesInSelectedGroup();
    if (cityZones.length === 0) return;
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

    const reachableGroups = getReachableCityGroups(game.zoneIndex);

    // Smart auto-focus on the current Foxtrail / Mission target IF reachable from here!
    let focusZoneId = targetZoneOverride;
    if (focusZoneId === null) {
      const chap = game.story.chapter;
      if (chap === 1) {
        if (game.story.foxStep === 0) focusZoneId = 28; // Stadelhofen
        else if (game.story.foxStep === 1) focusZoneId = 29; // Zoo Zürich
        else focusZoneId = game.zoneIndex === 0 ? 30 : 0; // HB -> Uetliberg!
      } else if (chap === 2) {
        focusZoneId = game.player.learnedSwiss ? 34 : 33; // Hallenbad Oerlikon -> Interlaken Ost
      } else if (chap === 3) {
        focusZoneId = 18; // Prime Tower Fl.1
      } else if (chap === 4) {
        focusZoneId = game.story.munichDone ? 36 : 35; // Munich -> London
      } else if (chap === 5) {
        focusZoneId = !game.story.canadaDone ? 38 : game.zoneIndex === 22 ? 23 : 22;
      } else if (chap === 6) {
        focusZoneId = !game.story.seoulDone ? 39 : 25;
      } else {
        focusZoneId = 5; // ETH Polyterrasse
      }
    }

    let cityTab = 0;
    let zoneRow = 0;
    for (let gIdx = 0; gIdx < reachableGroups.length; gIdx++) {
      const rIdx = reachableGroups[gIdx].zones.findIndex((z) => z.id === focusZoneId);
      if (rIdx >= 0) {
        cityTab = gIdx;
        zoneRow = rIdx;
        break;
      }
    }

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
    const reachableGroups = getReachableCityGroups(game.zoneIndex);
    const cityZones = getZonesInSelectedGroup();

    if (justPressed["KeyH"]) return buySwissPassCard("halbtax");
    if (justPressed["KeyG"]) return buySwissPassCard("ga");
    if (justPressed["KeyR"]) return toggleEasyRide();
    if (justPressed["KeyL"]) return buyTransitSwisslos();

    if (justPressed["Escape"] || justPressed["KeyK"] || justPressed["KeyX"] || justPressed["KeyT"]) {
      closeTransitBoard();
      return;
    }

    if (reachableGroups.length === 0 || cityZones.length === 0) return;

    if (justPressed["ArrowLeft"] || justPressed["KeyA"]) {
      ts.cityTab = (ts.cityTab - 1 + reachableGroups.length) % reachableGroups.length;
      ts.zoneRow = 0;
      ts.message = "";
      syncValidTransitMode();
      audio.sfxCursor();
    }
    if (justPressed["ArrowRight"] || justPressed["KeyD"]) {
      ts.cityTab = (ts.cityTab + 1) % reachableGroups.length;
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

  function spawnHeroSummon(kind, count = 1, duration = 560) {
    const p = game.player;
    for (let i = 0; i < count; i++) {
      game.summons.push({
        id: uidCounter++,
        kind,
        x: p.x + p.facing * (48 + i * 36),
        z: Math.max(Z_MIN + 14, Math.min(Z_MAX - 14, p.z + (i % 2 === 0 ? -20 : 22))),
        y: kind === "phoenix" ? 96 : 0,
        facing: p.facing,
        atkCd: 12 + i * 10,
        timer: duration
      });
    }
  }

  // --- ALL 16 WARCRAFT III HEROES × 4 ABILITIES = 64 SPELLS & LV.6 ULTIMATES! ---
  function castHeroSkill(slotIdx) {
    const p = game.player;
    const hSkills = p.heroSkills || HERO_SKILLS;
    const sk = hSkills[slotIdx];
    if (!sk || game.mode !== "street") return;

    const skKey = sk.kind || sk.id;
    const skName = locText(sk.name);

    if (p.level < sk.unlockLv) {
      audio.sfxError();
      addFloatText(`🔒 ${t("hudUnlockAt", { lv: sk.unlockLv })} (${skName})`, p.x - game.camX, p.z - p.y - 115, "#fca5a5");
      return;
    }

    if ((p.skillCds[skKey] || 0) > 0) {
      audio.sfxError();
      const secs = ((p.skillCds[skKey] || 0) / 60).toFixed(1);
      addFloatText(`${skName} — ${t("hudSkillCd", { sec: secs })}`, p.x - game.camX, p.z - p.y - 115, "#fca5a5");
      return;
    }

    if (p.mp < sk.mpCost) {
      audio.sfxError();
      addFloatText(t("hudNeedMp", { mp: sk.mpCost }), p.x - game.camX, p.z - p.y - 115, "#7dd3fc");
      return;
    }

    p.mp -= sk.mpCost;
    p.skillCds[skKey] = sk.cdTicks;
    const zone = ZONES[game.zoneIndex];
    const sx = p.x - game.camX;
    const sy = p.z - p.y - 54;
    const spellPower = 26 + p.level * 7 + Math.round((p.stats.punch + p.stats.kick) * 0.45);

    const hitEnemiesInBox = (minDx, maxDx, maxDz, dmg, knock, extraFn) => {
      let count = 0;
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        const dx = (e.x - p.x) * p.facing;
        const dz = Math.abs(e.z - p.z);
        if (dx >= minDx && dx <= maxDx && dz <= maxDz) {
          count++;
          if (extraFn) extraFn(e);
          if (dmg > 0) damageEnemy(e, computePlayerScaledDamage(dmg, e), knock, dmg >= 28);
        }
      }
      return count;
    };

    const clampDashX = (deltaX) => {
      const minX = zone.isParaglideZone && p.isParagliding ? zone.cliffLaunchX + 20 : 52;
      p.x = Math.max(minX, Math.min(zone.width - 52, p.x + deltaX));
    };

    // ==================== 1. HUMAN ALLIANCE ====================
    if (skKey === "holy_light") {
      audio.sfxBuyEat();
      p.hp = Math.min(p.maxHp, p.hp + 45 + p.level * 4);
      addHitSparks(sx, sy, "#fde047", 14);
      hitEnemiesInBox(-60, 220, 80, spellPower * 0.85, p.facing * 9);
      addFloatText(`✨ ${skName} (+HP)!`, sx, sy - 58, "#fde047");
    } else if (skKey === "divine_shield") {
      audio.sfxLevelUp();
      p.invulnShieldTimer = 270;
      p.invulnTimer = Math.max(p.invulnTimer, 270);
      addHitSparks(sx, sy, "#fde047", 16);
      addFloatText(`🛡️ ${skName}!`, sx, sy - 58, "#fde047");
    } else if (skKey === "holy_slam" || skKey === "thunder_clap" || skKey === "bash_strike") {
      audio.sfxHeavyHit();
      p.state = "punch";
      p.stateTimer = 15;
      addHitSparks(sx, p.z - 10, sk.color, 16);
      hitEnemiesInBox(-150, 190, 95, spellPower, p.facing * 12, (e) => {
        if (skKey === "bash_strike") e.stunTimer = Math.max(e.stunTimer || 0, 150);
      });
      addFloatText(`⚡ ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "ult_resurrection") {
      audio.sfxMetamorphosis();
      p.hp = p.maxHp;
      p.ultKind = "ult_resurrection";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      p.invulnShieldTimer = 240;
      hitEnemiesInBox(-360, 360, 140, spellPower * 1.4, p.facing * 14);
      addBubble(`✨ ${skName}!!`, p, 95);
    } else if (skKey === "blizzard" || skKey === "flame_strike") {
      audio.sfxChaosFireball();
      const col = skKey === "blizzard" ? "#38bdf8" : "#ef4444";
      for (let k = 0; k < 5; k++) {
        addHitSparks(sx + p.facing * (70 + k * 45), p.z - 25, col, 8);
      }
      hitEnemiesInBox(-20, 330, 95, spellPower * 1.15, p.facing * 10);
      addFloatText(`${skKey === "blizzard" ? "❄️" : "🔥"} ${skName}!`, sx, sy - 58, col);
    } else if (skKey === "summon_water") {
      audio.sfxSplash();
      spawnHeroSummon("water_elemental", 1, 600);
      addFloatText(`🌊 ${skName}!`, sx, sy - 58, "#38bdf8");
    } else if (skKey === "brilliance_nova" || skKey === "frost_nova") {
      audio.sfxManaBurn();
      addHitSparks(sx, sy, "#38bdf8", 18);
      hitEnemiesInBox(-170, 230, 105, spellPower, p.facing * 10, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 75);
      });
      addFloatText(`❄️ ${skName}!`, sx, sy - 58, "#7dd3fc");
    } else if (skKey === "ult_archmage") {
      audio.sfxMetamorphosis();
      clampDashX(p.facing * 180);
      p.ultKind = "ult_archmage";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`☄️ ${skName}!!`, p, 95);
    } else if (skKey === "storm_bolt") {
      audio.sfxHeavyHit();
      p.state = "punch";
      p.stateTimer = 14;
      game.spellBeams.push({ x1: p.x + p.facing * 20, y1: p.z - 48, x2: p.x + p.facing * 280, y2: p.z - 48, color: "#60a5fa", timer: 18 });
      hitEnemiesInBox(-10, 290, 75, spellPower * 1.25, p.facing * 14, (e) => {
        e.stunTimer = 180;
      });
      addFloatText(`🔨 ${skName}!`, sx, sy - 58, "#93c5fd");
    } else if (skKey === "ult_avatar") {
      audio.sfxMetamorphosis();
      p.hp = Math.min(p.maxHp + 90, p.hp + 90);
      p.ultKind = "ult_avatar";
      p.ultTimer = 780;
      p.ultMaxTimer = 780;
      p.invulnTimer = 45;
      addBubble(`🗿 ${skName}!!`, p, 100);
    } else if (skKey === "banish") {
      audio.sfxEntangle();
      hitEnemiesInBox(-80, 280, 95, spellPower * 0.75, 0, (e) => {
        e.rootTimer = 150;
      });
      addFloatText(`🟢 ${skName}!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "siphon_mana" || skKey === "mana_burn") {
      audio.sfxManaBurn();
      p.state = "punch";
      p.stateTimer = 14;
      game.spellBeams.push({ x1: p.x + p.facing * 22, y1: p.z - p.y - 46, x2: p.x + p.facing * 280, y2: p.z - p.y - 46, color: sk.color, timer: 20 });
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        const dx = (e.x - p.x) * p.facing;
        if (dx >= -20 && dx <= 290 && Math.abs(e.z - p.z) <= 72) {
          const drain = Math.min(e.mp || 0, 40 + p.level * 7);
          e.mp = Math.max(0, (e.mp || 0) - drain);
          if (skKey === "siphon_mana") p.mp = Math.min(p.maxMp, p.mp + Math.round(drain * 0.85));
          damageEnemy(e, Math.round(spellPower + drain * 0.75), p.facing * 10, true);
        }
      }
      addFloatText(`🔥 ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "ult_phoenix") {
      audio.sfxMetamorphosis();
      spawnHeroSummon("phoenix", 1, 720);
      p.ultKind = "ult_phoenix";
      p.ultTimer = 720;
      p.ultMaxTimer = 720;
      addBubble(`🔥 ${skName}!!`, p, 95);

    // ==================== 2. ORC HORDE ====================
    } else if (skKey === "wind_walk" || skKey === "evasion_dash" || skKey === "blink") {
      audio.sfxEvasion();
      p.evasionBuffTimer = 75;
      p.windWalkTimer = skKey === "wind_walk" ? 90 : 0;
      p.invulnTimer = Math.max(p.invulnTimer, 30);
      if (skKey === "wind_walk" || skKey === "evasion_dash") {
        hitEnemiesInBox(-20, 210, 70, spellPower * 1.1, p.facing * 11);
      }
      clampDashX(p.facing * (skKey === "blink" ? 230 : 175));
      addHitSparks(p.x - game.camX, sy, sk.color, 14);
      addFloatText(`🌀 ${skName}!`, p.x - game.camX, sy - 58, sk.color);
    } else if (skKey === "mirror_image") {
      audio.sfxEvasion();
      p.evasionBuffTimer = 150;
      spawnHeroSummon("blade_clone", 2, 360);
      addFloatText(`⚔️ ${skName}!`, sx, sy - 58, "#38bdf8");
    } else if (skKey === "crit_slash") {
      audio.sfxHeavyHit();
      p.state = "punch";
      p.stateTimer = 15;
      hitEnemiesInBox(-30, 175, 75, spellPower * 1.65, p.facing * 15);
      addFloatText(`💥 ${skName} (2.4x)!`, sx, sy - 58, "#ef4444");
    } else if (skKey === "ult_bladestorm") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_bladestorm";
      p.ultTimer = 480;
      p.ultMaxTimer = 480;
      p.invulnTimer = 60;
      addBubble(`🌪️ ${skName}!!`, p, 95);
    } else if (skKey === "chain_lightning") {
      audio.sfxManaBurn();
      let prevX = p.x;
      let prevY = p.z - 48;
      let jumps = 0;
      for (const e of game.enemies) {
        if (e.state === "ko" || jumps >= 4) continue;
        if (Math.abs(e.x - p.x) <= 380) {
          jumps++;
          game.spellBeams.push({ x1: prevX, y1: prevY, x2: e.x, y2: e.z - 48, color: "#38bdf8", timer: 22 });
          prevX = e.x;
          prevY = e.z - 48;
          damageEnemy(e, computePlayerScaledDamage(spellPower, e), p.facing * 9, true);
        }
      }
      addFloatText(`⚡ ${skName}!`, sx, sy - 58, "#38bdf8");
    } else if (skKey === "far_sight") {
      audio.sfxManaBurn();
      p.mp = Math.min(p.maxMp, p.mp + 24);
      hitEnemiesInBox(-180, 180, 95, spellPower * 0.8, p.facing * 8);
      addFloatText(`⚡ ${skName}!`, sx, sy - 58, "#fde047");
    } else if (skKey === "feral_spirit") {
      audio.sfxLevelUp();
      spawnHeroSummon("wolf", 2, 580);
      addFloatText(`🐺 ${skName}!`, sx, sy - 58, "#e2e8f0");
    } else if (skKey === "ult_earthquake") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_earthquake";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌋 ${skName}!!`, p, 95);
    } else if (skKey === "shockwave" || skKey === "carrion_swarm") {
      audio.sfxChaosFireball();
      p.state = "punch";
      p.stateTimer = 14;
      for (let w = 0; w < 2; w++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          x: p.x + p.facing * (36 + w * 28),
          z: p.z + (w === 0 ? -12 : 12),
          y: 42,
          vx: p.facing * 15,
          color: sk.color,
          damage: spellPower,
          life: 45
        });
      }
      addFloatText(`🌊 ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "war_stomp") {
      audio.sfxHeavyHit();
      addHitSparks(sx, p.z - 8, "#fb923c", 18);
      hitEnemiesInBox(-180, 180, 110, spellPower, p.facing * 10, (e) => {
        e.stunTimer = 210;
      });
      addFloatText(`🐂 ${skName}!`, sx, sy - 58, "#fb923c");
    } else if (skKey === "endurance_roar" || skKey === "unholy_lance" || skKey === "spiked_shell") {
      audio.sfxHeavyHit();
      p.roarTimer = 360;
      clampDashX(p.facing * 125);
      hitEnemiesInBox(-80, 160, 85, spellPower * 1.1, p.facing * 14);
      addFloatText(`🔥 ${skName}!`, p.x - game.camX, sy - 58, sk.color);
    } else if (skKey === "ult_reincarnation") {
      audio.sfxMetamorphosis();
      p.hp = p.maxHp;
      p.ultKind = "ult_avatar";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      p.reincarnationCd = 0;
      addBubble(`🐂 ${skName}!!`, p, 95);
    } else if (skKey === "healing_wave") {
      audio.sfxBuyEat();
      p.hp = Math.min(p.maxHp, p.hp + 48 + p.level * 4);
      game.spellBeams.push({ x1: p.x, y1: p.z - 48, x2: p.x + p.facing * 200, y2: p.z - 48, color: "#4ade80", timer: 20 });
      hitEnemiesInBox(-80, 220, 85, spellPower * 0.75, p.facing * 8);
      addFloatText(`💚 ${skName}!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "hex") {
      audio.sfxEntangle();
      hitEnemiesInBox(-60, 280, 95, 8, 0, (e) => {
        e.hexTimer = 240;
      });
      addFloatText(`🐸 ${skName}!`, sx, sy - 58, "#a855f7");
    } else if (skKey === "serpent_ward") {
      audio.sfxDoor();
      spawnHeroSummon("serpent_ward", 2, 600);
      addFloatText(`🐍 ${skName}!`, sx, sy - 58, "#eab308");
    } else if (skKey === "ult_voodoo") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_voodoo";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      p.invulnShieldTimer = 540;
      addBubble(`🎭 ${skName}!!`, p, 95);

    // ==================== 3. UNDEAD SCOURGE ====================
    } else if (skKey === "death_coil") {
      audio.sfxChaosFireball();
      p.hp = Math.min(p.maxHp, p.hp + 30 + p.level * 3);
      game.chaosOrbs.push({
        id: uidCounter++,
        x: p.x + p.facing * 38,
        z: p.z,
        y: 44,
        vx: p.facing * 14,
        color: "#4ade80",
        damage: spellPower * 1.15,
        life: 44
      });
      addFloatText(`💀 ${skName} (+HP)!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "death_pact") {
      audio.sfxBuyEat();
      p.hp = Math.min(p.maxHp, p.hp + 55 + p.level * 4);
      p.roarTimer = 300;
      addHitSparks(sx, sy, "#a855f7", 14);
      addFloatText(`💜 ${skName} (+55 HP)!`, sx, sy - 58, "#c084fc");
    } else if (skKey === "ult_animate_dead") {
      audio.sfxMetamorphosis();
      spawnHeroSummon("undead_knight", 2, 660);
      p.ultKind = "ult_animate_dead";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`💀 ${skName}!!`, p, 95);
    } else if (skKey === "frost_armor") {
      audio.sfxLevelUp();
      p.frostArmorTimer = 480;
      addHitSparks(sx, sy, "#7dd3fc", 14);
      addFloatText(`🧊 ${skName}!`, sx, sy - 58, "#7dd3fc");
    } else if (skKey === "dark_ritual") {
      audio.sfxManaBurn();
      p.hp = Math.max(10, p.hp - 14);
      p.mp = Math.min(p.maxMp, p.mp + 65);
      hitEnemiesInBox(-110, 150, 80, spellPower * 0.7, p.facing * 10);
      addFloatText(`🔮 ${skName} (+65 MP)!`, sx, sy - 58, "#c084fc");
    } else if (skKey === "ult_death_decay") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_death_decay";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🩸 ${skName}!!`, p, 95);
    } else if (skKey === "sleep") {
      audio.sfxEntangle();
      hitEnemiesInBox(-100, 290, 95, 6, 0, (e) => {
        e.sleepTimer = 240;
      });
      addFloatText(`💤 ${skName}!`, sx, sy - 58, "#c084fc");
    } else if (skKey === "vampiric_claw") {
      audio.sfxHeavyHit();
      p.state = "punch";
      p.stateTimer = 15;
      const hitCnt = hitEnemiesInBox(-20, 175, 80, spellPower * 1.2, p.facing * 11);
      p.hp = Math.min(p.maxHp, p.hp + 20 + hitCnt * 16);
      addFloatText(`🦇 ${skName} (+HP)!`, sx, sy - 58, "#ef4444");
    } else if (skKey === "ult_inferno") {
      audio.sfxMetamorphosis();
      hitEnemiesInBox(-450, 450, 160, spellPower * 1.45, p.facing * 14, (e) => {
        e.stunTimer = 180;
      });
      spawnHeroSummon("infernal", 1, 680);
      p.ultKind = "ult_inferno";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`☄️ ${skName}!!`, p, 95);
    } else if (skKey === "impale") {
      audio.sfxHeavyHit();
      hitEnemiesInBox(-10, 310, 85, spellPower * 1.15, p.facing * 8, (e) => {
        e.vy = 13.5;
        e.y = 6;
        e.stunTimer = 165;
      });
      addFloatText(`🦂 ${skName}!`, sx, sy - 58, "#a855f7");
    } else if (skKey === "carrion_beetles") {
      audio.sfxDoor();
      spawnHeroSummon("beetle", 2, 580);
      addFloatText(`🪲 ${skName}!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "ult_locust") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_locust";
      p.ultTimer = 660;
      p.ultMaxTimer = 660;
      addBubble(`🦗 ${skName}!!`, p, 95);

    // ==================== 4. NIGHT ELF SENTINELS ====================
    } else if (skKey === "immolation" || skKey === "thorns_burst" || skKey === "fan_of_knives") {
      audio.sfxChaosFireball();
      if (skKey === "immolation") {
        p.ultKind = p.ultTimer > 0 ? p.ultKind : "immolation_aura";
        p.ultTimer = Math.max(p.ultTimer, 300);
        p.ultMaxTimer = Math.max(p.ultMaxTimer, 300);
      }
      addHitSparks(sx, sy, sk.color, 18);
      hitEnemiesInBox(-200, 200, 105, spellPower * 1.1, p.facing * 11);
      addFloatText(`⚔️ ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "ult_metamorphosis") {
      audio.sfxMetamorphosis();
      p.demonTimer = p.demonMaxTimer;
      p.ultKind = "ult_metamorphosis";
      p.ultTimer = p.demonMaxTimer;
      p.ultMaxTimer = p.demonMaxTimer;
      p.hp = Math.min(p.maxHp, p.hp + 65);
      p.invulnTimer = 45;
      addHitSparks(sx, sy, "#a855f7", 18);
      addBubble(`😈 ${skName}!!`, p, 105);
    } else if (skKey === "entangle") {
      audio.sfxEntangle();
      hitEnemiesInBox(-120, 320, 95, 10, 0, (e) => {
        e.rootTimer = 228;
        e.rootDotTick = 28;
      });
      addFloatText(`🌿 ${skName}!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "force_nature") {
      audio.sfxEntangle();
      spawnHeroSummon("treant", 2, 580);
      addFloatText(`🌳 ${skName}!`, sx, sy - 58, "#22c55e");
    } else if (skKey === "ult_tranquility") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_tranquility";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌿 ${skName}!!`, p, 95);
    } else if (skKey === "searing_arrows" || skKey === "trueshot_volley" || skKey === "shadow_strike") {
      audio.sfxChaosFireball();
      const count = skKey === "trueshot_volley" ? 3 : skKey === "searing_arrows" ? 2 : 1;
      for (let a = 0; a < count; a++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          x: p.x + p.facing * (34 + a * 26),
          z: p.z + (a === 1 ? -16 : a === 2 ? 16 : 0),
          y: 44,
          vx: p.facing * 16,
          color: sk.color,
          damage: skKey === "shadow_strike" ? spellPower * 1.35 : spellPower * 0.85,
          poisonRoot: skKey === "shadow_strike",
          life: 44
        });
      }
      addFloatText(`🏹 ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "owl_scout") {
      audio.sfxEvasion();
      p.searingTimer = 360;
      hitEnemiesInBox(-60, 340, 95, spellPower * 0.9, p.facing * 10);
      addFloatText(`🦉 ${skName}!`, sx, sy - 58, "#7dd3fc");
    } else if (skKey === "ult_starfall") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_starfall";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌟 ${skName}!!`, p, 95);
    } else if (skKey === "ult_vengeance") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_vengeance";
      p.ultTimer = 780;
      p.ultMaxTimer = 780;
      p.hp = Math.min(p.maxHp, p.hp + 55);
      addBubble(`🗡️ ${skName}!!`, p, 95);
    }
  }

  // --- COMBAT ---
  function performPlayerAttack(type) {
    const p = game.player;
    p.hitTargets.clear();

    // LV.6 DEMON METAMORPHOSIS or WARDEN AVATAR OF VENGEANCE: Ranged Chaos / Shadow Projectiles on [J] / [K]!
    const isRangedUlt = p.demonTimer > 0 || (p.ultTimer > 0 && (p.ultKind === "ult_metamorphosis" || p.ultKind === "ult_vengeance"));
    if (isRangedUlt && !(type === "punch" && findNearbyGroundWeapon())) {
      p.state = type === "kick" ? "kick" : "punch";
      p.stateTimer = 13;
      audio.sfxChaosFireball();
      game.chaosOrbs.push({
        id: uidCounter++,
        x: p.x + p.facing * 42,
        z: p.z,
        y: (p.y || 0) + 46,
        vx: p.facing * 14.5,
        color: p.ultKind === "ult_vengeance" ? "#a855f7" : "#4ade80",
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
    const ultActive = p.demonTimer > 0 || (p.ultTimer > 0 && ["ult_avatar", "ult_metamorphosis", "ult_vengeance", "ult_resurrection"].includes(p.ultKind));
    const ultBoost = ultActive ? 1.65 : p.roarTimer > 0 ? 1.28 : 1.0;
    const passiveBoost = p.passive === "trueshot" ? 1.25 : 1.0;
    const levelMult = (1 + (p.level - 1) * 0.21) * ultBoost * passiveBoost;
    let dmg = rawBase * levelMult;
    const diff = (enemy.level || 1) - p.level;
    if (diff > 0 && !ultActive) dmg *= Math.max(0.32, 1 - diff * 0.2);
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
        let scaled = computePlayerScaledDamage(rawDmg, e);
        // Blademaster Critical Strike / Wind Walk / Owl Scout Crit!
        const critChance = p.windWalkTimer > 0 ? 1.0 : p.passive === "crit" ? 0.28 : p.searingTimer > 0 ? 0.35 : 0;
        if (critChance > 0 && Math.random() < critChance) {
          scaled = Math.round(scaled * 2.35);
          p.windWalkTimer = 0;
          knockdown = true;
          addFloatText(`💥 ${t("hudCrit")} ${scaled}!`, e.x - game.camX, e.z - e.y - 95, "#ef4444");
        }
        // Mountain King Dwarven Bash Passive (25% Stun)!
        if (p.passive === "bash" && Math.random() < 0.25) {
          e.stunTimer = Math.max(e.stunTimer || 0, 95);
        }
        // Dreadlord Vampiric Aura Passive (25% Melee Lifesteal)!
        if (p.passive === "vampiric") {
          p.hp = Math.min(p.maxHp, p.hp + Math.max(2, Math.round(scaled * 0.25)));
        }
        damageEnemy(e, scaled, p.facing * knockback, knockdown);
      }
    }
  }

  function damageEnemy(e, dmg, knockVx, forceDown = false) {
    const p = game.player;
    if (e.sleepTimer > 0) e.sleepTimer = 0;
    e.hp -= dmg;
    e.vx = knockVx;
    e.facing = knockVx > 0 ? -1 : 1;

    const sx = e.x - game.camX;
    const sy = e.z - e.y - (e.inWater ? 32 : 62);
    addHitSparks(sx, sy, e.inWater ? "#7dd3fc" : forceDown ? "#fb923c" : "#fef08a", 9);

    const armorNote = e.level >= p.level + 2 ? `-${dmg} (!)` : `-${dmg}`;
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

  function damagePlayer(rawDmg, dir, attackerEnemy = null) {
    const p = game.player;
    if (p.invulnTimer > 0 || p.invulnShieldTimer > 0 || game.mode !== "street") return;

    // WC3 Demon Hunter / Warden Passive & Active EVASION!
    const hasEvasionPassive = p.passive === "evasion" && p.level >= 2;
    const passiveDodgeChance = hasEvasionPassive ? Math.min(0.38, 0.24 + p.level * 0.015) : 0;
    if (p.evasionBuffTimer > 0 || (passiveDodgeChance > 0 && Math.random() < passiveDodgeChance)) {
      audio.sfxEvasion();
      p.invulnTimer = 16;
      addHitSparks(p.x - game.camX, p.z - p.y - 52, "#38bdf8", 7);
      addFloatText(`🌀 ${t("hudMiss")}`, p.x - game.camX, p.z - p.y - 84, "#38bdf8");
      return;
    }

    // Crypt Lord Spiked Carapace / Keeper Thorns Aura / Lich Frost Armor Reflect!
    if (attackerEnemy && attackerEnemy.hp > 0) {
      if (p.passive === "thorns") {
        damageEnemy(attackerEnemy, Math.max(4, Math.round(rawDmg * 0.35)), -dir * 6, false);
      }
      if (p.frostArmorTimer > 0) {
        attackerEnemy.stunTimer = Math.max(attackerEnemy.stunTimer || 0, 55);
      }
    }

    const armorMult =
      (p.demonTimer > 0 || (p.ultTimer > 0 && p.ultKind === "ult_avatar") ? 0.58 : 1.0) *
      (p.passive === "devotion" ? 0.72 : 1.0) *
      (p.frostArmorTimer > 0 ? 0.68 : 1.0);
    const reduced = Math.max(2, Math.round((rawDmg - Math.floor(p.stats.defense * 0.35)) * armorMult));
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
      // Tauren Chieftain Lv.6 REINCARNATION Auto-Revive!
      if (p.heroId === "tauren_chieftain" && p.level >= 6 && (p.reincarnationCd || 0) <= 0) {
        p.reincarnationCd = 1800;
        p.hp = p.maxHp;
        p.mp = p.maxMp;
        p.invulnTimer = 90;
        audio.sfxMetamorphosis();
        addBubble("🐂 REINCARNATION!!", p, 95);
        return;
      }
      audio.sfxKO();
      p.hp = 0;
      p.state = "down";
      game.altarState = { message: "" };
      game.mode = "altar_revive";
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

    // Tick Hero MP/HP Regen, Passives, Skill Cooldowns & All 16 Lv.6 Ultimates!
    const hSkills = p.heroSkills || HERO_SKILLS;
    for (const sk of hSkills) {
      const k = sk.kind || sk.id;
      if ((p.skillCds[k] || 0) > 0) p.skillCds[k]--;
    }
    if (p.evasionBuffTimer > 0) p.evasionBuffTimer--;
    if (p.invulnShieldTimer > 0) p.invulnShieldTimer--;
    if (p.windWalkTimer > 0) p.windWalkTimer--;
    if (p.frostArmorTimer > 0) p.frostArmorTimer--;
    if (p.searingTimer > 0) p.searingTimer--;
    if (p.roarTimer > 0) p.roarTimer--;
    if (p.reincarnationCd > 0) p.reincarnationCd--;
    if (p.demonTimer > 0) p.demonTimer--;

    if (p.ultTimer > 0) {
      p.ultTimer--;
      // Periodic AoE / Heal pulses for Sustained Warcraft III Ultimates!
      if (p.ultTimer % 28 === 0) {
        const uk = p.ultKind;
        const pulseDmg = 18 + p.level * 5;
        if (uk === "ult_bladestorm" || uk === "immolation_aura") {
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 155 && Math.abs(e.z - p.z) <= 85) {
              damageEnemy(e, computePlayerScaledDamage(pulseDmg, e), Math.sign(e.x - p.x || 1) * 7, false);
            }
          }
        } else if (uk === "ult_starfall" || uk === "ult_archmage" || uk === "ult_earthquake") {
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 520) {
              addHitSparks(e.x - game.camX, e.z - 80, uk === "ult_starfall" ? "#e0f2fe" : "#38bdf8", 7);
              damageEnemy(e, computePlayerScaledDamage(pulseDmg, e), 0, uk === "ult_earthquake");
            }
          }
        } else if (uk === "ult_death_decay") {
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 520) {
              const pctDmg = Math.max(12, Math.round(e.maxHp * 0.075));
              addHitSparks(e.x - game.camX, e.z - 40, "#dc2626", 6);
              damageEnemy(e, pctDmg, 0, false);
            }
          }
        } else if (uk === "ult_locust" || uk === "ult_voodoo") {
          let bites = 0;
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 340) {
              bites++;
              damageEnemy(e, computePlayerScaledDamage(pulseDmg * 0.85, e), 0, false);
            }
          }
          if (uk === "ult_locust") p.hp = Math.min(p.maxHp, p.hp + 6 + bites * 5);
        } else if (uk === "ult_tranquility" || uk === "ult_resurrection") {
          p.hp = Math.min(p.maxHp, p.hp + 12);
          addHitSparks(p.x - game.camX, p.z - 64, "#4ade80", 6);
        }
      }
      if (p.ultTimer === 0) p.ultKind = null;
    }

    // Brilliance Aura (2.5x MP Regen) & Unholy Aura (Passive HP Regen)!
    p.mpRegenTick = (p.mpRegenTick || 0) + (p.passive === "brilliance" ? 2.5 : 1);
    if (p.mpRegenTick >= 70) {
      p.mpRegenTick = 0;
      p.mp = Math.min(p.maxMp, p.mp + 1);
    }
    if (p.passive === "unholy") {
      p.hpRegenTick = (p.hpRegenTick || 0) + 1;
      if (p.hpRegenTick >= 90) {
        p.hpRegenTick = 0;
        p.hp = Math.min(p.maxHp, p.hp + 2);
      }
    }

    // Tick Player CC Timers (from Enemy Hero Skills!) & Cleanse on Shield/Blink/Ult
    if (p.ccImmuneTimer > 0) p.ccImmuneTimer--;
    if (p.invulnShieldTimer > 0 || p.evasionBuffTimer > 0 || p.ultTimer > 0 || p.demonTimer > 0) {
      p.stunTimer = 0;
      p.rootTimer = 0;
      p.slowTimer = 0;
    } else {
      if (p.stunTimer > 0) p.stunTimer--;
      if (p.rootTimer > 0) p.rootTimer--;
      if (p.slowTimer > 0) p.slowTimer--;
    }

    // Cast Warcraft III Hero Abilities [1..4] (even Blink/Shield to break roots!)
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
        addFloatText(locText(FOXTRAIL_CLUES[nearFox.id]), p.x - game.camX, p.z - 135, "#fde047");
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
    if (p.rootTimer <= 0 && p.stunTimer <= 0) {
      if (keys["ArrowLeft"] || keys["KeyA"]) inputDx -= 1;
      if (keys["ArrowRight"] || keys["KeyD"]) inputDx += 1;
      if (keys["ArrowUp"] || keys["KeyW"]) inputDz -= 1;
      if (keys["ArrowDown"] || keys["KeyS"]) inputDz += 1;
    }

    const canControl =
      p.stunTimer <= 0 &&
      p.state !== "hurt" &&
      p.state !== "down" &&
      (p.y > 0 || p.isParagliding || (p.state !== "punch" && p.state !== "kick"));

    if (canControl) {
      const isRunning = inputDx !== 0 && (keys["ShiftLeft"] || keys["ShiftRight"] || dashIntent === inputDx);
      const auraSpeedMult =
        (p.demonTimer > 0 || p.ultTimer > 0 ? 1.2 : 1) *
        (p.passive === "endurance" || p.passive === "unholy" ? 1.18 : 1) *
        (p.slowTimer > 0 ? 0.58 : 1);
      let baseSpd = (4.5 + p.stats.agility * 0.14) * auraSpeedMult;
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
            if (orb.poisonRoot) e.rootTimer = Math.max(e.rootTimer || 0, 150);
            damageEnemy(e, computePlayerScaledDamage(orb.damage, e), Math.sign(orb.vx) * 14, true);
          }
        }
        game.chaosOrbs.splice(i, 1);
      }
    }

    // Update WC3 Summoned Companions (Water Elemental, Spirit Wolves, Serpent Wards, Treants, Beetles, Phoenix, Infernal)!
    for (let i = game.summons.length - 1; i >= 0; i--) {
      const sm = game.summons[i];
      sm.timer--;
      if (sm.timer <= 0) {
        game.summons.splice(i, 1);
        continue;
      }
      if (sm.atkCd > 0) sm.atkCd--;

      let nearest = null;
      let bestD = 540;
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        const d = Math.hypot(e.x - sm.x, e.z - sm.z);
        if (d < bestD) {
          bestD = d;
          nearest = e;
        }
      }

      if (nearest) {
        sm.facing = nearest.x >= sm.x ? 1 : -1;
        const isTurret = sm.kind === "serpent_ward";
        const isRangedSummon = isTurret || sm.kind === "water_elemental" || sm.kind === "phoenix";
        if (!isTurret && bestD > (isRangedSummon ? 190 : 48)) {
          sm.x += Math.sign(nearest.x - sm.x) * (sm.kind === "wolf" ? 4.8 : 3.6);
          sm.z += Math.sign(nearest.z - sm.z) * 2.2;
        }
        if (sm.atkCd <= 0 && bestD <= (isRangedSummon ? 360 : 75)) {
          sm.atkCd = sm.kind === "phoenix" ? 26 : 38;
          const smDmg = 14 + p.level * 4;
          if (isRangedSummon) {
            game.spellBeams.push({
              x1: sm.x,
              y1: sm.z - sm.y - 28,
              x2: nearest.x,
              y2: nearest.z - 42,
              color: sm.kind === "phoenix" ? "#f97316" : sm.kind === "serpent_ward" ? "#eab308" : "#38bdf8",
              timer: 12
            });
          }
          damageEnemy(nearest, computePlayerScaledDamage(smDmg, nearest), sm.facing * 6, false);
        }
      } else if (sm.kind !== "serpent_ward") {
        const followX = p.x - p.facing * 55;
        if (Math.abs(followX - sm.x) > 36) sm.x += Math.sign(followX - sm.x) * 3.4;
      }
    }

    // Update Enemy Warcraft III Skill Projectiles (Shockwave / Storm Bolt)!
    for (let i = game.enemyOrbs.length - 1; i >= 0; i--) {
      const eo = game.enemyOrbs[i];
      eo.x += eo.vx;
      eo.life--;
      let hitP = false;
      if (Math.abs(eo.x - p.x) < 42 && Math.abs(eo.z - p.z) < 42 && Math.abs((eo.y || 42) - (p.y + 42)) < 46) {
        hitP = true;
      }
      if (hitP) {
        if (eo.stun && p.ccImmuneTimer <= 0 && p.invulnTimer <= 0 && p.invulnShieldTimer <= 0) {
          p.stunTimer = 46;
          p.ccImmuneTimer = 190;
          addFloatText(`★ ${t("hudStunned")}!`, p.x - game.camX, p.z - p.y - 98, "#fde047");
        }
        damagePlayer(eo.damage, Math.sign(eo.vx || 1), eo.owner || null);
        game.enemyOrbs.splice(i, 1);
      } else if (eo.life <= 0 || eo.x < 30 || eo.x > zone.width - 30) {
        game.enemyOrbs.splice(i, 1);
      }
    }

    for (let i = game.spellBeams.length - 1; i >= 0; i--) {
      if (--game.spellBeams[i].timer <= 0) game.spellBeams.splice(i, 1);
    }

    // Helper: Enemy Casts Warcraft III Hero Skill using Enemy MP!
    const tryCastEnemySkill = (e) => {
      if (!e.enemySkills || e.enemySkills.length === 0) return false;
      if ((e.skillCd || 0) > 0 || (e.mp || 0) < 16 || game.mode !== "street") return false;
      const dist = Math.abs(p.x - e.x);
      const dz = Math.abs(p.z - e.z);
      if (dist > 340 || dz > 92) return false;

      // Pick appropriate skill from enemy's WC3 Hero Skill Kit
      let chosen = e.enemySkills[Math.floor(Math.random() * e.enemySkills.length)];
      if (chosen === "healing_wave" && e.hp > e.maxHp * 0.7) {
        chosen = e.enemySkills[0];
      }
      const mpCost = chosen === "bladestorm" || chosen === "avatar" ? 28 : 16;
      if (e.mp < mpCost) return false;

      e.mp -= mpCost;
      e.skillCd = e.type === "boss" ? 135 : 195 + Math.floor(Math.random() * 65);
      e.facing = p.x >= e.x ? 1 : -1;
      const sx = e.x - game.camX;
      const sy = e.z - e.y - 68;
      const spellLabels = {
        storm_bolt: { en: "STORM BOLT!", zh: "风暴之锤！", de: "STURMHAMMER!" },
        mana_burn: { en: "MANA BURN!", zh: "法力燃烧！", de: "MANABRAND!" },
        frost_nova: { en: "FROST NOVA!", zh: "霜冻新星！", de: "FROSTNOVA!" },
        entangle: { en: "ENTANGLE!", zh: "纠缠根须！", de: "WURZELN!" },
        healing_wave: { en: "HEALING WAVE!", zh: "医疗波！", de: "HEILWELLE!" },
        chain_lightning: { en: "CHAIN LIGHTNING!", zh: "闪电链！", de: "KETTENBLITZ!" },
        shockwave: { en: "SHOCKWAVE!", zh: "冲击波！", de: "SCHOCKWELLE!" },
        wind_walk: { en: "WIND WALK!", zh: "疾风步！", de: "WINDLAUF!" },
        bladestorm: { en: "BLADESTORM!", zh: "剑刃风暴！", de: "KLINGENSTURM!" },
        avatar: { en: "AVATAR!", zh: "天神下凡！", de: "AVATAR!" }
      };
      addFloatText(`⚡ ${locText(spellLabels[chosen] || spellLabels.storm_bolt)}`, sx, sy - 38, "#fca5a5");

      if (chosen === "storm_bolt" || chosen === "shockwave") {
        audio.sfxChaosFireball();
        e.state = "punch";
        e.stateTimer = 14;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          x: e.x + e.facing * 32,
          z: e.z,
          y: 42,
          vx: e.facing * (chosen === "shockwave" ? 11.5 : 10.5),
          color: chosen === "shockwave" ? "#facc15" : "#60a5fa",
          stun: chosen === "storm_bolt",
          damage: Math.round(e.damage * 1.25),
          life: 42
        });
      } else if (chosen === "mana_burn") {
        audio.sfxManaBurn();
        game.spellBeams.push({ x1: e.x, y1: e.z - 48, x2: p.x, y2: p.z - 48, color: "#a855f7", timer: 18 });
        if (p.invulnTimer <= 0 && p.invulnShieldTimer <= 0 && p.evasionBuffTimer <= 0) {
          const drain = Math.min(p.mp, 14 + e.level * 3);
          p.mp = Math.max(0, p.mp - drain);
          addFloatText(`🔥 -${drain} MP!`, p.x - game.camX, p.z - p.y - 98, "#c084fc");
          damagePlayer(Math.round(e.damage * 1.1), e.facing, e);
        }
      } else if (chosen === "frost_nova" || chosen === "chain_lightning") {
        audio.sfxManaBurn();
        game.spellBeams.push({ x1: e.x, y1: e.z - 48, x2: p.x, y2: p.z - 48, color: "#38bdf8", timer: 18 });
        addHitSparks(p.x - game.camX, p.z - 48, "#38bdf8", 10);
        if (chosen === "frost_nova" && p.invulnShieldTimer <= 0) p.slowTimer = 140;
        damagePlayer(Math.round(e.damage * 1.15), e.facing, e);
      } else if (chosen === "entangle") {
        audio.sfxEntangle();
        if (p.ccImmuneTimer <= 0 && p.invulnTimer <= 0 && p.invulnShieldTimer <= 0) {
          p.rootTimer = 64;
          p.ccImmuneTimer = 190;
          addHitSparks(p.x - game.camX, p.z - 12, "#22c55e", 10);
          addFloatText(`🌿 ${t("hudRooted")}!`, p.x - game.camX, p.z - p.y - 98, "#4ade80");
        }
      } else if (chosen === "healing_wave") {
        audio.sfxBuyEat();
        const healAmt = Math.round(24 + e.level * 9);
        e.hp = Math.min(e.maxHp, e.hp + healAmt);
        addHitSparks(sx, sy, "#4ade80", 10);
        addFloatText(`+${healAmt} HP`, sx, sy - 16, "#4ade80");
      } else if (chosen === "wind_walk") {
        audio.sfxEvasion();
        e.windWalkTimer = 45;
        e.x = Math.max(90, Math.min(zone.width - 90, p.x - e.facing * 44));
        e.z = p.z;
        e.state = "punch";
        e.stateTimer = 12;
      } else if (chosen === "bladestorm") {
        audio.sfxMetamorphosis();
        e.enemyBladestormTimer = 150;
      } else if (chosen === "avatar") {
        audio.sfxMetamorphosis();
        e.enemyAvatarTimer = 240;
        e.hp = Math.min(e.maxHp, e.hp + 45);
      }
      return true;
    };

    // Enemy AI
    let attackersCount = 0;
    for (let i = game.enemies.length - 1; i >= 0; i--) {
      const e = game.enemies[i];

      if (e.windWalkTimer > 0) e.windWalkTimer--;
      if (e.enemyAvatarTimer > 0) e.enemyAvatarTimer--;
      if (e.skillCd > 0) e.skillCd--;
      e.mpRegenTick = (e.mpRegenTick || 0) + 1;
      if (e.mpRegenTick >= 85) {
        e.mpRegenTick = 0;
        e.mp = Math.min(e.maxMp || 40, (e.mp || 0) + 2);
      }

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

      // WC3 Crowd Control States: Stun / Hex (Frog) / Sleep / Entangling Roots!
      if (e.stunTimer > 0) {
        e.stunTimer--;
        e.vx = 0;
        e.state = "idle";
        continue;
      }
      if (e.hexTimer > 0) {
        e.hexTimer--;
        e.vx = (Math.random() - 0.5) * 1.4;
        e.x = Math.max(90, Math.min(zone.width - 90, e.x + e.vx));
        e.state = "idle";
        continue;
      }
      if (e.sleepTimer > 0) {
        e.sleepTimer--;
        e.vx = 0;
        e.state = "idle";
        continue;
      }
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
            damagePlayer(hitDmg, e.facing, e);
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

      // Enemy Bladestorm Cyclone Active!
      if (e.enemyBladestormTimer > 0) {
        e.enemyBladestormTimer--;
        e.x += Math.sign(p.x - e.x) * (e.speed * 1.15);
        e.z += Math.sign(p.z - e.z) * (e.speed * 0.7);
        if (e.enemyBladestormTimer % 24 === 0 && Math.abs(p.x - e.x) <= 92 && Math.abs(p.z - e.z) <= 52) {
          damagePlayer(Math.round(e.damage * 0.95), e.facing, e);
        }
        continue;
      }

      // Cast Enemy Warcraft III Hero Skill when off cooldown!
      if (tryCastEnemySkill(e)) {
        continue;
      }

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

  // --- HUD WITH TRILINGUAL LABELS & ALL 16 WC3 HERO ABILITY BARS! ---
  function drawHUD() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];
    const ultOn = p.demonTimer > 0 || p.ultTimer > 0;

    drawRect(ctx, 0, 0, VIEW_W, 64, "rgba(9, 13, 22, 0.93)");
    drawRect(ctx, 0, 64, VIEW_W, 2, "#334155");

    // 1. Hero Name & Skill Level Pill
    drawRoundedBox(ctx, 10, 10, 92, 44, 8, ultOn ? "#581c87" : "#1e3a8a", ultOn ? "#4ade80" : "#fde047", 2);
    drawCrispText(ctx, `LV.${p.level}`, 56, 30, { size: 17.5, align: "center", color: "#fde047" });
    drawRect(ctx, 18, 42, 76, 6, "#090d16");
    drawRect(ctx, 18, 42, Math.round(76 * Math.min(1, p.xp / p.xpNext)), 6, "#38bdf8");

    // 2. Dual Stacked HP & MP Bars!
    drawRoundedBox(ctx, 108, 9, 158, 20, 5, "#1e293b", "#475569", 1.5);
    const hpRatio = Math.max(0, p.hp / p.maxHp);
    const barCol = hpRatio > 0.5 ? "#22c55e" : hpRatio > 0.25 ? "#eab308" : "#ef4444";
    if (hpRatio > 0) drawRoundedBox(ctx, 110, 11, Math.max(6, Math.round(154 * hpRatio)), 16, 4, barCol);
    drawCrispText(ctx, `${t("hudHp")} ${p.hp}/${p.maxHp}`, 272, 24, { size: 12.5, color: "#f8fafc", family: FONT_MONO });

    drawRoundedBox(ctx, 108, 34, 158, 20, 5, "#0f172a", "#0284c7", 1.5);
    const mpRatio = Math.max(0, (p.mp || 0) / Math.max(1, p.maxMp || 65));
    if (mpRatio > 0) drawRoundedBox(ctx, 110, 36, Math.max(6, Math.round(154 * mpRatio)), 16, 4, "#0284c7");
    drawCrispText(ctx, `${t("hudMp")} ${p.mp}/${p.maxMp}`, 272, 49, { size: 12.5, color: "#7dd3fc", family: FONT_MONO });

    // 3. CHF Wallet (+ Pocket [U] Badge)
    drawRoundedBox(ctx, 378, 10, 132, 44, 8, "#162033", "#22c55e", 1.5);
    drawCrispText(ctx, `CHF ${p.chf}`, 444, 32, { size: 17, align: "center", color: "#4ade80", family: FONT_MONO });
    drawCrispText(
      ctx,
      p.bag ? t("hudPocketReady") : p.heroNameObj ? locText(p.heroNameObj) : t("hudWallet"),
      444,
      49,
      { size: 10.5, align: "center", color: p.bag ? "#fde047" : "#93c5fd", outline: null }
    );

    // 4. WARCRAFT III 4-SLOT HERO ABILITY BAR (Localized in EN / 中文 / DE)!
    const hSkills = p.heroSkills || HERO_SKILLS;
    hSkills.forEach((sk, idx) => {
      const sx = 520 + idx * 114;
      const skKey = sk.kind || sk.id;
      const unlocked = p.level >= sk.unlockLv;
      const cd = p.skillCds[skKey] || 0;
      const enoughMp = p.mp >= sk.mpCost;
      const isUltSlotActive = idx === 3 && ultOn;

      const bg = !unlocked
        ? "#0f172a"
        : isUltSlotActive
        ? "#581c87"
        : cd > 0 || !enoughMp
        ? "#1e293b"
        : "#172554";
      const border = !unlocked
        ? "#334155"
        : isUltSlotActive
        ? "#4ade80"
        : cd > 0
        ? "#64748b"
        : enoughMp
        ? sk.color
        : "#0284c7";

      drawRoundedBox(ctx, sx, 9, 108, 46, 8, bg, border, isUltSlotActive ? 2.5 : 2);
      const rawName = locText(sk.name);
      const cleanName = rawName.replace(/\(.*\)/, "").trim();
      const shortTitle = `${idx + 1}:${cleanName.length > 9 ? cleanName.slice(0, 8) + "…" : cleanName}`;
      drawCrispText(ctx, shortTitle, sx + 54, 27, {
        size: 12.5,
        align: "center",
        color: !unlocked ? "#64748b" : isUltSlotActive ? "#4ade80" : "#ffffff",
        outline: null
      });

      let subLabel = `${sk.mpCost} MP`;
      let subCol = enoughMp ? "#7dd3fc" : "#f87171";
      if (!unlocked) {
        subLabel = `🔒 Lv.${sk.unlockLv}`;
        subCol = "#64748b";
      } else if (isUltSlotActive) {
        const rem = Math.max(p.demonTimer || 0, p.ultTimer || 0);
        subLabel = `★ ${Math.ceil(rem / 60)}s`;
        subCol = "#fde047";
      } else if (cd > 0) {
        subLabel = `${t("hudCooldown")} ${(cd / 60).toFixed(1)}s`;
        subCol = "#cbd5e1";
      }
      drawCrispText(ctx, subLabel, sx + 54, 46, {
        size: 11,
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

    // Render WC3 Summoned Units (Water Elemental, Spirit Wolves, Serpent Wards, Treants, Beetles, Phoenix, Infernal)!
    for (const sm of game.summons) {
      renderables.push({
        z: sm.z,
        draw: () => {
          const sx = sm.x - game.camX;
          const sy = sm.z - sm.y - Math.sin(time * 0.01 + sm.id) * 4;
          const colMap = {
            water_elemental: ["#0284c7", "#bae6fd"],
            wolf: ["#64748b", "#f8fafc"],
            serpent_ward: ["#ca8a04", "#fef08a"],
            treant: ["#15803d", "#86efac"],
            beetle: ["#4c1d95", "#a855f7"],
            phoenix: ["#ea580c", "#fde047"],
            infernal: ["#14532d", "#4ade80"],
            undead_knight: ["#1e1b4b", "#38bdf8"],
            blade_clone: ["#991b1b", "#38bdf8"]
          };
          const [mainC, trimC] = colMap[sm.kind] || ["#0284c7", "#fde047"];
          drawRoundedBox(ctx, sx - 18, sy - 42, 36, 40, 10, mainC, trimC, 2.5);
          drawRect(ctx, sx + sm.facing * 4, sy - 32, 6, 4, "#ffffff");
        }
      });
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
          ctx.fillStyle = orb.color || "#4ade80";
          ctx.fill();
        }
      });
    }

    for (const eo of game.enemyOrbs) {
      renderables.push({
        z: eo.z + 2,
        draw: () => {
          const ox = eo.x - game.camX;
          const oy = eo.z - (eo.y || 42);
          ctx.beginPath();
          ctx.arc(ox, oy, 16, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(239, 68, 68, 0.8)";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(ox, oy, 9, 0, Math.PI * 2);
          ctx.fillStyle = eo.color || "#facc15";
          ctx.fill();
        }
      });
    }

    renderables.sort((a, b) => a.z - b.z);
    for (const r of renderables) r.draw();

    // Draw WC3 Spell Beams!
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
    drawCrispText(ctx, t("statsTitle"), 156, 92, {
      size: 24,
      color: "#fde047"
    });

    const p = game.player;
    const hSkills = p.heroSkills || HERO_SKILLS;
    const skillStr = hSkills.map((sk, idx) => `[${idx + 1}] ${locText(sk.name)}`).join(" • ");

    const statsList = [
      ["HERO", `${p.heroNameObj ? locText(p.heroNameObj) : p.name}`],
      ["CHAPTER", t("dossierChapter", { c: Math.min(7, game.story.chapter) })],
      ["LEVEL", `LV.${p.level} (${p.xp}/${p.xpNext} XP)`],
      [t("hudHp"), `${p.hp} / ${p.maxHp}`],
      [t("hudMp"), `${p.mp} / ${p.maxMp}`],
      [t("hudWallet"), `CHF ${p.chf}.00`],
      ["SWISSPASS", p.hasGA ? "GA ✓" : p.hasHalbtax ? "HALBTAX ✓" : "-"],
      ["APAC", `${game.story.apacCleared.size} / 2`]
    ];

    statsList.forEach(([label, val], idx) => {
      const sy = 148 + idx * 44;
      drawCrispText(ctx, label, 102, sy, { size: 17, color: "#cbd5e1" });
      drawCrispText(ctx, String(val), 495, sy, { size: 17, align: "right", color: "#4ade80", family: FONT_MONO });
    });

    drawCrispText(ctx, skillStr, VIEW_W / 2, 526, { size: 14.5, align: "center", color: "#fde047" });

    window.ZCR.MISSIONS.forEach((m, i) => {
      const done = game.story.chapter > i + 1;
      const curr = game.story.chapter === i + 1;
      drawCrispText(ctx, (done ? "✓ " : curr ? "► " : "  ") + locText(m.title), 535, 160 + i * 44, {
        size: 14,
        weight: "600",
        color: done ? "#4ade80" : curr ? "#fde047" : "#94a3b8",
        outline: null
      });
    });

    drawCrispText(ctx, t("statsResume"), VIEW_W / 2, 648, {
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

    // Top-Right Clickable Language Selector Pills (ENGLISH | 中文 | DEUTSCH)
    const langs = [
      { id: "en", label: "ENGLISH" },
      { id: "zh", label: "中文" },
      { id: "de", label: "DEUTSCH" }
    ];
    langs.forEach((lg, idx) => {
      const lx = 936 + idx * 104;
      const active = getLang() === lg.id;
      drawRoundedBox(ctx, lx, 22, 96, 40, 8, active ? "#16a34a" : "#0f172a", active ? "#fde047" : "#64748b", 2);
      drawCrispText(ctx, lg.label, lx + 48, 48, {
        size: 14.5,
        align: "center",
        color: active ? "#ffffff" : "#cbd5e1",
        outline: null
      });
    });

    drawSwissFlag(ctx, 74, 42, 64);
    drawCrispText(ctx, t("gameTitle"), 156, 90, { size: 46, color: "#fde047", outlineWidth: 7 });
    drawCrispText(ctx, t("gameSub"), 156, 126, { size: 20, color: "#ffffff", outlineWidth: 4 });
    drawCrispText(ctx, t("headerSubtitle"), 640, 156, { size: 14, align: "center", color: "#fef08a" });

    drawRoundedBox(ctx, 76, 178, 865, 312, 16, "rgba(15, 23, 42, 0.94)", "#facc15", 3);
    drawCrispText(ctx, t("titleBanner"), 508, 216, {
      size: 20.5,
      align: "center",
      color: "#fde047"
    });

    const lines = [t("titleLine1"), t("titleLine2"), t("titleLine3"), t("titleLine4"), t("titleLine5")];
    lines.forEach((line, idx) => {
      drawCrispText(ctx, line, 100, 256 + idx * 42, { size: 16.5, weight: "600", color: "#f1f5f9" });
    });

    // Live Showcase Cycling Through All 16 Warcraft III Heroes on Title Screen!
    const showcaseHero = WC3_HEROES[Math.floor(time / 1800) % WC3_HEROES.length];
    drawFighter(
      ctx,
      {
        x: 1085,
        z: 505,
        y: 0,
        facing: -1,
        state: Math.floor(time / 550) % 2 === 0 ? "punch" : "idle",
        isPlayer: true,
        heroStyle: showcaseHero.style,
        shirt: showcaseHero.shirt,
        pants: showcaseHero.pants,
        skin: showcaseHero.skin,
        hair: showcaseHero.hair,
        accent: showcaseHero.accent,
        scale: 1.55
      },
      0,
      time
    );
    drawCrispText(ctx, locText(showcaseHero.name), 1085, 542, {
      size: 20,
      align: "center",
      color: "#fde047"
    });

    if (Math.floor(time / 450) % 2 === 0) {
      drawRoundedBox(ctx, 210, 568, 860, 62, 14, "#16a34a", "#ffffff", 3);
      drawCrispText(ctx, t("titleStartBtn"), 640, 607, {
        size: 21,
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
    drawCrispText(ctx, t("victoryTitle"), 640, 220, {
      size: 30,
      align: "center",
      color: "#fde047"
    });

    const p = game.player;
    const lines = [
      `${p.heroNameObj ? locText(p.heroNameObj) : p.name}  •  LV.${p.level}`,
      `${Array.from(game.visitedCities).join(" • ")}`
    ];
    lines.forEach((l, i) => {
      drawCrispText(ctx, l, 640, 310 + i * 48, { size: 20, weight: "600", align: "center", color: "#f8fafc" });
    });

    drawCrispText(ctx, "[J / ENTER]   •   [R]", 640, 568, {
      size: 20,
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
      btnMute.textContent = muted ? t("btnSoundOff") : t("btnSoundOn");
    }

    if (game.mode === "title") {
      if (justPressed["KeyL"]) {
        cycleLang();
        audio.sfxCursor();
      } else if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
        openHeroSelectNewGame();
      }
    } else if (game.mode === "hero_select") {
      updateHeroSelect();
    } else if (game.mode === "altar_revive") {
      updateAltarRevive();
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
        openHeroSelectNewGame();
      }
    }

    for (const k in justPressed) delete justPressed[k];
  }

  function render(now) {
    syncRetinaResolution();
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);

    if (game.mode === "title") drawTitleScreen(now);
    else if (game.mode === "hero_select") drawHeroSelectScreen(ctx, game.heroSelectIndex, now);
    else if (game.mode === "altar_revive") {
      drawStreetScene(now);
      drawAltarReviveScreen(ctx, game.player, game.altarState, now);
    } else if (game.mode === "dossier") {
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
  window.ZCR.applyHeroToPlayer = applyHeroToPlayer;
  window.ZCR.confirmHeroSelection = confirmHeroSelection;
  window.ZCR.startNewGame = startNewGame;
  window.ZCR.payAltarRevive = payAltarRevive;
  window.ZCR.useAltarEmergencyBailout = useAltarEmergencyBailout;
  window.ZCR.damagePlayer = damagePlayer;
  window.ZCR.computePlayerScaledDamage = computePlayerScaledDamage;

  requestAnimationFrame(loop);
})();
