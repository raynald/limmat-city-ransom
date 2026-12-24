// Global City Ransom: World Heroes & Open-World Global City RPG — Main Gameplay, Story Chapters, Elevators, Transit & Combat
(function () {
  "use strict";

  const {
    audio,
    FONT_MONO,
    CITY_GROUPS,
    ZONES,
    getZoneShortName,
    getZoneName,
    getZoneSubtitle,
    SHOPS,
    formatLocalMoney,
    getCurrencyForZone,
    getEffectiveShopItemPriceChf,
    TRANSIT_MODES,
    WEAPON_TYPES,
    HERO_SKILLS,
    HERO_FACTIONS,
    MYTHIC_HEROES,
    getLang,
    setLang,
    cycleLang,
    isHolidayMode,
    toggleHolidayMode,
    t,
    locText,
    getHeroById,
    START_CITIES,
    getHeroSelectTileRect,
    getCitySelectTileRect,
    getSkillTargetSpec,
    syncDOMLanguage,
    drawHeroSelectScreen,
    drawCitySelectScreen,
    computeSkillMpCost,
    computeSkillCooldownTicks,
    computeAltarReviveCost,
    drawAltarReviveScreen,
    drawGameOverScreen,
    ENEMY_TEMPLATES,
    KO_QUOTES,
    WATER_KO_QUOTES,
    HYDRO_KO_QUOTES,
    SKI_KO_QUOTES,
    PARA_KO_QUOTES,
    MOTO_KO_QUOTES,
    SWISS_WATCHES,
    getWatchSpec,
    BEAST_KO_QUOTES,
    TAUNT_QUOTES,
    SWISS_CANTONS,
    FOXTRAIL_CLUES,
    getZoneCantonCode,
    getCantonInfo,
    getCantonPostX,
    hasMicromobilityStation,
    getZoneMicromobilityDockX,
    getZoneBeastPool,
    getZoneWaterBeastPool,
    getZoneEnemySquadPlan,
    getZoneOutfitVariant,
    getZoneVerticalLayout,
    zoneSupportsVerticalScenes,
    buildSubLevelZone,
    getZoneVerticalPortals,
    getTimeOfDayInfo,
    rollZoneWeather,
    getRouteTransportInfo,
    getStationFilteredModes,
    getReachableCityGroups,
    getUnvisitedEligibleZones,
    pickRandomUnvisitedDestination,
    getLineRouteDetails,
    computeSwissFare,
    createStoryState,
    COUNTRY_MISSIONS,
    getCountryMissionByCode,
    getCountryMissionForZone,
    getCountryMissionState,
    getCompletedCountryMissionsCount,
    getCurrentMission,
    getSpecialMissionById,
    getGuideEntries,
    getActiveMissionHudInfo,
    getMissionTargetZoneForTransit,
    GUIDE_LAYOUT,
    getZoneStoryNPC,
    drawMissionDossierModal,
    drawRect,
    drawRoundedBox,
    drawCrispText,
    drawSwissFlag,
    drawGlobalCityLogo,
    drawCantonFlag,
    drawWeaponSprite,
    drawCoin,
    drawFighter,
    drawPlatformObject,
    drawLadderObject,
    drawVerticalPortal,
    drawTreasureChest,
    drawMysteryBox,
    drawBreakableCrate,
    drawLawnPlant,
    drawLawnmower,
    drawSunOrb,
    drawAirBoostRing,
    drawStreetHazard,
    drawGroundShockwave,
    drawWorldAtmosphereAndWeather,
    drawHolidayTree,
    drawHolidayGarland,
    drawHolidayFireworks,
    drawSummonedUnit,
    drawSpellZoneEffect,
    drawSkillProjectile,
    drawZurichRobotMech,
    drawPlayerDrone,
    drawResurrectionCeremony,
    drawResurrectionOverlayBanner,
    drawLevelUpCeremony,
    drawLevelUpOverlayBanner,
    drawPlayerStatusTimerBadge,
    drawParkedMicromobility,
    drawSwissPedestrian,
    drawSkillTargetReticle,
    drawMissionWaypointArrow,
    drawZoneWorld,
    isIso45View,
    isTrueIsoView,
    projectIso,
    unprojectIso,
    getIsoDepth,
    drawTrueIsoTram,
    drawIsoTree3D,
    drawTrueIsoWorldBase,
    pushUndergroundIsoRenderables,
    drawTrueIsoForegroundFrame,
    drawIsoPlatform3D,
    drawIsoCrate3D,
    drawIsoMysteryBox3D,
    drawIsoChest3D,
    drawIsoVerticalPortal3D,
    drawIsoMountainPeak3D,
    drawIsoSwissLakePierAndBoat3D,
    drawIsoRegaHelicopter3D,
    drawIsoMobilityCar3D,
    drawIsoPubliBikeDock3D,
    drawIsoGroundShockwave3D,
    worldZToScreenY,
    screenYToWorldZ,
    getIsoZShift,
    drawIso45TacticalMinimap,
    OPEN_WORLD_W,
    OPEN_WORLD_H,
    OPEN_WORLD_TILE_W,
    OPEN_WORLD_TILE_H,
    OPEN_WORLD_LANE_EW,
    OPEN_WORLD_LANE_NS,
    OPEN_WORLD_SHOP_OX,
    OPEN_WORLD_SHOP_OZ,
    OPEN_WORLD_BUS_STATION_OX,
    OPEN_WORLD_BUS_STATION_OZ,
    OPEN_WORLD_STATION_OX,
    OPEN_WORLD_STATION_OZ,
    OPEN_WORLD_METRO_TRANSFER_OX,
    OPEN_WORLD_METRO_TRANSFER_OZ,
    isAirportDistrictCell,
    getAirportAirfieldExpansion,
    OPEN_WORLD_PUBLIBIKE_OX,
    OPEN_WORLD_PUBLIBIKE_OZ,
    OPEN_WORLD_MOBILITY_OX,
    OPEN_WORLD_MOBILITY_OZ,
    isPedestrianTramBoulevard,
    getHighwayAt,
    getOpenWorldRoadElevation,
    resolveViaductLayerMovement,
    drawOpenWorldViaductDecks,
    renderOpenWorldLayeredRenderables,
    getCityTransitAgency,
    getDistrictStreetNames,
    isVehicleAtStationStop,
    getLaneOffsetForKind,
    isOpenWorldZone,
    isSpecialArenaZone,
    isSpecialArenaActive,
    getSpecialArenaConfig,
    getSwissOpenWorldHostZone,
    getSpecialArenaHostMeta,
    getOpenWorldBuildingPortals,
    SKI_RESORT_LAYOUT,
    getSkiCableHeightAt,
    getDistrictByZoneId,
    getExactCityCellAt,
    getDistrictAt,
    getOpenWorldShopDoors,
    setOpenWorldRegionForZone,
    getOpenWorldRegion,
    getOpenWorldRegionMeta,
    sameOpenWorldRegion,
    getActiveOpenWorldBounds,
    buildOpenWorldRouteWaypoints,
    resolveOpenWorldBuildingCollision,
    resolveOpenWorldVehicleCollision,
    isOpenWorldWater,
    createOpenWorldTrams,
    updateOpenWorldTrams,
    drawOpenWorldTram3D,
    drawOpenWorldGround,
    drawOpenWorldActiveMountainSkyline,
    pushOpenWorldRenderables,
    drawOpenWorldMinimap,
    getZoneGeoCoord,
    computeGeoDistanceKm,
    sampleGreatCircleRoute,
    drawIsoFlyingAirliner3D,
    drawOpenWorldGlobalFlightMap,
    getRailOperatorLivery,
    sampleRailRoutePoints,
    drawOpenWorldGlobalRailMap,
    syncAndUpdateOpenWorldPedestrians,
    syncAndUpdateOpenWorldTraffic,
    drawCaptiveRoli,
    drawShopInterior,
    drawCantonsModal,
    drawElevatorRideScene,
    drawTransitMenu,
    drawTransitRideScene
  } = window.ZCR;

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const VIEW_W = 1280;
  const VIEW_H = 720;
  const Z_MIN = 416;
  const Z_MAX = 696;
  const DOOR_THRESHOLD_Z = 394;

  function getCurOpenWorldW() {
    return getActiveOpenWorldBounds ? getActiveOpenWorldBounds().worldW : OPEN_WORLD_W || 24320;
  }
  function getCurOpenWorldH() {
    return getActiveOpenWorldBounds ? getActiveOpenWorldBounds().worldH : OPEN_WORLD_H || 12480;
  }
  function isBayAreaOpenWorld() {
    return Boolean(game.openWorldMode && getOpenWorldRegion && getOpenWorldRegion() === "bay_area");
  }
  function isSpecialArenaOpenWorld() {
    return Boolean(game.openWorldMode && isSpecialArenaActive && isSpecialArenaActive());
  }
  function getWorldMinZ() {
    if (isSpecialArenaOpenWorld()) {
      const ac = getSpecialArenaConfig ? getSpecialArenaConfig() : null;
      return ac ? ac.minZ : Z_MIN;
    }
    const az = getActiveZone ? getActiveZone() : null;
    if (!game.openWorldMode && az && az.isUnderground) return 310;
    return game.openWorldMode ? 55 : Z_MIN;
  }
  function getWorldMaxZ() {
    if (isSpecialArenaOpenWorld()) {
      const ac = getSpecialArenaConfig ? getSpecialArenaConfig() : null;
      return ac ? ac.maxZ : Z_MAX;
    }
    const az = getActiveZone ? getActiveZone() : null;
    if (!game.openWorldMode && az && az.isUnderground) return 756;
    return game.openWorldMode ? getCurOpenWorldH() - 55 : Z_MAX;
  }
  // Computes exact on-screen horizontal facing (+1 Right / -1 Left) for ANY (dx, dz) motion vector!
  // In 45° Isometric (+x -> Top-Right, +z -> Bottom-Right), screenX delta is proportional to (dx + dz);
  // in Classic 2.5D front view, screenX delta is proportional to dx. Prevents moonwalking/backward bears & shop entries!
  function getScreenFacingForDelta(dx, dz, fallback = 1) {
    const isIso = Boolean(isTrueIsoView && isTrueIsoView());
    const sdx = isIso ? (dx || 0) + (dz || 0) : dx || 0;
    if (Math.abs(sdx) > 0.15) return sdx >= 0 ? 1 : -1;
    return fallback || 1;
  }
  // Guarantees NO non-aerial, non-water enemy (bears, wolves, soldiers, bosses) can ever clip into a 3D building wall, deep water, or get buried underneath an elevated highway ramp/deck!
  function clampEnemyToOpenWorld(e, prevEX, prevEZ) {
    if (!game.openWorldMode || !e || e.isAerial || e.isParagliding || e.isHydroflying || e.inWater) return;
    const hasExplicitPrev = typeof prevEX === "number" && typeof prevEZ === "number" && (prevEX !== e.x || prevEZ !== e.z);
    const pX = hasExplicitPrev ? prevEX : (typeof e._lastOWX === "number" ? e._lastOWX : e.x);
    const pZ = hasExplicitPrev ? prevEZ : (typeof e._lastOWZ === "number" ? e._lastOWZ : e.z);
    if (resolveOpenWorldBuildingCollision) {
      const ow = resolveOpenWorldBuildingCollision(pX, pZ, e.x, e.z, ZONES, e.isEnemyTank ? 36 : 26);
      e.x = ow.x;
      e.z = ow.z;
    }
    if (!isSpecialArenaOpenWorld() && resolveViaductLayerMovement) {
      const vRes = resolveViaductLayerMovement(pX, pZ, e.x, e.z, e.roadLayer || 0, e.isEnemyTank ? 24 : 16);
      e.x = vRes.x;
      e.z = vRes.z;
      e.roadLayer = vRes.roadLayer;
      e.roadWy = vRes.wy;
    }
    if (isOpenWorldWater && isOpenWorldWater(e.x, e.z, ZONES)) {
      if (!isOpenWorldWater(pX, pZ, ZONES)) {
        e.x = pX;
        e.z = pZ;
      } else if (getDistrictAt) {
        const dH = getDistrictAt(e.x, e.z);
        if (dH) {
          e.x = dH.cx;
          e.z = dH.oz + 688;
        }
      }
    }
    // Keep non-aerial ground enemies strictly inside world bounds & outside encapsulated Airport Airside Runways!
    const owW = getCurOpenWorldW ? getCurOpenWorldW() : 2400;
    e.x = Math.max(68, Math.min(owW - 68, e.x));
    e.z = Math.max(getWorldMinZ() + 8, Math.min(getWorldMaxZ() - 8, e.z));
    if (getDistrictAt && isAirportDistrictCell) {
      const dAir = getDistrictAt(e.x, e.z);
      if (dAir && isAirportDistrictCell(dAir, ZONES[dAir.zoneId]) && e.z > dAir.oz + 532) {
        e.z = dAir.oz + 522;
        if ((e.vz || 0) > 0) e.vz = -Math.abs(e.vz);
      }
    }
    e._lastOWX = e.x;
    e._lastOWZ = e.z;
  }
  function getWorldMaxX(zone) {
    if (isSpecialArenaOpenWorld()) {
      const ac = getSpecialArenaConfig ? getSpecialArenaConfig() : null;
      return ((ac && ac.width) || (zone && zone.width) || 2400) - 42;
    }
    return game.openWorldMode ? getCurOpenWorldW() - 55 : ((zone && zone.width) || 2400) - 42;
  }

  function syncRetinaResolution() {
    // Cap 2D HUD overlay DPR at 1.5x (4x less compositing work on Retina Macs, still crystal sharp!)
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : null;
    const cssW = rect && rect.width >= 320 ? rect.width : VIEW_W;
    const cssH = rect && rect.height >= 200 ? rect.height : VIEW_H;
    const targetW = Math.round(cssW * dpr);
    const targetH = Math.round(cssH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    ctx.setTransform(canvas.width / VIEW_W, 0, 0, canvas.height / VIEW_H, 0, 0);
  }
  syncRetinaResolution();
  window.addEventListener("resize", syncRetinaResolution);
  if (typeof document !== "undefined" && document.addEventListener) {
    document.addEventListener("fullscreenchange", syncRetinaResolution);
  }

  // --- INPUT STATE ---
  const keys = {};
  const justPressed = {};
  const lastDirTap = { left: 0, right: 0 };
  let dashIntent = 0;

  window.addEventListener("keydown", (e) => {
    const code = e.code;
    if (e.metaKey || code === "MetaLeft" || code === "MetaRight") {
      clearAllHeldKeys();
      return;
    }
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
    if (e.code === "MetaLeft" || e.code === "MetaRight") {
      clearAllHeldKeys();
      return;
    }
    keys[e.code] = false;
    if ((e.code === "ArrowLeft" || e.code === "KeyA") && dashIntent === -1) dashIntent = 0;
    if ((e.code === "ArrowRight" || e.code === "KeyD") && dashIntent === 1) dashIntent = 0;
  });

  function clearAllHeldKeys() {
    for (const k in keys) keys[k] = false;
    for (const k in justPressed) delete justPressed[k];
    dashIntent = 0;
  }

  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("blur", clearAllHeldKeys);
    window.addEventListener("contextmenu", clearAllHeldKeys);
  }
  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearAllHeldKeys();
    });
  }

  function syncHeaderButtonStates() {
    if (btnMission) btnMission.classList.toggle("active", game.mode === "dossier");
    if (btnCantons) btnCantons.classList.toggle("active", game.mode === "cantons");
    if (btnStats) btnStats.classList.toggle("active", game.mode === "stats");
  }

  function toggleOverlayModal(targetMode) {
    const canToggleFrom = ["street", "dossier", "cantons", "stats"];
    if (!canToggleFrom.includes(game.mode)) return;
    if (game.player && (game.player.resurrectTimer || 0) > 0) return;
    game.skillTarget = null;
    game.hitstopTimer = 0;
    if (game.mode === targetMode) {
      game.mode = "street";
    } else {
      game.mode = targetMode;
    }
    syncHeaderButtonStates();
    audio.sfxCursor();
  }

  // Header Buttons (Always-On Full 3D WebGL Engine — no 2D mode toggle button!)
  const btnHoliday = document.getElementById("btn-holiday");
  const btnLang = document.getElementById("btn-lang");
  const btnMission = document.getElementById("btn-mission");
  const btnCantons = document.getElementById("btn-cantons");
  const btnStats = document.getElementById("btn-stats");
  const btnCrt = document.getElementById("btn-crt");
  const btnMute = document.getElementById("btn-mute");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const screenWrapper = document.getElementById("screen-wrapper");
  const ThreeEngine = (window.ZCR && window.ZCR.ThreeEngine) || null;
  const threeBootOk = Boolean(ThreeEngine && screenWrapper && ThreeEngine.init(screenWrapper));

  function isThree3DActive() {
    if (!game || !game.useWebGL3D || !ThreeEngine || !ThreeEngine.isAvailable()) return false;
    // ALL 159 Zones — Open-World Cities, ALL 12 Special Arenas (Ski Resorts, Paragliding, Hallenbad Pool,
    // Prime Tower 18F/35F, Air Base, Nuclear Plant, Gotthard Bunker, Tank Battle, Zombie Lawn, Great Wall),
    // Interlaken Ost, AND all B1 Underground & 2F Rooftop Vertical Sub-Scenes — render through our unified Web-AAA 3D Engine!
    const streetModes = [
      "street", "shop", "portal_anim", "scene_transition", "dialogue",
      "dossier", "transit_menu", "cantons", "stats", "game_over", "altar_revive"
    ];
    if (!streetModes.includes(game.mode)) return false;
    const z = typeof getActiveZone === "function" ? getActiveZone() : null;
    if (!z) return false;
    if (game.openWorldAirFlight && (game.openWorldAirFlight.worldMapAlpha || 0) > 0.04) return false;
    if (game.openWorldRailTrip && (game.openWorldRailTrip.worldMapAlpha || 0) > 0.04) return false;
    return true;
  }

  syncDOMLanguage();

  if (btnFullscreen) {
    const updateFsLabel = () => {
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      btnFullscreen.textContent = isFs ? "⛶ EXIT" : "⛶ FULL";
      btnFullscreen.classList.toggle("active", isFs);
    };
    btnFullscreen.addEventListener("click", (e) => {
      if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      try {
        if (!isFs) {
          const el = document.documentElement;
          if (el.requestFullscreen) el.requestFullscreen();
          else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
        } else {
          if (document.exitFullscreen) document.exitFullscreen();
          else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        }
      } catch (_) {}
      setTimeout(() => {
        updateFsLabel();
        syncRetinaResolution();
      }, 120);
    });
    document.addEventListener("fullscreenchange", () => {
      updateFsLabel();
      syncRetinaResolution();
    });
  }

  if (btnHoliday) {
    btnHoliday.addEventListener("click", (e) => {
      if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
      const on = toggleHolidayMode ? toggleHolidayMode() : false;
      if (on && audio.sfxHolidayBells) audio.sfxHolidayBells();
      else audio.sfxCursor();
      if (audio.desiredTrack) {
        audio.playMusic(audio.desiredTrack, true);
      }
    });
  }

  if (btnLang) {
    btnLang.addEventListener("click", (e) => {
      if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
      cycleLang();
      audio.sfxCursor();
    });
  }

  btnCrt.addEventListener("click", (e) => {
    if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
    const active = screenWrapper.classList.toggle("crt");
    btnCrt.classList.toggle("active", active);
    btnCrt.textContent = active ? t("btnCrtOn") : t("btnCrtOff");
  });

  btnMute.addEventListener("click", (e) => {
    if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
    const muted = audio.toggleMute();
    btnMute.textContent = muted ? t("btnSoundOff") : t("btnSoundOn");
  });

  btnMission.addEventListener("click", (e) => {
    if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
    toggleOverlayModal("dossier");
  });

  if (btnCantons) {
    btnCantons.addEventListener("click", (e) => {
      if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
      toggleOverlayModal("cantons");
    });
  }

  btnStats.addEventListener("click", (e) => {
    if (e && e.currentTarget && e.currentTarget.blur) e.currentTarget.blur();
    toggleOverlayModal("stats");
  });

  function mapMinimapPointToWorld(mx, my) {
    const mr = game && game._minimapMapRect;
    if (!mr || mx < mr.x || mx > mr.x + mr.w || my < mr.y || my > mr.y + mr.h) return null;
    const uRaw = (mx - mr.x) / Math.max(1, mr.w);
    const vRaw = (my - mr.y) / Math.max(1, mr.h);
    if (mr.yrdCity && Number.isFinite(mr.viewMinX) && Number.isFinite(mr.viewMaxX) && Number.isFinite(mr.viewMinZ) && Number.isFinite(mr.viewMaxZ)) {
      const wx = mr.viewMinX + uRaw * (mr.viewMaxX - mr.viewMinX);
      const wz = mr.viewMinZ + vRaw * (mr.viewMaxZ - mr.viewMinZ);
      return {
        wx: Math.max(120, Math.min(mr.worldW - 120, wx)),
        wz: Math.max(120, Math.min(mr.worldH - 120, wz))
      };
    }
    const u = mr.isShanghai ? (uRaw - 0.05) / 0.90 : mr.isMultiCity ? (uRaw - 0.04) / 0.92 : uRaw;
    const v = mr.isShanghai ? (vRaw - 0.09) / 0.86 : mr.isMultiCity ? (vRaw - 0.06) / 0.88 : vRaw;
    return {
      wx: Math.max(120, Math.min(mr.worldW - 120, u * mr.worldW)),
      wz: Math.max(120, Math.min(mr.worldH - 120, v * mr.worldH))
    };
  }

  function clampMapPan(panX, panZ) {
    if (!game || !game.player) return { x: 0, z: 0 };
    const p = game.player;
    const zone = getActiveZone();
    if (game.openWorldMode && !isSpecialArenaOpenWorld()) {
      const wW = getCurOpenWorldW();
      const wH = getCurOpenWorldH();
      const tx = Math.max(120, Math.min(wW - 120, p.x + panX));
      const tz = Math.max(120, Math.min(wH - 120, p.z + panZ));
      return { x: tx - p.x, z: tz - p.z };
    }
    const maxW = zone ? zone.width : VIEW_W;
    const tx = Math.max(160, Math.min(Math.max(160, maxW - 160), p.x + panX));
    const tz = Math.max(440, Math.min(640, p.z + panZ));
    return { x: tx - p.x, z: tz - p.z };
  }

  function recenterMap(instant = false) {
    if (!game) return;
    game.mapPanDragging = false;
    game.mapPanMinimapDrag = false;
    if (instant) {
      game.mapPanX = 0;
      game.mapPanZ = 0;
      game.mapPanReturning = false;
    } else {
      game.mapPanReturning = true;
    }
  }

  function panMapBy(dxWorld, dzWorld) {
    if (!game || !game.player) return { x: 0, z: 0 };
    game.mapPanReturning = false;
    const cl = clampMapPan((game.mapPanX || 0) + (dxWorld || 0), (game.mapPanZ || 0) + (dzWorld || 0));
    game.mapPanX = cl.x;
    game.mapPanZ = cl.z;
    return cl;
  }

  if (typeof canvas.addEventListener === "function") {
    canvas.addEventListener("contextmenu", (e) => {
      if (isThree3DActive()) e.preventDefault();
      clearAllHeldKeys();
    });
  }

  // Live Mouse Tracking, Click-and-Drag 1-to-1 Map Panning, Right-Drag 3D Camera Orbit & Minimap Scrubbing!
  canvas.addEventListener("mousedown", (e) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    const mx = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    const my = ((e.clientY - rect.top) / rect.height) * VIEW_H;
    game.mouse.screenX = mx;
    game.mouse.screenY = my;
    game.mouse.active = true;
    if (game.mode !== "street" || !game.player || (game.player.resurrectTimer || 0) > 0) return;
    if (game.openWorldRegaFlight || game.openWorldAirFlight || game.openWorldRailTrip || game.openWorldExpressRide) return;
    if (my <= 128) return;
    // Right-Click Drag OR Alt+Left-Drag in Three.js 3D Mode -> Smoothly Orbit 3D Camera Around City!
    if ((e.button === 2 || (e.button === 0 && e.altKey)) && isThree3DActive()) {
      e.preventDefault();
      game.orbitDragging = true;
      game.orbitStartMx = mx;
      game.orbitStartMy = my;
      if (canvas.style) canvas.style.cursor = "grabbing";
      return;
    }
    // Skip interactive HUD pills (zoom, orbit, recenter, minimap header toggle)
    if (game._orbitHudRects && isThree3DActive()) {
      const or = game._orbitHudRects;
      for (const key of ["left", "reset", "right"]) {
        const b = or[key];
        if (b && mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h) return;
      }
    }
    if (game._zoomHudRects) {
      const zr = game._zoomHudRects;
      for (const key of ["minus", "reset", "plus", "recenter"]) {
        const b = zr[key];
        if (b && mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h) return;
      }
    }
    // Minimap Click/Drag -> Jump & Pan Camera Across the Entire Open World!
    const mmWorld = mapMinimapPointToWorld(mx, my);
    if (mmWorld) {
      game.mapPanMinimapDrag = true;
      game.mapPanMoved = true;
      game.mapPanReturning = false;
      game.clickMoveTarget = null;
      const cl = clampMapPan(mmWorld.wx - game.player.x, mmWorld.wz - game.player.z);
      game.mapPanX = cl.x;
      game.mapPanZ = cl.z;
      if (canvas.style) canvas.style.cursor = "grabbing";
      return;
    }
    if (e.button === 0 || e.button === 1 || e.button === 2) {
      game.mapPanDragging = true;
      game.mapPanMoved = false;
      game.mapPanStartMx = mx;
      game.mapPanStartMy = my;
      game.mapPanStartPanX = game.mapPanX || 0;
      game.mapPanStartPanZ = game.mapPanZ || 0;
      game.mapPanStartCamX = Number.isFinite(game.isoCamX) ? game.isoCamX : game.player.x;
      game.mapPanStartCamZ = Number.isFinite(game.isoCamZ) ? game.isoCamZ : game.player.z;
    }
  });

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    const mx = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    const my = ((e.clientY - rect.top) / rect.height) * VIEW_H;
    game.mouse.screenX = mx;
    game.mouse.screenY = my;
    game.mouse.active = true;

    if (game.orbitDragging && isThree3DActive() && ThreeEngine) {
      const dx = mx - (game.orbitStartMx || mx);
      const dy = my - (game.orbitStartMy || my);
      game.orbitStartMx = mx;
      game.orbitStartMy = my;
      ThreeEngine.orbitBy(-dx * 0.0065, dy * 0.0042);
      return;
    }

    if (game.mapPanMinimapDrag && game.mode === "street" && game.player) {
      const mmWorld = mapMinimapPointToWorld(mx, my);
      if (mmWorld) {
        const cl = clampMapPan(mmWorld.wx - game.player.x, mmWorld.wz - game.player.z);
        game.mapPanX = cl.x;
        game.mapPanZ = cl.z;
      }
      return;
    }

    if (game.mapPanDragging && game.mode === "street" && game.player) {
      const dMx = mx - (game.mapPanStartMx || mx);
      const dMy = my - (game.mapPanStartMy || my);
      if (!game.mapPanMoved && Math.hypot(dMx, dMy) > 6) {
        game.mapPanMoved = true;
        game.mapPanReturning = false;
        game.clickMoveTarget = null;
        if (canvas.style) canvas.style.cursor = "grabbing";
      }
      if (game.mapPanMoved) {
        const curZ = typeof game.cameraZoom === "number" ? Math.max(0.36, Math.min(2.1, game.cameraZoom)) : 1.0;
        const sZmx = VIEW_W * 0.5 + (game.mapPanStartMx - VIEW_W * 0.5) / curZ;
        const sZmy = VIEW_H * 0.5 + (game.mapPanStartMy - VIEW_H * 0.5) / curZ;
        const cZmx = VIEW_W * 0.5 + (mx - VIEW_W * 0.5) / curZ;
        const cZmy = VIEW_H * 0.5 + (my - VIEW_H * 0.5) / curZ;
        let dwx, dwz;
        if (isThree3DActive() && ThreeEngine) {
          const w0 = ThreeEngine.unprojectScreenToGround(game.mapPanStartMx, game.mapPanStartMy, 0);
          const w1 = ThreeEngine.unprojectScreenToGround(mx, my, 0);
          if (w0 && w1) {
            dwx = w0.wx - w1.wx;
            dwz = w0.wz - w1.wz;
          } else {
            dwx = (game.mapPanStartMx - mx) / curZ;
            dwz = (game.mapPanStartMy - my) / curZ;
          }
        } else if (unprojectIso) {
          const w0 = unprojectIso(sZmx, sZmy, game.mapPanStartCamX, game.mapPanStartCamZ, 0);
          const w1 = unprojectIso(cZmx, cZmy, game.mapPanStartCamX, game.mapPanStartCamZ, 0);
          dwx = w0.wx - w1.wx;
          dwz = w0.wz - w1.wz;
        } else {
          dwx = (game.mapPanStartMx - mx) / curZ;
          dwz = (game.mapPanStartMy - my) / curZ;
        }
        const cl = clampMapPan((game.mapPanStartPanX || 0) + dwx, (game.mapPanStartPanZ || 0) + dwz);
        game.mapPanX = cl.x;
        game.mapPanZ = cl.z;
      }
    }
  });

  function endMapPanDrag() {
    if (!game) return;
    if (game.mapPanMoved || game.mapPanMinimapDrag || game.orbitDragging) {
      game._suppressNextClick = true;
    }
    game.orbitDragging = false;
    game.mapPanDragging = false;
    game.mapPanMinimapDrag = false;
    game.mapPanMoved = false;
    if (canvas && canvas.style) canvas.style.cursor = "";
  }
  window.addEventListener("mouseup", endMapPanDrag);
  canvas.addEventListener("mouseleave", endMapPanDrag);

  const USER_ZOOM_MIN = 0.42;
  const USER_ZOOM_MAX = 2.1;
  function adjustUserZoom(val, isAbsolute = false, snapDefault = false) {
    if (!game) return 1.0;
    const cur = typeof game.userZoomTarget === "number" ? game.userZoomTarget : 1.0;
    let next = isAbsolute ? Number(val) : cur * Number(val);
    if (!Number.isFinite(next)) next = 1.0;
    next = Math.max(USER_ZOOM_MIN, Math.min(USER_ZOOM_MAX, next));
    if (snapDefault && Math.abs(next - 1.0) < 0.045) next = 1.0;
    game.userZoomTarget = Number(next.toFixed(3));
    game.zoomHudFlash = 75;
    return game.userZoomTarget;
  }

  canvas.addEventListener("wheel", (e) => {
    if (game.mode === "transit_menu" && game.transitState) {
      const cityZones = getZonesInSelectedGroup();
      if (!cityZones || cityZones.length <= 1) return;
      e.preventDefault();
      const dir = e.deltaY >= 0 ? 1 : -1;
      game.transitState.zoneRow = Math.max(0, Math.min(cityZones.length - 1, (game.transitState.zoneRow || 0) + dir));
      syncValidTransitMode();
      audio.sfxCursor();
      return;
    }
    if (game.mode === "street") {
      // Smooth interactive zoom-in (up to 1.75x detail view) & zoom-out (down to 0.42x panoramic cityscape) via wheel or trackpad pinch!
      e.preventDefault();
      const clampedDelta = Math.max(-140, Math.min(140, e.deltaY || 0));
      const factor = Math.exp(-clampedDelta * (e.ctrlKey ? 0.0085 : 0.0016));
      adjustUserZoom(factor, false, false);
    }
  }, { passive: false });

  // Mouse Click Support across Screens!
  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * VIEW_W;
    const my = ((e.clientY - rect.top) / rect.height) * VIEW_H;
    game.mouse.screenX = mx;
    game.mouse.screenY = my;
    game.mouse.active = true;

    // Language Switcher Pills on Title, Start City Select & Hero Select Screens (top-right x: 936..1240, y: 18..68)
    if ((game.mode === "title" || game.mode === "city_select" || game.mode === "hero_select") && my >= 18 && my <= 68 && mx >= 936 && mx <= 1248) {
      const langIds = ["en", "zh", "de"];
      const lIdx = Math.min(2, Math.floor((mx - 936) / 104));
      setLang(langIds[lIdx]);
      audio.sfxCursor();
      return;
    }

    // Tick Hero Level-Up Celebration Timer Across Street / Shop / Dialogue + Trigger Pending Street Pillar on Return!
    if (game.player) {
      if (game.mode === "street" && game.player.levelUpPendingStreetBurst) {
        game.player.levelUpPendingStreetBurst = false;
        game.player.levelUpMaxTimer = Math.max(game.player.levelUpMaxTimer || 210, 150);
        game.player.levelUpTimer = Math.max(game.player.levelUpTimer || 0, 150);
        game.shakeTimer = Math.max(game.shakeTimer || 0, 10);
        game.shakeMag = Math.max(game.shakeMag || 0, 4.5);
        game.groundWaves.push({ x: game.player.x, z: game.player.z, radius: 18, maxRadius: 175, life: 22, maxLife: 22, isPlayerWave: true });
        addHitSparks(game.player.x - game.camX, game.player.z - game.player.y - 44, "#fde047", 18);
      }
      if ((game.player.levelUpTimer || 0) > 0 && ["street", "portal_anim", "shop", "dialogue", "dossier"].includes(game.mode)) {
        game.player.levelUpTimer--;
        if (game.mode === "street" && game.player.levelUpTimer > 45 && game.player.levelUpTimer % 12 === 0) {
          addHitSparks(game.player.x - game.camX, game.player.z - game.player.y - 52, "#fde047", 3);
        }
      }
    }

    if (game.mode === "title") {
      openCitySelectNewGame();
      return;
    }

    if (game.mode === "city_select") {
      const cities = START_CITIES || [];
      for (let i = 0; i < cities.length; i++) {
        const r = getCitySelectTileRect ? getCitySelectTileRect(i) : { x: 20 + (i % 4) * 218, y: 76 + Math.floor(i / 4) * 74, w: 210, h: 68 };
        if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) {
          if (game.citySelectIndex === i) {
            confirmCitySelection();
          } else {
            game.citySelectIndex = i;
            audio.sfxCursor();
          }
          return;
        }
      }
      if (my >= 596 && my <= 662) {
        if (mx >= 20 && mx <= 256) {
          pickRandomCitySelection();
        } else {
          confirmCitySelection();
        }
        return;
      }
      if (mx >= 912 && mx <= 1244 && my >= 266 && my <= 576) {
        openHeroSelectNewGame();
        return;
      }
      if (mx >= 896 && mx <= 1260 && my >= 76 && my <= 588) {
        confirmCitySelection();
        return;
      }
      return;
    }

    if (game.mode === "hero_select") {
      for (let i = 0; i < MYTHIC_HEROES.length; i++) {
        const r = getHeroSelectTileRect ? getHeroSelectTileRect(i) : { x: 20 + (i % 4) * 218, y: 76 + Math.floor(i / 4) * 74, w: 210, h: 68 };
        if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) {
          if (game.heroSelectIndex === i) {
            confirmHeroSelection();
          } else {
            game.heroSelectIndex = i;
            audio.sfxCursor();
          }
          return;
        }
      }
      if (my >= 596 && my <= 662) {
        if (mx >= 20 && mx <= 256) {
          pickRandomHeroSelection();
        } else {
          confirmHeroSelection();
        }
        return;
      }
      if (mx >= 896 && mx <= 1260 && my >= 76 && my <= 588) {
        confirmHeroSelection();
        return;
      }
      return;
    }

    if (game.mode === "dialogue") {
      const rects = (game.rpg && game.rpg._uiRects && game.rpg._uiRects.dialogueChoices) || [];
      for (const r of rects) {
        if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) {
          selectDialogueChoice(r.idx);
          return;
        }
      }
      return;
    }

    if (game.mode === "game_over") {
      openCitySelectNewGame();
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
        openCitySelectNewGame();
      }
      return;
    }

    if (game.mode === "dossier") {
      // Clean 2-Tab RPG Story & Special Ops Board click handling!
      if (game.rpg && window.ZCR && window.ZCR.drawStoryAndCareerBoard && game.rpg._uiRects) {
        const ur = game.rpg._uiRects;
        for (const tb of ur.tabs || []) {
          if (mx >= tb.x && mx <= tb.x + tb.w && my >= tb.y && my <= tb.y + tb.h) {
            game.rpg.boardTab = tb.idx;
            audio.sfxCursor();
            return;
          }
        }
        if (ur.failActiveBtn && mx >= ur.failActiveBtn.x && mx <= ur.failActiveBtn.x + ur.failActiveBtn.w && my >= ur.failActiveBtn.y && my <= ur.failActiveBtn.y + ur.failActiveBtn.h) {
          resolveActiveRpgMission(false, "retreat");
          return;
        }
        for (const sb of ur.storyButtons || []) {
          if (mx >= sb.x && mx <= sb.x + sb.w && my >= sb.y && my <= sb.y + sb.h) {
            acceptRpgStoryMission(sb.missionId);
            game.mode = "street";
            syncHeaderButtonStates();
            return;
          }
        }
        for (const ob of ur.specialOpButtons || []) {
          if (mx >= ob.x && mx <= ob.x + ob.w && my >= ob.y && my <= ob.y + ob.h) {
            if (game.story) game.story.trackedMissionId = ob.opId;
            if (typeof ob.targetZoneId === "number" && ZONES[ob.targetZoneId] && game.zoneIndex !== ob.targetZoneId) {
              startSceneTransition({
                targetZoneId: ob.targetZoneId,
                spawnX: 240,
                verticalLevel: 0,
                speakArrival: true,
                kind: "deploy"
              });
            } else {
              game.mode = "street";
              syncHeaderButtonStates();
            }
            audio.sfxConfirm();
            return;
          }
        }
        if (ur.closeBtn && mx >= ur.closeBtn.x && mx <= ur.closeBtn.x + ur.closeBtn.w && my >= ur.closeBtn.y && my <= ur.closeBtn.y + ur.closeBtn.h) {
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
          return;
        }
        return;
      }
      const GL = GUIDE_LAYOUT;
      const entries = getGuideEntries ? getGuideEntries(game.story, game.zoneIndex) : [];
      if (GL && entries.length > 0) {
        // 1. Click a Mission Row in Left Sidebar
        if (mx >= GL.listX && mx <= GL.listX + GL.listW) {
          for (let i = 0; i < entries.length; i++) {
            const ry = GL.listY + i * GL.rowStep;
            if (my >= ry && my <= ry + GL.rowH) {
              const alreadySel = game.story.guideSelectedIndex === i;
              game.story.guideSelectedIndex = i;
              if (alreadySel) {
                game.story.trackedMissionId = entries[i].id;
                audio.sfxMissionComplete();
              } else {
                audio.sfxCursor();
              }
              return;
            }
          }
        }
        // 2. Click "★ TRACK THIS MISSION [T]" Button
        const tb = GL.trackBtn;
        if (mx >= tb.x && mx <= tb.x + tb.w && my >= tb.y && my <= tb.y + tb.h) {
          const selIdx = Math.max(0, Math.min(entries.length - 1, game.story.guideSelectedIndex || 0));
          game.story.trackedMissionId = entries[selIdx].id;
          audio.sfxMissionComplete();
          return;
        }
        // 3. Click "► DEPLOY / RESUME" Button or Outside Panel -> Close Guide
        const rb = GL.resumeBtn;
        const inResume = mx >= rb.x && mx <= rb.x + rb.w && my >= rb.y && my <= rb.y + rb.h;
        const outside =
          mx < GL.panelX || mx > GL.panelX + GL.panelW || my < GL.panelY || my > GL.panelY + GL.panelH;
        if (inResume || outside) {
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
        }
        return;
      }
      game.mode = "street";
      syncHeaderButtonStates();
      audio.sfxCursor();
      return;
    }

    if (game.mode === "cantons") {
      game.mode = "street";
      syncHeaderButtonStates();
      audio.sfxCursor();
      return;
    }

    if (game.mode === "stats") {
      game.mode = "street";
      syncHeaderButtonStates();
      audio.sfxCursor();
      return;
    }

    if (game.mode === "victory") {
      game.mode = "street";
      audio.playMusic(getZoneLocalMusic(ZONES[game.zoneIndex]));
      return;
    }

    if (game.mode === "transit_ride") {
      const r = game.transitRide;
      if (r && r.phase === "boarding") {
        r.phase = "cruising";
        r.phaseTimer = 0;
      } else if (r && r.phase === "cruising" && ["sbb", "tgv", "via_rail", "bart", "caltrain", "euro_rail", "tram", "bus"].includes(r.mode)) {
        r.phase = "alighting";
        r.phaseTimer = 52;
        r.phaseMaxTimer = 52;
        r.timer = 0;
        if (audio.sfxSlideDoor) audio.sfxSlideDoor(true);
      } else {
        finishTransitRide();
      }
      return;
    }

    if (game.mode === "elevator_ride") {
      finishElevatorRide();
      return;
    }

    if (game.mode === "street") {
      if (game._suppressNextClick) {
        game._suppressNextClick = false;
        return;
      }
      // Clickable 3D Angle & Street-Level Pitch Controls Pill (Bottom-Left Right Beside Zoom Bar: [⟲] [3D 45°] [⟳] [▲] [▼]!)
      if (game._orbitHudRects && isThree3DActive() && ThreeEngine) {
        const or = game._orbitHudRects;
        if (mx >= or.left.x && mx <= or.left.x + or.left.w && my >= or.left.y && my <= or.left.y + or.left.h) {
          ThreeEngine.orbitBy(-Math.PI / 12, 0);
          audio.sfxCursor();
          return;
        }
        if (mx >= or.reset.x && mx <= or.reset.x + or.reset.w && my >= or.reset.y && my <= or.reset.y + or.reset.h) {
          ThreeEngine.resetOrbit();
          audio.sfxCursor();
          return;
        }
        if (mx >= or.right.x && mx <= or.right.x + or.right.w && my >= or.right.y && my <= or.right.y + or.right.h) {
          ThreeEngine.orbitBy(Math.PI / 12, 0);
          audio.sfxCursor();
          return;
        }
        if (or.pitchUp && mx >= or.pitchUp.x && mx <= or.pitchUp.x + or.pitchUp.w && my >= or.pitchUp.y && my <= or.pitchUp.y + or.pitchUp.h) {
          ThreeEngine.orbitBy(0, 0.14);
          audio.sfxCursor();
          return;
        }
        if (or.pitchDown && mx >= or.pitchDown.x && mx <= or.pitchDown.x + or.pitchDown.w && my >= or.pitchDown.y && my <= or.pitchDown.y + or.pitchDown.h) {
          ThreeEngine.orbitBy(0, -0.14);
          audio.sfxCursor();
          return;
        }
      }
      // Clickable Interactive Camera Zoom & Map Recenter Control Pill (Bottom-Left: [-] / 100% / [+] / [⌖ CENTER]!)
      if (game._zoomHudRects) {
        const zr = game._zoomHudRects;
        if (mx >= zr.minus.x && mx <= zr.minus.x + zr.minus.w && my >= zr.minus.y && my <= zr.minus.y + zr.minus.h) {
          adjustUserZoom(1 / 1.18, false, true);
          audio.sfxCursor();
          return;
        }
        if (mx >= zr.plus.x && mx <= zr.plus.x + zr.plus.w && my >= zr.plus.y && my <= zr.plus.y + zr.plus.h) {
          adjustUserZoom(1.18, false, true);
          audio.sfxCursor();
          return;
        }
        if (mx >= zr.reset.x && mx <= zr.reset.x + zr.reset.w && my >= zr.reset.y && my <= zr.reset.y + zr.reset.h) {
          adjustUserZoom(1.0, true, false);
          recenterMap(false);
          audio.sfxCursor();
          return;
        }
        if (zr.recenter && mx >= zr.recenter.x && mx <= zr.recenter.x + zr.recenter.w && my >= zr.recenter.y && my <= zr.recenter.y + zr.recenter.h) {
          recenterMap(false);
          audio.sfxCursor();
          return;
        }
      }
      if (game.player && (game.player.resurrectTimer || 0) > 0) return;
      const activeSkills = (game.player && game.player.heroSkills) || HERO_SKILLS;
      if (my >= 9 && my <= 55) {
        for (let i = 0; i < activeSkills.length; i++) {
          const sx = 520 + i * 114;
          if (mx >= sx && mx <= sx + 108) {
            triggerSkillSlot(i);
            return;
          }
        }
      }
      // Clickable Live Mission Objective Strip (y: 66..94) -> Open Mission Guide Immediately!
      if (my >= 66 && my <= 94) {
        toggleOverlayModal("dossier");
        return;
      }
      // Clickable 26-Cantons Progress Pill (top-left x: 12..246, y: 98..128)
      if (mx >= 12 && mx <= 246 && my >= 98 && my <= 128) {
        toggleOverlayModal("cantons");
        return;
      }
      // Clickable Mission Guide HUD Pill (top-left x: 254..468, y: 98..128)
      if (mx >= 254 && mx <= 468 && my >= 98 && my <= 128) {
        toggleOverlayModal("dossier");
        return;
      }
      const clickZoom = typeof game.cameraZoom === "number" ? Math.max(0.36, Math.min(1.85, game.cameraZoom)) : 1.0;
      const zmx = VIEW_W * 0.5 + (mx - VIEW_W * 0.5) / clickZoom;
      const zmy = VIEW_H * 0.5 + (my - VIEW_H * 0.5) / clickZoom;
      // Click directly on an unopened Serendipity (?) Box on screen -> Smash & Open It Effortlessly!
      if (game.player && my > 128 && Array.isArray(game.mysteryBoxes) && game.mysteryBoxes.length > 0) {
        const use3dMb = isThree3DActive() && ThreeEngine;
        const useIsoClickMb = Boolean(projectIso);
        for (const mb of game.mysteryBoxes) {
          if (mb.opened) continue;
          const ptMb = use3dMb
            ? ThreeEngine.projectWorldToScreen(mb.x, (mb.y || 0) + 18, mb.z)
            : useIsoClickMb
            ? projectIso(mb.x, mb.z, (mb.y || 0) + 18, game.isoCamX || game.player.x, game.isoCamZ || game.player.z)
            : { sx: mb.x - game.camX, sy: (worldZToScreenY ? worldZToScreenY(mb.z) : mb.z) - (mb.y || 0) - 18 };
          const hitMx = use3dMb ? mx : zmx;
          const hitMy = use3dMb ? my : zmy;
          if (Math.hypot(hitMx - ptMb.sx, hitMy - ptMb.sy) <= 52 / Math.min(1.0, clickZoom)) {
            const dP = Math.hypot(mb.x - game.player.x, mb.z - game.player.z);
            if (dP <= 320 || game.player.combatRange === "ranged") {
              game.player.facing = mb.x >= game.player.x ? 1 : -1;
              triggerMysteryBox(mb);
              return;
            }
          }
        }
      }
      // Driving Swiss Panzer 87 Tank -> Left-Click Anywhere on Battlefield Aims Turret & Fires 120mm Cannon!
      if (game.player && game.player.inTank && (game.player.tankHp || 0) > 0 && my > 128) {
        const use3dTank = isThree3DActive() && ThreeEngine;
        const useIsoClick = Boolean(unprojectIso);
        const clickWorld = (use3dTank && ThreeEngine.unprojectScreenToGround(mx, my, 0)) || (useIsoClick
          ? unprojectIso(zmx, zmy, game.isoCamX || game.player.x, game.isoCamZ || game.player.z, 0)
          : { wx: zmx + game.camX, wz: screenYToWorldZ ? screenYToWorldZ(zmy) : zmy });
        const dxClick = clickWorld.wx - game.player.x;
        if (Math.abs(dxClick) > 12) {
          game.player.facing = dxClick >= 0 ? 1 : -1;
        }
        const turretY = use3dTank
          ? ThreeEngine.projectWorldToScreen(game.player.x, 55, game.player.z).sy
          : useIsoClick
          ? projectIso(game.player.x, game.player.z, 55, game.isoCamX || game.player.x, game.isoCamZ || game.player.z).sy
          : (worldZToScreenY ? worldZToScreenY(game.player.z) : game.player.z) - 55;
        const dyClick = (use3dTank ? my : zmy) - turretY;
        const rawPitch = Math.atan2(dyClick, Math.max(45, Math.abs(dxClick)));
        game.player.tankBarrelPitch = Math.max(-0.42, Math.min(0.18, rawPitch));
        performPlayerAttack("punch", clickWorld.wz);
        return;
      }
      // Single Left-Click on Map Ground -> Smooth Click-to-Move Hero Navigation (Never Interferes with Minimap/HUD/Skill Target!)
      if (
        game.player &&
        my > 128 &&
        !game.skillTarget &&
        !game.openWorldRegaFlight &&
        !game.openWorldAirFlight &&
        !game.openWorldRailTrip &&
        !game.openWorldExpressRide &&
        !mapMinimapPointToWorld(mx, my)
      ) {
        const use3dMove = isThree3DActive() && ThreeEngine;
        const useIsoMove = Boolean(unprojectIso);
        const destW = (use3dMove && ThreeEngine.unprojectScreenToGround(mx, my, 0)) || (useIsoMove
          ? unprojectIso(zmx, zmy, game.isoCamX || game.player.x, game.isoCamZ || game.player.z, 0)
          : { wx: zmx + game.camX, wz: screenYToWorldZ ? screenYToWorldZ(zmy) : zmy });
        const zoneNow = getActiveZone();
        const maxWx = game.openWorldMode && !isSpecialArenaOpenWorld() ? getCurOpenWorldW() - 55 : (zoneNow ? zoneNow.width - 42 : VIEW_W);
        const minWz = game.openWorldMode && !isSpecialArenaOpenWorld() ? 55 : getWorldMinZ();
        const maxWz = game.openWorldMode && !isSpecialArenaOpenWorld() ? getCurOpenWorldH() - 55 : getWorldMaxZ();
        const clX = Math.max(55, Math.min(maxWx, destW.wx));
        const clZ = Math.max(minWz, Math.min(maxWz, destW.wz));
        if (Math.hypot(clX - game.player.x, clZ - game.player.z) > 20) {
          game.clickMoveTarget = { x: clX, z: clZ, pulse: 28, stuckTicks: 0 };
          game.mapPanReturning = true;
        }
        return;
      }
    }

    if (game.mode === "transit_menu") {
      const ts = game.transitState;
      if (my >= 90 && my <= 140) {
        if (mx >= 936 && mx <= 1222) return buyTransitSwisslos();
      }

      if (mx >= 58 && mx <= 306 && my >= 566 && my <= 630) return travelToRandomUnvisitedDestination();
      if (mx >= 1006 && mx <= 1222 && my >= 644 && my <= 682) return closeTransitBoard();

      const reachableGroups = getReachableCityGroups(game.zoneIndex, ts.stationMode);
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
      const MAX_VISIBLE_ROWS = 7;
      const clampedRow = Math.min(ts.zoneRow || 0, Math.max(0, cityZones.length - 1));
      const scrollStart =
        cityZones.length > MAX_VISIBLE_ROWS
          ? Math.max(0, Math.min(cityZones.length - MAX_VISIBLE_ROWS, clampedRow - Math.floor(MAX_VISIBLE_ROWS / 2)))
          : 0;
      const visibleCount = Math.min(MAX_VISIBLE_ROWS, cityZones.length);
      const rowStep = visibleCount >= 7 ? 57 : 64;
      const rowH = rowStep - 5;
      for (let vIdx = 0; vIdx < visibleCount; vIdx++) {
        const rIdx = scrollStart + vIdx;
        const ry = 152 + vIdx * rowStep;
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
        const vModes =
          ts.stationMode === "bus"
            ? ["bus"]
            : targetZ.shDistrictId
            ? ["sbb", "bus", "taxi"]
            : getStationFilteredModes(game.zoneIndex, targetZ.id, ts.stationMode);
        if (vModes.length > 0 && my >= 574 && my <= 622) {
          const slotW = Math.min(215, Math.floor(868 / vModes.length) - 8);
          for (let mIdx = 0; mIdx < vModes.length; mIdx++) {
            const bx = 336 + mIdx * (slotW + 10);
            if (mx >= bx && mx <= bx + slotW) {
              ts.selectedMode = vModes[mIdx];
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
      if (!shop) return;
      const count = shop.items.length + 1;
      const layout = window.ZCR.getShopRowLayout
        ? window.ZCR.getShopRowLayout(count)
        : { yTop: 432, rowStep: Math.min(42, Math.floor(214 / Math.max(1, count))) };
      for (let idx = 0; idx < count; idx++) {
        const rowTop = layout.yTop + idx * layout.rowStep;
        if (mx >= 36 && mx <= 796 && my >= rowTop && my <= rowTop + layout.rowStep - 2) {
          game.shopState.cursor = idx;
          confirmShopSelection();
          return;
        }
      }
    }
  });

  // --- GAME STATE ---
  let uidCounter = 1;

  function loadSavedHeroSelectIndex() {
    try {
      if (typeof localStorage !== "undefined") {
        const savedId = localStorage.getItem("zcr_last_hero_id");
        if (savedId) {
          const resolved = getHeroById(savedId);
          const foundIdx = MYTHIC_HEROES.findIndex((h) => h.id === resolved.id);
          if (foundIdx >= 0) return foundIdx;
        }
      }
    } catch (_) {}
    return 0; // Start cleanly at index 0 (Zürich ZH — first Swiss Canton in roster)!
  }

  function saveHeroSelectId(heroId) {
    try {
      if (typeof localStorage !== "undefined" && heroId) {
        localStorage.setItem("zcr_last_hero_id", heroId);
      }
    } catch (_) {}
  }

  const game = {
    sessionId: 0,
    mode: "title", // title | city_select | hero_select | job_select | dialogue | altar_revive | dossier | street | shop | transit_menu | transit_ride | elevator_ride | stats | victory
    heroSelectIndex: loadSavedHeroSelectIndex(),
    citySelectIndex: 0,
    jobSelectIndex: 0,
    rpg: null,
    altarState: { message: "" },
    gameOverInfo: null,
    zoneIndex: 1,
    verticalLevel: 0,
    activeZoneObj: null,
    verticalPortals: [],
    camX: 0,
    bannerTimer: 0,
    fountainCooldown: 0,
    warnCooldown: 0,
    bossDefeated: false,
    story: createStoryState(),
    visitedCities: new Set(),
    visitedZones: new Set(),
    completedCantons: new Set(),
    caughtAirports: new Set(),
    clearedPrimeFloors: new Set(),
    openedChests: new Set(),
    worldMinutes: 630, // Starts at 10:30 AM on Bahnhofstrasse!
    clockTick: 0,
    timePhase: "day",
    isNight: false,
    nocturnalEpochs: 0,
    zoneRespawnState: {},
    weather: "sunny", // sunny | rainy | snowy | indoor
    weatherTimer: 2100,
    cameraView: "iso45", // Permanent 3D Camera (adjust angle seamlessly via Bottom-Left 3D Angle bar, Right-Drag, or [ / ])
    useWebGL3D: threeBootOk, // Always-On Hardware Three.js WebGL 3D Engine
    orbitDragging: false,
    cameraZoom: 1.0, // Smooth Interactive Zoom (0.42x panoramic cityscape .. 1.75x close-up craft) + Scenic Rail/Flight Zoom!
    userZoom: 1.0,
    userZoomTarget: 1.0,
    zoomHudFlash: 0,
    mapPanX: 0,
    mapPanZ: 0,
    mapPanDragging: false,
    mapPanMinimapDrag: false,
    mapPanMoved: false,
    mapPanReturning: false,
    _suppressNextClick: false,
    clickMoveTarget: null,
    isoCamX: 640,
    isoCamZ: 556,
    openWorldMode: false,
    openWorldTrams: createOpenWorldTrams ? createOpenWorldTrams() : [],
    openWorldExpressRide: null,
    openWorldRegaFlight: null,
    openWorldAirFlight: null,
    openWorldRailTrip: null,
    activeSkiLiftRide: null,
    slalomCleared: {},
    slalomResetTimer: 0,
    lastSkiValleyHostId: null,
    lastTahoeHostId: null,
    missionPeakPhotoTaken: false,
    selfDriveNav: null,
    openWorldSpawnedDistricts: new Set(),
    hitstopTimer: 0,
    shakeTimer: 0,
    shakeMag: 0,
    transitionAlpha: 0,
    sceneTransition: null,
    zoneGateCooldown: 0,
    tram: { x: -560, dir: 1, speed: 4.8, waitTimer: 80, bellPlayed: false },
    mouse: { screenX: 640, screenY: 540, active: false },
    skillTarget: null,
    shopState: { shopId: null, cursor: 0, message: "", talkTimer: 0, eatingAnim: 0 },
    transitState: { cityTab: 0, zoneRow: 0, selectedMode: "sbb", stationMode: null, message: "" },
    transitRide: { mode: "sbb", targetZoneId: 0, fareToBill: 0, usedEasyRide: false, receiptText: "", timer: 0 },
    elevatorRide: { fromFloor: 1, toFloor: 18, targetZoneId: 19, timer: 0, totalTimer: 120 },
    player: null,
    enemies: [],
    pedestrians: [],
    civVehicles: [],
    platforms: [],
    ladders: [],
    chests: [],
    mysteryBoxes: [],
    crates: [],
    lawnPlants: [],
    lawnmowers: [],
    sunOrbs: [],
    airRings: [],
    sunEnergy: 100,
    sunSpawnTimer: 160,
    hazards: [],
    groundWaves: [],
    hazardKind: null,
    hazardSpawnCd: 999999,
    summons: [],
    enemyOrbs: [],
    coins: [],
    groundWeapons: [],
    thrownWeapons: [],
    chaosOrbs: [],
    spellZones: [],
    spellBeams: [],
    particles: [],
    bubbles: [],
    floatTexts: [],
    comboRank: {
      hits: 0,
      score: 0,
      timer: 0,
      maxTimer: 270,
      tier: -1,
      bestCombo: 0,
      bestTier: -1,
      flashTimer: 0,
      lastActionTag: "",
      recentVariety: []
    },
    perfectDodgeFlash: 0,
    dodgeGhosts: [],
    vaultCouriers: []
  };

  function applyHeroToPlayer(p, heroId, resetResources = false) {
    const hero = getHeroById(heroId);
    p.heroId = hero.id;
    p.heroStyle = hero.style;
    p.combatRange = hero.combatRange || "melee";
    p.projKind = hero.projKind || null;
    p.projColor = hero.projColor || hero.accent || "#fde047";
    p.projTrail = hero.projTrail || "#fde047";
    p.projSpeed = hero.projSpeed || 16.5;
    p._lastAttackWasRanged = false;
    p.cantonCode = hero.canton || "ZH";
    p.flagDress = hero.flagDress || null;
    p.cantonNameObj = hero.cantonName || null;
    p.homeZoneId = typeof hero.homeZoneId === "number" ? hero.homeZoneId : 0;
    p.heroNameObj = hero.name;
    p.name = locText(hero.name);
    p.shirt = hero.shirt;
    p.pants = hero.pants;
    p.skin = hero.skin;
    p.hair = hero.hair;
    p.accent = hero.accent;
    p.passive = hero.passive;
    p.heroSkills = hero.skills;
    p.starlightShieldTimer = 0;
    p.orchardHasteTimer = 0;

    const HP_PER_LEVEL = 24;
    const MP_PER_LEVEL = 36;
    const lvBonusHp = Math.max(0, p.level - 1) * HP_PER_LEVEL;
    const lvBonusMp = Math.max(0, p.level - 1) * MP_PER_LEVEL;
    const prevHpRatio = p.maxHp > 0 ? p.hp / p.maxHp : 1;
    const prevMpRatio = p.maxMp > 0 ? p.mp / p.maxMp : 1;

    p.maxHp = hero.baseHp + lvBonusHp;
    p.maxMp = hero.baseMp + lvBonusMp;
    p.hp = resetResources ? p.maxHp : Math.max(12, Math.round(p.maxHp * prevHpRatio));
    p.mp = resetResources ? p.maxMp : Math.max(10, Math.round(p.maxMp * prevMpRatio));
    p.ultTimer = 0;
    p.ultKind = null;
    p.demonTimer = 0;
    p.evasionBuffTimer = 0;
    p.reincarnationCd = 0;
    p.invulnShieldTimer = 0;
    p.windWalkTimer = 0;
    p.frostArmorTimer = 0;
    p.searingTimer = 0;
    p.roarTimer = 0;
    p.immolationTimer = 0;
    game.skillTarget = null;
    if (!p.skillCds) p.skillCds = {};
    for (const sk of hero.skills) {
      const k = sk.kind || sk.id;
      if (p.skillCds[k] === undefined) p.skillCds[k] = 0;
    }
  }

  function createPlayer(heroId = "paladin") {
    const p = {
      isPlayer: true,
      name: "Dawn Knight",
      heroId,
      heroStyle: "paladin",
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
      hydroflyGear: false,
      skiGear: false,
      paraglideGear: false,
      learnedSwiss: false,
      zrhCourierMet: false,
      inWater: false,
      isHydroflying: false,
      onSkis: false,
      isParagliding: false,
      paraglideMounted: false,
      waterGearMode: null, // "hydrofly" | "swim" | null
      ownedWatches: [],
      equippedWatch: null,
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
      immolationTimer: 0,
      demonTimer: 0,
      demonMaxTimer: 900,
      ultTimer: 0,
      ultMaxTimer: 780,
      ultKind: null,
      reincarnationCd: 0,
      resurrectTimer: 0,
      resurrectMaxTimer: 600,
      resurrectCost: 0,
      resurrectFree: false,
      levelUpTimer: 0,
      levelUpMaxTimer: 210,
      levelUpInfo: null,
      levelUpPendingStreetBurst: false,
      inRobot: false,
      robotModel: null,
      robotScale: 1.2,
      robotHp: 0,
      robotMaxHp: 0,
      robotBreakAnim: 0,
      parkedRobot: null,
      drones: [],
      stunTimer: 0,
      dizzyTimer: 0,
      poisonTimer: 0,
      poisonDotTick: 0,
      rootTimer: 0,
      slowTimer: 0,
      ccImmuneTimer: 0,
      chf: 180,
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
      comboStep: 1,
      comboWindowTimer: 0,
      attackMaxTimer: 14,
      onLadder: false,
      activeLadder: null,
      supportY: 0,
      dropThroughTimer: 0,
      ladderStepTick: 0,
      hitTargets: new Set(),
      inFighterJet: false,
      jetCannonToggle: 0,
      inTank: false,
      tankHp: 650,
      tankMaxHp: 650,
      tankRecoil: 0,
      tankCannonCd: 0,
      tankMgCd: 0,
      tankBarrelPitch: 0,
      parkedTank: null,
      microRide: null, // "publibike" | "escooter" | null
      microTimer: 0,
      microHp: 0,
      microMaxHp: 0,
      parkedMicro: null,
      inMobilityCar: false,
      mobilityAxis: "x",
      parkedMobility: null
    };
    applyHeroToPlayer(p, heroId, true);
    return p;
  }

  function grantPlayerLevelUp(levelsGained = 1) {
    const p = game.player;
    const prevLv = p.level;
    const gainCount = Math.max(1, levelsGained || 1);
    const HP_PER_LEVEL = 24;
    const MP_PER_LEVEL = 36;
    for (let i = 0; i < gainCount; i++) {
      p.level++;
      p.maxHp += HP_PER_LEVEL;
      p.hp = p.maxHp;
      p.maxMp += MP_PER_LEVEL;
      p.mp = Math.min(p.maxMp, p.mp + 90);
      p.stats.punch += 1;
      p.stats.kick += 1;
      p.stats.strength += 1;
      p.stats.defense += 1;
      p.xpNext = Math.round(p.xpNext * 1.38);
    }
    audio.sfxLevelUp();
    const hSkills = p.heroSkills || HERO_SKILLS;
    let unlockedSkill = null;
    let unlockMsg = `★ LV.${p.level} (+${gainCount * HP_PER_LEVEL} HP / +${gainCount * MP_PER_LEVEL} MP)! ★`;
    if (prevLv < 6 && p.level >= 6 && hSkills[3]) {
      unlockedSkill = `[4] ${locText(hSkills[3].name)}`;
      unlockMsg = `★ LV.${p.level}! ${unlockedSkill}! ★`;
    } else if (prevLv < 4 && p.level >= 4 && hSkills[2]) {
      unlockedSkill = `[3] ${locText(hSkills[2].name)}`;
      unlockMsg = `★ LV.${p.level}! ${unlockedSkill}! ★`;
    } else if (prevLv < 2 && p.level >= 2 && hSkills[1]) {
      unlockedSkill = `[2] ${locText(hSkills[1].name)}`;
      unlockMsg = `★ LV.${p.level}! ${unlockedSkill}! ★`;
    }

    // Dramatic Ascension Visual Ceremony (Golden Sky Pillar, Ground Shockwaves, Wings, Stars & Crest Banner!)
    p.levelUpMaxTimer = 210;
    p.levelUpTimer = 210;
    p.levelUpInfo = {
      prevLv,
      newLv: p.level,
      levelsGained: gainCount,
      hpGain: gainCount * HP_PER_LEVEL,
      mpGain: gainCount * MP_PER_LEVEL,
      statGain: gainCount,
      unlockedSkill
    };
    if (game.mode !== "street") {
      // Carry over a fresh street-pillar burst as soon as player exits a shop/dialogue back to the street!
      p.levelUpPendingStreetBurst = true;
    } else {
      p.levelUpPendingStreetBurst = false;
      game.shakeTimer = Math.max(game.shakeTimer || 0, 12);
      game.shakeMag = Math.max(game.shakeMag || 0, 5);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 18, maxRadius: 175, life: 22, maxLife: 22, isPlayerWave: true });
      addHitSparks(p.x - game.camX, p.z - p.y - 44, "#fde047", 20);
      addHitSparks(p.x - game.camX, p.z - p.y - 68, "#ffffff", 12);
    }
  }

  function openCitySelectNewGame() {
    audio.ensureContext();
    audio.sfxCursor();
    game.skillTarget = null;
    game.hitstopTimer = 0;
    game.mode = "city_select";
    syncHeaderButtonStates();
  }

  function pickRandomCitySelection() {
    const cities = START_CITIES || [];
    if (cities.length === 0) return;
    let nextIdx = Math.floor(Math.random() * cities.length);
    if (cities.length > 1 && nextIdx === game.citySelectIndex) {
      nextIdx = (nextIdx + 1) % cities.length;
    }
    game.citySelectIndex = nextIdx;
    audio.sfxCursor();
  }

  function confirmCitySelection() {
    const cities = START_CITIES || [];
    const chosenCity = cities[game.citySelectIndex] || cities[0] || { zoneId: 0, name: { en: "Zürich", zh: "苏黎世", de: "Zürich" }, isSwiss: true };
    const randHero = MYTHIC_HEROES[Math.floor(Math.random() * MYTHIC_HEROES.length)] || MYTHIC_HEROES[0];
    saveHeroSelectId(randHero.id);
    startNewGame(randHero.id, null, {
      startZoneId: chosenCity.zoneId,
      startSubDistrictId: chosenCity.shDistrictId || null,
      startCityName: locText(chosenCity.name),
      startInStreet: true,
      isRandomHeroStart: true
    });
  }

  function updateCitySelect() {
    const cities = START_CITIES || [];
    const total = cities.length;
    if (total === 0) return;
    let idx = game.citySelectIndex || 0;
    if (justPressed["ArrowLeft"] || justPressed["KeyA"]) {
      idx = (idx - 1 + total) % total;
      game.citySelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["ArrowRight"] || justPressed["KeyD"]) {
      idx = (idx + 1) % total;
      game.citySelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      idx = idx - 4 >= 0 ? idx - 4 : total - 1;
      game.citySelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      idx = idx + 4 < total ? idx + 4 : idx % 4;
      game.citySelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["KeyR"]) {
      pickRandomCitySelection();
    }
    if (justPressed["KeyL"]) {
      cycleLang();
      audio.sfxCursor();
    }
    if (justPressed["KeyH"]) {
      openHeroSelectNewGame();
      return;
    }
    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
      confirmCitySelection();
    }
  }

  function openHeroSelectNewGame() {
    audio.ensureContext();
    audio.sfxCursor();
    game.skillTarget = null;
    game.hitstopTimer = 0;
    game.mode = "hero_select";
    syncHeaderButtonStates();
  }

  function pickRandomHeroSelection() {
    let nextIdx = Math.floor(Math.random() * MYTHIC_HEROES.length);
    if (MYTHIC_HEROES.length > 1 && nextIdx === game.heroSelectIndex) {
      nextIdx = (nextIdx + 1) % MYTHIC_HEROES.length;
    }
    game.heroSelectIndex = nextIdx;
    audio.sfxCursor();
  }

  function confirmHeroSelection() {
    const chosen = MYTHIC_HEROES[game.heroSelectIndex] || MYTHIC_HEROES[0];
    const cities = START_CITIES || [];
    const chosenCity = cities[game.citySelectIndex] || cities[0] || { zoneId: 0, name: { en: "Zürich", zh: "苏黎世", de: "Zürich" } };
    saveHeroSelectId(chosen.id);
    startNewGame(chosen.id, null, {
      startZoneId: chosenCity.zoneId,
      startSubDistrictId: chosenCity.shDistrictId || null,
      startCityName: locText(chosenCity.name),
      startInStreet: true
    });
  }

  function updateHeroSelect() {
    // 2 cols × 3 rows sleek Modern Human Urban Fighters Grid!
    const total = MYTHIC_HEROES.length;
    const cols = total <= 6 ? 2 : 4;
    let idx = game.heroSelectIndex || 0;
    if (justPressed["ArrowLeft"] || justPressed["KeyA"]) {
      idx = (idx - 1 + total) % total;
      game.heroSelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["ArrowRight"] || justPressed["KeyD"]) {
      idx = (idx + 1) % total;
      game.heroSelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      idx = idx - cols >= 0 ? idx - cols : total - 1;
      game.heroSelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      idx = idx + cols < total ? idx + cols : idx % cols;
      game.heroSelectIndex = idx;
      audio.sfxCursor();
    }
    if (justPressed["KeyR"]) {
      pickRandomHeroSelection();
    }
    if (justPressed["KeyL"]) {
      cycleLang();
      audio.sfxCursor();
    }
    if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
      confirmHeroSelection();
    }
  }

  function acceptRpgStoryMission(missionId) {
    if (!game.rpg || !window.ZCR || !window.ZCR.startStoryMission) return false;
    const ok = window.ZCR.startStoryMission(game.rpg, missionId);
    if (ok) {
      audio.sfxMissionComplete();
      const c = game.rpg.activeContract;
      if (game.player && c) {
        addFloatText(`📜 ${locText(c.title)}`, VIEW_W / 2, 165, "#fde047");
      }
    }
    return ok;
  }

  function resolveActiveRpgMission(succeeded, reason) {
    if (!game.rpg || !game.rpg.activeContract || !window.ZCR || !window.ZCR.resolveContractOutcome) return null;
    const res = window.ZCR.resolveContractOutcome(game.rpg, game.player, succeeded, reason);
    if (!res) return null;
    if (res.kind === "shift") {
      if (res.succeeded) {
        audio.sfxMissionComplete();
        addFloatText(`💼 SHIFT DONE! +CHF ${res.pay}${res.promoted ? " ★ PROMOTED!" : ""}`, VIEW_W / 2, 168, "#4ade80");
      } else {
        audio.sfxError();
        addFloatText(`💼 SHIFT FAILED (-6 CIVIC REP)`, VIEW_W / 2, 168, "#f87171");
      }
    } else if (res.kind === "story") {
      if (res.rewardXp) gainCombatXP(res.rewardXp);
      if (res.succeeded) {
        audio.sfxMissionComplete();
        addFloatText(`📜 STORY MISSION SUCCEEDED!`, VIEW_W / 2, 168, "#4ade80");
      } else {
        audio.sfxError();
        addFloatText(`🚨 STORY MISSION FAILED — TIMELINE BRANCHED!`, VIEW_W / 2, 168, "#f87171");
      }
      if (res.dialogue && game.mode !== "game_over") {
        game.skillTarget = null;
        game.mode = "dialogue";
        syncHeaderButtonStates();
      }
    }
    return res;
  }

  function selectDialogueChoice(choiceIdx) {
    if (!game.rpg || !game.rpg.activeDialogue || !window.ZCR || !window.ZCR.applyDialogueChoice) return null;
    const res = window.ZCR.applyDialogueChoice(game.rpg, game.player, choiceIdx);
    if (res && res.eff && res.eff.xp) {
      gainCombatXP(res.eff.xp);
    }
    audio.sfxMissionComplete();
    if (res && res.triggerVictory) {
      game.bossDefeated = true;
      game.mode = "victory";
      syncHeaderButtonStates();
      audio.playMusic("victory");
      return res;
    }
    game.mode = "street";
    syncHeaderButtonStates();
    if (game.rpg && game.rpg.activeContract) {
      addFloatText(`🎯 ${locText(game.rpg.activeContract.title)}`, VIEW_W / 2, 146, "#fde047");
    }
    return res;
  }

  function updateDialogueMode() {
    if (!game.rpg || !game.rpg.activeDialogue) {
      game.mode = "street";
      return;
    }
    const choices = game.rpg.activeDialogue.choices || [];
    const total = Math.max(1, choices.length);
    if (justPressed["ArrowUp"] || justPressed["KeyW"]) {
      game.rpg.dialogueCursor = ((game.rpg.dialogueCursor || 0) - 1 + total) % total;
      audio.sfxCursor();
    } else if (justPressed["ArrowDown"] || justPressed["KeyS"]) {
      game.rpg.dialogueCursor = ((game.rpg.dialogueCursor || 0) + 1) % total;
      audio.sfxCursor();
    } else if (justPressed["Digit1"] && choices[0]) {
      selectDialogueChoice(0);
    } else if (justPressed["Digit2"] && choices[1]) {
      selectDialogueChoice(1);
    } else if (justPressed["Digit3"] && choices[2]) {
      selectDialogueChoice(2);
    } else if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"]) {
      selectDialogueChoice(game.rpg.dialogueCursor || 0);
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
    p.dizzyTimer = 0;
    p.poisonTimer = 0;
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
    p.dizzyTimer = 0;
    p.poisonTimer = 0;
    p.rootTimer = 0;
    p.slowTimer = 0;
    p.invulnTimer = 110;
    audio.sfxDoor();
    addBubble(t("altarBailoutMsg"), p, 110);
    startSceneTransition({ targetZoneId: 1, spawnX: 420, verticalLevel: 0, speakArrival: false, kind: "bailout" });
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
      openCitySelectNewGame();
    }
  }

  function gainCombatXP(amount) {
    const p = game.player;
    const boosted = Math.max(1, Math.round(amount * (p.jobXpGainMult || 1)));
    p.xp += boosted;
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
    game.skillTarget = null;
    game.mode = "dossier";
    syncHeaderButtonStates();
  }

  function startNewGame(heroId, jobId = null, opts = null) {
    audio.ensureContext();
    game.sessionId = (game.sessionId || 0) + 1;
    const rawChosenHero =
      heroId ||
      (MYTHIC_HEROES[Math.floor(Math.random() * MYTHIC_HEROES.length)] && MYTHIC_HEROES[Math.floor(Math.random() * MYTHIC_HEROES.length)].id) ||
      "zh";
    const resolvedHero = getHeroById(rawChosenHero);
    const chosenIdx = MYTHIC_HEROES.findIndex((h) => h.id === resolvedHero.id);
    if (chosenIdx >= 0) game.heroSelectIndex = chosenIdx;
    game.skillTarget = null;
    game.player = createPlayer(resolvedHero.id);
    game.bossDefeated = false;
    game.story = createStoryState();

    const startZoneId =
      opts && typeof opts.startZoneId === "number" && ZONES[opts.startZoneId]
        ? opts.startZoneId
        : resolvedHero.canton === "ZH"
        ? 1
        : typeof resolvedHero.homeZoneId === "number" && ZONES[resolvedHero.homeZoneId]
        ? resolvedHero.homeZoneId
        : 1;

    // Initialize Branching Swiss Canton Story RPG State (when js/rpg.js is loaded)!
    if (window.ZCR && window.ZCR.createRpgState) {
      game.rpg = window.ZCR.createRpgState(resolvedHero.canton || "ZH", null, {
        canton: resolvedHero.canton || "ZH",
        cantonName: resolvedHero.cantonName,
        homeStation: resolvedHero.canton === "ZH" ? "Bahnhofstrasse / Zürich HB" : resolvedHero.homeStation,
        homeZoneId: startZoneId
      });
    } else {
      game.rpg = null;
    }

    const startCity = (ZONES[startZoneId] && ZONES[startZoneId].city) || "ZÜRICH";
    game.visitedCities = new Set([startCity]);
    game.visitedZones = new Set([startZoneId]);
    game.completedCantons = new Set();
    game.caughtAirports = new Set();
    game.clearedPrimeFloors = new Set();
    game.openedChests = new Set();
    game.missionPeakPhotoTaken = false;
    game.lastTahoeHostId = 132;
    game.worldMinutes = 630;
    game.clockTick = 0;
    game.timePhase = "day";
    game.isNight = false;
    game.nocturnalEpochs = 0;
    game.zoneRespawnState = {};
    game.bunkerGateAnims = { gate1: 0, gate2: 0 };
    game.zoneIndex = -1;
    game.weather = "sunny";
    game.weatherTimer = 2100;
    game.hitstopTimer = 0;
    game.shakeTimer = 0;
    game.summons = [];
    game.perfectDodgeFlash = 0;
    game.dodgeGhosts = [];
    game.vaultCouriers = [];
    resetStyleRank(true);
    // Start right in the chosen Start City (or Home Canton)!
    loadZone(startZoneId, 420);
    if (opts && opts.startSubDistrictId && window.ZCR && (window.ZCR.getCitySubDistrictById || window.ZCR.getShanghaiSubDistrictById)) {
      const subD = window.ZCR.getCitySubDistrictById
        ? window.ZCR.getCitySubDistrictById(startZoneId, opts.startSubDistrictId)
        : window.ZCR.getShanghaiSubDistrictById(opts.startSubDistrictId);
      if (subD && game.player) {
        game.player.x = subD.ox + (OPEN_WORLD_STATION_OX || 976) - 80;
        game.player.z = subD.oz + 320;
        game.isoCamX = game.player.x;
        game.isoCamZ = game.player.z;
        game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.player.x - VIEW_W * 0.5));
        game.openWorldSpawnedDistricts = new Set();
        game.enemies = [];
        game.currentSubDistrictKey = getOpenWorldDistrictKey(subD);
        spawnOpenWorldDistrictEnemies(subD);
        // Ensure a grounded Serendipity ? Box sits cleanly right on this district's safe north sidewalk plaza!
        if (Array.isArray(game.mysteryBoxes) && !game.mysteryBoxes.some((mb) => Math.hypot(mb.x - (subD.ox + 848), mb.z - (subD.oz + 312)) < 400)) {
          game.mysteryBoxes.push({ id: `ow_mb_${subD.col}_${subD.row}`, x: subD.ox + 848, z: subD.oz + 312, y: 0, floating: false, opened: false, bonkOffset: 0 });
        }
      }
    }
    if (isHolidayMode && isHolidayMode()) {
      game.player.chf += 50;
      addFloatText(t("holidayGiftToast"), VIEW_W / 2, 212, "#fde047");
      if (audio.sfxHolidayBells) audio.sfxHolidayBells();
    }
    if (opts && opts.startInStreet) {
      game.mode = "street";
      const cDisp = opts.startCityName || startCity;
      addFloatText(`🎲 ${locText(resolvedHero.name)}  •  📍 ${cDisp}`, VIEW_W / 2, 148, "#4ade80");
    } else if (game.rpg && opts && opts.openPrologue && window.ZCR && window.ZCR.buildDialogue) {
      game.rpg.activeDialogue = window.ZCR.buildDialogue("dlg_prologue", game.rpg, game.player);
      game.rpg.dialogueCursor = 0;
      game.mode = "dialogue";
    } else {
      game.mode = "dossier"; // Present Mission / Story Board!
    }
    syncHeaderButtonStates();
    audio.sfxMissionComplete();
    audio.playMusic(getZoneLocalMusic(ZONES[game.zoneIndex]));
  }

  function getZoneLocalMusic(z) {
    if (audio && audio.getMusicTrackForZone) return audio.getMusicTrackForZone(z);
    return (z && z.music) || "street";
  }

  function getActiveZone() {
    return game.activeZoneObj || ZONES[game.zoneIndex];
  }

  function getRespawnKey(zIdx, vLvl = 0) {
    return vLvl ? `${zIdx}_${vLvl}` : zIdx;
  }

  function spawnEnemy(templateKey, x, z, inWater = false, zoneForOutfit = null) {
    const tpl = ENEMY_TEMPLATES[templateKey] || ENEMY_TEMPLATES.rowdy;
    const outfitZone = zoneForOutfit || getActiveZone();
    const outfit = getZoneOutfitVariant ? getZoneOutfitVariant(outfitZone, templateKey) : null;
    const isPara = Boolean(tpl.isParagliding);
    const isHydro = Boolean(tpl.isHydroflying);
    const pLv = game.player ? game.player.level : 1;

    // Dynamic Level Scaling:
    // - Beginner / Early Game (player.level < 6): STRICTLY keep ALL enemies in [max(1, pLv - 1) .. pLv + 1]!
    // - Veteran / Endgame (player.level >= 6): LIFT the ±1 cap so tougher zones, archetypes, Scene Leaders & bosses
    //   scale well above player.level (pLv+1 .. pLv+5+) to truly challenge Lv.6+ Ultimates, gear & stats!
    const minEnemyLv = Math.max(1, pLv - 1);
    const baseTplLv = Math.max(1, tpl.level || 1);
    const isBossClass = Boolean(tpl.type === "boss" || tpl.isAirportCriminal || tpl.isNuclearBoss || tpl.isBunkerBoss);
    let scaledLv;
    if (pLv < 6) {
      if (isBossClass) {
        scaledLv = pLv + 1;
      } else if (pLv <= 1) {
        scaledLv = 1;
      } else {
        // Lighter templates & early zones sit at player.level - 1; tougher archetypes sit at player.level
        const isLighter = baseTplLv <= 2 && !(outfitZone && outfitZone.levelBonus > 0);
        scaledLv = isLighter ? minEnemyLv : pLv;
      }
      scaledLv = Math.max(minEnemyLv, Math.min(pLv + 1, scaledLv));
    } else {
      // Lv 6+ Uncapped Challenge Scaling!
      const zoneBonus =
        (outfitZone && outfitZone.levelBonus ? outfitZone.levelBonus : 0) +
        (outfitZone && (outfitZone.isIntlAirport || outfitZone.isPrimeTower || outfitZone.isAirBaseZone || outfitZone.isTankBattleZone || outfitZone.isNuclearPlantZone || outfitZone.isBunkerZone) ? 2 : 0) +
        (outfitZone && outfitZone.country && outfitZone.country !== "CH" ? 1 : 0);
      if (isBossClass) {
        scaledLv = Math.max(baseTplLv, pLv + 3 + Math.min(3, zoneBonus));
      } else {
        const archExtra = baseTplLv >= 5 ? 3 : baseTplLv >= 3 ? 2 : 1;
        scaledLv = Math.max(baseTplLv, pLv + archExtra + Math.min(3, Math.floor(zoneBonus * 0.7)));
      }
    }

    // Normalize archetype HP & damage cleanly to scaledLv (scales BOTH down at Lv.1 and up at higher levels!)
    const normHp1 = tpl.hp / (1 + (baseTplLv - 1) * 0.55);
    const normDmg1 = tpl.damage / (1 + (baseTplLv - 1) * 0.28);
    const lvStep = Math.max(0, scaledLv - 1);
    const scaledHp = Math.max(24, Math.round(normHp1 * (1 + lvStep * 0.60 + Math.pow(lvStep, 1.24) * 0.12)));
    const scaledDmg = Math.max(5, Math.round(normDmg1 * (1 + lvStep * 0.30)));
    const scaledXp = Math.round((tpl.xp || 24) * (1 + lvStep * 0.58 + Math.max(0, scaledLv - 4) * 0.22));
    const moneyMult = 1 + lvStep * 0.85 + Math.max(0, scaledLv - 5) * 0.50;
    const scaledCoins = [
      Math.round(tpl.coins[0] * moneyMult),
      Math.round(tpl.coins[1] * moneyMult)
    ];
    const maxMp = 28 + scaledLv * 14;

    // Assign Tactical Squad Roles & Hero-Like Crowd-Control / Support Skill Kits to Enemies!
    let enemySkills = ["storm_bolt", "dizzy_star"];
    let skillBadge = "💫";
    let squadRole = "vanguard";
    if (tpl.isBeast) {
      enemySkills = [];
      squadRole = "beast";
      const bIcons = {
        bat: "🦇",
        dog: "🐕",
        wolf: "🐺",
        bear: "🐻",
        robodog: "🤖",
        boar: "🐗",
        swan: "🦢",
        shark: "🦈",
        lynx: "🐈",
        tatzelwurm: "🐉",
        berggeist: "👻",
        enemy_jet: "✈️",
        sky_gunship: "🚁",
        enemy_drone: "🛸",
        terrorist_tank: "🛡️",
        heavy_tank: "🔥",
        bunker_turret: "🎯"
      };
      skillBadge = bIcons[tpl.beastKind] || "🐾";
    } else if (tpl.isMotoGang) {
      enemySkills = [];
      squadRole = "flanker";
      skillBadge = "🏍️";
    } else if (tpl.isBoxer) {
      enemySkills = ["boxer_dash_straight", "boxer_uppercut", "boxer_flurry"];
      squadRole = "vanguard";
      skillBadge = "🥊";
    } else if (tpl.isKarate) {
      enemySkills = ["karate_hadou", "karate_dragon_uppercut", "karate_hurricane"];
      squadRole = "vanguard";
      skillBadge = "🥋";
    } else if (tpl.isSoldier) {
      enemySkills = ["sonic_blade", "flash_kick", "dizzy_star"];
      squadRole = "caster";
      skillBadge = "🎖️";
    } else if (tpl.isGymBro) {
      enemySkills = ["cyclone_lariat", "gym_slam", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "💪";
    } else if (tpl.isMatrixAgent) {
      enemySkills = ["matrix_dash", "mana_burn", "dizzy_star"];
      squadRole = "flanker";
      skillBadge = "🕶️";
    } else if (tpl.isAxeGang) {
      enemySkills = ["axe_throw", "bladestorm", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "🪓";
    } else if (tpl.isZombie) {
      enemySkills = [];
      squadRole = "vanguard";
      skillBadge = "🧟";
    } else if (tpl.isMechBot) {
      enemySkills = ["mech_laser", "shockwave", "cripple_slow"];
      squadRole = "vanguard";
      skillBadge = "🤖";
    } else if (tpl.isSamurai) {
      enemySkills = ["matrix_dash", "bladestorm", "dizzy_star"];
      squadRole = "flanker";
      skillBadge = "⚔️";
    } else if (tpl.isKungFu) {
      enemySkills = ["karate_dragon_uppercut", "karate_hurricane", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "🐉";
    } else if (tpl.isNinja) {
      enemySkills = ["axe_throw", "wind_walk", "matrix_dash"];
      squadRole = "flanker";
      skillBadge = "🥷";
    } else if (tpl.isCyberEnforcer) {
      enemySkills = ["mech_laser", "shockwave", "matrix_dash"];
      squadRole = "vanguard";
      skillBadge = "⚡";
    } else if (tpl.isViking) {
      enemySkills = ["cyclone_lariat", "gym_slam", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "🪓";
    } else if (tpl.isKnight) {
      enemySkills = ["shockwave", "storm_bolt", "tactical_order"];
      squadRole = "vanguard";
      skillBadge = "🛡️";
    } else if (tpl.isSkater) {
      enemySkills = ["boxer_dash_straight", "karate_hurricane", "dizzy_star"];
      squadRole = "flanker";
      skillBadge = "🛹";
    } else if (tpl.isNuclearBoss) {
      enemySkills = ["dizzy_star", "cripple_slow", "storm_bolt", "squad_roar", "shockwave"];
      squadRole = "boss";
      skillBadge = "☢️";
    } else if (tpl.isBunkerBoss) {
      enemySkills = ["dizzy_star", "storm_bolt", "squad_roar", "bladestorm", "avatar"];
      squadRole = "boss";
      skillBadge = "🏔️";
    } else if (tpl.type === "terrorist_heavy") {
      enemySkills = ["dizzy_star", "shockwave", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "🛡️";
    } else if (tpl.type === "terrorist_commando") {
      enemySkills = ["cripple_slow", "dizzy_star"];
      squadRole = "caster";
      skillBadge = "🔫";
    } else if (tpl.type === "boss") {
      enemySkills = ["dizzy_star", "cripple_slow", "storm_bolt", "squad_heal", "bladestorm", "avatar"];
      squadRole = "boss";
      skillBadge = "👑";
    } else if (tpl.isAirportCriminal) {
      enemySkills = scaledLv >= 4 ? ["dizzy_star", "cripple_slow", "wind_walk", "squad_roar", "bladestorm"] : ["dizzy_star", "cripple_slow", "wind_walk"];
      squadRole = "vanguard";
      skillBadge = "🌪️";
    } else if (templateKey === "hydroflyer" || templateKey === "skier") {
      enemySkills = ["cripple_slow", "frost_nova", "shockwave"];
      squadRole = "caster";
      skillBadge = "❄️";
    } else if (templateKey === "suit" || templateKey === "diver") {
      enemySkills = scaledLv >= 3 ? ["cripple_slow", "frost_nova", "mana_burn", "dizzy_star"] : ["cripple_slow", "frost_nova", "mana_burn"];
      squadRole = "caster";
      skillBadge = "❄️";
    } else if (templateKey === "punk" || templateKey === "paraglider") {
      enemySkills = scaledLv >= 3 ? ["dizzy_star", "entangle", "squad_heal", "chain_lightning"] : ["dizzy_star", "entangle", "squad_heal"];
      squadRole = "support";
      skillBadge = "🌿";
    } else {
      enemySkills = scaledLv >= 3 ? ["dizzy_star", "storm_bolt", "squad_roar", "shockwave"] : ["dizzy_star", "storm_bolt", "squad_roar"];
      squadRole = "vanguard";
      skillBadge = "💫";
    }

    const startY = isPara ? 78 + Math.random() * 30 : isHydro ? 68 + Math.random() * 14 : tpl.isAerial ? tpl.hoverY || 74 : 0;

    return {
      id: uidCounter++,
      isPlayer: false,
      type: tpl.type,
      isBeast: Boolean(tpl.isBeast),
      beastKind: tpl.beastKind || null,
      isMotoGang: Boolean(tpl.isMotoGang),
      isBoxer: Boolean(tpl.isBoxer),
      isKarate: Boolean(tpl.isKarate),
      isSoldier: Boolean(tpl.isSoldier),
      isGymBro: Boolean(tpl.isGymBro),
      boxerMove: null,
      boxerMoveTimer: 0,
      karateMove: null,
      karateMoveTimer: 0,
      soldierMove: null,
      soldierMoveTimer: 0,
      lariatTimer: 0,
      isMatrixAgent: Boolean(tpl.isMatrixAgent),
      isAxeGang: Boolean(tpl.isAxeGang),
      isZombie: Boolean(tpl.isZombie),
      zombieVariant: tpl.zombieVariant || null,
      frostSlowTimer: 0,
      isMechBot: Boolean(tpl.isMechBot),
      isSamurai: Boolean(tpl.isSamurai),
      isKungFu: Boolean(tpl.isKungFu),
      isNinja: Boolean(tpl.isNinja),
      isCyberEnforcer: Boolean(tpl.isCyberEnforcer),
      isViking: Boolean(tpl.isViking),
      isKnight: Boolean(tpl.isKnight),
      isSkater: Boolean(tpl.isSkater),
      bladeColor: (outfit && outfit.bladeColor) || tpl.bladeColor || null,
      sashColor: (outfit && outfit.sashColor) || tpl.sashColor || null,
      scarfColor: (outfit && outfit.scarfColor) || tpl.scarfColor || null,
      furColor: (outfit && outfit.furColor) || tpl.furColor || null,
      plumeColor: (outfit && outfit.plumeColor) || tpl.plumeColor || null,
      boardColor: (outfit && outfit.boardColor) || tpl.boardColor || null,
      isTerrorist: Boolean(tpl.isTerrorist),
      isEnemyTank: Boolean(tpl.isEnemyTank),
      isTurret: Boolean(tpl.isTurret),
      isNuclearBoss: Boolean(tpl.isNuclearBoss),
      isBunkerBoss: Boolean(tpl.isBunkerBoss),
      tankTelegraph: 0,
      tankRecoil: 0,
      bunkerChamber: 0,
      motoWindup: 0,
      motoChargeTimer: 0,
      isAerial: Boolean(tpl.isAerial),
      hoverY: tpl.hoverY || 0,
      lowProfile: Boolean(tpl.lowProfile),
      superArmor: Boolean(tpl.superArmor),
      beastWindup: 0,
      beastChargeTimer: 0,
      bearSlamWindup: 0,
      supportY: 0,
      attackMaxTimer: 15,
      name: tpl.name,
      level: scaledLv,
      xp: scaledXp,
      isAirportCriminal: Boolean(tpl.isAirportCriminal),
      squadRole,
      allyBuffTimer: 0,
      collabRushTimer: 0,
      spawnSlotKey: null,
      enemySkills,
      skillBadge,
      skillCd: 145 + Math.floor(Math.random() * 55),
      mpRegenTick: 0,
      enemyAvatarTimer: 0,
      enemyBladestormTimer: 0,
      x,
      z,
      y: startY,
      vx: 0,
      vz: 0,
      vy: 0,
      facing: -1,
      state: "idle",
      stateTimer: 0,
      aiCooldown: 34 + Math.floor(Math.random() * 68),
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
      shirt: (outfit && outfit.shirt) || tpl.shirt,
      pants: (outfit && outfit.pants) || tpl.pants,
      hair: (outfit && outfit.hair) || tpl.hair,
      skin: (outfit && outfit.skin) || tpl.skin,
      beltColor: (outfit && outfit.beltColor) || tpl.beltColor || null,
      bandColor: (outfit && outfit.bandColor) || tpl.bandColor || null,
      camoAccent: (outfit && outfit.camoAccent) || tpl.camoAccent || null,
      visorColor: (outfit && outfit.visorColor) || tpl.visorColor || null,
      tieColor: (outfit && outfit.tieColor) || tpl.tieColor || null,
      shadeGlint: (outfit && outfit.shadeGlint) || tpl.shadeGlint || null,
      hatRibbon: (outfit && outfit.hatRibbon) || tpl.hatRibbon || null,
      gloveColor: (outfit && outfit.gloveColor) || tpl.gloveColor || null,
      trimColor: (outfit && outfit.trimColor) || tpl.trimColor || null,
      outfitTag: (outfit && outfit.tag) || null,
      style: tpl.style,
      scale: tpl.scale || 1,
      onSkis: Boolean(tpl.onSkis),
      isParagliding: isPara,
      isHydroflying: isHydro,
      inWater: Boolean(inWater || tpl.inWaterOnly),
      weapon: null,
      invulnTimer: 0,
      blinkHide: false
    };
  }

  // --- HERO-CLASS SCENE LEADER SYSTEM (SPECIAL COLOR + HIGHER LEVEL + 4 HERO SKILLS + TACTICAL COMMANDER WISDOM!) ---
  const LEADER_SKILL_KITS = {
    boxer:         { title: "CHAMPION BOXER",      skills: ["boxer_dash_straight", "dizzy_star", "tactical_order", "boxer_flurry"] },
    karate:        { title: "KARATE GRANDMASTER",  skills: ["karate_hadou", "karate_dragon_uppercut", "squad_roar", "karate_hurricane"] },
    soldier:       { title: "STRIKE COMMANDER",    skills: ["sonic_blade", "flash_kick", "tactical_order", "shockwave"] },
    gym_bro:       { title: "IRON TITAN CAPTAIN",  skills: ["gym_slam", "storm_bolt", "squad_roar", "cyclone_lariat"] },
    matrix_agent:  { title: "AGENT PRIME",         skills: ["matrix_dash", "mana_burn", "wind_walk", "bladestorm"] },
    axe_gang:      { title: "AXE WARLORD",         skills: ["axe_throw", "cripple_slow", "squad_roar", "bladestorm"] },
    mech_bot:      { title: "CYBER ARCHON",        skills: ["mech_laser", "cripple_slow", "squad_heal", "chain_lightning"] },
    enemy_drone:   { title: "SWARM OVERMIND",      skills: ["mech_laser", "cripple_slow", "tactical_order", "chain_lightning"] },
    terrorist_tank:{ title: "ARMORED COMMANDER",   skills: ["shockwave", "storm_bolt", "tactical_order", "avatar"] },
    enemy_jet:     { title: "ACE SQUADRON LEAD",   skills: ["chain_lightning", "dizzy_star", "tactical_order", "frost_nova"] },
    biker:         { title: "ROAD WARLORD",        skills: ["storm_bolt", "dizzy_star", "tactical_order", "bladestorm"] },
    zombie:        { title: "NECRO FLAG CAPTAIN",  skills: ["cripple_slow", "entangle", "squad_heal", "frost_nova"] },
    samurai_ronin: { title: "RONIN SHOGUN",        skills: ["matrix_dash", "bladestorm", "wind_walk", "dizzy_star"] },
    kungfu_master: { title: "GRANDMASTER SIFU",    skills: ["karate_hadou", "karate_dragon_uppercut", "squad_roar", "karate_hurricane"] },
    street_ninja:  { title: "SHADOW HOKAGE",       skills: ["axe_throw", "wind_walk", "matrix_dash", "chain_lightning"] },
    cyber_enforcer:{ title: "CYBER COMMANDER",     skills: ["mech_laser", "shockwave", "cripple_slow", "chain_lightning"] },
    viking_berserker:{ title: "JARL BERSERKER",    skills: ["cyclone_lariat", "gym_slam", "squad_roar", "avatar"] },
    knight_sentinel:{ title: "ROYAL PALADIN",      skills: ["shockwave", "storm_bolt", "tactical_order", "avatar"] },
    street_skater: { title: "SKATE KING",          skills: ["boxer_dash_straight", "karate_hurricane", "dizzy_star", "tactical_order"] },
    beast:         { title: "ALPHA PACKLORD",      skills: ["shockwave", "entangle", "squad_roar", "avatar"] },
    default:       { title: "SQUAD CAPTAIN",       skills: ["frost_nova", "mana_burn", "squad_heal", "chain_lightning"] }
  };

  function getLeaderKitForEnemy(e) {
    if (!e) return LEADER_SKILL_KITS.default;
    if (e.isBoxer) return LEADER_SKILL_KITS.boxer;
    if (e.isKarate) return LEADER_SKILL_KITS.karate;
    if (e.isSoldier || e.type === "terrorist_commando" || e.type === "terrorist_heavy") return LEADER_SKILL_KITS.soldier;
    if (e.isGymBro) return LEADER_SKILL_KITS.gym_bro;
    if (e.isMatrixAgent) return LEADER_SKILL_KITS.matrix_agent;
    if (e.isAxeGang) return LEADER_SKILL_KITS.axe_gang;
    if (e.isMechBot) return LEADER_SKILL_KITS.mech_bot;
    if (e.isSamurai) return LEADER_SKILL_KITS.samurai_ronin;
    if (e.isKungFu) return LEADER_SKILL_KITS.kungfu_master;
    if (e.isNinja) return LEADER_SKILL_KITS.street_ninja;
    if (e.isCyberEnforcer) return LEADER_SKILL_KITS.cyber_enforcer;
    if (e.isViking) return LEADER_SKILL_KITS.viking_berserker;
    if (e.isKnight) return LEADER_SKILL_KITS.knight_sentinel;
    if (e.isSkater) return LEADER_SKILL_KITS.street_skater;
    if (e.beastKind === "enemy_drone") return LEADER_SKILL_KITS.enemy_drone;
    if (e.isEnemyTank || e.beastKind === "terrorist_tank" || e.beastKind === "heavy_tank") return LEADER_SKILL_KITS.terrorist_tank;
    if (e.beastKind === "enemy_jet" || e.beastKind === "sky_gunship" || e.isParagliding) return LEADER_SKILL_KITS.enemy_jet;
    if (e.isMotoGang) return LEADER_SKILL_KITS.biker;
    if (e.isZombie) return LEADER_SKILL_KITS.zombie;
    if (e.isBeast) return LEADER_SKILL_KITS.beast;
    return LEADER_SKILL_KITS.default;
  }

  function promoteSceneLeader(squad, zone) {
    if (!Array.isArray(squad) || squad.length === 0) return null;
    // Pick only regular squad members (never story bosses or airport fugitives)
    const eligible = squad.filter(
      (e) => e && e.state !== "ko" && e.type !== "boss" && !e.isAirportCriminal && !e.isNuclearBoss && !e.isBunkerBoss && !e.isTurret
    );
    if (eligible.length === 0) return null;
    // Already has a living Scene Leader in this squad? Keep it unique!
    const existing = eligible.find((e) => e.isSceneLeader);
    if (existing) return existing;

    // Smart leader selection: Ace Commander Viper in Air Base, Flag Wave Zombie in PvZ, Elite Siege Tank in Battle City, else squad center anchor!
    let lead =
      eligible.find((e) => e.name === "ACE COMMANDER VIPER") ||
      eligible.find((e) => e.zombieVariant === "flag") ||
      eligible.find((e) => e.name === "ELITE SIEGE TANK") ||
      eligible[Math.floor(eligible.length / 2)];
    if (!lead) return null;

    const kit = getLeaderKitForEnemy(lead);
    const maxRegularLv = eligible.reduce((m, f) => Math.max(m, f.level || 1), 1);

    // Special High-Contrast Royal Hero Color Palette (auto-contrasts against regular squad shirt!)
    const regShirt = String(lead.shirt || "").toLowerCase();
    const squadAlreadyRed = /#(7f1d1d|991b1b|b91c1c|dc2626|ef4444|be123c|e11d48|9f1239)/.test(regShirt);
    const heroShirt = squadAlreadyRed ? "#6d28d9" : "#b91c1c"; // Imperial Royal Purple vs Royal Crimson!
    const heroPants = squadAlreadyRed ? "#0f172a" : "#1e1b4b";
    const heroHair = "#fde047"; // Radiant Hero Gold crest!
    const heroAura = squadAlreadyRed ? "#c084fc" : "#facc15";
    const heroAccent = squadAlreadyRed ? "#a855f7" : "#f59e0b";

    lead.isSceneLeader = true;
    lead.isElite = true;
    lead.leaderTitle = kit.title;
    lead.leaderColor = heroShirt;
    lead.leaderAura = heroAura;
    lead.leaderAccent = heroAccent;
    lead.shirt = heroShirt;
    lead.pants = heroPants;
    lead.hair = heroHair;
    const pLv = game.player ? game.player.level : 1;
    const prevLeadLv = lead.level || 1;
    if (pLv < 6) {
      lead.level = pLv + 1; // Beginner bracket (< Lv 6): strictly within [level-1 .. level+1]!
      lead.maxHp = Math.round(lead.maxHp * (lead.name === "ACE COMMANDER VIPER" ? 1.15 : 1.35));
      lead.damage = Math.round(lead.damage * 1.12);
      lead.skillCd = 75;
    } else {
      // Veteran / Endgame (>= Lv 6): uncapped Hero-Class Squad Captain (+2 above max grunt, at least pLv + 3)!
      lead.level = Math.max(maxRegularLv + 2, pLv + 3);
      const extraLvBoost = Math.max(0, lead.level - prevLeadLv);
      lead.maxHp = Math.round(lead.maxHp * (1.48 + extraLvBoost * 0.08));
      lead.damage = Math.round(lead.damage * (1.18 + extraLvBoost * 0.04));
      lead.skillCd = 48;
    }
    lead.hp = lead.maxHp;
    lead.maxMp = Math.max(90, 56 + lead.level * 18);
    lead.mp = lead.maxMp;
    lead.speed = (lead.speed || 2.2) * 1.05;
    lead.scale = Math.max(lead.scale || 1, lead.isEnemyTank ? 1.14 : 1.18);
    lead.xp = Math.round((lead.xp || 30) * 1.75);
    if (Array.isArray(lead.coins) && lead.coins.length >= 2) {
      lead.coins = [Math.round(lead.coins[0] * 1.8), Math.round(lead.coins[1] * 2.0)];
    }
    lead.skillBadge = "👑";
    lead.squadRole = "leader";
    lead.leaderSkills = [...kit.skills];
    lead.enemySkills = [...kit.skills];
    lead.leaderSkillCds = {};
    lead.leaderSkillsUsed = new Set();
    lead.leaderTactic = "pincer_surround";
    lead.leaderOrderCd = 95;
    lead.leaderWisdom = 100;
    return lead;
  }

  function getOpenWorldDistrictKey(dist) {
    if (!dist) return null;
    return dist.subDistrict ? `${dist.zoneId}_${dist.subDistrict.id}` : dist.zoneId;
  }

  function resolveOpenWorldDistrictByKey(dKey) {
    if (typeof dKey === "string" && dKey.includes("_")) {
      const idx = dKey.indexOf("_");
      const zid = parseInt(dKey.slice(0, idx), 10);
      const sid = dKey.slice(idx + 1);
      if (window.ZCR && window.ZCR.getCitySubDistrictById) {
        return window.ZCR.getCitySubDistrictById(zid, sid);
      }
      if (zid === 24 && window.ZCR && window.ZCR.getShanghaiSubDistrictById) {
        return window.ZCR.getShanghaiSubDistrictById(sid);
      }
    }
    return getDistrictByZoneId ? getDistrictByZoneId(dKey) : null;
  }

  function spawnOpenWorldDistrictEnemies(dist) {
    if (!dist || !game.player) return;
    if (!game.openWorldSpawnedDistricts) game.openWorldSpawnedDistricts = new Set();
    const p = game.player;
    const dKey = getOpenWorldDistrictKey(dist);

    // Ensure EVERY entered Open-World district has its own grounded, easy-to-hit Serendipity (?) Box on the street!
    if (!Array.isArray(game.mysteryBoxes)) game.mysteryBoxes = [];
    const distBoxId = `ow_mb_${dist.col}_${dist.row}`;
    game.mysteryBoxes = game.mysteryBoxes.filter((mb) => Math.hypot(mb.x - p.x, mb.z - p.z) <= 2600 || mb.id === distBoxId);
    if (!game.mysteryBoxes.some((mb) => mb.id === distBoxId)) {
      game.mysteryBoxes.push({
        id: distBoxId,
        x: dist.ox + 848,
        z: dist.oz + 312,
        y: 0,
        floating: false,
        opened: false,
        bonkOffset: 0
      });
    }

    // Prune enemies from distant districts (>2400px away) so seamless open-world stays silky smooth!
    const kept = [];
    const survivingDistricts = new Set();
    for (const en of game.enemies || []) {
      if (en.state === "ko" || en.hp <= 0) continue;
      if (Math.hypot(en.x - p.x, en.z - p.z) <= 2400) {
        kept.push(en);
        const enKey = en.openWorldDistrictKey !== undefined ? en.openWorldDistrictKey : en.openWorldDistrictId;
        if (enKey !== undefined) survivingDistricts.add(enKey);
      }
    }
    game.enemies = kept;
    for (const prevKey of Array.from(game.openWorldSpawnedDistricts)) {
      if (prevKey !== dKey && !survivingDistricts.has(prevKey)) {
        const prevDist = resolveOpenWorldDistrictByKey(prevKey);
        if (!prevDist || Math.hypot(prevDist.cx - p.x, prevDist.cz - p.z) > 2200) {
          game.openWorldSpawnedDistricts.delete(prevKey);
        }
      }
    }

    if (game.openWorldSpawnedDistricts.has(dKey)) return;
    game.openWorldSpawnedDistricts.add(dKey);

    // Dynamic AAA Open-World Street Event: ~28% chance to spawn a fleeing Syndicate Vault Courier on non-airport plazas!
    if (
      game.openWorldMode &&
      !isSpecialArenaOpenWorld() &&
      !(isAirportDistrictCell && isAirportDistrictCell(dist, ZONES[dist.zoneId])) &&
      (!game.vaultCouriers || game.vaultCouriers.length < 2) &&
      Math.random() < 0.28
    ) {
      spawnStreetTreasureCourier(dist);
    }

    const zone = ZONES[dist.zoneId];
    if (!zone) return;
    if (!game.zoneRespawnState) game.zoneRespawnState = {};
    const respKey = dist.subDistrict ? `${dist.zoneId}_${dist.subDistrict.id}_0` : getRespawnKey(dist.zoneId, 0);
    let zResp = game.zoneRespawnState[respKey];
    if (zResp && zResp.killedSlots && zResp.killedSlots.size > 0) {
      if (zResp.playerHasLeftSinceKill && (game.nocturnalEpochs || 0) > (zResp.lastKillEpoch || 0)) {
        zResp.killedSlots.clear();
        zResp.playerHasLeftSinceKill = false;
      }
    } else if (!zResp) {
      zResp = { killedSlots: new Set(), lastKillEpoch: game.nocturnalEpochs || 0, playerHasLeftSinceKill: false };
      game.zoneRespawnState[respKey] = zResp;
    }

    const squadPlan = getZoneEnemySquadPlan ? getZoneEnemySquadPlan(zone, dist.subDistrict || null) : { enemyType: "karate", roster: ["karate"] };
    const pureType = squadPlan.enemyType || (squadPlan.roster && squadPlan.roster[0]) || "karate";
    const pureTpl = ENEMY_TEMPLATES[pureType] || ENEMY_TEMPLATES.karate;
    const isWaterSquad = Boolean(pureTpl.inWaterOnly && zone.hasSwimmableLake);

    const isAirportDistrict = Boolean(isAirportDistrictCell && isAirportDistrictCell(dist, zone));
    // 6 Pure Single-Type Street Patrol Spots Distributed Cleanly on Plazas, Sidewalks & Outer Lanes (Clear of Tram Tracks, Bus Lanes & Encapsulated Airport Runways!)
    const streetSpots = isWaterSquad
      ? [
          [dist.ox + 280, dist.oz + 770],
          [dist.ox + 540, dist.oz + 830],
          [dist.ox + 820, dist.oz + 780],
          [dist.ox + 1040, dist.oz + 860]
        ]
      : isAirportDistrict
      ? [
          [dist.ox + 250, dist.oz + 296],
          [dist.ox + 410, dist.oz + 490],
          [dist.ox + 910, dist.oz + 296],
          [dist.ox + 1050, dist.oz + 490],
          [dist.ox + 640, dist.oz + 296],
          [dist.ox + 640, dist.oz + 468]
        ]
      : [
          [dist.ox + 260, dist.oz + 296],
          [dist.ox + 380, dist.oz + 615],
          [dist.ox + 920, dist.oz + 296],
          [dist.ox + 1060, dist.oz + 615],
          [dist.ox + 640, dist.oz + 195],
          [dist.ox + 640, zone.hasSwimmableLake ? dist.oz + 660 : dist.oz + 835]
        ];

    const spawnedDistrictSquad = [];
    streetSpots.forEach(([sx, sz], i) => {
      const slotKey = `ow_${dKey}_${i}`;
      if (zResp && zResp.killedSlots && zResp.killedSlots.has(slotKey)) return;
      if (Math.hypot(sx - p.x, sz - p.z) < 150) return;
      const foe = spawnEnemy(pureType, sx, sz, isWaterSquad, zone);
      if (!foe) return;
      if (!zone.isNuclearPlantZone && !zone.isTankBattleZone && foe.isEnemyTank) {
        foe.maxHp = Math.round(foe.maxHp * 0.72);
        foe.hp = foe.maxHp;
      }
      if (!isWaterSquad && !foe.isAerial && !foe.isParagliding && !foe.isHydroflying && resolveOpenWorldBuildingCollision) {
        const res = resolveOpenWorldBuildingCollision(sx, sz, sx, sz, ZONES, foe.isEnemyTank ? 36 : 24);
        foe.x = res.x;
        foe.z = res.z;
      }
      foe.roadLayer = 0;
      foe.roadWy = 0;
      foe._lastOWX = foe.x;
      foe._lastOWZ = foe.z;
      foe.spawnSlotKey = slotKey;
      foe.respawnKey = respKey;
      foe.openWorldDistrictKey = dKey;
      foe.openWorldDistrictId = dist.zoneId;
      game.enemies.push(foe);
      spawnedDistrictSquad.push(foe);
    });
    promoteSceneLeader(spawnedDistrictSquad, zone);

    if (zone.airportCode && ["ZRH", "BSL", "GVA"].includes(zone.airportCode) && !game.caughtAirports.has(zone.airportCode)) {
      const fug = spawnEnemy("fugitive", dist.ox + 990, dist.oz + 492, false, zone);
      if (fug) {
        fug.roadLayer = 0;
        fug.roadWy = 0;
        fug._lastOWX = fug.x;
        fug._lastOWZ = fug.z;
        fug.openWorldDistrictKey = dKey;
        fug.openWorldDistrictId = dist.zoneId;
        game.enemies.push(fug);
      }
    }
    if (zone.hasBoss && !game.bossDefeated) {
      const bFoe = spawnEnemy("boss", dist.ox + 960, dist.oz + 560, false, zone);
      if (bFoe) {
        bFoe.openWorldDistrictKey = dKey;
        bFoe.openWorldDistrictId = dist.zoneId;
        game.enemies.push(bFoe);
      }
    }
  }

  function buildOpenWorldSidewalkPortals(owDist, baseZone) {
    if (!owDist || !baseZone || !getZoneVerticalPortals) return [];
    const subObj = owDist.subDistrict || null;
    const rawOwPortals = getZoneVerticalPortals(baseZone, subObj);
    const owPortals = [];
    const upP = rawOwPortals.find((vp) => vp.dir === "up");
    const dnP = rawOwPortals.find((vp) => vp.dir === "down");
    const isAirOw = Boolean(isAirportDistrictCell && isAirportDistrictCell(owDist, baseZone));
    if (upP) {
      owPortals.push({
        ...upP,
        x: owDist.ox + (isAirOw ? 342 : 372),
        z: owDist.oz + 286,
        isOpenWorldSidewalk: true,
        subDistrictId: subObj ? subObj.id : null
      });
    }
    if (dnP) {
      owPortals.push({
        ...dnP,
        x: owDist.ox + (isAirOw ? 414 : 126),
        z: owDist.oz + 288,
        isOpenWorldSidewalk: true,
        subDistrictId: subObj ? subObj.id : null
      });
    }
    return owPortals;
  }

  function loadZone(index, spawnX, speakArrival = false, verticalLevel = 0, subDistrict = null) {
    const prevZoneIndex = game.zoneIndex;
    const prevVerticalLevel = game.verticalLevel || 0;
    const prevCity = prevZoneIndex !== undefined && prevZoneIndex >= 0 && ZONES[prevZoneIndex] ? ZONES[prevZoneIndex].city : null;
    const resolvedLevel = verticalLevel || 0;
    if (prevZoneIndex !== undefined && prevZoneIndex >= 0 && (prevZoneIndex !== index || prevVerticalLevel !== resolvedLevel)) {
      const prevKey = getRespawnKey(prevZoneIndex, prevVerticalLevel);
      const prevResp = game.zoneRespawnState && game.zoneRespawnState[prevKey];
      if (prevResp && prevResp.killedSlots && prevResp.killedSlots.size > 0) {
        prevResp.playerHasLeftSinceKill = true;
      }
    }
    const baseZone = ZONES[index];
    const zone = resolvedLevel && buildSubLevelZone ? buildSubLevelZone(baseZone, resolvedLevel, subDistrict) : baseZone;
    game.zoneIndex = index;
    game.verticalLevel = zone.verticalLevel || 0;
    game.activeZoneObj = zone;
    const p = game.player;

    const prevOwRegion = getOpenWorldRegion ? getOpenWorldRegion() : "switzerland";
    const owDist =
      !resolvedLevel && isOpenWorldZone && isOpenWorldZone(index) && getDistrictByZoneId
        ? getDistrictByZoneId(index)
        : null;
    game.openWorldMode = Boolean(owDist);
    game.openWorldExpressRide = null;
    game.openWorldRegaFlight = null;
    game.openWorldAirFlight = null;
    game.openWorldRailTrip = null;
    game.activeSkiLiftRide = null;
    game.slalomCleared = {};
    game.slalomResetTimer = 0;
    game.selfDriveNav = null;
    const isSpecialArenaDist = Boolean(owDist && owDist.isSpecialArena);
    const startAirZoom = isSpecialArenaDist
      ? (owDist.arenaCfg && owDist.arenaCfg.zoomGround) || 0.88
      : owDist && isAirportDistrictCell && isAirportDistrictCell(owDist, ZONES[owDist.zoneId])
      ? 0.72
      : 1.0;
    game.cameraZoom = startAirZoom;
    p.ridingTramId = null;
    p.hiddenInTram = false;
    p.inMobilityCar = false;
    p.parkedMobility = null;
    game.pedestrians = [];
    game.civVehicles = [];
    game.dodgeGhosts = [];
    game.vaultCouriers = [];
    game.perfectDodgeFlash = 0;
    if (owDist) {
      const nextOwRegion = setOpenWorldRegionForZone ? setOpenWorldRegionForZone(index) : "switzerland";
      game.openWorldRegion = nextOwRegion;
      if (isSpecialArenaDist) {
        game.openWorldTrams = [];
      } else if (
        (nextOwRegion !== prevOwRegion || !game.openWorldTrams || game.openWorldTrams.length === 0) &&
        createOpenWorldTrams
      ) {
        game.openWorldTrams = createOpenWorldTrams(nextOwRegion);
      }
    } else {
      game.openWorldRegion = null;
    }

    game.visitedCities.add(zone.city);
    if (!game.visitedZones) game.visitedZones = new Set();
    game.visitedZones.add(index);
    if (owDist && !isSpecialArenaDist) {
      p.x = owDist.cx;
      p.z = owDist.cz;
      p.roadLayer = 0;
      p.roadWy = 0;
      p._lastOWX = p.x;
      p._lastOWZ = p.z;
      if (syncAndUpdateOpenWorldPedestrians) {
        syncAndUpdateOpenWorldPedestrians(game.pedestrians, ZONES, p, performance.now());
      }
      if (syncAndUpdateOpenWorldTraffic) {
        syncAndUpdateOpenWorldTraffic(game.civVehicles, ZONES, p, game.openWorldTrams, game.pedestrians, game.enemies, game.summons, performance.now());
      }
    } else {
      p.x = Math.max(80, Math.min(zone.width - 80, zone.isParaglideZone ? Math.min(spawnX, 580) : spawnX));
      p.z = zone.isUnderground ? 480 : zone.isIndoorPool ? 454 : zone.hasSwimmableLake ? 484 : 556;
      p.roadLayer = 0;
      p.roadWy = 0;
      p._lastOWX = p.x;
      p._lastOWZ = p.z;
      if (!zone.isSubScene && !zone.isIndoorPool && !zone.isAirBaseZone && !zone.isTankBattleZone && !zone.isBunkerZone && !zone.isZombieLawnZone) {
        const w = Math.max(1200, zone.width || 2200);
        const mkClassicPed = (id, kind, habitat, px, pz, minX, maxX, spd, shirt, accent, greeting) => ({
          id,
          harmless: true,
          invulnerable: true,
          kind,
          habitat,
          x: px,
          z: pz,
          minX,
          maxX,
          minZ: pz,
          maxZ: pz,
          vx: spd,
          vz: 0,
          speed: spd,
          facing: 1,
          pauseTimer: 0,
          phase: px * 0.01,
          shirt,
          pants: "#1e293b",
          skin: "#f3c7a6",
          hair: "#451a03",
          accent,
          greeting
        });
        game.pedestrians.push(
          mkClassicPed("cl_1", "commuter", "street", 280, 446, 90, w * 0.45, 0.85, "#2563eb", "#facc15", "Grüezi! ☕"),
          mkClassicPed("cl_2", "tourist", "street", w * 0.62, 450, w * 0.48, w - 120, 0.78, "#0d9488", "#ef4444", "📸 Wow!"),
          mkClassicPed("cl_3", "dogwalker", "park", w * 0.35, zone.hasSwimmableLake ? 486 : 645, 110, w - 140, 0.72, "#16a34a", "#38bdf8", "🐶 Woof!")
        );
        if (zone.hasSwimmableLake) {
          const lz = (zone.waterZStart || 560) + 46;
          game.pedestrians.push(
            mkClassicPed("cl_swim1", "swimmer", "lake", w * 0.32, lz, 140, w * 0.55, 0.54, "#0ea5e9", "#ef4444", "🏊 Ahh!"),
            mkClassicPed("cl_swim2", "swimmer", "lake", w * 0.72, lz + 24, w * 0.58, w - 140, 0.50, "#e11d48", "#facc15", "🌊 Cool!")
          );
        }
      }
    }
    p.y = 0;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.inWater = false;
    p.inFighterJet = Boolean(zone.isAirBaseZone && p.x >= (zone.jetLaunchX || 620));
    if (p.parkedTank && p.parkedTank.zoneId !== index) p.parkedTank = null;
    if (!zone.isNuclearPlantZone && !zone.isTankBattleZone) {
      p.inTank = false;
    } else if (!p.parkedTank && ((p.tankHp || 0) <= 0 || (zone.isTankBattleZone && (p.tankMaxHp || 0) < 750))) {
      p.tankMaxHp = zone.isTankBattleZone ? 750 : 650;
      p.tankHp = p.tankMaxHp;
    }
    if (zone.isBunkerZone && game.story && game.story.specialOps && game.story.specialOps.bunker) {
      const bOp = game.story.specialOps.bunker;
      game.bunkerGateAnims = { gate1: bOp.gate1Open ? 1 : 0, gate2: bOp.gate2Open ? 1 : 0 };
    }
    if (zone.isIndoorPool) {
      p.paraglideMounted = false;
      if (p.waterGearMode === "hydrofly") p.waterGearMode = p.swimGear ? "swim" : null;
    }
    if (p.inFighterJet || p.inRobot) {
      p.isParagliding = false;
      p.isHydroflying = false;
    } else {
      // Preserve player's mounted Paraglider ([P]) or Hydrofly/Swimsuit ([H]) across streets & scenes!
      p.isParagliding = Boolean(p.paraglideMounted && p.paraglideGear && !zone.isIndoorPool);
      p.isHydroflying = Boolean(p.waterGearMode === "hydrofly" && p.hydroflyGear && !zone.isIndoorPool);
    }
    if (p.inFighterJet) p.y = 116;
    else if (p.isParagliding) p.y = 85;
    else if (p.isHydroflying) p.y = 44;
    if (p.parkedMicro && p.parkedMicro.zoneId !== game.zoneIndex) {
      p.parkedMicro = null;
    }
    if (p.microRide && (!hasMicromobilityStation || !hasMicromobilityStation(zone) || p.inFighterJet || p.inRobot)) {
      p.microRide = null;
      p.microTimer = 0;
      p.microHp = 0;
      p.microMaxHp = 0;
    } else if (p.microRide && (p.microHp || 0) <= 0) {
      const defHp = p.microRide === "publibike" ? 65 : 45;
      p.microMaxHp = defHp;
      p.microHp = defHp;
    }
    p.onSkis = Boolean(zone.isSkiZone && p.skiGear);
    p.onLadder = false;
    p.activeLadder = null;
    p.supportY = 0;
    p.dropThroughTimer = 0;
    p.vPortalCooldown = 0;
    p.comboStep = 1;
    p.comboWindowTimer = 0;
    recenterMap(true);
    game.clickMoveTarget = null;
    if (p.drones && p.drones.length > 0) {
      p.drones.forEach((dr, di) => {
        dr.x = p.x + (di === 0 ? -42 : di === 1 ? 44 : -76);
        dr.z = p.z;
        dr.y = 98 + di * 12;
        dr.vx = 0;
        dr.vz = 0;
        dr.mode = "escort";
        dr.targetId = null;
      });
    }
    if ((p.resurrectTimer || 0) > 0) {
      p.resurrectTimer = 0;
      p.hp = p.maxHp;
      p.mp = p.maxMp;
    }
    p.state = "idle";

    if (owDist && !isSpecialArenaDist) {
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, p.x - VIEW_W / 2));
      game.isoCamX = p.x;
      game.isoCamZ = p.z;
    } else {
      game.camX = Math.max(0, Math.min(zone.width - VIEW_W, p.x - VIEW_W / 2));
      game.isoCamX = p.x;
      game.isoCamZ = Math.max(zone.isUnderground ? 355 : 470, Math.min(zone.isUnderground ? 730 : 610, p.z));
    }
    game.bannerTimer = 155;
    game.transitionAlpha = 0.75;
    game.hitstopTimer = 0;
    game.shakeTimer = 0;
    game.skillTarget = null;
    if (game.player) {
      game.player.invulnTimer = Math.max(game.player.invulnTimer || 0, 150);
      game.player.stunTimer = 0;
      game.player.dizzyTimer = 0;
      game.player.rootTimer = 0;
      game.player.slowTimer = 0;
    }

    // Sync City-Authentic Weather (Sunny / Rainy / Snowy / Indoor) on city changes or Alpine peaks!
    const cityChanged = prevCity !== zone.city;
    const isIndoor = zone.theme === "hallenbad" || zone.theme === "prime_interior" || Boolean(zone.isUnderground);
    if (isIndoor) {
      game.weather = "indoor";
    } else if (cityChanged || game.weather === "indoor" || zone.isSkiZone || game.weatherTimer <= 0) {
      game.weather = rollZoneWeather ? rollZoneWeather(zone) : "sunny";
      game.weatherTimer = 1800 + Math.floor(Math.random() * 900);
    }
    const td = getTimeOfDayInfo ? getTimeOfDayInfo(game.worldMinutes) : { phase: "day", isNight: false };
    game.timePhase = td.phase;
    game.isNight = td.isNight;

    if (owDist && !isSpecialArenaDist) {
      game.platforms = [];
      game.ladders = [];
      // Spawn real climbable 2F Stairs/Ladder & city-accurate B1 Underground Portals on Open-World city sidewalks!
      game.verticalPortals = buildOpenWorldSidewalkPortals(owDist, baseZone);
      game.chests = [];
      game.mysteryBoxes = [
        { id: `ow_mb_${owDist.col}_${owDist.row}`, x: owDist.ox + 848, z: owDist.oz + 312, y: 0, floating: false, opened: false, bonkOffset: 0 }
      ];
      const isAirSpawnCrate = Boolean(isAirportDistrictCell && isAirportDistrictCell(owDist, ZONES[owDist.zoneId]));
      // Place crates strictly on pedestrian sidewalks (NEVER inside bus, tram, or car traffic lanes!)
      game.crates = [
        { id: uidCounter++, x: owDist.ox + 852, z: owDist.oz + 294, y: 0, hp: 16, maxHp: 16, hitShake: 0, kind: "crate" },
        { id: uidCounter++, x: owDist.ox + (isAirSpawnCrate ? 330 : 444), z: owDist.oz + (isAirSpawnCrate ? 310 : 706), y: 0, hp: 16, maxHp: 16, hitShake: 0, kind: "crate" }
      ];
      game.airRings = [];
      game.sunOrbs = [];
      game.sunEnergy = 100;
      game.sunSpawnTimer = 140;
      game.lawnPlants = [];
      game.lawnmowers = [];
      game.hazards = [];
      game.groundWaves = [];
      game.hazardKind = null;
      game.hazardSpawnCd = 999999;

      const carrySummonsOW = Array.isArray(game.summons)
        ? game.summons.filter((sm) => sm && sm.timer > 0 && sm.kind !== "serpent_ward")
        : [];
      carrySummonsOW.forEach((sm, idx) => {
        if (sm.isAnimalAlly) sm.timer = Math.max(sm.timer, 1200);
        const sideOff = idx % 2 === 0 ? -52 - idx * 14 : 52 + idx * 14;
        const rawX = p.x + sideOff;
        const rawZ = p.z + (idx % 2 === 0 ? -18 : 18);
        const res = resolveOpenWorldBuildingCollision ? resolveOpenWorldBuildingCollision(p.x, p.z, rawX, rawZ, ZONES, 20) : { x: rawX, z: rawZ };
        sm.x = res.x;
        sm.z = res.z;
        sm.y = sm.isFlyingAlly || sm.beastKind === "war_hawk" || sm.kind === "phoenix" || sm.kind === "owl_companion" ? 88 : 0;
        sm.vy = 0;
        sm.facing = p.facing || 1;
      });

      game.enemies = [];
      game.openWorldSpawnedDistricts = new Set();
      game.summons = carrySummonsOW;
      game.spellZones = [];
      game.enemyOrbs = [];
      game.coins = [];
      game.thrownWeapons = [];
      game.chaosOrbs = [];
      game.spellBeams = [];
      game.particles = [];
      game.bubbles = [];
      game.floatTexts = [];
      game.groundWeapons = [];
      if (carrySummonsOW.length > 0) {
        addFloatText(t("allyFollowedToast"), p.x - game.camX, p.z - 125, "#4ade80");
      }
      game.currentSubDistrictKey = getOpenWorldDistrictKey(owDist);
      if (zone.id === 24 && window.ZCR && window.ZCR.getYrdActiveCityKey) {
        game._lastYrdCity = window.ZCR.getYrdActiveCityKey(p.x, p.z, owDist);
      }
      spawnOpenWorldDistrictEnemies(owDist);
      p._floorEnemiesLeft = game.enemies.filter((e) => !e.inWater).length;
      audio.playMusic(getZoneLocalMusic(zone));
      return;
    }

    const vLayout = getZoneVerticalLayout ? getZoneVerticalLayout(zone) : { platforms: [], ladders: [], chests: [], crates: [], hazardKind: "barrel" };
    game.platforms = vLayout.platforms || [];
    game.ladders = vLayout.ladders || [];
    game.verticalPortals = getZoneVerticalPortals ? getZoneVerticalPortals(zone) : [];
    game.chests = (vLayout.chests || []).map((ch) => ({
      ...ch,
      opened: game.openedChests.has(ch.id)
    }));
    game.mysteryBoxes = (vLayout.mysteryBoxes || []).map((mb) => ({
      ...mb,
      opened: false,
      bonkOffset: 0
    }));
    game.crates = (vLayout.crates || []).map((cr) => ({
      id: uidCounter++,
      ...cr,
      hp: cr.hp || 16,
      maxHp: cr.maxHp || cr.hp || 16,
      hitShake: 0
    }));
    game.airRings =
      zone.isAirBaseZone && Array.isArray(zone.airBoostRings)
        ? zone.airBoostRings.map((rx, idx) => ({
            id: `ring_${idx}`,
            x: rx,
            z: 545 + (idx % 3) * 32,
            y: 118,
            passed: false
          }))
        : [];
    game.sunOrbs = [];
    game.sunEnergy = 100;
    game.sunSpawnTimer = 140;
    if (zone.isZombieLawnZone) {
      // 🌻 植物大战僵尸: Starter Friendly Garden Defenders + 6 Plantable Soil Plots + 3 Red Row Lawnmowers!
      game.lawnPlants = [
        { id: "pl_sun_1", x: 585, z: 485, kind: "sunflower", hp: 120, maxHp: 120, fireCd: 110, sunCharge: 75, shootAnim: 0 },
        { id: "pl_pea_1", x: 700, z: 485, kind: "peashooter", hp: 120, maxHp: 120, fireCd: 26, shootAnim: 0 },
        { id: "pl_ice_1", x: 700, z: 565, kind: "snowpea", hp: 120, maxHp: 120, fireCd: 34, shootAnim: 0 },
        { id: "pl_nut_1", x: 845, z: 565, kind: "wallnut", hp: 260, maxHp: 260, fireCd: 0, shootAnim: 0 },
        // Interactive Glowing Soil Plots ([E] to Plant for 50 ☀️ Sun!)
        { id: "plot_1", x: 700, z: 645, kind: "empty", nextPlant: "peashooter", prompt: "[E] 🌱 PEASHOOTER (50☀️)" },
        { id: "plot_2", x: 960, z: 485, kind: "empty", nextPlant: "snowpea", prompt: "[E] ❄️ FROST PEA (50☀️)" },
        { id: "plot_3", x: 960, z: 645, kind: "empty", nextPlant: "wallnut", prompt: "[E] 🥜 WALL-NUT (50☀️)" },
        { id: "plot_4", x: 1240, z: 565, kind: "empty", nextPlant: "peashooter", prompt: "[E] 🌱 PEASHOOTER (50☀️)" },
        { id: "plot_5", x: 1520, z: 485, kind: "empty", nextPlant: "sunflower", prompt: "[E] 🌻 SUNFLOWER (50☀️)" },
        { id: "plot_6", x: 1520, z: 645, kind: "empty", nextPlant: "snowpea", prompt: "[E] ❄️ FROST PEA (50☀️)" }
      ];
      game.lawnmowers = [
        { id: "mw_1", x: 470, z: 485, active: false, done: false },
        { id: "mw_2", x: 470, z: 565, active: false, done: false },
        { id: "mw_3", x: 470, z: 645, active: false, done: false }
      ];
    } else {
      game.lawnPlants = [];
      game.lawnmowers = [];
    }
    // Ensure the player never spawns inside a solid street blockage (platform, crate, mystery box, or ladder)!
    if (!p.inFighterJet && !p.isParagliding && !p.isHydroflying && !p.inWater) {
      const safeP = pushOutOfSolidObstacles(p.x, p.z, p.y || 0, {
        extraPadX: p.inTank ? 26 : p.inRobot ? 12 : 0,
        maxZ: zone.hasSwimmableLake && !p.waterGearMode ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 6 : Z_MAX
      });
      p.x = safeP.x;
      p.z = safeP.z;
    }
    game.hazards = [];
    game.groundWaves = [];
    game.hazardKind = null;
    game.hazardSpawnCd = 999999;

    // Preserve Active Mobile Allies (?-Box Animal Companions & Hero Summons) Across Scene Transitions!
    const carrySummons = Array.isArray(game.summons)
      ? game.summons.filter((sm) => sm && sm.timer > 0 && sm.kind !== "serpent_ward")
      : [];
    carrySummons.forEach((sm, idx) => {
      if (sm.isAnimalAlly) sm.timer = Math.max(sm.timer, 1200);
      const sideOff = idx % 2 === 0 ? -48 - idx * 16 : 48 + idx * 16;
      sm.x = Math.max(54, Math.min(zone.width - 54, p.x + sideOff));
      sm.z = clampSummonZToDryLand(sm, p.z + (idx % 2 === 0 ? -10 : 10), zone);
      sm.y = sm.isFlyingAlly || sm.beastKind === "war_hawk" || sm.kind === "phoenix" || sm.kind === "owl_companion" ? 88 : 0;
      sm.vy = 0;
      sm.facing = p.facing || 1;
    });

    game.enemies = [];
    game.summons = carrySummons;
    game.spellZones = [];
    game.enemyOrbs = [];
    game.coins = [];
    game.thrownWeapons = [];
    game.chaosOrbs = [];
    game.spellBeams = [];
    game.particles = [];
    game.bubbles = [];
    game.floatTexts = [];
    if (carrySummons.length > 0) {
      addFloatText(t("allyFollowedToast"), p.x - game.camX, p.z - 125, "#4ade80");
    }

    game.groundWeapons = (zone.initialWeapons || []).map((w) => ({
      id: uidCounter++,
      type: w.type,
      x: w.x,
      z: w.z
    }));

    // Don't re-populate a Prime Tower floor once you already cleared it!
    if (zone.isPrimeTower && game.clearedPrimeFloors.has(index)) {
      p._floorEnemiesLeft = 0;
      audio.playMusic(getZoneLocalMusic(zone));
      return;
    }

    // Zone Persistence & Nocturnal Regeneration:
    // Killed enemies stay dead if you re-enter prematurely; they ONLY regenerate AFTER a nocturnal change
    // AND after the character has left the scene and re-entered!
    if (!game.zoneRespawnState) game.zoneRespawnState = {};
    const respKey = getRespawnKey(index, game.verticalLevel || 0);
    let zResp = game.zoneRespawnState[respKey];
    let regeneratedAfterNocturnal = false;
    if (zResp && zResp.killedSlots && zResp.killedSlots.size > 0) {
      if (zResp.playerHasLeftSinceKill && (game.nocturnalEpochs || 0) > (zResp.lastKillEpoch || 0)) {
        zResp.killedSlots.clear();
        zResp.playerHasLeftSinceKill = false;
        regeneratedAfterNocturnal = true;
      }
    } else if (!zResp) {
      zResp = { killedSlots: new Set(), lastKillEpoch: game.nocturnalEpochs || 0, playerHasLeftSinceKill: false };
      game.zoneRespawnState[respKey] = zResp;
    }

    const pushZoneSlotEnemy = (slotKey, templateKey, ex, ez, inWater = false) => {
      if (zResp && zResp.killedSlots && zResp.killedSlots.has(slotKey)) return null;
      const clampedEx = Math.max(120, Math.min(zone.width - 120, ex));
      const foe = spawnEnemy(templateKey, clampedEx, ez, inWater, zone);
      // On regular street zones (outside Nuclear Plant & Tank Battle Arena), tune patrol tanks so foot heroes can beat them cleanly!
      if (!zone.isNuclearPlantZone && !zone.isTankBattleZone && foe.isEnemyTank) {
        foe.maxHp = Math.round(foe.maxHp * 0.72);
        foe.hp = foe.maxHp;
      }
      if (!inWater && !foe.isAerial && !foe.isParagliding && !foe.isHydroflying) {
        const safeE = pushOutOfSolidObstacles(foe.x, foe.z, foe.y || 0, {
          extraPadX: foe.isEnemyTank ? 22 : 0,
          maxZ: zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX
        });
        foe.x = safeE.x;
        foe.z = safeE.z;
      }
      foe.spawnSlotKey = slotKey;
      game.enemies.push(foe);
      return foe;
    };

    const beastPool = getZoneBeastPool ? getZoneBeastPool(zone) : ["dog", "bat"];

    const squadPlan = getZoneEnemySquadPlan ? getZoneEnemySquadPlan(zone) : { squadName: "KARATE SQUAD", enemyType: "karate", roster: ["karate"] };
    const pureType = squadPlan.enemyType || (squadPlan.roster && squadPlan.roster[0]) || "karate";
    const pureTpl = ENEMY_TEMPLATES[pureType] || ENEMY_TEMPLATES.karate;

    if (zone.isAirBaseZone) {
      // ✈️ LONG 3-SECTOR 6.8KM ALPINE FIGHTER JET GAUNTLET (16 Viper Jets + Crimson-Gold Ace Commander Boss — 100% pure enemy_jet!)
      const airPositions = [
        // Sector 1: Meiringen Runway Interceptors (5 jets)
        940, 1220, 1520, 1820, 2100,
        // Sector 2: Eiger Alpine Canyon Squadron (6 jets)
        2580, 2900, 3220, 3540, 3860, 4180,
        // Sector 3: Summit Ace Wing (5 jets + Ace Commander!)
        4760, 5100, 5440, 5780, 6120
      ];
      airPositions.forEach((px, i) => {
        const jFoe = pushZoneSlotEnemy(`air_${i}`, "enemy_jet", px, 510 + (i % 3) * 58, false);
        if (jFoe && i >= 11) {
          jFoe.maxHp = Math.round(jFoe.maxHp * 1.25);
          jFoe.hp = jFoe.maxHp;
          jFoe.hair = "#f97316";
        }
      });
      const aceBoss = pushZoneSlotEnemy("air_ace_boss", "enemy_jet", 6480, 560, false);
      if (aceBoss) {
        aceBoss.name = "ACE COMMANDER VIPER";
        aceBoss.maxHp = Math.round(aceBoss.maxHp * 2.1);
        aceBoss.hp = aceBoss.maxHp;
        aceBoss.scale = 1.38;
        aceBoss.shirt = "#991b1b";
        aceBoss.hair = "#fde047";
        aceBoss.xp = Math.round(aceBoss.xp * 2.2);
      }
    } else if (zone.isTankBattleZone) {
      // 🛡️ 坦克大战 (BATTLE CITY TANK ARENA): 12 Pure Armored Battle Tanks Across 3 Fortified Lines!
      const tankPositions = [
        [920, 515], [1180, 605], [1410, 495], [1640, 590],
        [1860, 510], [2080, 605], [2300, 495], [2520, 585],
        [2740, 515], [2960, 600], [3180, 505], [3380, 575]
      ];
      tankPositions.forEach(([tx, tz], i) => {
        const tk = pushZoneSlotEnemy(`tb_tank_${i}`, "terrorist_tank", tx, tz, false);
        if (tk && i >= 8) {
          // Sector 3 Elite Crimson Armored Tanks (still 100% pure terrorist_tank!)
          tk.name = "ELITE SIEGE TANK";
          tk.maxHp = Math.round(tk.maxHp * 1.25);
          tk.hp = tk.maxHp;
          tk.shirt = "#7f1d1d";
          tk.hair = "#facc15";
        }
      });
    } else if (zone.isZombieLawnZone) {
      // 🌻 植物大战僵尸 (LAWN DEFENSE VS. ZOMBIES): 18 Pure Garden Zombies Across 3 Waves (Flag / Conehead / Buckethead / Classic)!
      const lanes = [485, 565, 645];
      const zXs = [
        1040, 1180, 1310, 1440, 1580, 1710,
        1860, 1990, 2120, 2250, 2380, 2500,
        2620, 2720, 2810, 2890, 2960, 3040
      ];
      zXs.forEach((zx, i) => {
        const zFoe = pushZoneSlotEnemy(`zmb_${i}`, "zombie", zx, lanes[i % lanes.length], false);
        if (zFoe) {
          if (i === 0 || i === 6 || i === 12) {
            zFoe.zombieVariant = "flag";
            zFoe.name = "FLAG WAVE ZOMBIE";
            zFoe.speed *= 1.15;
          } else if (i === 4 || i === 9 || i === 13 || i === 16 || i === 17) {
            zFoe.zombieVariant = "bucket";
            zFoe.name = "BUCKETHEAD ZOMBIE";
            zFoe.maxHp = Math.round(zFoe.maxHp * 1.55);
            zFoe.hp = zFoe.maxHp;
          } else if (i % 3 === 2) {
            zFoe.zombieVariant = "cone";
            zFoe.name = "CONEHEAD ZOMBIE";
            zFoe.maxHp = Math.round(zFoe.maxHp * 1.25);
            zFoe.hp = zFoe.maxHp;
          } else {
            zFoe.zombieVariant = "classic";
          }
        }
      });
    } else if (zone.isNuclearPlantZone) {
      // KKW Leibstadt Nuclear Plant Crisis: Pure Armored Battle Tank Division (4 Tanks + Commander Krypton Boss)!
      const nucOp = game.story && game.story.specialOps ? game.story.specialOps.nuclear : null;
      if (!nucOp || !nucOp.completed) {
        const tankSpecs = [
          { key: "nuc_tank_0", type: "terrorist_tank", x: 1020, z: 548 },
          { key: "nuc_tank_1", type: "terrorist_tank", x: 1420, z: 590 },
          { key: "nuc_tank_2", type: "terrorist_tank", x: 1840, z: 545 },
          { key: "nuc_tank_3", type: "terrorist_tank", x: 2220, z: 586 }
        ];
        tankSpecs.forEach((ts) => pushZoneSlotEnemy(ts.key, ts.type, ts.x, ts.z, false));
        if (!nucOp || !nucOp.bossDefeated) {
          const bossFoe = spawnEnemy("nuclear_commander", 2480, 565, false, zone);
          bossFoe.spawnSlotKey = "nuc_boss";
          game.enemies.push(bossFoe);
        }
      }
    } else if (zone.isBunkerZone) {
      // Gotthard Alpine Fortress Bunker 3-Chamber Pure Military Soldier Garrison (+ Iron Kommandant Boss)!
      const bOp = game.story && game.story.specialOps ? game.story.specialOps.bunker : null;
      if (!bOp || !bOp.completed) {
        const addChamberEnemy = (slotKey, tplKey, ex, ez, chamber) => {
          const foe = pushZoneSlotEnemy(slotKey, tplKey, ex, ez, false);
          if (foe) foe.bunkerChamber = chamber;
          return foe;
        };
        // Chamber 1: Airlock & Guard Barracks (x: 560..1290)
        addChamberEnemy("bunk_c1_0", "soldier", 830, 540, 1);
        addChamberEnemy("bunk_c1_1", "soldier", 1010, 592, 1);
        addChamberEnemy("bunk_c1_2", "soldier", 1145, 558, 1);
        // Chamber 2: Subterranean Armory & Generator Hall (x: 1290..2040)
        addChamberEnemy("bunk_c2_0", "soldier", 1475, 546, 2);
        addChamberEnemy("bunk_c2_1", "soldier", 1630, 596, 2);
        addChamberEnemy("bunk_c2_2", "soldier", 1775, 552, 2);
        addChamberEnemy("bunk_c2_3", "soldier", 1895, 574, 2);
        // Chamber 3: Deep Redoubt Command Vault (x: 2040..2880)
        addChamberEnemy("bunk_c3_0", "soldier", 2245, 542, 3);
        addChamberEnemy("bunk_c3_1", "soldier", 2365, 594, 3);
        if (!bOp || !bOp.bossDefeated) {
          const bBoss = spawnEnemy("bunker_commander", 2500, 565, false, zone);
          bBoss.spawnSlotKey = "bunk_boss";
          bBoss.bunkerChamber = 3;
          game.enemies.push(bBoss);
        }
      }
    } else if (zone.isForestZone) {
      // Swiss Primeval Forest: Pure Single-Species Wild Animal Pack (e.g. All Boars, All Lynx, or All Wolves)!
      [520, 740, 960, 1180, 1420, 1660, 1890, 2110].forEach((px, i) => {
        if (Math.abs(px - p.x) < 145) return;
        const pz = Z_MIN + 20 + ((i * 33) % Math.max(30, Z_MAX - Z_MIN - 40));
        pushZoneSlotEnemy(`forest_${i}`, pureType, px, pz, false);
      });
    } else if (zone.isParaglideZone) {
      // Pure Paraglider Squadron (100% paragliders — zero mixed bats!)
      [980, 1260, 1540, 1820, 2100].forEach((px, i) => {
        pushZoneSlotEnemy(`para_${i}`, "paraglider", px, 535 + (i % 3) * 38, false);
      });
    } else if (zone.isPrimeTower) {
      // Prime Tower Floor-by-Floor Pure 1-Type Security Squad!
      const floorPositions = [580, 820, 1060, 1280, 1480];
      floorPositions.forEach((px, i) => {
        pushZoneSlotEnemy(`tower_${i}`, pureType, px, 535 + (i % 3) * 38, false);
      });
    } else if (pureTpl.inWaterOnly && zone.hasSwimmableLake) {
      // Pure 1-Type Aquatic Battle Zone (e.g. 100% Hydroflyers, 100% Divers, 100% Sharks, or 100% Swans!)
      const totalWater = Math.max(5, (zone.waterEnemyCount || 3) + 2);
      const wl = zone.waterZStart || (zone.isIndoorPool ? 492 : 536);
      const waterBand = Math.max(50, Z_MAX - wl - 38);
      for (let w = 0; w < totalWater; w++) {
        const wz = Math.min(Z_MAX - 14, Math.round(wl + 22 + ((w % 3) / 2.2) * waterBand));
        pushZoneSlotEnemy(`water_${w}`, pureType, 480 + w * 360, wz, true);
      }
    } else {
      // Pure Single-Type Scene Squad (100% ONE enemy type per scene — never mixed!)
      const positions =
        pureType === "terrorist_tank"
          ? [680, 1040, 1420, 1780, 2060]
          : zone.hasBoss
          ? [640, 880, 1120, 1340, 1520, 1640]
          : [540, 770, 1020, 1280, 1540, 1790, 2010];
      positions.forEach((px, i) => {
        if (Math.abs(px - p.x) < 155) return;
        const maxLandZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 18 : Z_MAX - 24;
        const pz = Z_MIN + 18 + ((i * 37) % Math.max(30, maxLandZ - Z_MIN - 18));
        pushZoneSlotEnemy(`land_${i}`, pureType, px, pz, false);
      });
    }

    // Spawn Airport Criminals (ZRH/BSL/GVA) OR Asia-Pacific Station Chiefs (Shanghai/Singapore/Tokyo/Sydney) on Street level!
    if (!zone.isSubScene && zone.airportCode && ["ZRH", "BSL", "GVA"].includes(zone.airportCode) && !game.caughtAirports.has(zone.airportCode)) {
      game.enemies.push(spawnEnemy("fugitive", 1780, 560, false, zone));
    }
    if (!zone.isSubScene && zone.apacBossId && !game.story.apacCleared.has(zone.apacBossId)) {
      game.enemies.push(spawnEnemy("fugitive", 1720, zone.hasSwimmableLake ? 486 : 560, false, zone));
    }

    if (!zone.isSubScene && zone.hasBoss && !game.bossDefeated) {
      game.enemies.push(spawnEnemy("boss", 1720, 590, false, zone));
    }

    // OP ANTIMATTER: Additional CERN Robots Guarding the LHC Containment Console (Zone 14 Street — keeps Zone 14 100% pure Robots!)
    if (!zone.isSubScene && zone.id === 14 && game.story && game.story.specialOps && game.story.specialOps.cern && !game.story.specialOps.cern.completed) {
      pushZoneSlotEnemy("cern_raider_0", "mech_bot", 1420, 548, false);
      pushZoneSlotEnemy("cern_raider_1", "mech_bot", 1560, 586, false);
    }

    // Promote 1 Hero-Class Scene Leader (Special Color + Higher Level + 4 Hero Skills + Tactical Wisdom) among every scene's squad!
    promoteSceneLeader(game.enemies, zone);

    if (regeneratedAfterNocturnal && game.enemies.length > 0) {
      addFloatText("🌙 NOCTURNAL SHIFT — GANGS REGENERATED!", VIEW_W / 2, 192, "#fca5a5");
    }

    p._floorEnemiesLeft = game.enemies.filter((e) => !e.inWater).length;
    audio.playMusic(getZoneLocalMusic(zone));
  }

  // --- HELPERS ---
  function addBubble(text, target, duration = 70, isKO = false) {
    game.bubbles.push({ text, x: target.x, z: target.z - (target.y || 0), timer: duration, isKO });
  }

  function addFloatText(text, x, y, color = "#fde047") {
    const isBanner = Math.abs(x - VIEW_W / 2) <= 4;
    // De-spam duplicate non-damage skill callouts within 36 frames so crowds never pile identical banners on top of each other!
    const isNumericHit = /^[+-]\d|^💥|^★/.test(String(text || "").trim());
    if (!isBanner && !isNumericHit) {
      if (!game._recentFloatTags) game._recentFloatTags = new Map();
      const nowF = game.frameCount || 0;
      const prevF = game._recentFloatTags.get(text);
      if (typeof prevF === "number" && nowF - prevF < 36) return;
      game._recentFloatTags.set(text, nowF);
      if (game._recentFloatTags.size > 40) game._recentFloatTags.clear();
    }
    let fx = x;
    let fy = y;
    if (!isBanner && y > 220) {
      const wx = x + game.camX;
      const wz = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), y + 72));
      if (isThree3DActive() && ThreeEngine) {
        const pt3 = ThreeEngine.projectWorldToScreen(wx, 52, wz);
        fx = pt3.sx;
        fy = Math.max(152, pt3.sy);
      } else if (projectIso) {
        const pt = projectIso(wx, wz, 72, game.isoCamX || (game.player ? game.player.x : 640), game.isoCamZ || 556);
        fx = pt.sx;
        fy = Math.max(152, pt.sy);
      }
    } else if (isBanner) {
      fy = Math.max(198, y);
    }
    // Stagger cleanly against ANY overlapping active float text (both horizontal and vertical!)
    for (let pass = 0; pass < 4; pass++) {
      let collided = false;
      for (const ft of game.floatTexts) {
        if (Math.abs(ft.x - fx) < (isBanner ? 200 : 152) && Math.abs(ft.y - fy) < 25) {
          fy = isBanner ? Math.max(fy, ft.y + 32) : Math.max(146, ft.y - 26);
          collided = true;
        }
      }
      if (!collided) break;
    }
    game.floatTexts.push({ text, x: fx, y: fy, vy: -1.15, timer: isNumericHit ? 48 : 42, color });
  }

  function projectCombatFxPoint(wx, wz, wy = 0) {
    if (isThree3DActive() && ThreeEngine) {
      const pt3 = ThreeEngine.projectWorldToScreen(wx, wy, wz);
      return { x: pt3.sx, y: pt3.sy };
    }
    if (game.cameraView === "iso45" && projectIso) {
      const pt = projectIso(wx, wz, wy, game.isoCamX || (game.player ? game.player.x : 640), game.isoCamZ || 556);
      return { x: pt.sx, y: pt.sy };
    }
    return { x: wx - game.camX, y: wz - wy };
  }

  function spawnActionDust(wx, wz, wy = 0, dirX = 0, count = 4, color = "rgba(226, 232, 240, 0.72)") {
    const base = projectCombatFxPoint(wx, wz, wy);
    for (let i = 0; i < count; i++) {
      const spread = (Math.random() - 0.5) * 2.2;
      const vx = dirX * (1.2 + Math.random() * 2.4) + spread;
      const vy = -0.6 - Math.random() * 1.6;
      const life = 14 + Math.floor(Math.random() * 8);
      game.particles.push({
        kind: "dust",
        x: base.x + (Math.random() - 0.5) * 14,
        y: base.y + (Math.random() - 0.5) * 6,
        vx,
        vy,
        size: 4.5 + Math.random() * 4.5,
        timer: life,
        maxTimer: life,
        color
      });
    }
  }

  function spawnImpactBurst(wx, wz, wy = 44, dir = 1, color = "#fde047", heavy = false) {
    const base = projectCombatFxPoint(wx, wz, wy);
    const d = dir >= 0 ? 1 : -1;
    // 1. Blazing Action-Movie 8-Point Impact Cross-Star Flash!
    game.particles.push({
      kind: "star",
      x: base.x,
      y: base.y,
      vx: d * 0.4,
      vy: 0,
      size: heavy ? 28 : 19,
      angle: Math.random() * 0.8,
      timer: heavy ? 9 : 6,
      maxTimer: heavy ? 9 : 6,
      color
    });
    // 2. Fast-Expanding Kinetic Air-Shock Ring!
    game.particles.push({
      kind: "ring",
      x: base.x,
      y: base.y,
      vx: d * 0.6,
      vy: 0,
      size: heavy ? 46 : 30,
      timer: heavy ? 12 : 9,
      maxTimer: heavy ? 12 : 9,
      color
    });
    // 3. Directional Cone of Razor-Sharp Velocity Sparks Blasting Along the Strike Vector!
    const sparkCount = heavy ? 14 : 8;
    for (let i = 0; i < sparkCount; i++) {
      const coneAng = (d > 0 ? 0 : Math.PI) + (Math.random() - 0.5) * 1.45;
      const spd = (heavy ? 5.2 : 3.8) + Math.random() * (heavy ? 6.8 : 4.8);
      const life = (heavy ? 14 : 11) + Math.floor(Math.random() * 6);
      game.particles.push({
        kind: "streak",
        x: base.x,
        y: base.y,
        vx: Math.cos(coneAng) * spd,
        vy: Math.sin(coneAng) * spd - 0.8,
        size: heavy ? 3.2 : 2.4,
        timer: life,
        maxTimer: life,
        color: i % 3 === 0 ? "#ffffff" : color
      });
    }
  }

  function addHitSparks(x, y, color = "#fef08a", count = 8) {
    let px = x;
    let py = y;
    if (projectIso && y > 220) {
      const wx = x + game.camX;
      const wz = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), y + 48));
      const pt = projectIso(wx, wz, 48, game.isoCamX || (game.player ? game.player.x : 640), game.isoCamZ || 556);
      px = pt.sx;
      py = pt.sy;
    }
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 3.2 + Math.random() * 5.2;
      const life = 13 + Math.floor(Math.random() * 7);
      game.particles.push({
        kind: "streak",
        x: px,
        y: py,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        size: 2.6,
        timer: life,
        maxTimer: life,
        color
      });
    }
  }

  function triggerImpact(hitstop = 3, shakeFrames = 8, mag = 5) {
    game.hitstopTimer = Math.max(game.hitstopTimer || 0, hitstop);
    game.shakeTimer = Math.max(game.shakeTimer || 0, shakeFrames);
    game.shakeMag = Math.max(game.shakeMag || 0, mag);
  }

  // --- WORLD CLOCK (DAY / EVENING / NIGHT) & WEATHER CONTROLLERS ---
  function advanceWorldMinutes(deltaMinutes, announceTransition = true) {
    const prevPhase = game.timePhase || "day";
    const prevIsNight = Boolean(game.isNight);
    game.worldMinutes = (((game.worldMinutes + deltaMinutes) % 1440) + 1440) % 1440;
    const info = getTimeOfDayInfo ? getTimeOfDayInfo(game.worldMinutes) : { phase: "day", isNight: false };
    game.timePhase = info.phase;
    game.isNight = info.isNight;

    // Count a nocturnal shift whenever Day/Dusk <-> Night flips OR a >=12h journey crosses night!
    if (prevIsNight !== Boolean(info.isNight) || Math.abs(deltaMinutes) >= 720) {
      game.nocturnalEpochs = (game.nocturnalEpochs || 0) + 1;
    }

    if (announceTransition && game.player && game.mode === "street") {
      if (prevPhase !== "night" && info.phase === "night") {
        audio.sfxNightfall();
        addFloatText(t("nightfallWarn"), VIEW_W / 2, 162, "#f87171");
      } else if (prevPhase === "night" && info.phase !== "night") {
        audio.sfxDaybreak();
        addFloatText(t("daybreakMsg"), VIEW_W / 2, 162, "#fde047");
      }
    }
    return info;
  }

  function setWorldTime(minutes, announce = false) {
    const prevPhase = game.timePhase || "day";
    const prevIsNight = Boolean(game.isNight);
    game.worldMinutes = (((minutes) % 1440) + 1440) % 1440;
    const info = getTimeOfDayInfo ? getTimeOfDayInfo(game.worldMinutes) : { phase: "day", isNight: false };
    game.timePhase = info.phase;
    game.isNight = info.isNight;
    if (prevIsNight !== Boolean(info.isNight)) {
      game.nocturnalEpochs = (game.nocturnalEpochs || 0) + 1;
    }
    if (announce && game.player && game.mode === "street") {
      if (prevPhase !== "night" && info.phase === "night") {
        audio.sfxNightfall();
        addFloatText(t("nightfallWarn"), VIEW_W / 2, 162, "#f87171");
      } else if (prevPhase === "night" && info.phase !== "night") {
        audio.sfxDaybreak();
        addFloatText(t("daybreakMsg"), VIEW_W / 2, 162, "#fde047");
      }
    }
    return info;
  }

  function setWeather(weatherKind) {
    game.weather = weatherKind;
    game.weatherTimer = 2400;
    return game.weather;
  }

  function getEnemyNightSpeedMult() {
    return game.timePhase === "night" ? 1.42 : game.timePhase === "dusk" ? 1.16 : 1.0;
  }

  function getEnemyNightDamageMult() {
    return game.timePhase === "night" ? 1.32 : game.timePhase === "dusk" ? 1.12 : 1.0;
  }

  // --- 26 SWISS CANTONS MISSION COMPLETION HANDLER ---
  function completeCantonMission(cantonCode) {
    if (!cantonCode || !game.player) return false;
    if (game.completedCantons.has(cantonCode)) return false;

    game.completedCantons.add(cantonCode);
    const p = game.player;
    const cInfo = getCantonInfo ? getCantonInfo(cantonCode) : null;
    const cName = cInfo ? locText(cInfo.name) : cantonCode;
    const done = game.completedCantons.size;

    p.chf += 135;
    p.hp = Math.min(p.maxHp, p.hp + 35);
    p.mp = Math.min(p.maxMp, p.mp + 40);
    gainCombatXP(45);
    audio.sfxMissionComplete();
    triggerImpact(3, 9, 5);
    addHitSparks(p.x - game.camX, p.z - p.y - 44, "#fde047", 16);
    addHitSparks(p.x - game.camX, p.z - p.y - 44, "#ef4444", 10);
    addFloatText(t("cantonSecuredToast", { name: cName, code: cantonCode, done }), p.x - game.camX, p.z - p.y - 118, "#4ade80");
    addBubble(`🇨🇭 ${cantonCode} (${done}/26)!`, p, 90);

    if (done === 26) {
      audio.sfxLevelUp();
      addFloatText(t("allCantonsDoneBanner"), VIEW_W / 2, 165, "#fde047");
    }
    recordCountryMissionProgress(ZONES[game.zoneIndex], "explore");
    return true;
  }

  // Helper: format any canonical CHF amount in the active city/country's real local currency!
  function fmtCash(chfAmt, zoneOrCode = null, opts = {}) {
    const target = zoneOrCode || (ZONES && ZONES[game.zoneIndex]) || "CH";
    return formatLocalMoney ? formatLocalMoney(chfAmt, target, opts) : `CHF ${Math.round(chfAmt || 0)}`;
  }

  // --- 27-COUNTRY GLOBAL MISSION PROGRESS & COMPLETION HANDLER ---
  function recordCountryMissionProgress(zoneArg, eventKind) {
    const z = zoneArg || getActiveZone();
    if (!z || !game.story || !getCountryMissionForZone || !getCountryMissionState) return null;
    const cm = getCountryMissionForZone(z);
    if (!cm) return null;
    const st = getCountryMissionState(game.story, cm.country);
    if (!st) return null;

    if (eventKind === "kill") {
      st.kills = (st.kills || 0) + 1;
    } else if (eventKind === "leader") {
      st.leaderDefeated = true;
    } else if (eventKind === "explore") {
      st.exploredLocal = true;
    }

    let justCompleted = false;
    const targetKills = cm.killTarget || 4;
    if (!st.completed && (st.kills || 0) >= targetKills && st.leaderDefeated && st.exploredLocal) {
      st.completed = true;
      justCompleted = true;
      const p = game.player;
      const rewardChf = cm.rewardChf || 350;
      const rewardLv = cm.rewardLevels || 1;
      if (p) {
        p.chf += rewardChf;
        p.hp = p.maxHp;
        p.mp = p.maxMp;
      }
      if (rewardLv > 0) grantPlayerLevelUp(rewardLv);
      if (audio && audio.sfxMissionComplete) audio.sfxMissionComplete();
      triggerImpact(3, 9, 5);
      const doneTotal = getCompletedCountryMissionsCount ? getCompletedCountryMissionsCount(game.story) : 1;
      const totalC = COUNTRY_MISSIONS ? COUNTRY_MISSIONS.length : 27;
      const cName = locText(cm.countryName);
      if (p) {
        addHitSparks(p.x - game.camX, p.z - p.y - 44, "#4ade80", 18);
        addBubble(`${cm.flag} ${cName} (${doneTotal}/${totalC})!`, p, 120);
      }
      addFloatText(
        locText({
          en: `🏆 ${cm.flag} ${cName.toUpperCase()} MISSION COMPLETE! ${fmtCash(rewardChf, z, { signed: true, prettyPrice: true })} & +${rewardLv} LV (${doneTotal}/${totalC})`,
          de: `🏆 ${cm.flag} ${cName.toUpperCase()} MISSION ERFÜLLT! ${fmtCash(rewardChf, z, { signed: true, prettyPrice: true })} & +${rewardLv} STUFE (${doneTotal}/${totalC})`,
          zh: `🏆 ${cm.flag} ${cName}任务完成！${fmtCash(rewardChf, z, { signed: true, prettyPrice: true })} & +${rewardLv}级 (${doneTotal}/${totalC})`
        }),
        VIEW_W / 2,
        172,
        "#4ade80"
      );
      if (cm.country === "CH" && getZoneCantonCode) {
        const chCanton = getZoneCantonCode(z);
        if (chCanton && !game.completedCantons.has(chCanton)) completeCantonMission(chCanton);
      }
    }
    return { mission: cm, state: st, justCompleted };
  }

  // --- 2.5D PLATFORM SURFACE, SOLID STREET BLOCKAGE & LADDER HELPERS ---
  function getPlatformSolidHalfZ(plat) {
    return Math.min((plat && plat.zHalf) || 24, 20);
  }

  function getSupportingPlatformY(x, z, currY, prevY = currY, dropThrough = false) {
    let bestH = 0;
    for (const plat of game.platforms) {
      // Only allow ↓+Space drop-through on open elevated catwalks, NEVER inside solid ground blocks!
      if (dropThrough && plat.isCatwalk) continue;
      const halfW = plat.w / 2 + 10;
      const halfZ = getPlatformSolidHalfZ(plat);
      if (Math.abs(x - plat.x) <= halfW && Math.abs(z - plat.z) <= halfZ) {
        if (prevY >= plat.height - 10 && plat.height > bestH) {
          bestH = plat.height;
        }
      }
    }
    return bestH;
  }

  function findNearbyLadder() {
    const p = game.player;
    if (!p || p.inWater || p.isParagliding || p.inFighterJet || p.inTank) return null;
    for (const lad of game.ladders) {
      if (
        Math.abs(p.x - lad.x) <= 36 &&
        Math.abs(p.z - lad.z) <= 34 &&
        p.y >= (lad.bottomY || 0) - 8 &&
        p.y <= lad.topY + 14
      ) {
        return lad;
      }
    }
    if (game.verticalPortals && game.verticalPortals.length > 0) {
      for (const vp of game.verticalPortals) {
        if (
          vp.dir === "up" &&
          vp.style === "ladder" &&
          Math.abs(p.x - vp.x) <= 44 &&
          Math.abs(p.z - vp.z) <= 42 &&
          p.y >= (vp.bottomY || 0) - 8 &&
          p.y <= (vp.topY || 168) + 14
        ) {
          return vp;
        }
      }
    }
    return null;
  }

  function findNearbyVerticalPortal() {
    const p = game.player;
    if (!p || !game.verticalPortals || game.verticalPortals.length === 0) return null;
    if (p.inWater || p.inFighterJet || p.inTank || p.isParagliding || p.isHydroflying || p.y > 42) return null;
    const zCur = getActiveZone ? getActiveZone() : null;
    const isSub = Boolean(zCur && (zCur.isUnderground || zCur.isSubScene));
    const maxDx = isSub ? 96 : 64;
    const maxDz = isSub ? 156 : 52;
    let best = null;
    let bestDist = isSub ? 168 : 76;
    for (const vp of game.verticalPortals) {
      const dx = Math.abs(p.x - vp.x);
      const dz = Math.abs(p.z - vp.z);
      if (dx <= maxDx && dz <= maxDz) {
        const d = Math.hypot(dx, dz);
        if (d < bestDist) {
          bestDist = d;
          best = vp;
        }
      }
    }
    return best;
  }

  function resolveSingleObstacleAABB(prevX, prevZ, rx, rz, cx, cz, halfW, halfZ, minZ, maxZ, minX, maxX) {
    if (Math.abs(rx - cx) >= halfW || Math.abs(rz - cz) >= halfZ) {
      return { x: rx, z: rz, blockedX: false, blockedZ: false, hit: false };
    }
    const wasOutsideX = Math.abs(prevX - cx) >= halfW - 0.5;
    const wasOutsideZ = Math.abs(prevZ - cz) >= halfZ - 0.5;
    let outX = rx;
    let outZ = rz;
    let blockedX = false;
    let blockedZ = false;
    if (wasOutsideX && !wasOutsideZ) {
      outX = prevX < cx ? cx - halfW : cx + halfW;
      blockedX = true;
    } else if (wasOutsideZ && !wasOutsideX) {
      const candZ = prevZ < cz ? cz - halfZ : cz + halfZ;
      if (candZ >= minZ && candZ <= maxZ) {
        outZ = candZ;
        blockedZ = true;
      } else {
        outX = prevX < cx ? cx - halfW : cx + halfW;
        blockedX = true;
      }
    } else {
      const penX = halfW - Math.abs(rx - cx);
      const penZ = halfZ - Math.abs(rz - cz);
      const candZ = rz <= cz ? cz - halfZ : cz + halfZ;
      if (penX <= penZ || candZ < minZ || candZ > maxZ) {
        outX = rx <= cx ? cx - halfW : cx + halfW;
        blockedX = true;
      } else {
        outZ = candZ;
        blockedZ = true;
      }
    }
    outX = Math.max(minX, Math.min(maxX, outX));
    outZ = Math.max(minZ, Math.min(maxZ, outZ));
    return { x: outX, z: outZ, blockedX, blockedZ, hit: true };
  }

  function resolveLadderCollision(prevX, prevZ, nextX, nextZ, yVal, extraPadX = 0) {
    if (!game.ladders || game.ladders.length === 0) {
      return { x: nextX, z: nextZ, blockedX: false, blockedZ: false };
    }
    const zone = getActiveZone();
    const maxX = getWorldMaxX(zone);
    let rx = nextX;
    let rz = nextZ;
    let blockedX = false;
    let blockedZ = false;
    const halfW = 24 + extraPadX; // Solid ladder rail width + shoulder clearance
    const halfZ = 15;             // Solid depth footprint around lad.z
    for (const lad of game.ladders) {
      const botY = lad.bottomY || 0;
      // Clear when standing/walking atop the upper catwalk or jumping above the ladder!
      if (yVal >= lad.topY - 8 || yVal + 72 < botY) continue;
      const res = resolveSingleObstacleAABB(prevX, prevZ, rx, rz, lad.x, lad.z, halfW, halfZ, getWorldMinZ(), getWorldMaxZ(), 42, maxX);
      if (res.hit) {
        rx = res.x;
        rz = res.z;
        if (res.blockedX) blockedX = true;
        if (res.blockedZ) blockedZ = true;
      }
    }
    return { x: rx, z: rz, blockedX, blockedZ };
  }

  // Unified Solid 3D Street Blockage Collision (Solid Platforms, Catwalk Pillars, Breakable Crates, Grounded Mystery Boxes & Ladders!)
  function resolveWorldObstacleCollision(prevX, prevZ, nextX, nextZ, yVal, opts = {}) {
    const zone = getActiveZone();
    const minX = 42;
    const maxX = getWorldMaxX(zone);
    const minZ = typeof opts.minZ === "number" ? opts.minZ : getWorldMinZ();
    const maxZ = typeof opts.maxZ === "number" ? opts.maxZ : getWorldMaxZ();
    const extraPadX = opts.extraPadX || 0;
    const includeLadders = opts.includeLadders !== false;
    const crushCrates = Boolean(opts.crushCrates);

    let rx = nextX;
    let rz = nextZ;
    let blockedX = false;
    let blockedZ = false;
    let hitBox = null;

    const applyBox = (cx, cz, halfW, halfZ) => {
      const res = resolveSingleObstacleAABB(prevX, prevZ, rx, rz, cx, cz, halfW, halfZ, minZ, maxZ, minX, maxX);
      if (res.hit) {
        rx = res.x;
        rz = res.z;
        if (res.blockedX) {
          blockedX = true;
          hitBox = { cx, cz, halfW, halfZ };
        }
        if (res.blockedZ) {
          blockedZ = true;
          if (!hitBox) hitBox = { cx, cz, halfW, halfZ };
        }
      }
    };

    // Two solver passes ensure adjacent obstacles cleanly separate without tunneling!
    for (let pass = 0; pass < 2; pass++) {
      // 1. Solid Street Platforms & Elevated Catwalk Support Pillars
      if (game.platforms && game.platforms.length > 0) {
        for (const plat of game.platforms) {
          if (yVal >= plat.height - 8) continue; // Cleared the top surface (jumping/standing on top)!
          if (plat.isCatwalk) {
            // Elevated catwalk archway is open in the middle; twin outer support pillars are solid!
            const leftPilX = plat.x - plat.w / 2 + 15;
            const rightPilX = plat.x + plat.w / 2 - 15;
            applyBox(leftPilX, plat.z, 12 + extraPadX, 14);
            applyBox(rightPilX, plat.z, 12 + extraPadX, 14);
          } else {
            // Solid ground-resting 3D block (wooden crate deck, stone ledge, tech pod, cargo pallet, ice block)!
            applyBox(plat.x, plat.z, plat.w / 2 + 10 + extraPadX, getPlatformSolidHalfZ(plat));
          }
        }
      }

      // 2. Breakable Street Crates & Barrels (Solid until smashed — or crushed by Panzer 87 Tank!)
      if (game.crates && game.crates.length > 0) {
        for (let ci = game.crates.length - 1; ci >= 0; ci--) {
          const cr = game.crates[ci];
          const cMinY = cr.y || 0;
          const cTopY = cMinY + 38;
          if (yVal >= cTopY - 4 || yVal + 42 <= cMinY) continue;
          const halfW = 24 + extraPadX;
          const halfZ = 16;
          if (crushCrates && cr.kind !== "brick_wall" && Math.abs(rx - cr.x) < halfW && Math.abs(rz - cr.z) < halfZ) {
            if (damageBreakableCrate(cr, 999)) game.crates.splice(ci, 1);
            continue;
          }
          applyBox(cr.x, cr.z, halfW, halfZ);
        }
      }

      // 3. Grounded ? Mystery Boxes are non-blocking so players can walk right up and smash them smoothly from any angle!

      // 4. Solid Ladder Rails (when not actively climbing)
      if (includeLadders && game.ladders && game.ladders.length > 0) {
        for (const lad of game.ladders) {
          const botY = lad.bottomY || 0;
          if (yVal >= lad.topY - 8 || yVal + 72 < botY) continue;
          applyBox(lad.x, lad.z, 24 + extraPadX, 15);
        }
      }
    }

    return { x: rx, z: rz, blockedX, blockedZ, hitBox };
  }

  function pushOutOfSolidObstacles(x, z, yVal = 0, opts = {}) {
    const res = resolveWorldObstacleCollision(x, z, x, z, yVal, opts);
    return { x: res.x, z: res.z };
  }

  function openTreasureChest(ch) {
    if (!ch || ch.opened) return false;
    ch.opened = true;
    game.openedChests.add(ch.id);
    const p = game.player;
    const cash = ch.rewardChf || 95 + p.level * 25;
    const hpGain = ch.rewardHp || 50;
    const mpGain = ch.rewardMp || 65;
    p.chf += cash;
    p.hp = Math.min(p.maxHp, p.hp + hpGain);
    p.mp = Math.min(p.maxMp, p.mp + mpGain);
    gainCombatXP(35 + p.level * 8);
    audio.sfxChestOpen();
    triggerImpact(3, 9, 4);
    addHitSparks(ch.x - game.camX, ch.z - ch.y - 18, "#fde047", 16);
    addFloatText(`★ ROOFTOP CHEST! ${fmtCash(cash, null, { signed: true })} & +HP/MP!`, ch.x - game.camX, ch.z - ch.y - 46, "#fde047");
    return true;
  }

  // --- ? SERENDIPITY MYSTERY BOXES (Good Luck: Full HP/MP, CHF Jackpot, Fighting Animal Ally | Bad Luck: Dizzy or Poisoned!) ---
  function triggerMysteryBox(mb, forcedOutcome = null) {
    if (!mb || mb.opened) return null;
    mb.opened = true;
    mb.bonkOffset = 14;

    const p = game.player;
    const sx = mb.x - game.camX;
    const sy = mb.z - (mb.y || 0) - 22;

    let outcome = forcedOutcome;
    if (!outcome) {
      const roll = Math.random();
      if (roll < 0.20) outcome = "full_restore";
      else if (roll < 0.44) outcome = "jackpot_chf";
      else if (roll < 0.70) outcome = "animal_ally";
      else if (roll < 0.85) outcome = "dizzy";
      else outcome = "poison";
    }

    if (outcome === "full_restore") {
      p.hp = p.maxHp;
      p.mp = p.maxMp;
      p.dizzyTimer = 0;
      p.stunTimer = 0;
      p.poisonTimer = 0;
      p.slowTimer = 0;
      p.rootTimer = 0;
      audio.sfxMysteryGood();
      triggerImpact(2, 6, 3);
      addHitSparks(sx, sy, "#4ade80", 14);
      addHitSparks(sx, sy, "#38bdf8", 10);
      addFloatText(t("mysteryFullRestore"), sx, sy - 28, "#4ade80");
      addBubble("💖 100% HP & MP!", p, 70);
    } else if (outcome === "jackpot_chf") {
      const cash = 85 + p.level * 30;
      const instantPocket = 35;
      p.chf += instantPocket;
      dropCoins(mb.x, mb.z, cash - instantPocket, cash - instantPocket + 15, false);
      audio.sfxMysteryGood();
      triggerImpact(2, 7, 3.5);
      addHitSparks(sx, sy, "#fde047", 16);
      addFloatText(t("mysteryJackpot", { chf: fmtCash(cash) }), sx, sy - 28, "#fde047");
    } else if (outcome === "animal_ally" || (typeof outcome === "string" && outcome.startsWith("ally:"))) {
      const allyPool = ["quillbeast", "war_hawk", "boar", "quillbeast", "war_hawk", "dog", "wolf", "bear", "robodog"];
      const forcedBeast = typeof outcome === "string" && outcome.startsWith("ally:") ? outcome.slice(5) : null;
      const beastKind = forcedBeast || allyPool[Math.floor(Math.random() * allyPool.length)];
      const isFlying = beastKind === "war_hawk";
      const zone = getActiveZone();
      const allyName = t(`ally_${beastKind}`);
      const newAlly = {
        id: uidCounter++,
        kind: "animal_ally",
        isAnimalAlly: true,
        isFlyingAlly: isFlying,
        beastKind,
        allyName,
        x: mb.x,
        z: mb.z,
        y: isFlying ? 90 : Math.max(0, mb.y || 0),
        vy: isFlying ? 0 : 5.5,
        orbitAngle: Math.random() * Math.PI * 2,
        diveTimer: 0,
        facing: p.facing,
        atkCd: 10,
        atkAnim: 0,
        timer: beastKind === "war_hawk" || beastKind === "quillbeast" ? 1560 : 1320
      };
      newAlly.z = clampSummonZToDryLand(newAlly, mb.z, zone);
      game.summons.push(newAlly);
      audio.sfxMysteryAlly();
      triggerImpact(3, 8, 4);
      addHitSparks(sx, sy, isFlying ? "#38bdf8" : "#86efac", 15);
      addFloatText(t("mysteryAlly", { ally: allyName }), sx, sy - 28, isFlying ? "#38bdf8" : "#4ade80");
      addBubble(`${isFlying ? "🦅" : beastKind === "quillbeast" ? "🦔" : beastKind === "boar" ? "🐗" : "🐾"} ${allyName}!`, p, 75);
      outcome = "animal_ally";
    } else if (outcome === "dizzy") {
      // Bad Luck 1: Brief Dizzy Stagger (0.85s — mash movement/attack/jump to shake free even faster!)
      p.dizzyTimer = 64;
      p.stunTimer = 52;
      p.ccImmuneTimer = 240;
      p.vx = 0;
      p.vz = 0;
      p.state = "idle";
      audio.sfxMysteryBad("dizzy");
      triggerImpact(2, 9, 5);
      addHitSparks(sx, sy, "#f472b6", 14);
      addFloatText(t("mysteryDizzy"), sx, sy - 28, "#f472b6");
      addBubble(`💫 ${t("hudDizzy")}`, p, 85);
    } else if (outcome === "poison") {
      // Bad Luck 2: Venomous Spores — Very Slow Movement (0.36x) + non-lethal poison ticks!
      p.poisonTimer = 390;
      p.slowTimer = 390;
      p.poisonDotTick = 55;
      audio.sfxMysteryBad("poison");
      triggerImpact(2, 7, 4);
      addHitSparks(sx, sy, "#4ade80", 14);
      addFloatText(t("mysteryPoison"), sx, sy - 28, "#a3e635");
      addBubble(`☠️ ${t("hudPoisoned")}`, p, 95);
    }

    return outcome;
  }

  function damageBreakableCrate(cr, dmg) {
    cr.hp -= dmg;
    cr.hitShake = 8;
    const sx = cr.x - game.camX;
    const sy = cr.z - (cr.y || 0) - 20;
    addHitSparks(sx, sy, "#fbbf24", 6);
    if (cr.hp <= 0) {
      audio.sfxCrateBreak();
      addHitSparks(sx, sy, "#92400e", 12);
      const p = game.player;
      const roll = Math.random();
      if (roll < 0.48) {
        const swissSnacks = [
          "🧀 WALLISER RACLETTE BITE",
          "🥔 CRISPY BERNER RÖSTI",
          "🥣 ZÜRCHER BIRCHERMÜESLI",
          "🥨 WARM BUTTERBREZEL",
          "🍲 ÄLPLERMAGRONEN CUP"
        ];
        const dishName = swissSnacks[Math.floor(Math.random() * swissSnacks.length)];
        p.hp = Math.min(p.maxHp, p.hp + 38);
        p.mp = Math.min(p.maxMp, p.mp + 44);
        addFloatText(`${dishName}! +38 HP / +44 MP`, sx, sy - 18, "#4ade80");
      } else if (roll < 0.78) {
        dropCoins(cr.x, cr.z, 22, 46, false);
      } else {
        const wPool = ["cowbell", "toblerone", "skipole"];
        const safeWep = clampLootToReachableOpenWorld(cr.x, cr.z, cr.x, cr.z, false);
        game.groundWeapons.push({
          id: uidCounter++,
          type: wPool[Math.floor(Math.random() * wPool.length)],
          x: safeWep.x,
          z: safeWep.z
        });
        addFloatText("🔔 WEAPON FOUND!", sx, sy - 18, "#fde047");
      }
      return true;
    }
    audio.sfxPunch();
    return false;
  }

  // Ensures dropped CHF coins/notes NEVER spawn or bounce inside solid 3D buildings, traffic islands, roundabouts, or unreachable water!
  function clampLootToReachableOpenWorld(prevX, prevZ, candX, candZ, inWater = false) {
    let rx = Math.max(70, Math.min((game.openWorldMode ? getCurOpenWorldW() : getActiveZone().width) - 70, candX));
    let rz = Math.max(getWorldMinZ() + 10, Math.min(getWorldMaxZ() - 10, candZ));
    if (!game.openWorldMode) return { x: rx, z: rz, bouncedX: false };

    const safeOrigin = resolveOpenWorldBuildingCollision
      ? resolveOpenWorldBuildingCollision(prevX, prevZ, prevX, prevZ, ZONES, 30)
      : { x: prevX, z: prevZ };
    let res = resolveOpenWorldBuildingCollision
      ? resolveOpenWorldBuildingCollision(safeOrigin.x, safeOrigin.z, rx, rz, ZONES, 30)
      : { x: rx, z: rz };
    let bouncedX = Math.abs(res.x - rx) > 0.5;

    // Never drop dry-land combat coins into deep lake water where a player without swim gear cannot reach them!
    if (!inWater && isOpenWorldWater && isOpenWorldWater(res.x, res.z, ZONES)) {
      if (!isOpenWorldWater(safeOrigin.x, safeOrigin.z, ZONES)) {
        res = { x: safeOrigin.x, z: safeOrigin.z };
      } else {
        const dHere = getDistrictAt ? getDistrictAt(res.x, res.z) : null;
        if (dHere) res = { x: dHere.cx, z: dHere.oz + 696 };
      }
      bouncedX = true;
    }
    // Never drop loot across an encapsulated Airport Perimeter Fence onto an unreachable airside runway!
    if (getDistrictAt && isAirportDistrictCell) {
      const dAirLoot = getDistrictAt(res.x, res.z);
      if (dAirLoot && isAirportDistrictCell(dAirLoot, ZONES[dAirLoot.zoneId]) && res.z > dAirLoot.oz + 532) {
        res = { x: res.x, z: dAirLoot.oz + 518 };
        bouncedX = true;
      }
    }
    return { x: res.x, z: res.z, bouncedX };
  }

  function dropCoins(x, z, minVal, maxVal, inWater = false, roadLayer = 0) {
    // Anchor spawn origin strictly onto walkable/reachable terrain first so coins never originate inside a building corner!
    const origin = clampLootToReachableOpenWorld(x, z, x, z, inWater);
    let total = minVal + Math.floor(Math.random() * (maxVal - minVal + 1));
    while (total > 0) {
      let val = 1;
      if (total >= 10000) val = 10000;
      else if (total >= 5000) val = 5000;
      else if (total >= 1000) val = 1000;
      else if (total >= 500) val = 500;
      else if (total >= 200) val = 200;
      else if (total >= 100) val = 100;
      else if (total >= 50) val = 50;
      else if (total >= 20) val = 20;
      else if (total >= 10) val = 10;
      else if (total >= 5) val = 5;
      else if (total >= 2) val = 2;
      total -= val;
      const rawX = origin.x + (Math.random() * 46 - 23);
      const rawZ = origin.z + (Math.random() * 34 - 17);
      const safePos = clampLootToReachableOpenWorld(origin.x, origin.z, rawX, rawZ, inWater);
      const cElev = game.openWorldMode && getOpenWorldRoadElevation ? getOpenWorldRoadElevation(safePos.x, safePos.z) : 0;
      const cLayer = roadLayer === 1 || (cElev > 0 && cElev < 18) ? 1 : 0;
      game.coins.push({
        id: uidCounter++,
        value: val,
        inWater,
        x: safePos.x,
        z: safePos.z,
        roadLayer: cLayer,
        roadWy: cLayer === 1 ? cElev : 0,
        y: 18,
        vy: 6.0 + Math.random() * 3.0,
        vx: (Math.random() - 0.5) * 4.6
      });
    }
  }

  // --- AAA STYLISH COMBO RANK (D -> SSS), EVASIVE DASH-DODGE / PERFECT PARRY & STREET VAULT COURIER ---
  const STYLE_RANK_TIERS = [
    { grade: "D", title: "STREET SCRAPPER", minScore: 10, mult: 1.0, color: "#94a3b8", border: "#cbd5e1", bg: "rgba(15, 23, 42, 0.90)" },
    { grade: "C", title: "CITY CHALLENGER", minScore: 26, mult: 1.1, color: "#38bdf8", border: "#7dd3fc", bg: "rgba(12, 74, 110, 0.92)" },
    { grade: "B", title: "METRO BRAWLER", minScore: 48, mult: 1.2, color: "#4ade80", border: "#86efac", bg: "rgba(6, 78, 59, 0.92)" },
    { grade: "A", title: "ACE VANGUARD", minScore: 76, mult: 1.35, color: "#facc15", border: "#fef08a", bg: "rgba(113, 63, 18, 0.93)" },
    { grade: "S", title: "SUPREME STRIKER", minScore: 112, mult: 1.5, color: "#fb923c", border: "#fed7aa", bg: "rgba(124, 45, 18, 0.94)" },
    { grade: "SS", title: "SHOWSTOPPER!", minScore: 156, mult: 1.75, color: "#f43f5e", border: "#fda4af", bg: "rgba(136, 19, 55, 0.94)" },
    { grade: "SSS", title: "GLOBAL LEGEND!!", minScore: 210, mult: 2.0, color: "#e879f9", border: "#fde047", bg: "rgba(88, 28, 135, 0.96)" }
  ];

  function createEmptyComboRank() {
    return {
      hits: 0,
      score: 0,
      timer: 0,
      maxTimer: 270,
      tier: -1,
      bestCombo: 0,
      bestTier: -1,
      flashTimer: 0,
      lastActionTag: "",
      recentVariety: []
    };
  }

  function resetStyleRank(clearBest = false) {
    const prevBestCombo = clearBest ? 0 : (game.comboRank && game.comboRank.bestCombo) || 0;
    const prevBestTier = clearBest ? -1 : (game.comboRank && game.comboRank.bestTier) || -1;
    game.comboRank = createEmptyComboRank();
    game.comboRank.bestCombo = prevBestCombo;
    game.comboRank.bestTier = prevBestTier;
  }

  function getStyleTierForScore(score) {
    let idx = -1;
    for (let i = 0; i < STYLE_RANK_TIERS.length; i++) {
      if (score >= STYLE_RANK_TIERS[i].minScore) idx = i;
    }
    return idx;
  }

  function getStyleRewardMult() {
    const cr = game.comboRank;
    if (!cr || cr.timer <= 0 || cr.tier < 0) return 1.0;
    const spec = STYLE_RANK_TIERS[Math.min(STYLE_RANK_TIERS.length - 1, cr.tier)];
    return spec ? spec.mult : 1.0;
  }

  function registerStyleAction(basePoints, actionKey = "hit", countHit = true, displayTag = "") {
    if (!game.comboRank) game.comboRank = createEmptyComboRank();
    const cr = game.comboRank;
    const recent = cr.recentVariety || (cr.recentVariety = []);
    const isFreshVariety = actionKey && !recent.slice(-2).includes(actionKey);
    const mult = isFreshVariety ? 1.35 : 0.9;
    const gain = Math.max(4, Math.round(basePoints * mult));
    const prevTier = cr.tier;
    cr.score = Math.min(260, (cr.score || 0) + gain);
    if (countHit) {
      cr.hits = (cr.hits || 0) + 1;
      if (cr.hits > (cr.bestCombo || 0)) cr.bestCombo = cr.hits;
    }
    cr.timer = cr.maxTimer || 270;
    cr.tier = getStyleTierForScore(cr.score);
    if (cr.tier > (cr.bestTier || -1)) cr.bestTier = cr.tier;
    if (actionKey) {
      recent.push(actionKey);
      if (recent.length > 5) recent.shift();
    }
    if (displayTag) cr.lastActionTag = displayTag;
    else if (isFreshVariety && cr.tier >= 1) cr.lastActionTag = "★ VARIETY BONUS!";
    if (cr.tier > prevTier && cr.tier >= 0) {
      cr.flashTimer = 28;
      if (cr.tier >= 1 && audio && audio.sfxStyleRankUp) audio.sfxStyleRankUp(cr.tier);
    } else {
      cr.flashTimer = Math.max(cr.flashTimer || 0, 9);
    }
    return cr;
  }

  function triggerPlayerDodge(dirX = 0, dirZ = 0) {
    const p = game.player;
    if (!p || game.mode !== "street") return false;
    if (
      (p.resurrectTimer || 0) > 0 ||
      p.onLadder ||
      p.inMobilityCar ||
      p.inFighterJet ||
      p.inTank ||
      p.ridingTramId ||
      p.isParagliding ||
      p.isHydroflying ||
      (p.dodgeCooldown || 0) > 0 ||
      (p.dodgeTimer || 0) > 0 ||
      p.stunTimer > 0 ||
      p.rootTimer > 0
    ) {
      return false;
    }
    const dx = dirX !== 0 || dirZ !== 0 ? dirX : (p.facing || 1);
    const dz = dirZ || 0;
    const len = Math.hypot(dx, dz) || 1;
    const dashSpeed = 6.0 + Math.min(1.6, ((p.stats && p.stats.agility) || 5) * 0.06);
    p.dodgeTimer = 16;
    p.dodgeCooldown = 56;
    p.dodgeVx = (dx / len) * dashSpeed;
    p.dodgeVz = (dz / len) * dashSpeed * 0.72;
    if (dx !== 0) p.facing = dx > 0 ? 1 : -1;
    p.state = "run";
    p.stateTimer = 0;
    if (!game.dodgeGhosts) game.dodgeGhosts = [];
    game.dodgeGhosts.push({
      x: p.x,
      z: p.z,
      y: p.y || 0,
      facing: p.facing || 1,
      life: 14,
      maxLife: 14,
      color: "#94a3b8",
      roadLayer: p.roadLayer || 0,
      roadWy: p.roadWy || 0
    });
    if (audio && audio.sfxDodgeDash) audio.sfxDodgeDash();
    else if (audio && audio.sfxEvasion) audio.sfxEvasion();
    p.squashX = 1.06;
    p.squashY = 0.94;
    spawnActionDust(p.x - (p.facing || 1) * 12, p.z, p.y || 0, -(p.facing || 1), 4, "rgba(203, 213, 225, 0.65)");
    addHitSparks(p.x - game.camX, p.z - (p.y || 0) - 34, "#cbd5e1", 4);
    return true;
  }

  function spawnStreetTreasureCourier(dist = null) {
    const p = game.player;
    const zone = getActiveZone();
    if (!p || !zone) return null;
    if (!game.vaultCouriers) game.vaultCouriers = [];
    let sx = p.x + 260;
    let sz = p.z + 20;
    if (game.openWorldMode && dist) {
      sx = dist.ox + 480;
      sz = dist.oz + 604;
    } else if (game.openWorldMode && getDistrictAt) {
      const dHere = getDistrictAt(p.x, p.z);
      if (dHere) {
        sx = dHere.ox + 480;
        sz = dHere.oz + 604;
      }
    }
    const safe = clampLootToReachableOpenWorld(sx, sz, sx, sz, false);
    const maxHp = Math.max(48, 36 + (p.level || 1) * 24);
    const vc = {
      id: uidCounter++,
      x: safe.x,
      z: safe.z,
      y: 0,
      vx: 0,
      vz: 0,
      facing: 1,
      hp: maxHp,
      maxHp,
      life: 1500,
      hitShake: 0,
      roadLayer: 0,
      roadWy: 0,
      zoneId: zone.id,
      wheelPhase: 0
    };
    game.vaultCouriers.push(vc);
    addFloatText("💰 SYNDICATE VAULT COURIER SPOTTED! SMASH IT!", safe.x - game.camX, safe.z - 84, "#fde047");
    return vc;
  }

  function damageVaultCourier(vc, dmg, knockDir = 1) {
    if (!vc || vc.hp <= 0) return false;
    const p = game.player;
    const zone = getActiveZone();
    vc.hp = Math.max(0, vc.hp - Math.max(10, Math.round(dmg)));
    vc.hitShake = 10;
    vc.vx = knockDir * 5.2;
    const sx = vc.x - game.camX;
    const sy = vc.z - 34;
    addHitSparks(sx, sy, "#fde047", 10);
    addFloatText(`💰 -${Math.max(10, Math.round(dmg))}`, sx, sy - 26, "#fef08a");
    registerStyleAction(10, "vault_hit", true, "💰 VAULT BREACH!");
    if (vc.hp <= 0) {
      const styleMult = getStyleRewardMult();
      const baseCash = Math.round((85 + (p.level || 1) * 42) * styleMult);
      dropCoins(vc.x, vc.z, baseCash, Math.round(baseCash * 1.45), false, vc.roadLayer || 0);
      const healHp = Math.max(35, Math.round(p.maxHp * 0.28));
      const healMp = Math.max(35, Math.round(p.maxMp * 0.35));
      p.hp = Math.min(p.maxHp, p.hp + healHp);
      p.mp = Math.min(p.maxMp, p.mp + healMp);
      gainCombatXP(Math.round((45 + (p.level || 1) * 18) * styleMult));
      registerStyleAction(32, "vault_smash", true, "💎 VAULT JACKPOT!!");
      if (audio && audio.sfxVaultSmash) audio.sfxVaultSmash();
      else if (audio && audio.sfxCrateBreak) audio.sfxCrateBreak();
      triggerImpact(4, 11, 6);
      game.groundWaves.push({ x: vc.x, z: vc.z, radius: 16, maxRadius: 155, life: 20, maxLife: 20, isPlayerWave: true });
      addHitSparks(sx, sy, "#fde047", 24);
      addHitSparks(sx, sy - 10, "#4ade80", 16);
      addFloatText(`💎 VAULT CRACKED! +${healHp} HP • ${fmtCash(baseCash, zone)}+!`, sx, sy - 64, "#4ade80");
      return true;
    }
    if (audio && audio.sfxRobotHit) audio.sfxRobotHit();
    else if (audio && audio.sfxPunch) audio.sfxPunch();
    return false;
  }

  function updateVaultCouriers() {
    if (!game.vaultCouriers || game.vaultCouriers.length === 0) return;
    const p = game.player;
    for (let i = game.vaultCouriers.length - 1; i >= 0; i--) {
      const vc = game.vaultCouriers[i];
      vc.life--;
      if (vc.hitShake > 0) vc.hitShake--;
      if (vc.life <= 0 || vc.hp <= 0 || (p && Math.hypot(vc.x - p.x, vc.z - p.z) > 2500)) {
        game.vaultCouriers.splice(i, 1);
        continue;
      }
      const prevX = vc.x;
      const prevZ = vc.z;
      const distP = p ? Math.hypot(vc.x - p.x, vc.z - p.z) : 999;
      if (p && distP < 420) {
        const awayX = vc.x >= p.x ? 1 : -1;
        const awayZ = Math.abs(vc.z - p.z) < 48 ? (vc.id % 2 === 0 ? 0.55 : -0.55) : Math.sign(vc.z - p.z) * 0.45;
        const spd = 2.65;
        vc.vx += (awayX * spd - vc.vx) * 0.16;
        vc.vz += (awayZ * spd * 0.7 - vc.vz) * 0.14;
      } else {
        vc.vx += (Math.sin(vc.life * 0.03 + vc.id) * 1.4 - vc.vx) * 0.08;
        vc.vz *= 0.85;
      }
      if (Math.abs(vc.vx) > 0.2) vc.facing = vc.vx > 0 ? 1 : -1;
      vc.wheelPhase = (vc.wheelPhase || 0) + Math.hypot(vc.vx, vc.vz) * 0.24;
      const clamped = clampLootToReachableOpenWorld(prevX, prevZ, vc.x + vc.vx, vc.z + vc.vz, false);
      if (clamped.bouncedX) vc.vx *= -0.7;
      vc.x = clamped.x;
      vc.z = clamped.z;
    }
  }

  function drawDodgeGhost(g) {
    if (!g) return;
    const sx = g.x - game.camX;
    const sy = g.z - (g.y || 0);
    const dir = g.facing || 1;
    const ratio = Math.max(0, Math.min(1, g.life / Math.max(1, g.maxLife)));
    const alpha = ratio * 0.62;
    const col = g.color || "#38bdf8";
    const poseKind = g.pose || "dodge";
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(sx, sy);
    ctx.scale(dir, 1);

    // Stylized Action-Movie Fighter Motion-Blur Silhouette (Leaning Torso, Head + Flowing Scarf, Striding/Kicking Limbs!)
    ctx.save();
    ctx.rotate(poseKind === "finisher" ? -0.18 : 0.32);
    ctx.transform(1, 0, poseKind === "finisher" ? -0.22 : -0.26, 1, 0, 0);
    ctx.fillStyle = col;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.8;
    // Trailing Stride / Kick Legs
    ctx.beginPath();
    ctx.moveTo(-6, -24);
    ctx.lineTo(-18, -4);
    ctx.lineTo(-10, -2);
    ctx.lineTo(0, -18);
    ctx.lineTo(poseKind === "kick" ? 28 : 14, poseKind === "kick" ? -28 : -2);
    ctx.lineTo(poseKind === "kick" ? 22 : 6, poseKind === "kick" ? -20 : -2);
    ctx.closePath();
    ctx.fill();
    // Sculpted Torso + Leading Striking Arm
    drawRoundedBox(ctx, -11, -54, 22, 32, 7, col, "#ffffff", 1.4);
    drawRoundedBox(ctx, 6, -50, poseKind === "finisher" ? 26 : 16, 10, 4, col, "#ffffff", 1.2);
    // Flowing Action Scarf / Cape Ribbon
    ctx.beginPath();
    ctx.moveTo(-9, -52);
    ctx.quadraticCurveTo(-28, -56, -42, -44);
    ctx.lineTo(-34, -36);
    ctx.quadraticCurveTo(-20, -44, -8, -44);
    ctx.closePath();
    ctx.fill();
    // Head Silhouette
    ctx.beginPath();
    ctx.arc(2, -66, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Crisp Trailing Speed Lines
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    for (let k = 0; k < 3; k++) {
      const ly = -58 + k * 18;
      ctx.beginPath();
      ctx.moveTo(-14, ly);
      ctx.lineTo(-42 - (1 - ratio) * 14, ly + 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawVaultCourier(vc, time) {
    if (!vc) return;
    const shakeX = vc.hitShake > 0 ? Math.sin(time * 0.5) * 4 : 0;
    const sx = vc.x - game.camX + shakeX;
    const sy = vc.z - (vc.y || 0);
    const pulse = 0.5 + 0.5 * Math.sin(time * 0.012);
    ctx.save();
    ctx.strokeStyle = `rgba(250, 204, 21, ${0.45 + pulse * 0.45})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(sx, sy + 2, 28 + pulse * 6, 12 + pulse * 3, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(9, 13, 22, 0.36)";
    ctx.beginPath();
    ctx.ellipse(sx, sy + 2, 24, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 2;
    [-13, 13].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(sx + wx, sy - 6, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    drawRoundedBox(ctx, sx - 21, sy - 44, 42, 34, 7, "#ca8a04", "#090d16", 2.4);
    drawRoundedBox(ctx, sx - 17, sy - 40, 34, 22, 5, "#fde047", "#92400e", 1.8);
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(sx, sy - 29, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(sx, sy - 29, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pulse > 0.5 ? "#ef4444" : "#fde047";
    ctx.beginPath();
    ctx.arc(sx, sy - 49, 5.5, 0, Math.PI * 2);
    ctx.fill();
    const ratio = Math.max(0, Math.min(1, vc.hp / Math.max(1, vc.maxHp)));
    drawRoundedBox(ctx, sx - 26, sy - 66, 52, 8, 3, "#0f172a", "#fde047", 1.2);
    if (ratio > 0) drawRect(ctx, sx - 24, sy - 64, Math.max(3, Math.round(48 * ratio)), 4, "#facc15");
    drawCrispText(ctx, "💰 VAULT BOT", sx, sy - 71, { size: 11, align: "center", color: "#fef08a" });
    ctx.restore();
  }

  function drawStyleRankHUD() {
    const cr = game.comboRank;
    const p = game.player;
    const hasRank = Boolean(cr && cr.timer > 0 && cr.tier >= 0);
    const hasCounter = Boolean(p && (p.counterEmpowerTimer || 0) > 0);
    if (!hasRank && !hasCounter) return;

    const bx = VIEW_W - 198;
    const by = 210;
    const bw = 186;
    const bh = 102;

    if (hasRank) {
      const spec = STYLE_RANK_TIERS[Math.min(STYLE_RANK_TIERS.length - 1, cr.tier)];
      const ratio = Math.max(0, Math.min(1, cr.timer / Math.max(1, cr.maxTimer || 270)));
      const flashScale = cr.flashTimer > 0 ? 1 + (cr.flashTimer / 28) * 0.22 : 1.0;

      ctx.save();
      drawRoundedBox(ctx, bx, by, bw, bh, 11, spec.bg, spec.border, cr.tier >= 4 ? 2.6 : 2.0);
      ctx.save();
      ctx.translate(bx + 42, by + 44);
      ctx.scale(flashScale, flashScale);
      drawCrispText(ctx, spec.grade, 0, 12, {
        size: spec.grade.length >= 3 ? 30 : spec.grade.length === 2 ? 34 : 40,
        align: "center",
        color: spec.color
      });
      ctx.restore();

      drawCrispText(ctx, spec.title, bx + 132, by + 25, {
        size: 10.2,
        align: "center",
        family: FONT_MONO,
        color: "#ffffff",
        outline: null
      });
      drawCrispText(ctx, `${cr.hits} ${cr.hits === 1 ? "HIT" : "HITS"}`, bx + 132, by + 48, {
        size: 16.5,
        align: "center",
        color: "#fef08a"
      });
      const bonusPct = Math.round((spec.mult - 1) * 100);
      drawCrispText(ctx, bonusPct > 0 ? `+${bonusPct}% XP & 💰` : "STYLE ACTIVE", bx + 132, by + 67, {
        size: 10.8,
        align: "center",
        family: FONT_MONO,
        color: bonusPct > 0 ? "#4ade80" : "#cbd5e1",
        outline: null
      });

      drawRect(ctx, bx + 12, by + 76, bw - 24, 7, "rgba(9, 13, 22, 0.85)");
      drawRect(ctx, bx + 12, by + 76, Math.max(4, Math.round((bw - 24) * ratio)), 7, spec.color);
      if (cr.lastActionTag) {
        drawCrispText(ctx, cr.lastActionTag, bx + bw * 0.5, by + 96, {
          size: 9.8,
          align: "center",
          family: FONT_MONO,
          color: "#fde047",
          outline: null
        });
      }
      ctx.restore();
    }

    if (hasCounter) {
      const cy = hasRank ? by + bh + 8 : by;
      const cRatio = Math.max(0, Math.min(1, (p.counterEmpowerTimer || 0) / 210));
      ctx.save();
      drawRoundedBox(ctx, bx, cy, bw, 28, 8, "rgba(120, 53, 15, 0.94)", "#fde047", 2.0);
      drawRect(ctx, bx + 8, cy + 21, Math.max(4, Math.round((bw - 16) * cRatio)), 3, "#fde047");
      drawCrispText(ctx, "⚡ 2.2× COUNTER READY!", bx + bw * 0.5, cy + 16, {
        size: 11.2,
        align: "center",
        family: FONT_MONO,
        color: "#fef08a",
        outline: null
      });
      ctx.restore();
    }
  }

  function isHoveringOnStreet(p, zone) {
    if (!p || p.inWater || p.inFighterJet) return false;
    if ((!game.openWorldMode || isSpecialArenaOpenWorld()) && zone && zone.isParaglideZone && p.x >= (zone.cliffLaunchX || 740)) return false;
    return Boolean(p.isParagliding || p.isHydroflying);
  }

  function findNearbyBuildingPortal() {
    const p = game.player;
    const zone = getActiveZone();
    if (!p || !zone || !game.openWorldMode || !getOpenWorldBuildingPortals || !getDistrictByZoneId) return null;
    const streetHover = isHoveringOnStreet(p, zone);
    if ((p.y > 12 && !streetHover) || p.inWater || (p.isParagliding && !streetHover) || p.ridingTramId || p.inFighterJet) return null;
    const dist = isSpecialArenaOpenWorld()
      ? getDistrictByZoneId(game.zoneIndex)
      : (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) || getDistrictByZoneId(game.zoneIndex);
    if (!dist) return null;
    const portals = getOpenWorldBuildingPortals(dist, zone);
    if (!portals || portals.length === 0) return null;
    let best = null;
    let bestD = Infinity;
    for (const bp of portals) {
      const dd = Math.hypot(p.x - bp.x, p.z - bp.z);
      if (dd <= 104 && dd < bestD) {
        bestD = dd;
        best = bp;
      }
    }
    return best;
  }

  function enterOrExitSpecialArenaSmoothly(targetZoneId) {
    const destZ = ZONES[targetZoneId];
    if (!destZ) return;
    const prevZoneId = game.zoneIndex;
    const enteringArena = Boolean(isSpecialArenaZone && isSpecialArenaZone(targetZoneId));
    if (enteringArena && targetZoneId === 8 && [7, 78, 80, 93].includes(prevZoneId)) {
      game.lastSkiValleyHostId = prevZoneId;
    }
    if (enteringArena && targetZoneId === 144 && [132, 143].includes(prevZoneId)) {
      game.lastTahoeHostId = prevZoneId;
    }
    if (enteringArena && targetZoneId === 153 && prevZoneId === 124) {
      const curSubBj = game.player && getExactCityCellAt ? getExactCityCellAt(game.player.x, game.player.z) : null;
      game.lastGreatWallSubId = (curSubBj && curSubBj.subDistrict && curSubBj.subDistrict.id) || "great_wall";
    }
    const resolvedTargetId =
      !enteringArena && prevZoneId === 8 && game.lastSkiValleyHostId
        ? game.lastSkiValleyHostId
        : !enteringArena && prevZoneId === 144 && game.lastTahoeHostId
        ? game.lastTahoeHostId
        : targetZoneId;
    const meta = getSpecialArenaHostMeta ? getSpecialArenaHostMeta(enteringArena ? targetZoneId : prevZoneId) : null;
    const spawnX = enteringArena && meta ? meta.exitDoorX : 200;
    loadZone(resolvedTargetId, spawnX, enteringArena);
    if (enteringArena && meta) {
      const insideDoor = {
        x: meta.exitDoorX,
        z: meta.wallZ || 396,
        exitX: meta.exitDoorX,
        exitZ: destZ.isIndoorPool ? 454 : (meta.wallZ || 396) + 56,
        side: "north"
      };
      startPortalExit("shop", insideDoor.x, insideDoor.exitZ, null, insideDoor);
    } else if (!enteringArena && meta && getDistrictByZoneId) {
      const hostSubId =
        prevZoneId === 153 && resolvedTargetId === 124
          ? game.lastGreatWallSubId || meta.hostSubDistrictId || "great_wall"
          : meta.hostSubDistrictId || null;
      const hostDist =
        hostSubId && window.ZCR && window.ZCR.getCitySubDistrictById
          ? window.ZCR.getCitySubDistrictById(resolvedTargetId, hostSubId) || getDistrictByZoneId(resolvedTargetId)
          : getDistrictByZoneId(resolvedTargetId);
      if (hostDist) {
        const hostDoor = {
          x: hostDist.ox + meta.ox,
          z: hostDist.oz + meta.oz,
          exitX: hostDist.ox + meta.ox,
          exitZ: hostDist.oz + meta.exitOffZ,
          side: meta.side
        };
        if (game.player) {
          game.player.x = hostDoor.x;
          game.player.z = hostDoor.exitZ;
          game.isoCamX = hostDoor.x;
          game.isoCamZ = hostDoor.exitZ;
        }
        startPortalExit("shop", hostDoor.x, hostDoor.exitZ, null, hostDoor);
      }
    }
  }

  function transitionViaBuildingPortal(bp) {
    if (!bp) return;
    startPortalEnter(
      "shop",
      bp.x,
      bp.label,
      () => enterOrExitSpecialArenaSmoothly(bp.targetZoneId),
      bp
    );
  }

  function findNearbySkiLiftStation() {
    const p = game.player;
    const zone = getActiveZone();
    if (!p || !zone || !zone.isSkiZone || !SKI_RESORT_LAYOUT || game.activeSkiLiftRide) return null;
    const stations = [
      ...(SKI_RESORT_LAYOUT.gondola ? SKI_RESORT_LAYOUT.gondola.stations : []),
      ...(SKI_RESORT_LAYOUT.chairlift ? SKI_RESORT_LAYOUT.chairlift.stations : [])
    ];
    let best = null;
    let bestD = Infinity;
    for (const st of stations) {
      const dd = Math.hypot(p.x - st.x, p.z - st.z);
      if (dd <= 122 && dd < bestD) {
        bestD = dd;
        best = st;
      }
    }
    return best;
  }

  function findNearbySkiRack() {
    const p = game.player;
    const zone = getActiveZone();
    if (!p || !zone || !zone.isSkiZone || !SKI_RESORT_LAYOUT || !SKI_RESORT_LAYOUT.skiRack || game.activeSkiLiftRide) return null;
    const rk = SKI_RESORT_LAYOUT.skiRack;
    return Math.hypot(p.x - rk.x, p.z - rk.z) <= 102 ? rk : null;
  }

  function boardSkiResortLift(st) {
    const p = game.player;
    if (!p || !st || !SKI_RESORT_LAYOUT) return false;
    const isGondola = st.kind === "gondola";
    const cfg = isGondola ? SKI_RESORT_LAYOUT.gondola : SKI_RESORT_LAYOUT.chairlift;
    const cableZ = st.dir > 0 ? cfg.cableZUp : cfg.cableZDown;
    p.x = st.x;
    p.z = cableZ;
    p.y = getSkiCableHeightAt ? getSkiCableHeightAt(st.kind, st.x) : 84;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.facing = st.dir;
    p.hiddenInTram = true;
    const isTahoeNow = Boolean(getActiveZone() && getActiveZone().isTahoeSkiZone);
    game.activeSkiLiftRide = {
      kind: st.kind,
      isTahoe: isTahoeNow,
      fromX: st.x,
      toX: st.toX,
      cableZ,
      dir: st.dir,
      altStart: isTahoeNow ? Math.round(st.altStart * 0.89) : st.altStart,
      altEnd: isTahoeNow ? Math.round(st.altEnd * 0.89) : st.altEnd,
      progress: 0,
      speed: isGondola ? 6.8 : 4.8
    };
    if (audio.sfxTramBell) audio.sfxTramBell();
    addFloatText(
      isGondola
        ? locText(isTahoeNow
            ? {
                en: st.dir > 0 ? "🚡 BOARDED HEAVENLY / PALISADES TAHOE GONDOLA → 2,700M! ([SPACE] FAST ARRIVE)" : "🚡 BOARDED TAHOE GONDOLA → VILLAGE BASE!",
                de: st.dir > 0 ? "🚡 HEAVENLY TAHOE GONDEL → 2'700M GIPFEL!" : "🚡 TAHOE GONDEL → TALSTATION!",
                zh: st.dir > 0 ? "🚡 已登上太浩湖天堂缆车 → 2,700米内华达雪峰！（按 [空格] 速达）" : "🚡 已登上太浩湖缆车 → 返回度假村！"
              }
            : {
                en: st.dir > 0 ? "🚡 BOARDED TITLIS ROTAIR GONDOLA → 3,020M SUMMIT! ([SPACE] FAST ARRIVE)" : "🚡 BOARDED TITLIS ROTAIR GONDOLA → VALLEY BASE!",
                de: st.dir > 0 ? "🚡 TITLIS ROTAIR GONDEL → 3'020M GIPFEL! ([LEERTASTE] SCHNELLANKUNFT)" : "🚡 TITLIS ROTAIR GONDEL → TALSTATION!",
                zh: st.dir > 0 ? "🚡 已登上铁力士360°旋转缆车 → 3,020米雪山之巅！（按 [空格] 速达）" : "🚡 已登上旋转缆车 → 返回山谷站！"
              })
        : locText(isTahoeNow
            ? {
                en: st.dir > 0 ? "🪑 BOARDED KT-22 SIERRA EXPRESS SKI LIFT! ([SPACE] HOP OFF ONTO PISTE)" : "🪑 BOARDED KT-22 SKI LIFT DOWN!",
                de: st.dir > 0 ? "🪑 KT-22 SIERRA SESSELBAHN GESTARTET! ([LEERTASTE] ABSPRINGEN)" : "🪑 KT-22 SESSELBAHN TALFAHRT!",
                zh: st.dir > 0 ? "🪑 已坐上太浩湖 KT-22 四人滑雪吊椅！（按 [空格] 中途跃下雪道）" : "🪑 已坐上滑雪吊椅下行！"
              }
            : {
                en: st.dir > 0 ? "🪑 BOARDED ICE FLYER 4-SEAT SKI LIFT! ([SPACE] HOP OFF ONTO PISTE)" : "🪑 BOARDED ICE FLYER SKI LIFT DOWN! ([SPACE] HOP OFF)",
                de: st.dir > 0 ? "🪑 ICE FLYER SESSELBAHN GESTARTET! ([LEERTASTE] AUF PISTE ABSPRINGEN)" : "🪑 ICE FLYER SESSELBAHN TALFAHRT!",
                zh: st.dir > 0 ? "🪑 已坐上冰川四人露天滑雪吊椅！（按 [空格] 中途跃下雪道）" : "🪑 已坐上滑雪吊椅下行！"
              }),
      VIEW_W / 2,
      166,
      "#38bdf8"
    );
    return true;
  }

  function dismountSkiResortLift(midSlopeHopOff = false) {
    const p = game.player;
    const ride = game.activeSkiLiftRide;
    if (!p || !ride) return false;
    const isGondola = ride.kind === "gondola";
    if (!midSlopeHopOff) {
      p.x = ride.toX;
      p.z = isGondola ? 462 : 518;
      p.y = 0;
      p.vy = 0;
    } else {
      // Thrilling mid-slope powder hop-off from the open-air chairlift right onto the groomed ski piste!
      p.z = 548;
      p.y = 48;
      p.vy = -1.5;
    }
    p.hiddenInTram = false;
    p.vx = 0;
    p.vz = 0;
    p.skiGear = true;
    p.onSkis = true;
    game.activeSkiLiftRide = null;
    if (audio.sfxJump) audio.sfxJump();
    addFloatText(
      midSlopeHopOff
        ? locText({
            en: "⛷️ DROPPED INTO DEEP POWDER! CARVE THE SLALOM GATES!",
            de: "⛷️ AB IN DEN PULVERSCHNEE! CARVE DURCH DIE SLALOMTORE!",
            zh: "⛷️ 帅气跃入粉雪雪道！全速穿越回转旗门！"
          })
        : locText({
            en: ride.dir > 0 ? `⛷️ ARRIVED AT ${ride.altEnd.toLocaleString()}M! SKIS EQUIPPED — CARVE DOWN!` : "🚡 ARRIVED AT VALLEY BASE STATION!",
            de: ride.dir > 0 ? `⛷️ ANKUNFT AUF ${ride.altEnd.toLocaleString()}M! SKI BEREIT — ABFAHRT!` : "🚡 ANKUNFT AN DER TALSTATION!",
            zh: ride.dir > 0 ? `⛷️ 已抵达 ${ride.altEnd.toLocaleString()} 米高空雪峰！已自动穿戴雪板，全速滑降！` : "🚡 已抵达山谷缆车站！"
          }),
      VIEW_W / 2,
      166,
      "#4ade80"
    );
    return true;
  }

  function findNearbyDoor() {
    const p = game.player;
    const zone = getActiveZone();
    const streetHover = isHoveringOnStreet(p, zone);
    if ((p.y > 12 && !streetHover) || p.inWater || (p.isParagliding && !streetHover) || p.ridingTramId) return null;
    if (game.openWorldMode && !isSpecialArenaOpenWorld() && !zone.isSubScene && getDistrictByZoneId) {
      const dist = (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) || getDistrictByZoneId(game.zoneIndex);
      if (!dist || !zone.doors || zone.doors.length === 0) return null;
      const owDoors = getOpenWorldShopDoors
        ? getOpenWorldShopDoors(dist, zone)
        : [{ ...zone.doors[0], x: dist.ox + (OPEN_WORLD_SHOP_OX || 230), z: dist.oz + (OPEN_WORLD_SHOP_OZ || 270) }];
      const maxDist = owDoors.length > 1 ? 96 : 108;
      let bestDoor = null;
      let bestD = Infinity;
      for (const od of owDoors) {
        const dd = Math.hypot(p.x - od.x, p.z - od.z);
        if (dd <= maxDist && dd < bestD) {
          bestD = dd;
          bestDoor = od;
        }
      }
      return bestDoor;
    }
    if (zone.isUnderground) {
      if (p.z > 405) return null;
      for (const door of zone.doors) {
        if (Math.abs(p.x - door.x) <= 115) return door;
      }
      return null;
    }
    if (p.z > (zone.isSubScene ? 615 : 605)) return null;
    const hitDx = zone.isSubScene ? 92 : 78;
    for (const door of zone.doors) {
      if (Math.abs(p.x - door.x) <= hitDx) return door;
    }
    return null;
  }

  function getActiveStoryNPC() {
    if (game.verticalLevel && game.verticalLevel !== 0) return null;
    const rawNpc = getZoneStoryNPC(game.zoneIndex, game.story, game.bossDefeated);
    if (!rawNpc) return null;
    if (game.openWorldMode && !isSpecialArenaOpenWorld() && getDistrictByZoneId) {
      const dist = getDistrictByZoneId(game.zoneIndex);
      if (dist) {
        // Place Roger Federer, Heidi, Ambassador Keller & Agent Céline visibly on the city's North Plaza sidewalk!
        return { ...rawNpc, x: dist.ox + 492, z: dist.oz + 292 };
      }
    }
    return rawNpc;
  }

  function findNearbyElevator() {
    const p = game.player;
    const zone = getActiveZone();
    const streetHover = isHoveringOnStreet(p, zone);
    if (!zone.elevators || (p.y > 12 && !streetHover) || p.ridingTramId) return null;
    if (game.openWorldMode && !isSpecialArenaOpenWorld() && getDistrictByZoneId) {
      const dist = getDistrictByZoneId(game.zoneIndex);
      if (!dist || zone.elevators.length === 0) return null;
      const eX = dist.ox + 332;
      const eZ = dist.oz + 276;
      if (Math.hypot(p.x - eX, p.z - eZ) <= 98) {
        return { ...zone.elevators[0], x: eX, z: eZ };
      }
      return null;
    }
    if (p.z > 615) return null;
    for (const elev of zone.elevators) {
      if (Math.abs(p.x - elev.x) <= 88) return elev;
    }
    return null;
  }

  function findNearbyStoryNPC() {
    const p = game.player;
    const npc = getActiveStoryNPC();
    if (!npc || p.inWater || p.ridingTramId) return null;
    if (Math.abs(p.x - npc.x) <= 96 && Math.abs(p.z - npc.z) <= 98) return npc;
    return null;
  }

  function findNearbyFoxtrailPost() {
    const p = game.player;
    const zone = getActiveZone();
    const streetHover = isHoveringOnStreet(p, zone);
    if (!zone.foxtrailPost || (p.y > 12 && !streetHover) || p.ridingTramId) return null;
    if (game.openWorldMode && !isSpecialArenaOpenWorld() && getDistrictByZoneId) {
      const dist = getDistrictByZoneId(game.zoneIndex);
      if (!dist) return null;
      const fX = dist.ox + 780;
      const fZ = dist.oz + 292;
      if (Math.hypot(p.x - fX, p.z - fZ) <= 95) return { ...zone.foxtrailPost, x: fX, z: fZ };
      return null;
    }
    if (p.z > 615) return null;
    if (Math.abs(p.x - zone.foxtrailPost.x) <= 88) return zone.foxtrailPost;
    return null;
  }

  function findNearbyTransitStop() {
    const p = game.player;
    const zone = getActiveZone();
    const streetHover = isHoveringOnStreet(p, zone);
    if ((p.y > 12 && !streetHover) || p.inWater || (p.isParagliding && !streetHover) || p.ridingTramId) return null;
    if (game.openWorldMode && !isSpecialArenaOpenWorld() && getDistrictByZoneId) {
      const dist = (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) || getDistrictByZoneId(game.zoneIndex);
      if (!dist || !zone.transitStops || zone.transitStops.length === 0) return null;
      const sX = dist.ox + (OPEN_WORLD_STATION_OX || 976);
      const sZ = dist.oz + (OPEN_WORLD_STATION_OZ || 270);
      // ALL Airport Districts (ZRH, BSL, GVA, SFO, SJC, PVG, SHA & all 30 World City Airports) STRICTLY SEPARATE:
      //   1. Airport Flight Terminal (ox+976) -> Flights ONLY (ZERO bus/tram/metro!)
      //   2. Airport Bus Station (ox+108)     -> Bus Station ONLY (ZERO flights!)
      //   3. Airport Tram/Rail/Metro (ox+1188)-> Tram/Rail/Metro ONLY (ZERO flights!)
      const isAirCellHere = Boolean(isAirportDistrictCell && isAirportDistrictCell(dist, zone));
      if (isAirCellHere) {
        const bX = dist.ox + (OPEN_WORLD_BUS_STATION_OX || 108);
        const bZ = dist.oz + (OPEN_WORLD_BUS_STATION_OZ || 292);
        if (Math.hypot(p.x - bX, p.z - bZ) <= 92) {
          return {
            ...zone.transitStops[0],
            label: zone.id === 4 ? "🚌 KLOTEN ZRH BUSBAHNHOF (VBG 768)" : `🚌 ${(dist.subDistrict && dist.subDistrict.shortLabel) || zone.shortName} BUS STATION`,
            mode: "bus",
            strictStationMode: "bus",
            portalType: "bus_bay",
            x: bX,
            z: bZ
          };
        }
        const mX = dist.ox + (OPEN_WORLD_METRO_TRANSFER_OX || 1188);
        const mZ = dist.oz + (OPEN_WORLD_METRO_TRANSFER_OZ || 270);
        if (Math.hypot(p.x - mX, p.z - mZ) <= 98) {
          const isSwissAir = zone.id === 4 || zone.id === 12 || zone.id === 15;
          const isBayAir = zone.id === 22 || zone.id === 139 || zone.id === 152;
          const railMode = zone.id === 24 ? "sh_metro" : dist.subDistrict ? "city_metro" : isBayAir ? "bart" : "sbb_tram";
          const expressLbl =
            zone.id === 24
              ? dist.subDistrict && dist.subDistrict.id === "pvg"
                ? "🚇 浦东机场地铁/磁浮站 (M2/磁浮431/机场线)"
                : dist.subDistrict && dist.subDistrict.id === "hz_hgh"
                ? "🚇 萧山机场地铁站 (杭19机场快线/杭1/杭7/杭8)"
                : dist.subDistrict && dist.subDistrict.id === "nb_lishe_ngb"
                ? "🚇 栎社机场地铁站 (甬2/甬5/甬8)"
                : "🚇 虹桥枢纽高铁/地铁站 (沪杭高铁/M2/M10/M17/机场线)"
              : isSwissAir
              ? zone.id === 4
                ? "🚋 KLOTEN ZRH • VBG TRAM 10 & SBB BAHNHOF"
                : `🚆 ${zone.shortName} SBB / TRAM STATION`
              : isBayAir
              ? zone.id === 152
                ? "🚇 OAK BART COLISEUM CONNECTOR"
                : zone.id === 139
                ? "🚇 SJC VTA & CALTRAIN DIRIDON"
                : "🚇 SFO BART & CALTRAIN STATION"
              : `🚇 ${(dist.subDistrict && dist.subDistrict.expressBadge) || "METRO / EXPRESS"} (${((dist.subDistrict && dist.subDistrict.metroLines) || []).join("/")})`;
          return {
            ...zone.transitStops[0],
            label: expressLbl,
            mode: isBayAir ? "bart" : "sbb",
            strictStationMode: railMode,
            portalType: "metro",
            x: mX,
            z: mZ
          };
        }
        if (Math.hypot(p.x - sX, p.z - sZ) <= 104) {
          return {
            ...zone.transitStops[0],
            label: (dist.subDistrict && dist.subDistrict.stationLabel) || zone.transitStops[0].label,
            mode: "flight",
            strictStationMode: "flight",
            portalType: "station",
            x: sX,
            z: sZ
          };
        }
        return null;
      }

      // All non-airport Multi-District World City Stations (Metro / HSR / Coach — ZERO flights!)
      if (dist.subDistrict) {
        const isYrdBusOnly = Boolean(zone.id === 24 && dist.subDistrict.isBusOnly);
        const localMetroMode = isYrdBusOnly ? "yrd_coach" : zone.id === 24 ? "sh_metro" : "city_metro";
        const INTERCITY_HSR_HUB_SUB_IDS = new Set([
          "muenchen_hbf", "ostbahnhof", "pasing", "berlin_hbf", "spandau", "fra_hbf",
          "tokyo_sta", "shinagawa", "ueno", "shinjuku", "osa_shinosaka", "osa_umeda", "kyo_station",
          "seoul_sta", "yongsan", "pus_station",
          "gare_du_nord", "gare_de_lyon", "montparnasse", "stpancras", "paddington",
          "termini", "tiburtina", "centrale", "garibaldi", "atocha", "chamartin", "sants",
          "oriente", "wien_hbf", "westbahnhof", "centraal", "midi", "nord",
          "oslo_s", "t_centralen", "kobenhavn_h", "gare_lux", "union_to", "waterfront_yvr"
        ]);
        const cityHasIntercityRail = Boolean(
          zone.id !== 24 &&
            (zone.hasEuroRail || zone.hasTGV || zone.hasEurostar || zone.city === "CANADA" ||
              [26, 35, 39, 113, 154, 155, 156, 157].includes(zone.id))
        );
        const isIntercityRailHub = Boolean(
          cityHasIntercityRail &&
            (dist.subDistrict.isPrimary || dist.subDistrict.isHsrStation || INTERCITY_HSR_HUB_SUB_IDS.has(dist.subDistrict.id))
        );
        if (Math.hypot(p.x - sX, p.z - sZ) <= 132) {
          return {
            ...zone.transitStops[0],
            label: dist.subDistrict.stationLabel || zone.transitStops[0].label,
            mode: isYrdBusOnly ? "bus" : "sbb",
            strictStationMode: isIntercityRailHub ? "city_rail" : localMetroMode,
            portalType: isYrdBusOnly ? "bus_bay" : "station",
            x: sX,
            z: sZ
          };
        }
        return null;
      }
      if (Math.hypot(p.x - sX, p.z - sZ) <= 132) {
        return {
          ...zone.transitStops[0],
          label: zone.transitStops[0].label,
          mode: zone.transitStops[0].mode,
          portalType: "station",
          x: sX,
          z: sZ
        };
      }
      return null;
    }
    if (p.z > 608) return null;
    for (const stop of zone.transitStops) {
      if (Math.abs(p.x - stop.x) <= 95) return stop;
    }
    return null;
  }

  function findNearbyStreetTram() {
    const p = game.player;
    if (!game.openWorldMode || !p || p.ridingTramId || p.inWater || !Array.isArray(game.openWorldTrams)) return null;
    let best = null;
    let bestDist = Infinity;
    for (const tr of game.openWorldTrams) {
      // Shanghai Metro & Maglev are grade-separated (56px elevated bridges OR -18m underground) -> ALWAYS board inside Shanghai Metro Stations [E], NEVER from the street!
      if (tr.subKind === "maglev" || tr.subKind === "sh_metro") continue;
      const isCityRail = tr.subKind === "city_metro";
      // SBB Heavy-Rail Trains NEVER board from the street — only inside SBB Train Stations!
      if (tr.kind === "train" && !isCityRail) continue;
      // NOBODY hops onto a moving tram/bus in the middle of the street — ONLY board when stopped at a proper Haltestelle/Platform!
      if (isVehicleAtStationStop && !isVehicleAtStationStop(tr)) continue;
      const maxReach = tr.kind === "car" ? 148 : 218;
      const d = Math.hypot(p.x - tr.x, p.z - tr.z);
      if (d <= maxReach && d < bestDist) {
        bestDist = d;
        best = tr;
      }
    }
    return best;
  }

  function findNearbyMovingStreetTransit() {
    const p = game.player;
    if (!game.openWorldMode || !p || p.ridingTramId || p.inWater || !Array.isArray(game.openWorldTrams)) return null;
    let best = null;
    let bestDist = 165;
    for (const tr of game.openWorldTrams) {
      if (tr.kind !== "tram" && tr.kind !== "bus") continue;
      if (isVehicleAtStationStop && isVehicleAtStationStop(tr)) continue;
      const d = Math.hypot(p.x - tr.x, p.z - tr.z);
      if (d <= bestDist) {
        bestDist = d;
        best = tr;
      }
    }
    return best;
  }

  function boardOpenWorldTram(tr) {
    const p = game.player;
    if (!p || !tr || !game.openWorldMode) return false;
    // Stopped Urban Metro / Airport Express / Maglev at platform opens that city's Metro board ONLY (zero flights)!
    if (tr.kind === "train" && (tr.subKind === "maglev" || tr.subKind === "sh_metro" || tr.subKind === "city_metro")) {
      openTransitBoard("sbb", null, tr.subKind === "city_metro" ? "city_metro" : "sh_metro", null);
      return true;
    }
    // Disallow hopping onto an SBB Heavy-Rail Train from the street!
    if (tr.kind === "train") {
      if (audio && audio.sfxError) audio.sfxError();
      const boardZ = ZONES[game.zoneIndex];
      const boardCountry = (boardZ && boardZ.country) || "CH";
      const isSwissTrain = boardCountry === "CH";
      addFloatText(
        locText({
          en: isSwissTrain
            ? "🚆 SBB TRAINS BOARD AT STATIONS ONLY — ENTER STATION [E]"
            : "🚆 TRAINS & METRO BOARD AT STATIONS ONLY — ENTER STATION [E]",
          de: isSwissTrain
            ? "🚆 SBB-ZÜGE NUR AM BAHNHOF EINSTEIGEN — BAHNHOF [E]"
            : "🚆 ZÜGE & U-BAHN NUR AM BAHNHOF EINSTEIGEN — STATION [E]",
          zh: isSwissTrain
            ? "🚆 瑞士火车仅限火车站内乘车 — 请进入车站 [E]"
            : "🚆 列车与地铁仅限车站内乘车 — 请进入车站 [E]"
        }),
        VIEW_W / 2,
        166,
        "#fca5a5"
      );
      return false;
    }
    // Strictly enforce transit stop boarding rule: NOBODY hops onto a moving tram/bus mid-street!
    if ((tr.kind === "tram" || tr.kind === "bus") && (!isVehicleAtStationStop || !isVehicleAtStationStop(tr))) {
      if (audio && audio.sfxError) audio.sfxError();
      const stopZ = ZONES[game.zoneIndex];
      const stopCountry = (stopZ && stopZ.country) || "CH";
      const isDachStop = stopCountry === "CH" || stopCountry === "DE" || stopCountry === "AT";
      addFloatText(
        locText({
          en: isDachStop
            ? "🚋 WAIT AT THE TRAM STOP (HALTESTELLE) — BOARD ONLY WHEN STOPPED!"
            : "🚌 WAIT AT THE TRANSIT STOP — BOARD ONLY WHEN STOPPED!",
          de: "🚋 BITTE AN DER HALTESTELLE WARTEN — NUR IM STILLSTAND EINSTEIGEN!",
          zh: isDachStop
            ? "🚋 请在电车站台 (Haltestelle) 候车 — 仅限停靠车站时上车！"
            : "🚌 请在公交/电车站台候车 — 仅限停靠车站时上车！"
        }),
        VIEW_W / 2,
        166,
        "#fca5a5"
      );
      return false;
    }
    const isEbike = tr.kind === "ebike";
    p.ridingTramId = tr.id;
    p.hiddenInTram = !isEbike;
    recordCountryMissionProgress(ZONES[game.zoneIndex], "explore");
    if (isEbike) {
      const sub = tr.subKind || "publibike";
      const mMax = sub === "escooter" ? ESCOOTER_MAX_HP : PUBLIBIKE_MAX_HP;
      p.microRide = sub;
      p.microMaxHp = mMax;
      p.microHp = mMax;
      p.microTimer = 3600;
      p.parkedMicro = null;
    }
    p.x = tr.x;
    p.z = tr.z;
    p.y = 0;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.facing = tr.dir >= 0 ? 1 : -1;
    p.state = isEbike ? "walk" : "idle";
    tr.waitTimer = Math.min(tr.waitTimer || 0, 14);
    if (audio && audio.sfxTramBell) audio.sfxTramBell();
    const icon =
      tr.kind === "bus" ? "🚌" : tr.kind === "car" ? (tr.subKind === "taxi" ? "🚕" : "🚗") : isEbike ? "🚲" : "🚋";
    addFloatText(
      locText({
        en: `${icon} BOARDED ${tr.name} • PRESS [E] ANYTIME TO HOP OFF`,
        de: `${icon} EINGESTIEGEN IN ${tr.name} • [E] ZUM AUSSTEIGEN`,
        zh: `${icon} 已搭乘 ${tr.name} • 随时按 [E] 下车`
      }),
      VIEW_W / 2,
      166,
      "#4ade80"
    );
    return true;
  }

  function dismountOpenWorldTram(forceStationArrival = false) {
    const p = game.player;
    if (!p || !p.ridingTramId) return false;
    const tr = (game.openWorldTrams || []).find((t) => t.id === p.ridingTramId);
    const wasExpress = game.openWorldExpressRide;
    // SBB Trains NEVER allow hopping off onto the street/tracks mid-journey — ONLY exit at SBB Stations!
    if (tr && tr.kind === "train" && !forceStationArrival) {
      if (audio && audio.sfxError) audio.sfxError();
      addFloatText(
        locText({
          en: "🚆 SBB TRAINS ONLY STOP AT STATIONS — PRESS [SPACE] TO ARRIVE AT STATION",
          de: "🚆 SBB-ZÜGE HALTEN NUR AM BAHNHOF — [LEERTASTE] FÜR ANKUNFT",
          zh: "🚆 火车中途不可下车 — 请按 [空格] 抵达目的地车站"
        }),
        VIEW_W / 2,
        166,
        "#fca5a5"
      );
      return false;
    }
    p.ridingTramId = null;
    p.hiddenInTram = false;
    game.openWorldExpressRide = null;
    if (tr && tr.kind === "train") {
      // Step cleanly out onto the destination Station entrance plaza!
      const destDist =
        (wasExpress && wasExpress.targetDist) ||
        (wasExpress && getDistrictByZoneId && getDistrictByZoneId(wasExpress.targetZoneId)) ||
        (getDistrictAt && getDistrictAt(tr.x, tr.z));
      if (destDist) {
        p.x = destDist.ox + (OPEN_WORLD_STATION_OX || 976);
        p.z = destDist.oz + (OPEN_WORLD_STATION_OZ || 270) + 46;
      }
      tr.waitTimer = Math.max(tr.waitTimer || 0, 95);
    } else if (tr) {
      const dropX = tr.axis === "x" ? tr.x : tr.x + 56;
      const dropZ = tr.axis === "x" ? (tr.kind === "ebike" ? tr.z + 24 : tr.z + 58) : tr.z;
      const safe = resolveOpenWorldBuildingCollision
        ? resolveOpenWorldBuildingCollision(tr.x, tr.z, dropX, dropZ, ZONES, 26)
        : { x: dropX, z: dropZ };
      p.x = safe.x;
      p.z = safe.z;
      tr.waitTimer = Math.max(tr.waitTimer || 0, 75);
    }
    // Keep chartered vehicles strictly on real painted rails/lanes at their arrival station (NEVER patrolling off-track!)
    if (tr && wasExpress) {
      const arrDist =
        (getExactCityCellAt && getExactCityCellAt(tr.x, tr.z)) ||
        (getDistrictAt && getDistrictAt(tr.x, tr.z));
      if (arrDist) {
        const OW = window.ZCR;
        if (tr.kind === "train" && OW && OW.getCellRailTopology) {
          const rt = OW.getCellRailTopology(arrDist.col, arrDist.row, ZONES);
          const hasEw = Boolean(rt && (rt.armW || rt.armE || rt.contE));
          const hasNs = Boolean(rt && (rt.armN || rt.armS || rt.contS));
          if (tr.axis === "z" && !hasNs && hasEw) tr.axis = "x";
          else if (tr.axis === "x" && !hasEw && hasNs) tr.axis = "z";
        } else if (tr.kind === "tram" && OW && OW.getCellTramTopology) {
          const tt = OW.getCellTramTopology(arrDist.col, arrDist.row, ZONES);
          const hasEw = Boolean(tt && (tt.armW || tt.armE));
          const hasNs = Boolean(tt && (tt.armN || tt.armS));
          if (tr.axis === "z" && !hasNs && hasEw) tr.axis = "x";
          else if (tr.axis === "x" && !hasEw && hasNs) tr.axis = "z";
        }
        const laneOff = OW && OW.getLaneOffsetForKind ? OW.getLaneOffsetForKind(tr.kind, tr.axis, tr.dir || 1) : null;
        if (tr.axis === "x") {
          if (typeof laneOff === "number") tr.z = arrDist.oz + laneOff;
          tr.minPos = Math.max(220, arrDist.ox + 260);
          tr.maxPos = Math.min(getCurOpenWorldW() - 220, arrDist.ox + 1020);
          tr.x = Math.max(tr.minPos, Math.min(tr.maxPos, tr.x));
        } else {
          if (typeof laneOff === "number") tr.x = arrDist.ox + laneOff;
          tr.minPos = Math.max(220, arrDist.oz + 260);
          tr.maxPos = Math.min(getCurOpenWorldH() - 220, arrDist.oz + 780);
          tr.z = Math.max(tr.minPos, Math.min(tr.maxPos, tr.z));
        }
      }
    }
    p.y = 0;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.state = "idle";
    if (audio && audio.sfxSlideDoor) audio.sfxSlideDoor(true);
    if (getDistrictAt) {
      const dist = getDistrictAt(p.x, p.z);
      if (dist) {
        game.zoneIndex = dist.zoneId;
        game.activeZoneObj = ZONES[dist.zoneId];
        spawnOpenWorldDistrictEnemies(dist);
      }
    }
    if (!wasExpress || !wasExpress.arrived) {
      addFloatText(
        locText({
          en: "🚶 STEPPED OFF VEHICLE ONTO THE STREET",
          de: "🚶 AUF DIE STRASSE AUSGESTIEGEN",
          zh: "🚶 已下车回到街头"
        }),
        VIEW_W / 2,
        166,
        "#fde047"
      );
    }
    return true;
  }

  function findNearbyMicroDock() {
    const p = game.player;
    const zone = getActiveZone();
    if (!zone || !p || zone.isSubScene || p.inWater || p.inFighterJet || p.ridingTramId || p.inMobilityCar) {
      return null;
    }
    if (game.openWorldMode && getDistrictAt) {
      const dist = (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) || getDistrictAt(p.x, p.z);
      if (dist) {
        const dkX = dist.ox + (OPEN_WORLD_PUBLIBIKE_OX || 372);
        const dkZ = dist.oz + (OPEN_WORLD_PUBLIBIKE_OZ || 290);
        if (Math.hypot(p.x - dkX, p.z - dkZ) <= 116) {
          return { x: dkX, z: dkZ };
        }
      }
      return null;
    }
    const streetHover = isHoveringOnStreet(p, zone);
    if (!getZoneMicromobilityDockX || p.z > 608 || (p.y > 14 && !streetHover)) {
      return null;
    }
    const dx = getZoneMicromobilityDockX(zone);
    if (dx !== null && Math.abs(p.x - dx) <= 84) {
      return { x: dx };
    }
    return null;
  }

  function findNearbyMobilityBay() {
    const p = game.player;
    if (!p || !game.openWorldMode || p.inWater || p.inFighterJet || p.ridingTramId || p.inMobilityCar) {
      return null;
    }
    if (p.parkedMobility && Math.hypot(p.x - p.parkedMobility.x, p.z - p.parkedMobility.z) <= 135) {
      return { x: p.parkedMobility.x, z: p.parkedMobility.z, isParked: true };
    }
    const dist = (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) || (getDistrictAt && getDistrictAt(p.x, p.z));
    if (!dist) return null;
    const zObj = ZONES[dist.zoneId];
    if (isPedestrianTramBoulevard && isPedestrianTramBoulevard(zObj)) return null;
    const isShAirDist = Boolean(dist.subDistrict && dist.subDistrict.isAirport);
    const mbX = dist.ox + (isShAirDist ? 1090 : OPEN_WORLD_MOBILITY_OX || 1142);
    const mbZ = dist.oz + (isShAirDist ? 704 : OPEN_WORLD_MOBILITY_OZ || 294);
    if (Math.hypot(p.x - mbX, p.z - mbZ) <= 122) {
      return { x: mbX, z: mbZ, zoneId: dist.zoneId, isParked: false };
    }
    return null;
  }

  function toggleMobilityCarRental(fromStationOrFree = false) {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder || p.inFighterJet || p.inWater) {
      return false;
    }
    // 1. Currently driving a Mobility / Hijacked GTA Car -> Park & step out onto the street ([G])!
    if (p.inMobilityCar) {
      const gc = p.gtaCar;
      p.parkedMobility = {
        x: p.x,
        z: p.z,
        axis: p.mobilityAxis || "x",
        dir: p.facing || 1,
        angle: gc ? gc.angle : undefined,
        kind: gc ? gc.kind : "sedan",
        bodyCol: gc ? gc.bodyCol : "#dc2626",
        plate: gc ? gc.plate : "ZH"
      };
      p.inMobilityCar = false;
      p.gtaCar = null;
      p.z = Math.min(getWorldMaxZ(), p.z + 28);
      p.vx = 0;
      p.vz = 0;
      p.state = "idle";
      audio.sfxCursor();
      addFloatText(
        locText({
          en: "🚗 MOBILITY CAR PARKED! ([G] or [E] TO RE-ENTER)",
          de: "🚗 MOBILITY AUTO GEPARKT! ([G] / [E] EINSTEIGEN)",
          zh: "🚗 共享汽车已停靠！（按 [G] 或 [E] 重新上车自驾）"
        }),
        VIEW_W / 2,
        166,
        "#fde047"
      );
      return true;
    }

    if (p.inRobot) {
      addBubble("PRESS [F] TO EXIT ROBOT BEFORE DRIVING!", p, 75);
      audio.sfxError();
      return false;
    }

    // 2. Near your parked Mobility Car -> Hop right back into the driver's seat for FREE!
    if (p.parkedMobility && Math.hypot(p.x - p.parkedMobility.x, p.z - p.parkedMobility.z) <= 165) {
      const pm = p.parkedMobility;
      p.x = pm.x;
      p.z = pm.z;
      p.mobilityAxis = pm.axis || "x";
      p.facing = pm.dir || 1;
      p.parkedMobility = null;
      p.microRide = null;
      p.microTimer = 0;
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.waterGearMode = null;
      p.isHydroflying = false;
      p.onSkis = false;
      p.inMobilityCar = true;
      p.y = 0;
      if (audio.sfxEasyRide) audio.sfxEasyRide();
      else audio.sfxCursor();
      addFloatText(
        locText({
          en: "🚗 BACK IN MOBILITY DRIVER'S SEAT! DRIVE WITH [WASD] • [G] PARK",
          de: "🚗 WIEDER AM STEUER! SELBST FAHREN [WASD] • [G] PARKEN",
          zh: "🚗 已回到共享汽车驾驶座！[WASD] 自己驾驶 • [G] 停车"
        }),
        VIEW_W / 2,
        166,
        "#4ade80"
      );
      return true;
    }

    // 3. Standing at a Street Mobility Bay (or Station Rental) -> Unlock & Self-Drive!
    const nearBay = findNearbyMobilityBay();
    if (!fromStationOrFree && !nearBay) {
      audio.sfxError();
      addFloatText(
        locText({
          en: "🚗 WALK TO A RED MOBILITY CAR BAY TO RENT!",
          de: "🚗 GEHE ZU EINEM ROTEN MOBILITY-PARKPLATZ!",
          zh: "🚗 请前往红色 Mobility 共享汽车停靠点租车！"
        }),
        VIEW_W / 2,
        166,
        "#fca5a5"
      );
      return false;
    }
    if (!fromStationOrFree) {
      const cost = 12;
      if (p.chf < cost) {
        addBubble(`NEED ${fmtCash(cost, null, { prettyPrice: true })} FOR MOBILITY CAR!`, p, 75);
        audio.sfxError();
        return false;
      }
      p.chf -= cost;
    }
    p.ridingTramId = null;
    p.hiddenInTram = false;
    p.microRide = null;
    p.microTimer = 0;
    p.parkedMobility = null;
    p.paraglideMounted = false;
    p.isParagliding = false;
    p.waterGearMode = null;
    p.isHydroflying = false;
    p.onSkis = false;
    p.inMobilityCar = true;
    p.mobilityAxis = "x";
    p.y = 0;
    if (nearBay && !fromStationOrFree) {
      p.x = nearBay.x;
      p.z = Math.min(getWorldMaxZ(), nearBay.z + 44);
    }
    if (audio.sfxEasyRide) audio.sfxEasyRide();
    else audio.sfxCursor();
    addFloatText(
      locText({
        en: "🚗 MOBILITY CAR UNLOCKED! DRIVE YOURSELF [WASD] • [SPACE] HORN • [G] PARK",
        de: "🚗 MOBILITY AUTO ENTSPERRT! SELBST FAHREN [WASD] • [G] PARKEN",
        zh: "🚗 瑞士共享汽车已解锁！[WASD] 自己驾驶 • [空格] 鸣笛 • [G] 停车"
      }),
      VIEW_W / 2,
      166,
      "#4ade80"
    );
    return true;
  }

  const PUBLIBIKE_MAX_HP = 65;
  const ESCOOTER_MAX_HP = 45;

  function toggleLeaveEnterMicroRide() {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder || p.inFighterJet || p.inWater) {
      return false;
    }

    // 0. Currently driving or standing next to a parked Car -> Park / Re-enter via [G]!
    if (p.inMobilityCar || (!p.microRide && p.parkedMobility && Math.hypot(p.x - p.parkedMobility.x, p.z - p.parkedMobility.z) <= 165)) {
      return toggleMobilityCarRental(false);
    }
    // 0b. GTA CAR HIJACKING: Standing near ANY civilian car/SUV/van -> Commandeer it via [G]!
    if (game.openWorldMode && window.ZCR && window.ZCR.WebAAAGTA && window.ZCR.WebAAAGTA.tryHijackNearbyCar) {
      if (window.ZCR.WebAAAGTA.tryHijackNearbyCar(game, window.ZCR, audio, addFloatText)) return true;
    }

    // 1. Currently riding PubliBike or Swiss E-Scooter -> Hop off / Leave immediately ([G])!
    if (p.microRide) {
      const label = p.microRide === "publibike" ? "PUBLIBIKE" : "E-SCOOTER";
      const curHp = Math.max(1, p.microHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP));
      const maxHp = Math.max(curHp, p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP));
      p.parkedMicro = {
        kind: p.microRide,
        hp: curHp,
        maxHp,
        timer: Math.max(300, p.microTimer || 3600),
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
      p.microRide = null;
      p.microTimer = 0;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.vy = 4.6;
      p.y = Math.max(p.y, (p.supportY || 0) + 2);
      p.state = "jump";
      audio.sfxCursor();
      addFloatText(t("microLeaveToast", { kind: label, hp: curHp, max: maxHp }), p.x - game.camX, p.z - p.y - 98, "#fde047");
      return true;
    }

    // 2. On foot with a parked PubliBike / E-Scooter in this street (or nearby in Open World) -> Hop back on ([G])!
    const canRemountParked =
      p.parkedMicro &&
      (p.parkedMicro.hp || 0) > 0 &&
      (game.openWorldMode
        ? Math.hypot(p.x - p.parkedMicro.x, p.z - p.parkedMicro.z) <= 180
        : p.parkedMicro.zoneId === game.zoneIndex);
    if (canRemountParked) {
      if (p.inRobot) {
        addBubble("PRESS [F] TO EXIT ROBOT BEFORE RIDING A BIKE!", p, 75);
        audio.sfxError();
        return false;
      }
      const pm = p.parkedMicro;
      if (Math.hypot(p.x - pm.x, p.z - pm.z) <= 180) {
        p.x = pm.x;
        p.z = pm.z;
      }
      p.microRide = pm.kind;
      p.microHp = pm.hp;
      p.microMaxHp = pm.maxHp;
      p.microTimer = pm.timer || 3600;
      p.parkedMicro = null;
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.waterGearMode = null;
      p.isHydroflying = false;
      p.onSkis = false;
      if (p.microRide === "publibike" && audio.sfxBikeBell) audio.sfxBikeBell();
      else if (audio.sfxScooterZip) audio.sfxScooterZip();
      else audio.sfxCursor();
      const label = p.microRide === "publibike" ? "PUBLIBIKE" : "E-SCOOTER";
      addFloatText(t("microRemountToast", { kind: label, hp: p.microHp, max: p.microMaxHp }), p.x - game.camX, p.z - 118, "#4ade80");
      return true;
    }

    // 3. Standing right at a PubliBike dock or Mobility Car bay -> Conveniently rent via [G] too!
    if (findNearbyMicroDock()) {
      return toggleStreetMicromobility();
    }
    if (findNearbyMobilityBay()) {
      return toggleMobilityCarRental(false);
    }

    audio.sfxError();
    addFloatText(t("microNoneParkedToast"), p.x - game.camX, p.z - 108, "#fca5a5");
    return false;
  }

  function toggleStreetMicromobility() {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder || p.inFighterJet) return false;
    const nearDock = findNearbyMicroDock();

    // If near a PubliBike & E-Scooter Dock: cycle None -> PubliBike -> E-Scooter -> Park!
    if (nearDock) {
      if (p.inRobot) {
        addBubble("PRESS [F] TO EXIT ROBOT BEFORE RENTING A BIKE!", p, 80);
        audio.sfxError();
        return false;
      }
      if (!p.microRide) {
        const bikeCost = 4;
        if (p.chf < bikeCost) {
          addBubble(`NEED ${fmtCash(bikeCost, null, { prettyPrice: true })} FOR PUBLIBIKE!`, p, 75);
          audio.sfxError();
          return false;
        }
        p.chf -= bikeCost;
        p.microRide = "publibike";
        p.microMaxHp = PUBLIBIKE_MAX_HP;
        p.microHp = PUBLIBIKE_MAX_HP;
        p.microTimer = 5400; // 90s short-distance street rental!
        p.parkedMicro = null;
        p.paraglideMounted = false;
        p.isParagliding = false;
        p.waterGearMode = null;
        p.isHydroflying = false;
        if (audio.sfxBikeBell) audio.sfxBikeBell();
        else audio.sfxEasyRide();
        const costStr = bikeCost === 0 ? "FREE" : fmtCash(bikeCost, null, { prettyPrice: true });
        addFloatText(t("publibikeRentToast", { cost: costStr, hp: PUBLIBIKE_MAX_HP }), p.x - game.camX, p.z - 122, "#38bdf8");
        return true;
      }
      if (p.microRide === "publibike") {
        const scootCost = 3;
        if (p.chf < scootCost) {
          p.microRide = null;
          p.microTimer = 0;
          p.microHp = 0;
          p.microMaxHp = 0;
          p.parkedMicro = null;
          audio.sfxCursor();
          addFloatText(t("microParkToast", { kind: "PUBLIBIKE" }), p.x - game.camX, p.z - 110, "#fde047");
          return true;
        }
        p.chf -= scootCost;
        p.microRide = "escooter";
        p.microMaxHp = ESCOOTER_MAX_HP;
        p.microHp = ESCOOTER_MAX_HP;
        p.microTimer = 5400;
        p.parkedMicro = null;
        if (audio.sfxScooterZip) audio.sfxScooterZip();
        else audio.sfxEasyRide();
        addFloatText(t("escooterRentToast", { cost: fmtCash(scootCost, null, { prettyPrice: true }), hp: ESCOOTER_MAX_HP }), p.x - game.camX, p.z - 122, "#2dd4bf");
        return true;
      }
      p.microRide = null;
      p.microTimer = 0;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.parkedMicro = null;
      audio.sfxCursor();
      addFloatText(t("microParkToast", { kind: "E-SCOOTER" }), p.x - game.camX, p.z - 110, "#fde047");
      return true;
    }

    // Away from a dock: [V] leaves/parks your currently ridden PubliBike or E-Scooter (or re-mounts a nearby parked bike)!
    if (
      p.microRide ||
      (p.parkedMicro &&
        (game.openWorldMode
          ? Math.hypot(p.x - p.parkedMicro.x, p.z - p.parkedMicro.z) <= 180
          : p.parkedMicro.zoneId === game.zoneIndex && Math.abs(p.x - p.parkedMicro.x) <= 130))
    ) {
      return toggleLeaveEnterMicroRide();
    }

    audio.sfxError();
    addFloatText(t("microNeedDockToast"), p.x - game.camX, p.z - 110, "#fca5a5");
    return false;
  }

  function findNearbyFountain() {
    const p = game.player;
    const zone = getActiveZone();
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

  // --- DOOR OPEN + CHARACTER WALK-IN / WALK-OUT PORTAL ANIMATIONS (SHOPS, BUILDINGS, ELEVATORS & STATIONS!) ---
  function startPortalEnter(targetType, doorX, label, onComplete, doorObj = null) {
    const p = game.player;
    game.skillTarget = null;
    if (!p) {
      if (onComplete) onComplete();
      return;
    }
    if (audio.sfxSlideDoor) audio.sfxSlideDoor(true);
    else audio.sfxDoor();
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.y = 0;
    p.supportY = 0;
    p.onLadder = false;
    p.activeLadder = null;
    const azEnter = getActiveZone ? getActiveZone() : null;
    let resolvedDoorX = doorX;
    let resolvedEndZ = DOOR_THRESHOLD_Z;
    if (isSpecialArenaOpenWorld()) {
      const ac = getSpecialArenaConfig ? getSpecialArenaConfig() : null;
      resolvedEndZ = ac ? ac.wallZ - 6 : DOOR_THRESHOLD_Z;
    } else if (!game.openWorldMode && azEnter && azEnter.isUnderground && targetType === "shop") {
      // B1 Underground Shop: Walk smoothly STRAIGHT NORTH through the wide-open centered 3D sliding glass doorway (z=288 -> z=256)!
      resolvedDoorX = doorObj && typeof doorObj.x === "number" ? doorObj.x : doorX;
      resolvedEndZ = 256;
    } else if (!game.openWorldMode && targetType === "shop" && doorObj && typeof doorObj.z === "number") {
      resolvedDoorX = doorObj.x;
      resolvedEndZ = doorObj.z - 6;
    } else if (game.openWorldMode && getDistrictByZoneId) {
      const owD = (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) || getDistrictByZoneId(game.zoneIndex);
      if (owD) {
        if (targetType === "shop" && doorObj && typeof doorObj.x === "number" && typeof doorObj.z === "number") {
          resolvedDoorX = doorObj.side === "west" ? doorObj.x + 8 : doorObj.x;
          resolvedEndZ = doorObj.side === "south" ? doorObj.z + 8 : doorObj.side === "west" ? doorObj.z : doorObj.z - 6;
        } else {
          resolvedDoorX =
            targetType === "shop"
              ? owD.ox + (OPEN_WORLD_SHOP_OX || 230)
              : targetType === "bus_bay"
              ? owD.ox + (OPEN_WORLD_BUS_STATION_OX || 108)
              : targetType === "metro"
              ? owD.ox + (OPEN_WORLD_METRO_TRANSFER_OX || 1188)
              : targetType === "station"
              ? owD.ox + (OPEN_WORLD_STATION_OX || 976)
              : doorX;
          resolvedEndZ =
            targetType === "bus_bay"
              ? owD.oz + (OPEN_WORLD_BUS_STATION_OZ || 292) - 6
              : owD.oz + (OPEN_WORLD_SHOP_OZ || 270) - 6;
        }
      }
    }
    p.facing = getScreenFacingForDelta(resolvedDoorX - p.x, resolvedEndZ - p.z, p.facing);
    game.mode = "portal_anim";
    syncHeaderButtonStates();
    game.portalAnim = {
      phase: "enter",
      targetType,
      doorX: resolvedDoorX,
      label: label || "",
      startX: p.x,
      startZ: p.z,
      endZ: resolvedEndZ,
      timer: 0,
      totalTicks: (!game.openWorldMode && azEnter && azEnter.isUnderground && targetType === "shop") ? 28 : 40,
      onComplete: onComplete || null
    };
  }

  function startPortalExit(targetType, doorX, endZ = null, onComplete = null, doorObj = null) {
    const p = game.player;
    game.skillTarget = null;
    if (!p) {
      game.mode = "street";
      syncHeaderButtonStates();
      if (onComplete) onComplete();
      return;
    }
    if (audio.sfxSlideDoor) audio.sfxSlideDoor(true);
    else audio.sfxDoor();
    const zone = getActiveZone();
    let resolvedDoorX = doorX;
    let resolvedEndX = doorX;
    let resolvedStartZ = DOOR_THRESHOLD_Z;
    let safeEndZ =
      endZ !== null && endZ !== undefined
        ? zone && zone.hasSwimmableLake
          ? Math.min(endZ, (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 18)
          : endZ
        : zone && zone.isIndoorPool
        ? 454
        : zone && zone.hasSwimmableLake
        ? 474
        : 484;
    if (isSpecialArenaOpenWorld()) {
      const ac = getSpecialArenaConfig ? getSpecialArenaConfig() : null;
      resolvedStartZ = ac ? ac.wallZ - 2 : DOOR_THRESHOLD_Z;
    } else if (!game.openWorldMode && zone && zone.isUnderground && targetType === "shop") {
      // B1 Underground Shop Exit: Step smoothly OUT through the centered open sliding glass doors (z=264 -> z=324)!
      resolvedDoorX = doorObj && typeof doorObj.x === "number" ? doorObj.x : doorX;
      resolvedEndX = resolvedDoorX;
      resolvedStartZ = 264;
      safeEndZ = 324;
    } else if (!game.openWorldMode && targetType === "shop" && doorObj && typeof doorObj.z === "number") {
      resolvedDoorX = doorObj.x;
      resolvedEndX = doorObj.x;
      resolvedStartZ = doorObj.z;
      safeEndZ = typeof doorObj.exitZ === "number" ? doorObj.exitZ : 494;
    } else if (game.openWorldMode && getDistrictByZoneId) {
      const owD = (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) || getDistrictByZoneId(game.zoneIndex);
      if (owD) {
        if (targetType === "shop" && doorObj && typeof doorObj.x === "number" && typeof doorObj.z === "number") {
          resolvedDoorX = doorObj.x;
          resolvedEndX = typeof doorObj.exitX === "number" ? doorObj.exitX : doorObj.x;
          resolvedStartZ = doorObj.z;
          safeEndZ = typeof doorObj.exitZ === "number" ? doorObj.exitZ : doorObj.z + 48;
        } else {
          resolvedDoorX =
            targetType === "shop"
              ? owD.ox + (OPEN_WORLD_SHOP_OX || 230)
              : targetType === "bus_bay"
              ? owD.ox + (OPEN_WORLD_BUS_STATION_OX || 108)
              : targetType === "metro"
              ? owD.ox + (OPEN_WORLD_METRO_TRANSFER_OX || 1188)
              : targetType === "station"
              ? owD.ox + (OPEN_WORLD_STATION_OX || 976)
              : owD.cx;
          resolvedEndX = resolvedDoorX;
          resolvedStartZ =
            targetType === "bus_bay"
              ? owD.oz + (OPEN_WORLD_BUS_STATION_OZ || 292) - 2
              : owD.oz + (OPEN_WORLD_SHOP_OZ || 270) - 2;
          safeEndZ =
            targetType === "bus_bay"
              ? owD.oz + (OPEN_WORLD_BUS_STATION_OZ || 292) + 46
              : owD.oz + (OPEN_WORLD_SHOP_OZ || 270) + 48;
        }
      }
    }
    p.x = resolvedDoorX;
    p.z = resolvedStartZ;
    p.y = 0;
    p.supportY = 0;
    p.onLadder = false;
    p.activeLadder = null;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.facing = getScreenFacingForDelta(resolvedEndX - resolvedDoorX, safeEndZ - resolvedStartZ, 1);
    p.state = "walk";
    p.scale = 0.78;
    p._portalAlpha = 0.15;
    p._forcePortalWalk = true;
    p._inDoorwayThreshold = true;
    if (game.openWorldMode) {
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, resolvedEndX - VIEW_W * 0.5));
      game.isoCamX = resolvedEndX;
      game.isoCamZ = safeEndZ;
    } else if (zone) {
      game.camX = Math.max(0, Math.min(zone.width - VIEW_W, resolvedDoorX - VIEW_W * 0.45));
      game.isoCamX = resolvedDoorX;
      game.isoCamZ = Math.max(zone.isUnderground ? 355 : 470, Math.min(zone.isUnderground ? 730 : 610, safeEndZ));
    }
    game.transitionAlpha = Math.max(game.transitionAlpha || 0, 0.92);
    game.zoneGateCooldown = 36;
    game.mode = "portal_anim";
    syncHeaderButtonStates();
    game.portalAnim = {
      phase: "exit",
      targetType,
      doorX: resolvedDoorX,
      label: "",
      startX: resolvedDoorX,
      endX: resolvedEndX,
      startZ: resolvedStartZ,
      endZ: safeEndZ,
      timer: 0,
      totalTicks: 38,
      onComplete: onComplete || null
    };
  }

  function enterVerticalFloorNow(vp) {
    const p = game.player;
    if (!vp || !p) return;
    const targetLevel = vp.targetLevel || 0;
    const spawnX = typeof vp.pairX === "number" ? vp.pairX : p.x;
    let activeSub = null;
    if (targetLevel !== 0) {
      const curOwCell = game.openWorldMode && getExactCityCellAt ? getExactCityCellAt(p.x, p.z) : null;
      activeSub = curOwCell && curOwCell.subDistrict ? curOwCell.subDistrict : null;
      game._returnSubDistrictId = activeSub ? activeSub.id : (vp.subDistrictId || null);
    }
    const returnSubId = targetLevel === 0 ? game._returnSubDistrictId : null;
    loadZone(game.zoneIndex, spawnX, false, targetLevel, activeSub);

    // Match the corresponding return portal in the destination scene so the hero emerges smoothly from it!
    const destZone = getActiveZone();
    let owDestDist =
      game.openWorldMode && returnSubId && window.ZCR && window.ZCR.getCitySubDistrictById
        ? window.ZCR.getCitySubDistrictById(game.zoneIndex, returnSubId)
        : null;
    if (!owDestDist && game.openWorldMode && getDistrictByZoneId) {
      owDestDist = getDistrictByZoneId(game.zoneIndex);
    }
    if (owDestDist && targetLevel === 0) {
      game.verticalPortals = buildOpenWorldSidewalkPortals(owDestDist, ZONES[game.zoneIndex]);
      game.currentSubDistrictKey = getOpenWorldDistrictKey(owDestDist);
      if (game.zoneIndex === 24 && window.ZCR && window.ZCR.getYrdActiveCityKey) {
        game._lastYrdCity = window.ZCR.getYrdActiveCityKey(owDestDist.cx, owDestDist.cz, owDestDist);
      }
      spawnOpenWorldDistrictEnemies(owDestDist);
      game._returnSubDistrictId = null;
    }
    const arrivalPortal = owDestDist
      ? (game.verticalPortals || []).find((pt) => pt.dir === (vp.dir === "up" ? "down" : "up")) ||
        (game.verticalPortals && game.verticalPortals[0]) ||
        null
      : (game.verticalPortals || []).find((pt) => Math.abs(pt.x - spawnX) <= 120) ||
        (game.verticalPortals && game.verticalPortals[0]) ||
        null;
    const arriveX = arrivalPortal ? arrivalPortal.x : owDestDist ? owDestDist.cx : spawnX;
    const arriveZ = arrivalPortal ? arrivalPortal.z : owDestDist ? owDestDist.cz : 510;
    const maxDryZ = owDestDist
      ? owDestDist.oz + 684
      : destZone && destZone.hasSwimmableLake
      ? (destZone.waterZStart || (destZone.isIndoorPool ? 492 : 536)) - 18
      : Z_MAX - 16;
    const endZ = Math.min(maxDryZ, arriveZ + 28);
    const cameFromBelow = vp.dir === "up";
    const isLadderArrive = arrivalPortal ? arrivalPortal.style === "ladder" || arrivalPortal.style === "manhole" : vp.style !== "stairs";

    p.x = arriveX;
    p.z = arriveZ;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.y = cameFromBelow ? -42 : isLadderArrive ? 118 : 88;
    p.supportY = 0;
    p.onLadder = isLadderArrive;
    p.activeLadder = null;
    p.facing = 1;
    p.state = "walk";
    p._portalAlpha = 0.2;
    p._forcePortalWalk = true;
    p.ladderPassThroughTimer = 18;
    if (owDestDist) {
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, arriveX - VIEW_W * 0.5));
      game.isoCamX = arriveX;
      game.isoCamZ = arriveZ;
    } else if (destZone) {
      game.camX = Math.max(0, Math.min(destZone.width - VIEW_W, arriveX - VIEW_W * 0.45));
      game.isoCamX = arriveX;
      game.isoCamZ = Math.max(destZone.isUnderground ? 355 : 470, Math.min(destZone.isUnderground ? 730 : 610, arriveZ));
    }
    game.transitionAlpha = 1.0;
    game.zoneGateCooldown = 36;

    const arriveBanner =
      targetLevel > 0
        ? `🏢 ${destZone.shortName}`
        : targetLevel < 0
        ? `🚇 ${destZone.shortName}`
        : `🏙️ ${destZone.shortName} (1F STREET)`;
    addFloatText(arriveBanner, VIEW_W * 0.5, 194, targetLevel > 0 ? "#7dd3fc" : targetLevel < 0 ? "#fde047" : "#4ade80");

    game.mode = "portal_anim";
    syncHeaderButtonStates();
    game.portalAnim = {
      phase: "vertical_exit",
      verticalKind: cameFromBelow ? "emerge_from_below" : "emerge_from_above",
      isLadder: isLadderArrive,
      doorX: arriveX,
      startX: arriveX,
      endX: arriveX,
      startZ: arriveZ,
      endZ,
      startY: p.y,
      endY: 0,
      timer: 0,
      totalTicks: 24,
      onComplete: null
    };
  }

  function startVerticalPortalTransition(vp) {
    const p = game.player;
    if (!vp || !p) return;
    game.skillTarget = null;
    if (p.microRide && (p.microHp || 0) > 0) {
      p.parkedMicro = {
        kind: p.microRide,
        hp: p.microHp,
        maxHp: p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP),
        timer: Math.max(300, p.microTimer || 3600),
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
    }
    if (audio.sfxLadderStep) audio.sfxLadderStep();
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.supportY = 0;
    p.activeLadder = null;
    const isUp = vp.dir === "up";
    const isStairs = vp.style === "stairs";
    const vKind = isUp ? (isStairs ? "stairs_up" : "climb_up") : isStairs ? "stairs_down" : "climb_down";
    p.onLadder = !isStairs;
    p.x = isStairs && isUp ? vp.x - 42 : vp.x;
    p.z = vp.z;
    p.y = 0;
    p.facing = 1;
    p.state = "walk";

    game.mode = "portal_anim";
    syncHeaderButtonStates();
    game.portalAnim = {
      phase: "vertical_enter",
      verticalKind: vKind,
      isLadder: !isStairs,
      doorX: vp.x,
      startX: p.x,
      endX: isStairs && isUp ? vp.x + 28 : vp.x,
      startZ: vp.z,
      endZ: vp.z,
      startY: 0,
      endY: isUp ? (isStairs ? 118 : vp.topY || 168) : isStairs ? -46 : -58,
      timer: 0,
      totalTicks: 28,
      onComplete: () => enterVerticalFloorNow(vp)
    };
  }

  function completePortalAnim() {
    const pa = game.portalAnim;
    const p = game.player;
    game.portalAnim = null;
    if (p) {
      p.scale = 1;
      p._portalAlpha = 1;
      p._forcePortalWalk = false;
      p._inDoorwayThreshold = false;
      p.onLadder = false;
      p.activeLadder = null;
      p.state = "idle";
      if (pa && pa.phase === "exit") {
        p.x = pa.endX !== undefined ? pa.endX : pa.doorX;
        p.z = pa.endZ;
        if (p.isParagliding) p.y = 85;
        else if (p.isHydroflying) p.y = 44;
      } else if (pa && pa.phase === "vertical_exit") {
        p.x = pa.endX !== undefined ? pa.endX : pa.doorX;
        p.z = pa.endZ;
        p.y = 0;
        p.supportY = 0;
        p.ladderPassThroughTimer = 18;
        p.vPortalCooldown = 12;
        const az = getActiveZone();
        if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
          const safeOW = resolveOpenWorldBuildingCollision(p.x, p.z, p.x, p.z, ZONES, 24);
          p.x = safeOW.x;
          p.z = safeOW.z;
        } else {
          const safeP = pushOutOfSolidObstacles(p.x, p.z, 0, {
            includeLadders: false,
            maxZ: az && az.hasSwimmableLake ? (az.waterZStart || 536) - 10 : Z_MAX
          });
          p.x = safeP.x;
          p.z = safeP.z;
        }
      }
    }
    if (pa && pa.phase === "enter") {
      game.transitionAlpha = 0;
    }
    if (pa && (pa.phase === "exit" || pa.phase === "vertical_exit")) {
      game.transitionAlpha = 0;
      game.mode = "street";
      syncHeaderButtonStates();
    }
    if (pa && typeof pa.onComplete === "function") {
      pa.onComplete();
    }
  }

  function updatePortalAnim() {
    const pa = game.portalAnim;
    const p = game.player;
    if (!pa || !p) {
      game.mode = "street";
      return;
    }
    pa.timer++;
    if (pa.timer % 7 === 3 && audio.sfxLadderStep) {
      audio.sfxLadderStep();
    }
    if ((pa.phase === "enter" || pa.phase === "exit") && pa.timer === Math.round(pa.totalTicks * 0.80) && audio.sfxSlideDoor) {
      audio.sfxSlideDoor(false);
    }

    const u = Math.max(0, Math.min(1, pa.timer / pa.totalTicks));
    p._forcePortalWalk = true;
    p.state = "walk";

    if (pa.phase === "vertical_enter") {
      p._inDoorwayThreshold = false;
      p.onLadder = Boolean(pa.isLadder);
      p.x = pa.startX + (pa.endX - pa.startX) * u;
      p.z = pa.startZ;
      p.y = pa.startY + (pa.endY - pa.startY) * u;
      p.scale = pa.verticalKind === "stairs_down" || pa.verticalKind === "climb_down" ? 1 - u * 0.16 : 1;
      p._portalAlpha = u > 0.72 ? Math.max(0, 1 - (u - 0.72) / 0.28) : 1;
      game.transitionAlpha = Math.max(game.transitionAlpha || 0, u > 0.65 ? (u - 0.65) * 2.1 : 0);
    } else if (pa.phase === "vertical_exit") {
      p._inDoorwayThreshold = false;
      const moveU = Math.min(1, u / 0.78);
      const stepOutU = Math.max(0, (u - 0.72) / 0.28);
      p.onLadder = Boolean(pa.isLadder && u < 0.72);
      p.x = pa.endX;
      p.z = pa.startZ + (pa.endZ - pa.startZ) * stepOutU;
      p.y = pa.startY + (pa.endY - pa.startY) * moveU;
      p.scale = 0.86 + u * 0.14;
      p._portalAlpha = u < 0.24 ? Math.max(0.2, u / 0.24) : 1;
      if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.06);
    } else if (pa.phase === "enter") {
      p._inDoorwayThreshold = true;
      const walkU = Math.max(0, Math.min(1, (u - 0.10) / 0.72));
      const dx = pa.doorX - pa.startX;
      const dz = pa.endZ - pa.startZ;
      if (Math.abs(dx) > 6 && walkU < 0.42) {
        // Stage 1: Walk cleanly along concourse/sidewalk to center of open sliding glass doorway
        const s1 = walkU / 0.42;
        p.facing = getScreenFacingForDelta(dx, 0, p.facing);
        p.vx = Math.sign(dx) * 3.0;
        p.vz = 0;
        p.x = pa.startX + dx * s1;
        p.z = pa.startZ;
        p.scale = 1;
      } else {
        // Stage 2: Turn directly into the open glass doorway (-Z) and walk smoothly straight inside!
        const s2 = Math.abs(dx) > 6 ? (walkU - 0.42) / 0.58 : walkU;
        p.facing = getScreenFacingForDelta(0, dz, -1);
        p.vx = 0;
        p.vz = Math.sign(dz || -1) * 3.4;
        p.x = pa.doorX;
        p.z = pa.startZ + dz * s2;
        p.scale = 1 - s2 * 0.14;
      }
      p._portalAlpha = walkU > 0.76 ? Math.max(0, 1 - (walkU - 0.76) / 0.24) : 1;
      game.transitionAlpha = Math.max(game.transitionAlpha || 0, u > 0.62 ? Math.min(1, (u - 0.62) / 0.36) : 0);
    } else {
      p._inDoorwayThreshold = true;
      const walkU = Math.max(0, Math.min(1, (u - 0.14) / 0.72));
      const exStart = typeof pa.startX === "number" ? pa.startX : pa.doorX;
      const exEnd = typeof pa.endX === "number" ? pa.endX : pa.doorX;
      p.facing = getScreenFacingForDelta(exEnd - exStart, pa.endZ - pa.startZ, 1);
      p.x = exStart + (exEnd - exStart) * walkU;
      p.z = pa.startZ + (pa.endZ - pa.startZ) * walkU;
      p.scale = 0.76 + walkU * 0.24;
      p._portalAlpha = walkU < 0.22 ? walkU / 0.22 : 1;
      game.transitionAlpha = Math.max(0, 1 - u * 1.85);
      if (walkU > 0.75) {
        p._inDoorwayThreshold = false;
      }
    }

    if (
      pa.timer >= pa.totalTicks ||
      (pa.timer >= 6 && (justPressed["Space"] || justPressed["Enter"] || justPressed["KeyJ"] || justPressed["Escape"]))
    ) {
      completePortalAnim();
    }
  }

  // --- UNIFIED CONSISTENT 3-PHASE SCENE TRANSITION SYSTEM (City Archway Gates / Special Ops Deploy / Bailout!) ---
  function startSceneTransition(opts) {
    if (!opts || typeof opts.targetZoneId !== "number" || !ZONES[opts.targetZoneId]) return false;
    if (game.mode === "scene_transition" && game.sceneTransition) return false;
    const p = game.player;
    const curZone = getActiveZone();
    const targetZone = ZONES[opts.targetZoneId];
    const subDistObj = opts.subDistrict || null;
    const previewDest =
      (opts.verticalLevel || 0) && buildSubLevelZone
        ? buildSubLevelZone(targetZone, opts.verticalLevel, subDistObj)
        : targetZone;
    const kind = opts.kind || "deploy";
    const isGate = kind === "gate_right" || kind === "gate_left";
    if (p) {
      p.vx = 0;
      p.vz = 0;
      p.vy = 0;
      if (kind === "gate_right") p.facing = 1;
      else if (kind === "gate_left") p.facing = -1;
    }
    game.skillTarget = null;
    if (audio && audio.sfxDoor) audio.sfxDoor();
    game.mode = "scene_transition";
    syncHeaderButtonStates();
    game.sceneTransition = {
      phase: "out", // "out" -> "hold" (swaps zone at full black) -> "in" (hero emerges cleanly out of arrival gate)
      timer: 0,
      outTicks: isGate ? 20 : 16,
      holdTicks: 10,
      inTicks: isGate ? 22 : 18,
      kind,
      targetZoneId: opts.targetZoneId,
      subDistrict: subDistObj,
      verticalLevel: opts.verticalLevel || 0,
      speakArrival: Boolean(opts.speakArrival),
      spawnX: typeof opts.spawnX === "number" ? opts.spawnX : 180,
      startX: p ? p.x : 180,
      startZ: p ? p.z : 556,
      exitGoalX:
        kind === "gate_right" && curZone
          ? curZone.width - 18
          : kind === "gate_left"
          ? 18
          : p
          ? p.x
          : 180,
      arriveStartX: 180,
      arriveEndX: 180,
      destZone: previewDest || targetZone,
      loaded: false
    };
    return true;
  }

  function updateSceneTransition() {
    const st = game.sceneTransition;
    const p = game.player;
    if (!st || !p) {
      game.sceneTransition = null;
      game.transitionAlpha = 0;
      game.mode = "street";
      syncHeaderButtonStates();
      return;
    }
    const isGate = st.kind === "gate_right" || st.kind === "gate_left";
    st.timer++;

    if (st.phase === "out") {
      const u = Math.max(0, Math.min(1, st.timer / st.outTicks));
      game.transitionAlpha = u * u * (3 - 2 * u);
      if (isGate) {
        p.state = "walk";
        p._forcePortalWalk = true;
        p.x = st.startX + (st.exitGoalX - st.startX) * u;
        p._portalAlpha = u > 0.55 ? Math.max(0, 1 - (u - 0.55) / 0.45) : 1;
        if (st.timer % 7 === 3 && audio.sfxLadderStep) audio.sfxLadderStep();
      }
      if (st.timer >= st.outTicks) {
        st.phase = "hold";
        st.timer = 0;
        game.transitionAlpha = 1.0;
        if (!st.loaded) {
          st.loaded = true;
          const vLvl = st.verticalLevel || 0;
          const baseDest = ZONES[st.targetZoneId];
          const destSub = st.subDistrict || null;
          const destZ = vLvl && buildSubLevelZone ? buildSubLevelZone(baseDest, vLvl, destSub) : baseDest;
          const finalSpawnX =
            st.kind === "gate_right"
              ? 175
              : st.kind === "gate_left"
              ? Math.max(175, destZ.width - 175)
              : st.spawnX;
          st.arriveStartX =
            st.kind === "gate_right"
              ? 62
              : st.kind === "gate_left"
              ? Math.max(62, destZ.width - 62)
              : finalSpawnX;
          st.arriveEndX = finalSpawnX;
          if (vLvl !== 0 && destSub) {
            const resolvedSubId = (destSub.subDistrict && destSub.subDistrict.id) || destSub.id || null;
            if (resolvedSubId) game._returnSubDistrictId = resolvedSubId;
          }
          loadZone(st.targetZoneId, finalSpawnX, st.speakArrival, vLvl, destSub);
          game.transitionAlpha = 1.0;
          game.zoneGateCooldown = 55;
          if (!game.openWorldMode || isSpecialArenaOpenWorld()) {
            p.x = st.arriveStartX;
            if (st.kind === "gate_right") p.facing = 1;
            else if (st.kind === "gate_left") p.facing = -1;
            p.z = Math.max(getWorldMinZ() + 24, Math.min(getWorldMaxZ() - 24, st.startZ));
            if (destZ && destZ.hasSwimmableLake) {
              const maxDry = (destZ.waterZStart || (destZ.isIndoorPool ? 492 : 536)) - 22;
              p.z = Math.min(p.z, maxDry);
            }
            game.camX = Math.max(0, Math.min(Math.max(0, destZ.width - VIEW_W), p.x - VIEW_W * 0.46));
            game.isoCamX = Math.max(160, Math.min(destZ.width - 160, p.x));
            game.isoCamZ = Math.max(destZ && destZ.isUnderground ? 355 : 470, Math.min(destZ && destZ.isUnderground ? 730 : 615, p.z - 16));
          }
        }
      }
    } else if (st.phase === "hold") {
      game.transitionAlpha = 1.0;
      if (st.timer >= st.holdTicks) {
        st.phase = "in";
        st.timer = 0;
      }
    } else if (st.phase === "in") {
      const u = Math.max(0, Math.min(1, st.timer / st.inTicks));
      game.transitionAlpha = Math.max(0, 1 - u * u * (3 - 2 * u));
      if (isGate) {
        p.state = "walk";
        p._forcePortalWalk = true;
        p.x = st.arriveStartX + (st.arriveEndX - st.arriveStartX) * u;
        p._portalAlpha = Math.min(1, 0.25 + u * 1.25);
        const az = getActiveZone();
        const tIsoX = Math.max(160, Math.min(az.width - 160, p.x));
        game.isoCamX += (tIsoX - game.isoCamX) * 0.22;
        if (st.timer % 7 === 3 && audio.sfxLadderStep) audio.sfxLadderStep();
      } else {
        p._portalAlpha = 1;
      }
      if (st.timer >= st.inTicks) {
        if (!game.openWorldMode || isSpecialArenaOpenWorld()) p.x = st.arriveEndX;
        p._portalAlpha = 1;
        p._forcePortalWalk = false;
        p.state = "idle";
        game.transitionAlpha = 0;
        game.sceneTransition = null;
        game.mode = "street";
        syncHeaderButtonStates();
      }
    }
  }

  function drawSceneTransitionCard(ctx, st, time) {
    if (!st || !st.destZone) return;
    const alpha = Math.max(0, Math.min(1, game.transitionAlpha || 0));
    if (alpha <= 0.18) return;
    const cardAlpha = Math.max(0, Math.min(1, (alpha - 0.18) / 0.65));
    const dz = st.destZone;
    const dName = getZoneShortName ? getZoneShortName(dz) : dz.shortName;
    const dSub = getZoneSubtitle ? getZoneSubtitle(dz) : dz.subtitle || "";
    const prefix = locText(
      st.kind === "deploy"
        ? { en: "DEPLOYING TO OPERATION", de: "EINSATZ STARTET", zh: "正在部署至战区" }
        : { en: "ENTERING DISTRICT", de: "BETRETE GEBIET", zh: "正在进入区域" }
    );
    ctx.save();
    ctx.globalAlpha = cardAlpha;
    const cw = 640;
    const ch = 128;
    const cx = (VIEW_W - cw) * 0.5;
    const cy = (VIEW_H - ch) * 0.5;
    drawRoundedBox(ctx, cx, cy, cw, ch, 12, "rgba(12, 16, 26, 0.94)", "#ca8a04", 2.4);
    ctx.strokeStyle = "rgba(250, 204, 21, 0.45)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx + 42, cy + 40);
    ctx.lineTo(cx + cw - 42, cy + 40);
    ctx.stroke();

    const cCode = getZoneCantonCode ? getZoneCantonCode(dz) : null;
    if (cCode && drawCantonFlag) drawCantonFlag(ctx, cCode, cx + 22, cy + 48, 30);
    else if (window.ZCR.drawCountryFlag && window.ZCR.getZoneCountryCode) {
      window.ZCR.drawCountryFlag(ctx, window.ZCR.getZoneCountryCode(dz), cx + 22, cy + 48, 30);
    }

    drawCrispText(ctx, `✦  ${prefix}  ✦`, VIEW_W * 0.5, cy + 28, {
      size: 12.5,
      align: "center",
      family: FONT_MONO,
      color: "#fde047",
      outline: null
    });
    drawCrispText(ctx, `${dName}  •  ${dz.city}`, VIEW_W * 0.5, cy + 72, {
      size: 22,
      align: "center",
      color: "#ffffff"
    });
    drawCrispText(ctx, dSub.slice(0, 76), VIEW_W * 0.5, cy + 104, {
      size: 12,
      align: "center",
      color: "#cbd5e1",
      outline: null
    });
    ctx.restore();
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
    const destZone = ZONES[er.targetZoneId];
    const destElev = (destZone.elevators || []).find((el) => Math.abs(el.x - spawnX) <= 220) || (destZone.elevators || [])[0];
    if (destElev) {
      startPortalExit("elevator", destElev.x, 552, () => {
        addBubble(`ARRIVED ON FLOOR ${er.toFloor}!`, game.player, 65);
      });
    } else {
      game.mode = "street";
      addBubble(`ARRIVED ON FLOOR ${er.toFloor}!`, game.player, 65);
    }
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

  // --- STATION-SPECIFIC, CONTEXT-AWARE TRANSPORT BOARD (ONLY REACHABLE DESTINATIONS!) ---
  function getZonesInSelectedGroup() {
    const reachableGroups = getReachableCityGroups(game.zoneIndex, game.transitState.stationMode);
    if (reachableGroups.length === 0) return [];
    const group = reachableGroups[Math.min(game.transitState.cityTab || 0, reachableGroups.length - 1)];
    return group ? group.zones : [];
  }

  function syncValidTransitMode() {
    const ts = game.transitState;
    const reachableGroups = getReachableCityGroups(game.zoneIndex, ts.stationMode);
    const activeGroup = reachableGroups.length > 0 ? reachableGroups[Math.min(ts.cityTab || 0, reachableGroups.length - 1)] : null;
    const cityZones = activeGroup ? activeGroup.zones : [];
    if (cityZones.length === 0) return;
    const targetZ = cityZones[Math.min(ts.zoneRow, cityZones.length - 1)];
    if (!targetZ) return;
    const vModes = targetZ.shDistrictId
      ? activeGroup && activeGroup.forcedMode
        ? [activeGroup.forcedMode]
        : ts.stationMode === "bus" || ts.stationMode === "yrd_coach"
        ? ["bus"]
        : ["sbb", "bus", "taxi"]
      : getStationFilteredModes(game.zoneIndex, targetZ.id, ts.stationMode);
    if (vModes.length > 0 && !vModes.includes(ts.selectedMode)) {
      ts.selectedMode = vModes[0];
    }
  }

  function openTransitBoard(defaultMode = "sbb", targetZoneOverride = null, stationMode = null, portalType = null) {
    audio.sfxDoor();
    game.skillTarget = null;
    game.hitstopTimer = 0;
    syncHeaderButtonStates();

    const activeStationMode = stationMode || null;
    const reachableGroups = getReachableCityGroups(game.zoneIndex, activeStationMode);

    // Smart auto-focus: Inside Multi-District Metro/Airport boards ALWAYS open right onto Tab 0 (Local Metro OR Flights)!
    // Elsewhere, focus the current Tracked Mission (Special Ops OR Campaign Ch.1-7) IF reachable!
    const hasCityMetroOrFlightTab = Boolean(
      reachableGroups.length > 0 &&
        (reachableGroups[0].id === "shanghai_metro" || reachableGroups[0].isCityMetroGroup || activeStationMode === "flight")
    );
    let focusZoneId = targetZoneOverride;
    if (focusZoneId === null && !hasCityMetroOrFlightTab && getMissionTargetZoneForTransit) {
      focusZoneId = getMissionTargetZoneForTransit(game.story, game.player, game.zoneIndex, game.completedCantons);
    }

    let cityTab = 0;
    let zoneRow = 0;
    if (game.zoneIndex === 24 && reachableGroups.length > 1 && reachableGroups[0] && reachableGroups[0].id === "shanghai_metro" && game.player && getExactCityCellAt) {
      const curYrd = getExactCityCellAt(game.player.x, game.player.z);
      const curReg = curYrd && curYrd.subDistrict ? curYrd.subDistrict.metroRegion || "SH" : "SH";
      const matchIdx = reachableGroups.findIndex((g) => g.metroRegion === curReg);
      if (matchIdx >= 0) cityTab = matchIdx;
    }
    if (focusZoneId !== null) {
      for (let gIdx = 0; gIdx < reachableGroups.length; gIdx++) {
        const rIdx = reachableGroups[gIdx].zones.findIndex((z) => z.id === focusZoneId && !z.shDistrictId);
        if (rIdx >= 0) {
          cityTab = gIdx;
          zoneRow = rIdx;
          break;
        }
      }
    }

    game.mode = "transit_menu";
    game.transitState = {
      cityTab,
      zoneRow,
      selectedMode: defaultMode,
      stationMode: activeStationMode,
      portalType: portalType || null,
      message: ""
    };
    syncValidTransitMode();
  }

  function closeTransitBoard() {
    const p = game.player;
    const zone = ZONES[game.zoneIndex];
    const ts = game.transitState;
    if (ts && (ts.stationMode === "publibike" || ts.stationMode === "escooter")) {
      game.mode = "street";
      audio.sfxCursor();
      return;
    }
    if (game.openWorldMode && p && ts && (ts.portalType === "station" || ts.portalType === "metro" || ts.portalType === "bus_bay")) {
      startPortalExit(ts.portalType, p.x, null);
      return;
    }
    let exitStop = null;
    if (zone && zone.transitStops && zone.transitStops.length > 0 && p) {
      exitStop = zone.transitStops.reduce((best, st) =>
        !best || Math.abs(st.x - p.x) < Math.abs(best.x - p.x) ? st : best
      , null);
      if (exitStop && Math.abs(exitStop.x - p.x) > 160) exitStop = null;
    }
    if (exitStop) {
      startPortalExit("station", exitStop.x, zone.hasSwimmableLake ? 545 : 554);
    } else {
      game.mode = "street";
      audio.sfxCursor();
    }
  }

  function rollSwisslosTicket(ticketType) {
    const r = Math.random();
    if (ticketType === "euromillions") {
      // Swisslos EuroMillions Super-Draw — Cost CHF 100, Win up to CHF 100,000 for Mega Robots!
      const balls = [7, 14, 23, 38, 44, 9];
      if (r < 0.06) {
        return { type: "lotto", prize: 100000, balls, detail: "💎 EUROMILLIONS CHF 100,000 SUPER-JACKPOT!! BUY COLOSSUS MECH!!" };
      }
      if (r < 0.18) {
        return { type: "lotto", prize: 15000, balls, detail: "💎 EUROMILLIONS 2ND PRIZE — +CHF 15,000!!" };
      }
      if (r < 0.38) {
        return { type: "lotto", prize: 5000, balls, detail: "💎 EUROMILLIONS 3RD PRIZE — +CHF 5,000 (ROBOT FUND)!" };
      }
      if (r < 0.65) {
        return { type: "lotto", prize: 1200, balls, detail: "💎 EUROMILLIONS WIN — +CHF 1,200 (DRONE FUND)!" };
      }
      return { type: "lotto", prize: 0, balls, detail: "No EuroMillions match this draw — try again!" };
    }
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
      ts.message = `Need ${fmtCash(10, null, { prettyPrice: true })} for a lucky scratch card!`;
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
        ? `🍀 LUCKY WIN! [${res.symbols.join(" | ")}] -> ${fmtCash(res.prize, null, { signed: true })}!!`
        : `🍀 LUCKY SCRATCH: [${res.symbols.join(" | ")}] — No win (Press [L] to scratch again!)`;
  }

  function startTransitJourney(destZoneId, chosenMode, opts = {}) {
    const p = game.player;
    const isMysteryRandom = Boolean(opts && opts.isMysteryRandom);
    const rInfo = getRouteTransportInfo(game.zoneIndex, destZoneId);

    if (rInfo.validModes.length === 0 && !isMysteryRandom) {
      if (game.mode === "transit_menu") {
        game.transitState.message = rInfo.blockedReason || "Transfer required!";
      } else {
        addBubble(rInfo.blockedReason || "TRANSFER REQUIRED!", p, 85);
      }
      audio.sfxError();
      return;
    }

    const actualMode =
      rInfo.validModes.includes(chosenMode)
        ? chosenMode
        : isMysteryRandom && chosenMode && TRANSIT_MODES[chosenMode]
        ? chosenMode
        : rInfo.validModes[0] || "flight";
    const normalFare = computeSwissFare(game.zoneIndex, destZoneId, actualMode, p);
    const fare = isMysteryRandom
      ? Math.min(normalFare, Math.min(18, Math.max(0, p.chf)))
      : normalFare;

    if (!isMysteryRandom && p.chf < fare) {
      const fStr = fmtCash(fare, null, { prettyPrice: true });
      if (game.mode === "transit_menu") {
        game.transitState.message = `Need ${fStr} for ${TRANSIT_MODES[actualMode].name}! Defeat enemies or complete missions.`;
      } else {
        addBubble(`NEED ${fStr}!`, p, 80);
      }
      audio.sfxError();
      return;
    }

    p.chf = Math.max(0, p.chf - fare);
    recordCountryMissionProgress(ZONES[game.zoneIndex], "explore");

    const lineDetails = getLineRouteDetails(game.zoneIndex, destZoneId, actualMode);
    const fareDisp = fmtCash(fare, null, { prettyPrice: true });

    let receipt = "";
    if (isMysteryRandom) {
      receipt = fare === 0 ? "🎲 MYSTERY NEW DESTINATION: FREE" : `🎲 MYSTERY NEW PASS: ${fareDisp}`;
    } else if (actualMode === "rega") {
      receipt = `🚁 REGA 1414 AIRLIFT: ${fareDisp}`;
    } else if (actualMode === "united" || actualMode === "flight") {
      receipt = `${lineDetails.airlineName || "BOARDING PASS"}: ${fareDisp}`;
    } else if (actualMode === "tgv") {
      receipt = `${lineDetails.lineBadge || "HIGH-SPEED RAIL"}: ${fareDisp}`;
    } else if (actualMode === "publibike") {
      receipt = `🚲 PUBLIBIKE SHORT RENTAL (${rInfo.roadKm} KM): ${fareDisp}`;
    } else if (actualMode === "escooter") {
      receipt = `🛴 E-SCOOTER (${rInfo.roadKm} KM): ${fareDisp}`;
    } else if (actualMode === "mobility") {
      receipt = `MOBILITY CAR (${rInfo.roadKm} KM): ${fareDisp}`;
    } else if (actualMode === "taxi") {
      receipt = `TAXI METER (${rInfo.roadKm} KM): ${fareDisp}`;
    } else {
      receipt = fare === 0 ? "FREE TRANSIT" : `TICKET PAID: ${fareDisp}`;
    }

    // ✈️ CINEMATIC 4-PHASE OPEN-WORLD COMMERCIAL AIR FLIGHT (3D Runway Takeoff + Departure Sound -> Zoom-Out to World Map Great-Circle Path -> 3D Approach, Touchdown Sound & Zoom-In!)
    const isAirFlightMode = actualMode === "flight" || actualMode === "united";
    const allowOpenWorldAirFlight = Boolean(
      isAirFlightMode &&
        (!isMysteryRandom ||
          (game.transitState && (game.transitState.stationMode === "flight" || game.transitState.stationMode === "united"))) &&
        drawOpenWorldGlobalFlightMap &&
        sampleGreatCircleRoute &&
        getZoneGeoCoord
    );
    if (allowOpenWorldAirFlight) {
      const fromGeo = getZoneGeoCoord(game.zoneIndex, ZONES);
      const toGeo = getZoneGeoCoord(destZoneId, ZONES);
      const routePts = sampleGreatCircleRoute(fromGeo, toGeo, 72);
      const distanceKm = computeGeoDistanceKm ? computeGeoDistanceKm(fromGeo.lat, fromGeo.lon, toGeo.lat, toGeo.lon) : 1800;
      const curAirDist =
        (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) ||
        (getDistrictByZoneId && getDistrictByZoneId(game.zoneIndex));
      const onAirportRunway = Boolean(
        curAirDist && isAirportDistrictCell && isAirportDistrictCell(curAirDist, ZONES[curAirDist.zoneId])
      );
      const rwyStartX = onAirportRunway ? curAirDist.ox + 190 : curAirDist ? curAirDist.cx - 210 : p.x;
      const rwyStartZ = onAirportRunway ? curAirDist.oz + 872 : curAirDist ? curAirDist.cz : p.z;
      const rwyEndX = rwyStartX + 1480;

      // Clear any active street vehicles/rentals before boarding the commercial airliner
      game.openWorldExpressRide = null;
      game.openWorldRegaFlight = null;
      game.selfDriveNav = null;
      p.ridingTramId = null;
      p.inMobilityCar = false;
      p.parkedMobility = null;
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
      p.parkedMicro = null;
      p.hiddenInTram = true;
      p.y = 0;
      p.vx = 0;
      p.vz = 0;
      p.vy = 0;

      const cruiseTicks = Math.max(150, Math.min(235, Math.round(135 + distanceKm * 0.0085)));
      game.openWorldAirFlight = {
        phase: "takeoff",
        phaseTick: 0,
        takeoffTicks: 92,
        cruiseTicks,
        landTicks: 102,
        fromZoneId: game.zoneIndex,
        targetZoneId: destZoneId,
        mode: actualMode,
        airlineKey: lineDetails.airlineKey || (actualMode === "united" ? "united" : null),
        flightNo: lineDetails.lineBadge || (actualMode === "united" ? "UA 044" : "LX 142"),
        fromGeo,
        toGeo,
        routePts,
        distanceKm,
        receiptText: receipt,
        x: rwyStartX,
        z: rwyStartZ,
        startX: rwyStartX,
        startZ: rwyStartZ,
        runwayEndX: rwyEndX,
        approachStartX: 0,
        touchdownX: 0,
        stopX: 0,
        landZ: 0,
        targetFinalZoom: 0.72,
        altY: 0,
        pitch: 0,
        facing: 1,
        engineThrust: true,
        touchdownFlash: 0,
        touchdownPlayed: false,
        worldMapAlpha: 0,
        cruiseProgress: 0,
        arrived: false
      };
      game.cameraZoom = 0.72;
      game.isoCamX = rwyStartX + 160;
      game.isoCamZ = rwyStartZ - 36;
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));
      game.mode = "street";
      syncHeaderButtonStates();
      if (audio.sfxPlaneTakeoff) audio.sfxPlaneTakeoff();
      else audio.sfxJetTakeoff();
      audio.playMusic("transit");
      addFloatText(
        `🛫 ${game.openWorldAirFlight.flightNo} • ${fromGeo.iata} ➔ ${toGeo.iata} (${distanceKm.toLocaleString()} KM) • [SPACE] FAST LAND`,
        VIEW_W / 2,
        158,
        "#fde047"
      );
      return;
    }

    // Resolve Host Swiss Open-World City for ALL 10 Swiss Interior/Special Arenas so VBZ Tram 11 (Hallenbad 33),
    // SBB, PostAuto, Rega 1414, Mobility & PubliBike run 100% LIVE on the unified Switzerland Open-World Map!
    const owFromZoneId = (getSwissOpenWorldHostZone && getSwissOpenWorldHostZone(game.zoneIndex)) || game.zoneIndex;
    const owDestZoneId = (getSwissOpenWorldHostZone && getSwissOpenWorldHostZone(destZoneId)) || destZoneId;
    const fromIsSpecialArena = Boolean(isSpecialArenaZone && isSpecialArenaZone(game.zoneIndex));
    const destIsSpecialArena = Boolean(isSpecialArenaZone && isSpecialArenaZone(destZoneId));

    // Smooth building-door portal transition when moving between an Interior/Special Arena and its own Host Swiss City (e.g. Hallenbad 33 <-> Oerlikon 31, Kriens 7 <-> Titlis 8 / First 9)!
    if (
      !isMysteryRandom &&
      owFromZoneId === owDestZoneId &&
      game.zoneIndex !== destZoneId &&
      (fromIsSpecialArena || destIsSpecialArena)
    ) {
      enterOrExitSpecialArenaSmoothly(destZoneId);
      return;
    }

    const prepareSwissHostOpenWorldForTransit = () => {
      if (!fromIsSpecialArena || !setOpenWorldRegionForZone || !getDistrictByZoneId) return;
      const hostDist = getDistrictByZoneId(owFromZoneId);
      if (!hostDist) return;
      setOpenWorldRegionForZone(owFromZoneId);
      game.openWorldRegion = getOpenWorldRegion ? getOpenWorldRegion() : "switzerland";
      game.openWorldMode = true;
      game.zoneIndex = owFromZoneId;
      game.activeZoneObj = ZONES[owFromZoneId];
      game.openWorldTrams = createOpenWorldTrams ? createOpenWorldTrams(game.openWorldRegion) : [];
      p.x = hostDist.cx;
      p.z = hostDist.cz;
      p.y = 0;
      p.inWater = false;
      p.inFighterJet = false;
      p.inTank = false;
      p.onSkis = false;
      game.isoCamX = p.x;
      game.isoCamZ = p.z;
      game.cameraZoom = 1.0;
    };

    // 🚄 CINEMATIC 4-PHASE OPEN-WORLD CROSS-BORDER EXPRESS RAIL (e.g. Zürich HB -> Milan, Paris, Munich, Vienna, Berlin, London, Toronto -> Vancouver!)
    // Live 3D Station Departure + Rail Audio -> Moderate Zoom-Out (1.0x -> 0.42x) -> Continental/World Rail Map with Animated Train & Stops -> Live 3D Station Arrival & Zoom-In (0.42x -> 1.0x)!
    const isCrossRegionRailMode = Boolean(
      ["sbb", "tgv", "euro_rail", "via_rail"].includes(actualMode) &&
        !isMysteryRandom &&
        (!sameOpenWorldRegion || !sameOpenWorldRegion(owFromZoneId, owDestZoneId)) &&
        drawOpenWorldGlobalRailMap &&
        sampleRailRoutePoints &&
        getZoneGeoCoord
    );
    if (isCrossRegionRailMode) {
      prepareSwissHostOpenWorldForTransit();
      const fromGeo = getZoneGeoCoord(owFromZoneId, ZONES);
      const toGeo = getZoneGeoCoord(owDestZoneId, ZONES);
      const routePts = sampleRailRoutePoints(fromGeo, toGeo, 64);
      const distanceKm = computeGeoDistanceKm ? computeGeoDistanceKm(fromGeo.lat, fromGeo.lon, toGeo.lat, toGeo.lon) : 260;
      const liv = getRailOperatorLivery ? getRailOperatorLivery(actualMode, lineDetails.lineBadge, toGeo.country) : { name: "EXPRESS RAIL", body: "#f8fafc", roof: "#dc2626", stripe: "#dc2626", badge: "#dc2626", speedKmh: 250 };
      const curRailDist =
        (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) ||
        (getDistrictByZoneId && getDistrictByZoneId(owFromZoneId));
      const startTrackX = curRailDist ? curRailDist.ox + (OPEN_WORLD_STATION_OX || 976) : p.x;
      const startTrackZ = curRailDist ? curRailDist.oz + (OPEN_WORLD_LANE_EW && OPEN_WORLD_LANE_EW.trainE ? OPEN_WORLD_LANE_EW.trainE : 34) : p.z;

      game.openWorldExpressRide = null;
      game.openWorldRegaFlight = null;
      game.openWorldAirFlight = null;
      game.selfDriveNav = null;
      p.ridingTramId = null;
      p.inMobilityCar = false;
      p.parkedMobility = null;
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
      p.parkedMicro = null;
      p.hiddenInTram = true;
      p.y = 0;
      p.vx = 0;
      p.vz = 0;
      p.vy = 0;

      const trainObj = {
        id: "ow_cross_border_rail",
        kind: "train",
        agency: liv.name,
        network: actualMode === "tgv" ? "TGV" : actualMode === "via_rail" ? "VIA" : "EC",
        lineNum: actualMode === "tgv" ? "TGV" : actualMode === "via_rail" ? "VIA" : "EC",
        name: lineDetails.lineBadge || liv.name,
        livery: liv.body,
        liveryDark: liv.roof,
        upper: liv.body,
        stripe: liv.stripe,
        zvvBadge: liv.badge,
        axis: "x",
        dir: 1,
        x: startTrackX,
        z: startTrackZ,
        speed: 9.5,
        doorsOpen: false
      };

      const cruiseTicks = Math.max(135, Math.min(210, Math.round(125 + distanceKm * 0.025)));
      game.openWorldRailTrip = {
        phase: "depart",
        phaseTick: 0,
        departTicks: 82,
        cruiseTicks,
        arriveTicks: 86,
        fromZoneId: owFromZoneId,
        targetZoneId: owDestZoneId,
        finalSpecialZoneId: destIsSpecialArena ? destZoneId : null,
        mode: actualMode,
        lineBadge: lineDetails.lineBadge || liv.name,
        stops: lineDetails.stops || [fromGeo.name, toGeo.name],
        livery: liv,
        fromGeo,
        toGeo,
        routePts,
        distanceKm,
        receiptText: receipt,
        startTrackX,
        startTrackZ,
        departEndX: startTrackX + 1240,
        arriveStartX: 0,
        arriveStopX: 0,
        arriveTrackZ: 34,
        trainObj,
        worldMapAlpha: 0,
        cruiseProgress: 0,
        arrived: false
      };
      game.cameraZoom = 1.0;
      game.isoCamX = startTrackX;
      game.isoCamZ = startTrackZ + 70;
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));
      game.mode = "street";
      syncHeaderButtonStates();
      if (audio.sfxCrossBorderTrainDepart) audio.sfxCrossBorderTrainDepart(actualMode);
      else audio.sfxTrainWhistle();
      audio.playMusic("transit");
      addFloatText(
        `🚄 ${game.openWorldRailTrip.lineBadge} • ${fromGeo.name} ➔ ${toGeo.name} (${distanceKm.toLocaleString()} KM) • [SPACE] FAST ARRIVE`,
        VIEW_W / 2,
        158,
        "#fde047"
      );
      return;
    }

    // 🚁 LIVE 3D REGA 1414 SWISS AIR-RESCUE HELICOPTER FLIGHT DIRECTLY OVER THE OPEN-WORLD SWITZERLAND MAP!
    if (
      actualMode === "rega" &&
      game.openWorldMode &&
      !isMysteryRandom &&
      sameOpenWorldRegion &&
      sameOpenWorldRegion(owFromZoneId, owDestZoneId) &&
      getDistrictByZoneId
    ) {
      prepareSwissHostOpenWorldForTransit();
      const curDist = getDistrictByZoneId(owFromZoneId) || (getDistrictAt && getDistrictAt(p.x, p.z));
      const destDist = getDistrictByZoneId(owDestZoneId);
      if (curDist && destDist) {
        const startX = p.x;
        const startZ = p.z;
        const targetX = destDist.cx;
        const targetZ = destDist.cz;
        const totalDist = Math.max(320, Math.hypot(targetX - startX, targetZ - startZ));
        const dxN = (targetX - startX) / totalDist;
        const dzN = (targetZ - startZ) / totalDist;
        game.openWorldExpressRide = null;
        p.ridingTramId = null;
        p.hiddenInTram = true;
        p.y = 0;
        p.vx = 0;
        p.vz = 0;
        p.vy = 0;
        game.isoCamX = startX;
        game.isoCamZ = startZ;
        game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, startX - VIEW_W * 0.5));
        game.openWorldRegaFlight = {
          fromZoneId: owFromZoneId,
          targetZoneId: owDestZoneId,
          finalSpecialZoneId: destIsSpecialArena ? destZoneId : null,
          startX,
          startZ,
          x: startX,
          z: startZ,
          altY: 0,
          targetX,
          targetZ,
          headingX: dxN,
          headingZ: dzN,
          routeDist: totalDist,
          traveledDist: 0,
          targetCruiseZoom: totalDist >= 3200 ? 0.42 : 0.52,
          fareToBill: 0,
          arrived: false
        };
        game.mode = "street";
        if (audio && audio.sfxHelicopter) audio.sfxHelicopter();
        else if (audio && audio.sfxWind) audio.sfxWind();
        const destZ = ZONES[destZoneId];
        const destLbl = destZ ? (getZoneShortName ? getZoneShortName(destZ) : destZ.shortName) : "SWITZERLAND";
        addFloatText(
          locText({
            en: `🚁 REGA 1414 LIFTOFF ➔ ${destLbl}! ([SPACE] SKIP)`,
            de: `🚁 REGA 1414 START ➔ ${destLbl}! ([LEERTASTE] WEITER)`,
            zh: `🚁 瑞士瑞嘉 1414 直升机起飞 ➔ ${destLbl}！（[空格] 直达）`
          }),
          VIEW_W / 2,
          170,
          "#fde047"
        );
        return;
      }
    }

    // 🚗🚲🛴 SELF-DRIVEN RENTALS (SWISS MOBILITY/PUBLIBIKE + BAY AREA ZIPCAR/EV SHARE/BAY WHEELS/GBIKE)!
    if (
      ["mobility", "publibike", "escooter"].includes(actualMode) &&
      game.openWorldMode &&
      !isMysteryRandom &&
      sameOpenWorldRegion &&
      sameOpenWorldRegion(owFromZoneId, owDestZoneId) &&
      getDistrictByZoneId
    ) {
      prepareSwissHostOpenWorldForTransit();
      const curDist = getDistrictByZoneId(owFromZoneId) || (getDistrictAt && getDistrictAt(p.x, p.z));
      const destDist = getDistrictByZoneId(owDestZoneId);
      if (destDist) {
        game.openWorldExpressRide = null;
        game.openWorldRegaFlight = null;
        p.ridingTramId = null;
        p.hiddenInTram = false;
        p.paraglideMounted = false;
        p.isParagliding = false;
        p.waterGearMode = null;
        p.isHydroflying = false;
        p.onSkis = false;
        p.y = 0;
        p.vx = 0;
        p.vz = 0;
        p.vy = 0;

        if (actualMode === "mobility") {
          p.inMobilityCar = true;
          p.mobilityAxis = "x";
          p.parkedMobility = null;
          p.microRide = null;
          p.microTimer = 0;
          if (curDist && p.z < curDist.oz + 315) {
            p.z = curDist.oz + 340;
          }
          if (audio.sfxEasyRide) audio.sfxEasyRide();
        } else {
          const mMax = actualMode === "escooter" ? ESCOOTER_MAX_HP : PUBLIBIKE_MAX_HP;
          p.inMobilityCar = false;
          p.microRide = actualMode;
          p.microMaxHp = mMax;
          p.microHp = mMax;
          p.microTimer = 10800; // Generous 3-minute self-ride rental across Swiss districts!
          p.parkedMicro = null;
          if (actualMode === "publibike" && audio.sfxBikeBell) audio.sfxBikeBell();
          else if (audio.sfxScooterZip) audio.sfxScooterZip();
          else if (audio.sfxEasyRide) audio.sfxEasyRide();
        }

        const destZ = ZONES[destZoneId];
        const destLbl = destZ ? (getZoneShortName ? getZoneShortName(destZ) : destZ.shortName) : "SWITZERLAND";
        game.selfDriveNav = {
          mode: actualMode,
          targetZoneId: owDestZoneId,
          targetX: destDist.cx,
          targetZ: destDist.cz,
          destName: destLbl
        };
        game.mode = "street";
        syncHeaderButtonStates();
        const rentalToast =
          actualMode === "mobility"
            ? locText({
                en: `🚗 MOBILITY CAR RENTED! DRIVE YOURSELF TO ${destLbl} ([WASD] DRIVE • [G] PARK)`,
                de: `🚗 MOBILITY AUTO GEMIETET! SELBST NACH ${destLbl} FAHREN ([WASD] • [G] PARKEN)`,
                zh: `🚗 已租借瑞士共享汽车！请用 [WASD] 自驾前往 ${destLbl}（[G] 停车）`
              })
            : actualMode === "escooter"
            ? locText({
                en: `🛴 E-SCOOTER RENTED! RIDE YOURSELF TO ${destLbl} ([WASD] RIDE • [G] PARK)`,
                de: `🛴 E-SCOOTER GEMIETET! SELBST NACH ${destLbl} FAHREN ([WASD] • [G] PARKEN)`,
                zh: `🛴 已租借瑞士滑板车！请用 [WASD] 自己骑往 ${destLbl}（[G] 停放）`
              })
            : locText({
                en: `🚲 PUBLIBIKE RENTED! PEDAL YOURSELF TO ${destLbl} ([WASD] RIDE • [G] PARK)`,
                de: `🚲 PUBLIBIKE GEMIETET! SELBST NACH ${destLbl} RADELN ([WASD] • [G] PARKEN)`,
                zh: `🚲 已租借瑞士共享单车！请用 [WASD] 自己骑往 ${destLbl}（[G] 停放）`
              });
        addFloatText(rentalToast, VIEW_W / 2, 166, "#4ade80");
        return;
      }
    }

    // REAL LIVE CHAUFFEURED / PUBLIC TRANSIT RIDE IN SEAMLESS OPEN WORLD (SWITZERLAND + ALL 10 SWISS ARENAS + SF BAY AREA!)
    // Supports Swiss (SBB IC/S-Bahn, VBZ Tram 11/10/6/4, BVB, BERNMOBIL, TPG, PostAuto, Taxi) AND Bay Area (Caltrain, BART, Cable Car, VTA, GBus, SamTrans, Waymo)!
    const canLiveOpenWorldTram = Boolean(
      game.openWorldMode &&
        !isMysteryRandom &&
        sameOpenWorldRegion &&
        sameOpenWorldRegion(owFromZoneId, owDestZoneId) &&
        getDistrictByZoneId &&
        !["flight", "united", "rega", "gondola", "ship", "mobility", "publibike", "escooter"].includes(actualMode)
    );
    if (canLiveOpenWorldTram) {
      prepareSwissHostOpenWorldForTransit();
      const curDist = getDistrictByZoneId(owFromZoneId) || (getDistrictAt && getDistrictAt(p.x, p.z));
      const destDist = getDistrictByZoneId(owDestZoneId);
      if (curDist && destDist) {
        const activeRegion = getOpenWorldRegion ? getOpenWorldRegion() : "switzerland";
        if (!game.openWorldTrams || game.openWorldTrams.length === 0) {
          game.openWorldTrams = createOpenWorldTrams ? createOpenWorldTrams(activeRegion) : [];
        }
        // Select the EXACT real local city vehicle matching the player's chosen transport mode & active open-world region!
        const curZObj = ZONES[owFromZoneId];
        const destZObj = ZONES[owDestZoneId];
        const agency = getCityTransitAgency ? getCityTransitAgency(curZObj) : null;
        let preferredId = activeRegion === "bay_area" ? "caltrain_peninsula" : "vbz_11";
        let vKind = "tram";
        let vIcon = "🚋";
        const curId = curZObj ? curZObj.id : -1;
        if (activeRegion === "bay_area") {
          if (actualMode === "bart") {
            preferredId = [150, 151, 152].includes(curId) && [150, 151, 152].includes(destZoneId) ? "bart_eastbay" : "bart_sfo";
            vKind = "train";
            vIcon = "🚇";
          } else if (actualMode === "caltrain") {
            const isSvRow = [135, 136].includes(curId) && [135, 136].includes(destZoneId);
            preferredId = isSvRow ? "caltrain_sv" : "caltrain_peninsula";
            vKind = "train";
            vIcon = "🚆";
          } else if (actualMode === "tram") {
            if ([132, 133, 134].includes(curId)) {
              preferredId = curId === 133 || destZoneId === 133 ? "sf_muni_ns" : "sf_cablecar";
            } else {
              preferredId = "vta_orange";
            }
            vKind = "tram";
            vIcon = "🚋";
          } else if (actualMode === "bus") {
            if (curId === 149 || destZoneId === 149) preferredId = "gg_bus_130";
            else if ([150, 151, 152].includes(curId) || [150, 151, 152].includes(destZoneId)) preferredId = "ac_bay_bus";
            else if ([23, 138, 139].includes(curId)) preferredId = "vta_bus_sv";
            else if (curId === 145 || curId === 146 || destZoneId === 145 || destZoneId === 146) preferredId = "samtrans_sv";
            else preferredId = "gbus_101";
            vKind = "bus";
            vIcon = "🚌";
          } else {
            // Waymo Autonomous Robotaxi!
            preferredId = [132, 133, 134, 149].includes(curId) ? "waymo_sf" : curId === 22 ? "waymo_sfo" : "waymo_sv";
            vKind = "car";
            vIcon = "🤖";
          }
        } else {
          const isZurichLocal = curZObj && destZObj && (curZObj.city === "ZÜRICH" || curZObj.city === "KLOTEN") && (destZObj.city === "ZÜRICH" || destZObj.city === "KLOTEN");
          const isAirportSBahn = isZurichLocal && [0, 31, 4].includes(curId) && [0, 31, 4].includes(destZoneId);
          const isGotthardAxis =
            [16, 81, 105, 56, 85].includes(curId) || [16, 81, 105, 56, 85].includes(destZoneId);
          if (actualMode === "sbb" || actualMode === "tgv" || actualMode === "euro_rail") {
            preferredId = isAirportSBahn ? "sbb_airport" : isGotthardAxis ? "sbb_gotthard" : "sbb_north";
            vKind = "train";
            vIcon = "🚆";
          } else if (actualMode === "bus") {
            if (isZurichLocal && (curId === 4 || destZoneId === 4)) {
              preferredId = "vbg_768";
            } else if (isZurichLocal && ([2, 18, 0, 32, 42].includes(curId) || [2, 18, 0, 32, 42].includes(destZoneId))) {
              preferredId = "vbz_31";
            } else {
              preferredId =
                curId === 6
                  ? "vbl_luzern"
                  : curId === 54
                  ? "zvb_zug"
                  : curId === 61
                  ? "vbsg_stgallen"
                  : curId === 16
                  ? "tpl_lugano"
                  : "postauto_ew";
            }
            vKind = "bus";
            vIcon = "🚌";
          } else if (actualMode === "tram") {
            if (curId === 10) {
              preferredId = "bvb_west";
            } else if (curId === 45) {
              preferredId = "bernmobil_bern";
            } else if (curId === 13) {
              preferredId = "tpg_geneva";
            } else if (isZurichLocal && (curId === 4 || destZoneId === 4)) {
              preferredId = "vbz_10";
            } else if (isZurichLocal && (curId === 29 || destZoneId === 29 || curId === 5 || destZoneId === 5)) {
              preferredId = "vbz_6";
            } else if (isZurichLocal && ([18, 40, 28, 32, 41, 42].includes(curId) || [18, 40, 28, 32, 41, 42].includes(destZoneId))) {
              preferredId = "vbz_4";
            } else {
              preferredId = "vbz_11";
            }
            vKind = "tram";
            vIcon = "🚋";
          } else if (actualMode === "mobility") {
            preferredId = "mobility_ew";
            vKind = "car";
            vIcon = "🚗";
          } else if (actualMode === "taxi") {
            preferredId = "taxi_ew";
            vKind = "car";
            vIcon = "🚕";
          } else if (actualMode === "publibike" || actualMode === "escooter") {
            preferredId = "ebike_ew";
            vKind = "ebike";
            vIcon = actualMode === "escooter" ? "🛴" : "🚲";
          }
        }
        const vehicle = game.openWorldTrams.find((t) => t.id === preferredId) || game.openWorldTrams[0];
        if (vehicle) {
          if (vKind === "ebike") {
            vehicle.subKind = actualMode;
            vehicle.name = actualMode === "escooter" ? "SWISS E-SCOOTER" : "PUBLIBIKE E-BIKE";
          } else if ((vKind === "tram" || vKind === "train" || vKind === "bus") && lineDetails && lineDetails.lineBadge) {
            // Stamp the EXACT real ZVV / VBZ / SBB line name & official ZVV color badge onto the live on-map vehicle!
            vehicle.name = lineDetails.lineBadge;
            if (lineDetails.badgeColor) vehicle.zvvBadge = lineDetails.badgeColor;
            if (vKind === "bus" && agency && vehicle.id === "postauto_ew" && curZObj && curZObj.city && curZObj.city !== "INTERLAKEN") {
              vehicle.livery = agency.busCol;
              vehicle.liveryDark = agency.busDark;
              vehicle.upper = agency.busUpper;
              vehicle.stripe = agency.busStripe;
              if (agency.agency) vehicle.agency = agency.agency;
              if (agency.network) vehicle.network = agency.network;
            }
          }
          const dirX = destDist.col >= curDist.col ? 1 : -1;
          const dirZ = destDist.row >= curDist.row ? 1 : -1;
          const laneFn = getLaneOffsetForKind || (() => 468);
          const isRailTrain = vKind === "train";
          const startLaneZ = curDist.oz + laneFn(vKind, "x", dirX);
          const turnLaneX = destDist.ox + laneFn(vKind, "z", dirZ);
          const destLaneZ = destDist.oz + laneFn(vKind, "x", dirX);
          const startStopX = isRailTrain ? curDist.ox + (OPEN_WORLD_STATION_OX || 976) : curDist.cx;
          const targetStopX = isRailTrain ? destDist.ox + (OPEN_WORLD_STATION_OX || 976) : destDist.cx;

          // Build orthogonal, 100% building-free real Swiss corridor waypoints (e.g. Zürich HB -> Oerlikon -> Flughafen Zürich)!
          const waypoints = buildOpenWorldRouteWaypoints
            ? buildOpenWorldRouteWaypoints(curDist, destDist, vKind)
            : [
                { x: startStopX, z: startLaneZ },
                { x: turnLaneX, z: startLaneZ },
                { x: turnLaneX, z: destLaneZ },
                { x: targetStopX, z: destLaneZ }
              ];
          let routeDist = 0;
          for (let wi = 1; wi < waypoints.length; wi++) {
            routeDist += Math.hypot(waypoints[wi].x - waypoints[wi - 1].x, waypoints[wi].z - waypoints[wi - 1].z);
          }
          const wp0 = waypoints[0] || { x: startStopX, z: startLaneZ };
          const wp1 = waypoints[1] || waypoints[waypoints.length - 1] || { x: targetStopX, z: destLaneZ };
          const wpLast = waypoints[waypoints.length - 1] || { x: targetStopX, z: destLaneZ };
          const initDx = wp1.x - wp0.x;
          const initDz = wp1.z - wp0.z;
          const initAxis = Math.abs(initDx) >= Math.abs(initDz) ? "x" : "z";
          const initDir = initAxis === "x" ? (initDx >= 0 ? 1 : -1) : initDz >= 0 ? 1 : -1;

          vehicle.x = wp0.x;
          vehicle.z = wp0.z;
          vehicle.axis = initAxis;
          vehicle.dir = initDir;
          const initHead = initAxis === "x" ? (initDir >= 0 ? 0 : Math.PI) : (initDir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
          vehicle.heading = initHead;
          vehicle.renderHeading = initHead;
          vehicle.trail = [{ x: vehicle.x, z: vehicle.z, h: initHead }];
          vehicle.waitTimer = 0;

          // Ensure no ambient vehicle overlaps our freshly boarded departure slot!
          for (const other of game.openWorldTrams) {
            if (other && other.id !== vehicle.id && Math.hypot(other.x - vehicle.x, other.z - vehicle.z) < 280) {
              if (other.axis === "x") other.x = Math.max(260, Math.min(getCurOpenWorldW() - 260, other.x + 360 * (other.dir || 1)));
              else other.z = Math.max(260, Math.min(getCurOpenWorldH() - 260, other.z + 360 * (other.dir || 1)));
            }
          }

          p.ridingTramId = vehicle.id;
          p.hiddenInTram = vKind !== "ebike";
          if (vKind === "ebike") {
            const mMax = actualMode === "escooter" ? ESCOOTER_MAX_HP : PUBLIBIKE_MAX_HP;
            p.microRide = actualMode;
            p.microMaxHp = mMax;
            p.microHp = mMax;
            p.microTimer = 3600;
            p.parkedMicro = null;
          }
          p.x = vehicle.x;
          p.z = vehicle.z;
          p.y = 0;
          p.vx = 0;
          p.vz = 0;
          p.vy = 0;
          p.facing = initDir;
          p.state = vKind === "ebike" ? "walk" : "idle";
          game.isoCamX = vehicle.x;
          game.isoCamZ = vehicle.z;
          game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, vehicle.x - VIEW_W * 0.5));
          game.openWorldExpressRide = {
            tramId: vehicle.id,
            vehicleKind: vKind,
            mode: actualMode,
            fromZoneId: owFromZoneId,
            targetZoneId: owDestZoneId,
            finalSpecialZoneId: destIsSpecialArena ? destZoneId : null,
            waypoints,
            wpIndex: waypoints.length > 1 ? 1 : 0,
            routeDist,
            traveledDist: 0,
            isScenicLongRail: Boolean(vKind === "train" && routeDist >= 2400),
            targetCruiseZoom: routeDist >= 5200 ? 0.42 : 0.48,
            turnX: turnLaneX,
            turnZ: startLaneZ,
            targetX: wpLast.x,
            targetZ: wpLast.z,
            phase: "leg_x",
            fareToBill: 0,
            receiptText: receipt,
            arrived: false
          };
          game.mode = "street";
          syncHeaderButtonStates();
          if (audio.sfxTramBell) audio.sfxTramBell();
          const destName = getZoneShortName ? getZoneShortName(ZONES[destZoneId]) : ZONES[destZoneId].shortName;
          addFloatText(
            isRailTrain
              ? locText({
                  en: `🚆 ${vehicle.name} → ${destName} STATION • [SPACE] ARRIVE AT STATION`,
                  de: `🚆 ${vehicle.name} → BAHNHOF ${destName} • [LEERTASTE] ANKUNFT`,
                  zh: `🚆 ${vehicle.name} 铁路专线 → ${destName}站 • [空格] 抵达车站`
                })
              : locText({
                  en: `${vIcon} ${vehicle.name} → ${destName} • [SPACE] ARRIVE • [E] HOP OFF`,
                  de: `${vIcon} ${vehicle.name} → ${destName} • [LEERTASTE] ANKUNFT • [E] AUSSTEIGEN`,
                  zh: `${vIcon} ${vehicle.name} 实景直达 → ${destName} • [空格] 到达 • [E] 中途下车`
                }),
            VIEW_W / 2,
            166,
            "#4ade80"
          );
          return;
        }
      }
    }

    // ~2.3 seconds (138 ticks @ 60fps) per station so every intermediate stop is easy to read!
    const rideDuration = Math.max(380, lineDetails.stops.length * 138);

    const hasBoardingAnim = ["sbb", "tgv", "via_rail", "bart", "caltrain", "euro_rail", "tram", "bus"].includes(actualMode);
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
      fareToBill: 0,
      usedEasyRide: false,
      receiptText: receipt,
      phase: hasBoardingAnim ? "boarding" : "cruising",
      phaseTimer: hasBoardingAnim ? 52 : 0,
      phaseMaxTimer: 52,
      timer: rideDuration,
      totalTimer: rideDuration
    };
    if (hasBoardingAnim && audio.sfxSlideDoor) {
      audio.sfxSlideDoor(true);
    }
    if (actualMode === "publibike" || actualMode === "escooter") {
      // Arriving via short-distance PubliBike / E-Scooter also lets you keep riding on the street (or press [G] to leave)!
      const mMax = actualMode === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP;
      p.microRide = actualMode;
      p.microMaxHp = mMax;
      p.microHp = mMax;
      p.microTimer = 3600;
      p.parkedMicro = null;
    } else if (["flight", "united", "tgv", "via_rail", "euro_rail", "rega", "gondola"].includes(actualMode) || rInfo.roadKm > 20) {
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
      p.parkedMicro = null;
    }
    advanceWorldMinutes(actualMode === "flight" || actualMode === "united" ? 195 : ["sbb", "via_rail", "euro_rail", "tgv"].includes(actualMode) ? 55 : 25, false);
    audio.sfxTransitDepart(actualMode);
    audio.playMusic("transit");
  }

  function travelToRandomUnvisitedDestination() {
    const ts = game.transitState;
    // Inside any Multi-District City Metro station, [T] picks another local station via Metro/Express — NEVER flying out!
    if (ts && (ts.stationMode === "sh_metro" || ts.stationMode === "city_metro") && window.ZCR && window.ZCR.getCitySubDistricts) {
      const cityAll = window.ZCR.getCitySubDistricts(game.zoneIndex);
      const curCell =
        game.player && getExactCityCellAt ? getExactCityCellAt(game.player.x, game.player.z) : null;
      const curSubId = curCell && curCell.zoneId === game.zoneIndex && curCell.subDistrict ? curCell.subDistrict.id : null;
      if (!game.visitedShDistricts) game.visitedShDistricts = new Set();
      if (curSubId) game.visitedShDistricts.add(`${game.zoneIndex}:${curSubId}`);
      const others = cityAll.filter((d) => d.subDistrict && d.subDistrict.id !== curSubId);
      const unvisitedCity = others.filter((d) => !game.visitedShDistricts.has(`${game.zoneIndex}:${d.subDistrict.id}`));
      const pool = unvisitedCity.length > 0 ? unvisitedCity : others;
      if (pool.length > 0) {
        const chosen = pool[Math.floor(Math.random() * pool.length)];
        game.visitedShDistricts.add(`${game.zoneIndex}:${chosen.subDistrict.id}`);
        startShanghaiSubDistrictRide(chosen.subDistrict.id, "sbb");
        return { shDistrictId: chosen.subDistrict.id };
      }
      return null;
    }
    if (!game.visitedZones) game.visitedZones = new Set([game.zoneIndex]);
    game.visitedZones.add(game.zoneIndex);
    const pick = pickRandomUnvisitedDestination
      ? pickRandomUnvisitedDestination(game.zoneIndex, ts.stationMode, game.visitedZones)
      : null;
    if (!pick) {
      ts.message =
        ts && (ts.stationMode === "flight" || ts.stationMode === "united")
          ? "🏆 ALL INTERNATIONAL AIRPORTS VISITED!"
          : "🏆 ALL 138 DESTINATIONS VISITED! Zero unvisited places remain!";
      audio.sfxMissionComplete();
      return null;
    }
    startTransitJourney(pick.zoneId, pick.mode, { isMysteryRandom: true });
    return pick;
  }

  function startShanghaiSubDistrictRide(subDistId, chosenMode = "sbb") {
    const p = game.player;
    const zid = game.zoneIndex;
    const destDist =
      window.ZCR && window.ZCR.getCitySubDistrictById
        ? window.ZCR.getCitySubDistrictById(zid, subDistId)
        : window.ZCR && window.ZCR.getShanghaiSubDistrictById
        ? window.ZCR.getShanghaiSubDistrictById(subDistId)
        : null;
    if (!destDist || !p) return false;
    const curDist =
      (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) ||
      (getDistrictAt && getDistrictAt(p.x, p.z)) ||
      (getDistrictByZoneId && getDistrictByZoneId(zid));
    if (!curDist) return false;

    const curSp = curDist.subDistrict || {};
    const destSp = destDist.subDistrict || {};
    const isCoachChoice = chosenMode === "bus" || chosenMode === "coach";
    let isYrdHsrRide = false;
    let isYrdCoachRide = false;

    if (zid === 24) {
      const curReg = curSp.metroRegion || "SH";
      const destReg = destSp.metroRegion || "SH";
      const isHangHaiLocal =
        (curSp.id === "haining_west" && destSp.id === "linping_south") ||
        (curSp.id === "linping_south" && destSp.id === "haining_west");
      const isCrossCity = !isHangHaiLocal && (curReg !== destReg || curReg === "HSR" || destReg === "HSR");
      const anyBusOnly = Boolean(curSp.isBusOnly || destSp.isBusOnly);

      if (anyBusOnly && !isCoachChoice) {
        const msg = "前湾新区/湿地公园无高铁地铁站！请乘【长途汽车】前往！";
        if (game.mode === "transit_menu") game.transitState.message = msg;
        addFloatText(`🚌 ${msg}`, VIEW_W / 2, 166, "#fb923c");
        audio.sfxError();
        return false;
      }
      if (chosenMode === "sbb" && isCrossCity) {
        if (!curSp.isHsrStation || !destSp.isHsrStation) {
          const msg = "上海/杭州/宁波地铁互不相通！跨城高铁仅限【高铁火车站】上下，或改乘【长途汽车】！";
          if (game.mode === "transit_menu") game.transitState.message = msg;
          addFloatText(`🚄 ${msg}`, VIEW_W / 2, 166, "#f87171");
          audio.sfxError();
          return false;
        }
        isYrdHsrRide = true;
      } else if (isCoachChoice && (isCrossCity || anyBusOnly)) {
        if (!(curSp.hasCoachTerminal || curSp.isBusOnly) || !(destSp.hasCoachTerminal || destSp.isBusOnly)) {
          const msg = "长途汽车仅在长途汽车客运站停靠 (如上海南站/杭州东/慈溪/前湾东方神画/湿地公园/宁波站)！";
          if (game.mode === "transit_menu") game.transitState.message = msg;
          addFloatText(`🚌 ${msg}`, VIEW_W / 2, 166, "#fb923c");
          audio.sfxError();
          return false;
        }
        isYrdCoachRide = true;
      } else if (!isCoachChoice && chosenMode === "taxi" && isCrossCity) {
        const msg = "跨城请至高铁站乘【复兴号高铁】或在长途站乘【长途汽车】！";
        if (game.mode === "transit_menu") game.transitState.message = msg;
        audio.sfxError();
        return false;
      }
    }

    const fare = isYrdHsrRide ? 28 : isYrdCoachRide ? 18 : chosenMode === "taxi" ? 12 : isCoachChoice ? 3 : 6;
    if (p.chf < fare) {
      if (game.mode === "transit_menu") {
        game.transitState.message = `Need ${fmtCash(fare, null, { prettyPrice: true })} for this ride!`;
      }
      audio.sfxError();
      return false;
    }
    if (fare > 0) p.chf -= fare;
    recordCountryMissionProgress(ZONES[game.zoneIndex], "explore");

    const vKind = isCoachChoice ? "bus" : chosenMode === "taxi" ? "car" : "train";
    const curSubId = curDist.subDistrict ? curDist.subDistrict.id : zid === 24 ? "pvg" : null;
    const chosenLine =
      vKind === "train" && window.ZCR && window.ZCR.pickBestCityMetroLine
        ? window.ZCR.pickBestCityMetroLine(zid, curSubId, subDistId)
        : null;

    // 🚄🚌 CINEMATIC ZOOM-OUT YANGTZE RIVER DELTA INTERCITY TRANSITION (SHANGHAI ↔ HANGZHOU ↔ NINGBO!)
    // Matches the continental rail & flight animation: Station/Terminal Departure + Zoom-Out -> Real 50m Conformal YRD Map -> Destination Arrival + Zoom-In!
    // Same-city metro & local Qianwan shuttles (Wetland <-> Fantawild <-> Cixi) stay as fast local open-world street rides!
    const curYrdCityKey =
      zid === 24 && window.ZCR && window.ZCR.getYrdActiveCityKey
        ? window.ZCR.getYrdActiveCityKey(p.x, p.z, curDist)
        : null;
    const destYrdCityKey =
      zid === 24 && window.ZCR && window.ZCR.getYrdActiveCityKey
        ? window.ZCR.getYrdActiveCityKey(destDist.cx, destDist.cz, destDist)
        : null;
    const shouldZoomIntercityYrd =
      zid === 24 &&
      Boolean(isYrdHsrRide || (isYrdCoachRide && curYrdCityKey && destYrdCityKey && curYrdCityKey !== destYrdCityKey)) &&
      window.ZCR &&
      window.ZCR.buildYrdIntercityRoute &&
      window.ZCR.getRailOperatorLivery;

    if (shouldZoomIntercityYrd) {
      const yrdRoute = window.ZCR.buildYrdIntercityRoute(curSubId, subDistId, isYrdCoachRide, chosenLine && chosenLine.code);
      const liv = window.ZCR.getRailOperatorLivery(isYrdCoachRide ? "coach" : "hsr", yrdRoute.lineBadge, "CN");
      const startTrackX = curDist.ox + (isYrdCoachRide ? (OPEN_WORLD_BUS_STATION_OX || 1054) : (OPEN_WORLD_STATION_OX || 976));
      const startTrackZ = isYrdCoachRide
        ? curDist.oz + (OPEN_WORLD_BUS_STATION_OZ || 236)
        : curDist.oz + (OPEN_WORLD_LANE_EW && OPEN_WORLD_LANE_EW.trainE ? OPEN_WORLD_LANE_EW.trainE : 34);
      const trainObj = {
        id: isYrdCoachRide ? `yrd_coach_trip_${Date.now()}` : `yrd_hsr_trip_${Date.now()}`,
        kind: isYrdCoachRide ? "bus" : "train",
        subKind: isYrdCoachRide ? "coach" : "hsr",
        metroLevel: isYrdCoachRide ? "surface" : "elevated",
        agency: liv.name,
        network: isYrdCoachRide ? "长途" : "CRH",
        lineNum: isYrdCoachRide ? "长途" : (chosenLine && chosenLine.code) || "G",
        name: yrdRoute.lineBadge,
        livery: isYrdCoachRide ? "#ea580c" : liv.body,
        liveryDark: isYrdCoachRide ? "#9a3412" : liv.roof,
        upper: liv.body,
        stripe: liv.stripe,
        zvvBadge: liv.badge,
        axis: "x",
        dir: 1,
        x: startTrackX,
        z: startTrackZ,
        speed: isYrdCoachRide ? 7.2 : 10.5,
        doorsOpen: false
      };
      p.ridingTramId = null;
      p.hiddenInTram = true;
      p.x = startTrackX;
      p.z = startTrackZ;
      p.y = 0;
      p.vx = 0;
      p.vz = 0;
      p.vy = 0;
      p.facing = 1;
      game.openWorldExpressRide = null;
      game.openWorldRailTrip = {
        phase: "depart",
        phaseTick: 0,
        departTicks: 64,
        cruiseTicks: 185,
        arriveTicks: 66,
        fromZoneId: zid,
        targetZoneId: zid,
        fromSubDistrictId: curSubId,
        targetSubDistrictId: subDistId,
        finalSpecialZoneId: null,
        isRegionalYrd: true,
        isCoachTrip: Boolean(isYrdCoachRide),
        mode: isYrdCoachRide ? "coach" : "sbb",
        lineBadge: yrdRoute.lineBadge,
        stops: yrdRoute.stops,
        livery: liv,
        fromGeo: yrdRoute.fromGeo,
        toGeo: yrdRoute.toGeo,
        routePts: yrdRoute.routePts,
        distanceKm: yrdRoute.distanceKm,
        startTrackX,
        startTrackZ,
        departEndX: startTrackX + 1120,
        arriveStartX: 0,
        arriveStopX: 0,
        arriveTrackZ: startTrackZ,
        trainObj,
        worldMapAlpha: 0,
        cruiseProgress: 0,
        arrived: false
      };
      game.cameraZoom = 1.0;
      game.isoCamX = startTrackX;
      game.isoCamZ = startTrackZ + 70;
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));
      game.mode = "street";
      syncHeaderButtonStates();
      if (!isYrdCoachRide && audio.sfxCrossBorderTrainDepart) audio.sfxCrossBorderTrainDepart("sbb");
      else if (audio.sfxTramBell) audio.sfxTramBell();
      audio.playMusic("transit");
      const icon = isYrdCoachRide ? "🚌" : "🚄";
      addFloatText(
        `${icon} ${yrdRoute.lineBadge} • ${yrdRoute.fromGeo.name} ➔ ${yrdRoute.toGeo.name} (${yrdRoute.distanceKm} KM) • [SPACE] FAST ARRIVE`,
        VIEW_W / 2,
        158,
        isYrdCoachRide ? "#fb923c" : "#fde047"
      );
      return true;
    }

    const isMaglevTrip = Boolean(vKind === "train" && chosenLine && chosenLine.isMaglev);
    const metroSubKind = zid === 24 ? "sh_metro" : "city_metro";
    if (!Array.isArray(game.openWorldTrams) || game.openWorldTrams.length === 0) {
      game.openWorldTrams = createOpenWorldTrams ? createOpenWorldTrams(`city_${zid}`) : [];
    }
    let vehicle =
      (isYrdCoachRide && game.openWorldTrams.find((t) => t.id === "yrd_coach_hzw_cixi")) ||
      (isYrdHsrRide && game.openWorldTrams.find((t) => t.id === "yrd_hsr_huhang" || t.id === "yrd_hsr_hangyong")) ||
      (isMaglevTrip && game.openWorldTrams.find((t) => t.subKind === "maglev")) ||
      (vKind === "train" && chosenLine && game.openWorldTrams.find((t) => (t.subKind === "sh_metro" || t.subKind === "city_metro") && t.lineNum === chosenLine.code)) ||
      (vKind === "train" && game.openWorldTrams.find((t) => t.subKind === "sh_metro" && t.metroLevel === "underground")) ||
      (vKind === "train" && game.openWorldTrams.find((t) => t.subKind === "sh_metro" || t.subKind === "city_metro")) ||
      game.openWorldTrams.find((t) => t.kind === vKind) ||
      game.openWorldTrams[0];
    if (!vehicle) return false;
    // Dynamically apply the exact real local Metro, HSR or Long-Distance Coach livery & grade-separation level!
    if (isYrdCoachRide) {
      vehicle.kind = "bus";
      vehicle.lineNum = "长途";
      vehicle.name = "长途客运大巴 LONG-DISTANCE COACH";
      vehicle.livery = "#ea580c";
      vehicle.liveryDark = "#9a3412";
      vehicle.zvvBadge = "#ea580c";
    } else if (vKind === "train" && chosenLine && !chosenLine.isMaglev) {
      vehicle.subKind = metroSubKind;
      vehicle.lineNum = chosenLine.code;
      vehicle.network = chosenLine.code;
      vehicle.name = chosenLine.name;
      vehicle.livery = chosenLine.color;
      vehicle.liveryDark = chosenLine.dark || chosenLine.color;
      vehicle.zvvBadge = chosenLine.color;
      if (zid === 24) {
        const shElevLines = new Set(["M3", "M5", "M16", "PJ", "HHG", "HYG", "TSJYG", "NB10"]);
        vehicle.metroLevel = isYrdHsrRide || shElevLines.has(chosenLine.code) ? "elevated" : "underground";
      }
    }

    const waypoints = buildOpenWorldRouteWaypoints
      ? buildOpenWorldRouteWaypoints(curDist, destDist, vKind)
      : [{ x: curDist.cx, z: curDist.cz }, { x: destDist.cx, z: destDist.cz }];
    let routeDist = 0;
    for (let wi = 1; wi < waypoints.length; wi++) {
      routeDist += Math.hypot(waypoints[wi].x - waypoints[wi - 1].x, waypoints[wi].z - waypoints[wi - 1].z);
    }
    const wp0 = waypoints[0] || { x: curDist.cx, z: curDist.cz };
    const wp1 = waypoints[1] || waypoints[waypoints.length - 1] || { x: destDist.cx, z: destDist.cz };
    const wpLast = waypoints[waypoints.length - 1] || { x: destDist.cx, z: destDist.cz };
    const initDx = wp1.x - wp0.x;
    const initDz = wp1.z - wp0.z;
    const initAxis = Math.abs(initDx) >= Math.abs(initDz) ? "x" : "z";
    const initDir = initAxis === "x" ? (initDx >= 0 ? 1 : -1) : initDz >= 0 ? 1 : -1;

    vehicle.x = wp0.x;
    vehicle.z = wp0.z;
    vehicle.axis = initAxis;
    vehicle.dir = initDir;
    const initHeadSub = initAxis === "x" ? (initDir >= 0 ? 0 : Math.PI) : (initDir >= 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
    vehicle.heading = initHeadSub;
    vehicle.renderHeading = initHeadSub;
    vehicle.trail = [{ x: vehicle.x, z: vehicle.z, h: initHeadSub }];
    vehicle.waitTimer = 0;
    p.ridingTramId = vehicle.id;
    p.hiddenInTram = true;
    p.x = vehicle.x;
    p.z = vehicle.z;
    p.y = 0;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.facing = initDir;
    game.isoCamX = vehicle.x;
    game.isoCamZ = vehicle.z;
    game.openWorldExpressRide = {
      tramId: vehicle.id,
      vehicleKind: vKind,
      mode: chosenMode,
      isYrdHsrRide,
      isYrdCoachRide,
      fromZoneId: zid,
      targetZoneId: zid,
      fromSubDistrict: curDist.subDistrict || null,
      targetDist: destDist,
      targetSubDistrict: destDist.subDistrict,
      waypoints,
      wpIndex: waypoints.length > 1 ? 1 : 0,
      routeDist,
      traveledDist: 0,
      isScenicLongRail: Boolean((vKind === "train" || isYrdCoachRide) && routeDist >= 2400),
      targetCruiseZoom: routeDist >= 5200 ? 0.44 : 0.52,
      targetX: wpLast.x,
      targetZ: wpLast.z,
      fareToBill: 0,
      arrived: false
    };
    game.mode = "street";
    syncHeaderButtonStates();
    if (audio.sfxTramBell) audio.sfxTramBell();
    const zoneTag = destDist.subDistrict.ringZone || destDist.subDistrict.enName || "";
    const rideIcon = isYrdCoachRide ? "🚌" : isYrdHsrRide ? "🚄" : vKind === "bus" ? "🚌" : "🚇";
    addFloatText(
      `${rideIcon} ${vehicle.name} → ${destDist.subDistrict.shortLabel}${zoneTag ? " (" + zoneTag + ")" : ""} • [SPACE] ARRIVE`,
      VIEW_W / 2,
      166,
      isYrdCoachRide ? "#fb923c" : "#38bdf8"
    );
    return true;
  }

  function confirmTransitSelection() {
    const reachableGroups = getReachableCityGroups(game.zoneIndex, game.transitState.stationMode);
    const activeGroup = reachableGroups.length > 0 ? reachableGroups[Math.min(game.transitState.cityTab || 0, reachableGroups.length - 1)] : null;
    const cityZones = activeGroup ? activeGroup.zones : [];
    const targetZ = cityZones[Math.min(game.transitState.zoneRow, cityZones.length - 1)];
    if (!targetZ) return;
    if (targetZ.shDistrictId) {
      const effectiveMode = activeGroup && activeGroup.forcedMode ? activeGroup.forcedMode : game.transitState.selectedMode;
      return startShanghaiSubDistrictRide(targetZ.shDistrictId, effectiveMode);
    }
    if (targetZ.id === game.zoneIndex) {
      game.transitState.message = "You are already here!";
      return audio.sfxError();
    }
    startTransitJourney(targetZ.id, game.transitState.selectedMode);
  }

  function updateTransitMenu() {
    const ts = game.transitState;
    const reachableGroups = getReachableCityGroups(game.zoneIndex, ts.stationMode);
    const cityZones = getZonesInSelectedGroup();

    if (justPressed["KeyL"]) return buyTransitSwisslos();
    if (justPressed["KeyT"] || justPressed["KeyF"]) return travelToRandomUnvisitedDestination();

    if (justPressed["Escape"] || justPressed["KeyK"] || justPressed["KeyX"]) {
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
      const vModes = targetZ.shDistrictId
        ? ts.stationMode === "bus"
          ? ["bus"]
          : ["sbb", "bus", "taxi"]
        : getStationFilteredModes(game.zoneIndex, targetZ.id, ts.stationMode);
      if (vModes.length > 1) {
        const idx = (vModes.indexOf(ts.selectedMode) + 1) % vModes.length;
        ts.selectedMode = vModes[idx];
        ts.message = `Selected ${TRANSIT_MODES[ts.selectedMode].name}!`;
        audio.sfxCursor();
      }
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
    // International flights into any Multi-District World City land cleanly at that city's dedicated Airport Terminal!
    if (game.openWorldMode && (ride.mode === "flight" || ride.mode === "united") && window.ZCR && window.ZCR.getCityAirportDistrict) {
      const airDist = window.ZCR.getCityAirportDistrict(destZone.id);
      if (airDist) {
        p.x = airDist.ox + (OPEN_WORLD_STATION_OX || 976);
        p.z = airDist.oz + 318;
        game.isoCamX = p.x;
        game.isoCamZ = p.z;
        spawnOpenWorldDistrictEnemies(airDist);
      }
    }
    const voiceProf = audio.getCityVoiceProfile(destZone.city, destZone);
    if (stopMatch && !["publibike", "escooter"].includes(ride.mode)) {
      startPortalExit("station", stopMatch.x, destZone.hasSwimmableLake ? 545 : 556, () => {
        addBubble(voiceProf.arrivalBubble, p, 85);
      });
    } else {
      game.mode = "street";
      addBubble(voiceProf.arrivalBubble, p, 85);
    }
  }

  function updateTransitRide() {
    const r = game.transitRide;
    const skipPressed =
      justPressed["Space"] || justPressed["Enter"] || justPressed["KeyJ"] || justPressed["KeyE"];

    if (justPressed["KeyP"]) {
      r.paused = !r.paused;
      audio.sfxCursor();
    }

    if (r.phase === "boarding") {
      if (!r.paused) {
        r.phaseTimer--;
        if (r.phaseTimer % 11 === 5 && audio.sfxLadderStep) audio.sfxLadderStep();
        if (r.phaseTimer === 11 && audio.sfxSlideDoor) audio.sfxSlideDoor(false);
      }
      if (r.phaseTimer <= 0 || skipPressed) {
        r.phase = "cruising";
        r.phaseTimer = 0;
      }
      return;
    }

    if (r.phase === "alighting") {
      if (!r.paused) {
        r.phaseTimer--;
        if (r.phaseTimer % 11 === 5 && audio.sfxLadderStep) audio.sfxLadderStep();
        if (r.phaseTimer === 10 && audio.sfxSlideDoor) audio.sfxSlideDoor(false);
      }
      if (r.phaseTimer <= 0 || skipPressed) {
        finishTransitRide();
      }
      return;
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

    if (r.timer <= 0 || skipPressed) {
      if (["sbb", "tgv", "via_rail", "bart", "caltrain", "euro_rail", "tram", "bus"].includes(r.mode)) {
        r.phase = "alighting";
        r.phaseTimer = 52;
        r.phaseMaxTimer = 52;
        r.timer = 0;
        if (audio.sfxSlideDoor) audio.sfxSlideDoor(true);
      } else {
        finishTransitRide();
      }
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
    recordCountryMissionProgress(ZONES[game.zoneIndex], "explore");
    audio.sfxDoor();
    audio.playMusic("shop");
    audio.speakShopWelcome(shop, ZONES[game.zoneIndex]);
    game.skillTarget = null;
    game.hitstopTimer = 0;
    game.mode = "shop";
    syncHeaderButtonStates();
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

  function leaveShopToStreet() {
    const p = game.player;
    const zone = getActiveZone();
    const shopId = game.shopState && game.shopState.shopId;
    const doorMatch = zone && zone.doors ? zone.doors.find((d) => d.shopId === shopId) : null;
    if (zone && zone.isSkiZone && p.skiGear && !p.inRobot && !p.isParagliding && !p.isHydroflying) {
      p.onSkis = true;
    }
    audio.playMusic(getZoneLocalMusic(zone));
    const showHintAfterExit = () => {
      if (p._pendingGearHint) {
        const hintMap = {
          paraglide: t("gearBuyHintPara"),
          hydrofly: t("gearBuyHintHydro"),
          swim: t("gearBuyHintSwim"),
          robot: t("gearBuyHintRobot")
        };
        const msg = hintMap[p._pendingGearHint];
        p._pendingGearHint = null;
        if (msg) {
          addBubble(msg, p, 155);
          addFloatText(msg, Math.max(260, Math.min(VIEW_W - 260, p.x - game.camX)), p.z - Math.max(0, p.y) - 134, "#fde047");
        }
      }
    };
    let owDoorMatch = null;
    if (game.openWorldMode && getOpenWorldShopDoors && getDistrictByZoneId) {
      const owD = (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) || getDistrictByZoneId(game.zoneIndex);
      if (owD) {
        owDoorMatch = getOpenWorldShopDoors(owD, zone).find((d) => d.shopId === shopId) || null;
      }
    }
    if (owDoorMatch || doorMatch) {
      const subExitZ = doorMatch && typeof doorMatch.exitZ === "number" ? doorMatch.exitZ : 494;
      startPortalExit(
        "shop",
        owDoorMatch ? owDoorMatch.x : doorMatch.x,
        owDoorMatch ? owDoorMatch.exitZ : zone.isSubScene ? subExitZ : zone.hasSwimmableLake ? 545 : 552,
        showHintAfterExit,
        owDoorMatch || doorMatch
      );
    } else {
      audio.sfxDoor();
      game.mode = "street";
      showHintAfterExit();
    }
  }

  function confirmShopSelection() {
    const ss = game.shopState;
    const shop = SHOPS[ss.shopId];
    const p = game.player;
    const choices = [...shop.items, { id: "_exit", isExit: true }];
    const choice = choices[ss.cursor];

    if (choice.isExit) {
      leaveShopToStreet();
      return;
    }

    const alreadyOwned =
      (choice.skill && p.skills[choice.skill]) ||
      (choice.grantWatch && Array.isArray(p.ownedWatches) && p.ownedWatches.includes(choice.grantWatch)) ||
      (choice.grantGear && !choice.storyTrigger && p[choice.grantGear]) ||
      (choice.robotModel && p.robotModel === choice.robotModel && p.robotHp >= p.robotMaxHp) ||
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

    const curShopZone = ZONES[game.zoneIndex];
    const shopCurrencyTarget = shop && shop.dynamicLocal ? curShopZone : shop.country || curShopZone;
    const itemCostChf = getEffectiveShopItemPriceChf
      ? getEffectiveShopItemPriceChf(shop, choice, curShopZone)
      : choice.price;
    if (p.chf < itemCostChf) {
      const needStr = fmtCash(itemCostChf, shopCurrencyTarget, { prettyPrice: true });
      const curMeta = getCurrencyForZone ? getCurrencyForZone(shopCurrencyTarget) : { code: "CHF" };
      const cleanedPoor = String(shop.poorQuote || "").replace(/\bCHF\b/gi, curMeta.code);
      ss.message = `Need ${needStr}! ${cleanedPoor}`;
      ss.talkTimer = 85;
      return audio.sfxError();
    }

    p.chf -= itemCostChf;

    // --- 🤖 ZÜRICH ROBOTICS STARTUP: BOARD MULTI-SIZE EXO-MECH (CHF 5k – 100k)! ---
    if (choice.robotModel) {
      p.inRobot = true;
      p.robotModel = choice.robotModel;
      p.robotScale = choice.robotScale || 1.2;
      p.robotMaxHp = choice.robotHp || 450;
      p.robotHp = p.robotMaxHp;
      p.parkedRobot = null;
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.waterGearMode = null;
      p.isHydroflying = false;
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
      p._pendingGearHint = "robot";
      if (audio.sfxRobotBoard) audio.sfxRobotBoard();
      else audio.sfxLevelUp();
      ss.message = `${shop.buyQuote} [${p.robotHp}/${p.robotMaxHp} ROBOT HP • PRESS F OUTSIDE TO EXIT/ENTER!]`;
      ss.talkTimer = 135;
      addFloatText(t("robotBoardToast", { hp: p.robotMaxHp }), p.x - game.camX, p.z - 120, "#38bdf8");
      return;
    }

    // --- 🚁 ZÜRICH & SILICON VALLEY AUTONOMOUS DRONE SHOP: DEPLOY WEAK / MEDIUM / STRONG COMBAT DRONES! ---
    const droneTierReq = choice.droneTier || choice.grantDrone;
    if (droneTierReq) {
      const specs = {
        weak: { tier: "weak", label: "LIMMAT-BEE MK-I", fireEvery: 52, dmg: 16, flySpeed: 7.4, engageRange: 145, radarRange: 860, maxShots: 150, scale: 0.92, color: "#38bdf8" },
        medium: { tier: "medium", label: "GLATTAL-FALCON MK-II", fireEvery: 40, dmg: 30, flySpeed: 8.8, engageRange: 155, radarRange: 900, maxShots: 220, scale: 1.14, color: "#facc15" },
        strong: { tier: "strong", label: "ALPINE-VALKYRIE MK-III", fireEvery: 30, dmg: 54, flySpeed: 10.4, engageRange: 165, radarRange: 960, maxShots: 300, scale: 1.36, color: "#ef4444", isGunship: true }
      };
      const sp = specs[droneTierReq] || specs.weak;
      const newDrone = {
        id: uidCounter++,
        ...sp,
        shotsLeft: sp.maxShots,
        fireCd: 12,
        muzzleTimer: 0,
        mode: "escort",
        targetId: null,
        vx: 0,
        vz: 0,
        x: p.x,
        z: p.z,
        y: 102,
        facing: p.facing
      };
      p.drones = p.drones || [];
      if (p.drones.length >= 3) {
        // Replace lowest-battery / weakest drone when already at max 3-drone squadron
        let minIdx = 0;
        for (let i = 1; i < p.drones.length; i++) {
          if (p.drones[i].shotsLeft < p.drones[minIdx].shotsLeft) minIdx = i;
        }
        p.drones[minIdx] = newDrone;
      } else {
        p.drones.push(newDrone);
      }
      if (audio.sfxRobotBoard) audio.sfxRobotBoard();
      else audio.sfxBuyEat();
      ss.message = `${shop.buyQuote} [${sp.label} • ${p.drones.length}/3 ACTIVE DRONES!]`;
      ss.talkTimer = 135;
      addFloatText(t("droneDeployToast", { name: sp.label }), p.x - game.camX, p.z - 120, "#4ade80");
      return;
    }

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
    if (choice.storyTrigger === "federer_blessing") {
      applyItemStats(choice);
      const firstTime = triggerFedererMissionBlessing();
      ss.message = firstTime
        ? "🎾 ROGER FEDERER'S GRAND SLAM BLESSING (+CHF 520, +1 LV & FREE ⌚ CHAMPION WATCH +20% SPD)!"
        : "🎾 ALLEZ ROGER! Full HP & MP restored & Federer rally ally refreshed!";
      ss.talkTimer = 145;
      return;
    } else if (choice.storyTrigger === "heidi_blessing") {
      applyItemStats(choice);
      if (!game.story.heidiDone) {
        game.story.heidiDone = true;
        p.chf += 480;
        grantPlayerLevelUp(1);
        audio.sfxMissionComplete();
        audio.speakText("Grüezi! Ich bi d'Heidi vom Heididorf Maienfeld! Da isch eusi Edelwiiss-Charte vom Alpöhi!", "de-CH", "de-DE");
        ss.message = "🌼 HEIDI'S EDELWEISS BLESSING (+CHF 480 & +1 SKILL LV)! Alpine passes to Interlaken & Meiringen unlocked!";
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 140;
      return;
    } else if (choice.storyTrigger === "learned_swiss") {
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
    } else if (choice.storyTrigger === "sv_ai_lab") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp && !svOp.aiLabDone) {
        svOp.aiLabDone = true;
        p.chf += 350;
        grantPlayerLevelUp(choice.grantLevels || 1);
        audio.sfxMissionComplete();
        audio.speakText("Frontier AI weights locked in Cerebral Valley! Head to SoMa Startup Incubator for Demo Day!", "en-US", "en");
        ss.message = "🧠 STAGE 1/4 DONE (+CHF 350, +1 LV, +25 MAX MP)! Next: Walk ► or BART to SoMa Startup Demo Day (#134)!";
        addFloatText("🧠 FRONTIER AI WEIGHTS SECURED! +CHF 350", VIEW_W / 2, 180, "#38bdf8");
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 145;
      return;
    } else if (choice.storyTrigger === "sv_demo_day") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp && !svOp.demoDayDone) {
        svOp.demoDayDone = true;
        p.chf += 600;
        grantPlayerLevelUp(choice.grantLevels || 1);
        audio.sfxMissionComplete();
        audio.speakText("Standing ovation at Demo Day! Seed round oversubscribed! Take Caltrain south to a16z on Sand Hill Road!", "en-US", "en");
        ss.message = "🚀 STAGE 2/4 SEED ROUND CLOSED (+CHF 600, +1 LV)! Next: Caltrain to Sand Hill Road a16z (#135)!";
        addFloatText("🚀 DEMO DAY SEED ROUND! +CHF 600", VIEW_W / 2, 180, "#fb923c");
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 145;
      return;
    } else if (choice.storyTrigger === "sv_a16z_pitch") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp && !svOp.a16zDone) {
        svOp.a16zDone = true;
        p.chf += 1200;
        grantPlayerLevelUp(choice.grantLevels || 1);
        audio.sfxMissionComplete();
        audio.speakText("Term sheet signed at Andreessen Horowitz! Software is eating the world! Next stop: Santa Clara Exascale GPU Forge!", "en-US", "en");
        ss.message = "💎 STAGE 3/4 a16z SERIES A CLOSED (+CHF 1,200, +1 LV)! Also try Angel Investing or ride Caltrain to Santa Clara GPU Forge (#138)!";
        addFloatText("💎 a16z SERIES A TERM SHEET! +CHF 1,200", VIEW_W / 2, 180, "#fde047");
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 150;
      return;
    } else if (choice.storyTrigger === "sv_angel_invest") {
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp) svOp.angelInvestments = (svOp.angelInvestments || 0) + 1;
      const roll = Math.random();
      if (roll < 0.20) {
        p.chf += 1400;
        audio.sfxMissionComplete();
        audio.speakText("Ten X AI Unicorn Exit! Legendary angel investment!", "en-US", "en");
        ss.message = `🦄 10X UNICORN EXIT!! Your Bay Area AI startup IPO'd (+CHF 1,400 payout! Deal #${svOp ? svOp.angelInvestments : 1})!`;
        addFloatText("🦄 10X UNICORN EXIT! +CHF 1,400!!", VIEW_W / 2, 175, "#fde047");
      } else if (roll < 0.54) {
        p.chf += 550;
        audio.sfxMissionComplete();
        audio.speakText("Series B markup! Great Silicon Valley angel return!", "en-US", "en");
        ss.message = `🚀 SERIES B MARKUP! Startup valued at $500M (+CHF 550 return! Deal #${svOp ? svOp.angelInvestments : 1})!`;
        addFloatText("🚀 SERIES B MARKUP! +CHF 550!", VIEW_W / 2, 175, "#4ade80");
      } else if (roll < 0.82) {
        p.chf += 280;
        audio.sfxBuyEat();
        ss.message = `🤝 BIG TECH ACQUI-HIRE! Mountain View acquired the team (+CHF 280 return! Deal #${svOp ? svOp.angelInvestments : 1})!`;
        addFloatText("🤝 ACQUI-HIRE! +CHF 280", VIEW_W / 2, 175, "#38bdf8");
      } else {
        p.will = (p.will || 0) + 3;
        p.xp = (p.xp || 0) + 180;
        audio.sfxBuyEat();
        ss.message = `🔄 STARTUP PIVOT! Founder lesson learned (+180 XP & +3 WILL! Try another deal at a16z!)`;
        addFloatText("🔄 FOUNDER PIVOT! +180 XP & +3 WILL", VIEW_W / 2, 175, "#c084fc");
      }
      ss.talkTimer = 150;
      return;
    } else if (choice.storyTrigger === "sv_bigtech_tpu") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      const boostText = applyItemStats(choice);
      grantPlayerLevelUp(choice.grantLevels || 1);
      audio.sfxMissionComplete();
      audio.speakText("Mountain View Cloud TPU training complete!", "en-US", "en");
      ss.message = `💻 BIG TECH CLOUD TPU SYNCED (+1 LV! ${boostText})`;
      ss.talkTimer = 135;
      return;
    } else if (choice.storyTrigger === "sv_gpu_vault") {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      applyItemStats(choice);
      const svOp = game.story.specialOps && game.story.specialOps.siliconValley;
      if (svOp && !svOp.completed) {
        svOp.gpuVaultDone = true;
        svOp.completed = true;
        p.chf += 1500;
        grantPlayerLevelUp(choice.grantLevels || 2);
        // Deploy FREE Silicon Valley Exascale Combat Drone!
        const exaDrone = {
          id: uidCounter++,
          tier: "strong",
          label: "EXASCALE-GPU VALKYRIE",
          fireEvery: 28,
          dmg: 56,
          flySpeed: 10.6,
          engageRange: 170,
          radarRange: 980,
          maxShots: 320,
          shotsLeft: 320,
          scale: 1.36,
          color: "#22c55e",
          isGunship: true,
          fireCd: 10,
          muzzleTimer: 0,
          mode: "escort",
          targetId: null,
          vx: 0,
          vz: 0,
          x: p.x,
          z: p.z,
          y: 104,
          facing: p.facing
        };
        p.drones = p.drones || [];
        if (p.drones.length >= 3) p.drones[0] = exaDrone;
        else p.drones.push(exaDrone);
        audio.sfxMissionComplete();
        audio.speakText("Exascale GPU Foundry locked down! Operation Cerebral Valley complete! Enjoy your autonomous combat drone!", "en-US", "en");
        ss.message = "🏆 OP CEREBRAL VALLEY COMPLETE!! +CHF 1,500, +2 LV & FREE EXASCALE-GPU COMBAT DRONE DEPLOYED!";
        addFloatText("🏆 OP CEREBRAL VALLEY COMPLETE! +CHF 1,500 & GPU DRONE!", VIEW_W / 2, 175, "#4ade80");
      } else {
        audio.sfxBuyEat();
        ss.message = shop.buyQuote;
      }
      ss.talkTimer = 155;
      return;
    }

    // Completing Canton Shop Dispatch or Swiss Story / Lab Milestones also liberates the current Swiss Canton!
    const shopZoneCanton = getZoneCantonCode ? getZoneCantonCode(ZONES[game.zoneIndex]) : null;
    if (choice.cantonMissionItem && shopZoneCanton) {
      const boostText = applyItemStats(choice);
      const newlyDone = completeCantonMission(shopZoneCanton);
      ss.message = newlyDone
        ? `🇨🇭 CANTON ${shopZoneCanton} MISSION COMPLETED! (+CHF 135 Bounty! ${game.completedCantons.size}/26 Cantons)`
        : `${shop.buyQuote} [${boostText} • ${game.completedCantons.size}/26 Cantons]`;
      ss.talkTimer = 120;
      return;
    }

    if (choice.grantLevels) {
      if (choice.trainingId) p.completedTrainings.add(choice.trainingId);
      const boostText = applyItemStats(choice);
      grantPlayerLevelUp(choice.grantLevels);
      if (shopZoneCanton) completeCantonMission(shopZoneCanton);
      ss.message = `${shop.buyQuote} [NOW LV.${p.level}! ${boostText}]`;
      ss.talkTimer = 120;
      return;
    }

    audio.sfxBuyEat();

    if (choice.grantWatch) {
      const wSpec = grantAndEquipWatch(p, choice.grantWatch, false);
      const boostText = applyItemStats(choice);
      if (audio.sfxWatchTick) audio.sfxWatchTick();
      const pct = Math.round(((wSpec && wSpec.speedBonus) || 0.14) * 100);
      ss.message = `${wSpec ? wSpec.name : "⌚ SWISS WATCH"} EQUIPPED (+${pct}% MOVE SPEED! [Y] Switch/Off)${boostText ? " • " + boostText : ""}`;
      ss.talkTimer = 135;
      return;
    } else if (choice.grantGear) {
      p[choice.grantGear] = true;
      if (choice.grantGear === "hydroflyGear") {
        p.swimGear = true;
        p._pendingGearHint = "hydrofly";
      } else if (choice.grantGear === "swimGear") {
        p._pendingGearHint = "swim";
      } else if (choice.grantGear === "paraglideGear") {
        p._pendingGearHint = "paraglide";
      }
      if (choice.grantGear === "skiGear" && ZONES[game.zoneIndex].isSkiZone) p.onSkis = true;
      const boostText = applyItemStats(choice);
      const keyHint =
        choice.grantGear === "paraglideGear"
          ? " [PRESS P OUTSIDE TO MOUNT!]"
          : choice.grantGear === "hydroflyGear" || choice.grantGear === "swimGear"
          ? " [PRESS H OUTSIDE TO MOUNT!]"
          : "";
      ss.message = `${shop.buyQuote} (${boostText})${keyHint}`;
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
      leaveShopToStreet();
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
    p.slowTimer = 0;
    p.stunTimer = 0;
    p.dizzyTimer = 0;
    p.rootTimer = 0;
    p.poisonTimer = 0;
    const summary = applyItemStats(item);
    audio.sfxBuyEat();
    addBubble("EN GUETE!", p, 55);
    addFloatText(summary, p.x - game.camX, p.z - p.y - 125, "#4ade80");
  }

  function spawnHeroSummon(kind, count = 1, duration = 560, customPos = null) {
    const p = game.player;
    const zone = getActiveZone();
    const maxW = getWorldMaxX(zone);
    const baseX = customPos && typeof customPos.x === "number" ? customPos.x : p.x;
    const baseZ = customPos && typeof customPos.z === "number" ? customPos.z : p.z;
    for (let i = 0; i < count; i++) {
      const offsetSide = customPos
        ? count === 1
          ? 0
          : i === 0
          ? -32
          : 32
        : count === 2
        ? i === 0
          ? -44
          : 44
        : (48 + i * 36) * p.facing;
      const smObj = {
        id: uidCounter++,
        kind,
        x: Math.max(60, Math.min(maxW, baseX + offsetSide)),
        z: baseZ + (count > 1 ? (i % 2 === 0 ? -14 : 14) : 0),
        y: kind === "phoenix" || kind === "owl_companion" || kind === "gold_drone" ? 96 : 0,
        facing: p.facing,
        atkCd: 8 + i * 6,
        atkAnim: 0,
        timer: duration
      };
      smObj.z = clampSummonZToDryLand(smObj, smObj.z, zone);
      game.summons.push(smObj);
    }
  }

  function hasUnlockedPassive(p, passiveKind) {
    if (!p) return false;
    const hSkills = p.heroSkills || HERO_SKILLS;
    const passSk = hSkills.find((s) => s.isPassive && s.passiveKind === passiveKind);
    if (passSk) {
      return p.level >= (passSk.unlockLv || 1);
    }
    return false;
  }

  // --- MOUSE TARGET RESOLUTION & LIVE RETICLE CONTROLLER FOR ALL 16 MYTHIC HEROES! ---
  function resolveMouseWorldTarget(screenX, screenY, forSkillTarget = null) {
    const p = game.player;
    const zone = getActiveZone();
    const st = forSkillTarget || game.skillTarget;
    if (!p || !zone) {
      return { worldX: 500, worldZ: 550, landingY: 0, onPlatform: false, lockedEnemy: null, selfTarget: false };
    }

    const useIsoMouse = Boolean(unprojectIso);
    const unproj = useIsoMouse
      ? unprojectIso(
          typeof screenX === "number" ? screenX : 640,
          typeof screenY === "number" ? screenY : 540,
          game.isoCamX || p.x,
          game.isoCamZ || p.z,
          0
        )
      : null;
    const rawWorldX = unproj ? unproj.wx : (typeof screenX === "number" ? screenX : 640) + game.camX;
    const rawScreenY = typeof screenY === "number" ? screenY : 540;
    const isBlink = st && st.mode === "blink";

    const maxAllowedX =
      (!game.openWorldMode || isSpecialArenaOpenWorld()) && isBlink && zone.isParaglideZone && !p.isParagliding
        ? (zone.cliffLaunchX || 740) - 12
        : getWorldMaxX(zone);
    const worldX = Math.max(52, Math.min(maxAllowedX, rawWorldX));

    // Check if mouse is pointing at an elevated 2.5D street platform / balcony!
    let landingY = 0;
    let onPlatform = false;
    let worldZ = Math.max(getWorldMinZ() + 8, Math.min(getWorldMaxZ() - 8, unproj ? unproj.wz : (screenYToWorldZ ? screenYToWorldZ(rawScreenY) : rawScreenY)));

    if (isBlink && Array.isArray(game.platforms)) {
      for (const plat of game.platforms) {
        const halfW = plat.w / 2 - 8;
        const topScreenY = (worldZToScreenY ? worldZToScreenY(plat.z) : plat.z) - plat.height;
        if (Math.abs(worldX - plat.x) <= halfW && Math.abs(rawScreenY - topScreenY) <= 34) {
          landingY = plat.height;
          worldZ = plat.z;
          onPlatform = true;
          break;
        }
      }
    }

    if (
      isBlink &&
      !onPlatform &&
      zone.hasSwimmableLake &&
      !p.isParagliding &&
      !p.waterGearMode
    ) {
      worldZ = Math.min(worldZ, (zone.waterZStart || 590) - 10);
    }

    // Unit-target lock-on: snap onto closest living enemy near mouse cursor (or self if allowSelf & near hero!)
    let lockedEnemy = null;
    let selfTarget = false;
    if (st && st.mode === "unit") {
      const pScreenX = p.x - game.camX;
      const pScreenY = p.z - (p.y || 0) - 36;
      const distToSelf = Math.hypot(rawWorldX - game.camX - pScreenX, rawScreenY - pScreenY);

      let bestDist = 260;
      for (const e of game.enemies) {
        if (e.state === "ko" || e.hp <= 0) continue;
        const ex = e.x;
        const ey = e.z - (e.y || 0) - 34;
        const d = Math.hypot(rawWorldX - ex, rawScreenY - ey);
        if (d < bestDist) {
          bestDist = d;
          lockedEnemy = e;
        }
      }
      if (st.allowSelf && distToSelf <= 52 && (!lockedEnemy || distToSelf < bestDist)) {
        lockedEnemy = null;
        selfTarget = true;
      }
      if (lockedEnemy) {
        return {
          worldX: lockedEnemy.x,
          worldZ: lockedEnemy.z,
          landingY: lockedEnemy.y || 0,
          onPlatform: false,
          lockedEnemy,
          selfTarget: false
        };
      }
      if (selfTarget) {
        return {
          worldX: p.x,
          worldZ: p.z,
          landingY: p.y || 0,
          onPlatform: false,
          lockedEnemy: null,
          selfTarget: true
        };
      }
    }

    return { worldX, worldZ, landingY, onPlatform, lockedEnemy: null, selfTarget: false };
  }

  function cancelSkillTargeting(showToast = false) {
    if (!game.skillTarget) return;
    game.skillTarget = null;
    audio.sfxCursor();
    if (showToast && game.player) {
      addFloatText(t("aimCanceledToast"), game.player.x - game.camX, game.player.z - (game.player.y || 0) - 96, "#94a3b8");
    }
  }

  function confirmSkillTargetClick(screenX, screenY) {
    if (!game.skillTarget || game.mode !== "street") return false;
    const st = game.skillTarget;
    const resolved = resolveMouseWorldTarget(screenX, screenY, st);
    game.skillTarget = null;
    castHeroSkill(st.slotIdx, resolved);
    return true;
  }

  function triggerSkillSlot(slotIdx) {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0) return;
    game.skillTarget = null;
    castHeroSkill(slotIdx, null);
  }

  // --- ALL 26 SWISS CANTON HEROES × 4 ABILITIES = 104 SPELLS & LV.6 ULTIMATES (INSTANT NEARBY-ENEMY AUTO-TARGET)! ---
  function castHeroSkill(slotIdx, targetOpts = null) {
    const p = game.player;
    const hSkills = p.heroSkills || HERO_SKILLS;
    const sk = hSkills[slotIdx];
    if (!sk || game.mode !== "street" || (p.resurrectTimer || 0) > 0) return;

    const skKey = sk.kind || sk.id;
    const skName = locText(sk.name);

    if (p.level < sk.unlockLv) {
      audio.sfxError();
      addFloatText(`🔒 ${t("hudUnlockAt", { lv: sk.unlockLv })} (${skName})`, p.x - game.camX, p.z - p.y - 115, "#fca5a5");
      return;
    }

    // PASSIVE SKILLS TRIGGER AUTOMATICALLY — NO NEED TO CLICK OR SPEND MP!
    if (sk.isPassive) {
      audio.sfxCursor();
      addFloatText(t("hudPassiveToast", { skill: skName }), p.x - game.camX, p.z - p.y - 115, "#4ade80");
      return;
    }

    if ((p.skillCds[skKey] || 0) > 0) {
      audio.sfxError();
      const remCd = p.skillCds[skKey] || 0;
      const totalSec = Math.ceil(remCd / 60);
      const secs =
        remCd >= 3600
          ? `${Math.floor(totalSec / 60)}:${String(totalSec % 60).padStart(2, "0")}`
          : (remCd / 60).toFixed(1);
      addFloatText(`${skName} — ${t("hudSkillCd", { sec: secs })}`, p.x - game.camX, p.z - p.y - 115, "#fca5a5");
      return;
    }

    const reqMp = computeSkillMpCost ? computeSkillMpCost(sk, p.level) : sk.mpCost;
    const rawCdDuration = computeSkillCooldownTicks ? computeSkillCooldownTicks(sk, slotIdx) : sk.cdTicks;
    const cdDuration = hasUnlockedPassive(p, "precision_gear") ? Math.max(20, Math.round(rawCdDuration * 0.75)) : rawCdDuration;

    if (p.mp < reqMp) {
      audio.sfxError();
      addFloatText(t("hudNeedMp", { mp: reqMp }), p.x - game.camX, p.z - p.y - 115, "#7dd3fc");
      return;
    }

    p.mp -= reqMp;
    p.skillCds[skKey] = cdDuration;
    game.skillTarget = null;

    const zone = getActiveZone();
    const sx = p.x - game.camX;
    const sy = p.z - p.y - 54;
    const hydroCoreMult = hasUnlockedPassive(p, "hydro_core") ? 1.20 : 1.0;
    const jobSpellMult = p.jobSkillDmgMult || 1.0;
    const spellPower = Math.round((26 + p.level * 7 + Math.round((p.stats.punch + p.stats.kick) * 0.45)) * hydroCoreMult * jobSpellMult);

    // Smart fallback target when quick-cast or invoked directly without mouse coordinates
    const findClosestEnemyNear = (wx, wz, maxRange = 640) => {
      let best = null;
      let bestD = maxRange;
      for (const e of game.enemies) {
        if (e.state === "ko" || e.hp <= 0) continue;
        const d = Math.hypot(e.x - wx, (e.z - wz) * 1.25);
        if (d < bestD) {
          bestD = d;
          best = e;
        }
      }
      return best;
    };

    const maxBlinkX = (!game.openWorldMode || isSpecialArenaOpenWorld()) && zone.isParaglideZone && !p.isParagliding ? (zone.cliffLaunchX || 740) - 12 : getWorldMaxX(zone);
    const defaultTargetEnemy = findClosestEnemyNear(p.x + p.facing * 45, p.z, 620);
    const tX =
      targetOpts && typeof targetOpts.worldX === "number"
        ? Math.max(52, Math.min(maxBlinkX, targetOpts.worldX))
        : defaultTargetEnemy
        ? Math.max(52, Math.min(maxBlinkX, defaultTargetEnemy.x))
        : Math.max(52, Math.min(maxBlinkX, p.x + p.facing * 210));
    const tZ =
      targetOpts && typeof targetOpts.worldZ === "number"
        ? Math.max(getWorldMinZ() + 8, Math.min(getWorldMaxZ() - 8, targetOpts.worldZ))
        : defaultTargetEnemy
        ? defaultTargetEnemy.z
        : p.z;
    const tLandingY = targetOpts && typeof targetOpts.landingY === "number" ? targetOpts.landingY : 0;
    const tSelf = Boolean(targetOpts && targetOpts.selfTarget);
    const tEnemy =
      tSelf
        ? null
        : (targetOpts && targetOpts.lockedEnemy && targetOpts.lockedEnemy.state !== "ko"
            ? targetOpts.lockedEnemy
            : findClosestEnemyNear(tX, tZ, 260) || defaultTargetEnemy);

    if (!tSelf && Math.abs(tX - p.x) > 8) {
      p.facing = tX >= p.x ? 1 : -1;
    }

    const hitEnemiesInRadius = (cx, cz, rad, dmg, knockDir, extraFn) => {
      let count = 0;
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        if (Math.hypot(e.x - cx, (e.z - cz) * 1.3) <= rad) {
          count++;
          if (extraFn) extraFn(e);
          if (dmg > 0) {
            const kSign = knockDir !== null ? knockDir : Math.sign(e.x - cx || p.facing) * 9;
            damageEnemy(e, computePlayerScaledDamage(dmg, e), kSign, dmg >= 28);
          }
        }
      }
      return count;
    };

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

    const computeAimVector = (speed) => {
      const dx = tX - p.x;
      const dz = tZ - p.z;
      const len = Math.hypot(dx, dz);
      if (len < 6) return { vx: p.facing * speed, vz: 0, dirX: p.facing, dirZ: 0 };
      return {
        vx: (dx / len) * speed,
        vz: (dz / len) * speed * 0.72,
        dirX: dx / len,
        dirZ: dz / len
      };
    };

    const executeTeleportTo = (destX, destZ, destSupportY, portalColor) => {
      addHitSparks(p.x - game.camX, p.z - (p.y || 0) - 42, portalColor, 18);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 14, maxRadius: 95, life: 14, maxLife: 14, isPlayerWave: true });
      p.x = destX;
      p.z = destZ;
      p.onLadder = false;
      p.activeLadder = null;
      if (game.openWorldMode && isOpenWorldWater && !p.isParagliding) {
        const inLk = isOpenWorldWater(p.x, p.z, ZONES);
        if (inLk && !p.waterGearMode) {
          const curD = getDistrictAt ? getDistrictAt(p.x, p.z) : null;
          if (curD) p.z = Math.min(p.z, curD.oz + 684);
        }
        p.inWater = Boolean(p.waterGearMode && isOpenWorldWater(p.x, p.z, ZONES));
      } else if (zone.hasSwimmableLake && !p.isParagliding) {
        const wl = zone.waterZStart || 590;
        if (!p.waterGearMode && p.z > wl - 8) p.z = wl - 10;
        p.inWater = Boolean(p.waterGearMode && p.z >= wl + 4);
      }
      if (!p.inFighterJet && !p.isParagliding && !p.isHydroflying) {
        p.supportY = destSupportY || 0;
        p.y = p.supportY;
        p.vy = 0;
        if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
          const safeOW = resolveOpenWorldBuildingCollision(p.x, p.z, p.x, p.z, ZONES, 26);
          p.x = safeOW.x;
          p.z = safeOW.z;
        } else {
          const safeTele = pushOutOfSolidObstacles(p.x, p.z, p.y, {
            extraPadX: p.inTank ? 26 : p.inRobot ? 12 : 0,
            maxZ: zone.hasSwimmableLake && !p.waterGearMode ? (zone.waterZStart || 590) - 6 : Z_MAX
          });
          p.x = safeTele.x;
          p.z = safeTele.z;
        }
      }
      p.rootTimer = 0;
      p.slowTimer = 0;
      p.stunTimer = 0;
      p.invulnTimer = Math.max(p.invulnTimer, 32);
      addHitSparks(p.x - game.camX, p.z - (p.y || 0) - 42, "#fde047", 20);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 16, maxRadius: 135, life: 16, maxLife: 16, isPlayerWave: true });
    };

    // ==================== 1. RADIANT ARCHONS ====================
    if (skKey === "holy_light") {
      audio.sfxBuyEat();
      if (tSelf || !tEnemy) {
        p.hp = Math.min(p.maxHp, p.hp + 62 + p.level * 5);
        addHitSparks(sx, sy, "#fde047", 18);
        game.spellZones.push({ id: uidCounter++, kind: "holy_pillar", x: p.x, z: p.z, radius: 70, damage: 0, timer: 24, tickCd: 999 });
        hitEnemiesInRadius(p.x, p.z, 155, spellPower * 0.85, null);
        addFloatText(`✨ ${skName} (+HP)!`, sx, sy - 58, "#fde047");
      } else {
        p.hp = Math.min(p.maxHp, p.hp + 38 + p.level * 3);
        game.spellZones.push({ id: uidCounter++, kind: "holy_pillar", x: tEnemy.x, z: tEnemy.z, radius: 75, damage: 0, timer: 26, tickCd: 999 });
        addHitSparks(tEnemy.x - game.camX, tEnemy.z - (tEnemy.y || 0) - 42, "#fde047", 18);
        damageEnemy(tEnemy, computePlayerScaledDamage(spellPower * 1.25, tEnemy), p.facing * 10, true);
        hitEnemiesInRadius(tEnemy.x, tEnemy.z, 95, spellPower * 0.55, null);
        addFloatText(`✨ ${skName}!`, tEnemy.x - game.camX, tEnemy.z - 86, "#fde047");
      }
    } else if (skKey === "divine_shield") {
      audio.sfxLevelUp();
      p.invulnShieldTimer = 270;
      p.invulnTimer = Math.max(p.invulnTimer, 270);
      addHitSparks(sx, sy, "#fde047", 16);
      addFloatText(`🛡️ ${skName}!`, sx, sy - 58, "#fde047");
    } else if (skKey === "thunder_clap") {
      audio.sfxGroundSlam();
      p.state = "punch";
      p.stateTimer = 15;
      triggerImpact(2, 8, 5);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 18, maxRadius: 185, life: 20, maxLife: 20, isPlayerWave: true });
      addHitSparks(sx, p.z - 10, "#38bdf8", 16);
      hitEnemiesInRadius(p.x, p.z, 185, spellPower * 1.05, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 65);
      });
      addFloatText(`⚡ ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "ult_resurrection") {
      audio.sfxMetamorphosis();
      p.hp = p.maxHp;
      p.ultKind = "ult_resurrection";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      p.invulnShieldTimer = 240;
      game.spellZones.push({ id: uidCounter++, kind: "holy_pillar", x: p.x, z: p.z, radius: 95, damage: 0, timer: 32, tickCd: 999 });
      hitEnemiesInRadius(p.x, p.z, 360, spellPower * 1.4, null);
      addBubble(`✨ ${skName}!!`, p, 95);
    } else if (skKey === "blizzard" || skKey === "flame_strike") {
      audio.sfxChaosFireball();
      const isBlizz = skKey === "blizzard";
      const col = isBlizz ? "#38bdf8" : "#ef4444";
      // Immediate first-wave impact at mouse-clicked (tX, tZ) + persistent 3.8s AoE zone!
      hitEnemiesInRadius(tX, tZ, 125, spellPower * 0.55, 0, (e) => {
        if (isBlizz) e.stunTimer = Math.max(e.stunTimer || 0, 28);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: skKey,
        x: tX,
        z: tZ,
        radius: 125,
        damage: Math.round(spellPower * 0.52),
        timer: 228,
        tickCd: 28
      });
      addFloatText(`${isBlizz ? "❄️" : "🔥"} ${skName}!`, tX - game.camX, tZ - 88, col);
    } else if (skKey === "summon_water") {
      audio.sfxSplash();
      addHitSparks(tX - game.camX, tZ - 28, "#38bdf8", 16);
      hitEnemiesInRadius(tX, tZ, 85, spellPower * 0.55, null);
      spawnHeroSummon("water_elemental", 1, 660, { x: tX, z: tZ });
      addFloatText(`🌊 ${skName}!`, tX - game.camX, tZ - 76, "#38bdf8");
    } else if (skKey === "frost_nova") {
      // LICH FROST NOVA: Mouse-targeted icy detonation centered right on clicked enemy / spot!
      audio.sfxManaBurn();
      const novaX = tEnemy ? tEnemy.x : tX;
      const novaZ = tEnemy ? tEnemy.z : tZ;
      game.groundWaves.push({ x: novaX, z: novaZ, radius: 16, maxRadius: 165, life: 18, maxLife: 18, isPlayerWave: true });
      addHitSparks(novaX - game.camX, novaZ - 38, "#38bdf8", 20);
      if (tEnemy) {
        tEnemy.stunTimer = Math.max(tEnemy.stunTimer || 0, 95);
        damageEnemy(tEnemy, computePlayerScaledDamage(spellPower * 1.2, tEnemy), p.facing * 8, true);
      }
      hitEnemiesInRadius(novaX, novaZ, 150, spellPower * 0.8, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 80);
      });
      addFloatText(`❄️ ${skName}!`, novaX - game.camX, novaZ - 86, "#7dd3fc");
    } else if (skKey === "ult_archmage") {
      // ARCHMAGE MASS TELEPORT STORM: Teleports Archmage + ALL Allies/Summons/Drones to mouse-clicked (tX, tZ)!
      audio.sfxMetamorphosis();
      executeTeleportTo(tX, tZ, tLandingY, "#38bdf8");
      // Mass-teleport all active summons, ?-box animal companions & escort drones to destination!
      game.summons.forEach((sm, idx) => {
        if (sm.kind !== "serpent_ward") {
          sm.x = Math.max(58, Math.min(getWorldMaxX(zone), p.x + (idx % 2 === 0 ? -46 : 46)));
          sm.z = clampSummonZToDryLand(sm, p.z + (idx % 2 === 0 ? -14 : 14), zone);
        }
      });
      if (p.drones) {
        p.drones.forEach((dr, di) => {
          dr.x = p.x + (di === 0 ? -42 : 42);
          dr.z = p.z;
        });
      }
      hitEnemiesInRadius(p.x, p.z, 165, spellPower * 1.15, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 60);
      });
      p.ultKind = "ult_archmage";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`☄️ ${skName}!!`, p, 95);
    } else if (skKey === "storm_bolt") {
      audio.sfxHeavyHit();
      p.state = "punch";
      p.stateTimer = 14;
      const aim = computeAimVector(15.5);
      game.chaosOrbs.push({
        id: uidCounter++,
        visualKind: "storm_bolt",
        targetEnemy: tEnemy || null,
        x: p.x + p.facing * 34,
        z: p.z,
        y: (p.y || 0) + 46,
        vx: aim.vx,
        vz: aim.vz,
        color: "#60a5fa",
        stunTicks: 185,
        damage: Math.round(spellPower * 1.32),
        life: 48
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
      const bx = tEnemy ? tEnemy.x : tX;
      const bz = tEnemy ? tEnemy.z : tZ;
      addHitSparks(bx - game.camX, bz - 38, "#4ade80", 16);
      hitEnemiesInRadius(bx, bz, 95, spellPower * 0.6, 0, (e) => {
        e.rootTimer = Math.max(e.rootTimer || 0, 150);
        e.banishTimer = 300; // +50% amplified damage taken!
      });
      addFloatText(`🟢 ${skName} (+50% DMG)!`, bx - game.camX, bz - 84, "#4ade80");
    } else if (skKey === "siphon_mana" || skKey === "mana_burn") {
      audio.sfxManaBurn();
      p.state = "punch";
      p.stateTimer = 14;
      const beamEndX = tEnemy ? tEnemy.x : tX;
      const beamEndY = tEnemy ? tEnemy.z - (tEnemy.y || 0) - 42 : tZ - 42;
      game.spellBeams.push({
        x1: p.x + p.facing * 20,
        y1: p.z - p.y - 46,
        x2: beamEndX,
        y2: beamEndY,
        color: sk.color,
        timer: 22
      });
      const victims = tEnemy
        ? [tEnemy, ...game.enemies.filter((e) => e.id !== tEnemy.id && e.state !== "ko" && Math.hypot(e.x - tEnemy.x, e.z - tEnemy.z) <= 72)]
        : game.enemies.filter((e) => e.state !== "ko" && Math.hypot(e.x - tX, e.z - tZ) <= 95);
      let totalSiphoned = 0;
      for (const e of victims) {
        const manaBurned = Math.max(24 + p.level * 5, Math.min(e.mp || 0, 48 + p.level * 8));
        e.mp = Math.max(0, (e.mp || 0) - manaBurned);
        totalSiphoned += manaBurned;
        addHitSparks(e.x - game.camX, e.z - (e.y || 0) - 42, sk.color, 10);
        damageEnemy(e, computePlayerScaledDamage(spellPower * 0.95 + manaBurned * 0.55, e), p.facing * 10, true);
      }
      if (skKey === "siphon_mana") {
        const gainedMp = Math.max(28, Math.round(totalSiphoned * 0.85));
        p.mp = Math.min(p.maxMp, p.mp + gainedMp);
        addFloatText(`🔮 ${skName} (+${gainedMp} MP)!`, sx, sy - 58, "#38bdf8");
      } else {
        addFloatText(`🔥 ${skName}!`, beamEndX - game.camX, beamEndY - 36, sk.color);
      }
    } else if (skKey === "ult_phoenix") {
      audio.sfxMetamorphosis();
      addHitSparks(tX - game.camX, tZ - 36, "#f97316", 20);
      hitEnemiesInRadius(tX, tZ, 130, spellPower * 1.15, null);
      spawnHeroSummon("phoenix", 1, 720, { x: tX, z: tZ });
      p.ultKind = "ult_phoenix";
      p.ultTimer = 720;
      p.ultMaxTimer = 720;
      addBubble(`🔥 ${skName}!!`, p, 95);

    // ==================== 2. SAVAGE CLAN ====================
    } else if (skKey === "wind_walk") {
      // TRUE BLADEMASTER WIND WALK: NO sudden teleport — Stealth + +60% Move Speed for 6s + 2.5x Backstab on next attack!
      audio.sfxEvasion();
      p.windWalkTimer = 360;
      p.evasionBuffTimer = 90;
      p.stunTimer = 0;
      p.rootTimer = 0;
      p.slowTimer = 0;
      addHitSparks(sx, sy, "#e0f2fe", 14);
      addFloatText(`💨 ${skName} (+60% SPD)!`, sx, sy - 58, "#f87171");
    } else if (skKey === "blink") {
      // WARDEN MOUSE-TARGETED SHADOW BLINK: Teleport to exact clicked (tX, tZ) / platform!
      audio.sfxEvasion();
      executeTeleportTo(tX, tZ, tLandingY, "#a855f7");
      hitEnemiesInRadius(p.x, p.z, 95, spellPower * 0.65, null);
      addFloatText(`✨ ${skName}!`, p.x - game.camX, p.z - (p.y || 0) - 96, sk.color);
    } else if (skKey === "mirror_image") {
      audio.sfxEvasion();
      p.evasionBuffTimer = 60;
      p.invulnTimer = Math.max(p.invulnTimer, 24);
      p.rootTimer = 0;
      p.poisonTimer = 0;
      game.summons = game.summons.filter((s) => s.kind !== "blade_clone");
      spawnHeroSummon("blade_clone", 2, 540);
      addHitSparks(sx, sy, "#38bdf8", 16);
      addFloatText(`⚔️ ${skName} (×2)!`, sx, sy - 58, "#38bdf8");
    } else if (skKey === "ult_bladestorm") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_bladestorm";
      p.ultTimer = 480;
      p.ultMaxTimer = 480;
      p.invulnTimer = 60;
      addBubble(`🌪️ ${skName}!!`, p, 95);
    } else if (skKey === "chain_lightning") {
      audio.sfxManaBurn();
      const ordered = game.enemies
        .filter((e) => e.state !== "ko" && e.hp > 0)
        .sort((a, b) => {
          if (tEnemy && a.id === tEnemy.id) return -1;
          if (tEnemy && b.id === tEnemy.id) return 1;
          return Math.hypot(a.x - tX, a.z - tZ) - Math.hypot(b.x - tX, b.z - tZ);
        })
        .slice(0, 4);
      let prevX = p.x;
      let prevY = p.z - (p.y || 0) - 48;
      ordered.forEach((e, idx) => {
        game.spellBeams.push({ x1: prevX, y1: prevY, x2: e.x, y2: e.z - (e.y || 0) - 44, color: "#38bdf8", timer: 24 });
        prevX = e.x;
        prevY = e.z - (e.y || 0) - 44;
        const falloff = Math.max(0.65, 1 - idx * 0.1);
        damageEnemy(e, computePlayerScaledDamage(spellPower * 1.15 * falloff, e), p.facing * 9, idx === 0);
      });
      addFloatText(`⚡ ${skName}!`, (tEnemy ? tEnemy.x : tX) - game.camX, (tEnemy ? tEnemy.z : tZ) - 86, "#38bdf8");
    } else if (skKey === "far_sight") {
      audio.sfxManaBurn();
      p.searingTimer = 360;
      game.groundWaves.push({ x: tX, z: tZ, radius: 20, maxRadius: 155, life: 18, maxLife: 18, isPlayerWave: true });
      addHitSparks(tX - game.camX, tZ - 32, "#fde047", 16);
      hitEnemiesInRadius(tX, tZ, 160, spellPower * 0.85, 0, (e) => {
        e.banishTimer = Math.max(e.banishTimer || 0, 180);
      });
      addFloatText(`👁️ ${skName} (+35% CRIT)!`, tX - game.camX, tZ - 86, "#fde047");
    } else if (skKey === "feral_spirit") {
      audio.sfxLevelUp();
      game.summons = game.summons.filter((s) => s.kind !== "wolf");
      spawnHeroSummon("wolf", 2, 660);
      addFloatText(`🐺 ${skName} (×2)!`, sx, sy - 58, "#e2e8f0");
    } else if (skKey === "ult_earthquake") {
      audio.sfxMetamorphosis();
      triggerImpact(3, 24, 6);
      game.spellZones.push({
        id: uidCounter++,
        kind: "earthquake",
        x: tX,
        z: tZ,
        radius: 205,
        damage: Math.round(spellPower * 0.65),
        timer: 320,
        tickCd: 24
      });
      hitEnemiesInRadius(tX, tZ, 210, spellPower * 1.1, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 90);
      });
      p.ultKind = "ult_earthquake";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌋 ${skName}!!`, p, 95);
    } else if (skKey === "shockwave" || skKey === "carrion_swarm") {
      audio.sfxChaosFireball();
      p.state = "punch";
      p.stateTimer = 14;
      const isBats = skKey === "carrion_swarm";
      const aim = computeAimVector(15);
      const count = isBats ? 3 : 1;
      for (let w = 0; w < count; w++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: isBats ? "bats" : "shockwave",
          pierce: true,
          lifestealOnHit: isBats ? 8 : 0,
          hitSet: new Set(),
          x: p.x + p.facing * (30 + w * 18),
          z: Math.max(getWorldMinZ() + 8, Math.min(getWorldMaxZ() - 8, p.z + (isBats ? (w - 1) * 18 : 0))),
          y: (p.y || 0) + (isBats ? 44 : 18),
          vx: aim.vx,
          vz: aim.vz,
          color: sk.color,
          damage: isBats ? Math.round(spellPower * 0.72) : Math.round(spellPower * 1.25),
          life: 48
        });
      }
      addFloatText(`${isBats ? "🦇" : "🌊"} ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "war_stomp") {
      audio.sfxGroundSlam();
      triggerImpact(3, 10, 6);
      game.groundWaves.push({ x: p.x, z: p.z, radius: 18, maxRadius: 190, life: 20, maxLife: 20, isPlayerWave: true });
      addHitSparks(sx, p.z - 8, "#fb923c", 18);
      hitEnemiesInRadius(p.x, p.z, 190, spellPower, null, (e) => {
        e.stunTimer = 210;
      });
      addFloatText(`🐂 ${skName}!`, sx, sy - 58, "#fb923c");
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
      p.hp = Math.min(p.maxHp, p.hp + 52 + p.level * 5);
      const bounceTargets = game.enemies
        .filter((e) => e.state !== "ko" && e.hp > 0)
        .sort((a, b) => Math.hypot(a.x - tX, a.z - tZ) - Math.hypot(b.x - tX, b.z - tZ))
        .slice(0, 3);
      let bx = p.x;
      let by = p.z - (p.y || 0) - 46;
      for (const e of bounceTargets) {
        game.spellBeams.push({ x1: bx, y1: by, x2: e.x, y2: e.z - (e.y || 0) - 42, color: "#4ade80", timer: 22 });
        bx = e.x;
        by = e.z - (e.y || 0) - 42;
        damageEnemy(e, computePlayerScaledDamage(spellPower * 0.82, e), p.facing * 8, false);
      }
      addFloatText(`💚 ${skName} (+HP)!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "hex") {
      audio.sfxEntangle();
      const hx = tEnemy ? tEnemy.x : tX;
      const hz = tEnemy ? tEnemy.z : tZ;
      addHitSparks(hx - game.camX, hz - 34, "#a855f7", 16);
      hitEnemiesInRadius(hx, hz, 82, 12, 0, (e) => {
        if (e.type === "boss") e.stunTimer = Math.max(e.stunTimer || 0, 80);
        else e.hexTimer = 250;
      });
      addFloatText(`🐸 ${skName}!`, hx - game.camX, hz - 82, "#a855f7");
    } else if (skKey === "serpent_ward") {
      audio.sfxDoor();
      spawnHeroSummon("serpent_ward", 2, 620, { x: tX, z: tZ });
      addFloatText(`🐍 ${skName} (×2)!`, tX - game.camX, tZ - 76, "#eab308");
    } else if (skKey === "ult_voodoo") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_voodoo";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      p.invulnShieldTimer = 540;
      addBubble(`🎭 ${skName}!!`, p, 95);

    // ==================== 3. UNDYING LEGION ====================
    } else if (skKey === "death_coil") {
      audio.sfxChaosFireball();
      p.hp = Math.min(p.maxHp, p.hp + (tSelf ? 58 + p.level * 5 : 32 + p.level * 3));
      if (!tSelf) {
        const aim = computeAimVector(14.5);
        game.chaosOrbs.push({
          id: uidCounter++,
          targetEnemy: tEnemy || null,
          x: p.x + p.facing * 36,
          z: p.z,
          y: (p.y || 0) + 44,
          vx: aim.vx,
          vz: aim.vz,
          color: "#4ade80",
          damage: Math.round(spellPower * 1.25),
          life: 48
        });
      }
      addFloatText(`💀 ${skName} (+HP)!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "death_pact") {
      audio.sfxBuyEat();
      p.hp = Math.min(p.maxHp, p.hp + 58 + p.level * 5);
      p.roarTimer = 360;
      addHitSparks(sx, sy, "#a855f7", 14);
      addFloatText(`💜 ${skName} (+HP & +ATK)!`, sx, sy - 58, "#c084fc");
    } else if (skKey === "ult_animate_dead") {
      audio.sfxMetamorphosis();
      addHitSparks(tX - game.camX, tZ - 26, "#10b981", 18);
      hitEnemiesInRadius(tX, tZ, 120, spellPower * 0.9, null);
      spawnHeroSummon("undead_knight", 2, 680, { x: tX, z: tZ });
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
      if (p.inRobot && (p.robotHp || 0) > 14) {
        p.robotHp = Math.max(1, p.robotHp - 14);
      } else {
        p.hp = Math.max(10, p.hp - 14);
      }
      p.mp = Math.min(p.maxMp, p.mp + 65);
      hitEnemiesInRadius(p.x, p.z, 155, spellPower * 0.75, null);
      addFloatText(`🔮 ${skName} (+65 MP)!`, sx, sy - 58, "#c084fc");
    } else if (skKey === "ult_death_decay") {
      audio.sfxMetamorphosis();
      game.spellZones.push({
        id: uidCounter++,
        kind: "death_decay",
        x: tX,
        z: tZ,
        radius: 190,
        damage: Math.round(spellPower * 0.55),
        timer: 340,
        tickCd: 24
      });
      p.ultKind = "ult_death_decay";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🩸 ${skName}!!`, p, 95);
    } else if (skKey === "sleep") {
      audio.sfxEntangle();
      const slX = tEnemy ? tEnemy.x : tX;
      const slZ = tEnemy ? tEnemy.z : tZ;
      addHitSparks(slX - game.camX, slZ - 42, "#c084fc", 14);
      hitEnemiesInRadius(slX, slZ, 92, 8, 0, (e) => {
        e.sleepTimer = 260;
      });
      addFloatText(`💤 ${skName}!`, slX - game.camX, slZ - 84, "#c084fc");
    } else if (skKey === "ult_inferno") {
      // DREADLORD MOUSE-TARGETED INFERNO METEOR CRATER + INFERNAL GOLEM!
      audio.sfxGroundSlam();
      triggerImpact(4, 14, 7);
      game.spellBeams.push({ x1: tX - 90, y1: 30, x2: tX, y2: tZ - 12, color: "#22c55e", timer: 24 });
      game.groundWaves.push({ x: tX, z: tZ, radius: 22, maxRadius: 210, life: 22, maxLife: 22, isPlayerWave: true });
      addHitSparks(tX - game.camX, tZ - 24, "#22c55e", 24);
      hitEnemiesInRadius(tX, tZ, 210, spellPower * 1.5, null, (e) => {
        e.stunTimer = 185;
        e.vy = 10;
        e.y = Math.max(e.y || 0, 5);
      });
      spawnHeroSummon("infernal", 1, 680, { x: tX, z: tZ });
      p.ultKind = "ult_inferno";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`☄️ ${skName}!!`, p, 95);
    } else if (skKey === "impale") {
      audio.sfxGroundSlam();
      triggerImpact(2, 8, 5);
      const aim = computeAimVector(48);
      game.spellZones.push({
        id: uidCounter++,
        kind: "impale",
        x: p.x + aim.dirX * 42,
        z: p.z + aim.dirZ * 26,
        dir: p.facing,
        stepX: aim.dirX * 48,
        stepZ: aim.dirZ * 30,
        radius: 150,
        damage: 0,
        timer: 26,
        tickCd: 999
      });
      // Strike & launch all enemies along the aimed 6-spike corridor!
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        for (let s = 0; s < 6; s++) {
          const sxPt = p.x + aim.dirX * (42 + s * 48);
          const szPt = p.z + aim.dirZ * (26 + s * 30);
          if (Math.hypot(e.x - sxPt, (e.z - szPt) * 1.25) <= 58) {
            e.vy = 13.5;
            e.y = Math.max(e.y || 0, 6);
            e.stunTimer = 165;
            damageEnemy(e, computePlayerScaledDamage(spellPower * 1.2, e), p.facing * 8, true);
            break;
          }
        }
      }
      addFloatText(`🦂 ${skName}!`, sx, sy - 58, "#a855f7");
    } else if (skKey === "carrion_beetles") {
      audio.sfxDoor();
      spawnHeroSummon("beetle", 2, 620);
      addFloatText(`🪲 ${skName} (×2)!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "ult_locust") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_locust";
      p.ultTimer = 660;
      p.ultMaxTimer = 660;
      addBubble(`🦗 ${skName}!!`, p, 95);

    // ==================== 4. MOONLIT WILDS ====================
    } else if (skKey === "immolation") {
      audio.sfxChaosFireball();
      p.immolationTimer = 360; // Independent 6s Fel Flame Ring (works even during Metamorphosis!)
      if (!p.ultTimer) {
        p.ultKind = "immolation_aura";
        p.ultTimer = 360;
        p.ultMaxTimer = 360;
      }
      addHitSparks(sx, sy, "#4ade80", 16);
      hitEnemiesInRadius(p.x, p.z, 165, spellPower * 0.9, null);
      addFloatText(`🔥 ${skName}!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "fan_of_knives") {
      // WARDEN FAN OF KNIVES: True 8-direction 360° radial burst of spinning silver daggers!
      audio.sfxSwing();
      for (let k = 0; k < 8; k++) {
        const ang = (k * Math.PI) / 4;
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "dagger",
          pierce: true,
          hitSet: new Set(),
          x: p.x + Math.cos(ang) * 24,
          z: Math.max(getWorldMinZ() + 10, Math.min(getWorldMaxZ() - 10, p.z + Math.sin(ang) * 18)),
          y: (p.y || 0) + 42,
          vx: Math.cos(ang) * 15,
          vz: Math.sin(ang) * 9.5,
          color: "#cbd5e1",
          damage: Math.round(spellPower * 0.88),
          life: 26
        });
      }
      hitEnemiesInRadius(p.x, p.z, 185, spellPower * 0.55, null);
      addFloatText(`🗡️ ${skName}!`, sx, sy - 58, "#cbd5e1");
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
      const ex = tEnemy ? tEnemy.x : tX;
      const ez = tEnemy ? tEnemy.z : tZ;
      addHitSparks(ex - game.camX, ez - 24, "#22c55e", 16);
      hitEnemiesInRadius(ex, ez, 105, 14, 0, (e) => {
        e.rootTimer = 228;
        e.rootDotTick = 24;
      });
      addFloatText(`🌿 ${skName}!`, ex - game.camX, ez - 82, "#4ade80");
    } else if (skKey === "force_nature") {
      audio.sfxEntangle();
      addHitSparks(tX - game.camX, tZ - 26, "#16a34a", 16);
      hitEnemiesInRadius(tX, tZ, 95, spellPower * 0.5, null);
      spawnHeroSummon("treant", 2, 620, { x: tX, z: tZ });
      addFloatText(`🌳 ${skName} (×2)!`, tX - game.camX, tZ - 78, "#22c55e");
    } else if (skKey === "ult_tranquility") {
      audio.sfxMetamorphosis();
      p.hp = Math.min(p.maxHp, p.hp + 35);
      p.ultKind = "ult_tranquility";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌿 ${skName}!!`, p, 95);
    } else if (skKey === "searing_arrows" || skKey === "shadow_strike") {
      audio.sfxChaosFireball();
      const isShadow = skKey === "shadow_strike";
      const aim = computeAimVector(16.5);
      const count = isShadow ? 1 : 3;
      for (let a = 0; a < count; a++) {
        const spreadZ = isShadow ? 0 : (a - 1) * 1.6;
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: isShadow ? "glaive" : "arrow",
          targetEnemy: isShadow ? tEnemy || null : null,
          x: p.x + p.facing * (32 + a * 18),
          z: Math.max(getWorldMinZ() + 8, Math.min(getWorldMaxZ() - 8, p.z + (isShadow ? 0 : (a - 1) * 12))),
          y: (p.y || 0) + 44,
          vx: aim.vx,
          vz: aim.vz + spreadZ,
          color: sk.color,
          damage: isShadow ? Math.round(spellPower * 1.38) : Math.round(spellPower * 0.85),
          poisonRoot: isShadow,
          venomTicks: isShadow ? 220 : 0,
          life: 48
        });
      }
      addFloatText(`${isShadow ? "🗡️" : "🏹"} ${skName}!`, sx, sy - 58, sk.color);
    } else if (skKey === "owl_scout") {
      audio.sfxEvasion();
      p.searingTimer = 360;
      hitEnemiesInRadius(tX, tZ, 115, spellPower * 0.55, 0, (e) => {
        e.banishTimer = Math.max(e.banishTimer || 0, 180);
      });
      spawnHeroSummon("owl_companion", 1, 520, { x: tX, z: tZ });
      addFloatText(`🦉 ${skName}!`, tX - game.camX, tZ - 88, "#7dd3fc");
    } else if (skKey === "ult_starfall") {
      audio.sfxMetamorphosis();
      p.ultKind = "ult_starfall";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌟 ${skName}!!`, p, 95);
    } else if (skKey === "ult_vengeance") {
      audio.sfxMetamorphosis();
      spawnHeroSummon("vengeance_clone", 1, 720);
      p.ultKind = "ult_vengeance";
      p.ultTimer = 780;
      p.ultMaxTimer = 780;
      p.hp = Math.min(p.maxHp, p.hp + 55);
      addBubble(`🗡️ ${skName}!!`, p, 95);

    // ==================== 5. 10 BRAND-NEW SWISS CANTON HERO SKILL KITS (OW, NW, ZG, BL, SH, AR, GR, AG, TG, NE) ====================
    // --- OBWALDEN (OW): VAULT KEYKEEPER ---
    } else if (skKey === "key_seal") {
      audio.sfxHeavyHit();
      p.state = "punch";
      p.stateTimer = 14;
      const aim = computeAimVector(15.5);
      game.chaosOrbs.push({
        id: uidCounter++,
        visualKind: "heraldic_key",
        targetEnemy: tEnemy || null,
        x: p.x + p.facing * 32,
        z: p.z,
        y: (p.y || 0) + 44,
        vx: aim.vx,
        vz: aim.vz,
        color: "#dc2626",
        stunTicks: 180,
        damage: Math.round(spellPower * 1.32),
        life: 48
      });
      addFloatText(`🗝️ ${skName}!`, sx, sy - 58, "#fca5a5");
    } else if (skKey === "sanctuary_ward") {
      audio.sfxBuyEat();
      const healAmt = Math.round((46 + p.level * 5) * (p.jobHealMult || 1));
      p.hp = Math.min(p.maxHp, p.hp + healAmt);
      const wardX = targetOpts && typeof targetOpts.worldX === "number" ? tX : p.x;
      const wardZ = targetOpts && typeof targetOpts.worldZ === "number" ? tZ : p.z;
      hitEnemiesInRadius(wardX, wardZ, 135, spellPower * 0.85, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 50);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "sanctuary_ward",
        x: wardX,
        z: wardZ,
        radius: 125,
        damage: Math.round(spellPower * 0.35),
        healPlayer: 8,
        timer: 240,
        tickCd: 34
      });
      addFloatText(`🔑 ${skName} (+${healAmt} HP)!`, wardX - game.camX, wardZ - 84, "#fde047");
    } else if (skKey === "ult_citadel_gate") {
      audio.sfxGroundSlam();
      triggerImpact(3, 12, 6);
      hitEnemiesInRadius(tX, tZ, 165, spellPower * 1.45, null, (e) => {
        e.stunTimer = 160;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "citadel_gate",
        x: tX,
        z: tZ,
        radius: 155,
        damage: Math.round(spellPower * 0.5),
        timer: 240,
        tickCd: 36
      });
      spawnHeroSummon("key_sentinel", 2, 680, { x: tX, z: tZ });
      p.ultKind = "ult_citadel_gate";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🏰 ${skName}!!`, p, 95);

    // --- NIDWALDEN (NW): DOUBLE-KEY MARKSMAN ---
    } else if (skKey === "twin_bolt") {
      audio.sfxSwing();
      const aim = computeAimVector(17.5);
      for (let b = 0; b < 2; b++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "twin_bolt",
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * (28 + b * 22),
          z: Math.max(getWorldMinZ() + 8, Math.min(getWorldMaxZ() - 8, p.z + (b === 0 ? -9 : 9))),
          y: (p.y || 0) + 44,
          vx: aim.vx,
          vz: aim.vz,
          color: "#f8fafc",
          damage: Math.round(spellPower * 0.85),
          life: 44
        });
      }
      addFloatText(`🏹 ${skName}!`, sx, sy - 58, "#f8fafc");
    } else if (skKey === "grappling_vault") {
      audio.sfxEvasion();
      const startX = p.x;
      const startZ = p.z;
      game.spellBeams.push({ x1: startX, y1: startZ - 42, x2: tX, y2: tZ - 42, color: "#e2e8f0", timer: 18 });
      executeTeleportTo(tX, tZ, tLandingY, "#dc2626");
      // Slash foes near midpoint and landing point!
      hitEnemiesInRadius((startX + tX) * 0.5, (startZ + tZ) * 0.5, 105, spellPower * 0.85, null);
      hitEnemiesInRadius(p.x, p.z, 115, spellPower * 0.95, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 55);
      });
      addFloatText(`🪝 ${skName}!`, p.x - game.camX, p.z - 88, "#fca5a5");
    } else if (skKey === "ult_alpine_barrage") {
      audio.sfxMetamorphosis();
      hitEnemiesInRadius(tX, tZ, 165, spellPower * 0.9, 0, (e) => {
        e.rootTimer = Math.max(e.rootTimer || 0, 120);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "alpine_barrage",
        x: tX,
        z: tZ,
        radius: 165,
        damage: Math.round(spellPower * 0.62),
        timer: 480,
        tickCd: 26
      });
      p.ultKind = "ult_alpine_barrage";
      p.ultTimer = 480;
      p.ultMaxTimer = 480;
      addBubble(`🏹 ${skName}!!`, p, 95);

    // --- ZUG (ZG): CRYPTO-GOLD SOVEREIGN ---
    } else if (skKey === "gold_barrage") {
      audio.sfxCoin();
      const aim = computeAimVector(16);
      for (let g = -1; g <= 1; g++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "gold_bullion",
          pierce: true,
          hitSet: new Set(),
          bonusChfOnHit: 8,
          x: p.x + p.facing * 30,
          z: Math.max(getWorldMinZ() + 8, Math.min(getWorldMaxZ() - 8, p.z + g * 16)),
          y: (p.y || 0) + 42,
          vx: aim.vx,
          vz: aim.vz + g * 1.5,
          color: "#facc15",
          damage: Math.round(spellPower * 0.78),
          life: 44
        });
      }
      addFloatText(`🪙 ${skName}!`, sx, sy - 58, "#facc15");
    } else if (skKey === "market_freeze") {
      audio.sfxManaBurn();
      hitEnemiesInRadius(tX, tZ, 135, spellPower * 0.85, 0, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 140);
        e.banishTimer = Math.max(e.banishTimer || 0, 240);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "market_freeze",
        x: tX,
        z: tZ,
        radius: 135,
        damage: Math.round(spellPower * 0.42),
        timer: 240,
        tickCd: 34
      });
      addFloatText(`❄️ ${skName}!`, tX - game.camX, tZ - 84, "#38bdf8");
    } else if (skKey === "ult_sovereign_vault") {
      audio.sfxGroundSlam();
      audio.sfxCoin();
      triggerImpact(3, 12, 6);
      p.chf += 200;
      hitEnemiesInRadius(tX, tZ, 175, spellPower * 1.5, null, (e) => {
        e.stunTimer = 170;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "sovereign_vault",
        x: tX,
        z: tZ,
        radius: 160,
        damage: Math.round(spellPower * 0.5),
        timer: 260,
        tickCd: 34
      });
      spawnHeroSummon("gold_drone", 1, 720, { x: tX, z: tZ });
      p.ultKind = "ult_sovereign_vault";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🪙 ${skName} (+CHF 200)!!`, p, 95);

    // --- BASEL-LANDSCHAFT (BL): ALCHEMICAL CHEMIST ---
    } else if (skKey === "acid_flask") {
      audio.sfxSplash();
      hitEnemiesInRadius(tX, tZ, 125, spellPower * 0.72, 0, (e) => {
        e.banishTimer = Math.max(e.banishTimer || 0, 200);
        e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 240);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "acid_flask",
        x: tX,
        z: tZ,
        radius: 125,
        damage: Math.round(spellPower * 0.5),
        timer: 240,
        tickCd: 30
      });
      addFloatText(`🧪 ${skName}!`, tX - game.camX, tZ - 84, "#4ade80");
    } else if (skKey === "remedy_mist") {
      audio.sfxBuyEat();
      const brewMult = (hasUnlockedPassive(p, "potent_brew") ? 1.5 : 1.0) * (p.jobHealMult || 1.0);
      const healAmt = Math.round((55 + p.level * 5) * brewMult);
      p.hp = Math.min(p.maxHp, p.hp + healAmt);
      p.poisonTimer = 0;
      p.dizzyTimer = 0;
      p.slowTimer = 0;
      p.rootTimer = 0;
      p.orchardHasteTimer = Math.max(p.orchardHasteTimer || 0, 240);
      const mistX = targetOpts && typeof targetOpts.worldX === "number" ? tX : p.x;
      const mistZ = targetOpts && typeof targetOpts.worldZ === "number" ? tZ : p.z;
      game.spellZones.push({
        id: uidCounter++,
        kind: "remedy_mist",
        x: mistX,
        z: mistZ,
        radius: 130,
        damage: 0,
        healPlayer: 10,
        timer: 180,
        tickCd: 40
      });
      addFloatText(`💊 ${skName} (+${healAmt} HP & CLEANSE)!`, mistX - game.camX, mistZ - 84, "#fca5a5");
    } else if (skKey === "ult_panacea_nova") {
      audio.sfxMetamorphosis();
      p.hp = p.maxHp;
      p.poisonTimer = 0;
      p.dizzyTimer = 0;
      p.slowTimer = 0;
      hitEnemiesInRadius(tX, tZ, 210, spellPower * 1.25, null, (e) => {
        e.quillPoisonTimer = 360;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "panacea_nova",
        x: tX,
        z: tZ,
        radius: 185,
        damage: Math.round(spellPower * 0.58),
        healPlayer: 14,
        timer: 480,
        tickCd: 30
      });
      p.ultKind = "ult_panacea_nova";
      p.ultTimer = 480;
      p.ultMaxTimer = 480;
      addBubble(`✨ ${skName}!!`, p, 95);

    // --- SCHAFFHAUSEN (SH): RHEINFALL RAM VANGUARD ---
    } else if (skKey === "ram_charge") {
      audio.sfxGroundSlam();
      triggerImpact(2, 8, 5);
      const aim = computeAimVector(1);
      const destX = Math.max(54, Math.min(maxBlinkX, p.x + aim.dirX * 220));
      const destZ = Math.max(getWorldMinZ() + 10, Math.min(getWorldMaxZ() - 10, p.z + aim.dirZ * 120));
      const midX = (p.x + destX) * 0.5;
      const midZ = (p.z + destZ) * 0.5;
      executeTeleportTo(destX, destZ, tLandingY, "#facc15");
      hitEnemiesInRadius(midX, midZ, 115, spellPower * 1.1, p.facing * 12, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 125);
      });
      hitEnemiesInRadius(p.x, p.z, 125, spellPower * 1.15, p.facing * 14, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 145);
      });
      addFloatText(`🐏 ${skName}!`, p.x - game.camX, p.z - 88, "#facc15");
    } else if (skKey === "rhine_torrent") {
      audio.sfxSplash();
      const aim = computeAimVector(15.5);
      game.chaosOrbs.push({
        id: uidCounter++,
        visualKind: "rhine_wave",
        pierce: true,
        hitSet: new Set(),
        x: p.x + p.facing * 32,
        z: p.z,
        y: (p.y || 0) + 22,
        vx: aim.vx,
        vz: aim.vz,
        color: "#38bdf8",
        stunTicks: 75,
        damage: Math.round(spellPower * 1.28),
        life: 46
      });
      addFloatText(`🌊 ${skName}!`, sx, sy - 58, "#38bdf8");
    } else if (skKey === "ult_rheinfall_deluge") {
      audio.sfxSplash();
      triggerImpact(3, 12, 6);
      hitEnemiesInRadius(tX, tZ, 195, spellPower * 1.2, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 110);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "rheinfall_deluge",
        x: tX,
        z: tZ,
        radius: 185,
        damage: Math.round(spellPower * 0.62),
        timer: 540,
        tickCd: 28
      });
      p.ultKind = "ult_rheinfall_deluge";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌊 ${skName}!!`, p, 95);

    // --- APPENZELL AUSSERRHODEN (AR): SÄNTIS YODEL RANGER ---
    } else if (skKey === "alpine_yodel") {
      audio.sfxLevelUp();
      game.groundWaves.push({ x: tX, z: tZ, radius: 20, maxRadius: 165, life: 20, maxLife: 20, isPlayerWave: true });
      hitEnemiesInRadius(tX, tZ, 160, spellPower * 1.0, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 155);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "alpine_yodel",
        x: tX,
        z: tZ,
        radius: 155,
        damage: Math.round(spellPower * 0.35),
        timer: 130,
        tickCd: 34
      });
      addFloatText(`📣 ${skName}!`, tX - game.camX, tZ - 84, "#38bdf8");
    } else if (skKey === "edelweiss_trap") {
      audio.sfxEntangle();
      hitEnemiesInRadius(tX, tZ, 125, spellPower * 0.72, 0, (e) => {
        e.rootTimer = Math.max(e.rootTimer || 0, 240);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "edelweiss_trap",
        x: tX,
        z: tZ,
        radius: 120,
        damage: Math.round(spellPower * 0.35),
        timer: 200,
        tickCd: 42
      });
      spawnHeroSummon("wolf", 1, 560, { x: tX, z: tZ });
      addFloatText(`🌼 ${skName}!`, tX - game.camX, tZ - 84, "#86efac");
    } else if (skKey === "ult_santis_avalanche") {
      audio.sfxGroundSlam();
      triggerImpact(3, 14, 7);
      hitEnemiesInRadius(tX, tZ, 210, spellPower * 1.35, null, (e) => {
        e.stunTimer = 180;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "santis_avalanche",
        x: tX,
        z: tZ,
        radius: 190,
        damage: Math.round(spellPower * 0.62),
        timer: 480,
        tickCd: 28
      });
      p.ultKind = "ult_santis_avalanche";
      p.ultTimer = 480;
      p.ultMaxTimer = 480;
      addBubble(`🏔️ ${skName}!!`, p, 95);

    // --- GRAUBÜNDEN (GR): TRI-LEAGUE IBEX GUARDIAN ---
    } else if (skKey === "tri_canton_bolt") {
      audio.sfxChaosFireball();
      const aim = computeAimVector(15.5);
      const triCols = ["#111827", "#0284c7", "#facc15"];
      for (let i = 0; i < 3; i++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "tri_orb",
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * (28 + i * 10),
          z: Math.max(getWorldMinZ() + 8, Math.min(getWorldMaxZ() - 8, p.z + (i - 1) * 18)),
          y: (p.y || 0) + 42,
          vx: aim.vx,
          vz: aim.vz + (i - 1) * 1.8,
          color: triCols[i],
          stunTicks: i === 1 ? 65 : 0,
          damage: Math.round(spellPower * 0.8),
          life: 46
        });
      }
      addFloatText(`🔱 ${skName}!`, sx, sy - 58, "#facc15");
    } else if (skKey === "ibex_leap") {
      audio.sfxGroundSlam();
      triggerImpact(3, 10, 6);
      executeTeleportTo(tX, tZ, tLandingY, "#0284c7");
      hitEnemiesInRadius(p.x, p.z, 145, spellPower * 1.2, null, (e) => {
        e.vy = 11;
        e.y = Math.max(e.y || 0, 5);
        e.stunTimer = 140;
      });
      addFloatText(`🐐 ${skName}!`, p.x - game.camX, p.z - 88, "#38bdf8");
    } else if (skKey === "ult_alpine_cataclysm") {
      audio.sfxMetamorphosis();
      triggerImpact(4, 16, 7);
      hitEnemiesInRadius(tX, tZ, 215, spellPower * 1.35, null, (e) => {
        e.stunTimer = 150;
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "alpine_cataclysm",
        x: tX,
        z: tZ,
        radius: 195,
        damage: Math.round(spellPower * 0.68),
        timer: 540,
        tickCd: 26
      });
      p.ultKind = "ult_alpine_cataclysm";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`⚡ ${skName}!!`, p, 95);

    // --- AARGAU (AG): THREE-RIVERS WAVECASTER ---
    } else if (skKey === "reuss_geyser") {
      audio.sfxSplash();
      hitEnemiesInRadius(tX, tZ, 135, spellPower * 1.08, null, (e) => {
        e.vy = 11.5;
        e.y = Math.max(e.y || 0, 6);
        e.stunTimer = Math.max(e.stunTimer || 0, 85);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "reuss_geyser",
        x: tX,
        z: tZ,
        radius: 130,
        damage: Math.round(spellPower * 0.45),
        timer: 180,
        tickCd: 34
      });
      addFloatText(`💦 ${skName}!`, tX - game.camX, tZ - 88, "#38bdf8");
    } else if (skKey === "starlight_shield") {
      audio.sfxLevelUp();
      p.starlightShieldTimer = 420;
      p.invulnTimer = Math.max(p.invulnTimer, 24);
      hitEnemiesInRadius(p.x, p.z, 130, spellPower * 0.65, null);
      addFloatText(`⭐ ${skName} (7s)!`, sx, sy - 58, "#e0f2fe");
    } else if (skKey === "ult_three_river_maelstrom") {
      audio.sfxSplash();
      triggerImpact(3, 12, 6);
      game.spellZones.push({
        id: uidCounter++,
        kind: "three_river_maelstrom",
        x: tX,
        z: tZ,
        radius: 180,
        damage: Math.round(spellPower * 0.65),
        pullCenter: true,
        timer: 540,
        tickCd: 26
      });
      p.ultKind = "ult_three_river_maelstrom";
      p.ultTimer = 540;
      p.ultMaxTimer = 540;
      addBubble(`🌀 ${skName}!!`, p, 95);

    // --- THURGAU (TG): TWIN-LION BRAWLER ---
    } else if (skKey === "twin_lion_fang") {
      audio.sfxComboFinisher();
      const aim = computeAimVector(16.5);
      for (let i = 0; i < 2; i++) {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "lion_claw",
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * (28 + i * 24),
          z: Math.max(getWorldMinZ() + 8, Math.min(getWorldMaxZ() - 8, p.z + (i === 0 ? -12 : 12))),
          y: (p.y || 0) + 36,
          vx: aim.vx,
          vz: aim.vz,
          color: "#facc15",
          damage: Math.round(spellPower * 1.02),
          life: 38
        });
      }
      addFloatText(`🦁 ${skName}!`, sx, sy - 58, "#facc15");
    } else if (skKey === "apple_orchard_feast") {
      audio.sfxBuyEat();
      const healAmt = Math.round((48 + p.level * 4) * (p.jobHealMult || 1));
      p.hp = Math.min(p.maxHp, p.hp + healAmt);
      p.slowTimer = 0;
      p.poisonTimer = 0;
      p.orchardHasteTimer = 360;
      p.roarTimer = Math.max(p.roarTimer || 0, 360);
      addFloatText(`🍎 ${skName} (+${healAmt} HP & +30% SPD)!`, sx, sy - 58, "#4ade80");
    } else if (skKey === "ult_golden_lions") {
      audio.sfxMetamorphosis();
      hitEnemiesInRadius(tX, tZ, 150, spellPower * 1.0, null, (e) => {
        e.stunTimer = 110;
      });
      spawnHeroSummon("golden_lion", 2, 1080, { x: tX, z: tZ });
      p.ultKind = "ult_golden_lions";
      p.ultTimer = 600;
      p.ultMaxTimer = 600;
      addBubble(`🦁 ${skName} (×2)!!`, p, 95);

    // --- NEUCHÂTEL (NE): HOROLOGY CHRONOMANCER ---
    } else if (skKey === "chrono_slow") {
      audio.sfxManaBurn();
      hitEnemiesInRadius(tX, tZ, 150, spellPower * 0.8, 0, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 120);
        e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 270);
      });
      game.spellZones.push({
        id: uidCounter++,
        kind: "chrono_slow",
        x: tX,
        z: tZ,
        radius: 150,
        damage: Math.round(spellPower * 0.45),
        timer: 270,
        tickCd: 34
      });
      addFloatText(`⌚ ${skName}!`, tX - game.camX, tZ - 84, "#fde047");
    } else if (skKey === "clockwork_blink") {
      audio.sfxEvasion();
      const oldX = p.x;
      const oldZ = p.z;
      p.hp = Math.min(p.maxHp, p.hp + 22 + p.level * 2);
      // Leave behind a spinning golden gear explosion!
      hitEnemiesInRadius(oldX, oldZ, 125, spellPower * 0.95, null, (e) => {
        e.stunTimer = Math.max(e.stunTimer || 0, 70);
      });
      game.chaosOrbs.push({
        id: uidCounter++,
        visualKind: "chrono_gear",
        pierce: true,
        hitSet: new Set(),
        x: oldX,
        z: oldZ,
        y: 38,
        vx: (tX >= oldX ? -1 : 1) * 8,
        vz: 0,
        color: "#facc15",
        damage: Math.round(spellPower * 0.75),
        life: 32
      });
      executeTeleportTo(tX, tZ, tLandingY, "#facc15");
      addFloatText(`⏱️ ${skName} (+HP)!`, p.x - game.camX, p.z - 88, "#fde047");
    } else if (skKey === "ult_grand_tourbillon") {
      audio.sfxMetamorphosis();
      triggerImpact(3, 12, 6);
      // Freeze ALL enemies on screen in time for 5s!
      for (const e of game.enemies) {
        if (e.state !== "ko") {
          e.stunTimer = Math.max(e.stunTimer || 0, 300);
          damageEnemy(e, computePlayerScaledDamage(spellPower * 1.15, e), 0, true);
        }
      }
      game.spellZones.push({
        id: uidCounter++,
        kind: "grand_tourbillon",
        x: tX,
        z: tZ,
        radius: 210,
        damage: Math.round(spellPower * 0.65),
        timer: 320,
        tickCd: 26
      });
      p.ultKind = "ult_grand_tourbillon";
      p.ultTimer = 320;
      p.ultMaxTimer = 320;
      addBubble(`⚙️ ${skName} — TIME STOP!!`, p, 100);
    }
  }

  // --- COMBAT: 3-HIT COMBO CHAINS, MID-AIR PLUNGE SLAM & CRATE/CHEST SMASHING! ---
  function performPlayerAttack(type, aimScreenY = null) {
    const p = game.player;
    if (p.onLadder) return;
    p.hitTargets.clear();

    // Universal Grounded Serendipity (?) Box Smash — works effortlessly for ALL 26 heroes (Melee & Ranged!), Robots, Tanks & Ults!
    if (!p.inFighterJet && Array.isArray(game.mysteryBoxes) && game.mysteryBoxes.length > 0) {
      for (const mb of game.mysteryBoxes) {
        if (mb.opened) continue;
        const dMb = Math.hypot(mb.x - p.x, mb.z - p.z);
        if (dMb <= 132 && Math.abs((mb.y || 0) - (p.y || 0)) <= 78) {
          triggerMysteryBox(mb);
        }
      }
    }

    // 🛡️ SWISS ARMY PANZER 87 MAIN BATTLE TANK COMBAT ([J / CLICK] 120MM CANNON • [K] COAXIAL MG)!
    if (p.inTank && (p.tankHp || 0) > 0) {
      if (type === "kick") {
        if ((p.tankMgCd || 0) > 0) return;
        p.tankMgCd = 8;
        p.state = "kick";
        p.stateTimer = 9;
        p.attackMaxTimer = 9;
        if (audio.sfxTankMg) audio.sfxTankMg();
        else audio.sfxSwing();
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "tank_mg",
          isTankMg: true,
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * 62,
          z: p.z,
          y: 44,
          vx: p.facing * 24.5,
          color: "#fde047",
          damage: 34 + p.level * 5 + Math.round(p.stats.weapon * 0.4),
          life: 36
        });
      } else {
        if ((p.tankCannonCd || 0) > 0) return;
        p.tankCannonCd = 22;
        p.tankRecoil = 14;
        p.state = "punch";
        p.stateTimer = 14;
        p.attackMaxTimer = 14;
        if (audio.sfxTankCannon) audio.sfxTankCannon();
        else audio.sfxGroundSlam();
        triggerImpact(2, 9, 5.5);
        let shellVz = 0;
        if (typeof aimScreenY === "number") {
          const targetZ = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), aimScreenY));
          shellVz = Math.max(-2.6, Math.min(2.6, (targetZ - p.z) * 0.045));
        }
        addHitSparks(p.x + p.facing * 88 - game.camX, p.z - 54, "#f97316", 12);
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "tank_shell",
          isTankShell: true,
          x: p.x + p.facing * 86,
          z: p.z,
          y: 46,
          vx: p.facing * 19.5,
          vz: shellVz,
          color: "#f97316",
          damage: 108 + p.level * 12 + Math.round((p.stats.punch + p.stats.strength) * 0.6),
          life: 58
        });
      }
      return;
    }

    // LV.6 DEMON METAMORPHOSIS or WARDEN AVATAR OF VENGEANCE: Ranged Chaos / Shadow Projectiles on [J] / [K]!
    const isRangedUlt = p.demonTimer > 0 || (p.ultTimer > 0 && (p.ultKind === "ult_metamorphosis" || p.ultKind === "ult_vengeance"));
    if (isRangedUlt && !(type === "punch" && findNearbyGroundWeapon())) {
      p.state = type === "kick" ? "kick" : "punch";
      p.stateTimer = 14;
      p.attackMaxTimer = 14;
      p.comboStep = ((p.comboStep || 0) % 3) + 1;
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

    if (p.inFighterJet) {
      p.state = type === "kick" ? "kick" : "punch";
      p.stateTimer = 11;
      p.attackMaxTimer = 11;
      if (type === "kick") {
        // [K] SWISS AIR-TO-AIR GUIDED MISSILE (FREE, UNLIMITED AMMO, HIGH EXPLOSIVE AoE!)
        if (audio.sfxJetMissile) audio.sfxJetMissile();
        else audio.sfxChaosFireball();
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "jet_missile",
          isJetWeapon: true,
          homingJet: true,
          x: p.x + p.facing * 56,
          z: p.z,
          y: (p.y || 115) - 6,
          vx: p.facing * 17.5,
          color: "#f97316",
          damage: 38 + p.level * 8 + Math.round((p.stats.kick + p.stats.throw) * 0.5),
          life: 62
        });
      } else {
        // [J] TWIN 20MM VULCAN NOSE CANNON BURST!
        if (audio.sfxJetCannon) audio.sfxJetCannon();
        else audio.sfxSwing();
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: "jet_bullet",
          isJetWeapon: true,
          pierce: true,
          hitSet: new Set(),
          x: p.x + p.facing * 64,
          z: p.z,
          y: (p.y || 115) + 4,
          vx: p.facing * 23.0,
          color: "#fde047",
          damage: 22 + p.level * 5 + Math.round((p.stats.punch + p.stats.weapon) * 0.45),
          life: 44
        });
      }
      return;
    }

    if (p.isParagliding || p.isHydroflying) {
      p.state = type === "kick" ? "kick" : "punch";
      p.dragonFeetFx = type === "kick" && p.skills.dragonFeet;
      p.stoneHandsFx = type === "punch" && p.skills.stoneHands;
      p.stateTimer = 15;
      p.attackMaxTimer = 15;
      if (p.isHydroflying && audio.sfxHydroJet) return audio.sfxHydroJet();
      return audio.sfxParaglideWind();
    }

    // AIRBORNE ATTACKS: Down + [J/K] -> Meteor Plunge Ground-Slam! Regular [J/K] -> Flying Jump-Kick!
    const airClearance = p.y - (p.supportY || 0);
    if (airClearance > 6) {
      if (airClearance > 16 && (keys["ArrowDown"] || keys["KeyS"])) {
        p.state = "plungeslam";
        p.stateTimer = 38;
        p.attackMaxTimer = 38;
        p.vy = -16.5;
        p.vx = p.facing * 3.5;
        audio.sfxSwing();
        return;
      }
      p.state = "jumpkick";
      p.acroSpin = p.skills.acroCircus || p.onSkis;
      p.stateTimer = 22;
      p.attackMaxTimer = 22;
      p.vx = p.facing * Math.max(Math.abs(p.vx || 0), 7.8);
      p.squashX = 1.22;
      p.squashY = 0.82;
      if (!game.dodgeGhosts) game.dodgeGhosts = [];
      game.dodgeGhosts.push({
        x: p.x,
        z: p.z,
        y: p.y || 0,
        facing: p.facing || 1,
        life: 12,
        maxLife: 12,
        pose: "kick",
        color: p.accent || "#38bdf8",
        roadLayer: p.roadLayer || 0,
        roadWy: p.roadWy || 0
      });
      return audio.sfxSwing();
    }

    // Advance 3-Hit Combo Chain when chaining within comboWindowTimer!
    if ((p.comboWindowTimer || 0) > 0 && !p.weapon) {
      p.comboStep = ((p.comboStep || 1) % 3) + 1;
    } else {
      p.comboStep = 1;
    }
    p.comboWindowTimer = 52;
    p._lastAttackWasRanged = false;

    // 🏹✨ AUTHENTIC RANGED HERO BASIC ATTACKS (All 13 Ranged Swiss Canton Heroes: Bow Arrows, Frost/Fire/Arcane/Lightning/Nature Bolts, Alchemical Flasks, Spirit Darts & Chrono-Gears!)
    if (p.combatRange === "ranged" && !p.weapon && !(p.inRobot && p.robotHp > 0)) {
      if (type === "punch") {
        const gw = findNearbyGroundWeapon();
        if (gw && p.y <= 12 && Math.hypot(gw.x - p.x, gw.z - p.z) <= 32) {
          p.weapon = gw.type;
          game.groundWeapons = game.groundWeapons.filter((w) => w.id !== gw.id);
          audio.sfxCursor();
          addFloatText(WEAPON_TYPES[gw.type].name, p.x - game.camX, p.z - p.y - 108, "#fde047");
          return;
        }
      }
      const isPowerShot = type === "kick";
      const isArrowHero = p.projKind === "hero_arrow";
      p._lastAttackWasRanged = true;
      p.state = isPowerShot ? "kick" : "punch";
      const dur = isPowerShot ? 23 : p.comboStep === 3 ? 21 : 18;
      p.stateTimer = dur;
      p.attackMaxTimer = dur;

      // Smart subtle Z-aim toward the closest live enemy OR unopened Serendipity (?) Box ahead!
      let aimVz = 0;
      let bestE = null;
      let bestScore = 1e9;
      for (const e of game.enemies) {
        if (e.state === "ko" || e.hp <= 0) continue;
        const edx = (e.x - p.x) * p.facing;
        const edz = Math.abs(e.z - p.z);
        if (edx > -12 && edx < 580 && edz < 145) {
          const sc = edx + edz * 2.2;
          if (sc < bestScore) {
            bestScore = sc;
            bestE = e;
          }
        }
      }
      if (!bestE && Array.isArray(game.mysteryBoxes)) {
        for (const mb of game.mysteryBoxes) {
          if (mb.opened) continue;
          const mdx = (mb.x - p.x) * p.facing;
          const mdz = Math.abs(mb.z - p.z);
          if (mdx > -24 && mdx < 560 && mdz < 175) {
            const sc = mdx + mdz * 2.0;
            if (sc < bestScore) {
              bestScore = sc;
              bestE = mb;
            }
          }
        }
      }
      const baseSpd = (p.projSpeed || 16.5) * (isPowerShot ? 1.18 : 1.0);
      if (bestE) {
        const distX = Math.max(48, Math.abs(bestE.x - p.x));
        const travelTicks = distX / baseSpd;
        aimVz = Math.max(-4.5, Math.min(4.5, (bestE.z - p.z) / Math.max(4, travelTicks)));
      }

      const comboMult = isPowerShot ? 1.38 : p.comboStep === 3 ? 1.28 : p.comboStep === 2 ? 1.12 : 1.0;
      const searingBonus = p.searingTimer > 0 ? 1.25 : 1.0;
      const baseStat = isPowerShot ? p.stats.kick * 0.78 + p.stats.throw * 0.32 : p.stats.punch * 0.72 + p.stats.throw * 0.28;
      const shotDmg = Math.max(8, Math.round((baseStat + p.level * 2.2) * comboMult * searingBonus));
      const spawnX = p.x + p.facing * 26;
      const spawnY = (p.y || 0) + 48;

      const spawnRangedProj = (vzOff, dmgScale, pierceFlag) => {
        game.chaosOrbs.push({
          id: uidCounter++,
          visualKind: p.projKind || "hero_arrow",
          isBasicRanged: true,
          isPowerShot: isPowerShot || pierceFlag,
          pierce: Boolean(pierceFlag),
          hitSet: pierceFlag ? new Set() : null,
          x: spawnX,
          z: p.z,
          y: spawnY,
          vx: p.facing * baseSpd,
          vz: aimVz + vzOff,
          color: p.searingTimer > 0 && isArrowHero ? "#f97316" : p.projColor || p.accent || "#fde047",
          trailColor: p.searingTimer > 0 && isArrowHero ? "#fde047" : p.projTrail || "#fde047",
          damage: Math.max(6, Math.round(shotDmg * dmgScale)),
          life: isPowerShot ? 38 : 34
        });
      };

      if (!isPowerShot && p.comboStep === 3 && isArrowHero) {
        // 3rd Combo Shot for Bow Huntresses / Rangers -> Crisp 3-Arrow Alpine Fan Volley (三箭齐发)!
        spawnRangedProj(-2.4, 0.72, false);
        spawnRangedProj(0, 0.92, false);
        spawnRangedProj(2.4, 0.72, false);
      } else {
        spawnRangedProj(0, 1.0, isPowerShot || (!isArrowHero && p.comboStep === 3));
      }

      if (isArrowHero) {
        audio.sfxSwing();
      } else if (audio.sfxChaosFireball && isPowerShot) {
        audio.sfxChaosFireball();
      } else {
        audio.sfxSwing();
      }
      return;
    }

    // Smart Melee Target-Seeking Micro-Lunge (closes gaps cleanly like a real martial artist instead of whiffing stiffly!)
    const applyMeleeActionLunge = (isKickAtk) => {
      let nearestFoe = null;
      let bestDist = 128;
      for (const foe of game.enemies) {
        if (foe.state === "ko" || foe.hp <= 0 || foe.inWater !== p.inWater) continue;
        const edx = (foe.x - p.x) * p.facing;
        const edz = Math.abs(foe.z - p.z);
        if (edx >= -12 && edx <= 128 && edz <= 42 && edx < bestDist) {
          bestDist = edx;
          nearestFoe = foe;
        }
      }
      const stepSpd = p.comboStep === 3 ? (isKickAtk ? 2.6 : 2.3) : p.comboStep === 2 ? (isKickAtk ? 2.0 : 1.7) : isKickAtk ? 1.5 : 1.2;
      if (nearestFoe && bestDist > 42) {
        p.vx = p.facing * Math.min(stepSpd + 0.7, (bestDist - 36) * 0.11);
        p.vz = Math.max(-1.2, Math.min(1.2, (nearestFoe.z - p.z) * 0.08));
      } else {
        p.vx = p.facing * stepSpd;
      }
      p.squashX = p.comboStep === 3 ? 1.05 : 1.03;
      p.squashY = p.comboStep === 3 ? 0.96 : 0.98;
      spawnActionDust(p.x - p.facing * 12, p.z, p.y || 0, -p.facing, p.comboStep === 3 ? 3 : 1);
      if (p.comboStep === 3) {
        // Deliberate Grounded 3rd-Hit Martial Finisher (No Arcade Hop!)
        if (!game.dodgeGhosts) game.dodgeGhosts = [];
        game.dodgeGhosts.push({
          x: p.x - p.facing * 10,
          z: p.z,
          y: p.y || 0,
          facing: p.facing || 1,
          life: 10,
          maxLife: 10,
          pose: isKickAtk ? "kick" : "finisher",
          color: "#cbd5e1",
          roadLayer: p.roadLayer || 0,
          roadWy: p.roadWy || 0
        });
      }
    };

    if (type === "punch") {
      const gw = findNearbyGroundWeapon();
      if (gw && p.y <= 12) {
        p.weapon = gw.type;
        game.groundWeapons = game.groundWeapons.filter((w) => w.id !== gw.id);
        audio.sfxCursor();
        addFloatText(WEAPON_TYPES[gw.type].name, p.x - game.camX, p.z - p.y - 108, "#fde047");
        return;
      }
      p.state = "punch";
      p.stoneHandsFx = !p.weapon && p.skills.stoneHands;
      const dur = p.weapon && p.skills.grandSlam ? 22 : p.comboStep === 3 ? 32 : p.stoneHandsFx ? 28 : 26;
      p.stateTimer = dur;
      p.attackMaxTimer = dur;
      applyMeleeActionLunge(false);
      if (p.inWater) audio.sfxSplash();
      else audio.sfxSwing();
    } else if (type === "kick") {
      if (p.weapon) {
        const wType = p.weapon;
        p.weapon = null;
        p.state = "punch";
        p.stateTimer = 22;
        p.attackMaxTimer = 22;
        audio.sfxSwing();
        game.thrownWeapons.push({
          id: uidCounter++,
          type: wType,
          x: p.x + p.facing * 36,
          z: p.z,
          y: (p.y || 0) + 44,
          vx: p.facing * (11.5 + p.stats.throw * 0.25),
          angle: 0,
          damage: WEAPON_TYPES[wType].throwDamage + p.level * 3,
          hitSet: new Set()
        });
        return;
      }
      p.state = "kick";
      p.dragonFeetFx = p.skills.dragonFeet;
      const dur = p.comboStep === 3 ? 34 : p.dragonFeetFx ? 30 : 28;
      p.stateTimer = dur;
      p.attackMaxTimer = dur;
      applyMeleeActionLunge(true);
      if (p.inWater) audio.sfxSplash();
      else audio.sfxSwing();
    }
  }

  // --- [P] SHORTCUT: MOUNT / UNMOUNT SWISS PARAGLIDER WING ANYWHERE (PERSISTS ON STREETS!) ---
  function toggleParaglideMount() {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder) return false;
    const zone = getActiveZone();

    if (p.paraglideMounted || p.isParagliding) {
      if (game.openWorldMode) {
        if (p.inWater || (isOpenWorldWater && isOpenWorldWater(p.x, p.z, ZONES))) {
          const curD = getExactCityCellAt ? getExactCityCellAt(p.x, p.z) : getDistrictByZoneId && getDistrictByZoneId(game.zoneIndex);
          if (curD) p.z = curD.oz + 704;
          p.inWater = false;
        }
      } else {
        if (zone && zone.isParaglideZone && p.x >= (zone.cliffLaunchX || 740)) {
          p.x = (zone.cliffLaunchX || 740) - 24;
        }
        if (zone && zone.hasSwimmableLake && p.z >= (zone.waterZStart || 590) - 4) {
          p.z = (zone.waterZStart || 590) - 10;
          p.inWater = false;
        }
      }
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.vy = 0;
      audio.sfxCursor();
      addFloatText(t("paraUnmountToast"), p.x - game.camX, p.z - Math.max(0, p.y) - 96, "#fde047");
      return true;
    }

    if (!p.paraglideGear) {
      audio.sfxError();
      addFloatText(t("paraNeedShopToast"), p.x - game.camX, p.z - 108, "#fca5a5");
      return false;
    }
    if (p.inRobot) {
      audio.sfxError();
      addBubble("PRESS [F] TO EXIT ROBOT BEFORE MOUNTING PARAGLIDER!", p, 80);
      return false;
    }
    if (p.inFighterJet || (zone && zone.isIndoorPool)) {
      audio.sfxError();
      return false;
    }

    if (p.microRide && (p.microHp || 0) > 0) {
      p.parkedMicro = {
        kind: p.microRide,
        hp: p.microHp,
        maxHp: p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP),
        timer: Math.max(300, p.microTimer || 3600),
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
    }
    p.microRide = null;
    p.microHp = 0;
    p.microMaxHp = 0;
    p.microTimer = 0;
    p.waterGearMode = null;
    p.isHydroflying = false;
    p.inWater = false;
    p.onSkis = false;
    p.paraglideMounted = true;
    p.isParagliding = true;
    p.y = Math.max(p.y || 0, 85);
    p.vy = 0;
    audio.sfxParaglideWind();
    addFloatText(t("paraMountToast"), p.x - game.camX, p.z - p.y - 98, "#4ade80");
    return true;
  }

  // --- [H] (AND [O]) SHORTCUT: MOUNT / SWITCH / UNMOUNT HYDRO-FLYBOARD & SWISS SWIMSUIT! ---
  function toggleWaterGearMount(preferMode = null) {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder) return false;
    const zone = getActiveZone();

    if (!p.swimGear && !p.hydroflyGear) {
      audio.sfxError();
      addFloatText(t("waterNeedGearBubble"), p.x - game.camX, p.z - 108, "#fca5a5");
      return false;
    }
    if (p.inRobot) {
      audio.sfxError();
      addBubble(t("robotWaterWarnBubble"), p, 85);
      return false;
    }
    if (p.inFighterJet) {
      audio.sfxError();
      return false;
    }

    const canHydroHere = Boolean(p.hydroflyGear && !(zone && zone.isIndoorPool));
    let nextMode = null;
    if (preferMode === "swim") {
      nextMode = p.waterGearMode === "swim" ? null : "swim";
    } else if (canHydroHere) {
      if (!p.waterGearMode) nextMode = "hydrofly";
      else if (p.waterGearMode === "hydrofly") nextMode = p.swimGear ? "swim" : null;
      else nextMode = null;
    } else {
      nextMode = p.waterGearMode === "swim" ? null : "swim";
    }

    if (nextMode && p.microRide && (p.microHp || 0) > 0) {
      p.parkedMicro = {
        kind: p.microRide,
        hp: p.microHp,
        maxHp: p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP),
        timer: Math.max(300, p.microTimer || 3600),
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
    }

    if (nextMode === "hydrofly") {
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.onSkis = false;
      p.waterGearMode = "hydrofly";
      p.isHydroflying = true;
      p.y = Math.max(p.y || 0, p.inWater ? 68 : 44);
      p.vy = 0;
      if (audio.sfxHydroJet) audio.sfxHydroJet();
      else audio.sfxSplash();
      addFloatText(t("hydroMountToast"), p.x - game.camX, p.z - p.y - 98, "#38bdf8");
      return true;
    }

    if (nextMode === "swim") {
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.isHydroflying = false;
      p.onSkis = false;
      p.waterGearMode = "swim";
      p.y = 0;
      p.vy = 0;
      if (audio.sfxSplash) audio.sfxSplash();
      else audio.sfxCursor();
      addFloatText(t("swimMountToast"), p.x - game.camX, p.z - 104, "#7dd3fc");
      return true;
    }

    // Unmount to normal street mode (null): step onto dry shore if currently in water!
    if (game.openWorldMode) {
      if (p.inWater || (isOpenWorldWater && isOpenWorldWater(p.x, p.z, ZONES))) {
        const curD = getExactCityCellAt ? getExactCityCellAt(p.x, p.z) : getDistrictByZoneId && getDistrictByZoneId(game.zoneIndex);
        if (curD) p.z = curD.oz + 704;
        p.inWater = false;
      }
    } else if (zone && zone.hasSwimmableLake && (p.inWater || p.z >= (zone.waterZStart || 590) - 4)) {
      p.z = (zone.waterZStart || 590) - 10;
      p.inWater = false;
    }
    p.waterGearMode = null;
    p.isHydroflying = false;
    p.y = 0;
    p.vy = 0;
    audio.sfxCursor();
    addFloatText(t("waterUnmountToast"), p.x - game.camX, p.z - 98, "#fde047");
    return true;
  }

  // --- BOARD / LAND FREE SWISS AIR FORCE FIGHTER JET AT MEIRINGEN AIR BASE (CHF 0 — NO PURCHASE NEEDED!) ---
  function boardFreeFighterJet() {
    const p = game.player;
    if (!p || p.inFighterJet) return false;
    if (p.inRobot && (p.robotHp || 0) > 0) {
      p.inRobot = false;
      p.parkedRobot = { zoneId: game.zoneIndex, x: p.x, z: p.z, facing: p.facing };
    }
    p.inFighterJet = true;
    p.onSkis = false;
    p.inWater = false;
    p.paraglideMounted = false;
    p.waterGearMode = null;
    p.isHydroflying = false;
    p.isParagliding = false;
    p.y = Math.max(p.y || 0, 116);
    p.vy = 0;
    if (audio.sfxJetAfterburner) audio.sfxJetAfterburner();
    else audio.sfxLevelUp();
    addHitSparks(p.x - game.camX, p.z - p.y, "#fde047", 14);
    addFloatText(t("jetScrambleToast"), p.x - game.camX, p.z - p.y - 68, "#38bdf8");
    return true;
  }

  // --- 🛡️ SWISS ARMY PANZER 87 (LEOPARD 2A4) TANK BOARDING / DEPLOYMENT / EXIT AT KKW LEIBSTADT! ---
  function boardSwissTank(fromDepot = false) {
    const p = game.player;
    const zone = getActiveZone();
    if (!p || !zone || (!zone.isNuclearPlantZone && !zone.isTankBattleZone)) return false;
    if (p.inTank && (p.tankHp || 0) > 0) return true;

    let deployedFresh = false;
    if ((p.tankHp || 0) <= 0) {
      if (!fromDepot && Math.abs(p.x - (zone.tankDepotX || 600)) > 170) {
        audio.sfxError();
        addFloatText(t("tankBreakToast"), p.x - game.camX, p.z - 96, "#fb923c");
        return false;
      }
      p.tankMaxHp = zone.isTankBattleZone ? 750 : 650;
      p.tankHp = p.tankMaxHp;
      deployedFresh = true;
    } else if (zone.isTankBattleZone && (p.tankMaxHp || 0) < 750 && (!p.parkedTank || p.parkedTank.zoneId !== game.zoneIndex)) {
      p.tankMaxHp = 750;
      p.tankHp = 750;
    }

    if (p.parkedTank && p.parkedTank.zoneId === game.zoneIndex && !deployedFresh) {
      p.x = p.parkedTank.x;
      p.z = p.parkedTank.z;
      p.facing = p.parkedTank.facing || 1;
    } else if (Math.abs(p.x - (zone.tankDepotX || 600)) <= 180) {
      p.x = zone.tankDepotX || 600;
    }

    p.inTank = true;
    p.parkedTank = null;
    p.inRobot = false;
    p.microRide = null;
    p.microHp = 0;
    p.microMaxHp = 0;
    p.microTimer = 0;
    p.isParagliding = false;
    p.paraglideMounted = false;
    p.isHydroflying = false;
    p.waterGearMode = null;
    p.inWater = false;
    p.onSkis = false;
    p.y = 0;
    p.vy = 0;
    p.vx = 0;
    p.vz = 0;
    p.state = "idle";
    if (audio.sfxTankBoard) audio.sfxTankBoard();
    else audio.sfxRobotBoard();
    addHitSparks(p.x - game.camX, p.z - 40, "#4ade80", 16);
    addFloatText(deployedFresh ? t("tankDeployToast") : t("tankBoardToast"), p.x - game.camX, p.z - 118, "#4ade80");
    return true;
  }

  function exitSwissTank() {
    const p = game.player;
    if (!p || !p.inTank) return false;
    p.inTank = false;
    p.parkedTank = {
      zoneId: game.zoneIndex,
      x: p.x,
      z: p.z,
      facing: p.facing
    };
    p.vy = 5.6;
    p.y = 4;
    p.state = "jump";
    if (audio.sfxRobotExit) audio.sfxRobotExit();
    else audio.sfxCursor();
    addFloatText(t("tankExitToast"), p.x - game.camX, p.z - 96, "#fde047");
    return true;
  }

  function checkCompleteNuclearOp() {
    const op = game.story && game.story.specialOps ? game.story.specialOps.nuclear : null;
    if (!op || op.completed) return false;
    if (op.tanksDestroyed >= op.tanksRequired && op.bossDefeated && op.consolesSecured.size >= 3) {
      op.completed = true;
      const p = game.player;
      p.chf += 950;
      p.hp = p.maxHp;
      p.mp = p.maxMp;
      grantPlayerLevelUp(1);
      if (!game.completedCantons.has("AG")) {
        completeCantonMission("AG");
      }
      audio.sfxMissionComplete();
      audio.speakText("Nuclear plant secured! Swiss grid control restored at KKW Leibstadt!", "en-GB", "en");
      addBubble("☢️✅ KKW LEIBSTADT RECLAIMED! +CHF 950 & +1 LV!", p, 145);
      addFloatText("🏆 OP MELTDOWN COMPLETE! +CHF 950 • +1 LV • AG SECURED!", VIEW_W / 2, 180, "#4ade80");
      return true;
    }
    return false;
  }

  // --- [F] SHORTCUT: ENTER OR EXIT YOUR ZÜRICH EXO-MECH ROBOT (OR FREE AIR BASE FIGHTER JET / PANZER 87 TANK!) ---
  function toggleEnterExitRobot() {
    const p = game.player;
    if (!p || game.mode !== "street" || (p.resurrectTimer || 0) > 0 || p.onLadder) return false;
    const zone = getActiveZone();

    if (zone && (zone.isNuclearPlantZone || zone.isTankBattleZone)) {
      if (p.inTank) {
        return exitSwissTank();
      }
      const tankX = p.parkedTank && p.parkedTank.zoneId === game.zoneIndex ? p.parkedTank.x : zone.tankDepotX || 600;
      if (Math.abs(p.x - tankX) <= 185 || Math.abs(p.x - (zone.tankDepotX || 600)) <= 185) {
        return boardSwissTank(Math.abs(p.x - (zone.tankDepotX || 600)) <= 185);
      }
    }

    if (zone && zone.isAirBaseZone) {
      if (!p.inFighterJet) {
        return boardFreeFighterJet();
      }
      if (p.x < (zone.jetLaunchX || 620) + 90) {
        p.inFighterJet = false;
        p.y = 0;
        p.vy = 0;
        p.state = "idle";
        audio.sfxCursor();
        addFloatText(t("jetLandToast"), p.x - game.camX, p.z - 88, "#fde047");
        return true;
      }
    }

    if (p.inRobot && (p.robotHp || 0) > 0) {
      p.inRobot = false;
      p.parkedRobot = {
        zoneId: game.zoneIndex,
        x: p.x,
        z: p.z,
        facing: p.facing
      };
      p.vy = 6.0;
      p.y = Math.max(p.y, (p.supportY || 0) + 3);
      p.state = "jump";
      if (audio.sfxRobotExit) audio.sfxRobotExit();
      else audio.sfxCursor();
      addFloatText(t("robotExitToast"), p.x - game.camX, p.z - p.y - 96, "#fde047");
      return true;
    }

    if (p.robotModel && (p.robotHp || 0) > 0) {
      if (p.parkedRobot && p.parkedRobot.zoneId === game.zoneIndex && Math.abs(p.x - p.parkedRobot.x) <= 180) {
        p.x = p.parkedRobot.x;
        p.z = p.parkedRobot.z;
      }
      p.inRobot = true;
      if (p.microRide && (p.microHp || 0) > 0) {
        p.parkedMicro = {
          kind: p.microRide,
          hp: p.microHp,
          maxHp: p.microMaxHp || (p.microRide === "publibike" ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP),
          timer: Math.max(300, p.microTimer || 3600),
          zoneId: game.zoneIndex,
          x: p.x,
          z: p.z,
          facing: p.facing
        };
      }
      p.microRide = null;
      p.microHp = 0;
      p.microMaxHp = 0;
      p.microTimer = 0;
      p.parkedRobot = null;
      p.onSkis = false;
      p.inWater = false;
      p.paraglideMounted = false;
      p.isParagliding = false;
      p.waterGearMode = null;
      p.isHydroflying = false;
      if (audio.sfxRobotBoard) audio.sfxRobotBoard();
      else audio.sfxLevelUp();
      addHitSparks(p.x - game.camX, p.z - 54, "#38bdf8", 14);
      addFloatText(t("robotEnterToast", { hp: p.robotHp, max: p.robotMaxHp }), p.x - game.camX, p.z - p.y - 124, "#38bdf8");
      return true;
    }

    // Convenience: if riding a PubliBike / E-Scooter without owning a Robot, [F] also dismounts!
    if (p.microRide) {
      return toggleLeaveEnterMicroRide();
    }

    audio.sfxError();
    addFloatText(t("robotNoneToast"), p.x - game.camX, p.z - p.y - 96, "#fca5a5");
    return false;
  }

  function computePlayerScaledDamage(rawBase, enemy) {
    const p = game.player;
    const ultActive = p.demonTimer > 0 || (p.ultTimer > 0 && ["ult_avatar", "ult_metamorphosis", "ult_vengeance", "ult_resurrection"].includes(p.ultKind));
    const ultBoost = ultActive ? 1.65 : p.roarTimer > 0 ? 1.28 : 1.0;
    const robotTierMults = { mk1: 1.40, mk2: 1.65, mk3: 1.95, mk4: 2.40 };
    const robotBoost = p.inRobot && p.robotHp > 0 ? (robotTierMults[p.robotModel] || 1.40) : 1.0;
    const hornedBonus =
      hasUnlockedPassive(p, "horned_fury")
        ? 1 + Math.max(0, Math.min(0.4, (1 - (p.hp || 1) / Math.max(1, p.maxHp || 100)) * 0.55))
        : 1.0;
    const passiveBoost =
      (hasUnlockedPassive(p, "trueshot") ? 1.30 : 1.0) *
      (hasUnlockedPassive(p, "eagle_eye") ? 1.18 : 1.0) *
      hornedBonus;
    const banishMult = (enemy.banishTimer || 0) > 0 ? 1.50 : 1.0;
    const levelMult = (1 + (p.level - 1) * 0.21) * ultBoost * robotBoost * passiveBoost * banishMult;
    let dmg = rawBase * levelMult;
    const diff = (enemy.level || 1) - p.level;
    if (diff > 0 && !ultActive) dmg *= Math.max(0.32, 1 - diff * 0.2);
    else if (diff < 0) dmg *= 1 + Math.min(0.22, Math.abs(diff) * 0.06);

    // Nightfall Toughness: Enemies in the evening/night have nocturnal resilience & are much harder to beat!
    if (game.timePhase === "night") dmg *= 0.74;
    else if (game.timePhase === "dusk") dmg *= 0.88;

    return Math.max(2, Math.round(dmg));
  }

  function checkPlayerAttackHits() {
    const p = game.player;
    if (p.state !== "punch" && p.state !== "kick" && p.state !== "jumpkick") return;
    // Ranged heroes deal their [J]/[K] basic attack damage strictly via their fired arrows / magic bolts!
    if (p._lastAttackWasRanged && (p.state === "punch" || p.state === "kick")) return;

    if ((p.stoneHandsFx || p.dragonFeetFx) && (p.stateTimer === 11 || p.stateTimer === 6)) {
      p.hitTargets.clear();
    }

    const combo = p.state === "jumpkick" ? 1 : p.comboStep || 1;
    const comboMult = combo === 3 ? 1.62 : combo === 2 ? 1.22 : 1.0;
    const robotReachMap = { mk1: 38, mk2: 50, mk3: 64, mk4: 80 };
    const robotReachBonus =
      (p.inRobot && p.robotHp > 0 ? (robotReachMap[p.robotModel] || 38) : 0) +
      (p.microRide ? 18 : 0);

    let reach = (p.isParagliding || p.isHydroflying ? 94 : p.onSkis ? 84 : p.inWater ? 76 : 70) + (combo - 1) * 9 + robotReachBonus;
    let rawDmg = 5;
    let knockback = 8.5;
    let knockdown = combo === 3;
    let launchVy = combo === 3 ? 6.4 : 0;

    if (p.state === "punch") {
      if (p.weapon) {
        const wt = WEAPON_TYPES[p.weapon];
        reach = wt.range;
        rawDmg = wt.damage + p.stats.weapon * 0.45;
        knockback = 13;
        knockdown = true;
      } else {
        rawDmg = (p.stats.punch * 0.65 + p.stats.strength * 0.3) * (p.stoneHandsFx ? 0.65 : 1) * comboMult;
        knockback = combo === 3 ? 14 : p.stoneHandsFx ? 5.5 : 8.5;
      }
    } else if (p.state === "kick") {
      reach = (p.isParagliding ? 96 : 82) + (combo - 1) * 9 + robotReachBonus;
      rawDmg = (p.stats.kick * 0.72 + p.stats.strength * 0.3) * (p.dragonFeetFx ? 0.65 : 1) * comboMult;
      knockback = combo === 3 ? 15.5 : p.dragonFeetFx ? 7 : 11;
    } else if (p.state === "jumpkick") {
      reach = 88 + robotReachBonus;
      rawDmg = p.stats.kick * 0.85 + p.stats.agility * 0.38 + (p.acroSpin ? 7 : 3);
      knockback = 15;
      knockdown = true;
    }

    // 1. Smash Breakable Crates & Open Rooftop Treasure Chests!
    for (let ci = game.crates.length - 1; ci >= 0; ci--) {
      const cr = game.crates[ci];
      const crTag = `crate_${cr.id}`;
      if (p.hitTargets.has(crTag)) continue;
      const dx = (cr.x - p.x) * p.facing;
      if (dx >= -20 && dx <= reach && Math.abs(cr.z - p.z) <= 44 && Math.abs((cr.y || 0) - p.y) <= 56) {
        p.hitTargets.add(crTag);
        if (damageBreakableCrate(cr, 10 + p.level * 2)) {
          game.crates.splice(ci, 1);
        }
      }
    }
    for (const ch of game.chests) {
      if (ch.opened) continue;
      const dx = (ch.x - p.x) * p.facing;
      if (dx >= -24 && dx <= reach && Math.abs(ch.z - p.z) <= 46 && Math.abs((ch.y || 0) - p.y) <= 48) {
        openTreasureChest(ch);
      }
    }
    for (const mb of game.mysteryBoxes) {
      if (mb.opened) continue;
      // Generous 360° grounded melee reach so hitting a ground Serendipity ? Box in 45° Iso or 2.5D is always effortless!
      const distMb = Math.hypot(mb.x - p.x, mb.z - p.z);
      if (distMb <= reach + 34 && Math.abs((mb.y || 0) - p.y) <= 64) {
        triggerMysteryBox(mb);
      }
    }

    // 2. Smash Rolling Hazards with Jump-Kick or Weapon!
    if (p.state === "jumpkick" || p.weapon || combo === 3) {
      for (let hi = game.hazards.length - 1; hi >= 0; hi--) {
        const hz = game.hazards[hi];
        if (Math.abs(hz.x - p.x) <= reach && Math.abs(hz.z - p.z) <= 44 && p.y <= 55) {
          audio.sfxCrateBreak();
          triggerImpact(3, 6, 4);
          p.chf += 25;
          gainCombatXP(14);
          addHitSparks(hz.x - game.camX, hz.z - 18, "#fde047", 12);
          addFloatText("💥 SMASHED! +CHF 25", hz.x - game.camX, hz.z - 46, "#4ade80");
          game.hazards.splice(hi, 1);
        }
      }
    }

    // 2c. Smash Fleeing Syndicate Vault Couriers (Dynamic Open-World Treasure Event)!
    if (game.vaultCouriers && game.vaultCouriers.length > 0) {
      for (let vi = game.vaultCouriers.length - 1; vi >= 0; vi--) {
        const vc = game.vaultCouriers[vi];
        const vKey = `vc_${vc.id}`;
        if (p.hitTargets.has(vKey)) continue;
        const dxV = (vc.x - p.x) * p.facing;
        if (dxV >= -28 && dxV <= reach + 16 && Math.abs(vc.z - p.z) <= 52) {
          p.hitTargets.add(vKey);
          if (damageVaultCourier(vc, rawDmg * 1.15, p.facing || 1)) {
            game.vaultCouriers.splice(vi, 1);
          }
        }
      }
    }

    // 3. Hit Enemies & Beasts (Allowing Air-Juggles on Launched Enemies + Requiring Jump vs High-Flying Bats!)
    for (const e of game.enemies) {
      if (e.state === "ko" || (e.state === "down" && e.y <= (e.supportY || 0) + 4) || p.hitTargets.has(e.id)) continue;
      const dx = (e.x - p.x) * p.facing;
      const dz = Math.abs(e.z - p.z);
      const dy = Math.abs(e.y - p.y);
      // Aerial Bats / Soaring Hydroflyers (e.y >= 60) require jumping or Hydroflying (unless player is Hydroflying, which reaches both air & water)!
      const maxDy = p.isHydroflying ? 88 : (e.isAerial || e.isHydroflying) && p.state !== "jumpkick" ? 54 : 74;
      if (dx >= -18 && dx <= reach && dz <= 46 && dy <= maxDy) {
        p.hitTargets.add(e.id);
        let scaled = computePlayerScaledDamage(rawDmg, e);
        const hasCritPass = hasUnlockedPassive(p, "crit");
        const extraCritBonus =
          (hasUnlockedPassive(p, "eagle_eye") ? 0.24 : 0) +
          (hasUnlockedPassive(p, "twin_pride") ? 0.25 : 0);
        const hasHawkVision = game.summons.some((s) => s.isAnimalAlly && s.beastKind === "war_hawk" && s.timer > 0);
        const hawkCritBonus = hasHawkVision ? 0.18 : 0;
        const critChance =
          p.windWalkTimer > 0
            ? 1.0
            : hasCritPass
            ? Math.min(0.68, 0.30 + Math.max(0, p.level - 4) * 0.02 + hawkCritBonus + extraCritBonus)
            : p.searingTimer > 0
            ? Math.min(0.68, 0.35 + hawkCritBonus + extraCritBonus)
            : Math.min(0.65, hawkCritBonus + extraCritBonus);
        let isCrit = false;
        if (critChance > 0 && Math.random() < critChance) {
          const wasWindWalk = p.windWalkTimer > 0;
          scaled = Math.round(scaled * 2.5);
          p.windWalkTimer = 0;
          knockdown = true;
          isCrit = true;
          addFloatText(
            wasWindWalk ? `💨 WIND WALK ${scaled}!!` : `💥 ${t("hudCrit")} ${scaled}!`,
            e.x - game.camX,
            e.z - e.y - 95,
            "#ef4444"
          );
        }
        if (combo === 3) {
          audio.sfxComboFinisher();
          triggerImpact(4, 9, 6);
          addFloatText("★ 3-HIT LAUNCH!!", e.x - game.camX, e.z - e.y - 82, "#fde047");
        } else if (isCrit || knockdown) {
          triggerImpact(3, 6, 4);
        } else {
          triggerImpact(1, 3, 2);
        }
        if (hasUnlockedPassive(p, "bash") && Math.random() < 0.32) {
          scaled += 18;
          e.stunTimer = Math.max(e.stunTimer || 0, 100);
          addFloatText("🔨 BASH!", e.x - game.camX, e.z - e.y - 112, "#fbbf24");
        }
        if (hasUnlockedPassive(p, "vampiric")) {
          p.hp = Math.min(p.maxHp, p.hp + Math.max(3, Math.round(scaled * 0.35)));
        }
        if (hasUnlockedPassive(p, "potent_brew")) {
          e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 120);
        }
        if (combo === 3 && hasUnlockedPassive(p, "twin_pride")) {
          game.groundWaves.push({ x: e.x, z: e.z, radius: 14, maxRadius: 115, life: 16, maxLife: 16, isPlayerWave: true });
          scaled = Math.round(scaled * 1.25);
        }
        damageEnemy(e, scaled, p.facing * knockback, knockdown, launchVy);
      }
    }
  }

  function damageEnemy(e, dmg, knockVx, forceDown = false, launchVy = 0) {
    const p = game.player;
    if (e.sleepTimer > 0) e.sleepTimer = 0;

    // ⚡ PERFECT DODGE EMPOWERED 2.2× CRITICAL COUNTER!
    let finalDmg = dmg;
    let isPerfectCounter = false;
    if (p && (p.counterEmpowerTimer || 0) > 0 && dmg > 0 && e.hp > 0) {
      p.counterEmpowerTimer = 0;
      finalDmg = Math.round(dmg * 2.2);
      forceDown = true;
      isPerfectCounter = true;
      triggerImpact(4, 10, 6);
      game.groundWaves.push({ x: e.x, z: e.z, radius: 14, maxRadius: 135, life: 16, maxLife: 16, isPlayerWave: true });
      addHitSparks(e.x - game.camX, e.z - (e.y || 0) - 56, "#fde047", 18);
      addHitSparks(e.x - game.camX, e.z - (e.y || 0) - 56, "#38bdf8", 12);
      addFloatText(`⚡ PERFECT COUNTER! -${finalDmg}!!`, e.x - game.camX, e.z - (e.y || 0) - 108, "#fde047");
      registerStyleAction(24, "perfect_counter", true, "⚡ PERFECT COUNTER!!");
    } else if (dmg > 0) {
      const styleKey = p.state === "jumpkick" ? "jumpkick" : p.state === "kick" ? "kick" : p.state === "punch" ? `punch_${p.comboStep || 1}` : "skill";
      registerStyleAction(forceDown ? 13 : 9, styleKey, true);
    }

    // 26-CANTON CONFEDERATION SHIELD ON FINAL BOSS BIG UELI: All 26 Swiss Cantons must be completed to finish the game!
    if (e.type === "boss" && game.completedCantons.size < 26) {
      const minShieldHp = Math.ceil(e.maxHp * 0.15);
      if (e.hp - finalDmg < minShieldHp) {
        e.hp = minShieldHp;
        audio.sfxError();
        addHitSparks(e.x - game.camX, e.z - 64, "#fde047", 12);
        addFloatText(
          t("bossCantonShieldMsg", { done: game.completedCantons.size }),
          VIEW_W / 2,
          168,
          "#fde047"
        );
        return;
      }
    }

    e.hp -= finalDmg;
    e.vx = knockVx * 0.54;
    // NEVER mirror-flip e.facing or somersault-flip enemies when hit — keep upright grounded stagger!
    e.hitFlashTimer = forceDown || isPerfectCounter ? 6 : 4;
    e.hitDir = Math.sign(knockVx || -e.facing || 1);
    e.squashX = forceDown ? 0.94 : 0.96;
    e.squashY = forceDown ? 1.05 : 1.03;
    e.attackWindup = 0;

    const sx = e.x - game.camX;
    const sy = e.z - e.y - (e.inWater ? 32 : 62);
    spawnImpactBurst(
      e.x,
      e.z,
      (e.y || 0) + (e.inWater ? 26 : 48),
      Math.sign(knockVx || (p ? p.facing : 1) || 1),
      e.inWater ? "#7dd3fc" : isPerfectCounter ? "#fde047" : forceDown ? "#fb923c" : "#fef08a",
      forceDown || isPerfectCounter || e.hp <= 0
    );

    if (!isPerfectCounter) {
      const armorNote = e.level >= p.level + 2 ? `-${finalDmg} (!)` : `-${finalDmg}`;
      addFloatText(armorNote, sx, sy - 20, e.level >= p.level + 2 ? "#fca5a5" : "#fef08a");
    }

    if (e.hp <= 0) {
      registerStyleAction(e.isSceneLeader || e.type === "boss" ? 32 : 18, "ko_finish", false, e.isSceneLeader ? "👑 LEADER K.O.!" : "💥 KNOCKOUT!");
      e.hp = 0;
      e.state = "ko";
      e.stateTimer = 54;
      e.vy = e.inWater || e.isParagliding ? 1.2 : Math.max(4.6, Math.min(6.4, launchVy * 0.72));
      e.knockSpin = 0;
      e.knockSpinVel = 0;
      e.hasBounced = false;
      if (!e.isParagliding && !e.isAerial) e.y = Math.max(e.y, (e.supportY || 0) + 4);
      audio.sfxKO();
      triggerImpact(4, 9, 5.5);

      if (e.isSceneLeader) {
        // Defeating the Hero Scene Leader breaks enemy squad coordination & triggers Morale Shock!
        addFloatText("👑 SQUAD LEADER DEFEATED!", e.x - game.camX, e.z - (e.y || 0) - 96, "#fde047");
        let shockedMate = null;
        for (const mate of game.enemies) {
          if (mate === e || mate.state === "ko" || mate.hp <= 0) continue;
          if (Math.hypot(mate.x - e.x, mate.z - e.z) <= 520) {
            mate.allyBuffTimer = 0;
            mate.collabRushTimer = 0;
            mate.aiCooldown = Math.max(mate.aiCooldown || 0, 48);
            mate.coordinatedByLeader = null;
            if (!shockedMate) shockedMate = mate;
          }
        }
        if (shockedMate) addBubble("😱 CAPTAIN DOWN!!", shockedMate, 70, false);
      }

      const zone = getActiveZone();
      if (e.isBeast) {
        const bQuote =
          e.isEnemyTank
            ? "💥 ARMOR BREACHED!! BAIL OUT!!"
            : e.isTurret
            ? "⚡ TURRET OFFLINE!!"
            : (BEAST_KO_QUOTES && BEAST_KO_QUOTES[e.beastKind]) || "GRRR!!";
        addBubble(bQuote, e, 70, true);
      } else {
        const localProf = audio.getCityVoiceProfile(zone.city, zone);
        const isSwissKoZone = !zone || !zone.country || zone.country === "CH";
        const INTL_KO_QUOTES = ["BARF!", "OUCH!!", "NO WAY!!", "MY PRIDE!!", "CALL AN AMBULANCE...", "TIMBER!!"];
        let quotePool = isSwissKoZone ? KO_QUOTES : INTL_KO_QUOTES;
        if (e.isMotoGang && MOTO_KO_QUOTES) quotePool = MOTO_KO_QUOTES;
        else if (e.isHydroflying && HYDRO_KO_QUOTES) quotePool = HYDRO_KO_QUOTES;
        else if (e.inWater) quotePool = WATER_KO_QUOTES;
        else if (e.onSkis) quotePool = SKI_KO_QUOTES;
        else if (e.isParagliding) quotePool = PARA_KO_QUOTES;

        const useLocalBubble = !e.isMotoGang && !e.inWater && !e.onSkis && !e.isParagliding && Math.random() < 0.65;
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
      }
    } else if ((forceDown || dmg >= 44) && !e.isParagliding && !e.isTurret && !e.isEnemyTank) {
      e.state = "down";
      e.stateTimer = launchVy > 6 ? 44 : 38;
      e.beastWindup = 0;
      e.bearSlamWindup = 0;
      e.beastChargeTimer = 0;
      e.motoWindup = 0;
      e.motoChargeTimer = 0;
      e.vy = e.inWater ? 1.4 : launchVy > 0 ? Math.min(6.4, launchVy * 0.72) : 4.2;
      e.knockSpin = 0;
      e.knockSpinVel = 0;
      e.hasBounced = false;
      if (!e.isAerial) e.y = Math.max(e.y, (e.supportY || 0) + 4);
      audio.sfxHeavyHit();
    } else if (!e.superArmor) {
      e.state = "hurt";
      e.stateTimer = 20;
      e.knockSpin = 0;
      e.knockSpinVel = 0;
      e.beastWindup = 0;
      audio.sfxPunch();
    } else {
      // Heavy Super-Armor (Bear / Tank / Turret): takes full damage & sparks without flinching on light jabs!
      if (e.isTurret) e.vx = 0;
      else if (e.isEnemyTank) e.vx *= 0.25;
      audio.sfxPunch();
    }
  }

  function beginHeroResurrection(costPaid, isFreeReincarnation = false) {
    const p = game.player;
    const zone = getActiveZone();
    const sx = p.x - game.camX;
    const sy = p.z - p.y - 54;

    // 10.0-Second (600 ticks at 60fps) Dramatic Altar Resurrection Ceremony!
    game.skillTarget = null;
    p.resurrectTimer = 600;
    p.resurrectMaxTimer = 600;
    p.resurrectCost = costPaid;
    p.resurrectFree = Boolean(isFreeReincarnation);
    p.hp = 1;
    p.mp = Math.min(p.mp, Math.round(p.maxMp * 0.1));
    p.stunTimer = 0;
    p.dizzyTimer = 0;
    p.poisonTimer = 0;
    p.rootTimer = 0;
    p.slowTimer = 0;
    p.demonTimer = 0;
    p.ultTimer = 0;
    p.windWalkTimer = 0;
    p.onLadder = false;
    p.activeLadder = null;
    p.vx = 0;
    p.vz = 0;
    p.vy = 0;
    p.y = p.supportY || 0;
    p.state = "down";

    audio.sfxKO();
    if (audio.sfxResurrectStart) audio.sfxResurrectStart();
    triggerImpact(2, 10, 5);
    game.groundWaves.push({ x: p.x, z: p.z, radius: 20, maxRadius: 195, life: 24, maxLife: 24, isPlayerWave: true });
    addHitSparks(sx, sy, "#fde047", 20);

    // Push nearby enemies out of the sacred Altar sanctuary circle
    for (const e of game.enemies) {
      if (e.state === "ko") continue;
      const dx = e.x - p.x;
      if (Math.abs(dx) < 165) {
        const pushDir = dx >= 0 ? 1 : -1;
        e.x = Math.max(65, Math.min(getWorldMaxX(zone), p.x + pushDir * 175));
        e.vx = pushDir * 6;
        e.stunTimer = Math.max(e.stunTimer || 0, 45);
      }
    }

    if (isFreeReincarnation) {
      addFloatText("🐂 REINCARNATION (10s)!!", sx, sy - 64, "#fde047");
      addBubble("🐂 REINCARNATION!!", p, 120);
    } else {
      addFloatText(t("autoReviveToast", { cost: fmtCash(costPaid, zone) }), sx, sy - 64, "#fde047");
      addBubble(t("altarRevivedMsg", { cost: fmtCash(costPaid, zone) }), p, 120);
    }
  }

  function damagePlayer(rawDmg, dir, attackerEnemy = null) {
    const p = game.player;
    if ((p.resurrectTimer || 0) > 0 || game.mode !== "street") return;

    // ⚡ AAA PERFECT DODGE / BULLET-TIME PARRY! Dodging cleanly through an enemy attack triggers Witch-Time Counter!
    if ((p.dodgeTimer || 0) > 0 && (p.perfectDodgeCooldown || 0) <= 0) {
      p.invulnTimer = Math.max(p.invulnTimer || 0, 34);
      p.perfectDodgeCooldown = 32;
      p.counterEmpowerTimer = 210;
      p.mp = Math.min(p.maxMp, (p.mp || 0) + 25);
      game.perfectDodgeFlash = 26;
      game.hitstopTimer = Math.max(game.hitstopTimer || 0, 5);
      if (attackerEnemy && attackerEnemy.hp > 0) {
        attackerEnemy.stunTimer = Math.max(attackerEnemy.stunTimer || 0, 48);
        attackerEnemy.vx = -dir * 4.5;
      }
      if (audio && audio.sfxPerfectDodge) audio.sfxPerfectDodge();
      else if (audio && audio.sfxEvasion) audio.sfxEvasion();
      addHitSparks(p.x - game.camX, p.z - (p.y || 0) - 48, "#38bdf8", 16);
      addHitSparks(p.x - game.camX, p.z - (p.y || 0) - 48, "#fde047", 14);
      addFloatText("⚡ PERFECT DODGE! +25 MP • 2.2× COUNTER!", p.x - game.camX, p.z - (p.y || 0) - 96, "#38bdf8");
      registerStyleAction(26, "perfect_dodge", false, "⚡ PERFECT DODGE!!");
      return;
    }

    if (p.invulnTimer > 0 || p.invulnShieldTimer > 0) return;

    // Demon Hunter / Passive EVASION & Appenzell Mountain Stride Dodge!
    const hasEvasionPassive = hasUnlockedPassive(p, "evasion");
    const hasStrideDodge = hasUnlockedPassive(p, "mountain_stride");
    const passiveDodgeChance = hasEvasionPassive
      ? Math.min(0.45, 0.35 + Math.max(0, p.level - 4) * 0.02)
      : hasStrideDodge
      ? 0.18
      : 0;
    if (p.evasionBuffTimer > 0 || (passiveDodgeChance > 0 && Math.random() < passiveDodgeChance)) {
      audio.sfxEvasion();
      p.invulnTimer = 16;
      addHitSparks(p.x - game.camX, p.z - p.y - 52, "#38bdf8", 7);
      addFloatText(`🌀 ${t("hudMiss")}`, p.x - game.camX, p.z - p.y - 84, "#38bdf8");
      return;
    }

    // Obwalden Vault Armor Passive: Restores +4 MP whenever taking a hit!
    if (hasUnlockedPassive(p, "vault_armor")) {
      p.mp = Math.min(p.maxMp, p.mp + 4);
    }

    // Crypt Lord Spiked Carapace / Keeper Thorns Aura / Graubünden Stone Hide / Lich Frost Armor Reflect!
    if (attackerEnemy && attackerEnemy.hp > 0) {
      if (hasUnlockedPassive(p, "thorns")) {
        damageEnemy(attackerEnemy, Math.max(5, Math.round(rawDmg * 0.40)), -dir * 6, false);
      } else if (hasUnlockedPassive(p, "stone_hide")) {
        damageEnemy(attackerEnemy, Math.max(4, Math.round(rawDmg * 0.25)), -dir * 5, false);
      }
      if (p.frostArmorTimer > 0) {
        attackerEnemy.stunTimer = Math.max(attackerEnemy.stunTimer || 0, 55);
      }
    }

    const armorMult =
      (p.demonTimer > 0 || (p.ultTimer > 0 && p.ultKind === "ult_avatar") ? 0.58 : 1.0) *
      (hasUnlockedPassive(p, "devotion") ? 0.62 : 1.0) *
      (hasUnlockedPassive(p, "vault_armor") ? 0.72 : 1.0) *
      (hasUnlockedPassive(p, "horned_fury") ? 0.80 : 1.0) *
      (hasUnlockedPassive(p, "stone_hide") ? 0.70 : 1.0) *
      ((p.starlightShieldTimer || 0) > 0 ? 0.65 : 1.0) *
      ((p.heroId === "ju" || p.heroId === "crypt_lord") && hasUnlockedPassive(p, "thorns") ? 0.78 : 1.0) *
      (p.frostArmorTimer > 0 ? 0.68 : 1.0);
    const nightEnemyMult = attackerEnemy ? getEnemyNightDamageMult() : 1.0;
    const reduced = Math.max(2, Math.round((rawDmg * nightEnemyMult - Math.floor(p.stats.defense * 0.35)) * armorMult));

    const sx = p.x - game.camX;
    const sy = p.z - p.y - 54;

    // 🛡️ PILOTED SWISS PANZER 87 TANK: Heavy composite armor absorbs shells & gunfire! Safe eject at 0 HP!
    if (p.inTank && (p.tankHp || 0) > 0) {
      const tankDmg = Math.max(4, Math.round(reduced * 0.75));
      p.tankHp = Math.max(0, p.tankHp - tankDmg);
      p.vx = dir * 1.8;
      if (p.tankHp <= 0) {
        p.inTank = false;
        p.tankHp = 0;
        p.parkedTank = null;
        p.invulnTimer = 85;
        p.vy = 7.2;
        p.y = 6;
        p.state = "jump";
        if (audio.sfxTankExplode) audio.sfxTankExplode();
        else audio.sfxCrateBreak();
        triggerImpact(4, 14, 7);
        game.groundWaves.push({ x: p.x, z: p.z, radius: 22, maxRadius: 195, life: 22, maxLife: 22, isPlayerWave: true });
        addHitSparks(sx, sy, "#f97316", 26);
        addHitSparks(sx, sy - 12, "#fde047", 18);
        addFloatText(t("tankBreakToast"), sx, sy - 86, "#fb923c");
      } else {
        p.invulnTimer = 20;
        if (audio.sfxRobotHit) audio.sfxRobotHit();
        else audio.sfxPunch();
        addHitSparks(sx, sy - 14, "#fde047", 10);
        addFloatText(`🛡️ -${tankDmg}`, sx, sy - 56, "#fde047");
      }
      return;
    }

    // 🤖 PILOTED ZÜRICH ROBOT: Enemy attacks ONLY hit the Robot's HP! At 0 Robot HP, Robot breaks & Hero returns to normal!
    if (p.inRobot && (p.robotHp || 0) > 0) {
      const robotDmg = Math.max(2, Math.round(reduced * 0.9));
      p.robotHp = Math.max(0, p.robotHp - robotDmg);
      p.vx = dir * 3.5;
      if (p.robotHp <= 0) {
        // Robot HP reached 0 -> Robotics breaks down & character returns to normal state with their own HP/MP!
        p.inRobot = false;
        p.robotHp = 0;
        p.robotModel = null;
        p.parkedRobot = null;
        p.robotBreakAnim = 45;
        p.invulnTimer = 70;
        p.vy = 6.5;
        p.y = Math.max(p.y, (p.supportY || 0) + 4);
        p.state = "jump";
        if (audio.sfxRobotBreak) audio.sfxRobotBreak();
        else audio.sfxCrateBreak();
        triggerImpact(3, 12, 6);
        game.groundWaves.push({ x: p.x, z: p.z, radius: 18, maxRadius: 180, life: 20, maxLife: 20, isPlayerWave: true });
        addHitSparks(sx, sy - 24, "#fde047", 22);
        addHitSparks(sx, sy - 10, "#38bdf8", 16);
        addFloatText(t("robotBreakToast"), sx, sy - 86, "#fb923c");
        addBubble(t("robotBreakBubble"), p, 105);
      } else {
        p.invulnTimer = 22;
        if (audio.sfxRobotHit) audio.sfxRobotHit();
        else audio.sfxPunch();
        addHitSparks(sx, sy - 26, "#38bdf8", 9);
        addFloatText(`🤖 -${robotDmg}`, sx, sy - 52, "#38bdf8");
      }
      return;
    }

    // 🚲🛴 MOUNTED PUBLIBIKE / SWISS E-SCOOTER: Low vehicle HP absorbs enemy hits; breaks down at 0 HP!
    if (p.microRide && (p.microHp || 0) > 0) {
      const isBike = p.microRide === "publibike";
      const microDmg = Math.max(4, reduced);
      p.microHp = Math.max(0, p.microHp - microDmg);
      p.vx = dir * 5.0;
      if (p.microHp <= 0) {
        // Bike / E-Scooter HP reached 0 -> Breaks down & character returns to normal state using own HP/MP!
        const kindLabel = isBike ? "PUBLIBIKE" : "E-SCOOTER";
        p.microRide = null;
        p.microHp = 0;
        p.microMaxHp = 0;
        p.microTimer = 0;
        p.parkedMicro = null;
        p.invulnTimer = 55;
        p.vy = 5.8;
        p.y = Math.max(p.y, (p.supportY || 0) + 3);
        p.state = "jump";
        audio.sfxCrateBreak();
        if (isBike && audio.sfxBikeBell) audio.sfxBikeBell();
        triggerImpact(2, 10, 5);
        addHitSparks(sx, sy + 18, "#fde047", 18);
        addHitSparks(sx, sy + 8, isBike ? "#38bdf8" : "#2dd4bf", 14);
        addFloatText(t("microBreakToast", { kind: kindLabel }), sx, sy - 76, "#fb923c");
        addBubble(t("microBreakBubble", { kind: kindLabel }), p, 95);
      } else {
        p.invulnTimer = 20;
        audio.sfxPunch();
        addHitSparks(sx, sy + 14, isBike ? "#fde047" : "#2dd4bf", 8);
        addFloatText(`${isBike ? "🚲" : "🛴"} -${microDmg}`, sx, sy - 44, isBike ? "#38bdf8" : "#2dd4bf");
      }
      return;
    }

    p.hp = Math.max(0, p.hp - reduced);
    // Taking unblocked HP damage breaks the current combo streak & drops Style score by 45%
    if (game.comboRank && game.comboRank.score > 0) {
      game.comboRank.hits = 0;
      game.comboRank.score = Math.floor(game.comboRank.score * 0.55);
      game.comboRank.tier = getStyleTierForScore(game.comboRank.score);
      game.comboRank.lastActionTag = "";
    }
    p.vx = dir * 4.5;
    p.hitFlashTimer = 6;
    p.hitDir = -dir;
    p.squashX = 0.93;
    p.squashY = 1.06;
    p.stoneHandsFx = false;
    p.dragonFeetFx = false;
    p.acroSpin = false;

    spawnImpactBurst(p.x, p.z, (p.y || 0) + 46, dir, "#f87171", reduced >= p.maxHp * 0.14);
    addFloatText(`-${reduced}`, sx, sy - 18, "#f87171");

    if (p.hp <= 0) {
      // Branching RPG Consequence: Falling in battle during an active Story Mission / Work Shift FAILS it & branches the story!
      if (game.rpg && game.rpg.activeContract) {
        resolveActiveRpgMission(false, "ko");
      }
      // Bern Bear Titan / Tauren Lv.6 REINCARNATION Auto-Revive (3-minute = 10800-tick Cooldown, 10s Ceremony)!
      if ((p.heroId === "be" || p.heroId === "tauren_chieftain") && p.level >= 6 && (p.reincarnationCd || 0) <= 0) {
        p.reincarnationCd = 10800;
        p.skillCds["ult_reincarnation"] = 10800;
        beginHeroResurrection(0, true);
        return;
      }
      // Automatic Level-Scaled CHF Resurrection (10-Second Altar Ceremony) — Or Game Over When Insufficient CHF!
      const reviveCost = computeAltarReviveCost(p.level);
      if (p.chf >= reviveCost) {
        p.chf -= reviveCost;
        beginHeroResurrection(reviveCost, false);
        return;
      }

      // Not enough CHF left -> True GAME OVER!
      audio.sfxKO();
      p.hp = 0;
      p.state = "down";
      game.gameOverInfo = {
        neededCost: reviveCost,
        finalChf: p.chf,
        cantonsDone: game.completedCantons ? game.completedCantons.size : 0
      };
      game.skillTarget = null;
      game.mode = "game_over";
      syncHeaderButtonStates();
      return;
    }

    p.state = "hurt";
    p.stateTimer = 14;
    p.invulnTimer = 34;
    audio.sfxPunch();
  }

  function finishOpenWorldAirFlight(af, skipped = false) {
    if (!af) return;
    const p = game.player;
    const destZone = ZONES[af.targetZoneId];
    if (!destZone) {
      p.hiddenInTram = false;
      game.openWorldAirFlight = null;
      game.cameraZoom = 1.0;
      return;
    }
    if (af.phase !== "approach_land") {
      // User fast-landed with [SPACE] before destination Open-World airport was loaded -> load now & play touchdown SFX!
      const stopMatch = (destZone.transitStops && destZone.transitStops.find((s) => s.mode === af.mode)) || (destZone.transitStops && destZone.transitStops[0]);
      loadZone(destZone.id, stopMatch ? stopMatch.x : 440, false);
      if (audio.sfxPlaneTouchdown) audio.sfxPlaneTouchdown();
    }
    p.hiddenInTram = false;
    p.hp = Math.min(p.maxHp, p.hp + 12);
    p.mp = Math.min(p.maxMp, (p.mp || 0) + 18);
    advanceWorldMinutes(195, false);

    // Place hero cleanly at the destination Airport Terminal (dedicated Flight Terminal entrance!)
    const airDist =
      (window.ZCR && window.ZCR.getCityAirportDistrict && window.ZCR.getCityAirportDistrict(destZone.id)) ||
      (getDistrictByZoneId && getDistrictByZoneId(destZone.id));
    if (airDist && !airDist.isSpecialArena) {
      p.x = airDist.ox + (OPEN_WORLD_STATION_OX || 976);
      p.z = airDist.oz + 318;
      game.isoCamX = p.x;
      game.isoCamZ = p.z;
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, p.x - VIEW_W * 0.5));
      const isAirCell = Boolean(isAirportDistrictCell && isAirportDistrictCell(airDist, destZone));
      game.cameraZoom = isAirCell ? 0.72 : 1.0;
      spawnOpenWorldDistrictEnemies(airDist);
    } else {
      game.cameraZoom = 1.0;
    }

    game.openWorldAirFlight = null;
    game.mode = "street";
    syncHeaderButtonStates();
    const toGeo = af.toGeo || { iata: "", name: destZone.city };
    addFloatText(
      `🛬 LANDED AT ${toGeo.iata ? toGeo.iata + " • " : ""}${destZone.city} • +12 HP / +18 MP`,
      VIEW_W / 2,
      166,
      "#4ade80"
    );
    if (audio && audio.speakZoneArrival) audio.speakZoneArrival(destZone);
    audio.playMusic(getZoneLocalMusic(destZone));
  }

  function finishOpenWorldRailTrip(rt, skipped = false) {
    if (!rt) return;
    const p = game.player;
    const destZone = ZONES[rt.targetZoneId];
    if (!destZone) {
      p.hiddenInTram = false;
      game.openWorldRailTrip = null;
      game.cameraZoom = 1.0;
      return;
    }
    const isSameRegionSubTrip = Boolean(rt.targetSubDistrictId && rt.targetZoneId === game.zoneIndex && game.openWorldMode);
    if (rt.phase !== "arrive") {
      if (!isSameRegionSubTrip) {
        const stopMatch = (destZone.transitStops && destZone.transitStops.find((s) => s.mode === rt.mode)) || (destZone.transitStops && destZone.transitStops[0]);
        loadZone(destZone.id, stopMatch ? stopMatch.x : 440, false);
      }
      if (!rt.isCoachTrip && audio.sfxCrossBorderTrainArrive) audio.sfxCrossBorderTrainArrive();
      else if (audio.sfxTramBell) audio.sfxTramBell();
    }
    p.hiddenInTram = false;
    p.hp = Math.min(p.maxHp, p.hp + 12);
    p.mp = Math.min(p.maxMp, (p.mp || 0) + 18);
    advanceWorldMinutes(rt.isRegionalYrd ? 38 : 55, false);

    // Place hero cleanly at the destination Open-World Railway Station or Coach Terminal plaza!
    const INTERCITY_RAIL_PRIMARY_SUB = {
      35: "muenchen_hbf", 113: "berlin_hbf", 154: "fra_hbf",
      26: "tokyo_sta", 155: "osa_shinosaka", 156: "kyo_station",
      39: "seoul_sta", 157: "pus_station",
      36: "stpancras", 21: "gare_du_nord", 111: "termini", 112: "centrale",
      114: "atocha", 115: "sants", 116: "oriente", 123: "wien_hbf",
      127: "centraal", 128: "gare_lux", 129: "midi", 117: "oslo_s",
      118: "t_centralen", 119: "kobenhavn_h", 37: "union_to", 38: "waterfront_yvr"
    };
    const railSubId = rt.targetSubDistrictId || INTERCITY_RAIL_PRIMARY_SUB[destZone.id];
    const destDist =
      (railSubId && window.ZCR && window.ZCR.getCitySubDistrictById && window.ZCR.getCitySubDistrictById(destZone.id, railSubId)) ||
      (getDistrictByZoneId && getDistrictByZoneId(destZone.id));
    if (destDist && !destDist.isSpecialArena) {
      const stopOx = rt.isCoachTrip ? (OPEN_WORLD_BUS_STATION_OX || 1054) : (OPEN_WORLD_STATION_OX || 976);
      p.x = destDist.ox + stopOx;
      p.z = destDist.oz + 318;
      game.isoCamX = p.x;
      game.isoCamZ = p.z;
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, p.x - VIEW_W * 0.5));
      game.cameraZoom = 1.0;
      game.currentSubDistrictKey = getOpenWorldDistrictKey(destDist);
      game.verticalPortals = buildOpenWorldSidewalkPortals(destDist, destZone);
      if (destZone.id === 24 && window.ZCR && window.ZCR.getYrdActiveCityKey) {
        game._lastYrdCity = window.ZCR.getYrdActiveCityKey(p.x, p.z, destDist);
      }
      spawnOpenWorldDistrictEnemies(destDist);
    } else {
      game.cameraZoom = 1.0;
    }

    const finalSpecial = rt.finalSpecialZoneId;
    const wasCoach = Boolean(rt.isCoachTrip);
    const wasRegionalYrd = Boolean(rt.isRegionalYrd);
    game.openWorldRailTrip = null;
    game.mode = "street";
    syncHeaderButtonStates();
    const toGeo = rt.toGeo || { name: destZone.city };
    const destYrdMeta =
      wasRegionalYrd && game._lastYrdCity && window.ZCR && window.ZCR.YRD_CITY_MINIMAP_META
        ? window.ZCR.YRD_CITY_MINIMAP_META[game._lastYrdCity]
        : null;
    const arrMsg = destYrdMeta
      ? `${wasCoach ? "🚌" : "🚄"} ARRIVED AT ${toGeo.name} • 🗺️ ${destYrdMeta.fullLabel} • +12 HP / +18 MP`
      : `🚆 ARRIVED AT ${toGeo.name} CENTRAL STATION • +12 HP / +18 MP`;
    addFloatText(arrMsg, VIEW_W / 2, 166, "#4ade80");
    if (audio && audio.speakZoneArrival && !wasRegionalYrd) audio.speakZoneArrival(destZone);
    audio.playMusic(getZoneLocalMusic(destZone));
    if (finalSpecial !== null && finalSpecial !== undefined) {
      enterOrExitSpecialArenaSmoothly(finalSpecial);
    }
  }

  // --- STREET UPDATE ---
  function updateStreet() {
    const p = game.player;
    const zone = getActiveZone();

    if (game.shakeTimer > 0) game.shakeTimer--;

    // 🚄 CINEMATIC 4-PHASE OPEN-WORLD CROSS-BORDER EXPRESS RAIL UPDATE (Station Depart + Zoom-Out -> World Rail Map -> Station Arrive + Zoom-In!)
    if (game.openWorldRailTrip) {
      const rt = game.openWorldRailTrip;
      if (justPressed["Space"]) {
        finishOpenWorldRailTrip(rt, true);
        return;
      }
      if (game.openWorldMode && updateOpenWorldTrams && Array.isArray(game.openWorldTrams)) {
        updateOpenWorldTrams(game.openWorldTrams, p, audio, null, game.enemies, game.summons, game.civVehicles);
      }
      rt.phaseTick++;

      if (rt.phase === "depart") {
        const u = Math.min(1, rt.phaseTick / Math.max(1, rt.departTicks));
        const smoothU = u * u * (3 - 2 * u);
        rt.trainObj.x = rt.startTrackX + (rt.departEndX - rt.startTrackX) * (u * u * 1.15);
        rt.trainObj.z = rt.startTrackZ;
        // Moderate scenic Open-World zoom-out (1.0x -> 0.42x) as the express train pulls out of the station!
        game.cameraZoom = 1.0 - smoothU * 0.58;
        game.isoCamX += (rt.trainObj.x + 110 - game.isoCamX) * 0.16;
        game.isoCamZ += (rt.trainObj.z + 65 - game.isoCamZ) * 0.16;
        game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));
        rt.worldMapAlpha = u >= 0.58 ? Math.min(1, (u - 0.58) / 0.42) : 0;
        p.x = rt.trainObj.x;
        p.z = rt.trainObj.z;
        p.hiddenInTram = true;

        if (rt.phaseTick >= rt.departTicks) {
          rt.phase = "world_cruise";
          rt.phaseTick = 0;
          rt.worldMapAlpha = 1;
          rt.cruiseProgress = 0;
          game.cameraZoom = 0.42;
        }
      } else if (rt.phase === "world_cruise") {
        const rawT = Math.min(1, rt.phaseTick / Math.max(1, rt.cruiseTicks));
        rt.cruiseProgress = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) * 0.5;
        rt.worldMapAlpha = 1;
        game.cameraZoom = 0.42;
        p.hiddenInTram = true;

        if (rt.phaseTick >= rt.cruiseTicks) {
          const isSameRegionSub = Boolean(rt.targetSubDistrictId && rt.targetZoneId === game.zoneIndex && game.openWorldMode);
          if (!isSameRegionSub) {
            const destZ = ZONES[rt.targetZoneId];
            const stopMatch = destZ && ((destZ.transitStops && destZ.transitStops.find((s) => s.mode === rt.mode)) || (destZ.transitStops && destZ.transitStops[0]));
            loadZone(rt.targetZoneId, stopMatch ? stopMatch.x : 440, false);
            game.openWorldRailTrip = rt;
          }
          const INTERCITY_ARRIVE_SUB = {
            35: "muenchen_hbf", 113: "berlin_hbf", 154: "fra_hbf",
            26: "tokyo_sta", 155: "osa_shinosaka", 156: "kyo_station",
            39: "seoul_sta", 157: "pus_station",
            36: "stpancras", 21: "gare_du_nord", 111: "termini", 112: "centrale",
            114: "atocha", 115: "sants", 116: "oriente", 123: "wien_hbf",
            127: "centraal", 128: "gare_lux", 129: "midi", 117: "oslo_s",
            118: "t_centralen", 119: "kobenhavn_h", 37: "union_to", 38: "waterfront_yvr"
          };
          const arrSubId = rt.targetSubDistrictId || INTERCITY_ARRIVE_SUB[rt.targetZoneId];
          const destDist =
            (arrSubId && window.ZCR && window.ZCR.getCitySubDistrictById && window.ZCR.getCitySubDistrictById(rt.targetZoneId, arrSubId)) ||
            (getDistrictByZoneId && getDistrictByZoneId(rt.targetZoneId));
          const arrStopOx = rt.isCoachTrip ? (OPEN_WORLD_BUS_STATION_OX || 1054) : (OPEN_WORLD_STATION_OX || 976);
          rt.arriveStopX = destDist ? destDist.ox + arrStopOx : arrStopOx;
          rt.arriveStartX = rt.arriveStopX - 960;
          rt.arriveTrackZ = rt.isCoachTrip
            ? destDist ? destDist.oz + (OPEN_WORLD_BUS_STATION_OZ || 236) : 236
            : destDist ? destDist.oz + (OPEN_WORLD_LANE_EW && OPEN_WORLD_LANE_EW.trainE ? OPEN_WORLD_LANE_EW.trainE : 34) : 34;
          rt.trainObj.x = rt.arriveStartX;
          rt.trainObj.z = rt.arriveTrackZ;
          rt.trainObj.dir = 1;
          rt.phase = "arrive";
          rt.phaseTick = 0;
          rt.worldMapAlpha = 1;
          p.x = rt.arriveStopX;
          p.z = rt.arriveTrackZ;
          p.hiddenInTram = true;
          if (destDist && rt.targetZoneId === 24 && window.ZCR && window.ZCR.getYrdActiveCityKey) {
            game._lastYrdCity = window.ZCR.getYrdActiveCityKey(destDist.cx, destDist.cz, destDist);
          }
          game.cameraZoom = 0.42;
          game.isoCamX = rt.arriveStopX - 180;
          game.isoCamZ = rt.arriveTrackZ + 70;
          game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));
          game.transitionAlpha = 0;
          if (!rt.isCoachTrip && audio.sfxCrossBorderTrainArrive) audio.sfxCrossBorderTrainArrive();
          else if (audio.sfxTramBell) audio.sfxTramBell();
        }
      } else if (rt.phase === "arrive") {
        const u = Math.min(1, rt.phaseTick / Math.max(1, rt.arriveTicks));
        const smoothU = u * u * (3 - 2 * u);
        const decel = 1 - Math.pow(1 - u, 2.3);
        rt.worldMapAlpha = u <= 0.30 ? Math.max(0, 1 - u / 0.30) : 0;
        // Smooth Open-World zoom-IN (0.42x -> 1.0x) as the express train pulls into the destination Central Station!
        game.cameraZoom = 0.42 + smoothU * 0.58;
        rt.trainObj.x = rt.arriveStartX + (rt.arriveStopX - rt.arriveStartX) * decel;
        rt.trainObj.z = rt.arriveTrackZ;
        p.x = rt.trainObj.x;
        p.z = rt.trainObj.z;
        p.hiddenInTram = true;
        game.isoCamX += (rt.trainObj.x - game.isoCamX) * 0.16;
        game.isoCamZ += (rt.trainObj.z + 95 - game.isoCamZ) * 0.16;
        game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));

        if (rt.phaseTick >= rt.arriveTicks) {
          finishOpenWorldRailTrip(rt, false);
          return;
        }
      }

      if (game.bannerTimer > 0) game.bannerTimer--;
      if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.045);
      for (let i = game.floatTexts.length - 1; i >= 0; i--) {
        game.floatTexts[i].y += game.floatTexts[i].vy;
        if (--game.floatTexts[i].timer <= 0) game.floatTexts.splice(i, 1);
      }
      return;
    }

    // ✈️ CINEMATIC 4-PHASE OPEN-WORLD COMMERCIAL AIR FLIGHT UPDATE (Takeoff -> World Map Zoom-Out & Path -> Destination Approach, Landing & Zoom-In!)
    if (game.openWorldAirFlight) {
      const af = game.openWorldAirFlight;
      if (justPressed["Space"]) {
        finishOpenWorldAirFlight(af, true);
        return;
      }
      if (game.openWorldMode && updateOpenWorldTrams && Array.isArray(game.openWorldTrams)) {
        updateOpenWorldTrams(game.openWorldTrams, p, audio, null, game.enemies, game.summons, game.civVehicles);
      }
      af.phaseTick++;

      if (af.phase === "takeoff") {
        const u = Math.min(1, af.phaseTick / Math.max(1, af.takeoffTicks));
        const smoothU = u * u * (3 - 2 * u);
        af.x = af.startX + (af.runwayEndX - af.startX) * (u * u * 1.12);
        af.z = af.startZ;
        af.engineThrust = true;
        if (u >= 0.42) {
          const climbU = Math.min(1, (u - 0.42) / 0.58);
          af.altY = climbU * climbU * 290;
          af.pitch = Math.min(0.24, climbU * 0.34);
        } else {
          af.altY = 0;
          af.pitch = 0;
        }
        // Smooth Open-World Zoom-Out (0.72 -> 0.36) + Cross-Fade into Global World Map!
        game.cameraZoom = 0.72 - smoothU * 0.36;
        game.isoCamX += (af.x + 140 - game.isoCamX) * 0.16;
        game.isoCamZ += (af.z - 36 - game.isoCamZ) * 0.16;
        game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));
        af.worldMapAlpha = u >= 0.62 ? Math.min(1, (u - 0.62) / 0.38) : 0;
        p.x = af.x;
        p.z = af.z;
        p.hiddenInTram = true;

        if (af.phaseTick >= af.takeoffTicks) {
          af.phase = "world_cruise";
          af.phaseTick = 0;
          af.worldMapAlpha = 1;
          af.cruiseProgress = 0;
          game.cameraZoom = 0.36;
        }
      } else if (af.phase === "world_cruise") {
        const rawT = Math.min(1, af.phaseTick / Math.max(1, af.cruiseTicks));
        // Gentle departure acceleration & approach deceleration along Great-Circle route
        af.cruiseProgress = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) * 0.5;
        af.worldMapAlpha = 1;
        game.cameraZoom = 0.36;
        p.hiddenInTram = true;

        if (af.phaseTick >= af.cruiseTicks) {
          // Silently switch Open-World map to Destination City/Airport zoomed out (0.36) ready for final approach & landing zoom-in!
          const destZ = ZONES[af.targetZoneId];
          const stopMatch = destZ && ((destZ.transitStops && destZ.transitStops.find((s) => s.mode === af.mode)) || (destZ.transitStops && destZ.transitStops[0]));
          loadZone(af.targetZoneId, stopMatch ? stopMatch.x : 440, false);
          // Re-attach active flight state cleanly after loadZone
          game.openWorldAirFlight = af;
          const destAirDist =
            (window.ZCR && window.ZCR.getCityAirportDistrict && window.ZCR.getCityAirportDistrict(af.targetZoneId)) ||
            (getDistrictByZoneId && getDistrictByZoneId(af.targetZoneId));
          const isDestAir = Boolean(destAirDist && destZ && isAirportDistrictCell && isAirportDistrictCell(destAirDist, destZ));
          af.approachStartX = destAirDist ? destAirDist.ox - 260 : 120;
          af.touchdownX = destAirDist ? (isDestAir ? destAirDist.ox + 420 : destAirDist.cx - 80) : 520;
          af.stopX = destAirDist ? (isDestAir ? destAirDist.ox + 1020 : destAirDist.cx + 240) : 960;
          af.landZ = destAirDist ? (isDestAir ? destAirDist.oz + 872 : destAirDist.cz) : 556;
          af.targetFinalZoom = isDestAir ? 0.72 : 1.0;
          af.x = af.approachStartX;
          af.z = af.landZ;
          af.altY = 250;
          af.pitch = -0.05;
          af.engineThrust = false;
          af.touchdownPlayed = false;
          af.touchdownFlash = 0;
          af.phase = "approach_land";
          af.phaseTick = 0;
          af.worldMapAlpha = 1;
          p.x = af.touchdownX;
          p.z = af.landZ;
          p.hiddenInTram = true;
          game.cameraZoom = 0.36;
          game.isoCamX = af.touchdownX;
          game.isoCamZ = af.landZ - 24;
          game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));
          game.transitionAlpha = 0;
          if (audio.sfxPlaneLanding) audio.sfxPlaneLanding();
        }
      } else if (af.phase === "approach_land") {
        const u = Math.min(1, af.phaseTick / Math.max(1, af.landTicks));
        const smoothU = u * u * (3 - 2 * u);
        // Smooth Cross-Fade from World Map down into Real Destination 3D Open-World Airport + Smooth Camera Zoom-IN (0.36 -> 0.72 / 1.0)!
        af.worldMapAlpha = u <= 0.30 ? Math.max(0, 1 - u / 0.30) : 0;
        game.cameraZoom = 0.36 + smoothU * ((af.targetFinalZoom || 0.72) - 0.36);

        if (u < 0.52) {
          // Final glide descent onto runway threshold + gentle landing flare right before wheel contact!
          const aU = u / 0.52;
          af.x = af.approachStartX + (af.touchdownX - af.approachStartX) * aU;
          af.z = af.landZ;
          af.altY = Math.max(0, 250 * Math.pow(1 - aU, 1.45));
          af.pitch = aU > 0.78 ? 0.08 : -0.04;
          af.engineThrust = false;
        } else {
          // TOUCHDOWN + Reverse-Thrust Deceleration Rollout!
          if (!af.touchdownPlayed) {
            af.touchdownPlayed = true;
            af.touchdownFlash = 1.0;
            if (audio.sfxPlaneTouchdown) audio.sfxPlaneTouchdown();
          }
          const rU = (u - 0.52) / 0.48;
          const decel = 1 - Math.pow(1 - rU, 2.2);
          af.x = af.touchdownX + (af.stopX - af.touchdownX) * decel;
          af.z = af.landZ;
          af.altY = 0;
          af.pitch = 0;
          af.engineThrust = rU < 0.55;
          af.touchdownFlash = Math.max(0, (af.touchdownFlash || 0) - 0.045);
        }
        p.x = af.x;
        p.z = af.z;
        p.hiddenInTram = true;
        game.isoCamX += (af.x - game.isoCamX) * 0.16;
        game.isoCamZ += (af.z - 28 - game.isoCamZ) * 0.16;
        game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));

        if (af.phaseTick >= af.landTicks) {
          finishOpenWorldAirFlight(af, false);
          return;
        }
      }

      if (game.bannerTimer > 0) game.bannerTimer--;
      if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.045);
      for (let i = game.floatTexts.length - 1; i >= 0; i--) {
        game.floatTexts[i].y += game.floatTexts[i].vy;
        if (--game.floatTexts[i].timer <= 0) game.floatTexts.splice(i, 1);
      }
      return;
    }

    // 🚁 LIVE 3D REGA 1414 SWISS AIR-RESCUE HELICOPTER FLIGHT UPDATE (SOARING OVER SWISS ALPS & LAKES!)
    if (game.openWorldMode && game.openWorldRegaFlight) {
      const rf = game.openWorldRegaFlight;
      if (updateOpenWorldTrams && Array.isArray(game.openWorldTrams)) {
        updateOpenWorldTrams(game.openWorldTrams, p, audio, null, game.enemies, game.summons, game.civVehicles);
      }
      if (justPressed["Space"]) {
        rf.x = rf.targetX;
        rf.z = rf.targetZ;
        rf.traveledDist = rf.routeDist;
        rf.altY = 0;
        rf.arrived = true;
      } else {
        const rem = Math.hypot(rf.targetX - rf.x, rf.targetZ - rf.z);
        const cruiseSpd = rf.routeDist > 6000 ? 25.0 : 18.5;
        if (rem <= cruiseSpd + 2) {
          rf.x = rf.targetX;
          rf.z = rf.targetZ;
          rf.traveledDist = rf.routeDist;
          rf.altY = 0;
          rf.arrived = true;
        } else {
          rf.x += rf.headingX * cruiseSpd;
          rf.z += rf.headingZ * cruiseSpd;
          rf.traveledDist = Math.min(rf.routeDist, (rf.traveledDist || 0) + cruiseSpd);
          const prog = rf.traveledDist / Math.max(1, rf.routeDist);
          const climb = Math.min(1, prog / 0.14);
          const descend = Math.min(1, (1 - prog) / 0.16);
          const altEnv = Math.min(climb, descend);
          const smoothAlt = altEnv * altEnv * (3 - 2 * altEnv);
          rf.altY = smoothAlt * 185;
        }
      }
      p.x = rf.x;
      p.z = rf.z;
      p.y = 0;
      p.hiddenInTram = true;
      const progZ = rf.traveledDist / Math.max(1, rf.routeDist);
      const zoomEnv = Math.min(1, Math.min(progZ / 0.15, (1 - progZ) / 0.18));
      const easedZ = zoomEnv * zoomEnv * (3 - 2 * zoomEnv);
      const targetZ = 1.0 - easedZ * (1.0 - (rf.targetCruiseZoom || 0.44));
      game.cameraZoom = rf.arrived ? 1.0 : (game.cameraZoom || 1.0) + (targetZ - (game.cameraZoom || 1.0)) * 0.095;
      const leadX = rf.headingX * 160 * easedZ;
      const leadZ = rf.headingZ * 125 * easedZ;
      game.isoCamX += (rf.x + leadX - game.isoCamX) * 0.18;
      game.isoCamZ += (rf.z + leadZ - game.isoCamZ) * 0.18;
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));

      // Live city discovery while flying overhead!
      if (getExactCityCellAt) {
        const flyDist = getExactCityCellAt(rf.x, rf.z);
        if (flyDist && flyDist.zoneId !== game.zoneIndex) {
          const rz = ZONES[flyDist.zoneId];
          if (rz) {
            game.zoneIndex = flyDist.zoneId;
            game.activeZoneObj = rz;
            game.visitedCities.add(rz.city);
            if (!game.visitedZones) game.visitedZones = new Set();
            game.visitedZones.add(flyDist.zoneId);
          }
        }
      }

      if (rf.arrived) {
        if (rf.fareToBill > 0) p.chf = Math.max(0, p.chf - rf.fareToBill);
        const destZ = ZONES[rf.targetZoneId];
        p.hiddenInTram = false;
        p.x = rf.targetX;
        p.z = rf.targetZ;
        game.isoCamX = rf.targetX;
        game.isoCamZ = rf.targetZ;
        game.cameraZoom = 1.0;
        game.openWorldRegaFlight = null;
        if (destZ) {
          game.zoneIndex = destZ.id;
          game.activeZoneObj = destZ;
          game.visitedCities.add(destZ.city);
          if (!game.visitedZones) game.visitedZones = new Set();
          game.visitedZones.add(destZ.id);
          const dName = getZoneShortName ? getZoneShortName(destZ) : destZ.shortName;
          addFloatText(
            locText({
              en: `🚁 REGA 1414 LANDED AT ${dName} • ${destZ.city}`,
              de: `🚁 REGA 1414 GELANDET IN ${dName} • ${destZ.city}`,
              zh: `🚁 瑞士瑞嘉 1414 已安全降落 ${dName} • ${destZ.city}`
            }),
            VIEW_W / 2,
            166,
            "#4ade80"
          );
          if (audio && audio.speakZoneArrival) audio.speakZoneArrival(destZ);
          const destD = getDistrictByZoneId && getDistrictByZoneId(destZ.id);
          if (destD) spawnOpenWorldDistrictEnemies(destD);
        }
        if (rf.finalSpecialZoneId !== null && rf.finalSpecialZoneId !== undefined) {
          enterOrExitSpecialArenaSmoothly(rf.finalSpecialZoneId);
        }
        return;
      }

      if (game.bannerTimer > 0) game.bannerTimer--;
      if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.045);
      for (let i = game.floatTexts.length - 1; i >= 0; i--) {
        game.floatTexts[i].y += game.floatTexts[i].vy;
        if (--game.floatTexts[i].timer <= 0) game.floatTexts.splice(i, 1);
      }
      return;
    }

    // LIVE INTERACTIVE 3D SKI RESORT GONDOLA (TITLIS ROTAIR) & 4-SEAT OPEN-AIR SKI CHAIRLIFT (ICE FLYER)!
    if (game.activeSkiLiftRide) {
      const ride = game.activeSkiLiftRide;
      const totalSpan = Math.max(1, Math.abs(ride.toX - ride.fromX));
      p.hiddenInTram = true;
      p.x += ride.dir * ride.speed;
      const done = ride.dir > 0 ? p.x >= ride.toX : p.x <= ride.toX;
      ride.progress = Math.max(0, Math.min(1, Math.abs(p.x - ride.fromX) / totalSpan));
      p.z = ride.cableZ;
      p.y = getSkiCableHeightAt ? getSkiCableHeightAt(ride.kind, p.x) : 140;
      game.isoCamX += (p.x - game.isoCamX) * 0.16;
      game.isoCamZ += (520 - game.isoCamZ) * 0.12;
      game.camX = Math.max(0, Math.min((zone.width || 3400) - VIEW_W, p.x - VIEW_W * 0.5));
      game.cameraZoom += (0.78 - (game.cameraZoom || 0.86)) * 0.08;
      if (justPressed["Space"]) {
        dismountSkiResortLift(ride.kind === "chairlift");
        return;
      }
      if (done) {
        dismountSkiResortLift(false);
        return;
      }
      if (game.bannerTimer > 0) game.bannerTimer--;
      if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.045);
      for (let i = game.floatTexts.length - 1; i >= 0; i--) {
        game.floatTexts[i].y += game.floatTexts[i].vy;
        if (--game.floatTexts[i].timer <= 0) game.floatTexts.splice(i, 1);
      }
      return;
    }

    // Giant Slalom Race Gate Carving Bonuses inside the 3D Alpine Ski Resort (Zone 8)!
    if (zone && zone.isSkiZone && SKI_RESORT_LAYOUT && Array.isArray(SKI_RESORT_LAYOUT.slalomGates)) {
      if ((game.slalomResetTimer || 0) > 0) {
        game.slalomResetTimer--;
        if (game.slalomResetTimer === 0) game.slalomCleared = {};
      }
      if (!game.slalomCleared) game.slalomCleared = {};
      for (const sg of SKI_RESORT_LAYOUT.slalomGates) {
        if (game.slalomCleared[sg.id]) continue;
        if (Math.abs(p.x - sg.x) <= 28 && Math.abs(p.z - sg.z) <= 46 && p.y <= 34) {
          game.slalomCleared[sg.id] = true;
          p.chf += 10;
          if (audio.sfxCoin) audio.sfxCoin();
          addFloatText(`⛷️ SLALOM GATE! +${fmtCash(10, zone)}`, VIEW_W / 2, 186, "#fde047");
          const clearedCnt = Object.keys(game.slalomCleared).length;
          if (clearedCnt >= SKI_RESORT_LAYOUT.slalomGates.length) {
            p.chf += 50;
            if (audio.sfxMissionComplete) audio.sfxMissionComplete();
            addFloatText(`🏆 ALL 6 GIANT SLALOM GATES! +${fmtCash(50, zone)} BONUS!`, VIEW_W / 2, 154, "#4ade80");
            game.slalomResetTimer = 240;
          }
        }
      }
    }

    // Tick Peaceful Harmless Swiss Pedestrians (Streets, Parks & Lakes — 100% Invulnerable!) & Harmless Swiss Civilian Traffic!
    if (game.openWorldMode && syncAndUpdateOpenWorldPedestrians) {
      syncAndUpdateOpenWorldPedestrians(game.pedestrians, ZONES, p, performance.now());
    }
    if (game.openWorldMode && syncAndUpdateOpenWorldTraffic) {
      syncAndUpdateOpenWorldTraffic(game.civVehicles, ZONES, p, game.openWorldTrams, game.pedestrians, game.enemies, game.summons, performance.now());
    }
    if (game.openWorldMode && window.ZCR && window.ZCR.WebAAAGTA && window.ZCR.WebAAAGTA.tickGTASystems) {
      window.ZCR.WebAAAGTA.tickGTASystems(game, window.ZCR, audio, performance.now());
    }
    if (!game.openWorldMode && Array.isArray(game.pedestrians) && game.pedestrians.length > 0) {
      for (const pd of game.pedestrians) {
        if (pd.pauseTimer > 0) {
          pd.pauseTimer--;
          pd.vx = 0;
          continue;
        }
        const spd = pd.speed || 0.78;
        if (pd.facing >= 0) {
          pd.vx = spd;
          pd.x += spd;
          if (pd.x >= pd.maxX) { pd.x = pd.maxX; pd.facing = -1; pd.pauseTimer = 36; }
        } else {
          pd.vx = -spd;
          pd.x -= spd;
          if (pd.x <= pd.minX) { pd.x = pd.minX; pd.facing = 1; pd.pauseTimer = 36; }
        }
      }
    }

    // Check Live Self-Drive Rental GPS Arrival (Mobility Car / PubliBike / E-Scooter!)
    if (game.openWorldMode && game.selfDriveNav) {
      const nav = game.selfDriveNav;
      const dNav = Math.hypot(p.x - nav.targetX, p.z - nav.targetZ);
      if (dNav <= 265 || (game.zoneIndex === nav.targetZoneId && dNav <= 460)) {
        const destName = nav.destName || "SWITZERLAND";
        game.selfDriveNav = null;
        if (audio.sfxMissionComplete) audio.sfxMissionComplete();
        else audio.sfxCoin();
        addFloatText(
          locText({
            en: `🏁 ARRIVED AT ${destName}! ([G] PARK RENTAL)`,
            de: `🏁 IN ${destName} ANGEKOMMEN! ([G] PARKEN)`,
            zh: `🏁 已自驾抵达 ${destName}！（按 [G] 停放车辆）`
          }),
          VIEW_W / 2,
          166,
          "#4ade80"
        );
      }
    }

    // Tick Live Open-World 3D Street Fleet & Segregated SBB Rail (with Pedestrian Braking + Vehicle Anti-Collision!)
    if (game.openWorldMode && updateOpenWorldTrams && Array.isArray(game.openWorldTrams)) {
      updateOpenWorldTrams(game.openWorldTrams, p, audio, game.openWorldExpressRide, game.enemies, game.summons, game.civVehicles);
      if (p.ridingTramId) {
        const activeTram = game.openWorldTrams.find((t) => t.id === p.ridingTramId);
        if (!activeTram) {
          dismountOpenWorldTram(true);
        } else {
          p.x = activeTram.x;
          p.z = activeTram.z;
          p.y = 0;
          p.vx = 0;
          p.vz = 0;
          p.vy = 0;
          const ridingEbike = activeTram.kind === "ebike";
          p.facing = activeTram.dir >= 0 ? 1 : -1;
          p.state = ridingEbike ? "walk" : "idle";
          p.hiddenInTram = !ridingEbike;
          const er = game.openWorldExpressRide;
          let camLeadX = 0;
          let camLeadZ = 0;
          if (er && er.isScenicLongRail) {
            const totalD = Math.max(1, er.routeDist || 1);
            const travD = Math.max(0, er.traveledDist || 0);
            const remD = Math.max(0, totalD - travD);
            const rampOut = Math.min(1, travD / 620);
            const rampIn = Math.min(1, remD / 840);
            const blend = Math.max(0, Math.min(1, Math.min(rampOut, rampIn)));
            const eased = blend * blend * (3 - 2 * blend);
            const targetZoom = 1.0 - eased * (1.0 - (er.targetCruiseZoom || 0.44));
            game.cameraZoom = (game.cameraZoom || 1.0) + (targetZoom - (game.cameraZoom || 1.0)) * 0.085;
            camLeadX = activeTram.axis === "x" ? activeTram.dir * 165 * eased : 0;
            camLeadZ = activeTram.axis === "z" ? activeTram.dir * 125 * eased : 0;
          } else {
            const curZ = typeof game.cameraZoom === "number" ? game.cameraZoom : 1.0;
            game.cameraZoom = Math.abs(1.0 - curZ) < 0.004 ? 1.0 : curZ + (1.0 - curZ) * 0.14;
          }
          game.isoCamX += (activeTram.x + camLeadX - game.isoCamX) * 0.18;
          game.isoCamZ += (activeTram.z + camLeadZ - game.isoCamZ) * 0.18;
          game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));

          // Seamless live city updates as the vehicle enters real Swiss cities along the corridor!
          if (getExactCityCellAt || getDistrictAt) {
            const rideDist = getExactCityCellAt ? getExactCityCellAt(p.x, p.z) : getDistrictAt(p.x, p.z);
            if (rideDist && rideDist.zoneId !== game.zoneIndex) {
              const rz = ZONES[rideDist.zoneId];
              if (rz) {
                game.zoneIndex = rideDist.zoneId;
                game.activeZoneObj = rz;
                game.visitedCities.add(rz.city);
                if (!game.visitedZones) game.visitedZones = new Set();
                game.visitedZones.add(rideDist.zoneId);
                game.bannerTimer = 90;
                const sName = getZoneShortName ? getZoneShortName(rz) : rz.shortName;
                const vEmoji = activeTram.kind === "train" ? "🚆" : activeTram.kind === "bus" ? "🚌" : activeTram.kind === "car" ? "🚗" : activeTram.kind === "ebike" ? "🚲" : "🚋";
                addFloatText(`${vEmoji} ${sName} • ${rz.city}`, VIEW_W / 2, 162, "#7dd3fc");
              }
            }
          }

          // [Space] fast-forwards an active chartered street-tram trip straight to the destination stop!
          if (game.openWorldExpressRide && justPressed["Space"]) {
            activeTram.x = game.openWorldExpressRide.targetX;
            activeTram.z = game.openWorldExpressRide.targetZ;
            p.x = activeTram.x;
            p.z = activeTram.z;
            game.isoCamX = activeTram.x;
            game.isoCamZ = activeTram.z;
            game.cameraZoom = 1.0;
            game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, activeTram.x - VIEW_W * 0.5));
            game.openWorldExpressRide.arrived = true;
          }

          // Arrived at chartered destination -> auto-step onto destination plaza cleanly!
          if (game.openWorldExpressRide && game.openWorldExpressRide.arrived) {
            const rideInfo = game.openWorldExpressRide;
            game.cameraZoom = 1.0;
            if (rideInfo.fareToBill > 0) {
              p.chf = Math.max(0, p.chf - rideInfo.fareToBill);
            }
            const destZ = ZONES[rideInfo.targetZoneId];
            dismountOpenWorldTram(true);
            if (destZ) {
              game.zoneIndex = destZ.id;
              game.activeZoneObj = destZ;
              game.visitedCities.add(destZ.city);
              if (!game.visitedZones) game.visitedZones = new Set();
              game.visitedZones.add(destZ.id);
              const dName =
                (rideInfo.targetSubDistrict && rideInfo.targetSubDistrict.shortLabel) ||
                (getZoneShortName ? getZoneShortName(destZ) : destZ.shortName);
              addFloatText(
                locText({
                  en: `✅ ARRIVED AT ${dName} • ${destZ.city}`,
                  de: `✅ ANGEKOMMEN IN ${dName} • ${destZ.city}`,
                  zh: `✅ 已抵达 ${dName} • ${destZ.city}`
                }),
                VIEW_W / 2,
                166,
                "#4ade80"
              );
              if (audio && audio.speakZoneArrival) audio.speakZoneArrival(destZ);
              audio.playMusic(getZoneLocalMusic(destZ));
              const destD = rideInfo.targetDist || (getDistrictByZoneId && getDistrictByZoneId(destZ.id));
              if (destD) {
                game.currentSubDistrictKey = getOpenWorldDistrictKey(destD);
                game.verticalPortals = buildOpenWorldSidewalkPortals(destD, destZ);
                spawnOpenWorldDistrictEnemies(destD);
              }
            }
            if (rideInfo.finalSpecialZoneId !== null && rideInfo.finalSpecialZoneId !== undefined) {
              enterOrExitSpecialArenaSmoothly(rideInfo.finalSpecialZoneId);
            }
            return;
          }

          // Press [E] or [Enter] to hop off street vehicles (SBB Trains refuse mid-track jump-off!)
          if (justPressed["KeyE"] || justPressed["Enter"]) {
            if (dismountOpenWorldTram(false)) return;
          }

          if (game.bannerTimer > 0) game.bannerTimer--;
          if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.045);
          for (let i = game.floatTexts.length - 1; i >= 0; i--) {
            game.floatTexts[i].y += game.floatTexts[i].vy;
            if (--game.floatTexts[i].timer <= 0) game.floatTexts.splice(i, 1);
          }
          return;
        }
      }
    }

    // Smooth interactive player zoom + panoramic wide-angle camera zoom inside giant Open-Air Airports (0.72) AND all 10 Open-World Special Arenas!
    if (typeof game.userZoomTarget === "number") {
      const uz = typeof game.userZoom === "number" ? game.userZoom : 1.0;
      game.userZoom = Math.abs(game.userZoomTarget - uz) < 0.002 ? game.userZoomTarget : uz + (game.userZoomTarget - uz) * 0.16;
    }
    if ((game.zoomHudFlash || 0) > 0) game.zoomHudFlash--;

    if (!p.ridingTramId && !game.openWorldRegaFlight && !game.openWorldAirFlight && !game.openWorldRailTrip && !game.activeSkiLiftRide && typeof game.cameraZoom === "number") {
      let baseZoom = 1.0;
      if (isSpecialArenaOpenWorld()) {
        const ac = getSpecialArenaConfig ? getSpecialArenaConfig() : null;
        if (ac) {
          baseZoom = p.inFighterJet || p.isParagliding ? (ac.zoomAir || 0.74) : (ac.zoomGround || 0.88);
        }
      } else if (game.openWorldMode) {
        const curCellZ = getExactCityCellAt ? getExactCityCellAt(p.x, p.z) : null;
        if (curCellZ && isAirportDistrictCell && isAirportDistrictCell(curCellZ, ZONES[curCellZ.zoneId])) {
          baseZoom = 0.72;
        } else if (!curCellZ && getAirportAirfieldExpansion) {
          const pC = Math.floor(p.x / 1280);
          const pR = Math.floor(p.z / 1040);
          if (getAirportAirfieldExpansion(pC, pR, ZONES)) baseZoom = 0.72;
        }
      }
      const userMul = typeof game.userZoom === "number" ? game.userZoom : 1.0;
      const desiredZoom = Math.max(0.38, Math.min(1.85, baseZoom * userMul));
      if (game.cameraZoom !== desiredZoom) {
        game.cameraZoom =
          Math.abs(desiredZoom - game.cameraZoom) < 0.003
            ? desiredZoom
            : game.cameraZoom + (desiredZoom - game.cameraZoom) * 0.16;
      }
    }

    // Live Branching RPG Mission / Work Shift Countdown Timer (Timeout triggers FAILURE & Story Branch!)
    if (game.rpg && game.rpg.activeContract) {
      game.rpg.activeContract.timerTicks--;
      if (game.rpg.activeContract.timerTicks <= 0) {
        resolveActiveRpgMission(false, "timeout");
      }
    }

    if (game.bannerTimer > 0) game.bannerTimer--;
    if (game.fountainCooldown > 0) game.fountainCooldown--;
    if (game.warnCooldown > 0) game.warnCooldown--;
    if (game.transitionAlpha > 0) game.transitionAlpha = Math.max(0, game.transitionAlpha - 0.045);
    if (p.comboWindowTimer > 0) p.comboWindowTimer--;
    if (p.dropThroughTimer > 0) p.dropThroughTimer--;
    if ((p.vPortalCooldown || 0) > 0) p.vPortalCooldown--;
    if (p.tankRecoil > 0) p.tankRecoil--;
    if (p.tankCannonCd > 0) p.tankCannonCd--;
    if (p.tankMgCd > 0) p.tankMgCd--;

    // Smoothly animate opened Gotthard Bunker Hydraulic Blast Doors & Tank Turret Pitch!
    if (zone.isBunkerZone && game.story && game.story.specialOps && game.story.specialOps.bunker) {
      const bOp = game.story.specialOps.bunker;
      if (!game.bunkerGateAnims) game.bunkerGateAnims = { gate1: 0, gate2: 0 };
      if (bOp.gate1Open && game.bunkerGateAnims.gate1 < 1) {
        game.bunkerGateAnims.gate1 = Math.min(1, game.bunkerGateAnims.gate1 + 0.045);
      }
      if (bOp.gate2Open && game.bunkerGateAnims.gate2 < 1) {
        game.bunkerGateAnims.gate2 = Math.min(1, game.bunkerGateAnims.gate2 + 0.045);
      }
    }
    if (p.inTank && game.mouse && game.mouse.active) {
      const mWorldX = game.mouse.screenX + game.camX;
      const dxM = (mWorldX - p.x) * (p.facing || 1);
      const dyM = game.mouse.screenY - (p.z - 55);
      if (dxM > 15) {
        const tgtP = Math.max(-0.42, Math.min(0.18, Math.atan2(dyM, Math.max(50, dxM))));
        p.tankBarrelPitch = (p.tankBarrelPitch || 0) + (tgtP - (p.tankBarrelPitch || 0)) * 0.25;
      }
    }

    // Advance Dynamic Day/Evening/Night Clock (~1 in-game minute every 7 ticks) & Periodic Weather Shift!
    game.clockTick = (game.clockTick || 0) + 1;
    if (game.clockTick >= 7) {
      game.clockTick = 0;
      advanceWorldMinutes(1, true);
    }
    if (game.weatherTimer > 0) {
      game.weatherTimer--;
      if (game.weatherTimer === 0 && zone.theme !== "hallenbad" && zone.theme !== "prime_interior") {
        game.weather = rollZoneWeather ? rollZoneWeather(zone) : "sunny";
        game.weatherTimer = 2100 + Math.floor(Math.random() * 900);
      }
    }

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
    if (p.immolationTimer > 0) {
      p.immolationTimer--;
      if (p.immolationTimer % 28 === 0) {
        const immDmg = 16 + p.level * 4;
        for (const e of game.enemies) {
          if (e.state !== "ko" && Math.abs(e.x - p.x) <= 155 && Math.abs(e.z - p.z) <= 85) {
            damageEnemy(e, computePlayerScaledDamage(immDmg, e), Math.sign(e.x - p.x || 1) * 6, false);
          }
        }
      }
    }

    if (p.ultTimer > 0) {
      p.ultTimer--;
      // Periodic AoE / Heal pulses for Sustained Mythic Ultimates!
      if (p.ultTimer % 28 === 0) {
        const uk = p.ultKind;
        const pulseDmg = 18 + p.level * 5;
        if (uk === "ult_bladestorm") {
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 155 && Math.abs(e.z - p.z) <= 85) {
              damageEnemy(e, computePlayerScaledDamage(pulseDmg, e), Math.sign(e.x - p.x || 1) * 7, false);
            }
          }
        } else if (uk === "ult_starfall" || uk === "ult_archmage" || uk === "ult_earthquake") {
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - p.x) <= 520) {
              if (uk === "ult_starfall" || uk === "ult_archmage") {
                game.spellBeams.push({
                  x1: e.x - 28,
                  y1: 42,
                  x2: e.x,
                  y2: e.z - (e.y || 0) - 34,
                  color: uk === "ult_starfall" ? "#e0f2fe" : "#38bdf8",
                  timer: 14
                });
              }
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
              if (uk === "ult_voodoo") {
                game.spellBeams.push({
                  x1: p.x,
                  y1: p.z - (p.y || 0) - 48,
                  x2: e.x,
                  y2: e.z - (e.y || 0) - 38,
                  color: "#a855f7",
                  timer: 12
                });
              }
              damageEnemy(e, computePlayerScaledDamage(pulseDmg * 0.85, e), 0, false);
            }
          }
          if (uk === "ult_locust") p.hp = Math.min(p.maxHp, p.hp + 6 + bites * 5);
        } else if (uk === "ult_tranquility" || uk === "ult_resurrection") {
          p.hp = Math.min(p.maxHp, p.hp + 14);
          addHitSparks(p.x - game.camX, p.z - 64, uk === "ult_resurrection" ? "#fde047" : "#4ade80", 6);
          if (uk === "ult_resurrection") {
            for (const e of game.enemies) {
              if (e.state !== "ko" && Math.abs(e.x - p.x) <= 380) {
                game.spellZones.push({ id: uidCounter++, kind: "holy_pillar", x: e.x, z: e.z, radius: 55, damage: 0, timer: 18, tickCd: 999 });
                damageEnemy(e, computePlayerScaledDamage(pulseDmg * 0.85, e), 0, false);
              }
            }
          }
        }
      }
      if (p.ultTimer === 0) p.ultKind = null;
    }

    // Brilliance Aura (3.2x), Aargau Hydro-Core (2.6x) & Unholy Aura (Automatic HP Regen)!
    const mpRegenRate = hasUnlockedPassive(p, "brilliance") ? 3.2 : hasUnlockedPassive(p, "hydro_core") ? 2.6 : 1;
    p.mpRegenTick = (p.mpRegenTick || 0) + mpRegenRate;
    if (p.mpRegenTick >= 70) {
      p.mpRegenTick = 0;
      p.mp = Math.min(p.maxMp, p.mp + 1);
    }
    if (hasUnlockedPassive(p, "unholy")) {
      p.hpRegenTick = (p.hpRegenTick || 0) + 1;
      if (p.hpRegenTick >= 80) {
        p.hpRegenTick = 0;
        p.hp = Math.min(p.maxHp, p.hp + 2);
      }
    }
    // Aargau Three-Star Orbiting Shield & Thurgau Orchard Haste Timers!
    if ((p.orchardHasteTimer || 0) > 0) p.orchardHasteTimer--;
    if ((p.starlightShieldTimer || 0) > 0) {
      p.starlightShieldTimer--;
      if (p.starlightShieldTimer % 28 === 0) {
        for (const e of game.enemies) {
          if (e.state !== "ko" && Math.hypot(e.x - p.x, (e.z - p.z) * 1.25) <= 125) {
            damageEnemy(e, computePlayerScaledDamage(14 + p.level * 3, e), Math.sign(e.x - p.x || 1) * 5, false);
          }
        }
      }
    }

    // Tick Player CC Timers (from Enemy Hero Skills & Bad-Luck Mystery Boxes!) & Cleanse on Shield/Blink/Ult
    if (p.ccImmuneTimer > 0) p.ccImmuneTimer--;
    if (p.invulnShieldTimer > 0 || p.evasionBuffTimer > 0 || p.ultTimer > 0 || p.demonTimer > 0 || (p.inTank && (p.tankHp || 0) > 0)) {
      p.stunTimer = 0;
      p.dizzyTimer = 0;
      p.poisonTimer = 0;
      p.rootTimer = 0;
      p.slowTimer = 0;
    } else {
      const mashBreak =
        (p.stunTimer > 0 || p.rootTimer > 0 || p.dizzyTimer > 0) &&
        (justPressed["Space"] ||
          justPressed["KeyJ"] ||
          justPressed["KeyK"] ||
          justPressed["KeyA"] ||
          justPressed["KeyD"] ||
          justPressed["ArrowLeft"] ||
          justPressed["ArrowRight"]);
      if (mashBreak) {
        const hadLock = p.stunTimer > 0 || p.rootTimer > 0;
        p.stunTimer = Math.max(0, (p.stunTimer || 0) - 14);
        p.rootTimer = Math.max(0, (p.rootTimer || 0) - 14);
        p.dizzyTimer = Math.max(0, (p.dizzyTimer || 0) - 14);
        if (hadLock && p.stunTimer === 0 && p.rootTimer === 0) {
          addHitSparks(p.x - game.camX, p.z - (p.y || 0) - 48, "#fde047", 8);
          addFloatText("⚡ SHAKE FREE!", p.x - game.camX, p.z - (p.y || 0) - 96, "#4ade80");
        }
      }
      if (p.stunTimer > 0) p.stunTimer--;
      if (p.dizzyTimer > 0) p.dizzyTimer--;
      if (p.rootTimer > 0) p.rootTimer--;
      if (p.slowTimer > 0) p.slowTimer--;
      if (p.poisonTimer > 0) {
        p.poisonTimer--;
        p.poisonDotTick = (p.poisonDotTick || 55) - 1;
        if (p.poisonDotTick <= 0) {
          p.poisonDotTick = 55;
          if (p.inRobot && (p.robotHp || 0) > 0) {
            // Sealed Swiss Robotics Cockpit protects pilot's biological HP from poison!
            p.poisonTimer = 0;
          } else if (p.hp > 1) {
            p.hp = Math.max(1, p.hp - 2);
            addFloatText("-2 ☠", p.x - game.camX, p.z - p.y - 78, "#4ade80");
          }
        }
      }
    }

    // 10-SECOND (600-TICK) HERO RESURRECTION CEREMONY PROGRESSION (Blocks skills, modals & movement until reborn)!
    if ((p.resurrectTimer || 0) > 0) {
      game.skillTarget = null;
      p.resurrectTimer--;
      const maxT = p.resurrectMaxTimer || 600;
      const progress = Math.max(0, Math.min(1, 1 - p.resurrectTimer / maxT));
      const baseFloor = p.supportY || 0;

      // Live HP & MP recharge across the 10-second Altar ritual
      p.hp = Math.max(1, Math.min(p.maxHp, Math.round(p.maxHp * progress)));
      p.mp = Math.min(p.maxMp, Math.round(p.maxMp * progress));
      p.vx = 0;
      p.vz = 0;
      p.vy = 0;

      // 3-Stage Choreography: Fallen (0-3s) -> Celestial Levitation (3-8.2s) -> Heroic Rebirth Landing (8.2-10s)
      if (progress < 0.30) {
        p.state = "down";
        p.y = baseFloor;
      } else if (progress < 0.82) {
        p.state = "idle";
        const lift = Math.sin(((progress - 0.30) / 0.52) * Math.PI);
        p.y = baseFloor + Math.round(lift * 46);
      } else {
        p.state = progress > 0.90 ? "punch" : "idle";
        p.y = baseFloor + Math.max(0, Math.round((1 - (progress - 0.82) / 0.18) * 14));
      }

      if (p.resurrectTimer > 0 && p.resurrectTimer % 90 === 0) {
        if (audio.sfxResurrectPulse) audio.sfxResurrectPulse(Math.floor(progress * 6));
        addHitSparks(p.x - game.camX, p.z - p.y - 36, "#fde047", 10);
      }

      // Keep enemies respectfully outside the Altar sanctuary while resurrecting
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        e.facing = p.x >= e.x ? 1 : -1;
        const dx = e.x - p.x;
        if (Math.abs(dx) < 165) {
          e.x = Math.max(65, Math.min(getWorldMaxX(zone), e.x + (dx >= 0 ? 1 : -1) * 2.5));
          e.state = "walk";
        } else {
          e.state = "idle";
        }
      }

      for (let wi = game.groundWaves.length - 1; wi >= 0; wi--) {
        const gw = game.groundWaves[wi];
        gw.life--;
        gw.radius += (gw.maxRadius - 18) / gw.maxLife;
        if (gw.life <= 0) game.groundWaves.splice(wi, 1);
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

      // Ceremony Complete at 10.0s -> Full 100% HP/MP + Golden Rebirth Shockwave!
      if (p.resurrectTimer === 0) {
        p.hp = p.maxHp;
        p.mp = p.maxMp;
        p.y = baseFloor;
        p.state = "idle";
        p.invulnTimer = 150;
        p.invulnShieldTimer = Math.max(p.invulnShieldTimer || 0, 120);
        if (audio.sfxResurrectComplete) audio.sfxResurrectComplete();
        else audio.sfxMetamorphosis();
        triggerImpact(2, 10, 5);
        game.groundWaves.push({ x: p.x, z: p.z, radius: 22, maxRadius: 235, life: 24, maxLife: 24, isPlayerWave: true });
        addHitSparks(p.x - game.camX, p.z - p.y - 48, "#fde047", 24);
        addFloatText(t("resurrectCompleteToast"), p.x - game.camX, p.z - p.y - 84, "#4ade80");
        for (const e of game.enemies) {
          if (e.state !== "ko" && Math.abs(e.x - p.x) <= 235) {
            const kDir = e.x >= p.x ? 1 : -1;
            e.vx = kDir * 10;
            e.stunTimer = Math.max(e.stunTimer || 0, 75);
          }
        }
      }
      return;
    }

    // Cast / Aim Mythic Hero Abilities [1..4] (Left-Click on map confirms targeted skills; [ESC / RMB] cancels)!
    if (game.skillTarget && justPressed["Escape"]) {
      cancelSkillTargeting(true);
      return;
    }
    if (justPressed["Digit1"]) triggerSkillSlot(0);
    if (justPressed["Digit2"]) triggerSkillSlot(1);
    if (justPressed["Digit3"]) triggerSkillSlot(2);
    if (justPressed["Digit4"]) triggerSkillSlot(3);

    if (justPressed["KeyB"] || justPressed["KeyN"]) {
      toggleOverlayModal("dossier");
      return;
    }

    if (justPressed["KeyC"]) {
      toggleOverlayModal("cantons");
      return;
    }

    if (justPressed["Tab"] || justPressed["KeyI"]) {
      toggleOverlayModal("stats");
      return;
    }

    // Travel is ONLY possible by physically walking to a Station / Stop / Helipad and pressing [E]!
    if (justPressed["KeyT"]) {
      audio.sfxError();
      addBubble(t("needEnterStation"), p, 95);
      return;
    }

    // [ / ] / \ Shortcuts: Orbit & Reset 3D Camera Angle smoothly!
    if (isThree3DActive() && ThreeEngine) {
      if (keys["BracketLeft"]) ThreeEngine.orbitBy(-0.04, 0);
      if (keys["BracketRight"]) ThreeEngine.orbitBy(0.04, 0);
      if (justPressed["Backslash"]) ThreeEngine.resetOrbit();
    }
    // [F] Shortcut: Enter / Exit Piloted Zürich Robot!
    if (justPressed["KeyF"]) {
      toggleEnterExitRobot();
    }
    // [Y] Shortcut: Cycle / Wear / Take Off Swiss Watch (+14% to +38% Move Speed)!
    if (justPressed["KeyY"]) {
      toggleOrCycleSwissWatch();
    }
    // [V] Shortcut: Rent / Switch PubliBike or Swiss E-Scooter at Dock (or Leave away from Dock)!
    if (justPressed["KeyV"]) {
      toggleStreetMicromobility();
    }
    // [G] Shortcut: Immediately Leave / Re-Mount PubliBike or Swiss E-Scooter Anywhere!
    if (justPressed["KeyG"]) {
      toggleLeaveEnterMicroRide();
    }
    // [P] Shortcut: Mount / Unmount Swiss Paraglider Wing Anywhere (persists on streets)!
    if (justPressed["KeyP"]) {
      toggleParaglideMount();
    }
    // [H] / [O] Shortcut: Mount / Switch / Unmount Hydro-Flyboard & Swiss Swimsuit (persists on streets)!
    if (justPressed["KeyH"]) {
      toggleWaterGearMount(null);
    } else if (justPressed["KeyO"]) {
      toggleWaterGearMount("swim");
    }
    if (p.microRide && p.microTimer > 0) {
      p.microTimer--;
      if (p.microTimer <= 0 || p.inWater || p.inRobot || p.inFighterJet) {
        p.microRide = null;
        p.microTimer = 0;
        p.microHp = 0;
        p.microMaxHp = 0;
        addFloatText(t("microExpiredToast"), p.x - game.camX, p.z - 108, "#fde047");
      }
    }

    if (justPressed["KeyU"]) useTakeawayBag();

    const nearNPC = findNearbyStoryNPC();
    const nearFox = findNearbyFoxtrailPost();
    const nearElev = findNearbyElevator();
    const nearDoor = findNearbyDoor();
    const nearTransit = findNearbyTransitStop();
    const nearStreetTram = findNearbyStreetTram();
    const nearMicroDock = findNearbyMicroDock();
    const nearMobilityBay = findNearbyMobilityBay();
    const nearFountain = findNearbyFountain();
    const nearLadder = findNearbyLadder();
    const nearVPortal = findNearbyVerticalPortal();
    const interactPressedEarly = Boolean(justPressed["KeyE"] || justPressed["Enter"]);

    // Interactive 3D Alpine Ski Resort Gondola & 4-Seat Ski Chairlift + Free Resort Ski Rack take top priority when standing on a boarding pad!
    const nearSkiLift = findNearbySkiLiftStation();
    if (nearSkiLift && interactPressedEarly) {
      boardSkiResortLift(nearSkiLift);
      return;
    }
    const nearSkiRack = findNearbySkiRack();
    if (nearSkiRack && interactPressedEarly) {
      p.skiGear = true;
      p.onSkis = !p.onSkis;
      if (audio.sfxCursor) audio.sfxCursor();
      addFloatText(
        p.onSkis
          ? locText({ en: "⛷️ FREE RESORT SKIS EQUIPPED! CARVE THE PISTE!", de: "⛷️ GRATIS-SKI ANGELEGT! AB AUF DIE PISTE!", zh: "⛷️ 已穿戴免费雪场双板！全速滑降！" })
          : locText({ en: "🥾 SKIS UNCLIPPED — WALKING IN SNOW BOOTS", de: "🥾 SKI ABGESCHNALLT", zh: "🥾 已卸下雪板 — 徒步模式" }),
        VIEW_W / 2,
        166,
        "#38bdf8"
      );
      return;
    }
    // Iconic Mission Peak (Zone 143) 2,517 ft Peep-Hole Summit Pole Photo Interaction [E]!
    if (zone && zone.id === 143 && interactPressedEarly && getDistrictByZoneId) {
      const mpDist = getDistrictByZoneId(143);
      if (mpDist && Math.hypot(p.x - (mpDist.ox + 138), p.z - (mpDist.oz + 280)) <= 125) {
        game.transitionAlpha = 0.55; // Bright camera shutter flash!
        p.hp = p.maxHp;
        p.mp = p.maxMp;
        if (!game.missionPeakPhotoTaken) {
          game.missionPeakPhotoTaken = true;
          p.chf += 100;
          if (audio.sfxMissionComplete) audio.sfxMissionComplete();
          addFloatText(
            locText({
              en: `📸 MISSION PEAK 2,517 FT SUMMIT PHOTO! +${fmtCash(100, zone)} & FULL HP/MP!`,
              de: `📸 MISSION PEAK GIPFELFOTO! +${fmtCash(100, zone)} & VOLLE HP/MP!`,
              zh: `📸 使命峰 2,517 英尺铁柱峰顶打卡成功！+${fmtCash(100, zone)} 且全满 HP/MP！`
            }),
            VIEW_W / 2,
            162,
            "#4ade80"
          );
        } else {
          if (audio.sfxCursor) audio.sfxCursor();
          addFloatText(
            locText({
              en: "📸 MISSION PEAK 2,517 FT SUMMIT SELFIE! FULL HP/MP RESTORED!",
              de: "📸 MISSION PEAK GIPFEL-SELFIE! HP/MP VOLL!",
              zh: "📸 使命峰 2,517 英尺峰顶留影！HP/MP 已回满！"
            }),
            VIEW_W / 2,
            162,
            "#fde047"
          );
        }
        return;
      }
    }

    // Open Rooftop Treasure Chest or Ground/Platform ? Mystery Box via [E]!
    for (const ch of game.chests) {
      if (!ch.opened && Math.abs(p.x - ch.x) <= 58 && Math.abs(p.z - ch.z) <= 42 && Math.abs(p.y - (ch.y || 0)) <= 24) {
        if (justPressed["KeyE"] || justPressed["Enter"]) {
          openTreasureChest(ch);
          return;
        }
      }
    }
    for (const mb of game.mysteryBoxes) {
      if (!mb.opened && Math.hypot(p.x - mb.x, p.z - mb.z) <= 98 && Math.abs(p.y - (mb.y || 0)) <= 64) {
        if (justPressed["KeyE"] || justPressed["Enter"]) {
          triggerMysteryBox(mb);
          return;
        }
      }
    }

    // Grab Ladder with pure [W / ↑] (never accidentally glues you while walking diagonally W+A/W+D!) or [S / ↓] at top of catwalk!
    const pressingHorizontal = Boolean(keys["ArrowLeft"] || keys["KeyA"] || keys["ArrowRight"] || keys["KeyD"]);
    if (!p.onLadder && nearLadder && (p.vPortalCooldown || 0) <= 0 && p.stunTimer <= 0 && p.rootTimer <= 0) {
      const alignedWithLadder = Math.abs(p.x - nearLadder.x) <= 28;
      const wantUp =
        (keys["ArrowUp"] || keys["KeyW"]) &&
        !pressingHorizontal &&
        alignedWithLadder &&
        p.y < nearLadder.topY - 6 &&
        !nearDoor &&
        !nearTransit &&
        !nearElev &&
        !nearFox;
      const wantDown =
        nearLadder.targetLevel === undefined &&
        (keys["ArrowDown"] || keys["KeyS"]) &&
        !pressingHorizontal &&
        alignedWithLadder &&
        Math.abs(p.y - nearLadder.topY) <= 12;
      if (wantUp || wantDown) {
        p.onLadder = true;
        p.activeLadder = nearLadder;
        p.x = nearLadder.x;
        p.z = nearLadder.z;
        if (wantDown) p.y = nearLadder.topY - 4;
        p.vx = 0;
        p.vz = 0;
        p.vy = 0;
        p.state = "walk";
        audio.sfxLadderStep();
      }
    }

    // Explicit [E] / [Enter] interaction — walking UP with [W / ↑] never accidentally sucks you into shops or stations!
    const interactPressed = !p.onLadder && (justPressed["KeyE"] || justPressed["Enter"]);

    // 0a. VERTICAL SCENE PORTALS (CLIMB UP LADDER/STAIRS TO UPPER FLOOR OR DESCEND STAIRS/MANHOLE TO UNDERGROUND)!
    const doorStrictlyCloser = Boolean(
      nearDoor &&
      nearVPortal &&
      !zone.isSubScene &&
      Math.hypot(p.x - nearDoor.x, p.z - nearDoor.z) <= Math.hypot(p.x - nearVPortal.x, p.z - nearVPortal.z) + 22
    );
    if (!p.onLadder && nearVPortal && !doorStrictlyCloser && p.stunTimer <= 0 && p.rootTimer <= 0) {
      const canAutoDir = (p.vPortalCooldown || 0) <= 0;
      const centeredOnPortal = Math.abs(p.x - nearVPortal.x) <= 32 && Math.abs(p.z - nearVPortal.z) <= 22;
      const wantStairsUp =
        nearVPortal.dir === "up" &&
        nearVPortal.style === "stairs" &&
        !nearDoor &&
        !nearTransit &&
        !nearElev &&
        !nearFox &&
        (interactPressed || (canAutoDir && centeredOnPortal && (justPressed["ArrowUp"] || justPressed["KeyW"])));
      const wantLadderUpByE = nearVPortal.dir === "up" && nearVPortal.style === "ladder" && !doorStrictlyCloser && interactPressed;
      const wantGoDown =
        nearVPortal.dir === "down" &&
        !nearTransit &&
        !doorStrictlyCloser &&
        (interactPressed || (canAutoDir && centeredOnPortal && (justPressed["ArrowDown"] || justPressed["KeyS"])));
      if (wantStairsUp || wantLadderUpByE || wantGoDown) {
        startVerticalPortalTransition(nearVPortal);
        return;
      }
    }

    // 0b. 26-CANTON SWISS CONFEDERATION MISSION POST ([E]) — Street level only!
    const currCantonCode = !zone.isSubScene && getZoneCantonCode ? getZoneCantonCode(zone) : null;
    const currCantonPostX = currCantonCode && getCantonPostX ? getCantonPostX(zone) : null;
    if (currCantonCode && currCantonPostX !== null && Math.abs(p.x - currCantonPostX) <= 78 && interactPressed) {
      if (game.completedCantons.has(currCantonCode)) {
        game.mode = "cantons";
        if (btnCantons) btnCantons.classList.add("active");
        audio.sfxCursor();
        return;
      }
      const guardsNearPost = game.enemies.some(
        (e) => e.state !== "ko" && !e.inWater && Math.abs(e.x - currCantonPostX) <= 250
      );
      if (guardsNearPost) {
        audio.sfxError();
        addBubble(t("cantonPostGuardWarn", { code: currCantonCode }), p, 85);
        return;
      }
      completeCantonMission(currCantonCode);
      return;
    }

    // 0c. FREE SWISS AIR FORCE FIGHTER JET HANGAR BOARDING ([E]) AT MEIRINGEN AIR BASE!
    if (zone.isAirBaseZone && !p.inFighterJet && !nearTransit && Math.abs(p.x - 515) <= 135 && interactPressed) {
      boardFreeFighterJet();
      return;
    }

    // 0d. 🛡️ SWISS PANZER 87 / BATTLE CITY TANK BOARDING & REACTOR CONSOLE OVERRIDE ([E])!
    if ((zone.isNuclearPlantZone || zone.isTankBattleZone) && interactPressed && !nearTransit) {
      const tankX = p.parkedTank && p.parkedTank.zoneId === game.zoneIndex ? p.parkedTank.x : zone.tankDepotX || 600;
      if (!p.inTank && (Math.abs(p.x - tankX) <= 155 || Math.abs(p.x - (zone.tankDepotX || 600)) <= 155)) {
        boardSwissTank(Math.abs(p.x - (zone.tankDepotX || 600)) <= 155);
        return;
      }
      if (!zone.isTankBattleZone) {
        const nucOp = game.story && game.story.specialOps ? game.story.specialOps.nuclear : null;
        const consoles = zone.nuclearConsoles || [];
        for (const con of consoles) {
          if (Math.abs(p.x - con.x) <= 118) {
            if (nucOp && (nucOp.completed || nucOp.consolesSecured.has(con.id))) {
              addBubble(`✅ ${con.label} ALREADY SECURED!`, p, 70);
              audio.sfxCursor();
              return;
            }
            const nearHostiles = game.enemies.some((e) => e.state !== "ko" && Math.abs(e.x - con.x) <= 230);
            if (nearHostiles) {
              audio.sfxError();
              addBubble("⚠️ CLEAR NEARBY TERRORISTS / TANKS BEFORE OVERRIDING CONSOLE!", p, 95);
              return;
            }
            if (nucOp) {
              nucOp.consolesSecured.add(con.id);
              p.chf += 100;
              if (audio.sfxConsoleHack) audio.sfxConsoleHack();
              else audio.sfxMissionComplete();
              addHitSparks(con.x - game.camX, 410, "#4ade80", 16);
              addFloatText(
                `☢️✅ ${con.label} SECURED (${nucOp.consolesSecured.size}/3)! +CHF 100!`,
                con.x - game.camX,
                340,
                "#4ade80"
              );
              if (!checkCompleteNuclearOp()) {
                if (nucOp.tanksDestroyed < nucOp.tanksRequired) {
                  addBubble(`CONSOLE OK! DESTROY REMAINING TERRORIST TANKS (${nucOp.tanksDestroyed}/${nucOp.tanksRequired})!`, p, 95);
                } else if (!nucOp.bossDefeated) {
                  addBubble("CONSOLE OK! DEFEAT COMMANDER KRYPTON!", p, 95);
                }
              }
            }
            return;
          }
        }
      }
    }

    // 0d2. 🌻 植物大战僵尸: PLANT GARDEN DEFENDERS ON GLOWING SOIL PLOTS ([E])!
    if (zone.isZombieLawnZone && interactPressed && game.lawnPlants && game.lawnPlants.length > 0) {
      const plot = game.lawnPlants.find(
        (pl) => pl.kind === "empty" && Math.abs(p.x - pl.x) <= 62 && Math.abs(p.z - pl.z) <= 44
      );
      if (plot) {
        if ((game.sunEnergy || 0) >= 50) {
          game.sunEnergy -= 50;
          const newKind = plot.nextPlant || "peashooter";
          plot.kind = newKind;
          plot.hp = newKind === "wallnut" ? 260 : 120;
          plot.maxHp = plot.hp;
          plot.fireCd = newKind === "sunflower" ? 130 : 28;
          plot.sunCharge = 0;
          plot.shootAnim = 0;
          audio.sfxMysteryGood();
          addHitSparks(plot.x - game.camX, plot.z - 22, newKind === "snowpea" ? "#38bdf8" : "#4ade80", 14);
          const pName =
            newKind === "snowpea"
              ? "❄️ FROST PEA PLANTED!"
              : newKind === "wallnut"
              ? "🥜 WALL-NUT PLANTED!"
              : newKind === "sunflower"
              ? "🌻 SUNFLOWER PLANTED!"
              : "🌱 PEASHOOTER PLANTED!";
          addFloatText(pName, plot.x - game.camX, plot.z - 64, "#4ade80");
          return;
        } else {
          audio.sfxError();
          addFloatText(`NEED 50 ☀️ SUN (HAVE ${game.sunEnergy || 0}☀️)!`, plot.x - game.camX, plot.z - 62, "#fde047");
          return;
        }
      }
    }

    // 0e. 🏔️ GOTTHARD ALPINE BUNKER: BLAST DOOR OVERRIDE & REDOUBT COMMAND TERMINAL ([E])!
    if (zone.isBunkerZone && interactPressed && !nearTransit) {
      const bOp = game.story && game.story.specialOps ? game.story.specialOps.bunker : null;
      const gates = zone.bunkerGates || [];
      for (const gt of gates) {
        if (Math.abs(p.x - gt.consoleX) <= 105) {
          const isOpen = Boolean(bOp && (gt.id === "gate1" ? bOp.gate1Open : bOp.gate2Open));
          if (isOpen) {
            addBubble(`🔓 ${gt.label} ALREADY OPEN!`, p, 65);
            audio.sfxCursor();
            return;
          }
          const chamberEnemiesLeft = game.enemies.some(
            (e) => e.state !== "ko" && (e.bunkerChamber === gt.chamber || e.x < gt.x)
          );
          if (chamberEnemiesLeft) {
            audio.sfxError();
            addBubble(`⚠️ CLEAR ALL CHAMBER ${gt.chamber} TERRORISTS & TURRETS FIRST!`, p, 95);
            return;
          }
          if (bOp) {
            if (gt.id === "gate1") bOp.gate1Open = true;
            else bOp.gate2Open = true;
            if (audio.sfxBlastDoor) audio.sfxBlastDoor();
            else audio.sfxDoor();
            triggerImpact(2, 12, 5);
            addHitSparks(gt.x - game.camX, 380, "#fde047", 18);
            addFloatText(`🔓 ${gt.label} BREACHED! ADVANCE ►`, gt.x - game.camX, 300, "#4ade80");
            addBubble(`BLAST DOOR #${gt.chamber} OPEN! MOVING IN!`, p, 85);
          }
          return;
        }
      }
      const termX = zone.bunkerTerminalX || 2620;
      if (Math.abs(p.x - termX) <= 120) {
        if (bOp && bOp.completed) {
          addBubble("✅ GOTTHARD REDOUBT BUNKER SECURED!", p, 70);
          audio.sfxCursor();
          return;
        }
        const vaultEnemiesLeft = game.enemies.some((e) => e.state !== "ko" && e.x > 1980);
        if (vaultEnemiesLeft) {
          audio.sfxError();
          addBubble("⚠️ DEFEAT IRON KOMMANDANT & VAULT GUARDS FIRST!", p, 95);
          return;
        }
        if (bOp) {
          bOp.bossDefeated = true;
          bOp.terminalSecured = true;
          bOp.completed = true;
          p.chf += 900;
          p.stats.defense += 15;
          p.hp = p.maxHp;
          p.mp = p.maxMp;
          grantPlayerLevelUp(1);
          if (!game.completedCantons.has("UR")) {
            completeCantonMission("UR");
          }
          if (audio.sfxConsoleHack) audio.sfxConsoleHack();
          audio.sfxMissionComplete();
          audio.speakText("Gotthard Alpine Fortress Bunker reclaimed! Schweizer Réduit secure!", "de-CH", "de-DE");
          addHitSparks(termX - game.camX, 390, "#4ade80", 24);
          addBubble("🏔️✅ GOTTHARD BUNKER RECLAIMED! +CHF 900 • +1 LV • +15 DEF!", p, 145);
          addFloatText("🏆 OP REDUIT COMPLETE! +CHF 900 • +15 DEF • UR SECURED!", VIEW_W / 2, 180, "#4ade80");
        }
        return;
      }
    }

    // 0f. ⚛️ CERN OP ANTIMATTER: LHC CONTAINMENT CONSOLE ([E]) IN ZONE 14 (Street level)!
    if (!zone.isSubScene && zone.id === 14 && interactPressed && !nearTransit && Math.abs(p.x - 1580) <= 115) {
      const cOp = game.story && game.story.specialOps ? game.story.specialOps.cern : null;
      if (cOp && cOp.completed) {
        addBubble("✅ CERN LHC ANTIMATTER VAULT ALREADY LOCKED!", p, 70);
        audio.sfxCursor();
        return;
      }
      const nearRaiders = game.enemies.some((e) => e.state !== "ko" && Math.abs(e.x - 1580) <= 280);
      if (nearRaiders) {
        audio.sfxError();
        addBubble("⚠️ DEFEAT TERRORIST RAIDERS NEAR THE LHC CONSOLE FIRST!", p, 95);
        return;
      }
      if (cOp) {
        cOp.consoleSecured = true;
        cOp.completed = true;
        p.chf += 700;
        p.maxMp += 25;
        p.mp = p.maxMp;
        p.hp = p.maxHp;
        grantPlayerLevelUp(1);
        if (!game.completedCantons.has("GE")) {
          completeCantonMission("GE");
        }
        if (audio.sfxConsoleHack) audio.sfxConsoleHack();
        audio.sfxMissionComplete();
        addHitSparks(1580 - game.camX, 400, "#4ade80", 22);
        addBubble("⚛️✅ CERN LHC VAULT LOCKED! +CHF 700 • +1 LV • +25 MAX MP!", p, 145);
        addFloatText("🏆 OP ANTIMATTER COMPLETE! +CHF 700 • +25 MAX MP!", VIEW_W / 2, 180, "#4ade80");
      }
      return;
    }

    // 1. Story NPC Interaction (Roger Federer in Basel, Heidi in Maienfeld, Ambassador Keller at HB, or Agent Céline at ZRH!)
    if (nearNPC && (justPressed["KeyE"] || justPressed["Enter"])) {
      if (nearNPC.id === "roger_federer") {
        const firstTime = triggerFedererMissionBlessing();
        if (firstTime) {
          addBubble(t("federerMetBubble"), p, 130);
          addFloatText("🎾 FEDERER BLESSING: +CHF 520 • +1 LV • ⌚ +20% SPD!", p.x - game.camX, p.z - 125, "#fde047");
        } else {
          addBubble("🎾 ALLEZ ROGER! FULL HP & MP + RALLY ALLY READY!", p, 100);
        }
        return;
      }
      if (nearNPC.id === "heidi_alp") {
        if (!game.story.heidiDone) {
          game.story.heidiDone = true;
          p.chf += 480;
          p.hp = p.maxHp;
          p.mp = p.maxMp;
          grantPlayerLevelUp(1);
          audio.sfxMissionComplete();
          audio.speakText("Grüezi! Ich bi d'Heidi vom Heididorf Maienfeld! Da isch eusi Edelwiiss-Charte vom Alpöhi!", "de-CH", "de-DE");
          addBubble(t("heidiMetBubble"), p, 125);
        } else {
          p.hp = p.maxHp;
          p.mp = p.maxMp;
          audio.sfxBuyEat();
          audio.speakText("Hoi zäme! Schwänli und de Alpöhi wünsched dir vil Glück!", "de-CH", "de-DE");
          addBubble("🌼 HEIDI & SCHWÄNLI: FULL HP & MP RESTORED!", p, 95);
        }
        return;
      }
      if (nearNPC.id === "dr_maya_lin") {
        p.hp = p.maxHp;
        p.mp = p.maxMp;
        if (!p.mayaBriefed) {
          p.mayaBriefed = true;
          p.chf += 150;
          audio.sfxMissionComplete();
          audio.speakText("Welcome to Cerebral Valley! Enter our Frontier AI Lab HQ to secure the 100K-GPU weights!", "en-US", "en");
          addBubble("🧠 DR. MAYA LIN (+CHF 150 GRANT): ENTER FRONTIER AI LAB HQ [E]!", p, 125);
        } else {
          audio.sfxBuyEat();
          addBubble("🧠 DR. MAYA LIN: FULL HP/MP! SECURE AI LAB -> SOMA -> a16z -> GPU FORGE!", p, 110);
        }
        return;
      }
      if (nearNPC.id === "a16z_partners") {
        p.hp = p.maxHp;
        p.mp = p.maxMp;
        audio.sfxCursor();
        audio.speakText("Welcome to Sand Hill Road and Andreessen Horowitz! Enter our Venture Salon to pitch Series A or angel invest!", "en-US", "en");
        addBubble("💎 MARC & BEN (a16z): ENTER SAND HILL SALON [E] FOR SERIES A & ANGEL DEALS!", p, 125);
        return;
      }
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
          // Foxtrail Complete -> Liberates Canton ZH & Advances to Chapter 2 (+CHF 250 Stipend)!
          completeCantonMission("ZH");
          advanceStoryChapter(2, 250, 1);
        }
      }
      return;
    }

    // 2. Prime Tower Elevator Interaction (Sliding Doors Open -> Walk In)!
    if (nearElev && interactPressed) {
      const enemiesLeft = game.enemies.filter((e) => e.state !== "ko").length;
      if (nearElev.requireClear && enemiesLeft > 0) {
        startElevatorRide(nearElev);
      } else {
        startPortalEnter("elevator", nearElev.x, `FL. ${nearElev.floorLabel}`, () => startElevatorRide(nearElev));
      }
      return;
    }

    // 2b. Physical 3D Building Portals (Smooth Walk-In / Walk-Out for Hallenbad Oerlikon, Prime Tower, Gotthard Bunker, KKW Leibstadt, Meiringen Air Base, Thun Tank Arena, Botanical Lawn, Titlis & First Cableways)!
    const nearBldgPortal = findNearbyBuildingPortal();
    if (nearBldgPortal && interactPressed) {
      transitionViaBuildingPortal(nearBldgPortal);
      return;
    }

    // 3. Shop / Building Doorway (Double Doors Open -> Walk In)!
    if (nearDoor && interactPressed) {
      startPortalEnter("shop", nearDoor.x, nearDoor.label, () => enterShop(nearDoor.shopId), nearDoor);
      return;
    }

    // 4. Stopped Tram / Bus Boarding at Haltestelle Curb takes priority when standing out on the platform curb (z > oz+296),
    //    while standing directly at the Station Doorway (z <= oz+296) enters the SBB Station / Airport Terminal!
    const curCityDist =
      game.openWorldMode
        ? (getExactCityCellAt && getExactCityCellAt(p.x, p.z)) || (getDistrictByZoneId && getDistrictByZoneId(game.zoneIndex))
        : null;
    const onHaltestelleCurb = Boolean(nearStreetTram && nearStreetTram.atStationStop && (!nearTransit || !curCityDist || p.z > curCityDist.oz + 296));
    if (onHaltestelleCurb && interactPressed) {
      boardOpenWorldTram(nearStreetTram);
      return;
    }

    // 4a. Physical Station / Tram Stop / Gondola / Airport Gate / Rega Helipad Entry [E] (Doors Open -> Walk In)!
    if (nearTransit && interactPressed) {
      const directTarget =
        nearTransit.directTargetZone !== undefined
          ? nearTransit.directTargetZone
          : nearTransit.directSBBZone !== undefined
          ? nearTransit.directSBBZone
          : nearTransit.directTaxiZone !== undefined
          ? nearTransit.directTaxiZone
          : null;
      const pType = nearTransit.portalType || "station";
      const targetStationMode =
        nearTransit.strictStationMode !== undefined
          ? nearTransit.strictStationMode
          : game.openWorldMode
          ? null
          : nearTransit.mode;
      startPortalEnter(pType, nearTransit.x, nearTransit.label, () =>
        openTransitBoard(nearTransit.mode, directTarget, targetStationMode, pType)
      );
      return;
    }

    // 4b. REAL LIVE STREET TRAM / BUS BOARDING [E] (STRICTLY WHEN STOPPED AT A HALTESTELLE) OR HAILED TAXI!
    if (nearStreetTram && interactPressed) {
      boardOpenWorldTram(nearStreetTram);
      return;
    }

    // 4c. 🚲🛴 Swiss PubliBike & E-Scooter Self-Rental Dock [E]!
    if (nearMicroDock && interactPressed) {
      toggleStreetMicromobility();
      return;
    }

    // 4d. 🚗 Swiss Mobility Car-Sharing Self-Drive Bay / Parked Car [E]!
    if (nearMobilityBay && interactPressed) {
      toggleMobilityCarRental(false);
      return;
    }

    // 4e. Helpful Swiss Transit Rule Feedback if Player Tries Pressing [E] Beside a Moving Tram/Bus Mid-Street!
    if (interactPressed && game.openWorldMode) {
      const movingTransit = findNearbyMovingStreetTransit();
      if (movingTransit) {
        boardOpenWorldTram(movingTransit);
        return;
      }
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

    // Tick AAA Dodge / Counter / Style Rank / Action-Movie Elastic Squash & Hit-Flash Timers!
    if ((p.dodgeCooldown || 0) > 0) p.dodgeCooldown--;
    if ((p.perfectDodgeCooldown || 0) > 0) p.perfectDodgeCooldown--;
    if ((p.counterEmpowerTimer || 0) > 0) p.counterEmpowerTimer--;
    if ((p.hitFlashTimer || 0) > 0) p.hitFlashTimer--;
    if ((p.backstepTimer || 0) > 0) p.backstepTimer--;
    if (typeof p.squashX === "number") p.squashX += (1 - p.squashX) * 0.24;
    else p.squashX = 1;
    if (typeof p.squashY === "number") p.squashY += (1 - p.squashY) * 0.24;
    else p.squashY = 1;
    if ((game.perfectDodgeFlash || 0) > 0) game.perfectDodgeFlash--;
    if (game.comboRank && game.comboRank.timer > 0) {
      if ((game.comboRank.flashTimer || 0) > 0) game.comboRank.flashTimer--;
      game.comboRank.timer--;
      if (game.comboRank.timer <= 0) {
        resetStyleRank(false);
      }
    }
    if (game.dodgeGhosts && game.dodgeGhosts.length > 0) {
      for (let gi = game.dodgeGhosts.length - 1; gi >= 0; gi--) {
        if (--game.dodgeGhosts[gi].life <= 0) game.dodgeGhosts.splice(gi, 1);
      }
    }
    updateVaultCouriers();

    // Safety Guards: Never leave a living hero stuck in stale action/ladder/plungeslam states!
    if (p.onLadder && !p.activeLadder) {
      p.onLadder = false;
    }
    if ((p.resurrectTimer || 0) <= 0 && p.hp > 0 && p.state === "down") {
      p.state = "idle";
      p.stateTimer = 0;
    }
    if (
      p.state === "plungeslam" &&
      (p.isHydroflying || p.isParagliding || p.inFighterJet || p.inWater || (p.stateTimer || 0) <= 0 || (p.y <= (p.supportY || 0) + 1 && p.vy === 0))
    ) {
      p.state = "idle";
      p.stateTimer = 0;
    }

    if (p.stateTimer > 0) {
      p.stateTimer--;
      if (p.state === "punch" || p.state === "kick" || p.state === "jumpkick") checkPlayerAttackHits();
      if (p.stateTimer <= 0) {
        const keepAirJumpState =
          !p.isParagliding &&
          !p.isHydroflying &&
          !p.inFighterJet &&
          !p.inWater &&
          p.y > (p.supportY || 0) + 2 &&
          (p.state === "jump" || p.state === "jumpkick");
        if (!keepAirJumpState) {
          p.state = "idle";
          p.stoneHandsFx = false;
          p.dragonFeetFx = false;
          p.acroSpin = false;
        }
      }
    } else if (p.state === "hurt" || p.state === "punch" || p.state === "kick" || p.state === "down") {
      p.state = "idle";
      p.stoneHandsFx = false;
      p.dragonFeetFx = false;
      p.acroSpin = false;
    }

    let inputDx = 0;
    let inputDz = 0;
    let hasKeyboardMove = false;
    if (p.rootTimer <= 0 && p.stunTimer <= 0) {
      if (keys["ArrowLeft"] || keys["KeyA"]) inputDx -= 1;
      if (keys["ArrowRight"] || keys["KeyD"]) inputDx += 1;
      if (keys["ArrowUp"] || keys["KeyW"]) inputDz -= 1;
      if (keys["ArrowDown"] || keys["KeyS"]) inputDz += 1;
      hasKeyboardMove = inputDx !== 0 || inputDz !== 0;
      if (hasKeyboardMove && isThree3DActive() && ThreeEngine) {
        // Rotate WASD movement smoothly ONLY by manual user 3D orbit offset so BOTH Classic View & 45° Iso View feel 100% natural!
        const cs = ThreeEngine.getCameraState();
        const dYaw = cs ? (cs.userOrbitYaw || 0) : 0;
        if (Math.abs(dYaw) > 0.04) {
          const cY = Math.cos(dYaw), sY = Math.sin(dYaw);
          const rx = inputDx * cY + inputDz * sY;
          const rz = -inputDx * sY + inputDz * cY;
          inputDx = rx;
          inputDz = rz;
        }
      }
      if (hasKeyboardMove) {
        game.clickMoveTarget = null;
        if (!game.mapPanDragging && !game.mapPanMinimapDrag && (Math.abs(game.mapPanX || 0) > 1 || Math.abs(game.mapPanZ || 0) > 1)) {
          game.mapPanReturning = true;
        }
      } else if (game.clickMoveTarget && !p.onLadder && !p.ridingTramId) {
        const cm = game.clickMoveTarget;
        const cdx = cm.x - p.x;
        const cdz = cm.z - p.z;
        const cdist = Math.hypot(cdx, cdz);
        if (cdist <= 18 || (cm.stuckTicks || 0) > 18) {
          game.clickMoveTarget = null;
        } else {
          inputDx = cdx / cdist;
          inputDz = cdz / cdist;
          if (cm.pulse > 0) cm.pulse--;
          if (typeof cm.lastPx === "number" && Math.hypot(p.x - cm.lastPx, p.z - cm.lastPz) < 0.45) {
            cm.stuckTicks = (cm.stuckTicks || 0) + 1;
          } else {
            cm.stuckTicks = 0;
          }
          cm.lastPx = p.x;
          cm.lastPz = p.z;
        }
      }
    }

    // --- CLIMBING LADDER MOVEMENT (`W / ↑` & `S / ↓` + `Space` Jump-Off!) ---
    if (p.onLadder && p.activeLadder) {
      const lad = p.activeLadder;
      p.x = lad.x;
      p.z = lad.z;
      p.vx = 0;
      p.vz = 0;
      p.vy = 0;
      if (p.stunTimer > 0 || p.state === "hurt" || p.state === "down") {
        p.onLadder = false;
        p.activeLadder = null;
        p.ladderPassThroughTimer = 16;
      } else if (justPressed["Space"] || justPressed["KeyL"]) {
        p.onLadder = false;
        p.activeLadder = null;
        p.ladderPassThroughTimer = 14;
        p.vy = 11.5;
        p.vx = inputDx * 5.2;
        if (inputDx !== 0) p.facing = inputDx;
        p.state = "jump";
        audio.sfxJump();
      } else if (
        (inputDx !== 0 && inputDz === 0 && p.y <= (lad.bottomY || 0) + 36) ||
        justPressed["KeyJ"] ||
        justPressed["KeyK"] ||
        justPressed["KeyZ"] ||
        justPressed["KeyX"]
      ) {
        // Instantly step off the ladder if pressing Left/Right near the ground OR pressing Attack — NEVER feel glued/frozen!
        p.onLadder = false;
        p.activeLadder = null;
        p.ladderPassThroughTimer = 18;
        p.vPortalCooldown = 14;
        if (p.y <= (lad.bottomY || 0) + 36) {
          p.y = lad.bottomY || 0;
          p.supportY = 0;
          p.z = Math.min(getWorldMaxZ(), lad.z + 18);
        }
        if (inputDx !== 0) {
          p.facing = inputDx;
          p.vx = inputDx * 4.5;
          p.state = "walk";
        } else {
          p.state = "idle";
        }
      } else {
        if (inputDx !== 0) p.facing = inputDx;
        const climbDelta = -inputDz * 4.4;
        if (climbDelta !== 0) {
          p.y += climbDelta;
          p.state = "walk";
          p.ladderStepTick = (p.ladderStepTick || 0) + Math.abs(climbDelta);
          if (p.ladderStepTick >= 18) {
            p.ladderStepTick = 0;
            audio.sfxLadderStep();
          }
        } else {
          p.state = "idle";
        }
        if (p.y >= lad.topY) {
          if (lad.targetLevel !== undefined) {
            // Reached the top of a Vertical Scene Ladder -> Transition straight into the Upper Floor / Street!
            p.onLadder = false;
            p.activeLadder = null;
            enterVerticalFloorNow(lad);
            return;
          }
          p.y = lad.topY;
          p.supportY = lad.topY;
          p.onLadder = false;
          p.activeLadder = null;
          p.state = "idle";
        } else if (p.y <= (lad.bottomY || 0)) {
          p.y = lad.bottomY || 0;
          p.supportY = 0;
          // Step cleanly onto the ground right in front of the ladder so rails don't clip the hero!
          p.z = Math.min(getWorldMaxZ(), lad.z + 18);
          p.onLadder = false;
          p.activeLadder = null;
          p.state = "idle";
        }
      }
    } else {
      const groundedOnSurface = Math.abs(p.y - (p.supportY || 0)) <= 2 && p.vy <= 0;
      const canControl =
        p.stunTimer <= 0 &&
        p.state !== "hurt" &&
        p.state !== "down" &&
        p.state !== "plungeslam" &&
        (!groundedOnSurface || p.inFighterJet || p.inTank || p.isParagliding || p.isHydroflying || (p.state !== "punch" && p.state !== "kick"));

      if (canControl) {
        // ⚡ [Shift] tap: Snappy Evasive Dash-Dodge (with Perfect-Dodge Bullet-Time Counter window, holds cleanly into Sprint!)
        if (justPressed["ShiftLeft"] || justPressed["ShiftRight"]) {
          triggerPlayerDodge(inputDx, inputDz);
        }

        if ((p.dodgeTimer || 0) > 0) {
          p.dodgeTimer--;
          p.vx = p.dodgeVx || (p.facing || 1) * 11;
          p.vz = p.dodgeVz || 0;
          p.state = "run";
          if (p.dodgeTimer % 2 === 0 && game.dodgeGhosts) {
            game.dodgeGhosts.push({
              x: p.x,
              z: p.z,
              y: p.y || 0,
              facing: p.facing || 1,
              life: 14,
              maxLife: 14,
              color: (p.counterEmpowerTimer || 0) > 0 ? "#fde047" : "#38bdf8",
              roadLayer: p.roadLayer || 0,
              roadWy: p.roadWy || 0
            });
          }
        } else {
        const isRunning = inputDx !== 0 && (keys["ShiftLeft"] || keys["ShiftRight"] || dashIntent === inputDx);
        const auraSpeedMult =
          getEquippedWatchSpeedMult(p) *
          (1 + (p.jobMoveSpeedBonus || 0)) *
          ((p.orchardHasteTimer || 0) > 0 ? 1.30 : 1) *
          (p.windWalkTimer > 0 ? 1.60 : 1) *
          (p.demonTimer > 0 || p.ultTimer > 0 ? 1.2 : 1) *
          (hasUnlockedPassive(p, "endurance")
            ? 1.24
            : hasUnlockedPassive(p, "unholy") || hasUnlockedPassive(p, "mountain_stride")
            ? 1.22
            : hasUnlockedPassive(p, "precision_gear")
            ? 1.16
            : 1) *
          (p.poisonTimer > 0 ? 0.36 : p.slowTimer > 0 && !hasUnlockedPassive(p, "mountain_stride") ? 0.58 : 1);
        let baseSpd = (3.9 + p.stats.agility * 0.11) * auraSpeedMult;
        if (p.inFighterJet) baseSpd *= 1.98;
        else if (p.inMobilityCar) baseSpd *= 2.35;
        else if (p.inTank) baseSpd *= 1.28;
        else if (p.isParagliding) baseSpd *= 1.50;
        else if (p.isHydroflying) baseSpd *= 1.58;
        else if (p.microRide === "escooter") baseSpd *= 1.74;
        else if (p.microRide === "publibike") baseSpd *= 1.68;
        else if (zone.isSkiZone) baseSpd *= p.onSkis ? 1.74 : 0.90;
        else if (p.inWater) baseSpd *= 0.88;

        const canSprint = isRunning && !p.inMobilityCar && !p.onSkis && !zone.isSkiZone && !p.inFighterJet && !p.isParagliding && !p.isHydroflying;
        const moveSpd = canSprint ? baseSpd * 1.35 : baseSpd;

        if (p.inMobilityCar) {
          if (game.openWorldMode && window.ZCR && window.ZCR.WebAAAGTA && window.ZCR.WebAAAGTA.updatePlayerDrivePhysics) {
            window.ZCR.WebAAAGTA.updatePlayerDrivePhysics(game, keys, window.ZCR, audio, addFloatText);
            p.vx = 0;
            p.vz = 0;
            p.state = p.gtaCar && Math.abs(p.gtaCar.speed) > 0.3 ? "walk" : "idle";
          } else {
            const curHw = game.openWorldMode && getHighwayAt ? getHighwayAt(p.x, p.z, p.roadLayer || 0) : null;
            const hwMult = curHw && curHw.isOpenAutobahn ? 1.38 : 1.0;
            p.vx = inputDx * baseSpd * hwMult;
            p.vz = inputDz * (baseSpd * 0.84 * hwMult);
            if (inputDx !== 0 && Math.abs(inputDx) >= Math.abs(inputDz)) {
              p.mobilityAxis = "x";
              p.facing = inputDx;
            } else if (inputDz !== 0) {
              p.mobilityAxis = "z";
              p.facing = inputDz;
            }
            p.state = inputDx !== 0 || inputDz !== 0 ? "walk" : "idle";
          }
        } else if (p.inFighterJet || p.isParagliding || p.isHydroflying) {
          p.vx += (inputDx * moveSpd - p.vx) * (p.inFighterJet ? 0.26 : 0.2);
          p.vz = inputDz * (baseSpd * (p.inFighterJet ? 0.85 : 0.78));
          if (inputDx !== 0) p.facing = inputDx;
          if (justPressed["Space"] || justPressed["KeyL"]) {
            p.y = Math.min(p.inFighterJet ? 182 : p.isHydroflying ? 128 : 135, p.y + (p.inFighterJet ? 32 : 26));
            if (p.inFighterJet) {
              if (audio.sfxJetAfterburner) audio.sfxJetAfterburner();
              addHitSparks(p.x - game.camX - p.facing * 42, p.z - p.y, "#f97316", 8);
            } else if (p.isHydroflying) {
              if (audio.sfxHydroJet) audio.sfxHydroJet();
              addHitSparks(p.x - game.camX, p.z - 6, "#bae6fd", 8);
            } else {
              audio.sfxParaglideWind();
            }
          }
        } else if (groundedOnSurface) {
          if (p.onSkis) {
            p.vx += (inputDx * moveSpd - p.vx) * 0.18;
            p.vz = inputDz * (baseSpd * 0.68);
            if (Math.abs(p.vx) > 3.5 && Math.random() < 0.35) {
              addHitSparks(p.x - game.camX - p.facing * 18, p.z, "#ffffff", 2);
            }
          } else {
            const prevVxMove = p.vx || 0;
            p.vx = inputDx * moveSpd;
            p.vz = inputDz * (baseSpd * (game.openWorldMode ? 0.88 : 0.72));
            // Action-Movie Sprint Footstep Dust & Sharp Direction-Reversal Skid Puffs!
            if (!p.inWater && !p.microRide && !p.inTank) {
              if (prevVxMove * inputDx < -3.0) {
                spawnActionDust(p.x, p.z, p.y || 0, Math.sign(prevVxMove), 5);
                p.squashX = 0.88;
                p.squashY = 1.12;
              } else if (isRunning && (game.frameCount || 0) % 7 === 0) {
                spawnActionDust(p.x - p.facing * 10, p.z, p.y || 0, -p.facing, 2);
              }
            }
          }
          if (inputDx !== 0 || inputDz !== 0) p.facing = getScreenFacingForDelta(inputDx, inputDz, p.facing);
          if (inputDx !== 0 || inputDz !== 0) p.state = isRunning ? "run" : "walk";
          else if (p.state === "walk" || p.state === "run") p.state = "idle";
        } else {
          if (inputDx !== 0) {
            p.vx = inputDx * moveSpd * 0.92;
          }
          if (inputDx !== 0 || inputDz !== 0) p.facing = getScreenFacingForDelta(inputDx, inputDz, p.facing);
          p.vz = inputDz * (baseSpd * 0.55);
        }

        if (!p.inMobilityCar && !p.inFighterJet && !p.inTank && !p.isParagliding && !p.isHydroflying && (justPressed["Space"] || justPressed["KeyL"]) && groundedOnSurface) {
          if (p.inWater && !zone.isIndoorPool && !p.hydroflyGear && game.warnCooldown <= 0) {
            game.warnCooldown = 110;
            addBubble(t("hydroNeedShopBubble"), p, 85);
          }
          // Hold Down + Space on an elevated platform/catwalk to drop down!
          if ((p.supportY || 0) > 0 && inputDz > 0) {
            const standingPlat = game.platforms.find(
              (pl) =>
                Math.abs(p.x - pl.x) <= pl.w / 2 + 6 &&
                Math.abs(p.z - pl.z) <= getPlatformSolidHalfZ(pl) + 2 &&
                Math.abs((p.supportY || 0) - pl.height) <= 6
            );
            if (standingPlat && !standingPlat.isCatwalk) {
              // Hop cleanly in front of (or behind, if near water) a solid ground block instead of dropping inside it!
              const solidHZ = getPlatformSolidHalfZ(standingPlat);
              const maxDryZ = (!game.openWorldMode || isSpecialArenaOpenWorld()) && zone.hasSwimmableLake && !p.waterGearMode ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 6 : getWorldMaxZ();
              const frontZ = standingPlat.z + solidHZ + 4;
              const backZ = standingPlat.z - solidHZ - 4;
              p.z = frontZ <= maxDryZ ? frontZ : Math.max(getWorldMinZ(), backZ);
              p.supportY = 0;
              p.vy = 3.8;
              p.state = "jump";
              audio.sfxSwing();
            } else {
              p.dropThroughTimer = 15;
              p.supportY = 0;
              p.vy = -2.5;
              p.state = "jump";
              audio.sfxSwing();
            }
          } else {
            const jumpBase = p.onSkis ? 16.0 : zone.isSkiZone ? 9.5 : p.inWater ? 11.5 : 13.8;
            p.vy = jumpBase + p.stats.agility * 0.15;
            p.y = (p.supportY || 0) + 2;
            p.state = "jump";
            p.squashX = 0.82;
            p.squashY = 1.24;
            if (!p.inWater) spawnActionDust(p.x, p.z, p.supportY || 0, 0, 4);
            if (p.inWater) audio.sfxSplash();
            else audio.sfxJump();
          }
        }

        if (justPressed["KeyJ"] || justPressed["KeyZ"]) {
          if (p.inMobilityCar) toggleMobilityCarRental(false);
          else performPlayerAttack("punch");
        } else if (justPressed["KeyK"] || justPressed["KeyX"]) {
          if (p.inMobilityCar) toggleMobilityCarRental(false);
          else performPlayerAttack("kick");
        }
        }
      } else if (groundedOnSurface && !p.isParagliding) {
        p.vx *= p.onSkis ? 0.92 : 0.78;
        p.vz = 0;
        // Responsive rhythmic combo-cancel window during deliberate follow-through!
        if (
          p.stunTimer <= 0 &&
          (p.state === "punch" || p.state === "kick") &&
          p.stateTimer <= 13 &&
          !p.weapon
        ) {
          if (justPressed["KeyJ"] || justPressed["KeyZ"]) performPlayerAttack("punch");
          else if (justPressed["KeyK"] || justPressed["KeyX"]) performPlayerAttack("kick");
        }
      } else {
        p.vx *= 0.82;
        p.vz *= 0.82;
      }
    }

    const prevPlayerY = p.y;
    let nextX = p.x + p.vx;
    let nextZ = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), p.z + p.vz));

    if (zone.isAirBaseZone) {
      const jetLine = zone.jetLaunchX || 620;
      if (nextX >= jetLine && !p.inFighterJet) {
        boardFreeFighterJet();
      }
      if (p.inFighterJet) {
        p.y += (118 - p.y) * 0.045;
      }
      // ✈️ FLY THROUGH GOLDEN ALPINE BOOST RINGS FOR AFTERBURNER SPEED, MP & CHF!
      if (p.inFighterJet && game.airRings && game.airRings.length > 0) {
        for (const ring of game.airRings) {
          if (!ring.passed && Math.abs(nextX - ring.x) < 46 && Math.abs(nextZ - ring.z) < 74) {
            ring.passed = true;
            p.chf += 40;
            p.hp = Math.min(p.maxHp, p.hp + 20);
            p.mp = Math.min(p.maxMp, p.mp + 25);
            p.orchardHasteTimer = Math.max(p.orchardHasteTimer || 0, 180);
            if (audio.sfxJetAfterburner) audio.sfxJetAfterburner();
            else audio.sfxCoin();
            addHitSparks(ring.x - game.camX, ring.z - ring.y, "#fde047", 16);
            addFloatText("⚡ AFTERBURNER BOOST! +CHF 40 • +20 HP!", ring.x - game.camX, ring.z - ring.y - 54, "#4ade80");
          }
        }
      }
    } else if (p.inFighterJet) {
      p.inFighterJet = false;
      p.y = 0;
    }

    // 🛡️ 坦克大战: Rolling past Battle Line auto-deploys your FREE Battle Tank!
    if (zone.isTankBattleZone && !p.inTank && nextX >= (zone.tankDepotX || 460) + 125 && !p.parkedTank) {
      boardSwissTank(true);
    }

    if ((!game.openWorldMode || isSpecialArenaOpenWorld()) && zone.isParaglideZone) {
      const cliffX = zone.cliffLaunchX || 740;
      if (nextX >= cliffX - 8 && !p.isParagliding) {
        nextX = cliffX - 10;
        p.vx = 0;
        if (game.warnCooldown <= 0 && inputDx > 0) {
          game.warnCooldown = 90;
          audio.sfxError();
          addBubble(
            p.paraglideGear
              ? t("paraPressKeyBubble")
              : "CLIFF DROP! BUY PARAGLIDER WING AT SHOP TO FLY!",
            p,
            90
          );
        }
      }
    }
    // 🏔️ GOTTHARD BUNKER: Closed Armored Steel Blast Doors Physically Block Passage Until Breached [E]!
    if (zone.isBunkerZone && zone.bunkerGates && game.story && game.story.specialOps && game.story.specialOps.bunker) {
      const bOp = game.story.specialOps.bunker;
      for (const gt of zone.bunkerGates) {
        const isOpen = gt.id === "gate1" ? bOp.gate1Open : bOp.gate2Open;
        if (!isOpen && nextX > gt.x - 44) {
          nextX = gt.x - 44;
          p.vx = 0;
          if (game.warnCooldown <= 0 && inputDx > 0) {
            game.warnCooldown = 75;
            audio.sfxError();
            addBubble(`🔒 BLAST DOOR #${gt.chamber} LOCKED! CLEAR CHAMBER & PRESS [E] AT CONSOLE!`, p, 85);
          }
          break;
        }
      }
    }
    // 🛡️ SWISS PANZER 87 TANK TREAD RAM: Driving Through Foot Terrorists Knocks Them Back!
    if (p.inTank && (Math.abs(p.vx) > 2.2 || Math.abs(p.vz) > 1.8)) {
      for (const e of game.enemies) {
        if (e.state === "ko" || e.isEnemyTank || e.isTurret || e.state === "hurt" || e.state === "down") continue;
        if (Math.abs(e.x - p.x) < 62 && Math.abs(e.z - p.z) < 36) {
          damageEnemy(e, computePlayerScaledDamage(18 + p.level * 3, e), (p.facing || 1) * 14, true);
          addHitSparks(e.x - game.camX, e.z - 28, "#fde047", 8);
        }
      }
    }
    // Keep Paraglider mounted across BOTH cliffs AND streets until the player presses [P] to unmount!
    if (p.paraglideMounted && p.paraglideGear && !p.inRobot && !p.inFighterJet && !zone.isIndoorPool) {
      p.isParagliding = true;
      p.y += (85 - p.y) * 0.05;
    } else {
      p.isParagliding = false;
    }

    if (game.openWorldMode && isOpenWorldWater) {
      const targetInLake = isOpenWorldWater(nextX, nextZ, ZONES);
      const blockedByWater = Boolean(targetInLake && (p.inRobot || p.inMobilityCar || (!p.isParagliding && !p.waterGearMode)));
      if (blockedByWater) {
        // True Axis-Separated Shoreline & Bridge-Parapet Sliding (NEVER teleports across lakes or traps hero on wrong side!)
        const xOnlyWater = isOpenWorldWater(nextX, p.z, ZONES);
        const zOnlyWater = isOpenWorldWater(p.x, nextZ, ZONES);
        if (!xOnlyWater) {
          nextZ = p.z;
          p.vz = 0;
        } else if (!zOnlyWater) {
          nextX = p.x;
          p.vx = 0;
        } else if (isOpenWorldWater(p.x, p.z, ZONES)) {
          // Player became stranded inside water (e.g. unmounted Swim/Paraglide gear mid-lake) -> gently rescue onto nearest dry deck/bridge!
          if (isSpecialArenaOpenWorld()) {
            nextZ = 468;
          } else {
            const tw = OPEN_WORLD_TILE_W || 1280;
            const th = OPEN_WORLD_TILE_H || 1040;
            const cCol = Math.max(0, Math.min(18, Math.floor(p.x / tw)));
            const cRow = Math.max(0, Math.min(11, Math.floor(p.z / th)));
            nextX = cCol * tw + 640;
            nextZ = Math.min(p.z, cRow * th + 688);
          }
          p.vx = 0;
          p.vz = 0;
        } else {
          nextX = p.x;
          nextZ = p.z;
          p.vx = 0;
          p.vz = 0;
        }
        p.inWater = false;
        if (game.warnCooldown <= 0 && (inputDx !== 0 || inputDz !== 0)) {
          game.warnCooldown = 95;
          audio.sfxError();
          addBubble(
            p.inMobilityCar
              ? locText({
                  en: "🚗 USE THE 3D BRIDGE TO CROSS WATER! ([G] PARK)",
                  de: "🚗 NUTZE DIE 3D-BRÜCKE ÜBER DEN SEE! ([G] PARKEN)",
                  zh: "🚗 请走 3D 大桥过河/过湖！（按 [G] 停车）"
                })
              : p.inRobot
              ? t("robotWaterWarnBubble")
              : p.swimGear || p.hydroflyGear
              ? locText({
                  en: "🌉 CROSS VIA BRIDGE, OR PRESS [H] TO SWIM!",
                  de: "🌉 ÜBER DIE BRÜCKE GEHEN ODER [H] SCHWIMMEN!",
                  zh: "🌉 请走大桥过湖，或按 [H] 换游泳装备下水！"
                })
              : locText({
                  en: "🌉 USE THE BRIDGE TO CROSS! (BUY SWIM GEAR TO SWIM)",
                  de: "🌉 NUTZE DIE BRÜCKE! (SCHWIMMAUSRÜSTUNG IM LADEN)",
                  zh: "🌉 请走 3D 大桥过河过湖！（商店可买游泳装备）"
                }),
            p,
            95
          );
        }
      } else if (!p.isParagliding) {
        const wasInWater = p.inWater;
        p.inWater = targetInLake;
        if (p.inWater !== wasInWater) {
          if (p.waterGearMode === "hydrofly" && p.inWater) {
            p.y = Math.max(p.y, 68);
            if (audio.sfxHydroJet) audio.sfxHydroJet();
          } else {
            audio.sfxSplash();
          }
        }
      } else {
        p.inWater = false;
      }
    } else if (zone.hasSwimmableLake) {
      const waterLine = zone.waterZStart || 590;
      if (nextZ > waterLine - 4 && p.inRobot) {
        nextZ = waterLine - 5;
        if (game.warnCooldown <= 0 && inputDz > 0) {
          game.warnCooldown = 95;
          audio.sfxError();
          addBubble(t("robotWaterWarnBubble"), p, 90);
        }
      } else if (nextZ > waterLine - 4 && !p.isParagliding && !p.waterGearMode) {
        // Player must press [H] (or [P]) to mount Hydrofly / Swimsuit before entering water!
        nextZ = waterLine - 5;
        if (game.warnCooldown <= 0 && inputDz > 0) {
          game.warnCooldown = 95;
          audio.sfxError();
          addBubble(p.swimGear || p.hydroflyGear ? t("waterPressKeyBubble") : t("waterNeedGearBubble"), p, 95);
        }
      } else if (!p.isParagliding) {
        const wasInWater = p.inWater;
        p.inWater = nextZ >= waterLine + 4;
        if (p.inWater !== wasInWater) {
          if (p.waterGearMode === "hydrofly" && p.inWater) {
            p.y = Math.max(p.y, 68);
            if (audio.sfxHydroJet) audio.sfxHydroJet();
          } else {
            audio.sfxSplash();
          }
        }
      } else {
        p.inWater = false;
      }
    } else {
      p.inWater = false;
    }

    // Keep Hydro-Flyboard mounted on BOTH rivers/lakes (y=68) AND streets (y=44) until the player presses [H]!
    if (p.waterGearMode === "hydrofly" && p.hydroflyGear && !p.inRobot && !p.inFighterJet && !zone.isIndoorPool) {
      p.isHydroflying = true;
      const targetHydroY = p.inWater ? 68 : 44;
      p.y += (targetHydroY - p.y) * 0.06;
    } else {
      p.isHydroflying = false;
    }

    if ((p.ladderPassThroughTimer || 0) > 0) p.ladderPassThroughTimer--;
    // Solid 3D City-Block Collision (Open World) OR Street Blockage / Brick-Wall / Platform Collision (Special Arenas & 2F/B1)!
    if (!p.onLadder && !p.inFighterJet && !p.isParagliding && !p.inWater) {
      if (game.openWorldMode && !isSpecialArenaOpenWorld() && resolveOpenWorldBuildingCollision) {
        // Detect direct teleport/spawn onto an elevated highway cell before resolving smooth 2-layer viaduct physics!
        if (typeof p._lastOWX === "number" && Math.hypot(p.x - p._lastOWX, p.z - p._lastOWZ) > 95 && getOpenWorldRoadElevation) {
          const snapE = getOpenWorldRoadElevation(p.x, p.z);
          p.roadLayer = snapE >= 18 ? 1 : 0;
          p.roadWy = p.roadLayer === 1 ? snapE : 0;
        }
        if (resolveOpenWorldVehicleCollision) {
          const vehPad = p.inTank ? 28 : p.inMobilityCar ? 22 : 16;
          const vehCol = resolveOpenWorldVehicleCollision(p.x, p.z, nextX, nextZ, game.civVehicles, game.openWorldTrams, vehPad, {
            airY: p.y || 0,
            entityWy: p.roadWy || 0,
            ignoreTramId: p.ridingTramId
          });
          if (Math.abs(vehCol.x - nextX) > 0.1) p.vx = 0;
          if (Math.abs(vehCol.z - nextZ) > 0.1) p.vz = 0;
          nextX = vehCol.x;
          nextZ = vehCol.z;
        }
        const owCol = resolveOpenWorldBuildingCollision(p.x, p.z, nextX, nextZ, ZONES, p.inTank ? 36 : p.inRobot ? 30 : 24, { airY: p.y || 0 });
        if (Math.abs(owCol.x - nextX) > 0.1) p.vx = 0;
        if (Math.abs(owCol.z - nextZ) > 0.1) p.vz = 0;
        nextX = owCol.x;
        nextZ = owCol.z;
        // True 2-Layer High-Bridge Physics: walk UNDERNEATH elevated viaducts between concrete piers unless climbing an on-ramp!
        if (resolveViaductLayerMovement) {
          const vRes = resolveViaductLayerMovement(p.x, p.z, nextX, nextZ, p.roadLayer || 0, p.inTank ? 24 : p.inMobilityCar ? 20 : 16);
          if (Math.abs(vRes.x - nextX) > 0.1) p.vx = 0;
          if (Math.abs(vRes.z - nextZ) > 0.1) p.vz = 0;
          nextX = vRes.x;
          nextZ = vRes.z;
          p.roadLayer = vRes.roadLayer;
          p.roadWy = vRes.wy;
        }
      } else {
        const maxWalkZ = zone.hasSwimmableLake && !p.waterGearMode ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 5 : getWorldMaxZ();
        const obsCol = resolveWorldObstacleCollision(p.x, p.z, nextX, nextZ, p.y, {
          extraPadX: p.inTank ? 26 : p.inRobot ? 12 : 0,
          includeLadders: (p.ladderPassThroughTimer || 0) <= 0,
          crushCrates: Boolean(p.inTank),
          maxZ: maxWalkZ
        });
        nextX = obsCol.x;
        nextZ = obsCol.z;
        if (obsCol.blockedX) p.vx = 0;
        if (obsCol.blockedZ) p.vz = 0;
      }
    }

    p.x = nextX;
    p.z = nextZ;
    if (game.openWorldMode) {
      p._lastOWX = p.x;
      p._lastOWZ = p.z;
    }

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

    if (!p.inFighterJet && !p.isParagliding && !p.isHydroflying && !p.onLadder) {
      const targetFloorY = p.inWater ? 0 : getSupportingPlatformY(p.x, p.z, p.y, prevPlayerY, p.dropThroughTimer > 0);
      p.supportY = targetFloorY;

      if (p.y > targetFloorY || p.vy !== 0) {
        const prevJumpY = p.y;
        p.y += p.vy;
        // Arcade Jump-Bonk from Underneath into a Floating ? Serendipity Mystery Box!
        if (p.vy > 0) {
          for (const mb of game.mysteryBoxes) {
            if (!mb.opened && (mb.y || 0) >= 44) {
              const headPrev = prevJumpY + 58;
              const headNow = p.y + 58;
              if (
                Math.abs(p.x - mb.x) <= 32 &&
                Math.abs(p.z - mb.z) <= 36 &&
                headPrev <= mb.y + 12 &&
                headNow >= mb.y - 10
              ) {
                p.vy = -1.8;
                triggerMysteryBox(mb);
                break;
              }
            }
          }
        }
        p.vy -= 0.82;
        if (p.vy <= 0 && p.y <= targetFloorY) {
          const wasSlamming = p.state === "plungeslam";
          p.y = targetFloorY;
          p.vy = 0;
          p.acroSpin = false;
          if (wasSlamming) {
            // Meteor Plunge Ground-Slam AoE Shockwave!
            p.squashX = 1.38;
            p.squashY = 0.66;
            spawnActionDust(p.x, p.z, p.y || 0, 0, 10, "rgba(253, 224, 71, 0.78)");
            audio.sfxGroundSlam();
            triggerImpact(4, 12, 7.5);
            game.groundWaves.push({
              x: p.x,
              z: p.z,
              radius: 18,
              maxRadius: 155,
              life: 20,
              maxLife: 20,
              isPlayerWave: true
            });
            addHitSparks(p.x - game.camX, p.z - p.y, "#fde047", 16);
            addFloatText("💥 METEOR SLAM!!", p.x - game.camX, p.z - p.y - 88, "#fde047");
            const slamBase = 16 + p.level * 5 + Math.round((p.stats.kick + p.stats.strength) * 0.4);
            for (const e of game.enemies) {
              if (e.state === "ko") continue;
              if (Math.hypot(e.x - p.x, e.z - p.z) <= 150 && Math.abs((e.y || 0) - p.y) <= 68) {
                damageEnemy(e, computePlayerScaledDamage(slamBase, e), Math.sign(e.x - p.x || 1) * 14, true, 9.5);
              }
            }
            for (let ci = game.crates.length - 1; ci >= 0; ci--) {
              const cr = game.crates[ci];
              if (Math.hypot(cr.x - p.x, cr.z - p.z) <= 145) {
                if (damageBreakableCrate(cr, 30)) game.crates.splice(ci, 1);
              }
            }
            for (const ch of game.chests) {
              if (!ch.opened && Math.hypot(ch.x - p.x, ch.z - p.z) <= 115 && Math.abs((ch.y || 0) - p.y) <= 36) {
                openTreasureChest(ch);
              }
            }
            for (const mb of game.mysteryBoxes) {
              if (!mb.opened && Math.hypot(mb.x - p.x, mb.z - p.z) <= 115 && Math.abs((mb.y || 0) - p.y) <= 78) {
                triggerMysteryBox(mb);
              }
            }
            p.state = "idle";
            p.stateTimer = 0;
          } else if (p.state === "jump" || p.state === "jumpkick") {
            p.state = "idle";
            p.stateTimer = 0;
            p.squashX = 1.26;
            p.squashY = 0.76;
            if (!p.inWater) spawnActionDust(p.x, p.z, p.y || 0, 0, 4);
          }
        }
      } else {
        p.y = targetFloorY;
      }
    }

    if ((game.zoneGateCooldown || 0) > 0) game.zoneGateCooldown--;

    // Unified Smooth City-Archway & Connected Underpass Gate Transitions (Special Arenas & B1 Underpasses / Alpine Ridges!)
    const canGateRight =
      (zone.walkRight !== null && zone.walkRight !== undefined) ||
      Boolean(zone.isUnderground && zone.walkRightSub && zone.walkRightSub.id);
    const canGateLeft =
      (zone.walkLeft !== null && zone.walkLeft !== undefined) ||
      Boolean(zone.isUnderground && zone.walkLeftSub && zone.walkLeftSub.id);

    if (
      (!game.openWorldMode || isSpecialArenaOpenWorld() || zone.isUnderground) &&
      (game.zoneGateCooldown || 0) <= 0 &&
      canGateRight &&
      !p.inWater &&
      ((p.x >= zone.width - 68 && inputDx > 0) ||
        (p.x >= zone.width - 148 && (justPressed["KeyE"] || justPressed["Enter"])))
    ) {
      if (zone.walkRight !== null && zone.walkRight !== undefined) {
        startSceneTransition({
          targetZoneId: zone.walkRight,
          spawnX: 175,
          verticalLevel: game.verticalLevel || 0,
          speakArrival: false,
          kind: "gate_right"
        });
      } else if (zone.walkRightSub && zone.walkRightSub.id) {
        const nextCell =
          window.ZCR && window.ZCR.getCitySubDistrictById
            ? window.ZCR.getCitySubDistrictById(zone.parentZoneId !== undefined ? zone.parentZoneId : game.zoneIndex, zone.walkRightSub.id)
            : null;
        startSceneTransition({
          targetZoneId: zone.parentZoneId !== undefined ? zone.parentZoneId : game.zoneIndex,
          subDistrict: nextCell || { id: zone.walkRightSub.id, shortLabel: zone.walkRightSub.name },
          spawnX: 175,
          verticalLevel: game.verticalLevel || -1,
          speakArrival: false,
          kind: "gate_right"
        });
      }
      return;
    }

    if (
      (!game.openWorldMode || isSpecialArenaOpenWorld() || zone.isUnderground) &&
      (game.zoneGateCooldown || 0) <= 0 &&
      canGateLeft &&
      !p.inWater &&
      ((p.x <= 68 && inputDx < 0) ||
        (p.x <= 148 && (justPressed["KeyE"] || justPressed["Enter"])))
    ) {
      if (zone.walkLeft !== null && zone.walkLeft !== undefined) {
        const prevId = zone.walkLeft;
        const vLvl = game.verticalLevel || 0;
        const targetPrev = vLvl && buildSubLevelZone ? buildSubLevelZone(ZONES[prevId], vLvl) : ZONES[prevId];
        startSceneTransition({
          targetZoneId: prevId,
          spawnX: Math.max(175, targetPrev.width - 175),
          verticalLevel: vLvl,
          speakArrival: false,
          kind: "gate_left"
        });
      } else if (zone.walkLeftSub && zone.walkLeftSub.id) {
        const baseZId = zone.parentZoneId !== undefined ? zone.parentZoneId : game.zoneIndex;
        const prevCell =
          window.ZCR && window.ZCR.getCitySubDistrictById
            ? window.ZCR.getCitySubDistrictById(baseZId, zone.walkLeftSub.id)
            : null;
        const subArg = prevCell || { id: zone.walkLeftSub.id, shortLabel: zone.walkLeftSub.name };
        const targetPrev = buildSubLevelZone ? buildSubLevelZone(ZONES[baseZId], game.verticalLevel || -1, subArg) : zone;
        startSceneTransition({
          targetZoneId: baseZId,
          subDistrict: subArg,
          spawnX: Math.max(175, targetPrev.width - 175),
          verticalLevel: game.verticalLevel || -1,
          speakArrival: false,
          kind: "gate_left"
        });
      }
      return;
    }

    if (game.openWorldMode && !isSpecialArenaOpenWorld()) {
      p.x = Math.max(55, Math.min(getCurOpenWorldW() - 55, p.x));
      p.z = Math.max(55, Math.min(getCurOpenWorldH() - 55, p.z));
      if (!Number.isFinite(game.isoCamX)) game.isoCamX = p.x;
      if (!Number.isFinite(game.isoCamZ)) game.isoCamZ = p.z;
      if (game.mapPanReturning && !game.mapPanDragging && !game.mapPanMinimapDrag) {
        game.mapPanX = (game.mapPanX || 0) * 0.80;
        game.mapPanZ = (game.mapPanZ || 0) * 0.80;
        if (Math.hypot(game.mapPanX, game.mapPanZ) < 1.5) {
          game.mapPanX = 0;
          game.mapPanZ = 0;
          game.mapPanReturning = false;
        }
      }
      const clampedPan = clampMapPan(game.mapPanX || 0, game.mapPanZ || 0);
      game.mapPanX = clampedPan.x;
      game.mapPanZ = clampedPan.z;
      const panLerp = game.mapPanDragging || game.mapPanMinimapDrag ? 0.52 : 0.16;
      game.isoCamX += (p.x + game.mapPanX - game.isoCamX) * panLerp;
      game.isoCamZ += (p.z + game.mapPanZ - game.isoCamZ) * panLerp;
      game.camX = Math.max(0, Math.min(getCurOpenWorldW() - VIEW_W, game.isoCamX - VIEW_W * 0.5));

      // ZERO-FADE SEAMLESS CITY & SUB-DISTRICT STREAMING (Walk freely across all Swiss cities & multi-district global cities like Shanghai!)
      if (getExactCityCellAt || getDistrictAt) {
        const curDist = getExactCityCellAt ? getExactCityCellAt(p.x, p.z) : getDistrictAt(p.x, p.z);
        const curDKey = curDist ? getOpenWorldDistrictKey(curDist) : null;
        if (curDist && (curDist.zoneId !== game.zoneIndex || (curDist.subDistrict && curDKey !== game.currentSubDistrictKey))) {
          const newZ = ZONES[curDist.zoneId];
          if (newZ) {
            const changedZone = curDist.zoneId !== game.zoneIndex;
            const prevRespKey =
              game.currentSubDistrictKey && typeof game.currentSubDistrictKey === "string" && game.currentSubDistrictKey.includes("_")
                ? `${game.currentSubDistrictKey}_0`
                : getRespawnKey(game.zoneIndex, 0);
            const prevResp = game.zoneRespawnState && game.zoneRespawnState[prevRespKey];
            if (prevResp && prevResp.killedSlots && prevResp.killedSlots.size > 0) {
              prevResp.playerHasLeftSinceKill = true;
            }
            game.zoneIndex = curDist.zoneId;
            game.activeZoneObj = newZ;
            game.currentSubDistrictKey = curDKey;
            game.visitedCities.add(newZ.city);
            if (!game.visitedZones) game.visitedZones = new Set();
            game.visitedZones.add(curDist.zoneId);
            game.bannerTimer = 115;
            const sName =
              (curDist.subDistrict && curDist.subDistrict.shortLabel) ||
              (getZoneShortName ? getZoneShortName(newZ) : newZ.shortName);
            let cityLabel = newZ.city;
            if (curDist.zoneId === 24 && window.ZCR && window.ZCR.getYrdActiveCityKey) {
              const nextYrd = window.ZCR.getYrdActiveCityKey(p.x, p.z, curDist);
              const yrdMeta = window.ZCR.YRD_CITY_MINIMAP_META && window.ZCR.YRD_CITY_MINIMAP_META[nextYrd];
              if (yrdMeta) cityLabel = yrdMeta.fullLabel;
              if (game._lastYrdCity && game._lastYrdCity !== nextYrd && yrdMeta) {
                addFloatText(`🏙️ ENTERING ${yrdMeta.fullLabel} • MINIMAP SWITCHED`, VIEW_W / 2, 134, yrdMeta.borderColor || "#38bdf8");
              }
              game._lastYrdCity = nextYrd;
            }
            addFloatText(`📍 ${sName} • ${cityLabel}`, VIEW_W / 2, 162, "#fde047");
            game.verticalPortals = buildOpenWorldSidewalkPortals(curDist, newZ);
            spawnOpenWorldDistrictEnemies(curDist);
            if (changedZone && audio && audio.playMusic && audio.getMusicTrackForZone) {
              audio.playMusic(audio.getMusicTrackForZone(newZ));
            }
          }
        }
      }
    } else {
      p.x = Math.max(42, Math.min(zone.width - 42, p.x));
      const maxCamX = Math.max(0, zone.width - VIEW_W);
      const targetCam = Math.max(0, Math.min(maxCamX, p.x - VIEW_W * 0.46));
      if (!Number.isFinite(game.camX)) game.camX = targetCam;
      game.camX += (targetCam - game.camX) * 0.24;
      // Hard safety envelope: guarantee the hero NEVER walks off-screen!
      if (p.x - game.camX < 180) game.camX = p.x - 180;
      else if (p.x - game.camX > VIEW_W - 180) game.camX = p.x - (VIEW_W - 180);
      game.camX = Math.max(0, Math.min(maxCamX, game.camX));

      // Smooth True 45° Isometric Camera Follow + Optional Mouse Map Pan!
      if (game.mapPanReturning && !game.mapPanDragging && !game.mapPanMinimapDrag) {
        game.mapPanX = (game.mapPanX || 0) * 0.80;
        game.mapPanZ = (game.mapPanZ || 0) * 0.80;
        if (Math.hypot(game.mapPanX, game.mapPanZ) < 1.5) {
          game.mapPanX = 0;
          game.mapPanZ = 0;
          game.mapPanReturning = false;
        }
      }
      const targetIsoX = Math.max(160, Math.min(zone.width - 160, p.x + (game.mapPanX || 0)));
      const minIsoZ = zone.isUnderground ? 355 : 440;
      const maxIsoZ = zone.isUnderground ? 730 : 640;
      const targetIsoZ = Math.max(minIsoZ, Math.min(maxIsoZ, p.z - 16 + (game.mapPanZ || 0)));
      if (!Number.isFinite(game.isoCamX)) game.isoCamX = targetIsoX;
      if (!Number.isFinite(game.isoCamZ)) game.isoCamZ = targetIsoZ;
      const arenaLerp = game.mapPanDragging ? 0.52 : 0.16;
      game.isoCamX += (targetIsoX - game.isoCamX) * arenaLerp;
      game.isoCamZ += (targetIsoZ - game.isoCamZ) * arenaLerp;
    }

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
      for (const mb of game.mysteryBoxes) {
        if (!mb.opened && Math.abs(tw.x - mb.x) < 40 && Math.abs(tw.z - mb.z) < 38) {
          triggerMysteryBox(mb);
        }
      }
      if (tw.x < game.camX - 100 || tw.x > game.camX + VIEW_W + 100) game.thrownWeapons.splice(i, 1);
    }

    // Update Skill Projectiles (with 2.5D Vector Aiming & Homing Lock-On!) & Fighter Jet Missiles!
    for (let i = game.chaosOrbs.length - 1; i >= 0; i--) {
      const orb = game.chaosOrbs[i];
      if (orb.targetEnemy && orb.targetEnemy.state !== "ko" && orb.targetEnemy.hp > 0) {
        const tx = orb.targetEnemy.x;
        const tz = orb.targetEnemy.z;
        const ty = (orb.targetEnemy.y || 0) + (orb.targetEnemy.isAerial ? 14 : 38);
        const dx = tx - orb.x;
        const dz = tz - orb.z;
        const dy = ty - (orb.y || 44);
        const spd = Math.max(13.5, Math.hypot(orb.vx || 0, orb.vz || 0));
        const dist = Math.max(1, Math.hypot(dx, dz));
        orb.vx = (dx / dist) * spd;
        orb.vz = (dz / dist) * spd * 0.85;
        orb.y = (orb.y || 44) + dy * 0.24;
      }
      orb.x += orb.vx || 0;
      if (orb.vz) orb.z = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), orb.z + orb.vz));
      if (orb.vy) orb.y = Math.max(8, (orb.y || 44) + orb.vy);
      if (orb.homingJet) {
        let bestTarget = null;
        let bestDist = 720;
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          const dx = (e.x - orb.x) * Math.sign(orb.vx || 1);
          if (dx >= -40 && dx < bestDist) {
            bestDist = dx;
            bestTarget = e;
          }
        }
        if (bestTarget) {
          const targetY = (bestTarget.y || 0) + (bestTarget.isAerial ? 12 : 36);
          orb.y += (targetY - (orb.y || 44)) * 0.22;
          orb.z += (bestTarget.z - orb.z) * 0.2;
        }
      }
      orb.life--;
      if (orb.pierce) {
        // ANY piercing player projectile (basic ranged arrows/bolts, skills [1]-[4], tank MG!) can smash crates & open ? Mystery Boxes!
        for (const mb of game.mysteryBoxes) {
          if (!mb.opened && Math.hypot(orb.x - mb.x, orb.z - mb.z) < 66) triggerMysteryBox(mb);
        }
        if (orb.isBasicRanged) {
          for (let ci = game.crates.length - 1; ci >= 0; ci--) {
            const cr = game.crates[ci];
            const cKey = `cr_${cr.id}`;
            if ((!orb.hitSet || !orb.hitSet.has(cKey)) && Math.abs(orb.x - cr.x) < 34 && Math.abs(orb.z - cr.z) < 34) {
              if (orb.hitSet) orb.hitSet.add(cKey);
              if (damageBreakableCrate(cr, 10 + p.level * 2)) game.crates.splice(ci, 1);
            }
          }
        }
        if (game.vaultCouriers && game.vaultCouriers.length > 0) {
          for (let vi = game.vaultCouriers.length - 1; vi >= 0; vi--) {
            const vc = game.vaultCouriers[vi];
            const vKey = `vc_${vc.id}`;
            if ((!orb.hitSet || !orb.hitSet.has(vKey)) && Math.abs(orb.x - vc.x) < 52 && Math.abs(orb.z - vc.z) < 48) {
              if (orb.hitSet) orb.hitSet.add(vKey);
              if (damageVaultCourier(vc, orb.damage || 18, Math.sign(orb.vx || 1))) game.vaultCouriers.splice(vi, 1);
            }
          }
        }
        for (const e of game.enemies) {
          if (e.state === "ko" || (orb.hitSet && orb.hitSet.has(e.id))) continue;
          const altOk = !orb.isJetWeapon || Math.abs((orb.y || 44) - ((e.y || 0) + (e.isAerial ? 12 : 38))) < 78;
          if (altOk && Math.abs(orb.x - e.x) < 54 && Math.abs(orb.z - e.z) < 52) {
            if (orb.hitSet) orb.hitSet.add(e.id);
            if (orb.lifestealOnHit) {
              p.hp = Math.min(p.maxHp, p.hp + orb.lifestealOnHit);
            }
            if (orb.bonusChfOnHit) {
              p.chf += orb.bonusChfOnHit;
              addFloatText(`+CHF ${orb.bonusChfOnHit}`, e.x - game.camX, e.z - 86, "#facc15");
            }
            if (orb.stunTicks) {
              e.stunTimer = Math.max(e.stunTimer || 0, orb.stunTicks);
            }
            let rDmg = computePlayerScaledDamage(orb.damage, e);
            if (orb.isBasicRanged && (hasUnlockedPassive(p, "eagle_eye") || hasUnlockedPassive(p, "crit") || p.searingTimer > 0) && Math.random() < 0.28) {
              rDmg = Math.round(rDmg * 1.85);
              addFloatText(`CRIT ${rDmg}!`, e.x - game.camX, e.z - (e.y || 0) - 96, "#fde047");
            }
            addHitSparks(orb.x - game.camX, orb.z - (orb.y || 44), orb.color || "#fde047", orb.isBasicRanged ? 8 : 10);
            damageEnemy(e, rDmg, Math.sign(orb.vx || 1) * (orb.isBasicRanged ? 7.5 : 9), orb.visualKind === "shockwave");
          }
        }
        if (orb.life <= 0 || orb.x < 30 || orb.x > getWorldMaxX(zone) + 12) game.chaosOrbs.splice(i, 1);
        continue;
      }
      // Single-Target Basic Ranged Hero Arrow / Magic Bolt: Clean Direct Hit (NO phantom explosion when expiring at max range!)
      if (orb.isBasicRanged) {
        let hitSomething = false;
        for (let ci = game.crates.length - 1; ci >= 0; ci--) {
          const cr = game.crates[ci];
          if (Math.abs(orb.x - cr.x) < 34 && Math.abs(orb.z - cr.z) < 34) {
            hitSomething = true;
            addHitSparks(orb.x - game.camX, orb.z - (orb.y || 44), orb.color || "#fde047", 7);
            if (damageBreakableCrate(cr, 10 + p.level * 2)) game.crates.splice(ci, 1);
            break;
          }
        }
        if (!hitSomething) {
          for (const mb of game.mysteryBoxes) {
            if (!mb.opened && Math.hypot(orb.x - mb.x, orb.z - mb.z) < 66) {
              hitSomething = true;
              triggerMysteryBox(mb);
              break;
            }
          }
        }
        if (!hitSomething && game.vaultCouriers && game.vaultCouriers.length > 0) {
          for (let vi = game.vaultCouriers.length - 1; vi >= 0; vi--) {
            const vc = game.vaultCouriers[vi];
            if (Math.abs(orb.x - vc.x) < 44 && Math.abs(orb.z - vc.z) < 44) {
              hitSomething = true;
              if (damageVaultCourier(vc, orb.damage || 16, Math.sign(orb.vx || 1))) game.vaultCouriers.splice(vi, 1);
              break;
            }
          }
        }
        if (!hitSomething) {
          for (const e of game.enemies) {
            if (e.state === "ko" || e.hp <= 0) continue;
            if (Math.abs(orb.x - e.x) < 48 && Math.abs(orb.z - e.z) < 46) {
              hitSomething = true;
              let rDmg = computePlayerScaledDamage(orb.damage, e);
              if ((hasUnlockedPassive(p, "eagle_eye") || hasUnlockedPassive(p, "crit") || p.searingTimer > 0) && Math.random() < 0.28) {
                rDmg = Math.round(rDmg * 1.85);
                addFloatText(`CRIT ${rDmg}!`, e.x - game.camX, e.z - (e.y || 0) - 96, "#fde047");
              }
              addHitSparks(orb.x - game.camX, orb.z - (orb.y || 44), orb.color || "#fde047", 8);
              damageEnemy(e, rDmg, Math.sign(orb.vx || 1) * 6.5, false);
              break;
            }
          }
        }
        if (hitSomething || orb.life <= 0 || orb.x < 30 || orb.x > getWorldMaxX(zone) + 12) {
          game.chaosOrbs.splice(i, 1);
        }
        continue;
      }
      let exploded = orb.life <= 0 || orb.x < 40 || orb.x > getWorldMaxX(zone) + 4;
      // ALL skill orbs, ult projectiles & tank shells also smash open Serendipity (?) Boxes on contact!
      if (!exploded && Array.isArray(game.mysteryBoxes)) {
        for (const mb of game.mysteryBoxes) {
          if (!mb.opened && Math.hypot(orb.x - mb.x, orb.z - mb.z) < 66) {
            triggerMysteryBox(mb);
            exploded = true;
            break;
          }
        }
      }
      // 🛡️ 坦克大战: Player Tank Shells Blast Apart Destructible Red-Brick Fortress Walls!
      if (!exploded && orb.isTankShell && game.crates && game.crates.length > 0) {
        for (let ci = game.crates.length - 1; ci >= 0; ci--) {
          const cr = game.crates[ci];
          if (Math.abs(orb.x - cr.x) < 36 && Math.abs(orb.z - cr.z) < 34) {
            exploded = true;
            if (damageBreakableCrate(cr, 28)) {
              game.crates.splice(ci, 1);
            }
            break;
          }
        }
      }
      if (!exploded) {
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          const altOk = !orb.isJetWeapon || Math.abs((orb.y || 44) - ((e.y || 0) + (e.isAerial ? 12 : 38))) < 82;
          if (altOk && Math.abs(orb.x - e.x) < 54 && Math.abs(orb.z - e.z) < 56) {
            exploded = true;
            break;
          }
        }
      }
      if (exploded) {
        addHitSparks(orb.x - game.camX, orb.z - orb.y, orb.color || "#4ade80", orb.isTankShell ? 24 : orb.homingJet ? 18 : 12);
        const blastR = orb.isTankShell ? 138 : orb.homingJet ? 125 : orb.isPlantPea ? 54 : orb.quillPoison ? 62 : 88;
        let hitArmor = false;
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          if (Math.hypot(orb.x - e.x, orb.z - e.z) <= blastR) {
            if (orb.stunTicks) e.stunTimer = Math.max(e.stunTimer || 0, orb.stunTicks);
            if (orb.frostPea) {
              e.frostSlowTimer = Math.max(e.frostSlowTimer || 0, 150);
              addHitSparks(e.x - game.camX, e.z - 38, "#38bdf8", 7);
            }
            if (orb.poisonRoot) e.rootTimer = Math.max(e.rootTimer || 0, 150);
            if (orb.quillPoison) {
              // 🦔 Quillbeast Passive Venom: Slows Enemy Movement Speed & Attack Speed!
              e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 210);
              e.quillPoisonTick = 40;
              addHitSparks(e.x - game.camX, e.z - (e.y || 0) - 36, "#4ade80", 7);
              addFloatText("☠️ QUILL VENOM (SLOW)!", e.x - game.camX, e.z - (e.y || 0) - 82, "#4ade80");
            }
            if (orb.venomTicks) {
              e.rootTimer = Math.max(e.rootTimer || 0, 120);
              e.rootDotTick = 22;
            }
            const armorBonus = orb.isTankShell && (e.isEnemyTank || e.isTurret) ? 1.55 : 1.0;
            if (orb.isTankShell && (e.isEnemyTank || e.isTurret)) hitArmor = true;
            damageEnemy(
              e,
              Math.round(computePlayerScaledDamage(orb.damage, e) * armorBonus),
              e.isTurret ? 0 : Math.sign(orb.vx || 1) * (orb.quillPoison ? 4 : orb.isTankShell ? 16 : 14),
              !orb.quillPoison && !e.isTurret && !e.isEnemyTank
            );
          }
        }
        if (orb.isTankShell) {
          triggerImpact(2, 8, 5);
          if (hitArmor && audio.sfxTankExplode) audio.sfxTankExplode();
          game.groundWaves.push({ x: orb.x, z: orb.z, radius: 16, maxRadius: 115, life: 16, maxLife: 16, isPlayerWave: true });
        }
        game.chaosOrbs.splice(i, 1);
      }
    }

    // Update Persistent Ground / Sky Spell Zones (Classic + All New Swiss Canton Skill Zones!)
    for (let zi = game.spellZones.length - 1; zi >= 0; zi--) {
      const sz = game.spellZones[zi];
      sz.timer--;
      if (sz.damage > 0 || sz.healPlayer > 0) {
        sz.tickCd--;
        if (sz.tickCd <= 0) {
          sz.tickCd = 38;
          if (sz.healPlayer > 0 && Math.hypot(p.x - sz.x, (p.z - sz.z) * 1.35) <= sz.radius + 35) {
            p.hp = Math.min(p.maxHp, p.hp + sz.healPlayer);
          }
          if (sz.damage > 0) {
            for (const e of game.enemies) {
              if (e.state === "ko") continue;
              if (Math.hypot(e.x - sz.x, (e.z - sz.z) * 1.35) <= sz.radius) {
                if (sz.kind === "blizzard" || sz.kind === "market_freeze" || sz.kind === "santis_avalanche") {
                  e.stunTimer = Math.max(e.stunTimer || 0, 28);
                }
                if (sz.kind === "earthquake" || sz.kind === "alpine_cataclysm" || sz.kind === "grand_tourbillon") {
                  e.stunTimer = Math.max(e.stunTimer || 0, 36);
                }
                if (sz.kind === "acid_flask" || sz.kind === "chrono_slow") {
                  e.quillPoisonTimer = Math.max(e.quillPoisonTimer || 0, 90);
                }
                if (sz.pullCenter) {
                  const prevPX = e.x;
                  const prevPZ = e.z;
                  e.x += Math.sign(sz.x - e.x) * 14;
                  e.z += Math.sign(sz.z - e.z) * 6;
                  clampEnemyToOpenWorld(e, prevPX, prevPZ);
                }
                const zDmg =
                  sz.kind === "death_decay"
                    ? Math.max(14, Math.round(e.maxHp * 0.08))
                    : computePlayerScaledDamage(sz.damage, e);
                damageEnemy(e, zDmg, 0, sz.kind === "earthquake" || sz.kind === "santis_avalanche");
              }
            }
          }
        }
      }
      if (sz.timer <= 0) game.spellZones.splice(zi, 1);
    }

    // Update Summoned Companions, Blademaster Illusions & ?-Box Friendly Animal Allies!
    for (let i = game.summons.length - 1; i >= 0; i--) {
      const sm = game.summons[i];
      sm.timer--;
      if (sm.timer <= 0) {
        game.summons.splice(i, 1);
        continue;
      }
      if (sm.atkCd > 0) sm.atkCd--;
      if (sm.atkAnim > 0) sm.atkAnim--;
      if ((sm.diveTimer || 0) > 0) sm.diveTimer--;

      const isWarHawk = Boolean(sm.isAnimalAlly && sm.beastKind === "war_hawk");
      const isQuillbeast = Boolean(sm.isAnimalAlly && sm.beastKind === "quillbeast");
      const isBoarAlly = Boolean(sm.isAnimalAlly && sm.beastKind === "boar");
      const isBladeIllusion = sm.kind === "blade_clone";

      // 🦅 1. THUNDER WAR HAWK (猛禽 / 战鹰): Orbits overhead, grants Aerial Vision, & Dive-Bombs with Lightning + Entangle!
      // Prioritizes Bosses / Chiefs / Elite Heroes & scales attack frequency directly with Player Attack Speed!
      if (isWarHawk) {
        sm.orbitAngle = (sm.orbitAngle || 0) + 0.044;
        const orbitX = Math.max(58, Math.min(getWorldMaxX(zone), p.x + Math.cos(sm.orbitAngle) * 82));
        const orbitZ = Math.max(getWorldMinZ() + 10, Math.min(getWorldMaxZ() - 10, p.z + Math.sin(sm.orbitAngle) * 26));
        const hoverAlt = (sm.diveTimer || 0) > 0 ? 46 : 90 + Math.sin(performance.now() * 0.008 + sm.id) * 8;
        sm.y += (hoverAlt - (sm.y || 88)) * 0.22;

        // Prioritize Boss / Syndicate Chief / Elite Spellcaster Targets within Aerial Vision (560px)!
        let priorityFoe = null;
        let bestScore = -999999;
        for (const e of game.enemies) {
          if (e.state === "ko") continue;
          const d = Math.hypot(e.x - p.x, e.z - p.z);
          if (d > 560) continue;
          const heroPri =
            e.type === "boss"
              ? 3000
              : e.isAirportCriminal
              ? 2200
              : (e.enemySkills && e.enemySkills.length >= 3) || (e.level || 1) >= 4
              ? 1100
              : 0;
          const score = heroPri - d;
          if (score > bestScore) {
            bestScore = score;
            priorityFoe = e;
          }
        }

        if (priorityFoe && sm.atkCd <= 0) {
          // Attack-speed scaling: Faster player attack/haste -> Faster War Hawk dive-bomb bombardment!
          const hasteMult = getPlayerAttackHasteMult(p);
          sm.atkCd = Math.max(13, Math.round(54 / hasteMult));
          sm.atkAnim = 16;
          sm.diveTimer = 16;
          sm.facing = priorityFoe.x >= sm.x ? 1 : -1;
          sm.x += (priorityFoe.x - sm.x) * 0.52;
          sm.z += (priorityFoe.z - sm.z) * 0.52;

          // Crackling Sky-Lightning Strike + Entangle Effect (缠绕)!
          if (audio.sfxChainLightning) audio.sfxChainLightning();
          else audio.sfxManaBurn();
          game.spellBeams.push({
            x1: sm.x,
            y1: sm.z - (sm.y || 72),
            x2: priorityFoe.x,
            y2: priorityFoe.z - (priorityFoe.y || 0) - 36,
            color: "#38bdf8",
            timer: 14
          });
          game.spellBeams.push({
            x1: sm.x + 4,
            y1: sm.z - (sm.y || 72),
            x2: priorityFoe.x,
            y2: priorityFoe.z - (priorityFoe.y || 0) - 36,
            color: "#fde047",
            timer: 10
          });
          priorityFoe.rootTimer = Math.max(priorityFoe.rootTimer || 0, 96);
          priorityFoe.rootDotTick = 32;
          addHitSparks(priorityFoe.x - game.camX, priorityFoe.z - (priorityFoe.y || 0) - 38, "#38bdf8", 10);
          addFloatText("⚡🦅 HAWK LIGHTNING + ENTANGLE!", priorityFoe.x - game.camX, priorityFoe.z - (priorityFoe.y || 0) - 92, "#7dd3fc");
          const hawkDmg = computePlayerScaledDamage(18 + p.level * 4, priorityFoe);
          damageEnemy(priorityFoe, hawkDmg, sm.facing * 6, false);
        } else {
          const prevX = sm.x;
          const prevZ = sm.z;
          const dxH = orbitX - sm.x;
          const dzH = orbitZ - sm.z;
          const distH = Math.hypot(dxH, dzH);
          // Fixed intrinsic War Hawk flight speed (NEVER sped up by the hero's Swiss Watch!)
          const hawkSpd = p.inFighterJet ? 11.5 : getSummonIntrinsicMoveSpeed(sm);
          if (distH > 0.5) {
            const stepH = Math.min(distH * 0.22, hawkSpd);
            sm.x += (dxH / distH) * stepH;
            sm.z += (dzH / distH) * stepH;
          }
          if (Math.abs(sm.x - prevX) > 0.25 || Math.abs(sm.z - prevZ) > 0.25) {
            sm.facing = getScreenFacingForDelta(sm.x - prevX, sm.z - prevZ, sm.facing);
          }
        }
        continue;
      }

      if (sm.isAnimalAlly && !isFlyingOrWaterSummon(sm) && (sm.y > 0 || (sm.vy || 0) !== 0)) {
        sm.y += sm.vy || 0;
        sm.vy = (sm.vy || 0) - 0.8;
        if (sm.y <= 0) {
          sm.y = 0;
          sm.vy = 0;
        }
      }

      const isTurret = sm.kind === "serpent_ward";
      const isFederer = sm.kind === "federer_ally";
      const isRangedSummon =
        isTurret ||
        isFederer ||
        isQuillbeast ||
        sm.kind === "water_elemental" ||
        sm.kind === "phoenix" ||
        sm.kind === "owl_companion" ||
        sm.kind === "gold_drone";
      const canCrossWater = isFlyingOrWaterSummon(sm);
      const waterLineZ = zone.hasSwimmableLake ? (zone.waterZStart || 590) : 9999;

      let nearest = null;
      let bestD = 580;
      for (const e of game.enemies) {
        if (e.state === "ko") continue;
        // Ground-bound melee allies & Blademaster illusions CANNOT wade into rivers/lakes after deep-water enemies!
        if (!canCrossWater && !isRangedSummon && e.inWater && e.z > waterLineZ + 12) continue;
        const d = Math.hypot(e.x - sm.x, e.z - sm.z);
        if (d < bestD) {
          bestD = d;
          nearest = e;
        }
      }

      if (nearest) {
        sm.facing = getScreenFacingForDelta(nearest.x - sm.x, nearest.z - sm.z, sm.facing);
        const moveSpd = getSummonIntrinsicMoveSpeed(sm);
        const desiredRange = isFederer ? 225 : isQuillbeast ? 210 : isRangedSummon ? 190 : 48;
        if (!isTurret && bestD > desiredRange) {
          const prevSX = sm.x;
          const prevSZ = sm.z;
          let nextSX = Math.max(54, Math.min(getWorldMaxX(zone), sm.x + Math.sign(nearest.x - sm.x) * moveSpd));
          let nextSZ = clampSummonZToDryLand(sm, sm.z + Math.sign(nearest.z - sm.z) * 2.5, zone);
          if (!canCrossWater) {
            if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
              const sOW = resolveOpenWorldBuildingCollision(prevSX, prevSZ, nextSX, nextSZ, ZONES, 20);
              nextSX = sOW.x;
              nextSZ = sOW.z;
            } else {
              const maxDryZ = zone.hasSwimmableLake ? Math.min(Z_MAX, (zone.waterZStart || 590) - 8) : Z_MAX;
              const sObs = resolveWorldObstacleCollision(prevSX, prevSZ, nextSX, nextSZ, sm.y || 0, { maxZ: maxDryZ });
              nextSX = sObs.x;
              nextSZ = sObs.z;
              if (sObs.blockedX && sObs.hitBox) {
                const detourDir = nearest.z >= sObs.hitBox.cz ? 1 : -1;
                nextSZ = clampSummonZToDryLand(sm, nextSZ + detourDir * 2.8, zone);
              }
            }
          }
          sm.x = nextSX;
          sm.z = nextSZ;
        } else {
          sm.z = clampSummonZToDryLand(sm, sm.z, zone);
        }
        const maxAtkDist = isFederer ? 420 : isQuillbeast ? 310 : isRangedSummon ? 360 : 78;
        if (sm.atkCd <= 0 && bestD <= maxAtkDist) {
          sm.atkCd = isFederer
            ? 28
            : isQuillbeast
            ? 32
            : sm.kind === "phoenix"
            ? 26
            : isBladeIllusion
            ? 30
            : sm.isAnimalAlly
            ? 28
            : 38;
          sm.atkAnim = 15;
          if (isFederer) {
            const ang = Math.atan2(nearest.z - sm.z, nearest.x - sm.x);
            if (audio.sfxTennisAce) audio.sfxTennisAce();
            game.chaosOrbs.push({
              id: uidCounter++,
              x: sm.x + sm.facing * 24,
              z: sm.z,
              y: 38,
              vx: Math.cos(ang) * 13.5,
              vz: Math.sin(ang) * 13.5,
              vy: 0,
              damage: 20 + p.level * 4,
              visualKind: "tennis_ace",
              color: "#bef264",
              life: 36,
              targetEnemy: nearest
            });
            continue;
          }
          if (isQuillbeast) {
            // 🦔 QUILLBEAST / 刀背兽（豪猪）: Shoots Venom-Tipped Spine Quills that slow Move Speed & Attack Speed!
            const ang = Math.atan2(nearest.z - sm.z, nearest.x - sm.x);
            audio.sfxPunch();
            game.chaosOrbs.push({
              id: uidCounter++,
              x: sm.x + sm.facing * 20,
              z: sm.z,
              y: 26,
              vx: Math.cos(ang) * 12.2,
              vz: Math.sin(ang) * 12.2,
              vy: 0,
              damage: 14 + p.level * 3,
              quillPoison: true,
              visualKind: "quill_venom",
              color: "#4ade80",
              life: 34,
              targetEnemy: nearest
            });
            continue;
          }
          if (sm.isAnimalAlly && sm.beastKind !== "bear" && sm.y === 0) {
            sm.vy = isBoarAlly ? 3.2 : 4.2;
          }
          if (isBladeIllusion) {
            // 剑圣镜像分身 (Illusion Decoy): Deals ONLY tiny symbolic illusion chip damage (1–3 HP), NOT heavy real damage!
            const illusionDmg = Math.max(1, Math.min(3, 1 + Math.floor(p.level / 3)));
            addHitSparks(nearest.x - game.camX, nearest.z - (nearest.y || 0) - 36, "#7dd3fc", 5);
            damageEnemy(nearest, illusionDmg, sm.facing * 1.5, false);
            continue;
          }
          const isHeavyAlly = sm.isAnimalAlly && (sm.beastKind === "bear" || isBoarAlly);
          const smDmg =
            sm.isAnimalAlly && sm.beastKind === "bear"
              ? 22 + p.level * 5
              : isBoarAlly
              ? 19 + p.level * 4
              : sm.isAnimalAlly
              ? 17 + p.level * 4
              : 14 + p.level * 4;
          if (isRangedSummon) {
            game.spellBeams.push({
              x1: sm.x,
              y1: sm.z - sm.y - 28,
              x2: nearest.x,
              y2: nearest.z - 42,
              color: sm.kind === "phoenix" ? "#f97316" : sm.kind === "serpent_ward" ? "#eab308" : "#38bdf8",
              timer: 12
            });
          } else if (sm.isAnimalAlly) {
            addHitSparks(nearest.x - game.camX, nearest.z - (nearest.y || 0) - 36, "#4ade80", 7);
          }
          damageEnemy(nearest, computePlayerScaledDamage(smDmg, nearest), sm.facing * (isHeavyAlly ? 11 : 7), isHeavyAlly);
        }
      } else if (sm.kind !== "serpent_ward") {
        const followX = p.x - p.facing * 55;
        const dxFollow = followX - sm.x;
        const absDx = Math.abs(dxFollow);
        // Allies always walk at their own fixed intrinsic speed — wearing a Swiss Watch ONLY speeds up the hero!
        const allyWalkSpd = p.inFighterJet ? 11.0 : getSummonIntrinsicMoveSpeed(sm);
        const prevSX = sm.x;
        const prevSZ = sm.z;
        let nextSX = sm.x;
        let nextSZ = sm.z;
        if (absDx > 1350) {
          nextSX = Math.max(54, Math.min(getWorldMaxX(zone), p.x - p.facing * 64));
          nextSZ = clampSummonZToDryLand(sm, p.z, zone);
        } else if (absDx > 32) {
          nextSX = Math.max(54, Math.min(getWorldMaxX(zone), sm.x + Math.sign(dxFollow) * Math.min(absDx, allyWalkSpd)));
        }
        const targetFollowZ = clampSummonZToDryLand(sm, p.z, zone);
        if (Math.abs(targetFollowZ - nextSZ) > 14) {
          nextSZ = clampSummonZToDryLand(sm, nextSZ + Math.sign(targetFollowZ - nextSZ) * 2.8, zone);
        } else {
          nextSZ = clampSummonZToDryLand(sm, nextSZ, zone);
        }
        if (Math.abs(nextSX - prevSX) > 0.25 || Math.abs(nextSZ - prevSZ) > 0.25) {
          sm.facing = getScreenFacingForDelta(nextSX - prevSX, nextSZ - prevSZ, sm.facing);
        }
        if (!canCrossWater) {
          if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
            const sOW = resolveOpenWorldBuildingCollision(prevSX, prevSZ, nextSX, nextSZ, ZONES, 20);
            nextSX = sOW.x;
            nextSZ = sOW.z;
          } else {
            const maxDryZ = zone.hasSwimmableLake ? Math.min(Z_MAX, (zone.waterZStart || 590) - 8) : Z_MAX;
            const sObs = resolveWorldObstacleCollision(prevSX, prevSZ, nextSX, nextSZ, sm.y || 0, { maxZ: maxDryZ });
            nextSX = sObs.x;
            nextSZ = sObs.z;
            if (sObs.blockedX && sObs.hitBox) {
              const detourDir = p.z >= sObs.hitBox.cz ? 1 : -1;
              nextSZ = clampSummonZToDryLand(sm, nextSZ + detourDir * 2.8, zone);
            }
          }
        }
        sm.x = nextSX;
        sm.z = nextSZ;
      }
    }

    // Update Autonomous Zürich Combat Drones: Follow near Hero -> Fly away to hunt & kill enemies -> Return to Hero!
    if (p.drones && p.drones.length > 0) {
      const nowMs = performance.now();
      for (let di = p.drones.length - 1; di >= 0; di--) {
        const dr = p.drones[di];
        const hoverBaseY = p.inRobot ? 156 + di * 15 : 96 + di * 13;
        const offsetX = di === 0 ? -p.facing * 42 : di === 1 ? p.facing * 44 : -p.facing * 76;
        const offsetZ = di === 0 ? -12 : di === 1 ? 12 : -4;
        const homeX = Math.max(48, Math.min(getWorldMaxX(zone), p.x + offsetX));
        const homeZ = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), p.z + offsetZ));
        const homeY = (p.y || 0) + hoverBaseY;

        if (typeof dr.x !== "number" || Math.abs(dr.x - p.x) > 1350) {
          dr.x = homeX;
          dr.z = homeZ;
          dr.y = homeY;
          dr.vx = 0;
          dr.vz = 0;
        }

        if (dr.muzzleTimer > 0) dr.muzzleTimer--;
        if (dr.fireCd > 0) dr.fireCd--;

        // 1. Radar Scan: Lock onto a living enemy within wide radar range (distributing multi-drone targets!)
        const radarMax = dr.radarRange || 880;
        const livingInRadar = game.enemies.filter(
          (e) => e.state !== "ko" && Math.abs(e.x - p.x) <= radarMax
        );

        let targetEnemy = null;
        if (dr.targetId) {
          targetEnemy = livingInRadar.find((e) => e.id === dr.targetId) || null;
        }
        if (!targetEnemy && livingInRadar.length > 0) {
          livingInRadar.sort((a, b) => Math.abs(a.x - dr.x) - Math.abs(b.x - dr.x));
          targetEnemy = livingInRadar[di % livingInRadar.length] || livingInRadar[0];
          dr.targetId = targetEnemy ? targetEnemy.id : null;
        }
        if (!targetEnemy) {
          dr.targetId = null;
        }

        const flySpd = dr.flySpeed || (dr.tier === "strong" ? 10.4 : dr.tier === "medium" ? 8.8 : 7.4);
        const prevDrX = dr.x;

        if (targetEnemy) {
          // --- MODE: HUNT (Fly away from character out to the enemy & circle/strafe at attack range!) ---
          dr.mode = "hunt";
          const approachSide = dr.x <= targetEnemy.x ? -1 : 1;
          const standoff = 54 + (di % 3) * 20;
          const orbitWobble = Math.sin(nowMs * 0.007 + di * 2.1) * 16;
          const goalX = Math.max(52, Math.min(getWorldMaxX(zone), targetEnemy.x + approachSide * standoff + orbitWobble));
          const goalZ = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), targetEnemy.z + (di === 1 ? 10 : -8)));
          const goalY = Math.max(66, (targetEnemy.y || 0) + 74 + (di % 2) * 12);

          const dxGoal = goalX - dr.x;
          const dzGoal = goalZ - dr.z;
          const distGoal = Math.hypot(dxGoal, dzGoal);
          if (distGoal > 4) {
            const step = Math.min(distGoal, flySpd);
            dr.x += (dxGoal / distGoal) * step;
            dr.z += (dzGoal / distGoal) * step * 0.85;
          }
          dr.y += (goalY - (dr.y || 96)) * 0.16;
          dr.vx = dr.x - prevDrX;
          dr.facing = Math.abs(dr.vx) > 2.2 && Math.abs(targetEnemy.x - dr.x) > 130 ? (dr.vx >= 0 ? 1 : -1) : targetEnemy.x >= dr.x ? 1 : -1;

          // Fire once the drone has flown close to the enemy!
          const distToEnemy = Math.hypot(targetEnemy.x - dr.x, (targetEnemy.z - dr.z) * 1.35);
          if (dr.fireCd <= 0 && distToEnemy <= (dr.engageRange || 155)) {
            dr.facing = targetEnemy.x >= dr.x ? 1 : -1;
            dr.muzzleTimer = 9;
            dr.fireCd = dr.fireEvery || 44;
            dr.shotsLeft = (dr.shotsLeft || 1) - 1;
            if (audio.sfxDroneShot) audio.sfxDroneShot(dr.tier);

            const beamCol = dr.color || "#38bdf8";
            game.spellBeams.push({
              x1: dr.x + dr.facing * 14,
              y1: dr.z - dr.y + 6,
              x2: targetEnemy.x,
              y2: targetEnemy.z - (targetEnemy.y || 0) - 38,
              color: beamCol,
              timer: 10
            });
            const hitDmg = Math.max(6, Math.round((dr.dmg || 16) * (1 + (p.level - 1) * 0.16)));
            addHitSparks(targetEnemy.x - game.camX, targetEnemy.z - (targetEnemy.y || 0) - 38, beamCol, dr.isGunship ? 11 : 6);
            damageEnemy(targetEnemy, hitDmg, dr.facing * (dr.isGunship ? 8 : 3.5), Boolean(dr.isGunship && Math.random() < 0.35));

            // Strong Gunship Drone (CHF 3,000) AoE Micro-Missile Splash!
            if (dr.isGunship) {
              for (const other of game.enemies) {
                if (other.id !== targetEnemy.id && other.state !== "ko" && Math.abs(other.x - targetEnemy.x) <= 78 && Math.abs(other.z - targetEnemy.z) <= 52) {
                  damageEnemy(other, Math.round(hitDmg * 0.55), dr.facing * 5, false);
                }
              }
            }

            if (dr.shotsLeft <= 0) {
              addFloatText(t("droneDepletedToast"), dr.x - game.camX, dr.z - dr.y - 18, "#94a3b8");
              p.drones.splice(di, 1);
            }
          }
        } else {
          // --- MODE: RETURN -> ESCORT (Fly swiftly back to close formation near the character!) ---
          const dxHome = homeX - dr.x;
          const dzHome = homeZ - dr.z;
          const distHome = Math.hypot(dxHome, dzHome);
          if (distHome > 26) {
            dr.mode = "return";
            const retSpd = flySpd * 1.08;
            const step = Math.min(distHome, retSpd);
            dr.x += (dxHome / distHome) * step;
            dr.z += (dzHome / distHome) * step * 0.88;
            dr.y += (homeY - (dr.y || 96)) * 0.16;
            dr.vx = dr.x - prevDrX;
            dr.facing = dxHome >= 0 ? 1 : -1;
          } else {
            dr.mode = "escort";
            const escStep = distHome > 0.5 ? Math.min(distHome * 0.24, flySpd) : 0;
            if (escStep > 0) {
              dr.x += (dxHome / distHome) * escStep;
              dr.z += (dzHome / distHome) * escStep;
            }
            dr.y += (homeY - (dr.y || 96)) * 0.2;
            dr.vx = dr.x - prevDrX;
            dr.facing = p.facing;
          }
        }
      }
    }

    // Helper: Broadcast Tactical Squad Follow-Up Rush when an Enemy Lands CC (Dizzy / Slow / Stun / Root)!
    const broadcastSquadComboRush = (casterEnemy, calloutText) => {
      let alerted = 0;
      for (const mate of game.enemies) {
        if (!mate || mate === casterEnemy || mate.state === "ko" || mate.hp <= 0) continue;
        if (Math.abs(mate.x - p.x) <= 460) {
          mate.collabRushTimer = Math.max(mate.collabRushTimer || 0, 150);
          mate.aiCooldown = Math.min(mate.aiCooldown || 0, 8);
          alerted++;
        }
      }
      if (alerted > 0 && casterEnemy && calloutText) {
        addBubble(calloutText, casterEnemy, 58, false);
      }
    };

    // Update Enemy Hero Skill Projectiles (Dizzy Star / Cripple Slow / Storm Bolt / Shockwave — 2.5D Aimed)!
    for (let i = game.enemyOrbs.length - 1; i >= 0; i--) {
      const eo = game.enemyOrbs[i];
      eo.x += eo.vx;
      eo.z = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), eo.z + (eo.vz || 0)));
      eo.life--;
      let hitP = false;
      if (Math.abs(eo.x - p.x) < (p.inTank ? 56 : 42) && Math.abs(eo.z - p.z) < (p.inTank ? 46 : 42) && Math.abs((eo.y || 42) - (p.y + 42)) < 46) {
        hitP = true;
      }
      // 🛡️ 坦克大战: Enemy Tank Shells Also Blast & Crumble Red-Brick Cover Walls!
      if (!hitP && eo.isTankShell && zone.isTankBattleZone && game.crates && game.crates.length > 0) {
        let hitWall = false;
        for (let ci = game.crates.length - 1; ci >= 0; ci--) {
          const cr = game.crates[ci];
          if (Math.abs(eo.x - cr.x) < 34 && Math.abs(eo.z - cr.z) < 32) {
            hitWall = true;
            addHitSparks(cr.x - game.camX, cr.z - 22, "#ea580c", 10);
            if (damageBreakableCrate(cr, 18)) {
              game.crates.splice(ci, 1);
            }
            break;
          }
        }
        if (hitWall) {
          game.enemyOrbs.splice(i, 1);
          continue;
        }
      }
      if (hitP) {
        const canApplyCC = p.ccImmuneTimer <= 0 && p.invulnTimer <= 0 && p.invulnShieldTimer <= 0 && p.evasionBuffTimer <= 0;
        if (eo.dizzy && canApplyCC) {
          p.dizzyTimer = 96; // 1.6s Dizzy!
          p.ccImmuneTimer = 185;
          addHitSparks(p.x - game.camX, p.z - p.y - 64, "#f472b6", 10);
          addFloatText("💫 DIZZY!", p.x - game.camX, p.z - p.y - 98, "#f472b6");
          broadcastSquadComboRush(eo.owner, "💫 DIZZIED! SURROUND NOW!");
        } else if (eo.slow && canApplyCC) {
          p.slowTimer = 135; // 2.25s Speed Slow!
          p.ccImmuneTimer = 175;
          addHitSparks(p.x - game.camX, p.z - p.y - 42, "#38bdf8", 10);
          addFloatText("❄️ SLOWED!", p.x - game.camX, p.z - p.y - 98, "#38bdf8");
          broadcastSquadComboRush(eo.owner, "❄️ SPEED SLOWED! FLANK!");
        } else if (eo.stun && canApplyCC) {
          p.stunTimer = 46;
          p.ccImmuneTimer = 190;
          addFloatText(`★ ${t("hudStunned")}!`, p.x - game.camX, p.z - p.y - 98, "#fde047");
          broadcastSquadComboRush(eo.owner, "⚡ STUNNED! STRIKE TOGETHER!");
        }
        damagePlayer(eo.damage, Math.sign(eo.vx || 1), eo.owner || null);
        game.enemyOrbs.splice(i, 1);
      } else if (eo.life <= 0 || eo.x < 30 || eo.x > getWorldMaxX(zone) + 12) {
        game.enemyOrbs.splice(i, 1);
      }
    }

    for (let i = game.spellBeams.length - 1; i >= 0; i--) {
      if (--game.spellBeams[i].timer <= 0) game.spellBeams.splice(i, 1);
    }

    // 🌻 植物大战僵尸: Update Friendly Garden Plants (Sunflowers, Peashooters, Frost Peas, Wall-Nuts), Sun Orbs & Row Lawnmowers!
    if (zone.isZombieLawnZone) {
      game.sunSpawnTimer = (game.sunSpawnTimer || 160) - 1;
      if (game.sunSpawnTimer <= 0 && game.sunOrbs.length < 5) {
        game.sunSpawnTimer = 240;
        const dropX = Math.max(540, Math.min(zone.width - 260, p.x + (Math.random() * 440 - 220)));
        const dropZ = 475 + Math.floor(Math.random() * 175);
        game.sunOrbs.push({ id: uidCounter++, x: dropX, z: dropZ, y: 120, life: 540 });
      }
      for (let si = game.sunOrbs.length - 1; si >= 0; si--) {
        const sun = game.sunOrbs[si];
        if (sun.y > 24) sun.y = Math.max(24, sun.y - 2.2);
        sun.life--;
        if (Math.hypot(p.x - sun.x, p.z - sun.z) <= 62) {
          game.sunEnergy = (game.sunEnergy || 0) + 25;
          p.mp = Math.min(p.maxMp, p.mp + 12);
          p.chf += 15;
          audio.sfxCoin();
          addHitSparks(sun.x - game.camX, sun.z - 24, "#fde047", 10);
          addFloatText("+25 ☀️ SUN • +12 MP", sun.x - game.camX, sun.z - 54, "#fde047");
          game.sunOrbs.splice(si, 1);
          continue;
        }
        if (sun.life <= 0) game.sunOrbs.splice(si, 1);
      }
      for (const pl of game.lawnPlants) {
        if (pl.kind === "empty") continue;
        if ((pl.shootAnim || 0) > 0) pl.shootAnim--;
        if (pl.kind === "sunflower") {
          pl.sunCharge = (pl.sunCharge || 0) + 1;
          if (pl.sunCharge >= 210 && game.sunOrbs.length < 6) {
            pl.sunCharge = 0;
            game.sunOrbs.push({ id: uidCounter++, x: pl.x + (Math.random() * 44 - 22), z: pl.z + 18, y: 42, life: 520 });
            addHitSparks(pl.x - game.camX, pl.z - 38, "#fde047", 6);
          }
        } else if (pl.kind === "peashooter" || pl.kind === "snowpea") {
          pl.fireCd = (pl.fireCd || 0) - 1;
          if (pl.fireCd <= 0) {
            const laneZmb = game.enemies.find(
              (e) => e.state !== "ko" && e.x > pl.x + 12 && e.x - pl.x <= 720 && Math.abs(e.z - pl.z) <= 58
            );
            if (laneZmb) {
              const isIce = pl.kind === "snowpea";
              pl.fireCd = isIce ? 46 : 40;
              pl.shootAnim = 12;
              if (audio.sfxDroneShot) audio.sfxDroneShot("weak");
              game.chaosOrbs.push({
                id: uidCounter++,
                visualKind: isIce ? "frost_pea" : "plant_pea",
                isPlantPea: true,
                frostPea: isIce,
                x: pl.x + 24,
                z: pl.z,
                y: 40,
                vx: 12.2,
                vz: Math.max(-1.2, Math.min(1.2, (laneZmb.z - pl.z) * 0.03)),
                color: isIce ? "#38bdf8" : "#4ade80",
                damage: Math.round((isIce ? 20 : 24) + p.level * 4),
                life: 62
              });
            } else {
              pl.fireCd = 16;
            }
          }
        }
      }
      for (const mw of game.lawnmowers) {
        if (mw.done) continue;
        if (!mw.active) {
          const breachZmb = game.enemies.find(
            (e) => e.state !== "ko" && e.x <= 545 && Math.abs(e.z - mw.z) <= 46
          );
          if (breachZmb) {
            mw.active = true;
            if (audio.sfxMotoRoar) audio.sfxMotoRoar();
            else audio.sfxGroundSlam();
            addFloatText("🚜 LAWNMOWER ACTIVATED!!", mw.x - game.camX, mw.z - 62, "#f87171");
          }
        } else {
          mw.x += 13.5;
          for (const e of game.enemies) {
            if (e.state !== "ko" && Math.abs(e.x - mw.x) <= 48 && Math.abs(e.z - mw.z) <= 48) {
              addHitSparks(e.x - game.camX, e.z - 28, "#4ade80", 12);
              damageEnemy(e, 9999, 14, true);
            }
          }
          if (mw.x > zone.width + 60) mw.done = true;
        }
      }
    }

    // TickCrate hit shakes, Mystery Box bonk bounce, Expanding Ground Shockwaves, & Periodic Jump-Over Street Hazards!
    for (const cr of game.crates) {
      if (cr.hitShake > 0) cr.hitShake--;
    }
    for (const mb of game.mysteryBoxes) {
      if ((mb.bonkOffset || 0) > 0) mb.bonkOffset = Math.max(0, mb.bonkOffset - 2);
    }

    for (let wi = game.groundWaves.length - 1; wi >= 0; wi--) {
      const gw = game.groundWaves[wi];
      gw.life--;
      gw.radius += (gw.maxRadius - 18) / gw.maxLife;
      if (!gw.isPlayerWave && !gw.hitPlayer) {
        const d = Math.hypot(p.x - gw.x, (p.z - gw.z) * 1.45);
        // Jump (p.y >= 18) or stand on a platform to clear the Bear Shockwave unscathed!
        if (Math.abs(d - gw.radius) <= 22 && p.y < 18) {
          gw.hitPlayer = true;
          damagePlayer(gw.damage || 14, Math.sign(p.x - gw.x || 1), gw.owner || null);
        }
      }
      if (gw.life <= 0) game.groundWaves.splice(wi, 1);
    }

    // Rolling "JUMP!" street obstacles removed for full Open-World Switzerland gameplay.
    if (game.hazards.length > 0) game.hazards.length = 0;

    // Helper: Enemy Casts Collaborative Tactical & Hero-Like Skills (Dizzy, Speed-Slow, Root, Ally Heal, Squad Roar)!
    const tryCastEnemySkill = (e) => {
      if (!e.enemySkills || e.enemySkills.length === 0) return false;
      if ((e.skillCd || 0) > 0 || (e.mp || 0) < 14 || game.mode !== "street") return false;
      const dist = Math.abs(p.x - e.x);
      const dz = Math.abs(p.z - e.z);
      if (dist > 360 || dz > 110) return false;

      // Smart Collaborative Skill Priority:
      // 1) If an ally (or self) is wounded (<72% HP) and we know squad_heal / healing_wave -> Heal wounded teammate!
      let woundedAlly = null;
      if (e.enemySkills.includes("squad_heal") || e.enemySkills.includes("healing_wave")) {
        for (const mate of game.enemies) {
          if (mate.state === "ko" || mate.hp <= 0 || Math.abs(mate.x - e.x) > 360) continue;
          if (mate.hp < mate.maxHp * 0.75 && (!woundedAlly || mate.hp / mate.maxHp < woundedAlly.hp / woundedAlly.maxHp)) {
            woundedAlly = mate;
          }
        }
      }

      // 2) If squadmates are nearby without buff -> Squad Roar!
      const nearbyUnbuffedMates = game.enemies.filter(
        (m) => m !== e && m.state !== "ko" && m.hp > 0 && (m.allyBuffTimer || 0) <= 0 && Math.abs(m.x - e.x) <= 320
      );

      // 3) If player is moving freely without CC -> Prioritize Dizzy Star or Cripple Speed-Slow!
      const playerUnimpaired = p.dizzyTimer <= 0 && p.slowTimer <= 0 && p.stunTimer <= 0 && p.rootTimer <= 0 && p.ccImmuneTimer <= 0;

      // Smart Hero Leader 4-Skill Selector (cycles intelligently across all 4 distinct skills with per-skill cooldowns!)
      let chosen = null;
      if (e.isSceneLeader && Array.isArray(e.leaderSkills) && e.leaderSkills.length >= 4) {
        if (!e.leaderSkillCds) e.leaderSkillCds = {};
        const readySkills = e.leaderSkills.filter((sk) => (e.leaderSkillCds[sk] || 0) <= 0);
        const pool = readySkills.length > 0 ? readySkills : e.leaderSkills;
        const [sk1, sk2, sk3, sk4] = e.leaderSkills;
        if ((woundedAlly || e.hp < e.maxHp * 0.55) && pool.includes(sk3)) {
          chosen = sk3;
        } else if (e.leaderTactic === "focus_strike" && pool.includes(sk4)) {
          chosen = sk4;
        } else if (playerUnimpaired && pool.includes(sk2)) {
          chosen = sk2;
        } else if (nearbyUnbuffedMates.length >= 1 && (sk3 === "tactical_order" || sk3 === "squad_roar") && pool.includes(sk3)) {
          chosen = sk3;
        } else if (e.hp < e.maxHp * 0.65 && pool.includes(sk4)) {
          chosen = sk4;
        } else if (pool.includes(sk1)) {
          chosen = sk1;
        } else {
          chosen = pool[0];
        }
      } else if (woundedAlly) {
        chosen = e.enemySkills.includes("squad_heal") ? "squad_heal" : "healing_wave";
      } else if (e.isBoxer) {
        chosen = dist > 115 ? "boxer_dash_straight" : Math.random() < 0.56 ? "boxer_uppercut" : "boxer_flurry";
      } else if (e.isKarate) {
        if (dist > 145) {
          chosen = Math.random() < 0.74 ? "karate_hadou" : "karate_hurricane";
        } else {
          const rK = Math.random();
          chosen = rK < 0.48 ? "karate_dragon_uppercut" : rK < 0.84 ? "karate_hurricane" : "karate_hadou";
        }
      } else if (e.isSoldier) {
        if (dist <= 118) {
          chosen = Math.random() < 0.72 ? "flash_kick" : "sonic_blade";
        } else {
          chosen = playerUnimpaired && Math.random() < 0.34 ? "dizzy_star" : "sonic_blade";
        }
      } else if (e.isGymBro) {
        if (nearbyUnbuffedMates.length >= 1 && dist > 140 && Math.random() < 0.42) {
          chosen = "squad_roar";
        } else if (dist <= 135) {
          chosen = Math.random() < 0.64 ? "cyclone_lariat" : "gym_slam";
        } else {
          chosen = Math.random() < 0.55 ? "gym_slam" : "cyclone_lariat";
        }
      } else if (e.enemySkills.includes("squad_roar") && nearbyUnbuffedMates.length >= 1 && Math.random() < 0.55) {
        chosen = "squad_roar";
      } else if (playerUnimpaired && e.enemySkills.includes("dizzy_star") && Math.random() < 0.58) {
        chosen = "dizzy_star";
      } else if (playerUnimpaired && e.enemySkills.includes("cripple_slow") && Math.random() < 0.62) {
        chosen = "cripple_slow";
      } else {
        const usable = e.enemySkills.filter((sk) => sk !== "squad_heal" && sk !== "healing_wave");
        chosen = usable.length > 0 ? usable[Math.floor(Math.random() * usable.length)] : e.enemySkills[0];
      }

      const mpCost = chosen === "bladestorm" || chosen === "avatar" ? 24 : 14;
      if (e.mp < mpCost) return false;

      e.mp -= mpCost;
      if (e.isSceneLeader) {
        if (!e.leaderSkillCds) e.leaderSkillCds = {};
        if (!e.leaderSkillsUsed) e.leaderSkillsUsed = new Set();
        e.leaderSkillCds[chosen] = 280;
        e.leaderSkillsUsed.add(chosen);
        e.skillCd = 195 + Math.floor(Math.random() * 55);
      } else {
        e.skillCd = e.type === "boss" ? 165 : 225 + Math.floor(Math.random() * 65);
      }
      e.facing = p.x >= e.x ? 1 : -1;
      const sx = e.x - game.camX;
      const sy = e.z - e.y - 68;
      const spellLabels = {
        dizzy_star: { en: "💫 DIZZY CONCUSSION!", zh: "💫 眩晕震荡星！", de: "💫 SCHWINDEL-STERN!" },
        cripple_slow: { en: "🐌 CRIPPLE SLOW!", zh: "🐌 残废减速咒！", de: "🐌 VERKRÜPPELN (LANGSAM)!" },
        squad_heal: { en: "💚 SQUAD HEAL!", zh: "💚 团队治疗波！", de: "💚 TRUPP-HEILUNG!" },
        squad_roar: { en: "🎺 PINCER WAR-CRY!", zh: "🎺 协同冲锋号角！", de: "🎺 TRUPP-SCHLACHTRUF!" },
        tactical_order: { en: "👑 TACTICAL COMMAND!", zh: "👑 统帅战术号令！", de: "👑 TAKTIK-BEFEHL!" },
        storm_bolt: { en: "⚡ STORM BOLT!", zh: "⚡ 风暴之锤！", de: "⚡ STURMHAMMER!" },
        mana_burn: { en: "🔥 MANA BURN!", zh: "🔥 法力燃烧！", de: "🔥 MANABRAND!" },
        frost_nova: { en: "❄️ FROST NOVA!", zh: "❄️ 霜冻新星！", de: "❄️ FROSTNOVA!" },
        entangle: { en: "🌿 ENTANGLE!", zh: "🌿 纠缠根须！", de: "🌿 WURZELN!" },
        healing_wave: { en: "💚 HEALING WAVE!", zh: "💚 医疗波！", de: "💚 HEILWELLE!" },
        chain_lightning: { en: "⚡ CHAIN LIGHTNING!", zh: "⚡ 闪电链！", de: "⚡ KETTENBLITZ!" },
        shockwave: { en: "🌊 SHOCKWAVE!", zh: "🌊 冲击波！", de: "🌊 SCHOCKWELLE!" },
        wind_walk: { en: "💨 WIND WALK!", zh: "💨 疾风步！", de: "💨 WINDLAUF!" },
        bladestorm: { en: "🌪️ BLADESTORM!", zh: "🌪️ 剑刃风暴！", de: "🌪️ KLINGENSTURM!" },
        avatar: { en: "🗿 AVATAR!", zh: "🗿 天神下凡！", de: "🗿 AVATAR!" },
        boxer_dash_straight: { en: "🥊 DASH STRAIGHT!", zh: "🥊 冲刺重直拳！", de: "🥊 RUSH-GERADE!" },
        boxer_uppercut: { en: "🥊 TURN UPPERCUT!", zh: "🥊 升龙重勾拳！", de: "🥊 K.O.-AUFWÄRTSHAKEN!" },
        boxer_flurry: { en: "🥊 CHAMPIONSHIP FLURRY!", zh: "🥊 冠军组合连击拳！", de: "🥊 KOMBO-SCHLAGHAGEL!" },
        karate_hadou: { en: "🔥 ENERGY FIREBALL!", zh: "🔥 波动气功弹！", de: "🔥 CHI-FEUERBALL!" },
        karate_dragon_uppercut: { en: "🐉 RISING DRAGON FIST!", zh: "🐉 烈焰升龙拳！", de: "🐉 DRACHEN-AUFWÄRTSHAKEN!" },
        karate_hurricane: { en: "🌪️ HURRICANE SPIN KICK!", zh: "🌪️ 龙卷旋风腿！", de: "🌪️ WIRBELSTURM-KICK!" },
        sonic_blade: { en: "⚡ SONIC BLADE!", zh: "⚡ 音速十字手刀！", de: "⚡ SCHALLKLINGE!" },
        flash_kick: { en: "🌟 SOMERSAULT FLASH KICK!", zh: "🌟 倒挂金钩脚刀！", de: "🌟 SALTO-BLITZKICK!" },
        cyclone_lariat: { en: "🌀 CYCLONE LARIAT!", zh: "🌀 旋风双臂大回环！", de: "🌀 ZYKLON-LARIAT!" },
        karate_kiai: { en: "🥋 KIAI! KARATE WAVE!", zh: "🥋 喝！空手道气功波！", de: "🥋 KIAI! KARATE-WELLE!" },
        karate_jumpkick: { en: "🥋 FLYING TOBI-GERI!", zh: "🥋 空手道飞踢！", de: "🥋 SPRUNG-KARATEKICK!" },
        rifle_burst: { en: "🎖️ TACTICAL RIFLE BURST!", zh: "🎖️ 战术步枪三连发！", de: "🎖️ TAKTISCHE SALVE!" },
        gym_slam: { en: "💪 PROTEIN POWER SLAM!", zh: "💪 猛男蛋白重锤震地！", de: "💪 MUSKEL-SCHOCKWELLE!" },
        matrix_dash: { en: "🕶️ BULLET-TIME DASH!", zh: "🕶️ 黑客帝国子弹时间闪现！", de: "🕶️ BULLET-TIME SPRINT!" },
        axe_throw: { en: "🪓 AXE GANG HATCHET!", zh: "🪓 斧头帮飞斧斩！", de: "🪓 AXTGANG-WURFAXT!" },
        mech_laser: { en: "🤖 MECH PLASMA BEAM!", zh: "🤖 机器人等离子射线！", de: "🤖 MECH-PLASMASTRAHL!" }
      };
      addFloatText(`${locText(spellLabels[chosen] || spellLabels.storm_bolt)}`, sx, sy - 38, "#fca5a5");

      const stepEnemyLungeX = (deltaX) => {
        const prevX = e.x;
        let nextX = Math.max(65, Math.min(getWorldMaxX(zone), e.x + deltaX));
        if (!e.isAerial && !e.isParagliding && !e.inWater) {
          if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
            const owL = resolveOpenWorldBuildingCollision(prevX, e.z, nextX, e.z, ZONES, e.isEnemyTank ? 34 : 22);
            nextX = owL.x;
            e.z = owL.z;
          } else {
            const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
            const obs = resolveWorldObstacleCollision(prevX, e.z, nextX, e.z, e.y || 0, { maxZ: maxDryZ });
            nextX = obs.x;
          }
        }
        e.x = nextX;
      };

      const aimAng = Math.atan2(p.z - e.z, p.x - (e.x + e.facing * 28));
      if (chosen === "dizzy_star") {
        audio.sfxChaosFireball();
        e.state = "punch";
        e.stateTimer = 14;
        const spd = 9.8;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          x: e.x + e.facing * 30,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.85,
          color: "#f472b6",
          dizzy: true,
          damage: Math.round(e.damage * 0.95),
          life: 44
        });
      } else if (chosen === "cripple_slow") {
        audio.sfxManaBurn();
        e.state = "punch";
        e.stateTimer = 14;
        const spd = 10.2;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          x: e.x + e.facing * 30,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.85,
          color: "#38bdf8",
          slow: true,
          damage: Math.round(e.damage * 0.95),
          life: 44
        });
      } else if (chosen === "squad_roar" || chosen === "tactical_order") {
        audio.sfxGroundSlam();
        const isOrder = chosen === "tactical_order";
        e.allyBuffTimer = isOrder ? 260 : 220;
        const mates = game.enemies.filter((m) => m !== e && m.state !== "ko" && m.hp > 0 && Math.hypot(m.x - e.x, m.z - e.z) <= 460);
        game.groundWaves.push({ x: e.x, z: e.z, radius: 22, maxRadius: 185, life: 18, maxLife: 18, isPlayerWave: false });
        for (const mate of mates) {
          mate.allyBuffTimer = isOrder ? 260 : 220;
          mate.collabRushTimer = Math.max(mate.collabRushTimer || 0, isOrder ? 185 : 150);
          mate.coordinatedByLeader = e.id;
          if (isOrder) {
            const rallyHeal = Math.round(mate.maxHp * 0.12);
            mate.hp = Math.min(mate.maxHp, mate.hp + rallyHeal);
            game.spellBeams.push({
              x1: e.x,
              y1: e.z - (e.y || 0) - 48,
              x2: mate.x,
              y2: mate.z - (mate.y || 0) - 48,
              color: "#facc15",
              isTacticLink: true,
              timer: 14
            });
          }
          addHitSparks(mate.x - game.camX, mate.z - (mate.y || 0) - 42, isOrder ? "#fde047" : "#fb923c", 7);
        }
        addBubble(isOrder ? "👑 COORDINATED ASSAULT!" : "🎺 FLANK & SURROUND!", e, 64, false);
      } else if (chosen === "squad_heal" || chosen === "healing_wave") {
        audio.sfxBuyEat();
        const targetMate = woundedAlly || e;
        const healAmt = Math.round(26 + e.level * 9);
        targetMate.hp = Math.min(targetMate.maxHp, targetMate.hp + healAmt);
        if (targetMate !== e) {
          game.spellBeams.push({
            x1: e.x,
            y1: e.z - 46,
            x2: targetMate.x,
            y2: targetMate.z - 46,
            color: "#4ade80",
            isTacticLink: true,
            timer: 14
          });
          addBubble("💚 COVERING YOU!", e, 54, false);
        }
        addHitSparks(targetMate.x - game.camX, targetMate.z - (targetMate.y || 0) - 48, "#4ade80", 10);
        addFloatText(`+${healAmt} HP`, targetMate.x - game.camX, targetMate.z - (targetMate.y || 0) - 82, "#4ade80");
      } else if (chosen === "storm_bolt" || chosen === "shockwave") {
        audio.sfxChaosFireball();
        e.state = "punch";
        e.stateTimer = 14;
        const spd = chosen === "shockwave" ? 11.2 : 10.2;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          x: e.x + e.facing * 32,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.85,
          color: chosen === "shockwave" ? "#facc15" : "#60a5fa",
          stun: chosen === "storm_bolt",
          damage: Math.round(e.damage * 1.2),
          life: 44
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
        if (
          chosen === "frost_nova" &&
          p.ccImmuneTimer <= 0 &&
          p.invulnTimer <= 0 &&
          p.invulnShieldTimer <= 0
        ) {
          p.slowTimer = 125; // Frost Chill slows speed + alerts squadmates!
          p.ccImmuneTimer = 180;
          addFloatText(`❄️ ${t("statusFrozenTimer", { sec: "2.1" })}`, p.x - game.camX, p.z - p.y - 98, "#38bdf8");
          broadcastSquadComboRush(e, "❄️ CHILLED! CLOSE IN!");
        }
        damagePlayer(Math.round(e.damage * 1.12), e.facing, e);
      } else if (chosen === "entangle") {
        audio.sfxEntangle();
        if (p.ccImmuneTimer <= 0 && p.invulnTimer <= 0 && p.invulnShieldTimer <= 0) {
          p.rootTimer = 64;
          p.ccImmuneTimer = 190;
          addHitSparks(p.x - game.camX, p.z - 12, "#22c55e", 10);
          addFloatText(`🌿 ${t("hudRooted")}!`, p.x - game.camX, p.z - p.y - 98, "#4ade80");
          broadcastSquadComboRush(e, "🌿 ROOTED! PINCER ATTACK!");
        }
      } else if (chosen === "wind_walk") {
        audio.sfxEvasion();
        e.windWalkTimer = 45;
        let wwX = Math.max(65, Math.min(getWorldMaxX(zone), p.x - e.facing * 44));
        let wwZ = p.z;
        if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
          const owW = resolveOpenWorldBuildingCollision(e.x, e.z, wwX, wwZ, ZONES, 22);
          wwX = owW.x;
          wwZ = owW.z;
        }
        e.x = wwX;
        e.z = wwZ;
        e.state = "punch";
        e.stateTimer = 12;
      } else if (chosen === "bladestorm") {
        audio.sfxMetamorphosis();
        e.enemyBladestormTimer = 150;
      } else if (chosen === "avatar") {
        audio.sfxMetamorphosis();
        e.enemyAvatarTimer = 240;
        e.hp = Math.min(e.maxHp, e.hp + 45);
      } else if (chosen === "boxer_dash_straight") {
        audio.sfxHeavyHit();
        e.boxerMove = "dash_straight";
        e.boxerMoveTimer = 22;
        e.state = "punch";
        e.stateTimer = 16;
        addHitSparks(sx, sy + 16, "#f97316", 10);
        stepEnemyLungeX(e.facing * 92);
        addHitSparks(e.x - game.camX + e.facing * 26, e.z - (e.y || 0) - 44, "#fde047", 10);
        if (Math.abs(p.x - e.x) <= 86 && Math.abs(p.z - e.z) <= 44 && Math.abs(p.y - e.y) <= 58) {
          damagePlayer(Math.round(e.damage * 1.24), e.facing, e);
        }
      } else if (chosen === "boxer_uppercut") {
        audio.sfxComboFinisher();
        e.boxerMove = "uppercut";
        e.boxerMoveTimer = 22;
        e.state = "punch";
        e.stateTimer = 18;
        e.vy = 7.4;
        e.y = (e.supportY || 0) + 4;
        stepEnemyLungeX(e.facing * 26);
        addHitSparks(e.x - game.camX + e.facing * 18, e.z - e.y - 62, "#facc15", 12);
        if (Math.abs(p.x - e.x) <= 78 && Math.abs(p.z - e.z) <= 44 && Math.abs(p.y - e.y) <= 88) {
          damagePlayer(Math.round(e.damage * 1.22), e.facing, e);
        }
      } else if (chosen === "boxer_flurry") {
        audio.sfxPunch();
        e.boxerMove = null;
        e.state = "punch";
        e.stateTimer = 16;
        addHitSparks(sx + e.facing * 26, sy + 14, "#fb923c", 8);
        addHitSparks(sx + e.facing * 36, sy + 24, "#fde047", 7);
        if (Math.abs(p.x - e.x) <= 76 && Math.abs(p.z - e.z) <= 42 && Math.abs(p.y - e.y) <= 56) {
          damagePlayer(Math.round(e.damage * 1.15), e.facing, e);
        }
      } else if (chosen === "karate_hadou") {
        audio.sfxChaosFireball();
        e.karateMove = "hadou";
        e.karateMoveTimer = 22;
        e.state = "punch";
        e.stateTimer = 16;
        addHitSparks(sx + e.facing * 24, sy + 18, "#38bdf8", 10);
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isHadou: true,
          x: e.x + e.facing * 32,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * 11.2,
          vz: Math.sin(aimAng) * 8.6,
          color: "#38bdf8",
          damage: Math.round(e.damage * 1.16),
          life: 48
        });
      } else if (chosen === "karate_dragon_uppercut") {
        audio.sfxComboFinisher();
        e.karateMove = "uppercut";
        e.karateMoveTimer = 24;
        e.state = "punch";
        e.stateTimer = 18;
        e.vy = 8.4;
        e.y = (e.supportY || 0) + 4;
        stepEnemyLungeX(e.facing * 28);
        addHitSparks(e.x - game.camX + e.facing * 14, e.z - e.y - 68, "#f97316", 14);
        if (Math.abs(p.x - e.x) <= 78 && Math.abs(p.z - e.z) <= 46 && Math.abs(p.y - e.y) <= 95) {
          damagePlayer(Math.round(e.damage * 1.26), e.facing, e);
        }
      } else if (chosen === "karate_hurricane") {
        audio.sfxJump();
        e.karateMove = "hurricane";
        e.karateMoveTimer = 26;
        e.state = "jumpkick";
        e.stateTimer = 20;
        e.vy = 4.8;
        e.y = (e.supportY || 0) + 6;
        stepEnemyLungeX(e.facing * 78);
        addHitSparks(e.x - game.camX, e.z - e.y - 46, "#7dd3fc", 12);
        if (Math.abs(p.x - e.x) <= 84 && Math.abs(p.z - e.z) <= 48 && Math.abs(p.y - e.y) <= 68) {
          damagePlayer(Math.round(e.damage * 1.18), e.facing, e);
        }
      } else if (chosen === "sonic_blade") {
        audio.sfxSwing();
        e.soldierMove = "sonic_blade";
        e.soldierMoveTimer = 20;
        e.state = "punch";
        e.stateTimer = 15;
        addHitSparks(sx + e.facing * 24, sy + 18, "#fde047", 9);
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isSonicBlade: true,
          x: e.x + e.facing * 32,
          z: e.z,
          y: 42,
          vx: Math.cos(aimAng) * 12.6,
          vz: Math.sin(aimAng) * 8.2,
          color: "#fde047",
          damage: Math.round(e.damage * 1.14),
          life: 46
        });
      } else if (chosen === "flash_kick") {
        audio.sfxComboFinisher();
        e.soldierMove = "flash_kick";
        e.soldierMoveTimer = 22;
        e.state = "jumpkick";
        e.stateTimer = 18;
        e.vy = 8.2;
        e.y = (e.supportY || 0) + 4;
        addHitSparks(e.x - game.camX + e.facing * 12, e.z - e.y - 68, "#fde047", 14);
        if (Math.abs(p.x - e.x) <= 86 && Math.abs(p.z - e.z) <= 46 && Math.abs(p.y - e.y) <= 98) {
          damagePlayer(Math.round(e.damage * 1.24), e.facing, e);
        }
      } else if (chosen === "cyclone_lariat") {
        audio.sfxMetamorphosis();
        e.lariatTimer = 58;
        addHitSparks(sx, sy + 14, "#fb923c", 12);
      } else if (chosen === "karate_kiai") {
        audio.sfxChaosFireball();
        e.state = "punch";
        e.stateTimer = 15;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isKiai: true,
          x: e.x + e.facing * 28,
          z: e.z,
          y: 40,
          vx: Math.cos(aimAng) * 11.4,
          vz: Math.sin(aimAng) * 9.5,
          color: "#fde047",
          damage: Math.round(e.damage * 1.1),
          life: 40
        });
      } else if (chosen === "karate_jumpkick") {
        audio.sfxJump();
        e.state = "jumpkick";
        e.stateTimer = 18;
        e.vy = 7.4;
        e.y = (e.supportY || 0) + 4;
        stepEnemyLungeX(e.facing * 56);
        if (Math.abs(p.x - e.x) <= 78 && Math.abs(p.z - e.z) <= 44) {
          damagePlayer(Math.round(e.damage * 1.15), e.facing, e);
        }
      } else if (chosen === "rifle_burst") {
        if (audio.sfxTurretFire) audio.sfxTurretFire();
        else audio.sfxChaosFireball();
        e.state = "punch";
        e.stateTimer = 16;
        for (let b = 0; b < 3; b++) {
          const spread = (b - 1) * 0.08;
          const spd = 13.8;
          game.enemyOrbs.push({
            id: uidCounter++,
            owner: e,
            isBullet: true,
            x: e.x + e.facing * (30 + b * 14),
            z: e.z,
            y: 40,
            vx: Math.cos(aimAng + spread) * spd,
            vz: Math.sin(aimAng + spread) * spd * 0.65,
            color: "#fde047",
            damage: Math.round(e.damage * 0.55),
            life: 40
          });
        }
      } else if (chosen === "gym_slam") {
        audio.sfxGroundSlam();
        e.state = "punch";
        e.stateTimer = 16;
        game.groundWaves.push({
          x: e.x + e.facing * 24,
          z: e.z,
          radius: 18,
          maxRadius: 175,
          life: 24,
          maxLife: 24,
          damage: Math.round(e.damage * 1.12),
          owner: e,
          isPlayerWave: false
        });
        addHitSparks(sx, e.z - 8, "#fb923c", 12);
      } else if (chosen === "matrix_dash") {
        audio.sfxEvasion();
        addHitSparks(sx, sy, e.shadeGlint || "#4ade80", 12);
        e.windWalkTimer = 32;
        let mdX = Math.max(65, Math.min(getWorldMaxX(zone), p.x - e.facing * 48));
        let mdZ = p.z;
        if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
          const owM = resolveOpenWorldBuildingCollision(e.x, e.z, mdX, mdZ, ZONES, 22);
          mdX = owM.x;
          mdZ = owM.z;
        }
        e.x = mdX;
        e.z = mdZ;
        e.facing = p.x >= e.x ? 1 : -1;
        e.state = "kick";
        e.stateTimer = 13;
        addHitSparks(e.x - game.camX, e.z - 46, e.shadeGlint || "#4ade80", 12);
        if (Math.abs(p.x - e.x) <= 72 && Math.abs(p.z - e.z) <= 36) {
          damagePlayer(Math.round(e.damage * 1.08), e.facing, e);
        }
      } else if (chosen === "axe_throw") {
        if (audio.sfxThrow) audio.sfxThrow();
        else audio.sfxSwing();
        e.state = "punch";
        e.stateTimer = 14;
        const spd = 11.8;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isAxe: true,
          x: e.x + e.facing * 28,
          z: e.z,
          y: 44,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.78,
          color: "#e2e8f0",
          damage: Math.round(e.damage * 1.15),
          life: 44
        });
      } else if (chosen === "mech_laser") {
        if (audio.sfxTurretFire) audio.sfxTurretFire();
        else audio.sfxManaBurn();
        e.state = "punch";
        e.stateTimer = 15;
        const spd = 13.6;
        game.enemyOrbs.push({
          id: uidCounter++,
          owner: e,
          isDroneLaser: true,
          x: e.x + e.facing * 32,
          z: e.z,
          y: 44,
          vx: Math.cos(aimAng) * spd,
          vz: Math.sin(aimAng) * spd * 0.72,
          color: e.visorColor || "#38bdf8",
          damage: Math.round(e.damage * 1.1),
          life: 44
        });
      }
      return true;
    };

    // Enemy AI (Extra Aggressive in Swiss Forests & Air Base + Faster Movement at Night!)
    const nightSpdMult = getEnemyNightSpeedMult();
    const forestAggroMult = zone.isForestZone ? 1.25 : 1.0;
    const playerCCActive = (p.dizzyTimer || 0) > 0 || (p.slowTimer || 0) > 0 || (p.stunTimer || 0) > 0 || (p.rootTimer || 0) > 0;
    const maxSimultaneousAttackers =
      (game.timePhase === "night" ? 3 : 2) +
      (zone.isForestZone || zone.isAirBaseZone ? 1 : 0);

    // --- SCENE LEADER WISDOM & TACTICAL SQUAD COORDINATION ENGINE ---
    const activeLeader = game.enemies.find(
      (foe) =>
        foe.isSceneLeader &&
        foe.state !== "ko" &&
        foe.hp > 0 &&
        foe.stunTimer <= 0 &&
        foe.hexTimer <= 0 &&
        foe.sleepTimer <= 0 &&
        Math.hypot(p.x - foe.x, p.z - foe.z) <= 920
    );
    let activeLeaderTactic = null;
    if (activeLeader) {
      const leadSquad = game.enemies.filter(
        (m) => m !== activeLeader && m.state !== "ko" && m.hp > 0 && Math.hypot(m.x - activeLeader.x, m.z - activeLeader.z) <= 680
      );
      const anyWoundedMate = leadSquad.some((m) => m.hp < m.maxHp * 0.62);
      const leaderWounded = activeLeader.hp < activeLeader.maxHp * 0.48 && leadSquad.length >= 1;
      const playerVuln = playerCCActive || p.hp < p.maxHp * 0.50;
      const prevTactic = activeLeader.leaderTactic;

      if (leaderWounded) activeLeaderTactic = "guard_me";
      else if (anyWoundedMate) activeLeaderTactic = "regroup_heal";
      else if (playerVuln) activeLeaderTactic = "focus_strike";
      else activeLeaderTactic = "pincer_surround";
      activeLeader.leaderTactic = activeLeaderTactic;

      activeLeader.leaderOrderCd = Math.max(0, (activeLeader.leaderOrderCd || 0) - 1);
      if (leadSquad.length >= 1 && (activeLeader.leaderOrderCd <= 0 || prevTactic !== activeLeaderTactic)) {
        activeLeader.leaderOrderCd = 210;
        const orderCallouts = {
          guard_me: "👑 SHIELD ME! INTERCEPT!",
          regroup_heal: "👑 FALL BACK & REGROUP!",
          focus_strike: "👑 NOW! FOCUS FIRE!",
          pincer_surround: "👑 PINCER FORMATION!"
        };
        addBubble(orderCallouts[activeLeaderTactic] || "👑 ATTACK!", activeLeader, 58, false);
        for (const mate of leadSquad) {
          mate.coordinatedByLeader = activeLeader.id;
          if (activeLeaderTactic === "focus_strike" || activeLeaderTactic === "guard_me") {
            mate.collabRushTimer = Math.max(mate.collabRushTimer || 0, 140);
          }
          game.spellBeams.push({
            x1: activeLeader.x,
            y1: activeLeader.z - (activeLeader.y || 0) - 46,
            x2: mate.x,
            y2: mate.z - (mate.y || 0) - 46,
            color: activeLeaderTactic === "regroup_heal" ? "#4ade80" : "#facc15",
            isTacticLink: true,
            timer: 10
          });
        }
      }
    }

    // Assign Coordinated Tactical Pincer Formations (Guided by Living Scene Leader's Wisdom!)
    const squadHumanEnemies = game.enemies
      .filter((foe) => foe.state !== "ko" && !foe.isBeast && !foe.isMotoGang && foe.inWater === p.inWater && Math.hypot(p.x - foe.x, p.z - foe.z) <= 860)
      .sort((a, b) => a.x - b.x || a.id - b.id);
    const squadPlan = new Map();
    if (squadHumanEnemies.length === 1) {
      const solo = squadHumanEnemies[0];
      squadPlan.set(solo.id, { side: solo.x >= p.x ? 1 : -1, zOff: 0, mode: "melee" });
    } else if (squadHumanEnemies.length >= 2) {
      const halfIdx = Math.floor(squadHumanEnemies.length / 2);
      squadHumanEnemies.forEach((foe, sIdx) => {
        const pSide = sIdx < halfIdx ? -1 : 1;
        const zBand = ((sIdx % 3) - 1) * 20;
        let mode;
        if (activeLeader && foe === activeLeader && squadHumanEnemies.length >= 2) {
          // Wise Leader positions strategically: kites behind squad when wounded ("guard_me") or commands from mid-range during pincer!
          mode =
            activeLeaderTactic === "guard_me" || activeLeaderTactic === "regroup_heal"
              ? "caster_flank"
              : activeLeaderTactic === "focus_strike"
              ? "melee"
              : squadHumanEnemies.length >= 3
              ? "caster_flank"
              : "melee";
        } else if (activeLeader && activeLeaderTactic === "focus_strike") {
          mode = "melee";
        } else if (activeLeader && activeLeaderTactic === "guard_me") {
          mode = "melee";
        } else if (activeLeader && activeLeaderTactic === "regroup_heal" && foe.hp < foe.maxHp * 0.62) {
          mode = "flank_wait";
        } else {
          const isCasterBackline =
            squadHumanEnemies.length >= 3 &&
            (foe.squadRole === "caster" || foe.squadRole === "support") &&
            (foe.collabRushTimer || 0) <= 0 &&
            !playerCCActive &&
            sIdx !== 0 &&
            sIdx !== squadHumanEnemies.length - 1;
          mode = isCasterBackline ? "caster_flank" : sIdx < maxSimultaneousAttackers || (foe.collabRushTimer || 0) > 0 ? "melee" : "flank_wait";
        }
        squadPlan.set(foe.id, { side: pSide, zOff: zBand, mode });
      });
    }

    let attackersCount = 0;
    for (let i = game.enemies.length - 1; i >= 0; i--) {
      const e = game.enemies[i];
      if ((e.allyBuffTimer || 0) > 0) e.allyBuffTimer--;
      if ((e.collabRushTimer || 0) > 0) e.collabRushTimer--;
      if (e.isSceneLeader && e.leaderSkillCds) {
        for (const skKey of Object.keys(e.leaderSkillCds)) {
          if (e.leaderSkillCds[skKey] > 0) e.leaderSkillCds[skKey]--;
        }
        if (e.hp > 0 && e.state !== "ko" && (e.mp || 0) < (e.maxMp || 120)) {
          e.mp = Math.min(e.maxMp || 120, (e.mp || 0) + 0.14);
        }
      }
      if ((e.banishTimer || 0) > 0) e.banishTimer--;
      if ((e.tankRecoil || 0) > 0) e.tankRecoil--;
      if ((e.boxerMoveTimer || 0) > 0) {
        e.boxerMoveTimer--;
        if (e.boxerMoveTimer <= 0) e.boxerMove = null;
      }
      if ((e.karateMoveTimer || 0) > 0) {
        e.karateMoveTimer--;
        if (e.karateMoveTimer <= 0) e.karateMove = null;
      }
      if ((e.soldierMoveTimer || 0) > 0) {
        e.soldierMoveTimer--;
        if (e.soldierMoveTimer <= 0) e.soldierMove = null;
      }
      // 🏔️ GOTTHARD BUNKER: Enemies sealed behind closed Armored Blast Doors wait inside their chamber until breached!
      if (zone.isBunkerZone && e.state !== "ko" && game.story && game.story.specialOps && game.story.specialOps.bunker) {
        const bOp = game.story.specialOps.bunker;
        if ((e.bunkerChamber === 2 && !bOp.gate1Open) || (e.bunkerChamber === 3 && !bOp.gate2Open)) {
          e.state = "idle";
          continue;
        }
      }
      const hasQuillVenom = (e.quillPoisonTimer || 0) > 0;
      if ((e.frostSlowTimer || 0) > 0) e.frostSlowTimer--;
      if (hasQuillVenom && e.state !== "ko") {
        e.quillPoisonTimer--;
        e.quillPoisonTick = (e.quillPoisonTick || 40) - 1;
        if (e.quillPoisonTick <= 0) {
          e.quillPoisonTick = 45;
          damageEnemy(e, Math.max(3, Math.round(4 + p.level * 1.5)), 0, false);
        }
      }
      const venomMoveMult = hasQuillVenom ? 0.52 : (e.frostSlowTimer || 0) > 0 ? 0.48 : 1.0;
      const venomAtkRateMult = hasQuillVenom ? 0.48 : (e.frostSlowTimer || 0) > 0 ? 0.65 : 1.0;
      const squadBuffMult = (e.allyBuffTimer || 0) > 0 ? 1.08 : (e.collabRushTimer || 0) > 0 ? 1.05 : 1.0;
      const humanPaceMult = !e.isBeast && !e.isMotoGang && !e.isAerial && !e.onSkis ? 0.46 : 1.0;
      const effSpeed = e.speed * humanPaceMult * nightSpdMult * forestAggroMult * squadBuffMult * venomMoveMult;

      if (e.windWalkTimer > 0) e.windWalkTimer--;
      if (e.enemyAvatarTimer > 0) e.enemyAvatarTimer--;
      if (e.skillCd > 0) e.skillCd -= (game.isNight ? 1.35 : 1) * venomAtkRateMult;
      e.mpRegenTick = (e.mpRegenTick || 0) + 1;
      if (e.mpRegenTick >= 85) {
        e.mpRegenTick = 0;
        e.mp = Math.min(e.maxMp || 40, (e.mp || 0) + 2);
      }
      // Tick Action-Movie Hit-Flash, Elastic Squash/Stretch & Tactical Backstep Timers!
      if ((e.hitFlashTimer || 0) > 0) e.hitFlashTimer--;
      if (typeof e.squashX === "number") e.squashX += (1 - e.squashX) * 0.22;
      else e.squashX = 1;
      if (typeof e.squashY === "number") e.squashY += (1 - e.squashY) * 0.22;
      else e.squashY = 1;

      const prevEY = e.y;
      clampEnemyToOpenWorld(e, e.x, e.z);
      if (!e.isParagliding && !e.isHydroflying && !e.isAerial) {
        const eFloorY = e.inWater ? 0 : getSupportingPlatformY(e.x, e.z, e.y, prevEY, false);
        e.supportY = eFloorY;
        if (e.y > eFloorY || e.vy !== 0) {
          const prevEVy = e.vy;
          e.y += e.vy;
          e.vy -= 0.72;
          // ZERO mid-air somersault flipping on hit or KO!
          e.knockSpin = 0;
          e.knockSpinVel = 0;
          if (e.vy <= 0 && e.y <= eFloorY) {
            if ((e.state === "down" || e.state === "ko") && !e.hasBounced && Math.abs(prevEVy) > 2.6 && !e.inWater) {
              // Grounded Realistic Pavement Impact & Subtle Recoil Settle (Zero Flipping!)
              e.hasBounced = true;
              e.y = eFloorY + 1;
              e.vy = Math.min(3.4, Math.abs(prevEVy) * 0.34);
              e.vx *= 0.62;
              e.squashX = 1.12;
              e.squashY = 0.88;
              spawnActionDust(e.x, e.z, eFloorY, -Math.sign(e.vx || 1), 5, "rgba(226, 232, 240, 0.78)");
            } else {
              e.y = eFloorY;
              e.vy = 0;
              e.knockSpin = 0;
              if (prevEVy < -2.8 && !e.inWater) {
                e.squashX = 1.08;
                e.squashY = 0.92;
                spawnActionDust(e.x, e.z, eFloorY, 0, 2);
              }
            }
          }
        } else {
          e.y = eFloorY;
        }
      } else if ((e.isAerial || e.isHydroflying) && e.state === "ko") {
        e.y = Math.max(0, e.y - 3.2);
      } else if (e.isHydroflying) {
        e.y += (68 + Math.sin(performance.now() * 0.005 + e.id) * 12 - e.y) * 0.1;
      }

      if (e.state === "ko") {
        const prevKX = e.x;
        e.x += e.vx;
        clampEnemyToOpenWorld(e, prevKX, e.z);
        e.vx *= 0.85;
        if (e.isParagliding) e.y = Math.max(0, e.y - 2.4);
        e.stateTimer--;
        e.blinkHide = e.stateTimer < 24 && Math.floor(e.stateTimer / 3) % 2 === 0;

        if (e.stateTimer <= 0) {
          const nightRewardMult = game.isNight ? 1.35 : 1.0;
          const styleRewardMult = getStyleRewardMult();
          const lootMult =
            (p.jobChfLootMult || 1.0) * (hasUnlockedPassive(p, "dividend") ? 1.35 : 1.0) * styleRewardMult;
          if (hasUnlockedPassive(p, "dividend")) {
            p.hp = Math.min(p.maxHp, p.hp + 8);
            p.mp = Math.min(p.maxMp, p.mp + 8);
          }
          if (e.isParagliding || e.isAerial || e.isHydroflying) {
            const paraCash = Math.round(52 * (1 + ((e.level || 1) - 1) * 0.65) * nightRewardMult * lootMult);
            p.chf += paraCash;
            audio.sfxCoin();
            addFloatText(`+${fmtCash(paraCash, zone)}`, e.x - game.camX, e.z - (e.y || 95), "#4ade80");
          } else {
            dropCoins(e.x, e.z, Math.round(e.coins[0] * nightRewardMult * lootMult), Math.round(e.coins[1] * nightRewardMult * lootMult), e.inWater, e.roadLayer || 0);
          }

          gainCombatXP(Math.round((e.xp || 22) * nightRewardMult * styleRewardMult));

          // Track active Branching Story RPG Mission / Career Shift kill progress!
          if (game.rpg && game.rpg.activeContract) {
            game.rpg.activeContract.progress = (game.rpg.activeContract.progress || 0) + 1;
            if (game.rpg.activeContract.progress >= game.rpg.activeContract.goalKills) {
              resolveActiveRpgMission(true, "cleared");
            }
          }

          const bountyMult = 1 + Math.max(0, p.level - 3) * 0.15;
          if (e.isAirportCriminal && zone.airportCode && ["ZRH", "BSL", "GVA"].includes(zone.airportCode)) {
            game.caughtAirports.add(zone.airportCode);
            const bAmt = Math.round(450 * bountyMult);
            p.chf += bAmt;
            audio.sfxBountyArrest();
            addFloatText(`🚨 ${zone.airportCode} FUGITIVE BOUNTY! ${fmtCash(bAmt, zone, { signed: true })}!`, p.x - game.camX, p.z - 140, "#fde047");
          }

          // Asia-Pacific Station Chief Defeated (Mission 6: Seoul / Singapore / Shanghai / Tokyo / Sydney)!
          if (e.isAirportCriminal && zone.apacBossId) {
            game.story.apacCleared.add(zone.apacBossId);
            const cAmt = Math.round(1250 * bountyMult);
            p.chf += cAmt;
            audio.sfxBountyArrest();
            addFloatText(`★ ${zone.apacBossId} CHIEF DEFEATED! ${fmtCash(cAmt, zone, { signed: true })}! ★`, p.x - game.camX, p.z - 140, "#4ade80");
            if (game.story.chapter === 6 && game.story.seoulDone && game.story.singaporeDone && game.story.apacCleared.size >= 2) {
              const sid = game.sessionId;
              setTimeout(() => {
                if (game.sessionId === sid) checkAdvanceChapter6();
              }, 900);
            }
          }

          const wasBoss = e.type === "boss";

          // 🎯 SWISS SPECIAL OPS KILL & OBJECTIVE TRACKING (NUCLEAR TANKS / BUNKER BOSS / AIR BASE JETS)!
          if (game.story && game.story.specialOps) {
            const ops = game.story.specialOps;
            if (zone.isNuclearPlantZone && ops.nuclear && !ops.nuclear.completed) {
              if (e.isEnemyTank) {
                ops.nuclear.tanksDestroyed++;
                if (audio.sfxTankExplode) audio.sfxTankExplode();
                addHitSparks(e.x - game.camX, e.z - 28, "#f97316", 24);
                addFloatText(
                  `💥 TERRORIST TANK DESTROYED (${Math.min(ops.nuclear.tanksRequired, ops.nuclear.tanksDestroyed)}/${ops.nuclear.tanksRequired})!`,
                  e.x - game.camX,
                  e.z - 96,
                  "#fde047"
                );
                checkCompleteNuclearOp();
              } else if (e.isNuclearBoss) {
                ops.nuclear.bossDefeated = true;
                addFloatText("☢️ COMMANDER KRYPTON DEFEATED! SECURE 3 CONSOLES [E]!", e.x - game.camX, e.z - 105, "#4ade80");
                checkCompleteNuclearOp();
              }
            }
            if (zone.isBunkerZone && ops.bunker && !ops.bunker.completed && e.isBunkerBoss) {
              ops.bunker.bossDefeated = true;
              addFloatText("🏔️ IRON KOMMANDANT DEFEATED! PRESS [E] AT REDOUBT TERMINAL!", e.x - game.camX, e.z - 108, "#4ade80");
            }
            if (zone.isAirBaseZone && ops.airbase && !ops.airbase.completed && (e.beastKind === "enemy_jet" || e.beastKind === "sky_gunship")) {
              ops.airbase.jetsDowned++;
              if (ops.airbase.jetsDowned >= ops.airbase.jetsRequired) {
                ops.airbase.completed = true;
                p.chf += 1200;
                p.hp = p.maxHp;
                p.mp = p.maxMp;
                grantPlayerLevelUp(1);
                if (!game.completedCantons.has("BE")) completeCantonMission("BE");
                audio.sfxMissionComplete();
                addBubble("✈️✅ SWISS AIRSPACE SECURED! +CHF 1,200 & +1 LV!", p, 140);
                addFloatText("🏆 OP SKYSHIELD COMPLETE! +CHF 1,200 • +1 LV • BE SECURED!", VIEW_W / 2, 180, "#4ade80");
              } else {
                addFloatText(
                  `✈️ HOSTILE AIRCRAFT DOWN (${ops.airbase.jetsDowned}/${ops.airbase.jetsRequired})!`,
                  e.x - game.camX,
                  e.z - (e.y || 95) - 36,
                  "#38bdf8"
                );
              }
            }
            if (zone.isTankBattleZone && ops.tankBattle && !ops.tankBattle.completed && e.isEnemyTank) {
              ops.tankBattle.tanksDestroyed++;
              if (audio.sfxTankExplode) audio.sfxTankExplode();
              addHitSparks(e.x - game.camX, e.z - 28, "#f97316", 24);
              if (ops.tankBattle.tanksDestroyed >= ops.tankBattle.tanksRequired) {
                ops.tankBattle.completed = true;
                p.chf += 1100;
                p.hp = p.maxHp;
                p.mp = p.maxMp;
                grantPlayerLevelUp(1);
                audio.sfxMissionComplete();
                addBubble(
                  locText({
                    en: "🛡️✅ TANK BATTLE VICTORY! +CHF 1,100 & +1 LV!",
                    de: "🛡️✅ PANZERSCHLACHT GEWONNEN! +CHF 1'100 & +1 STUFE!",
                    zh: "🛡️✅ 坦克大战胜利！+CHF 1,100 & +1 级！"
                  }),
                  p,
                  145
                );
                addFloatText(
                  locText({
                    en: "🏆 TANK BATTLE COMPLETE! ALL 12 TANKS DESTROYED! +CHF 1,100!",
                    de: "🏆 PANZERSCHLACHT SIEG! ALLE 12 PANZER ZERSTÖRT! +CHF 1'100!",
                    zh: "🏆 坦克大战通关！12辆敌军坦克全歼！+CHF 1,100！"
                  }),
                  VIEW_W / 2,
                  180,
                  "#4ade80"
                );
              } else {
                addFloatText(
                  locText({
                    en: `💥 TANK DESTROYED (${ops.tankBattle.tanksDestroyed}/${ops.tankBattle.tanksRequired})!`,
                    de: `💥 PANZER ZERSTÖRT (${ops.tankBattle.tanksDestroyed}/${ops.tankBattle.tanksRequired})!`,
                    zh: `💥 坦克击毁 (${ops.tankBattle.tanksDestroyed}/${ops.tankBattle.tanksRequired})!`
                  }),
                  e.x - game.camX,
                  e.z - 96,
                  "#fde047"
                );
              }
            }
            if (zone.isZombieLawnZone && ops.zombieLawn && !ops.zombieLawn.completed && e.isZombie) {
              ops.zombieLawn.zombiesDefeated++;
              if (ops.zombieLawn.zombiesDefeated >= ops.zombieLawn.zombiesRequired) {
                ops.zombieLawn.completed = true;
                p.chf += 1200;
                p.hp = p.maxHp;
                p.mp = p.maxMp;
                grantPlayerLevelUp(1);
                audio.sfxMissionComplete();
                addBubble(
                  locText({
                    en: "🌻✅ LAWN DEFENSE VICTORY! LAWN SAVED! +CHF 1,200!",
                    de: "🌻✅ GARTEN GERETTET! SIEG! +CHF 1'200!",
                    zh: "🌻✅ 植物大战僵尸胜利！草坪保卫成功！+CHF 1,200！"
                  }),
                  p,
                  145
                );
                addFloatText(
                  locText({
                    en: "🏆 BOTANICAL LAWN DEFENSE COMPLETE! 18 ZOMBIES DEFEATED! +CHF 1,200!",
                    de: "🏆 GARTEN-VERTEIDIGUNG SIEG! 18 ZOMBIES BESIEGT! +CHF 1'200!",
                    zh: "🏆 植物大战僵尸通关！18只僵尸全部消灭！+CHF 1,200！"
                  }),
                  VIEW_W / 2,
                  180,
                  "#4ade80"
                );
              } else {
                addFloatText(
                  locText({
                    en: `🧟 ZOMBIE DOWN (${ops.zombieLawn.zombiesDefeated}/${ops.zombieLawn.zombiesRequired})!`,
                    de: `🧟 ZOMBIE BESIEGT (${ops.zombieLawn.zombiesDefeated}/${ops.zombieLawn.zombiesRequired})!`,
                    zh: `🧟 僵尸击倒 (${ops.zombieLawn.zombiesDefeated}/${ops.zombieLawn.zombiesRequired})!`
                  }),
                  e.x - game.camX,
                  e.z - 96,
                  "#4ade80"
                );
              }
            }
          }

          // 🌍 27-COUNTRY LOCAL MISSION PROGRESS (Local Foes + Local Scene Leader!)
          recordCountryMissionProgress(zone, "kill");
          if (e.isSceneLeader || e.type === "boss" || e.isAirportCriminal) {
            recordCountryMissionProgress(zone, "leader");
          }

          if (e.spawnSlotKey) {
            if (!game.zoneRespawnState) game.zoneRespawnState = {};
            const rKey = e.respawnKey || getRespawnKey(game.zoneIndex, game.verticalLevel || 0);
            if (!game.zoneRespawnState[rKey]) {
              game.zoneRespawnState[rKey] = {
                killedSlots: new Set(),
                lastKillEpoch: game.nocturnalEpochs || 0,
                playerHasLeftSinceKill: false
              };
            }
            const zr = game.zoneRespawnState[rKey];
            zr.killedSlots.add(e.spawnSlotKey);
            zr.lastKillEpoch = game.nocturnalEpochs || 0;
            zr.playerHasLeftSinceKill = false;
          }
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
            const sid = game.sessionId;
            setTimeout(() => {
              if (game.sessionId === sid && game.bossDefeated) {
                game.skillTarget = null;
                game.mode = "victory";
                syncHeaderButtonStates();
              }
            }, 2200);
          }
        }
        continue;
      }

      if (e.state === "down" || e.state === "hurt") {
        const minX = e.isParagliding ? 800 : 65;
        const maxLimX = getWorldMaxX(zone);
        const prevEX = e.x;
        let nextEX = Math.max(minX, Math.min(maxLimX, e.x + e.vx));
        if (!e.isAerial && !e.isParagliding && !e.inWater) {
          if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
            const owK = resolveOpenWorldBuildingCollision(prevEX, e.z, nextEX, e.z, ZONES, e.isEnemyTank ? 34 : 22);
            if (Math.abs(owK.x - nextEX) > 0.1) e.vx = 0;
            nextEX = owK.x;
            e.z = owK.z;
          } else {
            const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
            const eObs = resolveWorldObstacleCollision(prevEX, e.z, nextEX, e.z, e.y || 0, {
              extraPadX: e.isEnemyTank ? 22 : 0,
              maxZ: maxDryZ
            });
            nextEX = eObs.x;
            if (eObs.blockedX) e.vx = 0;
          }
        }
        e.x = nextEX;
        e.vx *= 0.78;
        e.stateTimer--;
        if (e.stateTimer <= 0) e.state = "idle";
        continue;
      }

      // Crowd Control States: Stun / Hex (Frog) / Sleep / Entangling Roots!
      if (e.stunTimer > 0) {
        e.stunTimer--;
        e.vx = 0;
        e.state = "idle";
        continue;
      }
      if (e.hexTimer > 0) {
        e.hexTimer--;
        const prevHX = e.x;
        e.vx = (Math.random() - 0.5) * 1.4;
        e.x = Math.max(65, Math.min(getWorldMaxX(zone), e.x + e.vx));
        clampEnemyToOpenWorld(e, prevHX, e.z);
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
        e.x += e.facing * (e.speed * (e.isHydroflying ? 0.75 : 0.45));
        if (game.openWorldMode && getDistrictAt) {
          const wD = getDistrictAt(e.x, e.z);
          if (e.x < wD.ox + 160) e.facing = 1;
          if (e.x > wD.ox + (OPEN_WORLD_TILE_W || 1280) - 160) e.facing = -1;
        } else {
          if (e.x < 220) e.facing = 1;
          if (e.x > zone.width - 220) e.facing = -1;
        }
        // Enemy Hydroflyers over the river/lake can spray pressurized water-jet blasts at players near the quay!
        if (e.isHydroflying && e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 220 && Math.abs(p.z - e.z) <= 85) {
          e.aiCooldown = 85;
          e.facing = p.x >= e.x ? 1 : -1;
          game.enemyOrbs.push({
            id: uidCounter++,
            owner: e,
            x: e.x + e.facing * 24,
            z: p.z,
            y: 42,
            vx: e.facing * 10.5,
            color: "#38bdf8",
            stun: false,
            damage: e.damage,
            life: 32
          });
        }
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

      // --- DELIBERATE ATTACK-ON-TITAN ENEMY TELEGRAPH WIND-UP (POISED COIL -> SURGICAL STRIKE LUNGE!) ---
      if ((e.attackWindup || 0) > 0) {
        e.attackWindup--;
        e.state = "idle";
        e.facing = getScreenFacingForDelta(p.x - e.x, p.z - e.z, e.facing);
        if (e.attackWindup <= 0) {
          const nextAtk = e.pendingAttack || "punch";
          const nextDur = e.pendingAttackDur || 30;
          e.state = nextAtk;
          e.stateTimer = nextDur;
          e.attackMaxTimer = nextDur;
          e.comboStep = e.pendingCombo || 1;
          e.lungeVx = e.facing * (nextAtk === "kick" || nextAtk === "jumpkick" ? 1.9 : 1.5);
          e.squashX = 1.04;
          e.squashY = 0.97;
          if (nextAtk === "jumpkick" && e.y <= (e.supportY || 0) + 2) {
            e.vy = 4.2;
            e.y = (e.supportY || 0) + 2;
          }
          if (!e.inWater) {
            spawnActionDust(e.x - e.facing * 10, e.z, e.y || 0, -e.facing, 2);
          }
          if ((e.comboStep >= 2 || nextAtk === "jumpkick" || e.isSceneLeader) && game.dodgeGhosts) {
            game.dodgeGhosts.push({
              x: e.x - e.facing * 8,
              z: e.z,
              y: e.y || 0,
              facing: e.facing || -1,
              life: 10,
              maxLife: 10,
              pose: nextAtk === "kick" || nextAtk === "jumpkick" ? "kick" : "finisher",
              color: e.isSceneLeader ? e.leaderAura || "#facc15" : "#94a3b8",
              roadLayer: e.roadLayer || 0,
              roadWy: e.roadWy || 0
            });
          }
        }
        continue;
      }

      // --- AGILE MARTIAL TACTICAL BACKSTEP HOP (CREATES CINEMATIC ACTION-MOVIE SPACING!) ---
      if ((e.backstepTimer || 0) > 0) {
        e.backstepTimer--;
        e.state = "idle";
        e.facing = getScreenFacingForDelta(p.x - e.x, p.z - e.z, e.facing);
        const prevBX = e.x;
        const prevBZ = e.z;
        let nextBX = Math.max(65, Math.min(getWorldMaxX(zone), e.x + (e.backstepVx || 0)));
        e.backstepVx = (e.backstepVx || 0) * 0.86;
        if (!e.isAerial && !e.isParagliding && !e.inWater) {
          if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
            const bOW = resolveOpenWorldBuildingCollision(prevBX, prevBZ, nextBX, prevBZ, ZONES, 22);
            nextBX = bOW.x;
          } else {
            const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
            const bObs = resolveWorldObstacleCollision(prevBX, prevBZ, nextBX, prevBZ, e.y || 0, { maxZ: maxDryZ });
            nextBX = bObs.x;
          }
        }
        e.x = nextBX;
        e._lastOWX = e.x;
        continue;
      }

      if (e.state === "punch" || e.state === "kick" || e.state === "jumpkick") {
        // Drive explosive forward strike lunge momentum during the opening strike phase!
        if (Math.abs(e.lungeVx || 0) > 0.35 && !e.isTurret && !e.isEnemyTank) {
          const prevSX = e.x;
          const prevSZ = e.z;
          let nextSX = Math.max(65, Math.min(getWorldMaxX(zone), e.x + e.lungeVx));
          // Stop cleanly right at melee spacing so enemies don't overlap straight through the hero
          if (Math.abs(nextSX - p.x) < 34 && Math.abs(e.z - p.z) < 28) {
            nextSX = prevSX;
            e.lungeVx = 0;
          } else if (!e.isAerial && !e.isParagliding && !e.inWater) {
            if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
              const sOW = resolveOpenWorldBuildingCollision(prevSX, prevSZ, nextSX, prevSZ, ZONES, 22);
              nextSX = sOW.x;
            } else {
              const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
              const sObs = resolveWorldObstacleCollision(prevSX, prevSZ, nextSX, prevSZ, e.y || 0, { maxZ: maxDryZ });
              nextSX = sObs.x;
            }
          }
          e.x = nextSX;
          e._lastOWX = e.x;
          e.lungeVx *= 0.72;
        }
        if (!hasQuillVenom || e.quillPoisonTimer % 2 === 0) {
          e.stateTimer--;
        }
        const hitFrame = Math.max(4, Math.floor((e.attackMaxTimer || 12) * 0.56));
        if (e.stateTimer === hitFrame && (!hasQuillVenom || e.quillPoisonTimer % 2 === 0)) {
          // Check if a Blademaster Mirror Image Decoy (剑圣分身) intercepts the enemy swing!
          const decoyClone = game.summons.find(
            (s) =>
              s.kind === "blade_clone" &&
              s.timer > 0 &&
              Math.abs(s.x - e.x) <= 68 &&
              Math.abs(s.z - e.z) <= 36 &&
              (p.windWalkTimer > 0 || Math.abs(s.x - e.x) < Math.abs(p.x - e.x))
          );
          if (decoyClone) {
            decoyClone.timer = Math.max(0, decoyClone.timer - 40);
            addHitSparks(decoyClone.x - game.camX, decoyClone.z - 42, "#38bdf8", 8);
            addFloatText("💨 ILLUSION DECOY!", decoyClone.x - game.camX, decoyClone.z - 86, "#7dd3fc");
          } else {
            const dx = (p.x - e.x) * e.facing;
            const dz = Math.abs(p.z - e.z);
            const dy = Math.abs(p.y - e.y);
            if (dx >= -10 && dx <= 72 && dz <= 38 && dy <= 55) {
              let hitDmg = e.damage;
              if ((e.mp || 0) >= 24) {
                e.mp -= 14;
                hitDmg = Math.round(hitDmg * 1.25);
              }
              damagePlayer(hitDmg, e.facing, e);
            }
          }
        }
        if (e.stateTimer <= 0) {
          const isMartialFoe = Boolean(
            e.isKarate ||
              e.isBoxer ||
              e.isMatrixAgent ||
              e.isSceneLeader ||
              e.style === "kungfu_master" ||
              e.style === "samurai_ronin" ||
              e.style === "street_ninja"
          );
          // Measured 14% chance for martial masters to follow up with a deliberate 2-Hit Combo!
          if (
            isMartialFoe &&
            (e.comboStep || 1) === 1 &&
            Math.hypot(p.x - e.x, p.z - e.z) <= 92 &&
            Math.random() < 0.14
          ) {
            const prevAtkState = e.state;
            e.state = "idle";
            e.pendingAttack = e.isBoxer ? "punch" : prevAtkState === "punch" ? "kick" : "punch";
            e.pendingAttackDur = 28;
            e.pendingCombo = 2;
            e.attackWindup = 15;
            e.attackWindupMax = 15;
            e.lungeVx = 0;
          } else {
            e.state = "idle";
            e.comboStep = 1;
            e.lungeVx = 0;
            const baseCd = Math.round((88 + Math.floor(Math.random() * 50)) * (hasQuillVenom ? 1.55 : 1));
            e.aiCooldown = game.isNight ? Math.max(54, Math.round(baseCd * 0.72)) : baseCd;
            // Controlled 10% Grounded Tactical Step-Back after trading blows!
            if (
              isMartialFoe &&
              !e.inWater &&
              !e.isParagliding &&
              !e.isHydroflying &&
              (e.y || 0) <= (e.supportY || 0) + 2 &&
              Math.random() < 0.10
            ) {
              e.backstepTimer = 24;
              e.backstepVx = -e.facing * 1.65;
              e.squashX = 0.97;
              e.squashY = 1.03;
              spawnActionDust(e.x, e.z, e.supportY || 0, e.facing, 2);
            }
          }
        }
        continue;
      }

      // 🌻 植物大战僵尸: Wall-Nuts Hold Back Shambling Zombies in Their Lane While Taking Nibbles!
      if (zone.isZombieLawnZone && e.isZombie && game.lawnPlants && game.lawnPlants.length > 0) {
        const blockerNut = game.lawnPlants.find(
          (pl) => pl.kind === "wallnut" && pl.hp > 0 && Math.abs(e.x - pl.x) <= 38 && Math.abs(e.z - pl.z) <= 36
        );
        if (blockerNut) {
          e.facing = -1;
          e.state = "punch";
          e.stateTimer = 10;
          blockerNut.hp -= 0.45;
          if (blockerNut.hp <= 0) {
            blockerNut.kind = "empty";
            blockerNut.nextPlant = "wallnut";
            blockerNut.prompt = "[E] 🥜 REPLANT WALL-NUT (50☀️)";
            addHitSparks(blockerNut.x - game.camX, blockerNut.z - 22, "#d97706", 12);
          }
          continue;
        }
      }

      const distToPlayer = Math.hypot(p.x - e.x, p.z - e.z);
      if (distToPlayer > (zone.isZombieLawnZone ? 1350 : 860)) {
        e.state = "idle";
        continue;
      }

      e.facing = getScreenFacingForDelta(p.x - e.x, p.z - e.z, e.facing);
      if (e.aiCooldown > 0) e.aiCooldown -= (game.isNight ? 1.35 : 1) * (zone.isForestZone ? 1.45 : 1) * venomAtkRateMult;

      // Enemy Bladestorm Cyclone Active!
      if (e.enemyBladestormTimer > 0) {
        e.enemyBladestormTimer--;
        const prevBX = e.x;
        const prevBZ = e.z;
        e.x += Math.sign(p.x - e.x) * (effSpeed * 1.15);
        e.z += Math.sign(p.z - e.z) * (effSpeed * 0.7);
        clampEnemyToOpenWorld(e, prevBX, prevBZ);
        if (e.enemyBladestormTimer % 24 === 0 && Math.abs(p.x - e.x) <= 92 && Math.abs(p.z - e.z) <= 52) {
          damagePlayer(Math.round(e.damage * 0.95), e.facing, e);
        }
        continue;
      }

      // Cyclone Wrestler Spinning Lariat Active!
      if ((e.lariatTimer || 0) > 0) {
        e.lariatTimer--;
        e.state = "idle";
        if (e.lariatTimer % 4 === 0) e.facing *= -1;
        const prevLX = e.x;
        const prevLZ = e.z;
        let nextLX = Math.max(65, Math.min(getWorldMaxX(zone), e.x + Math.sign(p.x - e.x) * (effSpeed * 0.95)));
        let nextLZ = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), e.z + Math.sign(p.z - e.z) * (effSpeed * 0.6)));
        if (!e.inWater) {
          if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
            const lOW = resolveOpenWorldBuildingCollision(prevLX, prevLZ, nextLX, nextLZ, ZONES, 22);
            nextLX = lOW.x;
            nextLZ = lOW.z;
            if (!isSpecialArenaOpenWorld() && resolveViaductLayerMovement) {
              const lVia = resolveViaductLayerMovement(prevLX, prevLZ, nextLX, nextLZ, e.roadLayer || 0, 16);
              nextLX = lVia.x;
              nextLZ = lVia.z;
              e.roadLayer = lVia.roadLayer;
              e.roadWy = lVia.wy;
            }
          } else {
            const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
            const lObs = resolveWorldObstacleCollision(prevLX, prevLZ, nextLX, nextLZ, e.y || 0, { maxZ: maxDryZ });
            nextLX = lObs.x;
            nextLZ = lObs.z;
          }
        }
        e.x = nextLX;
        e.z = nextLZ;
        e._lastOWX = e.x;
        e._lastOWZ = e.z;
        if (e.lariatTimer % 18 === 0 && Math.abs(p.x - e.x) <= 94 && Math.abs(p.z - e.z) <= 50 && Math.abs(p.y - e.y) <= 60) {
          addHitSparks(p.x - game.camX, p.z - p.y - 46, "#fb923c", 8);
          damagePlayer(Math.round(e.damage * 0.88), p.x >= e.x ? 1 : -1, e);
        }
        continue;
      }

      // Hero-Class Scene Leaders of ANY archetype (including Beasts, Tanks, Jets, Drones, Bikers & Zombies) can cast their 4 Hero Skills!
      if (e.isSceneLeader && (e.isBeast || e.isMotoGang || e.isZombie) && tryCastEnemySkill(e)) {
        continue;
      }

      // --- MOTORCYCLE GANG AI (Throttle Rev Telegraph -> Wheelie Nitro Charge & Heavy Chain Brawl)! ---
      if (e.isMotoGang && !e.inWater) {
        const isCaptain = e.type === "moto_captain";
        if ((e.motoWindup || 0) > 0) {
          e.motoWindup--;
          e.vx = 0;
          if (e.motoWindup === 0) {
            e.motoChargeTimer = isCaptain ? 30 : 26;
            e.vx = e.facing * (isCaptain ? 9.4 : 8.4) * nightSpdMult;
          }
          continue;
        }
        if ((e.motoChargeTimer || 0) > 0) {
          e.motoChargeTimer--;
          const prevMX = e.x;
          const prevMZ = e.z;
          e.x = Math.max(65, Math.min(getWorldMaxX(zone), e.x + e.vx));
          e.z = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), e.z + Math.sign(p.z - e.z) * 1.35));
          if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
            const mOW = resolveOpenWorldBuildingCollision(prevMX, prevMZ, e.x, e.z, ZONES, 24);
            e.x = mOW.x;
            e.z = mOW.z;
            if (!isSpecialArenaOpenWorld() && resolveViaductLayerMovement) {
              const mVia = resolveViaductLayerMovement(prevMX, prevMZ, e.x, e.z, e.roadLayer || 0, 18);
              e.x = mVia.x;
              e.z = mVia.z;
              e.roadLayer = mVia.roadLayer;
              e.roadWy = mVia.wy;
            }
          }
          e._lastOWX = e.x;
          e._lastOWZ = e.z;
          if (e.motoChargeTimer % 4 === 0) {
            addHitSparks(e.x - game.camX - e.facing * 36, e.z - 12, "#f97316", 2);
          }
          if (Math.abs(p.x - e.x) <= 56 && Math.abs(p.z - e.z) <= 38 && Math.abs(p.y - e.y) <= 34) {
            damagePlayer(Math.round(e.damage * (isCaptain ? 1.25 : 1.15)), e.facing, e);
            e.motoChargeTimer = 0;
            e.aiCooldown = game.isNight ? 38 : 56;
          }
          continue;
        }
        if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) >= 105 && Math.abs(p.x - e.x) <= 360 && Math.abs(p.z - e.z) <= 46) {
          e.motoWindup = game.isNight ? 18 : 24;
          e.aiCooldown = game.isNight ? 68 : 96;
          if (audio.sfxMotoRoar) audio.sfxMotoRoar();
          addFloatText("🏍️ BIKER CHARGE! [SPACE JUMP!]", e.x - game.camX, e.z - e.y - 96, "#fb923c");
          continue;
        }
      }

      // --- SPECIALIZED BEAST & CREATURE AI (Swooping Bats, Pouncing Dogs/Wolves/Robo-Dogs, Charging Boars, Shockwave Bears)! ---
      if (e.isBeast && !e.inWater) {
        // 1. SWOOPING BAT (Hovers above normal punch height, screeches, then dive-bombs diagonally!)
        if (e.beastKind === "bat") {
          const targetHover = (e.hoverY || 74) + Math.sin(performance.now() * 0.006 + e.id) * 9;
          if ((e.beastWindup || 0) > 0) {
            e.beastWindup--;
            e.y += (targetHover + 14 - e.y) * 0.15;
            if (e.beastWindup === 0) {
              e.beastChargeTimer = 26;
              e.vx = e.facing * 8.2 * nightSpdMult;
            }
            continue;
          }
          if ((e.beastChargeTimer || 0) > 0) {
            e.beastChargeTimer--;
            e.x = Math.max(65, Math.min(getWorldMaxX(zone), e.x + e.vx));
            e.y += (Math.max(18, p.y + 18) - e.y) * 0.22;
            if (Math.abs(p.x - e.x) <= 44 && Math.abs(p.z - e.z) <= 38 && Math.abs(p.y - e.y) <= 42) {
              damagePlayer(e.damage, e.facing, e);
              e.beastChargeTimer = 0;
              e.aiCooldown = game.isNight ? 36 : 55;
            }
            continue;
          }
          e.y += (targetHover - e.y) * 0.1;
          const bDx = p.x - e.facing * 120 - e.x;
          const bDz = p.z - e.z;
          e.x += Math.sign(bDx) * Math.min(Math.abs(bDx), effSpeed);
          e.z = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), e.z + Math.sign(bDz) * Math.min(Math.abs(bDz), effSpeed * 0.8)));
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 210 && Math.abs(p.z - e.z) <= 48) {
            e.beastWindup = game.isNight ? 15 : 20;
            e.aiCooldown = game.isNight ? 68 : 95;
            audio.sfxBeastWarn("bat");
            addFloatText("🦇 DIVE!! [JUMP + J]", e.x - game.camX, e.z - e.y - 42, "#fca5a5");
          }
          continue;
        }

        // 2. BERNESE BEAR (Rears up on hind legs, then unleashes a Jump-Over Ground Shockwave Ring!)
        if (e.beastKind === "bear") {
          if ((e.bearSlamWindup || 0) > 0) {
            e.bearSlamWindup--;
            e.vx = 0;
            if (e.bearSlamWindup === 0) {
              audio.sfxGroundSlam();
              triggerImpact(3, 10, 6);
              game.groundWaves.push({
                x: e.x + e.facing * 22,
                z: e.z,
                radius: 20,
                maxRadius: 195,
                life: 26,
                maxLife: 26,
                damage: Math.round(e.damage * 1.15),
                owner: e,
                isPlayerWave: false
              });
              e.aiCooldown = game.isNight ? 68 : 95;
            }
            continue;
          }
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 175 && Math.abs(p.z - e.z) <= 58) {
            e.bearSlamWindup = game.isNight ? 26 : 34;
            audio.sfxBeastWarn("bear");
            addFloatText("🐻 BEAR SLAM! [SPACE JUMP!]", e.x - game.camX, e.z - e.y - 98, "#fde047");
            continue;
          }
        }

        // 3. GUARD DOGS, TIMBER WOLVES, SHADOW LYNX, ETH ROBO-HOUNDS & WILD BOARS (Telegraphed Pounce / Charge!)
        if (["dog", "wolf", "lynx", "robodog", "boar"].includes(e.beastKind)) {
          const isLynx = e.beastKind === "lynx";
          if ((e.beastWindup || 0) > 0) {
            e.beastWindup--;
            e.vx = 0;
            if (e.beastWindup === 0) {
              e.beastChargeTimer = e.beastKind === "boar" ? 26 : isLynx ? 22 : 20;
              e.vx = e.facing * (isLynx ? 11.2 : e.beastKind === "boar" ? 8.6 : 9.4) * nightSpdMult * forestAggroMult;
              if (e.beastKind !== "boar") {
                e.vy = isLynx ? 5.6 : 4.6;
                e.y = (e.supportY || 0) + 2;
              }
            }
            continue;
          }
          if ((e.beastChargeTimer || 0) > 0) {
            e.beastChargeTimer--;
            e.x = Math.max(65, Math.min(getWorldMaxX(zone), e.x + e.vx));
            if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
              const bcOW = resolveOpenWorldBuildingCollision(e.x, e.z, e.x, e.z, ZONES, 22);
              e.x = bcOW.x;
              e.z = bcOW.z;
            }
            if (e.beastKind === "boar" && e.beastChargeTimer % 4 === 0) {
              addHitSparks(e.x - game.camX - e.facing * 18, e.z, "#d6d3d1", 2);
            }
            if (Math.abs(p.x - e.x) <= 46 && Math.abs(p.z - e.z) <= 36 && Math.abs(p.y - e.y) <= 34) {
              damagePlayer(e.damage, e.facing, e);
              e.beastChargeTimer = 0;
              e.aiCooldown = isLynx ? 26 : game.isNight ? 36 : 55;
            }
            continue;
          }
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) >= 75 && Math.abs(p.x - e.x) <= 265 && Math.abs(p.z - e.z) <= 42) {
            e.beastWindup = isLynx ? 10 : game.isNight ? 14 : 20;
            e.aiCooldown = isLynx ? 44 : game.isNight ? 62 : 85;
            audio.sfxBeastWarn(isLynx ? "wolf" : e.beastKind);
            const tag = isLynx ? "🐈 LYNX SLASH-POUNCE!" : e.beastKind === "boar" ? "🐗 CHARGE!" : e.beastKind === "robodog" ? "🤖 ZAP-LEAP!" : "🐕 POUNCE!";
            addFloatText(tag, e.x - game.camX, e.z - e.y - 58, "#fca5a5");
            continue;
          }
        }

        // 4. ALPINE TATZELWURM (Swiss Folklore Dragon-Cat Wyrm: Ferocious Venom Spit + Scaled Lunge!)
        if (e.beastKind === "tatzelwurm") {
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) >= 95 && Math.abs(p.x - e.x) <= 310 && Math.abs(p.z - e.z) <= 48) {
            e.aiCooldown = 58;
            audio.sfxBeastWarn("wolf");
            addFloatText("🐉 TATZELWURM VENOM!!", e.x - game.camX, e.z - e.y - 58, "#a3e635");
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              x: e.x + e.facing * 26,
              z: e.z,
              y: 26,
              vx: e.facing * 11.2,
              color: "#84cc16",
              stun: false,
              damage: e.damage,
              life: 36
            });
            continue;
          }
        }

        // 5. SENNENTUNTSCHI / BERGGEIST PHANTOM (Swiss Folklore Forest Ghost: Phases & Hurls Eerie Ghost Wisps!)
        if (e.beastKind === "berggeist") {
          const gHover = (e.hoverY || 44) + Math.sin(performance.now() * 0.006 + e.id) * 10;
          e.y += (gHover - e.y) * 0.12;
          const gDx = p.x - e.facing * 155 - e.x;
          const gDz = p.z - e.z;
          e.x += Math.sign(gDx) * Math.min(Math.abs(gDx), effSpeed);
          e.z = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), e.z + Math.sign(gDz) * Math.min(Math.abs(gDz), effSpeed * 0.85)));
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 340 && Math.abs(p.z - e.z) <= 58) {
            e.aiCooldown = 56;
            if (audio.sfxGhostWisp) audio.sfxGhostWisp();
            // Occasional eerie folklore phantom blink behind/beside player!
            if (Math.abs(p.x - e.x) > 210 && Math.random() < 0.45) {
              e.x = Math.max(65, Math.min(getWorldMaxX(zone), p.x + (Math.random() < 0.5 ? -135 : 135)));
              e.facing = p.x >= e.x ? 1 : -1;
              addHitSparks(e.x - game.camX, e.z - e.y - 24, "#c084fc", 9);
            }
            addFloatText("👻 FOLKLORE GHOST WISP!", e.x - game.camX, e.z - e.y - 54, "#7dd3fc");
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              x: e.x + e.facing * 22,
              z: e.z,
              y: Math.max(28, (p.y || 0) + 38),
              vx: e.facing * 10.8,
              color: "#c084fc",
              stun: false,
              damage: e.damage,
              life: 40
            });
          }
          continue;
        }

        // 6. AIR BASE AERIAL SQUADRON: SYNDICATE VIPER FIGHTER JET & ROTOR GUNSHIP DOGFIGHT AI!
        if (e.beastKind === "enemy_jet" || e.beastKind === "sky_gunship") {
          const isJet = e.beastKind === "enemy_jet";
          const targetAlt = (p.inFighterJet ? p.y : e.hoverY || 112) + Math.sin(performance.now() * 0.005 + e.id) * 14;
          e.y += (Math.max(68, targetAlt) - e.y) * 0.11;
          const standoffX = p.x + (e.x >= p.x ? 220 : -220);
          const aDx = Math.max(game.openWorldMode && !isSpecialArenaOpenWorld() ? 65 : 660, Math.min(getWorldMaxX(zone), standoffX)) - e.x;
          const aDz = p.z - e.z;
          e.x += Math.sign(aDx) * Math.min(Math.abs(aDx), effSpeed);
          e.z = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), e.z + Math.sign(aDz) * Math.min(Math.abs(aDz), effSpeed * 0.8)));
          e.facing = p.x >= e.x ? 1 : -1;
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 440 && Math.abs(p.z - e.z) <= 64) {
            e.aiCooldown = isJet ? 58 : 66;
            if (audio.sfxJetCannon) audio.sfxJetCannon();
            addFloatText(isJet ? "✈️ BOGEY MISSILE!" : "🚁 GUNSHIP SALVO!", e.x - game.camX, e.z - e.y - 46, "#fb923c");
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              x: e.x + e.facing * 32,
              z: e.z,
              y: e.y,
              vx: e.facing * (isJet ? 13.5 : 11.5),
              color: isJet ? "#ef4444" : "#f97316",
              stun: false,
              damage: e.damage,
              life: 44
            });
          }
          continue;
        }

        // 7. TERRORIST BATTLE TANK & IRON GOLIATH SIEGE TANK WARFARE AI (KKW LEIBSTADT NUCLEAR PLANT)!
        if (e.beastKind === "terrorist_tank" || e.beastKind === "heavy_tank") {
          const isHeavy = e.beastKind === "heavy_tank";
          e.facing = p.x >= e.x ? 1 : -1;
          const distX = Math.abs(p.x - e.x);
          const distZ = Math.abs(p.z - e.z);
          if ((e.tankTelegraph || 0) > 0) {
            e.tankTelegraph--;
            e.state = "idle";
            if (e.tankTelegraph === 0) {
              e.aiCooldown = isHeavy ? 82 : 92;
              e.tankRecoil = 12;
              if (audio.sfxTankCannon) audio.sfxTankCannon();
              else audio.sfxGroundSlam();
              addHitSparks(e.x + e.facing * 52 - game.camX, e.z - 42, "#f97316", 10);
              game.enemyOrbs.push({
                id: uidCounter++,
                owner: e,
                isTankShell: true,
                x: e.x + e.facing * 50,
                z: e.z,
                y: 42,
                vx: e.facing * (isHeavy ? 12.6 : 11.4),
                vz: Math.max(-1.6, Math.min(1.6, (p.z - e.z) * 0.03)),
                color: isHeavy ? "#ef4444" : "#f97316",
                stun: false,
                damage: e.damage,
                life: 58
              });
            }
            continue;
          }
          // Roll into tank artillery firing standoff range (290..460px) and align Z-lane!
          const tankMinX = game.openWorldMode && !isSpecialArenaOpenWorld() ? 75 : 760;
          const tankMaxX = game.openWorldMode && !isSpecialArenaOpenWorld() ? getWorldMaxX(zone) : zone.width - 110;
          if (distX > 430) {
            e.x = Math.max(tankMinX, Math.min(tankMaxX, e.x + e.facing * effSpeed));
            e.state = "walk";
          } else if (distX < 230) {
            e.x = Math.max(tankMinX, Math.min(tankMaxX, e.x - e.facing * effSpeed * 0.72));
            e.state = "walk";
          } else {
            e.state = "idle";
          }
          if (distZ > 18) {
            e.z = Math.max(getWorldMinZ() + 14, Math.min(getWorldMaxZ() - 14, e.z + Math.sign(p.z - e.z) * Math.min(distZ, effSpeed * 0.65)));
          }
          if (game.openWorldMode && resolveOpenWorldBuildingCollision) {
            const tOW = resolveOpenWorldBuildingCollision(e.x, e.z, e.x, e.z, ZONES, 34);
            e.x = tOW.x;
            e.z = tOW.z;
          }
          if (e.aiCooldown <= 0 && distX <= 540 && distZ <= 68) {
            e.tankTelegraph = 28;
            addFloatText(isHeavy ? "🔥 SIEGE SHELL INCOMING!" : "💥 TANK CANNON LOCK!", e.x - game.camX, e.z - 84, "#fb923c");
          }
          continue;
        }

        // 8b. HUNTER COMBAT DRONE AI (Hovering Aerial Strafe + Rapid Twin Plasma Laser Bolts!)
        if (e.beastKind === "enemy_drone") {
          const hoverT = (e.hoverY || 84) + Math.sin(performance.now() * 0.008 + e.id) * 12;
          e.y += (hoverT - e.y) * 0.14;
          e.facing = p.x >= e.x ? 1 : -1;
          const desiredX = Math.max(75, Math.min(getWorldMaxX(zone), p.x - e.facing * 185));
          const dDx = desiredX - e.x;
          const dDz = p.z - e.z;
          e.x += Math.sign(dDx) * Math.min(Math.abs(dDx), effSpeed);
          e.z = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), e.z + Math.sign(dDz) * Math.min(Math.abs(dDz), effSpeed * 0.8)));
          if (e.aiCooldown <= 0 && Math.abs(p.x - e.x) <= 440 && Math.abs(p.z - e.z) <= 68) {
            e.aiCooldown = 54;
            if (audio.sfxDroneShot) audio.sfxDroneShot("mid");
            const dAng = Math.atan2(p.z - e.z, p.x - e.x);
            addHitSparks(e.x + e.facing * 18 - game.camX, e.z - e.y, e.skin || "#ef4444", 5);
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              isDroneLaser: true,
              x: e.x + e.facing * 20,
              z: e.z,
              y: e.y - 6,
              vx: Math.cos(dAng) * 13.2,
              vz: Math.sin(dAng) * 9.5,
              color: e.skin || "#ef4444",
              damage: e.damage,
              life: 44
            });
          }
          continue;
        }

        // 8. SWISS BUNKER AUTOMATED SENTRY TURRET AI (STATIONARY TWIN-LASER GUN POD)!
        if (e.beastKind === "bunker_turret") {
          e.vx = 0;
          e.vz = 0;
          e.facing = p.x >= e.x ? 1 : -1;
          e.state = "idle";
          const distX = Math.abs(p.x - e.x);
          const distZ = Math.abs(p.z - e.z);
          if (e.aiCooldown <= 0 && distX <= 520 && distZ <= 78) {
            e.aiCooldown = 62;
            if (audio.sfxTurretFire) audio.sfxTurretFire();
            else audio.sfxDroneShot("mid");
            addHitSparks(e.x + e.facing * 32 - game.camX, e.z - 38, "#ef4444", 6);
            game.enemyOrbs.push({
              id: uidCounter++,
              owner: e,
              isTurretBolt: true,
              x: e.x + e.facing * 32,
              z: e.z,
              y: 38,
              vx: e.facing * 14.2,
              vz: Math.max(-1.8, Math.min(1.8, (p.z - e.z) * 0.035)),
              color: "#ef4444",
              stun: false,
              damage: e.damage,
              life: 44
            });
          }
          continue;
        }
      }

      // Cast Enemy Mythic Hero Skill when off cooldown!
      if (tryCastEnemySkill(e)) {
        continue;
      }

      const plan = squadPlan.get(e.id);
      const canEngageMelee =
        (plan && plan.mode === "melee") ||
        (!plan && attackersCount < maxSimultaneousAttackers) ||
        e.type === "boss" ||
        e.onSkis ||
        e.isParagliding ||
        e.isHydroflying ||
        e.isAirportCriminal;

      // Crisp Attack-on-Titan Dueling Ring Separation so human fighters spread cleanly instead of clustering!
      let sepX = 0;
      let sepZ = 0;
      if (squadHumanEnemies.length >= 2) {
        for (const other of game.enemies) {
          if (other === e || other.state === "ko" || other.inWater !== e.inWater) continue;
          const ox = e.x - other.x;
          const oz = e.z - other.z;
          if (Math.abs(ox) < 76 && Math.abs(oz) < 36) {
            sepX += (ox >= 0 ? 1 : -1) * 1.35;
            sepZ += (oz >= 0 ? 1 : -1) * 0.85;
          }
        }
      }

      if (canEngageMelee) {
        attackersCount++;
        if (e.isParagliding || e.isHydroflying) e.y += (Math.max(e.isHydroflying ? 48 : 0, p.y) - e.y) * 0.09;
        const desiredSide = plan ? plan.side : -e.facing;
        const rawTargetX = p.x + desiredSide * 62;
        const targetX = Math.max(65, Math.min(getWorldMaxX(zone), rawTargetX));
        const targetZ = p.z + (plan ? plan.zOff * 0.65 : 0);
        const dx = targetX - e.x;
        const dz = targetZ - e.z;
        e.facing = getScreenFacingForDelta(p.x - e.x, p.z - e.z, e.facing);

        if (Math.abs(dx) <= 24 && Math.abs(dz) <= 24) {
          if (e.aiCooldown <= 0) {
            let chosenAtk = "punch";
            if (e.isBoxer) {
              // Pure Heavyweight Championship Boxer: snappy jabs, crosses & hooks ONLY — never kicks!
              chosenAtk = "punch";
            } else if (e.isKarate) {
              // Authentic Shotokan Karateka: crisp high kicks & flying jump-kicks mixed with reverse chops!
              const rK = Math.random();
              chosenAtk = rK < 0.56 ? "kick" : rK < 0.72 ? "jumpkick" : "punch";
            } else if (e.isMatrixAgent) {
              chosenAtk = Math.random() < 0.52 ? "kick" : "punch";
            } else if (e.isAxeGang || e.isSoldier || e.isGymBro || e.isMechBot) {
              chosenAtk = Math.random() < 0.22 ? "kick" : "punch";
            } else {
              chosenAtk = Math.random() < 0.38 ? "kick" : "punch";
            }
            const atkDur = e.isBoxer ? 28 : e.onSkis || e.isParagliding || e.isKarate || e.isMatrixAgent ? 30 : (e.allyBuffTimer || 0) > 0 || game.isNight ? 28 : 34;
            // Calm, Readable Realistic Telegraph Wind-Up (20-24 frames: deliberate weighted coil before striking!)
            const windFrames = e.isBoxer || e.isMatrixAgent || e.style === "street_ninja" ? 20 : e.isKarate || game.isNight ? 22 : 24;
            e.pendingAttack = chosenAtk;
            e.pendingAttackDur = atkDur;
            e.pendingCombo = 1;
            e.attackWindup = windFrames;
            e.attackWindupMax = windFrames;
            e.state = "idle";
          } else {
            // Calm Poised Duellist Footwork Circle while reading the opponent's guard!
            const weave = Math.sin(performance.now() * 0.0020 + e.id * 2.1);
            e.state = Math.abs(weave) > 0.84 ? "walk" : "idle";
            const prevWZ = e.z;
            const nextWZ = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), e.z + weave * 0.16));
            if (game.openWorldMode && resolveOpenWorldBuildingCollision && !e.inWater) {
              const wOW = resolveOpenWorldBuildingCollision(e.x, prevWZ, e.x, nextWZ, ZONES, 22);
              e.z = wOW.z;
            } else {
              e.z = nextWZ;
            }
          }
        } else {
          const prevEX = e.x;
          const prevEZ = e.z;
          const worldLimX = getWorldMaxX(zone);
          const chaseDist = Math.hypot(dx, dz) || 1;
          // Close distance with deliberate, grounded human footwork; only jog in when far (>240px)!
          const isSprintingIn = chaseDist > 240 && !e.isZombie && !e.inWater && !e.isParagliding && !e.isHydroflying;
          e.state = isSprintingIn ? "run" : "walk";
          const chaseSpd = isSprintingIn ? effSpeed * 1.04 : effSpeed;
          const stepEX = game.openWorldMode
            ? (dx / chaseDist) * Math.min(chaseDist, chaseSpd)
            : Math.sign(dx) * Math.min(Math.abs(dx), chaseSpd);
          const stepEZ = game.openWorldMode
            ? (dz / chaseDist) * Math.min(chaseDist, chaseSpd)
            : Math.sign(dz) * Math.min(Math.abs(dz), chaseSpd * 0.75);
          if (isSprintingIn && (game.frameCount || 0) % 11 === e.id % 11) {
            spawnActionDust(e.x - e.facing * 8, e.z, e.y || 0, -e.facing, 1);
          }
          let nextEX = Math.max(65, Math.min(worldLimX, e.x + stepEX + sepX));
          if (e.isParagliding) nextEX = Math.max(820, nextEX);
          let nextEZ = e.z + stepEZ + sepZ;
          if (game.openWorldMode) {
            nextEZ = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), nextEZ));
            if (!e.isAerial && !e.isParagliding && !e.inWater && resolveOpenWorldBuildingCollision) {
              if (resolveOpenWorldVehicleCollision) {
                const vE = resolveOpenWorldVehicleCollision(prevEX, prevEZ, nextEX, nextEZ, game.civVehicles, game.openWorldTrams, e.isEnemyTank ? 26 : 15, { airY: e.y || 0, entityWy: e.roadWy || 0 });
                nextEX = vE.x;
                nextEZ = vE.z;
              }
              const owE = resolveOpenWorldBuildingCollision(prevEX, prevEZ, nextEX, nextEZ, ZONES, e.isEnemyTank ? 34 : 22);
              nextEX = owE.x;
              nextEZ = owE.z;
              if (!isSpecialArenaOpenWorld() && resolveViaductLayerMovement) {
                const viaE = resolveViaductLayerMovement(prevEX, prevEZ, nextEX, nextEZ, e.roadLayer || 0, e.isEnemyTank ? 24 : 16);
                nextEX = viaE.x;
                nextEZ = viaE.z;
                e.roadLayer = viaE.roadLayer;
                e.roadWy = viaE.wy;
              }
            }
          } else {
            if (zone.hasSwimmableLake) {
              const wl = zone.waterZStart || (zone.isIndoorPool ? 492 : 536);
              nextEZ = e.inWater ? Math.max(wl + 8, Math.min(Z_MAX, nextEZ)) : Math.max(Z_MIN, Math.min(wl - 8, nextEZ));
            } else {
              nextEZ = Math.max(Z_MIN, Math.min(Z_MAX, nextEZ));
            }
            if (!e.isAerial && !e.isParagliding && !e.inWater) {
              const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
              const eObs = resolveWorldObstacleCollision(prevEX, prevEZ, nextEX, nextEZ, e.y || 0, {
                extraPadX: e.isEnemyTank ? 22 : 0,
                maxZ: maxDryZ
              });
              nextEX = eObs.x;
              nextEZ = eObs.z;
              if (eObs.blockedX && eObs.hitBox) {
                const preferDown = p.z >= eObs.hitBox.cz;
                const canDown = eObs.hitBox.cz + eObs.hitBox.halfZ + 8 <= maxDryZ;
                const canUp = eObs.hitBox.cz - eObs.hitBox.halfZ - 8 >= Z_MIN;
                const detourDir = preferDown ? (canDown ? 1 : -1) : canUp ? -1 : 1;
                nextEZ = Math.max(Z_MIN, Math.min(maxDryZ, nextEZ + detourDir * Math.max(1.8, effSpeed * 0.85)));
              }
            }
          }
          e.x = nextEX;
          e.z = nextEZ;
          e._lastOWX = e.x;
          e._lastOWZ = e.z;
          if (Math.abs(nextEX - prevEX) > 0.15 || Math.abs(nextEZ - prevEZ) > 0.15) {
            e.facing = getScreenFacingForDelta(nextEX - prevEX, nextEZ - prevEZ, e.facing);
          }
        }
      } else {
        // Tactical Caster / Flanker Standoff Position: Live Martial Circle-Strafing around the hero!
        const flankSide = plan ? plan.side : e.x >= p.x ? 1 : -1;
        const standoffDist = plan && plan.mode === "caster_flank" ? 175 : 118;
        const strafeWave = Math.sin(performance.now() * 0.0024 + e.id * 1.9);
        const worldLimX = getWorldMaxX(zone);
        const desiredFlankX = Math.max(75, Math.min(worldLimX, p.x + flankSide * (standoffDist + strafeWave * 22)));
        const desiredFlankZ = p.z + (plan ? plan.zOff : 0) + Math.cos(performance.now() * 0.0028 + e.id * 1.5) * 28;
        const fDx = desiredFlankX - e.x;
        const fDz = desiredFlankZ - e.z;
        e.facing = getScreenFacingForDelta(p.x - e.x, p.z - e.z, e.facing);
        if (Math.abs(fDx) > 14 || Math.abs(fDz) > 12) {
          e.state = "walk";
          const prevEX = e.x;
          const prevEZ = e.z;
          const fDist = Math.hypot(fDx, fDz) || 1;
          const stepFX = game.openWorldMode
            ? (fDx / fDist) * Math.min(fDist, effSpeed * 0.85)
            : Math.sign(fDx) * Math.min(Math.abs(fDx), effSpeed * 0.85);
          const stepFZ = game.openWorldMode
            ? (fDz / fDist) * Math.min(fDist, effSpeed * 0.85)
            : Math.sign(fDz) * Math.min(Math.abs(fDz), effSpeed * 0.68);
          let nextEX = Math.max(65, Math.min(worldLimX, e.x + stepFX + sepX));
          let nextEZ = e.z + stepFZ + sepZ;
          if (game.openWorldMode) {
            nextEZ = Math.max(getWorldMinZ(), Math.min(getWorldMaxZ(), nextEZ));
            if (!e.isAerial && !e.isParagliding && !e.inWater && resolveOpenWorldBuildingCollision) {
              if (resolveOpenWorldVehicleCollision) {
                const vE = resolveOpenWorldVehicleCollision(prevEX, prevEZ, nextEX, nextEZ, game.civVehicles, game.openWorldTrams, e.isEnemyTank ? 26 : 15, { airY: e.y || 0, entityWy: e.roadWy || 0 });
                nextEX = vE.x;
                nextEZ = vE.z;
              }
              const owE = resolveOpenWorldBuildingCollision(prevEX, prevEZ, nextEX, nextEZ, ZONES, e.isEnemyTank ? 34 : 22);
              nextEX = owE.x;
              nextEZ = owE.z;
              if (!isSpecialArenaOpenWorld() && resolveViaductLayerMovement) {
                const viaE = resolveViaductLayerMovement(prevEX, prevEZ, nextEX, nextEZ, e.roadLayer || 0, e.isEnemyTank ? 24 : 16);
                nextEX = viaE.x;
                nextEZ = viaE.z;
                e.roadLayer = viaE.roadLayer;
                e.roadWy = viaE.wy;
              }
            }
          } else {
            if (zone.hasSwimmableLake) {
              const wl = zone.waterZStart || (zone.isIndoorPool ? 492 : 536);
              nextEZ = e.inWater ? Math.max(wl + 8, Math.min(Z_MAX, nextEZ)) : Math.max(Z_MIN, Math.min(wl - 8, nextEZ));
            } else {
              nextEZ = Math.max(Z_MIN, Math.min(Z_MAX, nextEZ));
            }
            if (!e.isAerial && !e.isParagliding && !e.inWater) {
              const maxDryZ = zone.hasSwimmableLake ? (zone.waterZStart || (zone.isIndoorPool ? 492 : 536)) - 8 : Z_MAX;
              const eObs = resolveWorldObstacleCollision(prevEX, prevEZ, nextEX, nextEZ, e.y || 0, {
                extraPadX: e.isEnemyTank ? 22 : 0,
                maxZ: maxDryZ
              });
              nextEX = eObs.x;
              nextEZ = eObs.z;
              if (eObs.blockedX && eObs.hitBox) {
                const preferDown = p.z >= eObs.hitBox.cz;
                const canDown = eObs.hitBox.cz + eObs.hitBox.halfZ + 8 <= maxDryZ;
                const canUp = eObs.hitBox.cz - eObs.hitBox.halfZ - 8 >= Z_MIN;
                const detourDir = preferDown ? (canDown ? 1 : -1) : canUp ? -1 : 1;
                nextEZ = Math.max(Z_MIN, Math.min(maxDryZ, nextEZ + detourDir * Math.max(1.8, effSpeed * 0.85)));
              }
            }
          }
          e.x = nextEX;
          e.z = nextEZ;
          e._lastOWX = e.x;
          e._lastOWZ = e.z;
          if (Math.abs(nextEX - prevEX) > 0.15 || Math.abs(nextEZ - prevEZ) > 0.15) {
            e.facing = getScreenFacingForDelta(nextEX - prevEX, nextEZ - prevEZ, e.facing);
          }
        } else {
          e.state = "idle";
        }
      }
    }

    // NOTE: Random mid-scene enemy pop-ups removed!
    // Once killed, enemies stay dead until BOTH a nocturnal change occurs AND the character leaves & re-enters the scene!

    for (let i = game.coins.length - 1; i >= 0; i--) {
      const c = game.coins[i];
      if (c.y > 0 || c.vy !== 0) {
        const prevCX = c.x;
        const prevCZ = c.z;
        const nextCX = c.x + c.vx;
        const safeC = clampLootToReachableOpenWorld(prevCX, prevCZ, nextCX, prevCZ, c.inWater);
        c.x = safeC.x;
        c.z = safeC.z;
        if (safeC.bouncedX) c.vx = -c.vx * 0.45;
        c.y += c.vy;
        c.vy -= 0.68;
        if (c.y <= 0) {
          c.y = 0;
          c.vy = 0;
          c.vx = 0;
          // Final reachable clamp on touchdown so coins NEVER rest inside a building wall, traffic island, or water!
          const settled = clampLootToReachableOpenWorld(c.x, c.z, c.x, c.z, c.inWater);
          c.x = settled.x;
          c.z = settled.z;
        }
      } else if (c.y <= 4 && !p.ridingTramId) {
        // Gentle proximity coin magnet (<= 82px) so CHF beside curbs/buildings always pulls smoothly into the hero!
        const dxM = p.x - c.x;
        const dzM = p.z - c.z;
        const dM = Math.hypot(dxM, dzM);
        if (dM > 6 && dM <= 82) {
          const pull = Math.min(dM, 4.4);
          c.x += (dxM / dM) * pull;
          c.z += (dzM / dM) * pull;
        }
      }
      if (c.y < 28 && Math.abs(p.x - c.x) < 52 && Math.abs(p.z - c.z) < 44) {
        p.chf += c.value;
        audio.sfxCoin();
        addFloatText(fmtCash(c.value, zone, { signed: true }), c.x - game.camX, c.z - 52, "#4ade80");
        game.coins.splice(i, 1);
      }
    }

    for (let i = game.particles.length - 1; i >= 0; i--) {
      const pt = game.particles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (pt.kind === "dust") {
        pt.vx *= 0.88;
        pt.vy *= 0.92;
        pt.size = (pt.size || 5) + 0.55;
      } else if (pt.kind === "streak") {
        pt.vx *= 0.90;
        pt.vy = pt.vy * 0.90 + 0.18;
      }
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

  // --- HUD WITH TRILINGUAL LABELS & ALL 16 MYTHIC HERO ABILITY BARS! ---
  function drawHUD() {
    const p = game.player;
    const zone = getActiveZone();
    const ultOn = p.demonTimer > 0 || p.ultTimer > 0;

    drawRect(ctx, 0, 0, VIEW_W, 64, "rgba(9, 13, 22, 0.93)");
    drawRect(ctx, 0, 64, VIEW_W, 2, "#334155");

    // 1. Modern Human Fighter Portrait Badge + Level Pill (NO Legacy Canton Shield Flag!)
    const lvGlow = (p.levelUpTimer || 0) > 0;
    const lvBg = lvGlow ? "#ca8a04" : ultOn ? "#581c87" : "#1e3a8a";
    const lvBorder = lvGlow ? "#ffffff" : ultOn ? "#4ade80" : "#fde047";
    drawRoundedBox(ctx, 10, 10, 92, 44, 8, lvBg, lvBorder, lvGlow ? 3.2 : 2);
    // Clean Modern Human Avatar Head + Jacket Shoulders!
    ctx.save();
    ctx.beginPath(); ctx.arc(27, 26, 11.5, 0, Math.PI * 2);
    ctx.fillStyle = "#0f172a"; ctx.fill();
    ctx.strokeStyle = p.accent || "#38bdf8"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = p.shirt || "#1d4ed8";
    ctx.beginPath(); ctx.arc(27, 36, 9, Math.PI, 0); ctx.fill();
    ctx.fillStyle = p.skin || "#f3c7a6";
    ctx.beginPath(); ctx.arc(27, 23.5, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = p.hair || "#1e293b";
    ctx.beginPath(); ctx.arc(27, 21.5, 5.4, Math.PI, 0); ctx.fill();
    ctx.restore();
    drawCrispText(ctx, `LV.${p.level}`, 68, 31, { size: lvGlow ? 16.5 : 15.5, align: "center", color: lvGlow ? "#ffffff" : "#fde047" });
    drawRect(ctx, 18, 42, 76, 6, "#090d16");
    drawRect(ctx, 18, 42, Math.round(76 * Math.min(1, p.xp / p.xpNext)), 6, "#38bdf8");

    // 2. Dual Stacked HP (or Active Tank Armor / Robot Armor / Mounted Bike HP!) & Hero MP Bars (strictly clamped to 0..1)!
    if (p.inTank && (p.tankHp || 0) > 0) {
      drawRoundedBox(ctx, 108, 9, 158, 20, 5, "#0f172a", "#4ade80", 1.8);
      const tRatio = Math.min(1, Math.max(0, p.tankHp / Math.max(1, p.tankMaxHp || 650)));
      const tCol = tRatio > 0.5 ? "#22c55e" : tRatio > 0.25 ? "#eab308" : "#ef4444";
      if (tRatio > 0) drawRoundedBox(ctx, 110, 11, Math.max(6, Math.round(154 * tRatio)), 16, 4, tCol);
      drawCrispText(ctx, `🛡️${p.tankHp}/${p.tankMaxHp}`, 270, 24, { size: 12, color: "#4ade80", family: FONT_MONO });
    } else if (p.inRobot && (p.robotHp || 0) > 0) {
      drawRoundedBox(ctx, 108, 9, 158, 20, 5, "#0f172a", "#38bdf8", 1.8);
      const rRatio = Math.min(1, Math.max(0, p.robotHp / Math.max(1, p.robotMaxHp || 260)));
      const rCol = rRatio > 0.5 ? "#06b6d4" : rRatio > 0.25 ? "#eab308" : "#ef4444";
      if (rRatio > 0) drawRoundedBox(ctx, 110, 11, Math.max(6, Math.round(154 * rRatio)), 16, 4, rCol);
      drawCrispText(ctx, `🤖${p.robotHp}/${p.robotMaxHp}`, 270, 24, { size: 12, color: "#67e8f9", family: FONT_MONO });
    } else if (p.microRide && (p.microHp || 0) > 0) {
      const isBike = p.microRide === "publibike";
      const mMax = Math.max(1, p.microMaxHp || (isBike ? PUBLIBIKE_MAX_HP : ESCOOTER_MAX_HP));
      const mRatio = Math.min(1, Math.max(0, p.microHp / mMax));
      const mCol = mRatio > 0.5 ? (isBike ? "#0284c7" : "#14b8a6") : mRatio > 0.25 ? "#eab308" : "#ef4444";
      drawRoundedBox(ctx, 108, 9, 158, 20, 5, "#0f172a", "#fde047", 1.8);
      if (mRatio > 0) drawRoundedBox(ctx, 110, 11, Math.max(6, Math.round(154 * mRatio)), 16, 4, mCol);
      drawCrispText(ctx, `${isBike ? "🚲" : "🛴"}${p.microHp}/${mMax} [G]`, 270, 24, {
        size: 11.5,
        color: "#fde047",
        family: FONT_MONO
      });
    } else {
      drawRoundedBox(ctx, 108, 9, 158, 20, 5, "#1e293b", "#475569", 1.5);
      const hpRatio = Math.min(1, Math.max(0, p.hp / Math.max(1, p.maxHp)));
      const barCol = hpRatio > 0.5 ? "#22c55e" : hpRatio > 0.25 ? "#eab308" : "#ef4444";
      if (hpRatio > 0) drawRoundedBox(ctx, 110, 11, Math.max(6, Math.round(154 * hpRatio)), 16, 4, barCol);
      drawCrispText(
        ctx,
        p.robotModel && (p.robotHp || 0) > 0
          ? `${t("hudHp")} ${p.hp} • [F]🤖${p.robotHp}`
          : p.parkedMicro && p.parkedMicro.zoneId === game.zoneIndex && (p.parkedMicro.hp || 0) > 0
          ? `${t("hudHp")} ${p.hp} • [G]🚲${p.parkedMicro.hp}`
          : `${t("hudHp")} ${p.hp}/${p.maxHp}`,
        270,
        24,
        { size: 11.5, color: "#f8fafc", family: FONT_MONO }
      );
    }

    drawRoundedBox(ctx, 108, 34, 158, 20, 5, "#0f172a", "#0284c7", 1.5);
    const mpRatio = Math.min(1, Math.max(0, (p.mp || 0) / Math.max(1, p.maxMp || 65)));
    if (mpRatio > 0) drawRoundedBox(ctx, 110, 36, Math.max(6, Math.round(154 * mpRatio)), 16, 4, "#0284c7");
    drawCrispText(ctx, `${t("hudMp")} ${p.mp}/${p.maxMp}`, 272, 49, { size: 12.5, color: "#7dd3fc", family: FONT_MONO });

    // 3. Total Character Wealth in Active Local Currency (+ Pocket [U] Badge)
    const wealthStr = fmtCash(p.chf, zone, { compact: true });
    const curInfo = getCurrencyForZone ? getCurrencyForZone(zone) : { code: "CHF" };
    drawRoundedBox(ctx, 374, 10, 140, 44, 8, "#162033", "#22c55e", 1.5);
    drawCrispText(ctx, wealthStr, 444, 32, {
      size: wealthStr.length > 10 ? 12.8 : wealthStr.length > 8 ? 14.5 : 16.5,
      align: "center",
      color: "#4ade80",
      family: FONT_MONO
    });
    drawCrispText(
      ctx,
      p.bag ? t("hudPocketReady") : `${curInfo.code} • ${p.heroNameObj ? locText(p.heroNameObj) : t("hudWallet")}`,
      444,
      49,
      { size: 10.0, align: "center", color: p.bag ? "#fde047" : "#93c5fd", outline: null, maxWidth: 126 }
    );

    // 4. MYTHIC 4-SLOT HERO ABILITY BAR (Localized in EN / 中文 / DE)!
    const hSkills = p.heroSkills || HERO_SKILLS;
    hSkills.forEach((sk, idx) => {
      const sx = 520 + idx * 114;
      const skKey = sk.kind || sk.id;
      const unlocked = p.level >= sk.unlockLv;
      const cd = p.skillCds[skKey] || 0;
      const reqMp = computeSkillMpCost ? computeSkillMpCost(sk, p.level) : sk.mpCost;
      const enoughMp = p.mp >= reqMp;
      const isUltSlotActive = idx === 3 && ultOn;

      const isPassive = Boolean(sk.isPassive);
      const bg = !unlocked
        ? "#0f172a"
        : isPassive
        ? "#064e3b"
        : isUltSlotActive
        ? "#581c87"
        : cd > 0 || !enoughMp
        ? "#1e293b"
        : "#172554";
      const border = !unlocked
        ? "#334155"
        : isPassive
        ? "#4ade80"
        : isUltSlotActive
        ? "#4ade80"
        : cd > 0
        ? "#64748b"
        : enoughMp
        ? sk.color
        : "#0284c7";

      drawRoundedBox(ctx, sx, 9, 108, 46, 8, bg, border, isUltSlotActive || (isPassive && unlocked) ? 2.5 : 2);
      const rawName = locText(sk.name);
      const cleanName = rawName.replace(/\(.*\)/, "").trim();
      const shortTitle = `${idx + 1}:${cleanName.length > 11 ? cleanName.slice(0, 10) + "…" : cleanName}`;
      drawCrispText(ctx, shortTitle, sx + 54, 27, {
        size: 11.4,
        align: "center",
        color: !unlocked ? "#64748b" : isPassive ? "#86efac" : isUltSlotActive ? "#4ade80" : "#ffffff",
        outline: null,
        maxWidth: 100
      });

      let subLabel = isPassive ? t("hudPassiveAuto") : `${reqMp} MP`;
      let subCol = isPassive ? "#4ade80" : enoughMp ? "#7dd3fc" : "#f87171";
      if (!unlocked) {
        subLabel = `🔒 Lv.${sk.unlockLv}`;
        subCol = "#64748b";
      } else if (isUltSlotActive) {
        const rem = Math.max(p.demonTimer || 0, p.ultTimer || 0);
        subLabel = `★ ${Math.ceil(rem / 60)}s`;
        subCol = "#fde047";
      } else if (cd > 0) {
        const secRem = Math.ceil(cd / 60);
        subLabel =
          cd >= 3600
            ? `${t("hudCooldown")} ${Math.floor(secRem / 60)}:${String(secRem % 60).padStart(2, "0")}`
            : `${t("hudCooldown")} ${(cd / 60).toFixed(1)}s`;
        subCol = "#cbd5e1";
      }
      drawCrispText(ctx, subLabel, sx + 54, 46, {
        size: 11,
        align: "center",
        family: FONT_MONO,
        color: subCol,
        outline: null,
        maxWidth: 98
      });
    });

    // 5. Location + Country / Canton Flag + Street Minimap + 26-Canton Counter
    const hudCanton = getZoneCantonCode ? getZoneCantonCode(zone) : null;
    if (hudCanton && drawCantonFlag) {
      drawCantonFlag(ctx, hudCanton, VIEW_W - 44, 7, 22);
    } else if (window.ZCR.drawCountryFlag && window.ZCR.getZoneCountryCode) {
      window.ZCR.drawCountryFlag(ctx, window.ZCR.getZoneCountryCode(zone), VIEW_W - 44, 7, 21);
    }
    const hudSubDist =
      game.openWorldMode && p && getOpenWorldRegionMeta
        ? (getOpenWorldRegionMeta(p.x, p.z) || {}).subDistrict
        : null;
    const hudZoneTitle = hudSubDist
      ? `${zone.city} • ${hudSubDist.shortLabel}`
      : getZoneShortName
      ? getZoneShortName(zone)
      : zone.shortName;
    drawCrispText(ctx, hudZoneTitle, VIEW_W - 52, 24, { size: 15, align: "right", color: "#fde047", maxWidth: 252 });
    const mapX = VIEW_W - 284;
    const mapW = 266;
    drawRoundedBox(ctx, mapX, 34, mapW, 14, 7, "#1e293b", "#64748b", 1.5);
    let dotX;
    if (game.openWorldMode && !isSpecialArenaOpenWorld() && getDistrictAt) {
      const curD = getDistrictAt(p.x, p.z);
      const tW = OPEN_WORLD_TILE_W || 1280;
      const localX = Math.max(0, Math.min(tW, p.x - curD.ox));
      const owStripDoors = getOpenWorldShopDoors ? getOpenWorldShopDoors(curD, zone) : [];
      if (owStripDoors.length > 0) {
        for (const od of owStripDoors) {
          const lx = Math.max(0, Math.min(tW, od.x - curD.ox));
          drawRect(ctx, mapX + (lx / tW) * mapW - 2, 36, 4, 10, "#facc15");
        }
      } else if (zone.doors && zone.doors.length > 0) {
        drawRect(ctx, mapX + ((OPEN_WORLD_SHOP_OX || 230) / tW) * mapW - 2, 36, 4, 10, "#facc15");
      }
      if (zone.transitStops && zone.transitStops.length > 0) {
        drawRect(ctx, mapX + ((OPEN_WORLD_STATION_OX || 976) / tW) * mapW - 2, 36, 4, 10, "#38bdf8");
      }
      dotX = mapX + Math.max(6, Math.min(mapW - 6, (localX / tW) * mapW));
    } else {
      for (const d of zone.doors) drawRect(ctx, mapX + (d.x / zone.width) * mapW - 2, 36, 4, 10, "#facc15");
      for (const s of zone.transitStops) drawRect(ctx, mapX + (s.x / zone.width) * mapW - 2, 36, 4, 10, "#38bdf8");
      dotX = mapX + Math.max(6, Math.min(mapW - 6, (p.x / zone.width) * mapW));
    }
    ctx.beginPath();
    ctx.arc(dotX, 41, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#ef4444";
    ctx.fill();

    // LIVE MISSION OBJECTIVE STRIP RIGHT UNDER HUD (Shows Active RPG Story/Shift Contract OR Classic Mission!)
    if (!game.bossDefeated) {
      const activeRpgC = game.rpg && game.rpg.activeContract ? game.rpg.activeContract : null;
      const hudInfo = getActiveMissionHudInfo
        ? getActiveMissionHudInfo(game.story, p, game.zoneIndex, game.completedCantons.size)
        : null;
      let hintStr = "";
      if (activeRpgC) {
        const secLeft = Math.max(0, Math.ceil((activeRpgC.timerTicks || 0) / 60));
        hintStr = `📜 ${locText(activeRpgC.title)} (${activeRpgC.progress}/${activeRpgC.goalKills}) • ⏱️ ${secLeft}s • 🌍 ${game.rpg.worldState.toUpperCase()}`;
      } else {
        hintStr = hudInfo
          ? hudInfo.hintText
          : getCurrentMission(game.story).hudHint({
              zoneIndex: game.zoneIndex,
              foxStep: game.story.foxStep,
              learnedSwiss: p.learnedSwiss,
              heidiDone: Boolean(game.story.heidiDone),
              federerDone: Boolean(game.story.federerDone),
              munichDone: game.story.munichDone,
              canadaDone: game.story.canadaDone,
              seoulDone: game.story.seoulDone,
              singaporeDone: game.story.singaporeDone,
              apacCleared: game.story.apacCleared,
              cantonsDone: game.completedCantons.size
            });
      }
      const isAlertState = Boolean(
        (game.rpg && (game.rpg.worldState === "lockdown" || game.rpg.worldState === "blackout")) ||
        (hudInfo && hudInfo.isSpecialOp)
      );
      drawRect(ctx, 0, 66, VIEW_W, 28, isAlertState ? "rgba(69, 10, 10, 0.9)" : "rgba(15, 23, 42, 0.88)");
      drawCrispText(ctx, `🎯 ${hintStr}`, (VIEW_W - 140) / 2, 85, {
        size: 13.5,
        align: "center",
        color: isAlertState ? "#fde047" : game.story.chapter >= 5 ? "#fca5a5" : "#fde047",
        outline: null
      });
      // Bright Clickable "📖 STORY [B]" Pill Right Inside the Objective Bar!
      drawRoundedBox(ctx, VIEW_W - 144, 69, 134, 22, 6, "#1d4ed8", "#fde047", 1.5);
      drawCrispText(ctx, locText({ en: "📖 STORY [B]", zh: "📖 剧情 [B]", de: "📖 STORY [B]" }), VIEW_W - 77, 84, {
        size: 11.5,
        align: "center",
        family: FONT_MONO,
        color: "#ffffff",
        outline: null,
        maxWidth: 124
      });
    }

    // LIVE 27-COUNTRY WORLD MISSIONS PILL (TOP-LEFT UNDER MISSION BAR — CLICK OR PRESS [C]!)
    const doneCountries = getCompletedCountryMissionsCount ? getCompletedCountryMissionsCount(game.story) : 0;
    const totalCountries = COUNTRY_MISSIONS ? COUNTRY_MISSIONS.length : 27;
    const hudCountryCode =
      window.ZCR && window.ZCR.getZoneCountryCode ? window.ZCR.getZoneCountryCode(zone) : "CH";
    drawRoundedBox(
      ctx,
      12,
      98,
      234,
      30,
      8,
      doneCountries >= totalCountries ? "rgba(6, 78, 59, 0.92)" : "rgba(15, 23, 42, 0.9)",
      doneCountries >= totalCountries ? "#4ade80" : "#facc15",
      1.8
    );
    if (hudCanton && drawCantonFlag) {
      drawCantonFlag(ctx, hudCanton, 20, 103, 20);
    } else if (window.ZCR && window.ZCR.drawCountryFlag) {
      window.ZCR.drawCountryFlag(ctx, hudCountryCode, 18, 103, 19);
    } else {
      drawSwissFlag(ctx, 20, 103, 20);
    }
    drawCrispText(
      ctx,
      locText({
        en: `WORLD: ${doneCountries}/${totalCountries} [C]`,
        de: `WELT: ${doneCountries}/${totalCountries} [C]`,
        zh: `全球任务: ${doneCountries}/${totalCountries} [C]`
      }),
      142,
      118,
      {
        size: 13,
        align: "center",
        family: FONT_MONO,
        color: doneCountries >= totalCountries ? "#4ade80" : "#fde047",
        outline: null
      }
    );

    // LIVE CLICKABLE MISSION GUIDE PILL RIGHT BESIDE CANTONS (x: 254..468, y: 98..128 — CLICK OR PRESS [B / N]!)
    drawRoundedBox(ctx, 254, 98, 214, 30, 8, "rgba(153, 27, 27, 0.92)", "#fde047", 1.8);
    drawCrispText(ctx, t("hudMissionGuidePill"), 361, 118, {
      size: 12.5,
      align: "center",
      family: FONT_MONO,
      color: "#fde047",
      outline: null
    });

    // SUBTLE LOCAL CITY BGM GENRE INDICATOR PILL (x: 476..692, y: 100..126 — shows active regional soundtrack!)
    if (audio && audio.getTrackDisplayLabel && !audio.muted) {
      const activeTrackName = audio.currentTrack || audio.desiredTrack || getZoneLocalMusic(zone);
      const bgmLbl = audio.getTrackDisplayLabel(activeTrackName);
      const bgmW = Math.min(224, Math.max(150, bgmLbl.length * 7.6 + 22));
      drawRoundedBox(ctx, 476, 100, bgmW, 26, 7, "rgba(15, 23, 42, 0.86)", "#38bdf8", 1.4);
      drawCrispText(ctx, bgmLbl, 476 + bgmW * 0.5, 117, {
        size: 11.0,
        align: "center",
        family: FONT_MONO,
        color: "#bae6fd",
        outline: null
      });
    }

    // LIVE OWNED GEAR & MOUNT SHORTCUT PILLS (TOP-RIGHT UNDER MISSION BAR — ALWAYS SHOWS EXACT KEYS!)
    const gearPills = [];
    if (zone.isNuclearPlantZone || zone.isTankBattleZone) {
      gearPills.push({
        label: p.inTank ? t("hudHintTankExit", { hp: p.tankHp || 0 }) : t("hudHintTankEnter"),
        active: Boolean(p.inTank),
        border: "#4ade80"
      });
    }
    if (p.robotModel && (p.robotHp || 0) > 0) {
      gearPills.push({
        label: p.inRobot ? t("hudHintRobotExit", { hp: p.robotHp }) : t("hudHintRobotEnter"),
        active: Boolean(p.inRobot),
        border: "#38bdf8"
      });
    }
    if (p.microRide && (p.microHp || 0) > 0) {
      gearPills.push({
        label: t("hudHintBikeLeave", { hp: p.microHp }),
        active: true,
        border: "#fde047"
      });
    } else if (p.parkedMicro && p.parkedMicro.zoneId === game.zoneIndex && (p.parkedMicro.hp || 0) > 0) {
      gearPills.push({
        label: t("hudHintBikeRemount"),
        active: false,
        border: "#fde047"
      });
    } else if (findNearbyMicroDock()) {
      gearPills.push({
        label: t("hudHintBikeDock"),
        active: false,
        border: "#38bdf8"
      });
    }
    if (p.paraglideGear || zone.isParaglideZone) {
      gearPills.push({
        label: p.isParagliding
          ? t("hudHintParaOn")
          : p.paraglideGear
          ? t("hudHintParaReady")
          : t("hudHintParaBuy"),
        active: Boolean(p.isParagliding),
        border: p.paraglideGear ? "#4ade80" : "#facc15"
      });
    }
    if (p.hydroflyGear || p.swimGear || zone.hasSwimmableLake) {
      gearPills.push({
        label:
          p.waterGearMode === "hydrofly"
            ? t("hudHintHydroOn")
            : p.waterGearMode === "swim"
            ? t("hudHintSwimOn")
            : p.hydroflyGear
            ? t("hudHintHydroReady")
            : p.swimGear
            ? t("hudHintSwimReady")
            : t("hudHintWaterBuy"),
        active: Boolean(p.waterGearMode),
        border: p.hydroflyGear || p.swimGear ? "#38bdf8" : "#facc15"
      });
    }

    if (Array.isArray(p.ownedWatches) && p.ownedWatches.length > 0) {
      const wSpec = getEquippedWatchSpec(p);
      const pct = Math.round(((wSpec && wSpec.speedBonus) || 0.14) * 100);
      gearPills.push({
        label: wSpec
          ? t("hudWatchActive", { name: wSpec.shortName, pct })
          : t("hudWatchOff"),
        active: Boolean(wSpec),
        border: "#facc15"
      });
    }

    if (gearPills.length > 0) {
      let curRightX = VIEW_W - 12;
      let rowY = 136;
      gearPills.forEach((gp) => {
        const pw = Math.max(154, Math.min(228, gp.label.length * 8.4 + 22));
        if (curRightX - pw < 262) {
          curRightX = VIEW_W - 12;
          rowY += 32;
        }
        const px = curRightX - pw;
        drawRoundedBox(
          ctx,
          px,
          rowY,
          pw,
          28,
          7,
          gp.active ? "rgba(6, 78, 59, 0.94)" : "rgba(15, 23, 42, 0.92)",
          gp.active ? "#4ade80" : gp.border,
          1.8
        );
        drawCrispText(ctx, gp.label, px + pw / 2, rowY + 19, {
          size: 11.5,
          align: "center",
          family: FONT_MONO,
          color: gp.active ? "#86efac" : "#f8fafc",
          outline: null
        });
        curRightX = px - 8;
      });
    }

    const boss = game.enemies.find((e) => e.type === "boss" && e.hp > 0);
    if (boss) {
      drawRoundedBox(ctx, 320, 100, 640, 38, 10, "#090d16", "#facc15", 2.5);
      drawRoundedBox(ctx, 326, 106, 628, 26, 6, "#450a0a");
      const bw = Math.max(6, Math.min(624, Math.round(624 * Math.max(0, boss.hp / Math.max(1, boss.maxHp)))));
      drawRoundedBox(ctx, 328, 108, bw, 22, 5, "#dc2626");
      drawCrispText(ctx, `LV.${boss.level} BOSS: BIG UELI — DEFEAT HIM TO RESCUE AMBASSADOR KELLER!`, 640, 125, {
        size: 15,
        align: "center",
        color: "#fef08a"
      });
    }

    // LIVE FREEZE / STUN / ROOT / DIZZY / POISON COUNTDOWN BANNER (Stacks cleanly below Boss bar when Boss is present!)
    if ((p.resurrectTimer || 0) <= 0) {
      let ccTicks = 0;
      let ccMax = 120;
      let ccTitle = "";
      let ccCol = "#38bdf8";
      if ((p.dizzyTimer || 0) > 0) {
        ccTicks = p.dizzyTimer;
        ccMax = 180;
        ccTitle = t("statusDizzyTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#f472b6";
      } else if ((p.stunTimer || 0) > 0) {
        ccTicks = p.stunTimer;
        ccMax = 60;
        ccTitle = t("statusStunTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#fde047";
      } else if ((p.rootTimer || 0) > 0) {
        ccTicks = p.rootTimer;
        ccMax = 70;
        ccTitle = t("statusRootTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#4ade80";
      } else if ((p.slowTimer || 0) > 0 && (p.poisonTimer || 0) <= 0) {
        ccTicks = p.slowTimer;
        ccMax = 120;
        ccTitle = t("statusFrozenTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#38bdf8";
      } else if ((p.poisonTimer || 0) > 0) {
        ccTicks = p.poisonTimer;
        ccMax = 390;
        ccTitle = t("statusPoisonTimer", { sec: (ccTicks / 60).toFixed(1) });
        ccCol = "#a3e635";
      }

      if (ccTicks > 0) {
        const secStr = (ccTicks / 60).toFixed(1);
        const boxW = 540;
        const boxX = Math.round((VIEW_W - boxW) / 2);
        const boxY = boss ? 168 : 138;
        drawRoundedBox(ctx, boxX, boxY, boxW, 48, 10, "rgba(15, 23, 42, 0.94)", ccCol, 2.5);
        drawCrispText(ctx, ccTitle, VIEW_W / 2, boxY + 19, {
          size: 14.5,
          align: "center",
          family: FONT_MONO,
          color: ccCol,
          outline: null
        });
        drawCrispText(ctx, t("statusCleanseHint", { sec: secStr }), VIEW_W / 2, boxY + 34, {
          size: 11,
          align: "center",
          color: "#e2e8f0",
          outline: null
        });
        const barW = boxW - 36;
        drawRect(ctx, boxX + 18, boxY + 40, barW, 5, "#090d16");
        drawRect(ctx, boxX + 18, boxY + 40, Math.max(6, Math.round(barW * Math.min(1, ccTicks / ccMax))), 5, ccCol);
      }
    }

    // LIVE TIME-OF-DAY (DAY / EVENING / NIGHT) & CITY WEATHER BADGE!
    const tdInfo = getTimeOfDayInfo ? getTimeOfDayInfo(game.worldMinutes) : { clockStr: "10:30", phase: "day" };
    const phaseIcon =
      tdInfo.phase === "night"
        ? "🌙"
        : tdInfo.phase === "dusk"
        ? "🌆"
        : tdInfo.phase === "dawn"
        ? "🌅"
        : "☀️";
    const phaseLabel =
      tdInfo.phase === "night"
        ? t("timeNight")
        : tdInfo.phase === "dusk"
        ? t("timeDusk")
        : tdInfo.phase === "dawn"
        ? t("timeDawn")
        : t("timeDay");
    const wKind = game.weather || "sunny";
    const wIcon = wKind === "rainy" ? "🌧️" : wKind === "snowy" ? "❄️" : wKind === "indoor" ? "🏛️" : "☀️";
    const wLabel =
      wKind === "rainy"
        ? t("weatherRainy")
        : wKind === "snowy"
        ? t("weatherSnowy")
        : wKind === "indoor"
        ? t("weatherIndoor")
        : t("weatherSunny");

    const envBg = tdInfo.phase === "night" ? "rgba(30, 27, 75, 0.92)" : tdInfo.phase === "dusk" ? "rgba(67, 20, 7, 0.9)" : "rgba(15, 23, 42, 0.88)";
    const envBorder = tdInfo.phase === "night" ? "#f87171" : tdInfo.phase === "dusk" ? "#fb923c" : "#38bdf8";
    drawRoundedBox(ctx, VIEW_W - 298, 98, 286, 30, 8, envBg, envBorder, 1.8);
    drawCrispText(
      ctx,
      `${phaseIcon} ${tdInfo.clockStr} ${phaseLabel}  •  ${wIcon} ${wLabel}`,
      VIEW_W - 155,
      118,
      {
        size: 12.5,
        align: "center",
        family: FONT_MONO,
        color: tdInfo.phase === "night" ? "#fca5a5" : "#fef08a",
        outline: null
      }
    );

    // LIVE ARCADE STAGE TRACKER (EXTENDED FIGHTER JET SECTORS / TANK BATTLE / BOTANICAL LAWN DEFENSE)!
    if (zone.isAirBaseZone) {
      const secNum = p.x < 2250 ? 1 : p.x < 4550 ? 2 : 3;
      const ringsDone = (game.airRings || []).filter((r) => r.passed).length;
      const jLeft = game.enemies.filter((e) => e.state !== "ko").length;
      drawRoundedBox(ctx, VIEW_W - 298, 136, 286, 26, 7, "rgba(12, 74, 110, 0.92)", "#38bdf8", 1.8);
      drawCrispText(
        ctx,
        locText({
          en: `✈️ SECTOR ${secNum}/3 • JETS: ${jLeft} • RINGS: ${ringsDone}/5`,
          de: `✈️ SEKTOR ${secNum}/3 • JETS: ${jLeft} • RINGE: ${ringsDone}/5`,
          zh: `✈️ 战区 ${secNum}/3 • 敌机: ${jLeft} • 加速环: ${ringsDone}/5`
        }),
        VIEW_W - 155,
        153,
        { size: 11.2, align: "center", family: FONT_MONO, color: "#e0f2fe", outline: null }
      );
    } else if (zone.isTankBattleZone) {
      const tLeft = game.enemies.filter((e) => e.state !== "ko" && e.isEnemyTank).length;
      drawRoundedBox(ctx, VIEW_W - 298, 136, 286, 26, 7, "rgba(124, 45, 18, 0.92)", "#facc15", 1.8);
      drawCrispText(
        ctx,
        locText({
          en: `🛡️ TANK BATTLE • ENEMY TANKS: ${tLeft}/12`,
          de: `🛡️ PANZERSCHLACHT • FEINDPANZER: ${tLeft}/12`,
          zh: `🛡️ 坦克大战 • 剩余敌坦: ${tLeft}/12`
        }),
        VIEW_W - 155,
        153,
        { size: 11.4, align: "center", family: FONT_MONO, color: "#fef08a", outline: null }
      );
    } else if (zone.isZombieLawnZone) {
      const zLeft = game.enemies.filter((e) => e.state !== "ko" && e.isZombie).length;
      drawRoundedBox(ctx, VIEW_W - 298, 136, 286, 26, 7, "rgba(20, 83, 45, 0.92)", "#4ade80", 1.8);
      drawCrispText(
        ctx,
        locText({
          en: `🌻 ☀️ SUN: ${game.sunEnergy || 0}  •  ZOMBIES LEFT: ${zLeft}/18`,
          de: `🌻 ☀️ SONNE: ${game.sunEnergy || 0}  •  ZOMBIES: ${zLeft}/18`,
          zh: `🌻 ☀️ 阳光: ${game.sunEnergy || 0}  •  剩余僵尸: ${zLeft}/18`
        }),
        VIEW_W - 155,
        153,
        { size: 11.4, align: "center", family: FONT_MONO, color: "#fef08a", outline: null }
      );
    }

    // LIVE VERTICAL FLOOR INDICATOR (2F UPPER ROOFTOP / 1F STREET / B1 UNDERGROUND)!
    const baseZ = ZONES[game.zoneIndex];
    const activeOwSub =
      game.openWorldMode && p && getExactCityCellAt
        ? (getExactCityCellAt(p.x, p.z) || {}).subDistrict || null
        : null;
    const vSpec = zoneSupportsVerticalScenes ? zoneSupportsVerticalScenes(baseZ, activeOwSub) : null;
    if (vSpec && (vSpec.hasUpper || vSpec.hasUnderground)) {
      const vLvl = game.verticalLevel || 0;
      const fBg =
        vLvl > 0
          ? "rgba(3, 105, 161, 0.90)"
          : vLvl < 0
          ? "rgba(120, 53, 15, 0.92)"
          : "rgba(15, 23, 42, 0.86)";
      const fBorder = vLvl > 0 ? "#38bdf8" : vLvl < 0 ? "#facc15" : "#64748b";
      const b1Tag =
        vSpec.underKind === "server_under"
          ? locText({ en: "▼ B1 AI TUNNEL", zh: "▼ B1 地下机房", de: "▼ B1 KI-TUNNEL" })
          : vSpec.underKind === "vault"
          ? locText({ en: "▼ B1 VAULT", zh: "▼ B1 金库", de: "▼ B1 TRESOR" })
          : vSpec.underKind === "catacomb"
          ? locText({ en: "▼ B1 CRYPT", zh: "▼ B1 地宫", de: "▼ B1 KRYPTA" })
          : vSpec.underKind === "cavern"
          ? locText({ en: "▼ B1 CAVERN", zh: "▼ B1 洞窟", de: "▼ B1 HÖHLE" })
          : locText({ en: "▼ B1 METRO", zh: "▼ B1 地下", de: "▼ B1 PASSAGE" });
      const fText =
        vLvl > 0
          ? locText({ en: "🏢 2F UPPER FLOOR  •  ▼ 1F STREET", zh: "🏢 2F 高层天台  •  ▼ 1F 街道", de: "🏢 2F OBERGESCHOSS • ▼ 1F STRASSE" })
          : vLvl < 0
          ? locText({ en: "🚇 B1 UNDERGROUND  •  ▲ 1F STREET", zh: "🚇 B1 地下空间  •  ▲ 1F 街道", de: "🚇 B1 UNTERGRUND • ▲ 1F STRASSE" })
          : vSpec.hasUpper && vSpec.hasUnderground
          ? locText({ en: `🏙️ 1F STREET  •  ▲ 2F  ${b1Tag}`, zh: `🏙️ 1F 街道  •  ▲ 2F  ${b1Tag}`, de: `🏙️ 1F STRASSE • ▲ 2F  ${b1Tag}` })
          : vSpec.hasUpper
          ? locText({ en: "🏙️ 1F STREET  •  ▲ 2F ROOFTOP", zh: "🏙️ 1F 街道  •  ▲ 2F 天台", de: "🏙️ 1F STRASSE • ▲ 2F DACH" })
          : locText({ en: `🏙️ 1F STREET  •  ${b1Tag}`, zh: `🏙️ 1F 街道  •  ${b1Tag}`, de: `🏙️ 1F STRASSE • ${b1Tag}` });
      drawRoundedBox(ctx, VIEW_W - 298, 140, 286, 26, 7, fBg, fBorder, 1.8);
      drawCrispText(ctx, fText, VIEW_W - 155, 157, {
        size: 11.2,
        align: "center",
        family: FONT_MONO,
        color: vLvl > 0 ? "#e0f2fe" : vLvl < 0 ? "#fef08a" : "#cbd5e1",
        outline: null,
        maxWidth: 274
      });
    }

    // LIVE VEHICLE RIDING STATUS PILL (TRAIN / TRAM / BUS / MOBILITY / TAXI / E-BIKE IN SEAMLESS OPEN WORLD)!
    if (game.openWorldMode && p && p.ridingTramId) {
      const tr = (game.openWorldTrams || []).find((t) => t.id === p.ridingTramId);
      const tName = tr ? tr.name : "VBZ TRAM";
      const tKind = tr ? tr.kind : "tram";
      const tIcon =
        tKind === "train" ? "🚆" : tKind === "bus" ? "🚌" : tKind === "car" ? (tr.subKind === "waymo" ? "🤖" : tr.subKind === "taxi" ? "🚕" : "🚗") : tKind === "ebike" ? "🚲" : "🚋";
      const hasDest = Boolean(game.openWorldExpressRide);
      const destZoneObj = hasDest ? ZONES[game.openWorldExpressRide.targetZoneId] : null;
      const destLabel =
        (hasDest && game.openWorldExpressRide.targetSubDistrict && game.openWorldExpressRide.targetSubDistrict.shortLabel) ||
        (destZoneObj ? (getZoneShortName ? getZoneShortName(destZoneObj) : destZoneObj.shortName) : "");
      const regMeta = getOpenWorldRegionMeta ? getOpenWorldRegionMeta(p.x, p.z) : null;
      const streetTag = regMeta ? regMeta.streetTag : isBayAreaOpenWorld() ? "BAY AREA STREETS" : "SWISS STREETS";
      const shRailState =
        tKind === "train" && tr && window.ZCR && window.ZCR.getShanghaiMetroElevationAt
          ? window.ZCR.getShanghaiMetroElevationAt(tr.x, tr.z, tr)
          : null;
      const pillTxt =
        tKind === "train"
          ? shRailState && shRailState.mode === "underground"
            ? locText({
                en: `🚇 UNDERGROUND (-18m) ${tName} → ${destLabel}  •  [SPACE] ARRIVE AT STATION`,
                de: `🚇 U-BAHN (-18m) ${tName} → ${destLabel}  •  [LEERTASTE] ANKUNFT`,
                zh: `🚇 地下隧道 (-18m) ${tName} → ${destLabel}站  •  [空格] 抵达车站`
              })
            : shRailState && shRailState.mode === "elevated"
            ? locText({
                en: `🌉 ELEVATED VIADUCT (+14m) ${tName} → ${destLabel}  •  [SPACE] ARRIVE`,
                de: `🌉 HOCHBAHN (+14m) ${tName} → ${destLabel}  •  [LEERTASTE] ANKUNFT`,
                zh: `🌉 高架轨交 (+14m) ${tName} → ${destLabel}站  •  [空格] 抵达车站`
              })
            : locText({
                en: `🚆 RIDING ${tName} → ${destLabel} STATION  •  [SPACE] ARRIVE AT STATION`,
                de: `🚆 FAHRT MIT ${tName} → BAHNHOF ${destLabel}  •  [LEERTASTE] ANKUNFT`,
                zh: `🚆 正在搭乘 ${tName} → ${destLabel}车站  •  [空格] 抵达车站`
              })
          : hasDest
          ? locText({
              en: `${tIcon} RIDING ${tName} → ${destLabel}  •  [SPACE] ARRIVE NOW  •  [E] HOP OFF`,
              de: `${tIcon} FAHRT MIT ${tName} → ${destLabel}  •  [LEERTASTE] ANKUNFT  •  [E] AUSSTEIGEN`,
              zh: `${tIcon} 正在搭乘 ${tName} → ${destLabel}  •  [空格] 立即抵达  •  [E] 中途下车`
            })
          : locText({
              en: `${tIcon} RIDING LIVE ${tName} ON ${streetTag}  •  PRESS [E] TO HOP OFF`,
              de: `${tIcon} LIVE-FAHRT MIT ${tName}  •  [E] ZUM AUSSTEIGEN DRÜCKEN`,
              zh: `${tIcon} 正在实景搭乘 ${tName}  •  随时按 [E] 下车`
            });
      const pw = Math.min(820, Math.max(460, pillTxt.length * 8.4 + 36));
      drawRoundedBox(ctx, (VIEW_W - pw) * 0.5, 136, pw, 32, 9, "rgba(20, 83, 45, 0.94)", "#4ade80", 2.2);
      drawCrispText(ctx, pillTxt, VIEW_W * 0.5, 157, {
        size: 13.5,
        align: "center",
        family: FONT_MONO,
        color: "#fef08a",
        outline: null
      });
    } else if (game.openWorldMode && p && (p.inMobilityCar || p.microRide || game.selfDriveNav) && !(p.inMobilityCar && p.gtaCar && isThree3DActive() && !game.selfDriveNav)) {
      // LIVE SELF-DRIVE RENTAL STATUS, AUTOBAHN SHIELD & GPS ROUTE PILL (MOBILITY CAR / PUBLIBIKE / E-SCOOTER)!
      const nav = game.selfDriveNav;
      const curHw = getHighwayAt ? getHighwayAt(p.x, p.z, p.roadLayer || 0) : null;
      const regMeta = getOpenWorldRegionMeta ? getOpenWorldRegionMeta(p.x, p.z) : null;
      const isBayHud = isBayAreaOpenWorld();
      const hwSpdStr = curHw ? (curHw.usStyle ? `${curHw.speedMph || 65} MPH` : `${curHw.speedKmh || 120} km/h`) : "";
      const hwTag = curHw && p.inMobilityCar ? `  •  🛣️ ${curHw.code} (${curHw.isOpenAutobahn ? hwSpdStr : "ENTRY"})` : "";
      const navKm = nav ? Math.max(0.1, Math.hypot(nav.targetX - p.x, nav.targetZ - p.z) / 1400).toFixed(1) : null;
      const modeIcon = p.inMobilityCar ? "🚗" : p.microRide === "escooter" ? "🛴" : "🚲";
      const modeName = p.inMobilityCar
        ? (regMeta && regMeta.carShare ? regMeta.carShare.brand : isBayHud ? "ZIPCAR / EV" : "MOBILITY CAR")
        : p.microRide === "escooter"
        ? "E-SCOOTER"
        : (regMeta && regMeta.bikeShare ? regMeta.bikeShare.brand : isBayHud ? "BAY WHEELS / GBIKE" : "PUBLIBIKE");
      const selfTxt = nav
        ? locText({
            en: `${modeIcon} SELF-DRIVING ${modeName} ➔ ${nav.destName} (${navKm} km)${hwTag}  •  [G] PARK`,
            de: `${modeIcon} SELBSTFAHRT ${modeName} ➔ ${nav.destName} (${navKm} km)${hwTag}  •  [G] PARKEN`,
            zh: `${modeIcon} 自驾 ${modeName} ➔ ${nav.destName} (${navKm} km)${hwTag}  •  [G] 停车`
          })
        : locText({
            en: `${modeIcon} SELF-DRIVING ${modeName}${hwTag}  •  [WASD] DRIVE  •  [G] PARK`,
            de: `${modeIcon} SELBSTFAHRT ${modeName}${hwTag}  •  [WASD] FAHREN  •  [G] PARKEN`,
            zh: `${modeIcon} 正在自驾 ${modeName}${hwTag}  •  [WASD] 驾驶  •  [G] 停车`
          });
      const pw = Math.min(860, Math.max(460, selfTxt.length * 8.1 + 36));
      const bg = curHw && curHw.isOpenAutobahn && p.inMobilityCar ? "rgba(21, 128, 61, 0.94)" : "rgba(15, 23, 42, 0.92)";
      drawRoundedBox(ctx, (VIEW_W - pw) * 0.5, 136, pw, 32, 9, bg, "#4ade80", 2.2);
      drawCrispText(ctx, selfTxt, VIEW_W * 0.5, 157, {
        size: 13.0,
        align: "center",
        family: FONT_MONO,
        color: curHw && curHw.isOpenAutobahn && p.inMobilityCar ? "#ffffff" : "#86efac",
        outline: null
      });
    } else if (game.openWorldMode && p && getHighwayAt) {
      const curHw = getHighwayAt(p.x, p.z, p.roadLayer || 0);
      if (curHw && curHw.isOpenAutobahn) {
        const regMetaHw = getOpenWorldRegionMeta ? getOpenWorldRegionMeta(p.x, p.z) : null;
        const hwCodeU = String(curHw.code || "").toUpperCase();
        const isBayHw = isBayAreaOpenWorld && isBayAreaOpenWorld();
        const isHawaiiHw = /^H-?\d/.test(hwCodeU) || (regMetaHw && regMetaHw.zoneId === 158);
        const isCanadaHw = regMetaHw && (regMetaHw.country === "CA" || regMetaHw.zoneId === 37 || regMetaHw.zoneId === 38);
        const hwPrefix = isCanadaHw
          ? `${(regMetaHw && regMetaHw.cityName) || "CANADA"} EXPRESSWAY`
          : isHawaiiHw
          ? "HAWAIʻI INTERSTATE"
          : curHw.usStyle
          ? (isBayHw ? "CALIFORNIA FREEWAY" : "US INTERSTATE")
          : regMetaHw && regMetaHw.isWorldCity
          ? `${regMetaHw.cityName} EXPRESSWAY`
          : "SWISS AUTOBAHN";
        const hwTxt = curHw.usStyle && !isCanadaHw
          ? `🛣️ ${hwPrefix} ${curHw.code}  •  ${curHw.speedMph || 65} MPH  •  ${curHw.axis === "x" ? curHw.destEW : curHw.destNS}`
          : `🛣️ ${hwPrefix} ${curHw.code}  •  ${curHw.speedKmh || 100} km/h  •  ${curHw.axis === "x" ? curHw.destEW : curHw.destNS}`;
        const pw = Math.min(820, Math.max(420, hwTxt.length * 7.8 + 34));
        drawRoundedBox(ctx, (VIEW_W - pw) * 0.5, 136, pw, 30, 8, curHw.usStyle ? "rgba(4, 106, 56, 0.94)" : "rgba(21, 128, 61, 0.93)", "#f8fafc", 2.0);
        drawCrispText(ctx, hwTxt, VIEW_W * 0.5, 155, {
          size: 12.6,
          align: "center",
          family: FONT_MONO,
          color: "#ffffff",
          outline: null
        });
      }
    }

    // LIVE AAA STYLISH COMBO RANK & PERFECT COUNTER HUD (Mid-Right, cleanly above minimap!)
    if (game.mode === "street") {
      drawStyleRankHUD();
    }

    // LIVE INTERACTIVE CAMERA ZOOM CONTROL PILL (Bottom-Left: Scroll / +/- / Clickable [-][100%][+], cleanly hides when cinema card is active!)
    game._zoomHudRects = null;
    if (game.mode === "street" && !game.openWorldRegaFlight && !(game.openWorldExpressRide && game.openWorldExpressRide.isScenicLongRail)) {
      const zNow = typeof game.cameraZoom === "number" ? game.cameraZoom : 1.0;
      const pctNow = Math.round(zNow * 100);
      const zx = 14;
      const zy = VIEW_H - 44;
      const zw = 184;
      const zh = 32;
      const activeFlash = (game.zoomHudFlash || 0) > 0 || Math.abs((game.userZoomTarget || 1.0) - 1.0) > 0.02;
      const zBorder = zNow > 1.04 ? "#38bdf8" : zNow < 0.94 ? "#facc15" : activeFlash ? "#93c5fd" : "#475569";
      drawRoundedBox(ctx, zx, zy, zw, zh, 9, "rgba(9, 13, 22, 0.88)", zBorder, activeFlash ? 2.0 : 1.5);
      // [-] Zoom Out button
      drawRoundedBox(ctx, zx + 4, zy + 4, 30, 24, 6, "#1e293b", "#64748b", 1.2);
      drawCrispText(ctx, "−", zx + 19, zy + 21, { size: 17, align: "center", color: "#f8fafc", outline: null });
      // Center Reset/Readout (shows mode icon: 🔭 wide vista / 🔍 detail zoom / 🎥 100%)
      const zIcon = zNow >= 1.18 ? "🔎" : zNow <= 0.72 ? "🌇" : "🔍";
      drawCrispText(ctx, `${zIcon} ${pctNow}%`, zx + 92, zy + 20, {
        size: 12.2,
        align: "center",
        family: FONT_MONO,
        color: zNow > 1.04 ? "#7dd3fc" : zNow < 0.94 ? "#fde047" : "#e2e8f0",
        outline: null
      });
      // [+] Zoom In button
      drawRoundedBox(ctx, zx + zw - 34, zy + 4, 30, 24, 6, "#1e293b", "#64748b", 1.2);
      drawCrispText(ctx, "+", zx + zw - 19, zy + 21, { size: 16, align: "center", color: "#f8fafc", outline: null });
      const isPanned = Math.hypot(game.mapPanX || 0, game.mapPanZ || 0) > 14;
      let recenterRect = null;
      if (isPanned) {
        const rx = zx + zw + 8;
        const rw = 104;
        drawRoundedBox(ctx, rx, zy, rw, zh, 9, "rgba(15, 23, 42, 0.92)", "#38bdf8", 1.8);
        drawCrispText(ctx, "⌖ CENTER", rx + rw * 0.5, zy + 20, {
          size: 11.5,
          align: "center",
          family: FONT_MONO,
          color: "#7dd3fc",
          outline: null
        });
        recenterRect = { x: rx, y: zy, w: rw, h: zh };
      }
      game._zoomHudRects = {
        minus: { x: zx + 2, y: zy + 2, w: 34, h: 28 },
        reset: { x: zx + 38, y: zy + 2, w: zw - 76, h: 28 },
        plus: { x: zx + zw - 36, y: zy + 2, w: 34, h: 28 },
        recenter: recenterRect
      };
    }

    // LIVE SEAMLESS OPEN-WORLD SWITZERLAND MINIMAP OR SINGLE-ZONE TACTICAL MINIMAP + [0] VIEW SWITCHER!
    if (game.openWorldMode && drawOpenWorldMinimap && (game.mode === "street" || game.mode === "portal_anim")) {
      drawOpenWorldMinimap(ctx, ZONES, game, performance.now());
    } else if (drawIso45TacticalMinimap && (game.mode === "street" || game.mode === "portal_anim")) {
      drawIso45TacticalMinimap(ctx, zone, game, performance.now());
    }
  }

  function drawSpeechBubbles() {
    const useIso = Boolean(projectIso);
    const placedBoxes = [];
    const styleActive = Boolean(game.comboRank && game.comboRank.timer > 0);
    // Show at most the 2 freshest bubbles so brawls stay crisp and readable!
    const activeBubbles = game.bubbles.slice(-2);
    for (const b of activeBubbles) {
      let sx;
      let sy;
      if (useIso) {
        const pt = projectIso(b.x, b.z, 118, game.isoCamX || (game.player ? game.player.x : 640), game.isoCamZ || 556);
        sx = pt.sx;
        sy = pt.sy;
      } else {
        sx = b.x - game.camX;
        sy = (worldZToScreenY ? worldZToScreenY(b.z) : b.z) - 122;
      }
      if (sx < -150 || sx > VIEW_W + 150) continue;
      ctx.font = `700 13px ${window.ZCR.FONT_UI}`;
      const w = Math.max(82, ctx.measureText(b.text).width + 20);
      // Keep speech bubbles strictly below top HUD & floor pill AND clear of the right-hand Style Rank card!
      let by = Math.max(168, Math.min(VIEW_H - 96, sy - 24));
      const rightMargin = styleActive && by >= 165 && by <= 345 ? 210 : 16;
      const bx = Math.max(12, Math.min(VIEW_W - w - rightMargin, sx - w / 2));
      for (const prev of placedBoxes) {
        if (bx < prev.x + prev.w + 8 && bx + w + 8 > prev.x && Math.abs(by - prev.y) < 30) {
          by = Math.min(VIEW_H - 96, prev.y + 31);
        }
      }
      placedBoxes.push({ x: bx, y: by, w });
      drawRoundedBox(ctx, bx, by, w, 26, 8, b.isKO ? "rgba(254, 240, 138, 0.94)" : "rgba(255, 255, 255, 0.92)", "#090d16", 1.8);
      drawCrispText(ctx, b.text, bx + w / 2, by + 17.5, {
        size: 13,
        align: "center",
        color: b.isKO ? "#991b1b" : "#0f172a",
        outline: null
      });
    }
  }

  function drawStoryNPC(npc, time) {
    const sx = npc.x - game.camX;
    if (sx < -120 || sx > VIEW_W + 120) return;
    const p = game.player;
    const occludingPlayer = Boolean(
      p && p.z < npc.z && Math.abs(p.x - npc.x) <= 56 && (p.y || 0) < 88
    );
    ctx.save();
    if (occludingPlayer) ctx.globalAlpha = 0.45;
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
    ctx.restore();
  }

  // --- MOVIE-STYLE SWISS PANORAMIC SBB RAIL & REGA 1414 AIR-RESCUE CINEMA OVERLAY ---
  function drawScenicRailCinemaOverlay(time, camZoom) {
    const rf = game.openWorldRegaFlight;
    const er = !rf ? game.openWorldExpressRide : null;
    const active = rf || (er && er.isScenicLongRail ? er : null);
    if (!active) return;
    const isRega = Boolean(rf);
    const blend = Math.max(0, Math.min(1, (1.0 - camZoom) / Math.max(0.1, 1.0 - (active.targetCruiseZoom || 0.44))));
    if (blend <= 0.02) return;

    ctx.save();
    // 1. Subtle Golden-Hour Alpine Cinema Vignette framing the wide helicopter tracking shot
    const vig = ctx.createRadialGradient(VIEW_W * 0.5, VIEW_H * 0.5, 290, VIEW_W * 0.5, VIEW_H * 0.5, 760);
    vig.addColorStop(0, "rgba(0, 0, 0, 0)");
    vig.addColorStop(0.75, `rgba(12, 20, 34, ${(0.12 * blend).toFixed(3)})`);
    vig.addColorStop(1, `rgba(6, 10, 20, ${(0.42 * blend).toFixed(3)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    // 2. Soft High-Altitude Translucent Alpine Clouds Drifting Smoothly Across the Aerial Lens
    ctx.fillStyle = game.isNight
      ? `rgba(186, 230, 253, ${(0.08 * blend).toFixed(3)})`
      : `rgba(255, 255, 255, ${(0.22 * blend).toFixed(3)})`;
    for (let ci = 0; ci < 5; ci++) {
      const cx = (((time * (0.018 + ci * 0.005) + ci * 310) % (VIEW_W + 460)) - 230);
      const cy = 148 + (ci % 3) * 145 + Math.sin(time * 0.0006 + ci) * 14;
      const rx = 115 + (ci % 2) * 52;
      const ry = 22 + (ci % 3) * 8;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + rx * 0.42, cy + 5, rx * 0.62, ry * 0.78, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Sleek Widescreen Bottom-Left Cinema Caption Card (100% Clear of Bottom-Right Switzerland Minimap!)
    ctx.globalAlpha = Math.min(1, blend * 1.35);
    const bx = 14;
    const by = 626;
    const bw = 724;
    const bh = 80;
    drawRoundedBox(ctx, bx, by, bw, bh, 11, "rgba(9, 13, 22, 0.88)", "#ca8a04", 2.2);

    const fromZ = ZONES[active.fromZoneId];
    const toZ = ZONES[active.targetZoneId];
    const isShRide = Boolean(active.targetSubDistrict);
    const cityRideMeta = isShRide && window.ZCR && window.ZCR.getCityMetroMeta ? window.ZCR.getCityMetroMeta(active.targetZoneId) : null;
    const isSwissBanner = !isShRide && (!toZ || !toZ.country || toZ.country === "CH");
    if (isSwissBanner) {
      drawRoundedBox(ctx, bx + 10, by + 10, 38, 38, 7, "#dc2626", "#f8fafc", 1.8);
      drawRect(ctx, bx + 25, by + 17, 8, 24, "#ffffff");
      drawRect(ctx, bx + 17, by + 25, 24, 8, "#ffffff");
    } else if (window.ZCR && window.ZCR.drawCountryFlag && toZ && toZ.country) {
      drawRoundedBox(ctx, bx + 10, by + 10, 38, 38, 7, (cityRideMeta && cityRideMeta.color) || "#0284c7", "#f8fafc", 1.8);
      window.ZCR.drawCountryFlag(ctx, toZ.country, bx + 17, by + 17, 24);
    } else {
      drawRoundedBox(ctx, bx + 10, by + 10, 38, 38, 7, "#0284c7", "#f8fafc", 1.8);
    }

    const fromLbl =
      (active.fromSubDistrict && active.fromSubDistrict.shortLabel) ||
      (fromZ ? (getZoneShortName ? getZoneShortName(fromZ) : fromZ.shortName) : "SWITZERLAND");
    const toLbl =
      (active.targetSubDistrict && active.targetSubDistrict.shortLabel) ||
      (toZ ? (getZoneShortName ? getZoneShortName(toZ) : toZ.shortName) : "SWITZERLAND");
    const isBayRide = Boolean(isBayAreaOpenWorld && isBayAreaOpenWorld());
    const titlePrefix = isRega
      ? locText({
          en: isBayRide ? "🚁 BAY AREA AIR-EXPRESS" : "🚁 REGA 1414 AIR-RESCUE",
          de: isBayRide ? "🚁 BAY AREA AIR-EXPRESS" : "🚁 REGA 1414 LUFTRETTUNG",
          zh: isBayRide ? "🚁 旧金山湾区直升机快线" : "🚁 瑞士瑞嘉 1414 空中救援"
        })
      : isShRide
      ? active.targetZoneId === 24
        ? locText({
            en: "🚄 SHANGHAI MAGLEV / METRO EXPRESS",
            de: "🚄 SHANGHAI MAGLEV / METRO EXPRESS",
            zh: "🚄 上海磁浮 431 / 地铁快线"
          })
        : (cityRideMeta && cityRideMeta.title) || `🚇 ${(toZ && toZ.city) || "CITY"} METRO EXPRESS`
      : isBayRide
      ? locText({
          en: "🚄 CALTRAIN / BART BAY AREA EXPRESS",
          de: "🚄 CALTRAIN / BART BAY AREA EXPRESS",
          zh: "🚄 旧金山湾区 CALTRAIN / BART 快线"
        })
      : !isSwissBanner
      ? `🚆 ${(toZ && toZ.city) || "CITY"} REGIONAL EXPRESS`
      : locText({
          en: "🎬 SBB PANORAMIC EXPRESS",
          de: "🎬 SBB PANORAMA-EXPRESS",
          zh: "🎬 瑞士国铁全景观光专列"
        });
    drawCrispText(ctx, `${titlePrefix}  •  ${fromLbl} ➔ ${toLbl}`, bx + 58, by + 28, {
      size: 14.5,
      color: "#fde047",
      outline: null
    });

    // Live Passing Scenery Subtitle (Exact City / Alpine Peak / Swiss Lake / Bay Area / World City Biome!)
    const p = game.player;
    const exactCell = p && getExactCityCellAt ? getExactCityCellAt(p.x, p.z) : null;
    let vistaText;
    if (exactCell && ZONES[exactCell.zoneId]) {
      const cz = ZONES[exactCell.zoneId];
      const cName = (exactCell.subDistrict && exactCell.subDistrict.shortLabel) || (getZoneShortName ? getZoneShortName(cz) : cz.shortName);
      const wInfo = window.ZCR && window.ZCR.getDistrictWaterInfo ? window.ZCR.getDistrictWaterInfo(cz, exactCell) : null;
      const suffix = wInfo ? ` • 🌊 ${wInfo.name}` : cz.isMountainZone ? (isBayRide ? " • ⛰️ SIERRA / BAY HILLS" : " • 🏔️ SWISS ALPS") : "";
      vistaText = locText({
        en: `📍 PASSING: ${cName} (${cz.city})${suffix}`,
        de: `📍 VORBEIFAHRT: ${cName} (${cz.city})${suffix}`,
        zh: `📍 途经风光: ${cName} (${cz.city})${suffix}`
      });
    } else if (isShRide) {
      const shHw = p && getHighwayAt ? getHighwayAt(p.x, p.z) : null;
      vistaText = shHw
        ? `🚄 PASSING: ${shHw.code} • ${shHw.name}`
        : active.targetZoneId === 24
        ? "🚄 SHANGHAI METROPOLIS • 黄浦江 / 外环 / 中环 / 内环高架"
        : `🚇 ${(toZ && toZ.city) || "CITY"} METRO • ${(cityRideMeta && cityRideMeta.agency) || "EXPRESS TRANSIT"}`;
    } else if (isBayRide) {
      vistaText = locText({
        en: "🌉 SCENIC VIEW: SAN FRANCISCO BAY, SILICON VALLEY & GOLDEN CALIFORNIA HILLS",
        de: "🌉 PANORAMA: SAN FRANCISCO BAY, SILICON VALLEY & KALIFORNISCHE HÜGEL",
        zh: "🌉 全景风光: 旧金山湾、硅谷科技走廊与加州金色山丘"
      });
    } else if (!isSwissBanner) {
      vistaText = `🚆 ${(toZ && toZ.city) || "METRO"} EXPRESS CORRIDOR • ${fromLbl} ➔ ${toLbl}`;
    } else {
      const rRow = p ? Math.floor(p.z / (OPEN_WORLD_TILE_H || 1040)) : 4;
      const cCol = p ? Math.floor(p.x / (OPEN_WORLD_TILE_W || 1280)) : 8;
      const isAlps = rRow >= 8 || (cCol >= 15 && rRow >= 6) || (cCol >= 7 && cCol <= 14 && rRow >= 7);
      const isJura = cCol <= 5 && rRow <= 4;
      vistaText = isAlps
        ? locText({
            en: "🏔️ SCENIC VIEW: SNOW-CAPPED SWISS ALPS • GLACIAL VALLEYS & VIADUCTS",
            de: "🏔️ PANORAMA: SCHNEEBEDECKTE SCHWEIZER ALPEN • TÄLER & VIADUKTE",
            zh: "🏔️ 全景风光: 瑞士雪山阿尔卑斯 • 冰川峡谷与高架石桥"
          })
        : isJura
        ? locText({
            en: "🌲 SCENIC VIEW: JURA PINE RIDGES & GREEN SWISS VALLEYS",
            de: "🌲 PANORAMA: JURA-HÖHENZÜGE & GRÜNE SCHWEIZER TÄLER",
            zh: "🌲 全景风光: 汝拉松林山脊与翠绿瑞士山谷"
          })
        : locText({
            en: "🌿 SCENIC VIEW: SWISS MITTELLAND PASTURES, CHALETS & ALPINE LAKES",
            de: "🌿 PANORAMA: SCHWEIZER MITTELLAND, CHALETS & ALPENSEEN",
            zh: "🌿 全景风光: 瑞士高原牧场、红顶木屋与高山湖泊"
          });
    }
    drawCrispText(ctx, vistaText, bx + 58, by + 48, {
      size: 12,
      color: "#e2e8f0",
      outline: null
    });

    // Live Route Progress Bar + Mini Crimson SBB Train / Rega Heli + [SPACE] Skip Pill
    const pct = Math.max(0, Math.min(1, (active.traveledDist || 0) / Math.max(1, active.routeDist || 1)));
    const barX = bx + 58;
    const barY = by + 61;
    const barW = 470;
    drawRoundedBox(ctx, barX, barY, barW, 8, 4, "rgba(30, 41, 59, 0.95)", "#475569", 1);
    if (pct > 0.01) {
      drawRoundedBox(ctx, barX, barY, Math.max(10, barW * pct), 8, 4, "#dc2626", null, 0);
    }
    drawRoundedBox(ctx, barX + barW * pct - 7, barY - 3, 14, 14, 4, "#f8fafc", "#dc2626", 2);

    const skipLbl = locText({
      en: "[SPACE] SKIP",
      de: "[LEERTASTE] WEITER",
      zh: "[空格] 直达终点"
    });
    drawRoundedBox(ctx, bx + bw - 178, by + 51, 166, 22, 6, "rgba(30, 41, 59, 0.95)", "#fde047", 1.4);
    drawCrispText(ctx, skipLbl, bx + bw - 95, by + 66, {
      size: 11,
      align: "center",
      family: FONT_MONO,
      color: "#fde047",
      outline: null
    });
    ctx.restore();
  }

  // Crisp 2D Projected Labels, Enemy HP Bars, Interactive [E] Prompts & Speech Bubbles over the Three.js WebGL 3D Viewport!
  function drawThreeWorldOverlay2D(zone, nearDoor, nearTransit, nearVPortal, storyNPC, time) {
    if (!ThreeEngine) return;
    const p = game.player;
    const camX = Number.isFinite(game.isoCamX) ? game.isoCamX : (p ? p.x : 640);
    const camZ = Number.isFinite(game.isoCamZ) ? game.isoCamZ : (p ? p.z : 556);

    const placedPills = [];
    const drawPill = (sx, sy, txt, bg, border, txtCol = "#ffffff", fontSz = 11.5) => {
      if (!Number.isFinite(sx) || !Number.isFinite(sy) || sx < -140 || sx > VIEW_W + 140 || sy < 70 || sy > VIEW_H + 40) return;
      const w = Math.max(66, Math.min(280, String(txt).length * (fontSz * 0.64) + 22));
      // Clamp horizontally inside viewport so world badges NEVER clip off the left/right edges!
      const cx = Math.max(w * 0.5 + 10, Math.min(VIEW_W - w * 0.5 - 10, sx));
      let cy = Math.max(134, Math.min(VIEW_H - 36, sy));
      // Subtle vertical anti-overlap stacking so nearby 3D world labels stay cleanly legible even when orbiting!
      for (let pass = 0; pass < 3; pass++) {
        let bumped = false;
        for (const pp of placedPills) {
          if (Math.abs(cx - pp.cx) < (w + pp.w) * 0.48 && Math.abs(cy - pp.cy) < 25) {
            cy = pp.cy - 26;
            bumped = true;
          }
        }
        if (!bumped) break;
      }
      placedPills.push({ cx, cy, w });
      drawRoundedBox(ctx, cx - w * 0.5, cy - 12, w, 24, 7, bg, border, 1.8);
      drawCrispText(ctx, txt, cx, cy + 4, { size: fontSz, align: "center", color: txtCol, outline: null, maxWidth: w - 12 });
    };

    // 1. Click-to-Move Ground Target Ring
    if (game.clickMoveTarget && game.mode === "street") {
      const pt = ThreeEngine.projectWorldToScreen(game.clickMoveTarget.x, 3, game.clickMoveTarget.z);
      if (pt.visible) {
        const pulse = 1 + Math.sin(time * 0.01) * 0.16;
        ctx.save();
        ctx.strokeStyle = "rgba(56, 189, 248, 0.92)";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(pt.sx, pt.sy, 17 * pulse, 9 * pulse, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 2. Open-World Nearby Shop Doors, Special Arena Interactive Prompts (Ski Lifts, Exit Doors, Lawn Plots, Bunker Gates), Transit Stops & Vertical Portals!
    const isSpecArenaUI = Boolean(isSpecialArenaOpenWorld && isSpecialArenaOpenWorld());
    if (game.openWorldMode && !zone.isSubScene && !isSpecArenaUI) {
      if (nearDoor) {
        const pt = ThreeEngine.projectWorldToScreen(nearDoor.x, 54, nearDoor.z);
        if (pt.visible) drawPill(pt.sx, pt.sy, `[E] ${nearDoor.label || nearDoor.name || "ENTER SHOP"}`, "rgba(15, 23, 42, 0.92)", "#fde047", "#fde047", 12);
      }
      if (nearTransit) {
        const pt = ThreeEngine.projectWorldToScreen(nearTransit.x, 58, nearTransit.z);
        if (pt.visible) drawPill(pt.sx, pt.sy, `[E] 🚉 ${nearTransit.label || "TRANSIT STATION"}`, "rgba(2, 132, 199, 0.92)", "#fde047", "#ffffff", 12);
      }
    } else if (zone && Array.isArray(zone.doors)) {
      for (const door of zone.doors) {
        const isN = Boolean(nearDoor && nearDoor === door);
        const pt = ThreeEngine.projectWorldToScreen(door.x, zone.isUnderground ? 92 : 84, zone.isUnderground ? 296 : (zone.isSkiZone || zone.isParaglideZone ? 372 : 400));
        if (pt.visible && isN) {
          drawPill(pt.sx, pt.sy, `[E] ENTER ${door.label || door.name || "VENUE"}`, "rgba(15, 23, 42, 0.94)", "#fde047", "#fde047", 12.5);
        }
      }
    }

    // 2b. Special Arena Dedicated Interactive 3D HUD Prompts!
    if (isSpecArenaUI) {
      const hostMeta = getSpecialArenaHostMeta ? getSpecialArenaHostMeta(zone.id) : null;
      if (hostMeta && p) {
        const nearEx = Math.hypot(p.x - hostMeta.exitDoorX, p.z - (hostMeta.wallZ || 396)) < 130;
        const ptEx = ThreeEngine.projectWorldToScreen(hostMeta.exitDoorX, 94, hostMeta.wallZ || 396);
        if (ptEx.visible && nearEx) {
          drawPill(ptEx.sx, ptEx.sy, `[E] ${hostMeta.exitLabel || "EXIT ARENA"}`, "rgba(15, 23, 42, 0.94)", "#fde047", "#fde047", 12);
        }
      }
      if (zone.isSkiZone && SKI_RESORT_LAYOUT) {
        const isTahoeL = Boolean(zone.isTahoeSkiZone);
        const nearLift = findNearbySkiLiftStation ? findNearbySkiLiftStation() : null;
        for (const st of [...SKI_RESORT_LAYOUT.gondola.stations, ...SKI_RESORT_LAYOUT.chairlift.stations]) {
          const isNL = Boolean(nearLift && nearLift.id === st.id);
          const ptS = ThreeEngine.projectWorldToScreen(st.x, 88, st.z - 22);
          const lblShow = isTahoeL
            ? (st.id === "gondola_valley" ? (isNL ? "🚡 BOARD HEAVENLY GONDOLA [E]" : "🚡 HEAVENLY GONDOLA • BASE")
              : st.id === "gondola_summit" ? (isNL ? "🚡 BOARD GONDOLA DOWN [E]" : "🚡 HEAVENLY SUMMIT • 2,700M")
              : st.id === "chair_bottom" ? (isNL ? "🪑 BOARD KT-22 CHAIRLIFT [E]" : "🪑 KT-22 SIERRA LIFT • BASE")
              : (isNL ? "🪑 BOARD KT-22 LIFT DOWN [E]" : "🪑 KT-22 SIERRA PEAK"))
            : (isNL ? st.prompt : st.label);
          if (ptS.visible && ptS.sy >= 178 && (isNL || Math.abs(st.x - camX) < 560)) {
            drawPill(ptS.sx, ptS.sy, lblShow, isNL ? "#0369a1" : "rgba(15,23,42,0.82)", isNL ? "#fde047" : "#38bdf8", isNL ? "#fde047" : "#e0f2fe", 11);
          }
        }
        if (findNearbySkiRack && findNearbySkiRack() && SKI_RESORT_LAYOUT.skiRack) {
          const ptR = ThreeEngine.projectWorldToScreen(SKI_RESORT_LAYOUT.skiRack.x, 54, SKI_RESORT_LAYOUT.skiRack.z);
          if (ptR.visible) drawPill(ptR.sx, ptR.sy, p && p.onSkis ? "[E] ⛷️ REMOVE SKIS" : "[E] ⛷️ EQUIP ALPINE SKIS", "#0369a1", "#fde047", "#fde047", 11.5);
        }
        if (game.activeSkiLiftRide) {
          const lr = game.activeSkiLiftRide;
          const curAlt = Math.round(lr.altStart + (lr.altEnd - lr.altStart) * (lr.progress || 0));
          drawPill(VIEW_W * 0.5, 166, `${lr.kind === "gondola" ? "🚡 GONDOLA" : "🪑 SKI LIFT"} • ${curAlt}M • [SPACE] ${lr.kind === "gondola" ? "FAST ARRIVE" : "HOP OFF"}`, "rgba(2, 132, 199, 0.94)", "#fde047", "#ffffff", 12);
        }
      }
      if (zone.isZombieLawnZone && p) {
        for (const pl of game.lawnPlants || []) {
          if (pl.kind === "empty" && Math.hypot(p.x - pl.x, p.z - pl.z) < 86) {
            const ptP = ThreeEngine.projectWorldToScreen(pl.x, 42, pl.z);
            if (ptP.visible) drawPill(ptP.sx, ptP.sy, pl.prompt || "[E] PLANT (50☀️)", "#14532d", "#4ade80", "#fde047", 11.5);
          }
        }
      }
      if (zone.isBunkerZone && zone.bunkerGates && p) {
        const bOp = game.story && game.story.specialOps && game.story.specialOps.bunker;
        for (const gt of zone.bunkerGates) {
          const isOpen = Boolean(bOp && bOp[`${gt.id}Open`]);
          if (!isOpen && Math.hypot(p.x - gt.consoleX, p.z - 430) < 110) {
            const ptG = ThreeEngine.projectWorldToScreen(gt.consoleX, 62, 420);
            if (ptG.visible) drawPill(ptG.sx, ptG.sy, `[E] 🔓 OPEN ${gt.label}`, "#92400e", "#fde047", "#fef08a", 11.5);
          }
        }
      }
      if (zone.isParaglideZone && !p.isParagliding) {
        const ptC = ThreeEngine.projectWorldToScreen(zone.cliffLaunchX || 740, 68, 550);
        if (ptC.visible) drawPill(ptC.sx, ptC.sy, "🪂 PARAGLIDE LAUNCH CLIFF [P]", "#0369a1", "#fde047", "#ffffff", 11.5);
      }
      if (zone.isAirBaseZone && !p.inFighterJet) {
        const ptJ = ThreeEngine.projectWorldToScreen(zone.jetLaunchX || 620, 62, 540);
        if (ptJ.visible) drawPill(ptJ.sx, ptJ.sy, "✈️ BOARD F/A-18 RUNWAY LAUNCH", "#991b1b", "#fde047", "#ffffff", 11.5);
      }
    }

    for (const vp of game.verticalPortals || []) {
      const isN = Boolean(nearVPortal && nearVPortal.id === vp.id);
      const pt = ThreeEngine.projectWorldToScreen(vp.x, zone.isSubScene ? 64 : 42, vp.z + (zone.isSubScene ? 0 : 12));
      const hitsBottomHud = (pt.sx < 345 && pt.sy > VIEW_H - 74) || (pt.sx > VIEW_W - 295 && pt.sy > VIEW_H - 188);
      if (pt.visible && pt.sy >= 176 && !hitsBottomHud) {
        const lbl = isN ? `[E] ${vp.label || (vp.dir === "up" ? "▲ UP" : "▼ DOWN")}` : (vp.label || (vp.dir === "up" ? "▲ 2F ROOFTOP" : "▼ B1 UNDERPASS"));
        drawPill(pt.sx, pt.sy, lbl, isN ? "#0369a1" : "rgba(15, 23, 42, 0.84)", isN ? "#fde047" : "#38bdf8", isN ? "#fde047" : "#e0f2fe", 11.5);
      }
    }

    // 3. Nearby Trams / PostAuto / Buses Crisp Authentic Local Agency Badges!
    if (game.openWorldMode && !zone.isSubScene) {
      for (const tr of game.openWorldTrams || []) {
        if (!tr || Math.hypot(tr.x - camX, tr.z - camZ) > 760) continue;
        const shElPill = window.ZCR && window.ZCR.getShanghaiMetroElevationAt ? window.ZCR.getShanghaiMetroElevationAt(tr.x, tr.z, tr) : null;
        if (shElPill && shElPill.mode === "underground" && (!game.player || game.player.ridingTramId !== tr.id)) continue;
        const pt = ThreeEngine.projectWorldToScreen(tr.x, tr.kind === "train" ? (shElPill ? shElPill.altY + 96 : 96) : 86, tr.z);
        if (!pt.visible || pt.sy < 146) continue;
        const isYld = (tr.yieldTimer || 0) > 0;
        const agencyName = String(tr.shortName || tr.name || tr.line || (tr.kind === "bus" ? "CITY BUS" : tr.kind === "train" ? "EXPRESS RAIL" : "TRAM")).replace(/^[^\w\u4e00-\u9fff]+/g, "").trim().slice(0, 36);
        const lbl = isYld
          ? `🚃 ${agencyName} • 🛑 YIELDING`
          : `${tr.kind === "bus" ? "🚌" : tr.kind === "train" ? "🚆" : "🚃"} ${agencyName}${tr.nearPlayer ? " • [E]" : ""}`;
        drawPill(
          pt.sx,
          pt.sy,
          lbl,
          isYld ? "rgba(153, 27, 27, 0.92)" : "rgba(15, 23, 42, 0.86)",
          isYld ? "#fca5a5" : "#38bdf8",
          "#ffffff",
          10.5
        );
      }
    }

    // 4. Story NPC & Friendly Summon Badges (NOTE: All Enemy HP/MP Bars, Lv Tags & Golden Scene Leader Crowns render directly on our crisp HD-2D 3D Billboards — ZERO duplicate overlapping bars!)
    if (storyNPC) {
      const pt = ThreeEngine.projectWorldToScreen(storyNPC.x, 60, storyNPC.z);
      if (pt.visible && pt.sy >= 146) {
        drawPill(pt.sx, pt.sy, `! ${storyNPC.name || "MISSION NPC"} [E]`, "#854d0e", "#fde047", "#fef08a", 11.5);
      }
    }
    for (const sm of game.summons || []) {
      if (!sm || Math.hypot(sm.x - camX, sm.z - camZ) > 900) continue;
      const pt = ThreeEngine.projectWorldToScreen(sm.x, (sm.y || 0) + 56, sm.z);
      if (pt.visible && pt.sy >= 146) drawPill(pt.sx, pt.sy, "★ ALLY", "#14532d", "#4ade80", "#fde047", 10.5);
    }

    // 5. Crisp Action-Movie Combat Particles (Impact Star Bursts, Hit Rings, Slash Sparks & Dust!)
    for (const pt of game.particles || []) {
      const ratio = pt.maxTimer ? Math.max(0, Math.min(1, pt.timer / pt.maxTimer)) : 1;
      if (pt.kind === "star") {
        ctx.save();
        ctx.globalAlpha = Math.min(1, ratio * 1.2);
        ctx.translate(pt.x, pt.y);
        ctx.rotate((pt.angle || 0) + (1 - ratio) * 0.35);
        const rO = (pt.size || 22) * (0.65 + (1 - ratio) * 0.55);
        ctx.fillStyle = pt.color || "#fde047";
        ctx.beginPath();
        for (let k = 0; k < 16; k++) {
          const a = (k * Math.PI) / 8;
          const r = k % 2 === 0 ? (k % 4 === 0 ? rO : rO * 0.62) : rO * 0.22;
          if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(0, 0, rO * 0.26, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else if (pt.kind === "ring") {
        ctx.save();
        ctx.globalAlpha = ratio * 0.85;
        ctx.strokeStyle = pt.color || "#fde047";
        ctx.lineWidth = Math.max(1.2, 4.2 * ratio);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (pt.size || 32) * (0.28 + (1 - ratio) * 0.82), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (pt.kind === "streak") {
        ctx.save();
        ctx.globalAlpha = Math.min(1, ratio * 1.15);
        ctx.strokeStyle = pt.color || "#fef08a";
        ctx.lineWidth = Math.max(1.2, (pt.size || 2.6) * ratio);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x - pt.vx * 2.4, pt.y - pt.vy * 2.4);
        ctx.stroke();
        ctx.restore();
      } else if (pt.kind === "dust") {
        ctx.save();
        ctx.globalAlpha = ratio * 0.55;
        ctx.fillStyle = pt.color || "rgba(226, 232, 240, 0.72)";
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size || 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    // 6. Driving GTA Car HUD, [G] Car Hijack Prompt, 5-Star Wanted Police HUD, Speech Bubbles & Floating Numbers!
    if (p && p.inMobilityCar) {
      const gc = p.gtaCar;
      const kmh = gc ? Math.round(Math.abs(gc.speed || 0) * 11) : 0;
      const tag = gc && gc.nitro ? " ⚡ NITRO!" : gc && gc.drifting ? " 🔥 DRIFT!" : "";
      const hpStr = gc && gc.hp < (gc.maxHp || 160) ? ` • HP ${Math.round((gc.hp / (gc.maxHp || 160)) * 100)}%` : "";
      const pt = ThreeEngine.projectWorldToScreen(p.x, 58, p.z);
      if (pt.visible && pt.sy >= 144) drawPill(pt.sx, pt.sy, `🚗 ${kmh} KM/H${tag}${hpStr} • [SPACE] DRIFT • [SHIFT] NITRO • [G] EXIT`, "rgba(15,23,42,0.92)", tag ? "#f97316" : "#fde047", "#fde047", 10.8);
    } else if (p && game.openWorldMode && !zone.isSubScene && !isSpecArenaUI) {
      // Show crisp GTA [G] HIJACK CAR prompt over the closest street vehicle!
      let nearCar = null, nearD = 115;
      for (const cv of game.civVehicles || []) {
        if (!cv || cv.kind === "cyclist") continue;
        const d = Math.hypot(cv.x - p.x, cv.z - p.z);
        if (d < nearD) { nearD = d; nearCar = cv; }
      }
      if (nearCar) {
        const ptC = ThreeEngine.projectWorldToScreen(nearCar.x, 54, nearCar.z);
        if (ptC.visible && ptC.sy >= 146) drawPill(ptC.sx, ptC.sy, "[G] 🚗 HIJACK / DRIVE CAR", "rgba(153, 27, 27, 0.92)", "#fde047", "#fef08a", 11.5);
      }
    }
    if ((game.wantedStars || 0) > 0 && window.ZCR && window.ZCR.WebAAAGTA) {
      const ag = window.ZCR.WebAAAGTA.getLocalPoliceAgency(zone);
      const flash = Math.floor((time || 0) / 220) % 2 === 0;
      const starStr = "★".repeat(game.wantedStars) + "☆".repeat(Math.max(0, 5 - game.wantedStars));
      const heliTag = game.policeHeli && game.policeHeli.active ? " 🚁" : "";
      drawPill(
        VIEW_W - 180,
        228,
        `${starStr} ${ag.name}${heliTag}`,
        flash ? "rgba(153, 27, 27, 0.94)" : "rgba(30, 58, 138, 0.94)",
        flash ? "#fca5a5" : "#93c5fd",
        "#fde047",
        12
      );
    }
    const placedBubbles = [];
    for (const b of game.bubbles || []) {
      if (!b) continue;
      const bx = b.target ? b.target.x : b.x;
      const bz = b.target ? b.target.z : b.z;
      const by = b.target ? (b.target.y || 0) + 66 : 62;
      const pt = ThreeEngine.projectWorldToScreen(bx, by, bz);
      if (pt.visible && pt.sy >= 146) {
        let sxB = pt.sx;
        let sy = pt.sy;
        // Keep floating tactical callouts cleanly clear of the right-side Weather/Floor HUD & Style Rank card!
        if (sxB > VIEW_W - 265 && sy < 305) sxB = VIEW_W - 275;
        for (const pb of placedBubbles) {
          if (Math.abs(pb.x - sxB) < 168 && Math.abs(pb.y - sy) < 28) sy -= 28;
        }
        if (sy >= 146) {
          placedBubbles.push({ x: sxB, y: sy });
          drawPill(sxB, sy, b.text, b.isKO ? "rgba(254, 240, 138, 0.94)" : "rgba(15, 23, 42, 0.92)", "#fde047", b.isKO ? "#991b1b" : "#ffffff", 11.5);
        }
      }
    }
    for (const ft of game.floatTexts || []) {
      drawCrispText(ctx, ft.text, ft.x, ft.y, { size: 20, align: "center", color: ft.color });
    }

    // Compact On-Canvas 3D Camera Angle & Cinematic Pitch Tilt Bar (Bottom-Left Right Beside Zoom Bar: [⟲] [3D 45°] [⟳] [▲] [▼]!)
    const obY = VIEW_H - 44;
    const obX = 208;
    const camSt = ThreeEngine && ThreeEngine.getCameraState ? ThreeEngine.getCameraState() : null;
    const curYawDeg = camSt
      ? Math.round((((45 + (camSt.userOrbitYaw || 0) * 180 / Math.PI) % 360) + 360) % 360)
      : 45;
    const curPitchDeg = camSt ? Math.round((camSt.pitch || 0.68) * 180 / Math.PI) : 39;
    drawRoundedBox(ctx, obX, obY, 198, 32, 8, "rgba(9, 13, 22, 0.86)", "#38bdf8", 1.6);
    drawCrispText(ctx, "⟲", obX + 16, obY + 21, { size: 14, align: "center", color: "#7dd3fc", outline: null });
    drawCrispText(ctx, `3D ${curYawDeg}°`, obX + 67, obY + 20, { size: 10.5, align: "center", color: "#fde047", outline: null });
    drawCrispText(ctx, "⟳", obX + 118, obY + 21, { size: 14, align: "center", color: "#7dd3fc", outline: null });
    // Divider + Cinematic Pitch Tilt Up (Overview) / Down (Street-Level GTA View!)
    ctx.fillStyle = "rgba(56, 189, 248, 0.32)";
    ctx.fillRect(obX + 135, obY + 6, 1.5, 20);
    drawCrispText(ctx, "▲", obX + 151, obY + 20, { size: 11, align: "center", color: curPitchDeg >= 58 ? "#64748b" : "#7dd3fc", outline: null });
    drawCrispText(ctx, "▼", obX + 181, obY + 20, { size: 11, align: "center", color: curPitchDeg <= 16 ? "#f59e0b" : "#7dd3fc", outline: null });
    game._orbitHudRects = {
      left: { x: obX, y: obY, w: 34, h: 32 },
      reset: { x: obX + 34, y: obY, w: 66, h: 32 },
      right: { x: obX + 100, y: obY, w: 34, h: 32 },
      pitchUp: { x: obX + 136, y: obY, w: 30, h: 32 },
      pitchDown: { x: obX + 166, y: obY, w: 32, h: 32 }
    };

    // 6. Lightweight Weather Streaks (Rain / Snow over WebGL without duplicating dark 2D night veil!)
    if (!zone.isUnderground && (game.weather === "rainy" || game.weather === "snowy")) {
      ctx.save();
      if (game.weather === "rainy") {
        ctx.strokeStyle = "rgba(186, 230, 253, 0.42)";
        ctx.lineWidth = 1.4;
        for (let i = 0; i < 65; i++) {
          const rx = ((i * 117 + Math.floor(time * 0.55)) % (VIEW_W + 60)) - 30;
          const ry = ((i * 83 + Math.floor(time * 0.95)) % (VIEW_H + 60)) - 30;
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 8, ry + 20); ctx.stroke();
        }
      } else {
        ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
        for (let i = 0; i < 55; i++) {
          const sx = ((i * 103 + Math.sin(time * 0.002 + i) * 28 + 4000) % VIEW_W);
          const sy = ((i * 71 + Math.floor(time * 0.08)) % VIEW_H);
          ctx.beginPath(); ctx.arc(sx, sy, i % 3 === 0 ? 3 : 2, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  function drawStreetScene(time) {
    const zone = getActiveZone();
    const nearDoor = findNearbyDoor();
    const nearTransit = findNearbyTransitStop();
    const nearFountain = findNearbyFountain();
    const nearLadder = findNearbyLadder();
    const nearVPortal = findNearbyVerticalPortal();
    const storyNPC = getActiveStoryNPC();

    // === HARDWARE THREE.JS WEBGL 3D ENGINE PATH (24-BIT Z-BUFFER, REAL CAST SHADOWS, ZERO OVERLAPS!) ===
    if (isThree3DActive() && ThreeEngine.renderFrame(game, ZONES, time)) {
      ctx.clearRect(0, 0, VIEW_W, VIEW_H);
      drawThreeWorldOverlay2D(zone, nearDoor, nearTransit, nearVPortal, storyNPC, time);
      if (game.mode === "street" && drawMissionWaypointArrow) {
        const wp = computeActiveMissionWaypoint();
        if (wp) drawMissionWaypointArrow(ctx, wp, game.camX, time);
      }
      drawHUD();
      if ((game.perfectDodgeFlash || 0) > 0) {
        const pfAlpha = Math.min(0.28, (game.perfectDodgeFlash / 26) * 0.26);
        ctx.save();
        const pfGrad = ctx.createRadialGradient(VIEW_W * 0.5, VIEW_H * 0.5, VIEW_H * 0.28, VIEW_W * 0.5, VIEW_H * 0.5, VIEW_W * 0.62);
        pfGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
        pfGrad.addColorStop(1, `rgba(56, 189, 248, ${pfAlpha})`);
        ctx.fillStyle = pfGrad;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        ctx.restore();
      }
      if ((game.player.resurrectTimer || 0) > 0 && drawResurrectionOverlayBanner) {
        drawResurrectionOverlayBanner(ctx, game.player, time);
      }
      if (game.transitionAlpha > 0) {
        ctx.fillStyle = `rgba(5, 7, 12, ${game.transitionAlpha})`;
        ctx.fillRect(0, 0, VIEW_W, VIEW_H);
        if (game.sceneTransition) {
          drawSceneTransitionCard(ctx, game.sceneTransition, time);
        }
      }
      return;
    }
    if (ThreeEngine) ThreeEngine.setVisible(false);

    ctx.save();
    if (game.shakeTimer > 0) {
      const mag = (game.shakeMag || 4) * (game.shakeTimer / 10);
      ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 1.6);
    }

    const useTrueIso = Boolean(drawTrueIsoWorldBase && projectIso);
    const useOpenWorld = Boolean(useTrueIso && game.openWorldMode && drawOpenWorldGround && pushOpenWorldRenderables);
    const isoCamX = Number.isFinite(game.isoCamX) ? game.isoCamX : (game.player ? game.player.x : game.camX + 640);
    const isoCamZ = Number.isFinite(game.isoCamZ) ? game.isoCamZ : (game.player ? game.player.z : 556);
    const camZoom =
      typeof game.cameraZoom === "number"
        ? Math.max(0.36, Math.min(1.85, game.cameraZoom))
        : 1.0;
    const isScenicZoomed = Math.abs(camZoom - 1.0) > 0.002;
    if (isScenicZoomed) {
      ctx.save();
      ctx.translate(VIEW_W * 0.5, VIEW_H * 0.5);
      ctx.scale(camZoom, camZoom);
      ctx.translate(-VIEW_W * 0.5, -VIEW_H * 0.5);
    }

    if (useOpenWorld) {
      drawOpenWorldGround(ctx, ZONES, isoCamX, isoCamZ, time);
      if (drawOpenWorldActiveMountainSkyline) {
        if (isScenicZoomed) {
          ctx.save();
          ctx.translate(VIEW_W * 0.5, VIEW_H * 0.5);
          ctx.scale(1 / camZoom, 1 / camZoom);
          ctx.translate(-VIEW_W * 0.5, -VIEW_H * 0.5);
          drawOpenWorldActiveMountainSkyline(ctx, ZONES, game, isoCamX, isoCamZ, time);
          ctx.restore();
        } else {
          drawOpenWorldActiveMountainSkyline(ctx, ZONES, game, isoCamX, isoCamZ, time);
        }
      }
    } else if (useTrueIso) {
      drawTrueIsoWorldBase(ctx, zone, ZONES, isoCamX, isoCamZ, time, nearDoor, nearTransit, game.player);
    } else {
      drawZoneWorld(ctx, zone, ZONES, game.camX, time, game.tram, nearDoor, nearTransit, nearFountain, game.player);
    }

    // Expanding Ground Shockwaves (True 45° Isometric Ellipses or Classic!)
    for (const gw of game.groundWaves) {
      if (useTrueIso && drawIsoGroundShockwave3D) {
        drawIsoGroundShockwave3D(ctx, gw, isoCamX, isoCamZ);
      } else {
        drawGroundShockwave(ctx, gw, game.camX);
      }
    }

    // Crisp Subtle Click-to-Move Ground Waypoint Ring!
    if (game.clickMoveTarget && game.mode === "street") {
      const cm = game.clickMoveTarget;
      const wpPt = useTrueIso && projectIso
        ? projectIso(cm.x, cm.z, 1.5, isoCamX, isoCamZ)
        : { sx: cm.x - game.camX, sy: worldZToScreenY ? worldZToScreenY(cm.z) : cm.z };
      const pulse = 1 + Math.sin(time * 0.01) * 0.16;
      ctx.save();
      ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.ellipse(wpPt.sx, wpPt.sy, 16 * pulse, 8 * pulse, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(125, 211, 252, 0.90)";
      ctx.beginPath();
      ctx.arc(wpPt.sx, wpPt.sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const renderables = [];
    const pRef = game.player;

    // In Seamless Open World, depth-sort ALL nearby 3D City Blocks, Landmarks, Shops, Trees & Live 3D Trams!
    if (useOpenWorld) {
      pushOpenWorldRenderables(renderables, ctx, ZONES, game, isoCamX, isoCamZ, time, nearDoor, nearTransit);
    } else if (useTrueIso) {
      if (zone.isUnderground && pushUndergroundIsoRenderables) {
        pushUndergroundIsoRenderables(renderables, ctx, zone, isoCamX, isoCamZ, time, pRef);
      }
      for (const prop of zone.props || []) {
        if (prop.type === "tree" || prop.type === "pine") {
          renderables.push({
            wx: prop.x,
            wz: Z_MIN - 6,
            z: Z_MIN - 6,
            nativeIso: true,
            draw: () => drawIsoTree3D(ctx, prop.x, Z_MIN - 6, prop.type, isoCamX, isoCamZ, time)
          });
        }
      }
      if (
        game.tram &&
        (zone.localTram || zone.city === "ZÜRICH" || zone.city === "KLOTEN" || zone.city === "BASEL" || zone.city === "BERN" || zone.city === "GENÈVE") &&
        !zone.isSubScene &&
        !zone.isUpperFloor &&
        !zone.isUnderground &&
        !zone.isIndoorPool &&
        !zone.hasSwimmableLake &&
        !zone.isZombieLawnZone &&
        !zone.isTankBattleZone &&
        !zone.isAirBaseZone &&
        !zone.isParaglideZone &&
        drawTrueIsoTram
      ) {
        renderables.push({
          wx: game.tram.x + 210,
          wz: Z_MIN + 42,
          z: Z_MIN + 42,
          nativeIso: true,
          draw: () => drawTrueIsoTram(ctx, game.tram, zone, isoCamX, isoCamZ, time)
        });
      }
    }

    // 2.5D Jumpable Platforms, Climbable Ladders, Rooftop Chests, Breakable Crates & Street Hazards!
    // Automatically fade foreground 3D blocks/crates when the player walks directly behind them so the hero is NEVER hidden!
    for (const plat of game.platforms) {
      renderables.push({
        wx: plat.x,
        wz: plat.z - 1,
        z: plat.z - 1,
        nativeIso: useTrueIso && Boolean(drawIsoPlatform3D),
        draw: () => {
          const behindPlat = Boolean(
            pRef &&
              pRef.z < plat.z - 1 &&
              Math.abs(pRef.x - plat.x) <= plat.w / 2 + 28 &&
              (pRef.y || 0) < plat.height
          );
          const drawFn = useTrueIso && drawIsoPlatform3D
            ? () => drawIsoPlatform3D(ctx, plat, isoCamX, isoCamZ)
            : () => drawPlatformObject(ctx, plat, game.camX);
          if (behindPlat) {
            ctx.save();
            ctx.globalAlpha = 0.42;
            drawFn();
            ctx.restore();
          } else {
            drawFn();
          }
        }
      });
    }
    for (const lad of game.ladders) {
      renderables.push({
        wx: lad.x,
        wz: lad.z + 0.5,
        z: lad.z + 0.5,
        draw: () => drawLadderObject(ctx, lad, game.camX, Boolean(nearLadder && nearLadder.id === lad.id && !game.player.onLadder), time)
      });
    }
    if (game.verticalPortals && game.verticalPortals.length > 0 && drawVerticalPortal) {
      for (const vp of game.verticalPortals) {
        const isNearVp = Boolean(nearVPortal && nearVPortal.id === vp.id && !game.player.onLadder && game.mode === "street");
        renderables.push({
          wx: vp.x,
          wz: vp.dir === "down" ? vp.z - 1.5 : vp.z - 0.5,
          z: vp.dir === "down" ? vp.z - 1.5 : vp.z - 0.5,
          nativeIso: useTrueIso && Boolean(drawIsoVerticalPortal3D),
          draw: () =>
            useTrueIso && drawIsoVerticalPortal3D
              ? drawIsoVerticalPortal3D(ctx, vp, isoCamX, isoCamZ, isNearVp, time)
              : drawVerticalPortal(ctx, vp, game.camX, isNearVp, time)
        });
      }
    }
    for (const ch of game.chests) {
      renderables.push({
        wx: ch.x,
        wz: ch.z + 0.6,
        z: ch.z + 0.6,
        nativeIso: useTrueIso && Boolean(drawIsoChest3D),
        draw: () => (useTrueIso && drawIsoChest3D ? drawIsoChest3D(ctx, ch, isoCamX, isoCamZ) : drawTreasureChest(ctx, ch, game.camX, time))
      });
    }
    if (game.airRings && game.airRings.length > 0 && drawAirBoostRing) {
      for (const ring of game.airRings) {
        renderables.push({ wx: ring.x, wz: ring.z + 2, z: ring.z + 2, draw: () => drawAirBoostRing(ctx, ring, game.camX, time) });
      }
    }
    if (game.lawnPlants && game.lawnPlants.length > 0 && drawLawnPlant) {
      for (const pl of game.lawnPlants) {
        const isNearPlot = Boolean(
          pl.kind === "empty" && Math.abs(pRef.x - pl.x) <= 62 && Math.abs(pRef.z - pl.z) <= 44
        );
        renderables.push({ wx: pl.x, wz: pl.z, z: pl.z, draw: () => drawLawnPlant(ctx, pl, game.camX, isNearPlot, time) });
      }
    }
    if (game.lawnmowers && game.lawnmowers.length > 0 && drawLawnmower) {
      for (const mw of game.lawnmowers) {
        renderables.push({ wx: mw.x, wz: mw.z + 1, z: mw.z + 1, draw: () => drawLawnmower(ctx, mw, game.camX, time) });
      }
    }
    if (game.sunOrbs && game.sunOrbs.length > 0 && drawSunOrb) {
      for (const sun of game.sunOrbs) {
        renderables.push({ wx: sun.x, wz: sun.z + 3, z: sun.z + 3, draw: () => drawSunOrb(ctx, sun, game.camX, time) });
      }
    }
    for (const mb of game.mysteryBoxes) {
      renderables.push({
        wx: mb.x,
        wz: mb.z + 0.7,
        z: mb.z + 0.7,
        nativeIso: useTrueIso && Boolean(drawIsoMysteryBox3D),
        draw: () => {
          const behindMb = Boolean(
            pRef &&
              pRef.z < mb.z &&
              Math.abs(pRef.x - mb.x) <= 34 &&
              Math.abs((pRef.y || 0) - (mb.y || 0)) < 48
          );
          const isNearMb = Boolean(pRef && !mb.opened && Math.hypot(pRef.x - mb.x, pRef.z - mb.z) <= 136);
          const drawFn = useTrueIso && drawIsoMysteryBox3D
            ? () => drawIsoMysteryBox3D(ctx, mb, isoCamX, isoCamZ, time, isNearMb)
            : () => drawMysteryBox(ctx, mb, game.camX, time);
          if (behindMb) {
            ctx.save();
            ctx.globalAlpha = 0.45;
            drawFn();
            ctx.restore();
          } else {
            drawFn();
          }
        }
      });
    }
    for (const cr of game.crates) {
      renderables.push({
        wx: cr.x,
        wz: cr.z,
        z: cr.z,
        nativeIso: useTrueIso && Boolean(drawIsoCrate3D),
        draw: () => {
          const behindCr = Boolean(
            pRef &&
              pRef.z < cr.z &&
              Math.abs(pRef.x - cr.x) <= 32 &&
              (pRef.y || 0) < (cr.y || 0) + 46
          );
          const drawFn = useTrueIso && drawIsoCrate3D
            ? () => drawIsoCrate3D(ctx, cr, isoCamX, isoCamZ)
            : () => drawBreakableCrate(ctx, cr, game.camX);
          if (behindCr) {
            ctx.save();
            ctx.globalAlpha = 0.42;
            drawFn();
            ctx.restore();
          } else {
            drawFn();
          }
        }
      });
    }
    for (const hz of game.hazards) {
      renderables.push({
        wx: hz.x,
        wz: hz.z,
        z: hz.z,
        draw: () => drawStreetHazard(ctx, hz, game.camX, time)
      });
    }

    const getActorViaductRenderMeta = (ax, az, aRoadLayer, aRoadWy, aAirY, forceAir) => {
      if (!game.openWorldMode) return { wy: 0, roadLayer: 0 };
      const deck = getOpenWorldRoadElevation ? getOpenWorldRoadElevation(ax, az) : 0;
      const storedWy = typeof aRoadWy === "number" ? aRoadWy : 0;
      const wy = aRoadLayer === 1 ? Math.max(storedWy, deck) : (storedWy > 0 ? storedWy : (deck > 0 && deck < 18 ? deck : 0));
      const roadLayer = (aRoadLayer === 1 || wy > 0.5 || (aAirY || 0) >= 36 || forceAir) ? 1 : 0;
      return { wy, roadLayer };
    };

    for (const gw of game.groundWeapons) {
      const gwM = getActorViaductRenderMeta(gw.x, gw.z, gw.roadLayer || 0, gw.roadWy || 0, 0, false);
      renderables.push({
        wx: gw.x,
        wz: gw.z,
        z: gw.z,
        wy: gwM.wy,
        roadLayer: gwM.roadLayer,
        isCombatActor: true,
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
      const cM = getActorViaductRenderMeta(c.x, c.z, c.roadLayer || 0, c.roadWy || 0, c.y || 0, false);
      renderables.push({ wx: c.x, wz: c.z, z: c.z, wy: cM.wy, roadLayer: cM.roadLayer, isCombatActor: true, draw: () => drawCoin(ctx, c, game.camX, time) });
    }

    if (storyNPC) {
      renderables.push({ wx: storyNPC.x, wz: storyNPC.z, z: storyNPC.z, draw: () => drawStoryNPC(storyNPC, time) });
    }

    if (zone.hasBoss) {
      const bossDist = game.openWorldMode && getDistrictByZoneId ? getDistrictByZoneId(game.zoneIndex) : null;
      const roliX = bossDist ? bossDist.ox + 1090 : 1980;
      const roliZ = bossDist ? bossDist.oz + 552 : 552;
      renderables.push({
        wx: roliX,
        wz: roliZ,
        z: roliZ,
        draw: () =>
          drawCaptiveRoli(ctx, roliX, roliZ, game.camX, game.bossDefeated, time, game.story.chapter >= 5)
      });
    }

    // Render Ground / Sky Spell Zones (Blizzard, Flame Strike & Impale)!
    for (const sz of game.spellZones) {
      renderables.push({
        wx: sz.x,
        wz: sz.z - 0.5,
        z: sz.z - 0.5,
        draw: () => drawSpellZoneEffect(ctx, sz, game.camX, time)
      });
    }

    for (const e of game.enemies) {
      const eM = getActorViaductRenderMeta(e.x, e.z, e.roadLayer || 0, e.roadWy || 0, e.y || 0, Boolean(e.isAerial || e.isParagliding || e.isHydroflying));
      renderables.push({
        wx: e.x,
        wz: e.z,
        z: e.z,
        wy: eM.wy,
        roadLayer: eM.roadLayer,
        isCombatActor: true,
        draw: () => drawFighter(ctx, e, game.camX, time, game.player.level)
      });
    }

    // Render Mirror Image Hero Clones, Animated Hero Summons & Friendly ?-Box Animal Companions!
    for (const sm of game.summons) {
      const smM = getActorViaductRenderMeta(sm.x, sm.z, sm.roadLayer || (game.player ? game.player.roadLayer || 0 : 0), sm.roadWy || 0, sm.y || 0, Boolean(sm.isFlyingAlly));
      renderables.push({
        wx: sm.x,
        wz: sm.z,
        z: sm.z,
        wy: smM.wy,
        roadLayer: smM.roadLayer,
        isCombatActor: true,
        draw: () => {
          const sx = sm.x - game.camX;
          if (sm.isAnimalAlly && sm.beastKind) {
            const isHawk = sm.beastKind === "war_hawk";
            ctx.fillStyle = isHawk ? "rgba(56, 189, 248, 0.24)" : "rgba(34, 197, 94, 0.28)";
            ctx.strokeStyle = isHawk ? "#38bdf8" : "#4ade80";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(sx, sm.z - 2, sm.beastKind === "bear" ? 32 : 22, 6.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawFighter(
              ctx,
              {
                id: sm.id,
                isPlayer: false,
                isBeast: true,
                beastKind: sm.beastKind,
                diveTimer: sm.diveTimer || 0,
                x: sm.x,
                z: sm.z,
                y: sm.y || 0,
                facing: sm.facing,
                state: (sm.atkAnim || 0) > 0 ? "punch" : "walk",
                hp: 0,
                scale: sm.beastKind === "bear" ? 1.05 : isHawk ? 1.04 : 0.96
              },
              game.camX,
              time,
              game.player.level
            );

            const tagY = sm.z - (sm.y || 0) - (sm.beastKind === "bear" ? 72 : isHawk ? 62 : 56);
            drawRoundedBox(ctx, sx - 36, tagY - 16, 72, 20, 6, "#14532d", "#fde047", 1.8);
            drawCrispText(ctx, t("allyBadge"), sx, tagY - 2, {
              size: 11,
              align: "center",
              color: "#fde047",
              outline: null
            });
            return;
          }
          drawSummonedUnit(ctx, sm, game.player, game.camX, time);
        }
      });
    }

    // Render Parked Standby Robot on Street (when Player Exited via [F])!
    if (
      !game.player.inRobot &&
      game.player.parkedRobot &&
      game.player.parkedRobot.zoneId === game.zoneIndex &&
      (game.player.robotHp || 0) > 0 &&
      drawZurichRobotMech
    ) {
      const pr = game.player.parkedRobot;
      renderables.push({
        wx: pr.x,
        wz: pr.z - 0.5,
        z: pr.z - 0.5,
        draw: () =>
          drawZurichRobotMech(
            ctx,
            {
              isParkedStandby: true,
              robotModel: game.player.robotModel,
              robotScale: game.player.robotScale,
              robotHp: game.player.robotHp,
              robotMaxHp: game.player.robotMaxHp,
              facing: pr.facing || 1,
              state: "idle",
              y: 0,
              supportY: 0
            },
            pr.x - game.camX,
            pr.z,
            pr.z,
            time
          )
      });
    }

    // Render Peaceful Harmless Swiss Pedestrians (Streets, Parks & Lakes — 100% Invulnerable!)
    if (Array.isArray(game.pedestrians) && game.pedestrians.length > 0 && drawSwissPedestrian) {
      for (const ped of game.pedestrians) {
        const isNearPed = Boolean(game.player && Math.hypot(game.player.x - ped.x, game.player.z - ped.z) <= 105);
        renderables.push({
          wx: ped.x,
          wz: ped.z,
          z: ped.z,
          draw: () => drawSwissPedestrian(ctx, ped, game.camX, time, isNearPed)
        });
      }
    }

    // Render Parked Crimson Mobility Car (when Player Parked via [G])!
    if (
      game.openWorldMode &&
      !game.player.inMobilityCar &&
      game.player.parkedMobility &&
      drawIsoMobilityCar3D
    ) {
      const pmob = game.player.parkedMobility;
      const nearMob = Math.hypot(game.player.x - pmob.x, game.player.z - pmob.z) <= 145;
      const regMeta = getOpenWorldRegionMeta ? getOpenWorldRegionMeta(game.player.x, game.player.z) : null;
      const isBayMob = isBayAreaOpenWorld();
      const wcCar = regMeta && regMeta.isWorldCity ? regMeta.carShare : null;
      const mobLbl = wcCar
        ? nearMob
          ? `🚗 [G]/[E] ENTER ${wcCar.brand}`
          : `⚡ PARKED ${wcCar.brand}`
        : isBayMob
        ? nearMob
          ? locText({ en: "🚗 [G]/[E] ENTER ZIPCAR EV", de: "🚗 [G]/[E] EINSTEIGEN", zh: "🚗 按 [G]/[E] 上车自驾" })
          : "⚡ PARKED EV"
        : nearMob
        ? locText({ en: "🚗 [G]/[E] ENTER MOBILITY", de: "🚗 [G]/[E] EINSTEIGEN", zh: "🚗 按 [G]/[E] 上车自驾" })
        : "🚗 PARKED MOBILITY";
      const pmobAlt = typeof pmob.roadWy === "number" ? pmob.roadWy : (getOpenWorldRoadElevation ? getOpenWorldRoadElevation(pmob.x, pmob.z) : 0);
      const pmobOpts = wcCar
        ? { isNear: nearMob, label: mobLbl, topCol: wcCar.topCol, wallCol: wcCar.wallCol, darkCol: wcCar.darkCol, baseY: pmobAlt }
        : { isNear: nearMob, label: mobLbl, isUS: isBayMob, baseY: pmobAlt };
      renderables.push({
        wx: pmob.x,
        wz: pmob.z - 0.3,
        z: pmob.z - 0.3,
        roadLayer: pmobAlt >= 12 ? 1 : 0,
        nativeIso: true,
        draw: () => drawIsoMobilityCar3D(ctx, pmob.x, pmob.z, pmob.axis || "x", pmob.dir || 1, pmobOpts, isoCamX, isoCamZ, time)
      });
    }

    // Render Parked PubliBike / Swiss E-Scooter on Street (when Player Hopped Off via [G] / [V])!
    if (
      !game.player.microRide &&
      game.player.parkedMicro &&
      (game.openWorldMode || game.player.parkedMicro.zoneId === game.zoneIndex) &&
      (game.player.parkedMicro.hp || 0) > 0 &&
      drawParkedMicromobility
    ) {
      const pm = game.player.parkedMicro;
      const nearPm = Math.hypot(game.player.x - pm.x, game.player.z - pm.z) <= 145;
      renderables.push({
        wx: pm.x,
        wz: pm.z - 0.4,
        z: pm.z - 0.4,
        draw: () => drawParkedMicromobility(ctx, pm, pm.x - game.camX, pm.z, nearPm, time)
      });
    }

    if (!game.player.hiddenInTram) {
      if (game.openWorldMode && game.player.inMobilityCar && drawIsoMobilityCar3D) {
        const regMeta = getOpenWorldRegionMeta ? getOpenWorldRegionMeta(game.player.x, game.player.z) : null;
        const isBayDrv = isBayAreaOpenWorld();
        const wcCar = regMeta && regMeta.isWorldCity ? regMeta.carShare : null;
        const drvLbl = wcCar
          ? `⚡ DRIVING ${wcCar.brand}  •  [G] PARK`
          : isBayDrv
          ? locText({
              en: "⚡ DRIVING ZIPCAR EV  •  [G] PARK",
              de: "⚡ ZIPCAR EV  •  [G] PARKEN",
              zh: "⚡ 自驾湾区电动车  •  [G] 停车"
            })
          : locText({
              en: "🚗 DRIVING MOBILITY  •  [G] PARK",
              de: "🚗 MOBILITY  •  [G] PARKEN",
              zh: "🚗 自驾共享汽车  •  [G] 停车"
            });
        const drvAlt = game.player.roadLayer === 1 ? (game.player.roadWy || (getOpenWorldRoadElevation ? getOpenWorldRoadElevation(game.player.x, game.player.z) : 0)) : (game.player.roadWy || 0);
        const drvOpts = wcCar
          ? { isDriving: true, label: drvLbl, topCol: wcCar.topCol, wallCol: wcCar.wallCol, darkCol: wcCar.darkCol, baseY: drvAlt }
          : { isDriving: true, label: drvLbl, isUS: isBayDrv, baseY: drvAlt };
        renderables.push({
          wx: game.player.x,
          wz: game.player.z,
          z: game.player.z,
          wy: drvAlt,
          roadLayer: game.player.roadLayer === 1 || drvAlt > 0.5 ? 1 : 0,
          isCombatActor: true,
          nativeIso: true,
          draw: () =>
            drawIsoMobilityCar3D(
              ctx,
              game.player.x,
              game.player.z,
              game.player.mobilityAxis || "x",
              game.player.facing || 1,
              drvOpts,
              isoCamX,
              isoCamZ,
              time
            )
        });
      } else {
        const pM = getActorViaductRenderMeta(
          game.player.x,
          game.player.z,
          game.player.roadLayer || 0,
          game.player.roadWy || 0,
          game.player.y || 0,
          Boolean(game.player.inFighterJet || game.player.isParagliding || game.player.isHydroflying)
        );
        renderables.push({
          wx: game.player.x,
          wz: game.player.z,
          z: game.player.z,
          wy: pM.wy,
          roadLayer: pM.roadLayer,
          isCombatActor: true,
          draw: () => {
            if ((game.player.resurrectTimer || 0) > 0 && drawResurrectionCeremony) {
              drawResurrectionCeremony(ctx, game.player, game.camX, time);
            } else if ((game.player.levelUpTimer || 0) > 0 && drawLevelUpCeremony) {
              drawLevelUpCeremony(ctx, game.player, game.camX, time);
            }
            if ((game.player.counterEmpowerTimer || 0) > 0) {
              const pSx = game.player.x - game.camX;
              const pSy = game.player.z - (game.player.y || 0);
              const auraPulse = 0.6 + 0.4 * Math.sin(time * 0.025);
              ctx.save();
              ctx.strokeStyle = `rgba(253, 224, 71, ${auraPulse})`;
              ctx.lineWidth = 3.5;
              ctx.beginPath();
              ctx.ellipse(pSx, pSy + 2, 28 + auraPulse * 5, 12 + auraPulse * 2, 0, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }
            drawFighter(ctx, game.player, game.camX, time, game.player.level);
            // Only show compact overhead status badge when the top-center HUD CC banner is NOT already displaying the exact same countdown!
            const hasHudCcBanner =
              (game.player.resurrectTimer || 0) <= 0 &&
              ((game.player.dizzyTimer || 0) > 0 ||
                (game.player.stunTimer || 0) > 0 ||
                (game.player.rootTimer || 0) > 0 ||
                (game.player.slowTimer || 0) > 0 ||
                (game.player.poisonTimer || 0) > 0);
            if (drawPlayerStatusTimerBadge && !hasHudCcBanner) {
              drawPlayerStatusTimerBadge(ctx, game.player, game.camX, time);
            }
          }
        });
      }
    }

    // Render Dash-Dodge Afterimage Ghosts & Fleeing Syndicate Vault Couriers!
    if (game.dodgeGhosts && game.dodgeGhosts.length > 0) {
      for (const g of game.dodgeGhosts) {
        renderables.push({
          wx: g.x,
          wz: g.z - 0.5,
          z: g.z - 0.5,
          wy: g.roadWy || 0,
          roadLayer: g.roadLayer || 0,
          isCombatActor: true,
          draw: () => drawDodgeGhost(g)
        });
      }
    }
    if (game.vaultCouriers && game.vaultCouriers.length > 0) {
      for (const vc of game.vaultCouriers) {
        renderables.push({
          wx: vc.x,
          wz: vc.z,
          z: vc.z,
          wy: vc.roadWy || 0,
          roadLayer: vc.roadLayer || 0,
          isCombatActor: true,
          draw: () => drawVaultCourier(vc, time)
        });
      }
    }

    // Render Active Autonomous Zürich Combat Drones Hovering Overhead!
    if (game.player.drones && game.player.drones.length > 0 && drawPlayerDrone) {
      for (const dr of game.player.drones) {
        renderables.push({
          wx: dr.x,
          wz: dr.z + 1.5,
          z: dr.z + 1.5,
          draw: () => drawPlayerDrone(ctx, dr, game.camX, time)
        });
      }
    }

    for (const tw of game.thrownWeapons) {
      const twM = getActorViaductRenderMeta(tw.x, tw.z, game.player ? game.player.roadLayer || 0 : 0, 0, tw.y || 0, true);
      renderables.push({ wx: tw.x, wz: tw.z + 1, z: tw.z + 1, wy: twM.wy, roadLayer: twM.roadLayer, isCombatActor: true, draw: () => drawWeaponSprite(ctx, tw.type, tw.x - game.camX, tw.z - tw.y, tw.angle) });
    }

    for (const orb of game.chaosOrbs) {
      const oM = getActorViaductRenderMeta(orb.x, orb.z, game.player ? game.player.roadLayer || 0 : 0, 0, orb.y || 36, true);
      renderables.push({
        wx: orb.x,
        wz: orb.z + 2,
        z: orb.z + 2,
        wy: oM.wy,
        roadLayer: oM.roadLayer,
        isCombatActor: true,
        draw: () => drawSkillProjectile(ctx, orb, game.camX, time)
      });
    }

    for (const eo of game.enemyOrbs) {
      const eoM = getActorViaductRenderMeta(eo.x, eo.z, 0, 0, eo.y || 42, true);
      renderables.push({
        wx: eo.x,
        wz: eo.z + 2,
        z: eo.z + 2,
        wy: eoM.wy,
        roadLayer: eoM.roadLayer,
        isCombatActor: true,
        draw: () => {
          const ox = eo.x - game.camX;
          const oy = eo.z - (eo.y || 42);
          ctx.save();
          ctx.translate(ox, oy);
          if (eo.dizzy) {
            // Spinning Pink-and-Gold 5-Point Concussion Dizzy Star!
            ctx.rotate(time * 0.025);
            ctx.fillStyle = "rgba(244, 114, 182, 0.45)";
            ctx.beginPath();
            ctx.arc(0, 0, 17, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fde047";
            ctx.strokeStyle = "#ec4899";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            for (let k = 0; k < 5; k++) {
              const aOuter = (k * Math.PI * 2) / 5 - Math.PI / 2;
              const aInner = aOuter + Math.PI / 5;
              if (k === 0) ctx.moveTo(Math.cos(aOuter) * 13, Math.sin(aOuter) * 13);
              else ctx.lineTo(Math.cos(aOuter) * 13, Math.sin(aOuter) * 13);
              ctx.lineTo(Math.cos(aInner) * 5.5, Math.sin(aInner) * 5.5);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else if (eo.slow) {
            // Spinning 6-Shard Crippling Frost Crystal!
            ctx.rotate(-time * 0.02);
            ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
            ctx.beginPath();
            ctx.arc(0, 0, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = "#e0f2fe";
            ctx.lineWidth = 2.6;
            for (let k = 0; k < 3; k++) {
              const a = (k * Math.PI) / 3;
              ctx.beginPath();
              ctx.moveTo(-Math.cos(a) * 12, -Math.sin(a) * 12);
              ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
              ctx.stroke();
            }
            drawRoundedBox(ctx, -5, -5, 10, 10, 3, "#38bdf8", "#ffffff", 1.2);
          } else if (eo.isTankShell) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            ctx.fillStyle = "rgba(239, 68, 68, 0.88)";
            ctx.beginPath();
            ctx.moveTo(-14, -6);
            ctx.lineTo(-34, 0);
            ctx.lineTo(-14, 6);
            ctx.closePath();
            ctx.fill();
            drawRoundedBox(ctx, -12, -5.5, 24, 11, 4, "#fb923c", "#090d16", 1.8);
            drawRect(ctx, 8, -4, 7, 8, "#fef08a");
          } else if (eo.isTurretBolt) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            drawRoundedBox(ctx, -16, -3, 32, 6, 2, "#ef4444", "#fef08a", 1.2);
          } else if (eo.isAxe) {
            // Spinning Axe Gang Silver Hatchet!
            ctx.rotate(time * 0.045 * Math.sign(eo.vx || 1));
            drawRoundedBox(ctx, -3, -15, 6, 28, 2, "#92400e", "#090d16", 1.6);
            ctx.fillStyle = "#e2e8f0";
            ctx.strokeStyle = "#090d16";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(2, -15);
            ctx.lineTo(16, -18);
            ctx.quadraticCurveTo(20, -9, 15, -1);
            ctx.lineTo(2, -4);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else if (eo.isBullet) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            drawRoundedBox(ctx, -14, -2.5, 24, 5, 2, "#fde047", "#f97316", 1.2);
            drawRect(ctx, 4, -1.5, 7, 3, "#ffffff");
          } else if (eo.isHadou) {
            // Iconic Two-Handed Blue-White Energy Fireball Wave!
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            const pulse = 1 + Math.sin(time * 0.03) * 0.12;
            ctx.fillStyle = "rgba(56, 189, 248, 0.32)";
            ctx.beginPath();
            ctx.moveTo(-36, -12);
            ctx.quadraticCurveTo(-18, 0, -36, 12);
            ctx.lineTo(6, 16 * pulse);
            ctx.arc(6, 0, 16 * pulse, Math.PI / 2, -Math.PI / 2, true);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = "rgba(14, 165, 233, 0.78)";
            ctx.beginPath();
            ctx.ellipse(2, 0, 16 * pulse, 13 * pulse, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#e0f2fe";
            ctx.beginPath();
            ctx.ellipse(6, 0, 10 * pulse, 8 * pulse, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(8, 0, 5.5 * pulse, 0, Math.PI * 2);
            ctx.fill();
          } else if (eo.isSonicBlade) {
            // Spinning Horizontal Golden Sonic Crescent Boomerang!
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            const wobble = Math.cos(time * 0.045) * 0.22;
            ctx.scale(1, 0.56 + Math.abs(wobble));
            ctx.fillStyle = "rgba(250, 204, 21, 0.45)";
            ctx.beginPath();
            ctx.arc(0, 0, 22, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#fde047";
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(-4, 0, 20, -1.15, 1.15);
            ctx.quadraticCurveTo(6, 0, -4 + Math.cos(-1.15) * 20, Math.sin(-1.15) * 20);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else if (eo.isKiai) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            ctx.strokeStyle = "#fde047";
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(-4, 0, 18, -0.95, 0.95);
            ctx.stroke();
            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(-2, 0, 14, -0.8, 0.8);
            ctx.stroke();
          } else if (eo.isDroneLaser) {
            const eDir = Math.sign(eo.vx || 1);
            ctx.scale(eDir, 1);
            drawRoundedBox(ctx, -18, -3.5, 34, 7, 3, eo.color || "#38bdf8", "#ffffff", 1.4);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, 16, 0, Math.PI * 2);
            ctx.fillStyle = eo.stun ? "rgba(96, 165, 250, 0.72)" : "rgba(239, 68, 68, 0.8)";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(0, 0, 9, 0, Math.PI * 2);
            ctx.fillStyle = eo.color || "#facc15";
            ctx.fill();
          }
          ctx.restore();
        }
      });
    }

    if (useTrueIso && getIsoDepth) {
      const entityScale = useOpenWorld ? 0.68 : useTrueIso ? 0.84 : 1.0;
      const sortIsoList = (list) => {
        list.sort((a, b) => {
          const dA = getIsoDepth(typeof a.wx === "number" ? a.wx : game.camX + 640, typeof a.wz === "number" ? a.wz : a.z);
          const dB = getIsoDepth(typeof b.wx === "number" ? b.wx : game.camX + 640, typeof b.wz === "number" ? b.wz : b.z);
          return dA - dB;
        });
      };
      const drawIsoList = (list) => {
        for (const r of list) {
          if (r.nativeIso) {
            r.draw();
          } else {
            const rWx = typeof r.wx === "number" ? r.wx : game.camX + 640;
            const rWz = typeof r.wz === "number" ? r.wz : r.z;
            const rWy = typeof r.wy === "number" ? r.wy : 0;
            const pt = projectIso(rWx, rWz, rWy, isoCamX, isoCamZ);
            ctx.save();
            ctx.translate(pt.sx, pt.sy);
            if (entityScale !== 1) ctx.scale(entityScale, entityScale);
            ctx.translate(-(rWx - game.camX), -rWz);
            r.draw();
            ctx.restore();
          }
        }
      };
      if (useOpenWorld && renderOpenWorldLayeredRenderables) {
        // Unified 3D Depth-Sorted Open-World Layered Renderer:
        // Elevates highway decks cleanly OVER ground-layer entities inside the same viaduct cell while sorting
        // against adjacent city blocks & supertall landmarks so North/East highways NEVER chop off skyscrapers!
        renderOpenWorldLayeredRenderables(ctx, ZONES, renderables, sortIsoList, drawIsoList, isoCamX, isoCamZ, time);
      } else if (useOpenWorld && drawOpenWorldViaductDecks) {
        // True 2-Layer Render Order:
        //   Layer 0 (Ground): Buildings, trees, SBB trains, pedestrians & hero walking UNDERNEATH the high bridge!
        //   Viaduct Deck: 44px Elevated Concrete High-Bridge Decks (高架桥) drawn cleanly OVER ground-layer entities!
        //   Layer 1 (Upper): Elevated cars, highway gantries & hero/Mobility car driving ON TOP of the high bridge!
        const groundItems = [];
        const upperItems = [];
        for (const r of renderables) {
          if (r.roadLayer === 1) upperItems.push(r);
          else groundItems.push(r);
        }
        sortIsoList(groundItems);
        drawIsoList(groundItems);
        drawOpenWorldViaductDecks(ctx, ZONES, isoCamX, isoCamZ, time);
        sortIsoList(upperItems);
        drawIsoList(upperItems);
      } else {
        sortIsoList(renderables);
        drawIsoList(renderables);
      }
      if (useOpenWorld && game.openWorldRegaFlight && drawIsoRegaHelicopter3D) {
        const rf = game.openWorldRegaFlight;
        drawIsoRegaHelicopter3D(ctx, rf.x, rf.z, rf.altY || 0, rf.headingX, rf.headingZ, { isNight: game.isNight }, isoCamX, isoCamZ, time);
      }
      if (useOpenWorld && game.openWorldRailTrip && drawOpenWorldTram3D && (game.openWorldRailTrip.worldMapAlpha || 0) < 0.98) {
        drawOpenWorldTram3D(ctx, game.openWorldRailTrip.trainObj, isoCamX, isoCamZ, time, true);
      }
      if (useOpenWorld && game.openWorldAirFlight && drawIsoFlyingAirliner3D && (game.openWorldAirFlight.worldMapAlpha || 0) < 0.98) {
        const af = game.openWorldAirFlight;
        drawIsoFlyingAirliner3D(
          ctx,
          af.x,
          af.z,
          af.altY || 0,
          {
            airlineKey: af.airlineKey,
            destCountry: af.toGeo && af.toGeo.country,
            facing: af.facing || 1,
            pitch: af.pitch || 0,
            engineThrust: Boolean(af.engineThrust),
            touchdownFlash: af.touchdownFlash || 0
          },
          isoCamX,
          isoCamZ,
          time
        );
      }
      if (!useOpenWorld && drawTrueIsoForegroundFrame) {
        drawTrueIsoForegroundFrame(ctx, zone, game.player, isoCamX, isoCamZ, time);
      }
    } else {
      renderables.sort((a, b) => a.z - b.z);
      for (const r of renderables) r.draw();
    }

    // Draw Spell Beams (projected onto true 45° isometric targets!)
    for (const bm of game.spellBeams) {
      let bx1 = bm.x1 - game.camX;
      let by1 = bm.y1;
      let bx2 = bm.x2 - game.camX;
      let by2 = bm.y2;
      if (useTrueIso) {
        const minBZ = getWorldMinZ();
        const maxBZ = getWorldMaxZ();
        const p1 = projectIso(bm.x1, Math.max(minBZ, Math.min(maxBZ, bm.y1 + 42)), bm.y1 < 120 ? 220 : 42, isoCamX, isoCamZ);
        const p2 = projectIso(bm.x2, Math.max(minBZ, Math.min(maxBZ, bm.y2 + 42)), 42, isoCamX, isoCamZ);
        bx1 = p1.sx;
        by1 = p1.sy;
        bx2 = p2.sx;
        by2 = p2.sy;
      }
      ctx.save();
      if (bm.isTacticLink) {
        // Subtle, non-intrusive translucent tactical pulse arc for Scene Leader squad orders (zero laser clutter!)
        ctx.globalAlpha = Math.max(0.08, Math.min(0.36, ((bm.timer || 8) / 14) * 0.36));
        ctx.strokeStyle = bm.color;
        ctx.lineWidth = 1.6;
        if (ctx.setLineDash) ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(bx1, by1);
        ctx.quadraticCurveTo((bx1 + bx2) / 2, (by1 + by2) / 2 - 16, bx2, by2);
        ctx.stroke();
      } else {
        ctx.strokeStyle = bm.color;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(bx1, by1);
        ctx.lineTo((bx1 + bx2) / 2, (by1 + by2) / 2 - 12);
        ctx.lineTo(bx2, by2);
        ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.restore();
    }

    for (const pt of game.particles) {
      const ratio = pt.maxTimer ? Math.max(0, Math.min(1, pt.timer / pt.maxTimer)) : 1;
      if (pt.kind === "dust") {
        ctx.save();
        ctx.globalAlpha = ratio * 0.62;
        ctx.fillStyle = pt.color || "rgba(226, 232, 240, 0.72)";
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size || 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (pt.kind === "star") {
        ctx.save();
        ctx.globalAlpha = Math.min(1, ratio * 1.2);
        ctx.translate(pt.x, pt.y);
        ctx.rotate((pt.angle || 0) + (1 - ratio) * 0.35);
        const rO = (pt.size || 22) * (0.65 + (1 - ratio) * 0.55);
        ctx.fillStyle = pt.color || "#fde047";
        ctx.beginPath();
        for (let k = 0; k < 16; k++) {
          const a = (k * Math.PI) / 8;
          const r = k % 2 === 0 ? (k % 4 === 0 ? rO : rO * 0.62) : rO * 0.22;
          if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(0, 0, rO * 0.26, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (pt.kind === "ring") {
        ctx.save();
        ctx.globalAlpha = ratio * 0.85;
        ctx.strokeStyle = pt.color || "#fde047";
        ctx.lineWidth = Math.max(1.2, 4.2 * ratio);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, (pt.size || 32) * (0.28 + (1 - ratio) * 0.82), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (pt.kind === "streak") {
        ctx.save();
        ctx.globalAlpha = Math.min(1, ratio * 1.15);
        ctx.strokeStyle = pt.color || "#fef08a";
        ctx.lineWidth = Math.max(1.2, (pt.size || 2.6) * ratio);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x - pt.vx * 2.4, pt.y - pt.vy * 2.4);
        ctx.stroke();
        ctx.restore();
      } else {
        drawRoundedBox(ctx, pt.x - 3, pt.y - 3, 7, 7, 2, pt.color);
      }
    }
    drawSpeechBubbles();
    if (isScenicZoomed) {
      ctx.restore();
    }
    // Full-Viewport Day/Sunset/Night Atmospheric Lighting & Weather (drawn cleanly OUTSIDE zoom transform so edges NEVER clip at 0.42x–1.85x!)
    if (drawWorldAtmosphereAndWeather) {
      drawWorldAtmosphereAndWeather(ctx, zone, game.camX, game, time);
    }
    for (const ft of game.floatTexts) drawCrispText(ctx, ft.text, ft.x, ft.y, { size: 20, align: "center", color: ft.color });

    ctx.restore();
    if (game.openWorldRailTrip) {
      const rt = game.openWorldRailTrip;
      if ((rt.worldMapAlpha || 0) > 0.01 && drawOpenWorldGlobalRailMap) {
        drawOpenWorldGlobalRailMap(ctx, rt, ZONES, time);
      }
      if ((rt.worldMapAlpha || 0) < 0.05) {
        const rA = Math.max(0, Math.min(1, 1 - (rt.worldMapAlpha || 0) * 20));
        ctx.save();
        ctx.globalAlpha = rA;
        const fromG = rt.fromGeo || { name: "" };
        const toG = rt.toGeo || { name: "" };
        const leadIcon = rt.isCoachTrip ? "🚌" : "🚄";
        const arrLabel = rt.isCoachTrip ? "TERMINAL" : "STATION";
        const rBanner =
          rt.phase === "depart"
            ? `${leadIcon} ${rt.lineBadge} DEPARTING ${fromG.name}  ➔  ${toG.name}  •  [SPACE] FAST ARRIVE`
            : `🏁 ${rt.lineBadge} ARRIVING AT ${toG.name}${/STATION|TERMINAL|站|新区|公园/i.test(toG.name) ? "" : " " + arrLabel}!`;
        const bw = Math.min(1060, Math.max(540, rBanner.length * 8.4 + 44));
        drawRoundedBox(ctx, (VIEW_W - bw) * 0.5, 18, bw, 40, 10, "rgba(9, 13, 22, 0.88)", rt.phase === "depart" ? (rt.isCoachTrip ? "#ea580c" : "#ef4444") : "#4ade80", 2.2);
        drawCrispText(ctx, rBanner, VIEW_W * 0.5, 43, { size: 14, align: "center", color: "#fde047", outline: null, maxWidth: bw - 28 });
        ctx.restore();
      }
    } else if (game.openWorldAirFlight) {
      const af = game.openWorldAirFlight;
      if ((af.worldMapAlpha || 0) > 0.01 && drawOpenWorldGlobalFlightMap) {
        drawOpenWorldGlobalFlightMap(ctx, af, ZONES, time);
      }
      if ((af.worldMapAlpha || 0) < 0.05) {
        const fA = Math.max(0, Math.min(1, 1 - (af.worldMapAlpha || 0) * 20));
        ctx.save();
        ctx.globalAlpha = fA;
        const fromG = af.fromGeo || { iata: "DEP", name: "" };
        const toG = af.toGeo || { iata: "ARR", name: "" };
        const bannerTxt =
          af.phase === "takeoff"
            ? `🛫 ${af.flightNo} DEPARTING ${fromG.iata} (${fromG.name})  ➔  ${toG.iata} (${toG.name})  •  [SPACE] FAST LAND`
            : af.touchdownPlayed
            ? `🛬 TOUCHDOWN AT ${toG.iata} (${toG.name})!  •  TAXIING TO TERMINAL`
            : `🛬 FINAL APPROACH INTO ${toG.iata} (${toG.name})  •  [SPACE] FAST LAND`;
        const bw = Math.min(1060, Math.max(540, bannerTxt.length * 8.4 + 44));
        drawRoundedBox(ctx, (VIEW_W - bw) * 0.5, 18, bw, 40, 10, "rgba(9, 13, 22, 0.88)", af.phase === "takeoff" ? "#38bdf8" : "#4ade80", 2.2);
        drawCrispText(ctx, bannerTxt, VIEW_W * 0.5, 43, { size: 14, align: "center", color: "#fde047", outline: null, maxWidth: bw - 28 });
        ctx.restore();
      }
    } else {
      if (
        isScenicZoomed &&
        camZoom < 0.96 &&
        (game.openWorldRegaFlight || (game.openWorldExpressRide && game.openWorldExpressRide.isScenicLongRail))
      ) {
        drawScenicRailCinemaOverlay(time, camZoom);
      }
      if (game.mode === "street" && drawMissionWaypointArrow) {
        const wp = computeActiveMissionWaypoint();
        if (wp) drawMissionWaypointArrow(ctx, wp, game.camX, time);
      }
      drawHUD();
      if (game.activeSkiLiftRide) {
        const lr = game.activeSkiLiftRide;
        const curAlt = Math.round(lr.altStart + (lr.altEnd - lr.altStart) * (lr.progress || 0));
        const bTxt =
          lr.kind === "gondola"
            ? `${lr.isTahoe ? "🚡 HEAVENLY / PALISADES TAHOE GONDOLA" : "🚡 TITLIS ROTAIR 360° GONDOLA"}  •  ALTITUDE ${curAlt.toLocaleString()} m  •  [SPACE] FAST ARRIVE`
            : `${lr.isTahoe ? "🪑 KT-22 SIERRA EXPRESS SKI LIFT" : "🪑 ICE FLYER 4-SEAT SKI LIFT"}  •  ALTITUDE ${curAlt.toLocaleString()} m  •  [SPACE] HOP OFF ONTO PISTE`;
        const bw = Math.min(960, Math.max(540, bTxt.length * 7.8 + 40));
        ctx.save();
        drawRoundedBox(ctx, (VIEW_W - bw) * 0.5, 62, bw, 36, 9, "rgba(9, 13, 22, 0.90)", lr.kind === "gondola" ? (lr.isTahoe ? "#1d4ed8" : "#dc2626") : "#facc15", 2.2);
        drawCrispText(ctx, bTxt, VIEW_W * 0.5, 85, { size: 13.5, align: "center", color: "#fef08a", outline: null });
        ctx.restore();
      }
    }
    if ((game.perfectDodgeFlash || 0) > 0) {
      const pfAlpha = Math.min(0.28, (game.perfectDodgeFlash / 26) * 0.26);
      ctx.save();
      const pfGrad = ctx.createRadialGradient(VIEW_W * 0.5, VIEW_H * 0.5, VIEW_H * 0.28, VIEW_W * 0.5, VIEW_H * 0.5, VIEW_W * 0.62);
      pfGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
      pfGrad.addColorStop(1, `rgba(56, 189, 248, ${pfAlpha})`);
      ctx.fillStyle = pfGrad;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      ctx.restore();
    }

    if ((game.player.resurrectTimer || 0) > 0 && drawResurrectionOverlayBanner) {
      drawResurrectionOverlayBanner(ctx, game.player, time);
    }

    if (game.transitionAlpha > 0) {
      ctx.fillStyle = `rgba(5, 7, 12, ${game.transitionAlpha})`;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      if (game.sceneTransition) {
        drawSceneTransitionCard(ctx, game.sceneTransition, time);
      }
    }
  }

  function drawStatsOverlay(time) {
    drawStreetScene(time);
    ctx.fillStyle = "rgba(9, 13, 22, 0.92)";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    drawRoundedBox(ctx, 64, 38, VIEW_W - 128, VIEW_H - 76, 16, "#0f172a", "#fde047", 3);
    if (drawGlobalCityLogo) drawGlobalCityLogo(ctx, 94, 58, 48, time);
    else drawSwissFlag(ctx, 96, 62, 42);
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
      [
        t("hudHp"),
        p.inRobot
          ? `${p.hp}/${p.maxHp} (🤖 ${p.robotHp}/${p.robotMaxHp})`
          : p.microRide && (p.microHp || 0) > 0
          ? `${p.hp}/${p.maxHp} (${p.microRide === "publibike" ? "🚲" : "🛴"} ${p.microHp}/${p.microMaxHp})`
          : `${p.hp} / ${p.maxHp}`
      ],
      [t("hudMp"), `${p.mp} / ${p.maxMp}`],
      [t("hudWallet"), fmtCash(p.chf, ZONES[game.zoneIndex], { showCents: true })],
      [
        "SWISS WATCH [Y]",
        getEquippedWatchSpec(p)
          ? `${getEquippedWatchSpec(p).shortName} (+${Math.round(getEquippedWatchSpec(p).speedBonus * 100)}% SPD)`
          : p.ownedWatches && p.ownedWatches.length > 0
          ? "OFF [PRESS Y]"
          : "-"
      ],
      [
        "WORLD MISSIONS [C]",
        `${getCompletedCountryMissionsCount ? getCompletedCountryMissionsCount(game.story) : 0} / ${COUNTRY_MISSIONS ? COUNTRY_MISSIONS.length : 27} (🇨🇭 ${game.completedCantons.size}/26)`
      ],
      ["APAC", `${game.story.apacCleared.size} / 2`]
    ];

    statsList.forEach(([label, val], idx) => {
      const sy = 142 + idx * 39;
      drawCrispText(ctx, label, 102, sy, { size: 16.5, color: "#cbd5e1" });
      drawCrispText(ctx, String(val), 495, sy, { size: 16.5, align: "right", color: "#4ade80", family: FONT_MONO });
    });

    drawCrispText(ctx, skillStr, VIEW_W / 2, 526, { size: 14.5, align: "center", color: "#fde047" });

    drawRoundedBox(ctx, 96, 548, VIEW_W - 192, 42, 8, "#162033", "#38bdf8", 1.6);
    drawCrispText(ctx, t("statsShortcutsGuide"), VIEW_W / 2, 574, {
      size: 13.5,
      align: "center",
      color: "#7dd3fc",
      outline: null
    });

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
    const holOn = Boolean(isHolidayMode && isHolidayMode());
    const grad = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    grad.addColorStop(0, holOn ? "#071024" : "#090d16");
    grad.addColorStop(0.55, holOn ? "#7f1d1d" : "#991b1b");
    grad.addColorStop(1, holOn ? "#064e3b" : "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    if (holOn) {
      // Sparkling New Year 2027 Fireworks, Winter Snowfall & Overhead Christmas Garland!
      if (drawHolidayFireworks) drawHolidayFireworks(ctx, VIEW_W, 250, time, 0.9);
      ctx.save();
      for (let i = 0; i < 48; i++) {
        const sx = ((i * 97 + Math.sin(time * 0.002 + i) * 26 + 5000) % (VIEW_W + 40)) - 20;
        const sy = ((i * 63 + Math.floor(time * (0.055 + (i % 3) * 0.025))) % (VIEW_H + 30)) - 15;
        ctx.fillStyle = i % 4 === 0 ? "rgba(254, 240, 138, 0.78)" : "rgba(255, 255, 255, 0.78)";
        ctx.beginPath();
        ctx.arc(sx, sy, i % 3 === 0 ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      if (drawHolidayGarland) drawHolidayGarland(ctx, VIEW_W, 4, time);
    }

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

    if (drawGlobalCityLogo) drawGlobalCityLogo(ctx, 68, 36, 74, time);
    else drawSwissFlag(ctx, 74, 42, 64);
    drawCrispText(ctx, t("gameTitle"), 156, 90, { size: 44, color: "#fde047", outlineWidth: 7 });
    drawRoundedBox(ctx, 796, 56, 122, 34, 8, "#14532d", "#4ade80", 2);
    drawCrispText(ctx, `v${window.ZCR.GAME_VERSION || "1.0.0"}`, 857, 79, {
      size: 15,
      align: "center",
      family: FONT_MONO,
      color: "#86efac",
      outline: null
    });
    drawCrispText(ctx, t("gameSub"), 156, 126, { size: 20, color: "#ffffff", outlineWidth: 4 });

    if (holOn) {
      drawRoundedBox(ctx, 315, 136, 650, 32, 10, "rgba(20, 83, 45, 0.92)", "#fde047", 2);
      drawCrispText(ctx, t("holidayGreeting"), 640, 158, {
        size: 15.5,
        align: "center",
        color: "#fde047",
        outline: null
      });
    }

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

    if (holOn && drawHolidayTree) {
      drawHolidayTree(ctx, 1188, 508, 0.96, time);
    }

    // Live Showcase Cycling Through All 16 Mythic Heroes on Title Screen!
    const showcaseHero = MYTHIC_HEROES[Math.floor(time / 1800) % MYTHIC_HEROES.length];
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

    // Always-visible Start Button with smooth golden glow pulse (never vanishes!)
    const startGlow = 0.5 + 0.5 * Math.sin(time * 0.007);
    drawRoundedBox(
      ctx,
      210,
      568,
      860,
      62,
      14,
      startGlow > 0.5 ? "#16a34a" : "#15803d",
      startGlow > 0.5 ? "#fde047" : "#ffffff",
      3 + startGlow * 1.5
    );
    drawCrispText(ctx, t("titleStartBtn"), 640, 607, {
      size: 21,
      align: "center",
      color: "#ffffff"
    });
  }

  function drawVictoryScreen(time) {
    drawStreetScene(time);
    ctx.fillStyle = "rgba(9, 13, 22, 0.9)";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    if (isHolidayMode && isHolidayMode() && drawHolidayFireworks) {
      drawHolidayFireworks(ctx, VIEW_W, 320, time, 1.0);
    }

    drawRoundedBox(ctx, 110, 66, VIEW_W - 220, 588, 18, "#0f172a", (game.rpg && game.rpg.ending && game.rpg.ending.color) || "#fde047", 4);
    const p = game.player;
    if (drawGlobalCityLogo) {
      drawGlobalCityLogo(ctx, 604, 90, 70, time);
    } else if (p && p.cantonCode && drawCantonFlag) {
      drawCantonFlag(ctx, p.cantonCode, 566, 96, 56);
      drawSwissFlag(ctx, 646, 96, 56);
    } else {
      drawSwissFlag(ctx, 608, 96, 60);
    }
    const endingObj =
      game.rpg && game.rpg.ending
        ? game.rpg.ending
        : game.rpg && window.ZCR && window.ZCR.computeBranchingEnding
        ? window.ZCR.computeBranchingEnding(game.rpg, p)
        : null;
    drawCrispText(ctx, endingObj ? `${endingObj.badge}: ${locText(endingObj.title)}` : t("victoryTitle"), 640, 198, {
      size: 27,
      align: "center",
      color: (endingObj && endingObj.color) || "#fde047"
    });
    if (isHolidayMode && isHolidayMode()) {
      drawCrispText(ctx, t("holidayGreeting"), 640, 236, {
        size: 16.5,
        align: "center",
        color: "#4ade80"
      });
    }

    if (endingObj) {
      const epi = locText(endingObj.epilogue);
      drawCrispText(ctx, epi.slice(0, 74), 640, 286, { size: 16.5, align: "center", color: "#f8fafc", outline: null });
      if (epi.length > 74) {
        drawCrispText(ctx, epi.slice(74, 154), 640, 314, { size: 16.5, align: "center", color: "#f8fafc", outline: null });
      }
      if (epi.length > 154) {
        drawCrispText(ctx, epi.slice(154), 640, 342, { size: 16.5, align: "center", color: "#f8fafc", outline: null });
      }
      drawRoundedBox(ctx, 180, 376, VIEW_W - 360, 132, 12, "#162033", "#38bdf8", 2);
      drawCrispText(
        ctx,
        `${p.heroNameObj ? locText(p.heroNameObj) : p.name} (${p.cantonCode || "ZH"}) • LV.${p.level} • 📍 ${game.rpg.homeStation || "Switzerland"}`,
        640,
        412,
        { size: 17, align: "center", color: "#fde047", outline: null }
      );
      drawCrispText(
        ctx,
        `🇨🇭 Trust: ${game.rpg.trust}  •  🤝 Civic Rep: ${game.rpg.civic}  •  🚨 Heat: ${game.rpg.heat}`,
        640,
        452,
        { size: 16, align: "center", family: FONT_MONO, color: "#93c5fd", outline: null }
      );
      drawCrispText(
        ctx,
        `Story Missions: ✓ ${game.rpg.succeededCount} Won • ✗ ${game.rpg.failedCount} Failed  •  World: ${getCompletedCountryMissionsCount ? getCompletedCountryMissionsCount(game.story) : 0}/${COUNTRY_MISSIONS ? COUNTRY_MISSIONS.length : 27}  •  Wealth: ${fmtCash(p.chf, ZONES[game.zoneIndex])}`,
        640,
        488,
        { size: 14.5, align: "center", family: FONT_MONO, color: "#86efac", outline: null }
      );
    } else {
      const lines = [
        `${p.heroNameObj ? locText(p.heroNameObj) : p.name}  •  LV.${p.level}`,
        `${Array.from(game.visitedCities).join(" • ")}`
      ];
      lines.forEach((l, i) => {
        drawCrispText(ctx, l, 640, 310 + i * 48, { size: 20, weight: "600", align: "center", color: "#f8fafc" });
      });
    }

    drawCrispText(ctx, "[J / ENTER] Continue Exploring   •   [R] New Canton Story", 640, 588, {
      size: 18,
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
      delete justPressed["KeyM"];
    }
    if (game.mode === "street") {
      if (justPressed["Equal"] || justPressed["NumpadAdd"]) {
        adjustUserZoom(1.18, false, true);
        delete justPressed["Equal"];
        delete justPressed["NumpadAdd"];
      } else if (justPressed["Minus"] || justPressed["NumpadSubtract"]) {
        adjustUserZoom(1 / 1.18, false, true);
        delete justPressed["Minus"];
        delete justPressed["NumpadSubtract"];
      }
    }

    // Freeze-frame hitstop with arcade input buffering (preserves justPressed for the next active frame!)
    if (game.mode === "street" && game.hitstopTimer > 0) {
      if (game.shakeTimer > 0) game.shakeTimer--;
      game.hitstopTimer--;
      return;
    }

    // Tick Hero Level-Up Celebration Timer Across Street / Shop / Dialogue + Trigger Pending Street Pillar on Return!
    if (game.player) {
      if (game.mode === "street" && game.player.levelUpPendingStreetBurst) {
        game.player.levelUpPendingStreetBurst = false;
        game.player.levelUpMaxTimer = Math.max(game.player.levelUpMaxTimer || 210, 150);
        game.player.levelUpTimer = Math.max(game.player.levelUpTimer || 0, 150);
        game.shakeTimer = Math.max(game.shakeTimer || 0, 10);
        game.shakeMag = Math.max(game.shakeMag || 0, 4.5);
        game.groundWaves.push({ x: game.player.x, z: game.player.z, radius: 18, maxRadius: 175, life: 22, maxLife: 22, isPlayerWave: true });
        addHitSparks(game.player.x - game.camX, game.player.z - game.player.y - 44, "#fde047", 18);
      }
      if ((game.player.levelUpTimer || 0) > 0 && ["street", "portal_anim", "shop", "dialogue", "dossier"].includes(game.mode)) {
        game.player.levelUpTimer--;
        if (game.mode === "street" && game.player.levelUpTimer > 45 && game.player.levelUpTimer % 12 === 0) {
          addHitSparks(game.player.x - game.camX, game.player.z - game.player.y - 52, "#fde047", 3);
        }
      }
    }

    if (game.mode === "title") {
      if (justPressed["KeyL"]) {
        cycleLang();
        audio.sfxCursor();
      } else if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
        openCitySelectNewGame();
      }
    } else if (game.mode === "city_select") {
      updateCitySelect();
    } else if (game.mode === "hero_select") {
      updateHeroSelect();
    } else if (game.mode === "dialogue") {
      updateDialogueMode();
    } else if (game.mode === "game_over") {
      if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyR"] || justPressed["KeyJ"] || justPressed["KeyZ"]) {
        openCitySelectNewGame();
      }
    } else if (game.mode === "altar_revive") {
      updateAltarRevive();
    } else if (game.mode === "dossier") {
      if (game.rpg && window.ZCR && window.ZCR.drawStoryAndCareerBoard) {
        if (justPressed["Digit1"]) {
          game.rpg.boardTab = 0;
          audio.sfxCursor();
        } else if (justPressed["Digit2"]) {
          game.rpg.boardTab = 1;
          audio.sfxCursor();
        } else if (justPressed["KeyB"] || justPressed["KeyN"] || justPressed["Escape"]) {
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
        } else if (justPressed["Enter"] || justPressed["Space"]) {
          // Quick-accept first available story mission on Tab 0!
          if (game.rpg.boardTab === 0 && !game.rpg.activeContract && game.rpg.availableMissionIds.length > 0) {
            acceptRpgStoryMission(game.rpg.availableMissionIds[0]);
          }
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
        }
      } else {
        const entries = getGuideEntries ? getGuideEntries(game.story, game.zoneIndex) : [];
        if (entries.length > 0 && (justPressed["ArrowUp"] || justPressed["KeyW"])) {
          game.story.guideSelectedIndex = ((game.story.guideSelectedIndex || 0) - 1 + entries.length) % entries.length;
          audio.sfxCursor();
        } else if (entries.length > 0 && (justPressed["ArrowDown"] || justPressed["KeyS"])) {
          game.story.guideSelectedIndex = ((game.story.guideSelectedIndex || 0) + 1) % entries.length;
          audio.sfxCursor();
        } else if (entries.length > 0 && justPressed["KeyT"]) {
          const sel = entries[Math.max(0, Math.min(entries.length - 1, game.story.guideSelectedIndex || 0))];
          game.story.trackedMissionId = sel.id;
          audio.sfxMissionComplete();
        } else if (
          justPressed["Enter"] ||
          justPressed["Space"] ||
          justPressed["KeyB"] ||
          justPressed["KeyN"] ||
          justPressed["KeyJ"] ||
          justPressed["KeyE"] ||
          justPressed["Escape"]
        ) {
          game.mode = "street";
          syncHeaderButtonStates();
          audio.sfxCursor();
        }
      }
    } else if (game.mode === "street") {
      updateStreet();
    } else if (game.mode === "portal_anim") {
      updatePortalAnim();
    } else if (game.mode === "scene_transition") {
      updateSceneTransition();
    } else if (game.mode === "shop") {
      updateShop();
    } else if (game.mode === "transit_menu") {
      updateTransitMenu();
    } else if (game.mode === "transit_ride") {
      updateTransitRide();
    } else if (game.mode === "elevator_ride") {
      updateElevatorRide();
    } else if (game.mode === "cantons") {
      if (
        justPressed["KeyC"] ||
        justPressed["Escape"] ||
        justPressed["Enter"] ||
        justPressed["Space"] ||
        justPressed["KeyK"] ||
        justPressed["KeyX"]
      ) {
        game.mode = "street";
        syncHeaderButtonStates();
        audio.sfxCursor();
      }
    } else if (game.mode === "stats") {
      if (justPressed["Tab"] || justPressed["KeyI"] || justPressed["Escape"] || justPressed["KeyK"] || justPressed["KeyX"]) {
        game.mode = "street";
        syncHeaderButtonStates();
        audio.sfxCursor();
      }
    } else if (game.mode === "victory") {
      if (justPressed["Enter"] || justPressed["Space"] || justPressed["KeyJ"]) {
        game.mode = "street";
        audio.playMusic(getZoneLocalMusic(ZONES[game.zoneIndex]));
      } else if (justPressed["KeyR"]) {
        openCitySelectNewGame();
      }
    }

    for (const k in justPressed) delete justPressed[k];
  }

  function render(now) {
    // Keep exact Retina transform without calling getBoundingClientRect() on every frame (eliminates 60Hz forced browser layout reflows!)
    ctx.setTransform(canvas.width / VIEW_W, 0, 0, canvas.height / VIEW_H, 0, 0);
    ctx.clearRect(0, 0, VIEW_W, VIEW_H);
    if (ThreeEngine && !isThree3DActive()) ThreeEngine.setVisible(false);

    if (game.mode === "title") drawTitleScreen(now);
    else if (game.mode === "city_select") drawCitySelectScreen(ctx, game.citySelectIndex, now);
    else if (game.mode === "hero_select") drawHeroSelectScreen(ctx, game.heroSelectIndex, now);
    else if (game.mode === "dialogue" && window.ZCR && window.ZCR.drawDialogueModal) {
      drawStreetScene(now);
      window.ZCR.drawDialogueModal(ctx, game.rpg, game.player, now);
    } else if (game.mode === "game_over") {
      drawStreetScene(now);
      drawGameOverScreen(ctx, game.player, game.gameOverInfo, now);
    } else if (game.mode === "altar_revive") {
      drawStreetScene(now);
      drawAltarReviveScreen(ctx, game.player, game.altarState, now);
    } else if (game.mode === "dossier") {
      drawStreetScene(now);
      if (game.rpg && window.ZCR && window.ZCR.drawStoryAndCareerBoard) {
        window.ZCR.drawStoryAndCareerBoard(ctx, game.rpg, game.player, game, now);
      } else {
        drawMissionDossierModal(ctx, game.story, game.player, game.caughtAirports, game.zoneIndex);
      }
    } else if (game.mode === "street" || game.mode === "portal_anim" || game.mode === "scene_transition") drawStreetScene(now);
    else if (game.mode === "shop") {
      if (isThree3DActive() && ThreeEngine) ThreeEngine.renderFrame(game, ZONES, now);
      drawShopInterior(ctx, SHOPS[game.shopState.shopId], game.shopState, game.player, now, ZONES[game.zoneIndex]);
    }
    else if (game.mode === "transit_menu") {
      drawStreetScene(now);
      drawTransitMenu(ctx, game.transitState, game.zoneIndex, game.player, game.caughtAirports);
    } else if (game.mode === "transit_ride") {
      drawTransitRideScene(ctx, game.transitRide, now);
    } else if (game.mode === "elevator_ride") {
      drawElevatorRideScene(ctx, game.elevatorRide, now);
    } else if (game.mode === "cantons") {
      drawStreetScene(now);
      drawCantonsModal(ctx, game.completedCantons, ZONES[game.zoneIndex], now, game.story);
    } else if (game.mode === "stats") {
      drawStatsOverlay(now);
    } else if (game.mode === "victory") {
      drawVictoryScreen(now);
    }
  }

  function loop(now) {
    requestAnimationFrame(loop);
    try {
      const delta = Math.min(60, Math.max(0, now - lastStep));
      lastStep = now;
      accumulator += delta;
      let steps = 0;
      while (accumulator >= STEP_MS && steps < 3) {
        tick();
        accumulator -= STEP_MS;
        steps++;
      }
      if (steps >= 3) accumulator = 0;
      render(now);
    } catch (err) {
      console.error("[Global City Ransom] Loop recovered from frame error:", err);
      accumulator = 0;
      for (const k in justPressed) delete justPressed[k];
      if (game.mode === "portal_anim") {
        game.portalAnim = null;
        game.mode = "street";
        if (game.player) {
          game.player.onLadder = false;
          game.player.activeLadder = null;
          game.player._portalAlpha = 1;
          game.player._forcePortalWalk = false;
          game.player.scale = 1;
          game.player.state = "idle";
        }
      }
      try {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
      } catch (_) {}
    }
  }

  function computeActiveMissionWaypoint() {
    const wp = computeRawMissionWaypoint();
    if (!wp || !game.openWorldMode || isSpecialArenaOpenWorld() || !getDistrictByZoneId) return wp;
    const owD = getDistrictByZoneId(game.zoneIndex);
    if (!owD) return wp;
    // In Open World, map legacy single-zone station / walk-edge waypoints directly onto the real Open-World Station / Terminal!
    const isTransitHint =
      wp.edge ||
      /SBB|STATION|BAHNHOF|TRANSIT|FLY|车站|BART|CALTRAIN/i.test(String(wp.label || ""));
    if (isTransitHint) {
      return {
        worldX: owD.ox + (OPEN_WORLD_STATION_OX || 976),
        worldZ: owD.oz + (OPEN_WORLD_STATION_OZ || 270),
        label: wp.label
      };
    }
    return wp;
  }

  function computeRawMissionWaypoint() {
    const p = game.player;
    const zone = getActiveZone();
    if (!p || !zone || !game.story || !game.story.specialOps) return null;
    const ops = game.story.specialOps;
    let activeId = game.story.trackedMissionId || "main";
    if (game.zoneIndex === 71 && !ops.nuclear.completed) activeId = "op_nuclear";
    else if (game.zoneIndex === 72 && !ops.bunker.completed) activeId = "op_bunker";
    else if (game.zoneIndex === 69 && !ops.airbase.completed) activeId = "op_airbase";
    else if (game.zoneIndex === 140 && ops.tankBattle && !ops.tankBattle.completed) activeId = "op_tank_battle";
    else if (game.zoneIndex === 141 && ops.zombieLawn && !ops.zombieLawn.completed) activeId = "op_zombie_lawn";
    else if (game.zoneIndex === 14 && !ops.cern.completed) activeId = "op_cern";
    else if ([132, 133, 134, 135, 136, 137, 138, 139].includes(game.zoneIndex) && ops.siliconValley && !ops.siliconValley.completed) {
      activeId = "op_silicon_valley";
    }

    if (activeId === "op_nuclear" && !ops.nuclear.completed) {
      if (game.zoneIndex === 71) {
        const tankX = p.parkedTank && p.parkedTank.zoneId === 71 ? p.parkedTank.x : zone.tankDepotX || 600;
        if (!p.inTank && ops.nuclear.tanksDestroyed < ops.nuclear.tanksRequired) {
          return { worldX: tankX, label: "BOARD PANZER 87 TANK [E/F]" };
        }
        const nextTank = game.enemies.find((e) => e.state !== "ko" && e.isEnemyTank);
        if (nextTank) return { worldX: nextTank.x, label: `TERRORIST TANK (${ops.nuclear.tanksDestroyed}/${ops.nuclear.tanksRequired})` };
        const bossN = game.enemies.find((e) => e.state !== "ko" && e.isNuclearBoss);
        if (bossN) return { worldX: bossN.x, label: "COMMANDER KRYPTON" };
        const nextCon = (zone.nuclearConsoles || []).find((c) => !ops.nuclear.consolesSecured.has(c.id));
        if (nextCon) return { worldX: nextCon.x, label: `REACTOR CONSOLE [E] (${ops.nuclear.consolesSecured.size}/3)` };
        return null;
      }
      if (zone.isSBBHub && zone.transitStops && zone.transitStops.length > 0) {
        const sbb = zone.transitStops.find((s) => s.mode === "sbb") || zone.transitStops[0];
        return { worldX: sbb.x, label: "SBB [E] -> KKW LEIBSTADT" };
      }
      if (zone.walkLeft === 0) return { edge: "left", label: "WALK LEFT TO ZÜRICH HB (SBB)" };
      if (zone.transitStops && zone.transitStops.length > 0) return { worldX: zone.transitStops[0].x, label: "TRANSIT [E] -> ZÜRICH HB" };
      return null;
    }

    if (activeId === "op_bunker" && !ops.bunker.completed) {
      if (game.zoneIndex === 72) {
        if (!ops.bunker.gate1Open) return { worldX: 1215, label: "BLAST DOOR #1 OVERRIDE [E]" };
        if (!ops.bunker.gate2Open) return { worldX: 1965, label: "BLAST DOOR #2 OVERRIDE [E]" };
        const bossB = game.enemies.find((e) => e.state !== "ko" && e.isBunkerBoss);
        if (bossB) return { worldX: bossB.x, label: "IRON KOMMANDANT" };
        return { worldX: zone.bunkerTerminalX || 2620, label: "REDOUBT COMMAND TERMINAL [E]" };
      }
      if (zone.isSBBHub && zone.transitStops && zone.transitStops.length > 0) {
        const sbb = zone.transitStops.find((s) => s.mode === "sbb") || zone.transitStops[0];
        return { worldX: sbb.x, label: "SBB [E] -> GOTTHARD BUNKER" };
      }
      if (zone.walkLeft === 0) return { edge: "left", label: "WALK LEFT TO ZÜRICH HB (SBB)" };
      if (zone.transitStops && zone.transitStops.length > 0) return { worldX: zone.transitStops[0].x, label: "TRANSIT [E] -> ZÜRICH HB" };
      return null;
    }

    if (activeId === "op_tank_battle" && ops.tankBattle && !ops.tankBattle.completed) {
      if (game.zoneIndex === 140) {
        if (!p.inTank) return { worldX: zone.tankDepotX || 460, label: "BOARD FREE BATTLE TANK [E/F]" };
        const foeTk = game.enemies.find((e) => e.state !== "ko" && e.isEnemyTank);
        if (foeTk) return { worldX: foeTk.x, label: `ENEMY TANK (${ops.tankBattle.tanksDestroyed}/${ops.tankBattle.tanksRequired})` };
        return null;
      }
      if (zone.transitStops && zone.transitStops.length > 0) {
        return {
          worldX: zone.transitStops[0].x,
          label: locText({
            en: "STATION [E] -> 🛡️ TANK BATTLE ARENA",
            de: "BAHNHOF [E] -> 🛡️ PANZERSCHLACHT-ARENA",
            zh: "车站 [E] -> 🛡️ 坦克大战 • 装甲要塞"
          })
        };
      }
      return null;
    }

    if (activeId === "op_zombie_lawn" && ops.zombieLawn && !ops.zombieLawn.completed) {
      if (game.zoneIndex === 141) {
        const foeZ = game.enemies.find((e) => e.state !== "ko" && e.isZombie);
        if (foeZ) return { worldX: foeZ.x, label: `ZOMBIE HORDE (${ops.zombieLawn.zombiesDefeated}/${ops.zombieLawn.zombiesRequired})` };
        return null;
      }
      if (zone.transitStops && zone.transitStops.length > 0) {
        return {
          worldX: zone.transitStops[0].x,
          label: locText({
            en: "STATION [E] -> 🌻 BOTANICAL LAWN DEFENSE",
            de: "BAHNHOF [E] -> 🌻 GARTEN-VERTEIDIGUNG",
            zh: "车站 [E] -> 🌻 植物大战僵尸 • 植物园"
          })
        };
      }
      return null;
    }

    if (activeId === "op_airbase" && !ops.airbase.completed) {
      if (game.zoneIndex === 69) {
        if (!p.inFighterJet) return { worldX: 515, label: "BOARD FREE FIGHTER JET [E/F]" };
        const foeJet = game.enemies.find((e) => e.state !== "ko");
        if (foeJet) return { worldX: foeJet.x, label: `ENEMY AIRCRAFT (${ops.airbase.jetsDowned}/${ops.airbase.jetsRequired})` };
        return null;
      }
      if (zone.isSBBHub && zone.transitStops && zone.transitStops.length > 0) {
        const sbb = zone.transitStops.find((s) => s.mode === "sbb") || zone.transitStops[0];
        return { worldX: sbb.x, label: "SBB [E] -> MEIRINGEN AIR BASE" };
      }
      if (zone.walkLeft === 0) return { edge: "left", label: "WALK LEFT TO ZÜRICH HB (SBB)" };
      return null;
    }

    if (activeId === "op_silicon_valley" && ops.siliconValley && !ops.siliconValley.completed) {
      const sv = ops.siliconValley;
      const targetId = !sv.aiLabDone ? 133 : !sv.demoDayDone ? 134 : !sv.a16zDone ? 135 : 138;
      if (game.zoneIndex === targetId && zone.doors && zone.doors[0]) {
        const lbl =
          targetId === 133
            ? "🧠 FRONTIER AI LAB HQ [E]"
            : targetId === 134
            ? "🚀 SOMA DEMO DAY [E]"
            : targetId === 135
            ? "💎 a16z SAND HILL SALON [E]"
            : "⚡ EXASCALE GPU VAULT [E]";
        return { worldX: zone.doors[0].x, label: lbl };
      }
      if (zone.city === "USA" && zone.transitStops && zone.transitStops.length > 0) {
        const stop = zone.transitStops.find((s) => s.mode === "caltrain" || s.mode === "bart") || zone.transitStops[0];
        return { worldX: stop.x, label: `BART/CALTRAIN [E] -> ${ZONES[targetId].shortName}` };
      }
      if (zone.isIntlAirport && zone.transitStops && zone.transitStops.length > 0) {
        const air = zone.transitStops.find((s) => s.mode === "flight" || s.mode === "united") || zone.transitStops[0];
        return { worldX: air.x, label: "FLY UNITED [E] -> SFO SILICON VALLEY" };
      }
      if (zone.transitStops && zone.transitStops.length > 0) {
        return { worldX: zone.transitStops[0].x, label: "TRANSIT [E] -> FLUGHAFEN ZÜRICH (ZRH)" };
      }
      return null;
    }

    if (activeId === "op_cern" && !ops.cern.completed) {
      if (game.zoneIndex === 14) return { worldX: 1580, label: "LHC ANTIMATTER CONSOLE [E]" };
      if (game.zoneIndex === 13) return { edge: "right", label: "WALK RIGHT TO CERN" };
      if (zone.isSBBHub && zone.transitStops && zone.transitStops.length > 0) {
        const sbb = zone.transitStops.find((s) => s.mode === "sbb") || zone.transitStops[0];
        return { worldX: sbb.x, label: "SBB [E] -> GENÈVE -> CERN" };
      }
      if (zone.walkLeft === 0) return { edge: "left", label: "WALK LEFT TO ZÜRICH HB (SBB)" };
      return null;
    }

    return null;
  }

  window.ZCR.game = game;
  window.ZCR.boardSwissTank = boardSwissTank;
  window.ZCR.exitSwissTank = exitSwissTank;
  window.ZCR.computeActiveMissionWaypoint = computeActiveMissionWaypoint;
  window.ZCR.enterShop = enterShop;
  window.ZCR.openTransitBoard = openTransitBoard;
  window.ZCR.openCitySelectNewGame = openCitySelectNewGame;
  window.ZCR.confirmCitySelection = confirmCitySelection;
  window.ZCR.startShanghaiSubDistrictRide = startShanghaiSubDistrictRide;
  window.ZCR.startCitySubDistrictRide = startShanghaiSubDistrictRide;
  window.ZCR.startTransitJourney = startTransitJourney;
  window.ZCR.startElevatorRide = startElevatorRide;
  window.ZCR.loadZone = loadZone;
  window.ZCR.resolveLadderCollision = resolveLadderCollision;
  window.ZCR.resolveWorldObstacleCollision = resolveWorldObstacleCollision;
  window.ZCR.pushOutOfSolidObstacles = pushOutOfSolidObstacles;
  window.ZCR.castHeroSkill = castHeroSkill;
  window.ZCR.triggerSkillSlot = triggerSkillSlot;
  window.ZCR.resolveMouseWorldTarget = resolveMouseWorldTarget;
  window.ZCR.confirmSkillTargetClick = confirmSkillTargetClick;
  window.ZCR.cancelSkillTargeting = cancelSkillTargeting;
  window.ZCR.applyHeroToPlayer = applyHeroToPlayer;
  window.ZCR.confirmHeroSelection = confirmHeroSelection;
  window.ZCR.selectDialogueChoice = selectDialogueChoice;
  window.ZCR.resolveActiveRpgMission = resolveActiveRpgMission;
  window.ZCR.acceptRpgStoryMission = acceptRpgStoryMission;
  window.ZCR.startNewGame = startNewGame;
  window.ZCR.isShop3DActive = () => Boolean(game && game.mode === "shop" && isThree3DActive());
  window.ZCR.payAltarRevive = payAltarRevive;
  window.ZCR.useAltarEmergencyBailout = useAltarEmergencyBailout;
  window.ZCR.damagePlayer = damagePlayer;
  window.ZCR.damageEnemy = damageEnemy;
  window.ZCR.performPlayerAttack = performPlayerAttack;
  window.ZCR.computePlayerScaledDamage = computePlayerScaledDamage;
  window.ZCR.spawnEnemy = spawnEnemy;
  window.ZCR.triggerMysteryBox = triggerMysteryBox;
  window.ZCR.setWorldTime = setWorldTime;
  window.ZCR.setWeather = setWeather;
  window.ZCR.advanceWorldMinutes = advanceWorldMinutes;
  window.ZCR.completeCantonMission = completeCantonMission;
  window.ZCR.hasUnlockedPassive = hasUnlockedPassive;
  function getEquippedWatchSpec(p) {
    if (!p || !p.equippedWatch) return null;
    return getWatchSpec ? getWatchSpec(p.equippedWatch) : (SWISS_WATCHES && SWISS_WATCHES[p.equippedWatch]) || null;
  }

  function getEquippedWatchSpeedMult(p) {
    const spec = getEquippedWatchSpec(p);
    return spec && spec.speedBonus ? 1 + spec.speedBonus : 1;
  }

  function grantAndEquipWatch(p, watchId, autoUpgradeOnly = false) {
    if (!p || !watchId) return null;
    if (!Array.isArray(p.ownedWatches)) p.ownedWatches = [];
    if (!p.ownedWatches.includes(watchId)) {
      p.ownedWatches.push(watchId);
    }
    const newSpec = getWatchSpec ? getWatchSpec(watchId) : (SWISS_WATCHES && SWISS_WATCHES[watchId]) || null;
    const curSpec = getEquippedWatchSpec(p);
    if (!autoUpgradeOnly || !curSpec || ((newSpec && newSpec.speedBonus) || 0) >= (curSpec.speedBonus || 0)) {
      p.equippedWatch = watchId;
    }
    return newSpec;
  }

  function toggleOrCycleSwissWatch() {
    const p = game.player;
    if (!p) return;
    if (!Array.isArray(p.ownedWatches) || p.ownedWatches.length === 0) {
      audio.sfxError();
      addBubble(t("watchNoneBubble"), p, 105);
      return;
    }
    const cycle = [...p.ownedWatches, null];
    const curIdx = cycle.indexOf(p.equippedWatch || null);
    const nextWatch = cycle[(curIdx + 1) % cycle.length];
    p.equippedWatch = nextWatch;
    if (nextWatch) {
      const spec = getEquippedWatchSpec(p);
      const pct = Math.round(((spec && spec.speedBonus) || 0.14) * 100);
      if (audio.sfxWatchTick) audio.sfxWatchTick();
      else audio.sfxCursor();
      addFloatText(`⌚ +${pct}% SPEED!`, p.x - game.camX, p.z - (p.y || 0) - 96, "#fde047");
      addBubble(t("watchEquipBubble", { name: spec ? spec.shortName : "WATCH", pct }), p, 95);
    } else {
      audio.sfxCursor();
      addBubble(t("watchOffBubble"), p, 90);
    }
  }

  function spawnFedererRallyAlly(p) {
    game.summons = game.summons.filter((s) => s.kind !== "federer_ally");
    const fedSummon = {
      id: uidCounter++,
      kind: "federer_ally",
      x: p.x + (p.facing >= 0 ? -56 : 56),
      z: p.z + 8,
      y: 0,
      facing: p.facing || 1,
      timer: 5400, // 90 seconds of cross-scene Grand Slam rally support!
      atkCd: 12,
      atkAnim: 0
    };
    fedSummon.z = clampSummonZToDryLand(fedSummon, fedSummon.z, getActiveZone());
    game.summons.push(fedSummon);
  }

  function triggerFedererMissionBlessing() {
    const p = game.player;
    const firstTime = !game.story.federerDone;
    p.hp = p.maxHp;
    p.mp = p.maxMp;
    grantAndEquipWatch(p, "federer_chrono", true);
    spawnFedererRallyAlly(p);
    completeCantonMission("BS");
    if (firstTime) {
      game.story.federerDone = true;
      p.chf += 520;
      grantPlayerLevelUp(1);
      audio.sfxMissionComplete();
      if (audio.sfxTennisAce) audio.sfxTennisAce();
      if (audio.sfxWatchTick) audio.sfxWatchTick();
      audio.speakText("Allez! Welcome to Basel! Take my Swiss Championship Chronometer Watch and let's serve an ace!", "en-GB", "de-CH");
    } else {
      audio.sfxBuyEat();
      if (audio.sfxTennisAce) audio.sfxTennisAce();
      audio.speakText("Hopp Schwiiz! Ready to rally together!", "de-CH", "en-GB");
    }
    return firstTime;
  }

  window.ZCR.toggleEnterExitRobot = toggleEnterExitRobot;
  window.ZCR.getEquippedWatchSpec = getEquippedWatchSpec;
  window.ZCR.getEquippedWatchSpeedMult = getEquippedWatchSpeedMult;
  window.ZCR.grantAndEquipWatch = grantAndEquipWatch;
  window.ZCR.toggleOrCycleSwissWatch = toggleOrCycleSwissWatch;
  function isFlyingOrWaterSummon(sm) {
    if (!sm) return false;
    return Boolean(
      sm.isFlyingAlly ||
        sm.beastKind === "war_hawk" ||
        sm.kind === "phoenix" ||
        sm.kind === "owl_companion" ||
        sm.kind === "gold_drone" ||
        sm.kind === "water_elemental"
    );
  }

  function clampSummonZToDryLand(sm, rawZ, zone) {
    const zVal = typeof rawZ === "number" ? rawZ : 560;
    if (game.openWorldMode) {
      let cz = Math.max(getWorldMinZ() + 10, Math.min(getWorldMaxZ() - 10, zVal));
      if (!isFlyingOrWaterSummon(sm) && isOpenWorldWater && isOpenWorldWater(sm && typeof sm.x === "number" ? sm.x : (game.player ? game.player.x : 640), cz, ZONES)) {
        if (isSpecialArenaOpenWorld()) {
          cz = Math.min(cz, 476);
        } else {
          const dist = getDistrictAt ? getDistrictAt(sm && typeof sm.x === "number" ? sm.x : (game.player ? game.player.x : 640), cz) : null;
          if (dist) cz = Math.min(cz, dist.oz + 678);
        }
      }
      return cz;
    }
    const activeZone = zone || getActiveZone();
    if (activeZone && activeZone.hasSwimmableLake && !isFlyingOrWaterSummon(sm)) {
      const maxDryZ = (activeZone.waterZStart || 590) - 10;
      return Math.max(Z_MIN + 10, Math.min(maxDryZ, zVal));
    }
    return Math.max(Z_MIN + 10, Math.min(Z_MAX - 10, zVal));
  }

  function getSummonIntrinsicMoveSpeed(sm) {
    if (!sm) return 4.6;
    if (sm.kind === "federer_ally") return 5.2;
    if (sm.isAnimalAlly) {
      if (sm.beastKind === "war_hawk") return 5.6;
      if (sm.beastKind === "bear") return 3.8;
      if (sm.beastKind === "boar") return 5.8;
      if (sm.beastKind === "quillbeast") return 4.6;
      return 5.4;
    }
    if (sm.kind === "wolf" || sm.kind === "blade_clone" || sm.kind === "vengeance_clone" || sm.kind === "golden_lion") return 4.9;
    if (sm.kind === "phoenix" || sm.kind === "owl_companion" || sm.kind === "gold_drone") return 5.4;
    if (sm.kind === "key_sentinel") return 4.2;
    return 3.8;
  }

  function getPlayerAttackHasteMult(p) {
    if (!p) return 1;
    const agiFactor = 1 + Math.max(0, (p.stats && p.stats.agility) || 0) * 0.04;
    const passiveFactor = hasUnlockedPassive(p, "endurance") ? 1.24 : hasUnlockedPassive(p, "unholy") ? 1.20 : 1;
    const buffFactor = (p.windWalkTimer || 0) > 0 || (p.demonTimer || 0) > 0 || (p.ultTimer || 0) > 0 ? 1.25 : 1;
    return Math.max(0.75, agiFactor * passiveFactor * buffFactor);
  }

  window.ZCR.getActiveZone = getActiveZone;
  window.ZCR.getActiveStoryNPC = getActiveStoryNPC;
  window.ZCR.startVerticalPortalTransition = startVerticalPortalTransition;
  window.ZCR.enterVerticalFloorNow = enterVerticalFloorNow;
  window.ZCR.triggerFedererMissionBlessing = triggerFedererMissionBlessing;
  window.ZCR.isFlyingOrWaterSummon = isFlyingOrWaterSummon;
  window.ZCR.clampSummonZToDryLand = clampSummonZToDryLand;
  window.ZCR.getSummonIntrinsicMoveSpeed = getSummonIntrinsicMoveSpeed;
  window.ZCR.getPlayerAttackHasteMult = getPlayerAttackHasteMult;
  window.ZCR.startSceneTransition = startSceneTransition;
  window.ZCR.findNearbyStreetTram = findNearbyStreetTram;
  window.ZCR.findNearbyMicroDock = findNearbyMicroDock;
  window.ZCR.findNearbyMobilityBay = findNearbyMobilityBay;
  window.ZCR.toggleMobilityCarRental = toggleMobilityCarRental;
  window.ZCR.toggleLeaveEnterMicroRide = toggleLeaveEnterMicroRide;
  window.ZCR.toggleStreetMicromobility = toggleStreetMicromobility;
  window.ZCR.boardOpenWorldTram = boardOpenWorldTram;
  window.ZCR.dismountOpenWorldTram = dismountOpenWorldTram;
  window.ZCR.startTransitJourney = startTransitJourney;
  window.ZCR.dropCoins = dropCoins;
  window.ZCR.getScreenFacingForDelta = getScreenFacingForDelta;
  window.ZCR.grantPlayerLevelUp = grantPlayerLevelUp;
  window.ZCR.applyHeroToPlayer = applyHeroToPlayer;
  window.ZCR.recordCountryMissionProgress = recordCountryMissionProgress;
  window.ZCR.triggerPlayerDodge = triggerPlayerDodge;
  window.ZCR.spawnStreetTreasureCourier = spawnStreetTreasureCourier;
  window.ZCR.getComboRankState = () => game.comboRank;
  window.ZCR.registerStyleAction = registerStyleAction;
  window.ZCR.getStyleRewardMult = getStyleRewardMult;
  window.ZCR.damagePlayer = damagePlayer;
  window.ZCR.damageEnemy = damageEnemy;
  window.ZCR.setUserZoom = (z) => {
    const clamped = adjustUserZoom(z, true, false);
    game.userZoom = clamped;
    game.cameraZoom = clamped;
    return clamped;
  };
  window.ZCR.getUserZoom = () => game.userZoom || 1.0;
  window.ZCR.adjustUserZoom = adjustUserZoom;
  window.ZCR.panMapBy = panMapBy;
  window.ZCR.recenterMap = recenterMap;
  window.ZCR.isThree3DActive = isThree3DActive;
  // Always keep 3D engine active when WebGL is available (no 2D toggle button!)

  // Deep-link URL city/district launcher (?zone=154&sub=fra_bankenviertel&zoom=1.55&time=day) for direct city exploration!
  try {
    if (typeof location !== "undefined" && location.search && typeof URLSearchParams !== "undefined") {
      const sp = new URLSearchParams(location.search);
      const zParam = sp.get("zone");
      const hasDirectMod = Boolean(sp.get("time") || sp.get("weather") || sp.get("wanted") || sp.get("drive") === "1");
      if ((zParam !== null && zParam !== "") || hasDirectMod) {
        const zId = (zParam !== null && zParam !== "") ? parseInt(zParam, 10) : 1;
        if (Number.isInteger(zId) && zId >= 0 && zId < ZONES.length) {
          startNewGame(null, null, { startZoneId: zId, startInStreet: true });
          const subParam = sp.get("sub");
          if (subParam && window.ZCR.getCitySubDistrictById) {
            const subD = window.ZCR.getCitySubDistrictById(zId, subParam);
            if (subD && game.player) {
              game.player.x = subD.ox + 420;
              game.player.z = subD.oz + 440;
              game.isoCamX = game.player.x;
              game.isoCamZ = game.player.z;
              game.camX = Math.max(0, game.player.x - VIEW_W * 0.5);
              game.activeDistrict = subD;
              if (typeof spawnOpenWorldDistrictEnemies === "function") spawnOpenWorldDistrictEnemies(subD);
            }
          }
          const tParam = sp.get("time");
          if (tParam === "day" || tParam === "dusk" || tParam === "night") {
            setWorldTime(tParam === "day" ? 13 * 60 : tParam === "dusk" ? 19 * 60 : 22 * 60);
          }
          const wParam = sp.get("weather");
          if (wParam === "sunny" || wParam === "rainy" || wParam === "snowy") {
            game.weather = wParam;
            game.weatherTimer = 99999;
          }
          const wantedParam = parseInt(sp.get("wanted") || "0", 10);
          if (wantedParam > 0 && window.ZCR && window.ZCR.WebAAAGTA) {
            const exactHeat = Math.min(480, Math.max(30, (wantedParam - 1) * 85 + 35));
            window.ZCR.WebAAAGTA.addWantedHeat(game, exactHeat, "HIGH-SPEED CHASE", getActiveZone(), audio, null);
          }
          if (sp.get("drive") === "1" && game.player) {
            game.player.inMobilityCar = true;
            // Place player car on the open E-W boulevard lane clear of roundabout center for instant driving & nitro!
            game.player.z = Math.floor(game.player.z / 1040) * 1040 + 620;
            game.player.x -= 220;
            game.player.gtaCar = {
              kind: "sedan", bodyCol: "#dc2626", plate: "ZH", rbTurnSeed: 88,
              angle: 0, speed: 10.5, steer: 0, driftSlip: 0.22, drifting: false,
              pitch: 0.04, roll: 0, hp: 180, maxHp: 180, wheelPhase: 0
            };
          }
          const zmParam = sp.get("zoom");
          if (zmParam !== null && zmParam !== "") {
            const zv = parseFloat(zmParam);
            if (Number.isFinite(zv) && zv >= 0.36 && zv <= 2.2) {
              const clampedZ = adjustUserZoom(zv, true, false);
              game.userZoom = clampedZ;
              game.cameraZoom = Math.max(0.38, Math.min(1.85, (game.cameraZoom || 1.0) * clampedZ));
            }
          }
        }
      }
    }
  } catch (e) {}

  requestAnimationFrame(loop);
})();
